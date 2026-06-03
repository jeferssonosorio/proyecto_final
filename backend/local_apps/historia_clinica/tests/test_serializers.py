import datetime
from django.test import TestCase
from local_apps.historia_clinica.models.usuario import Usuario
from local_apps.historia_clinica.models.paciente import Paciente
from local_apps.historia_clinica.models.patologia import Patologia
from local_apps.historia_clinica.models.diagnostico import Diagnostico
from local_apps.historia_clinica.serializers.usuario_serializers import UsuarioSerializer
from local_apps.historia_clinica.serializers.diagnostico_serializers import DiagnosticoSerializer
from local_apps.historia_clinica.serializers.patologia_serializers import PatologiaSerializer


class UsuarioSerializerTests(TestCase):

    def test_create_user_hashes_password(self):
        data = {
            "username": "newuser",
            "email": "newuser@test.com",
            "documento": "10101010",
            "password": "secretpass",
            "is_staff": False,
            "is_active": True,
        }
        serializer = UsuarioSerializer(data=data)
        self.assertTrue(serializer.is_valid(), serializer.errors)
        user = serializer.save()
        self.assertTrue(user.check_password("secretpass"))
        self.assertNotEqual(user.password, "secretpass")

    def test_create_user_requires_password(self):
        data = {
            "username": "nopwduser",
            "email": "nopwd@test.com",
            "documento": "20202020",
        }
        serializer = UsuarioSerializer(data=data)
        serializer.is_valid()
        with self.assertRaises(Exception):
            serializer.save()

    def test_password_not_exposed_in_output(self):
        user = Usuario.objects.create_user(
            email="exposed@test.com",
            username="expuser",
            password="hiddenpass",
            documento="30303030",
        )
        serializer = UsuarioSerializer(user)
        self.assertNotIn("password", serializer.data)

    def test_update_user_changes_password(self):
        user = Usuario.objects.create_user(
            email="update@test.com",
            username="updateuser",
            password="oldpass",
            documento="40404040",
        )
        serializer = UsuarioSerializer(user, data={"password": "newpass"}, partial=True)
        self.assertTrue(serializer.is_valid(), serializer.errors)
        updated = serializer.save()
        self.assertTrue(updated.check_password("newpass"))

    def test_is_staff_field_present(self):
        user = Usuario.objects.create_user(
            email="staff@test.com",
            username="staffuser",
            password="pass",
            documento="50505050",
            is_staff=True,
        )
        serializer = UsuarioSerializer(user)
        self.assertIn("is_staff", serializer.data)
        self.assertTrue(serializer.data["is_staff"])


class DiagnosticoSerializerTests(TestCase):

    def setUp(self):
        self.paciente = Paciente.objects.create(
            nombre="Carlos",
            apellido_1="Ruiz",
            tipo_documento_identificacion="CC",
            documento="60606060",
            telefono="3009876543",
            grupo_sanguineo="A+",
            estatura=1.75,
            peso=75.0,
        )
        self.patologia = Patologia.objects.create(nombre="Hernia discal")

    def test_create_diagnostico_with_patologias(self):
        data = {
            "paciente": self.paciente.id,
            "fecha": "2024-01-15",
            "patologias": [self.patologia.id],
        }
        serializer = DiagnosticoSerializer(data=data)
        self.assertTrue(serializer.is_valid(), serializer.errors)
        diag = serializer.save()
        self.assertEqual(diag.patologias.count(), 1)

    def test_create_diagnostico_without_patologias(self):
        data = {
            "paciente": self.paciente.id,
            "fecha": "2024-01-15",
            "patologias": [],
        }
        serializer = DiagnosticoSerializer(data=data)
        self.assertTrue(serializer.is_valid(), serializer.errors)
        diag = serializer.save()
        self.assertEqual(diag.patologias.count(), 0)

    def test_fecha_format_output(self):
        diag = Diagnostico.objects.create(
            paciente=self.paciente,
            fecha=datetime.date(2024, 6, 1),
        )
        serializer = DiagnosticoSerializer(diag)
        self.assertEqual(serializer.data["fecha"], "01/06/2024")

    def test_fecha_accepts_iso_format(self):
        data = {
            "paciente": self.paciente.id,
            "fecha": "2024-06-01",
            "patologias": [],
        }
        serializer = DiagnosticoSerializer(data=data)
        self.assertTrue(serializer.is_valid(), serializer.errors)


class PatologiaSerializerTests(TestCase):

    def test_create_patologia(self):
        serializer = PatologiaSerializer(data={"nombre": "Fibromialgia"})
        self.assertTrue(serializer.is_valid(), serializer.errors)
        p = serializer.save()
        self.assertEqual(p.nombre, "Fibromialgia")

    def test_nombre_required(self):
        serializer = PatologiaSerializer(data={})
        self.assertFalse(serializer.is_valid())
        self.assertIn("nombre", serializer.errors)
