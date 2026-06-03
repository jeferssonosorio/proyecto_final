from django.test import TestCase
from local_apps.historia_clinica.models.usuario import Usuario
from local_apps.historia_clinica.models.patologia import Patologia
from local_apps.historia_clinica.models.paciente import Paciente
from local_apps.historia_clinica.models.diagnostico import Diagnostico


class UsuarioManagerTests(TestCase):

    def test_create_user_sets_correct_flags(self):
        user = Usuario.objects.create_user(
            email="user@test.com",
            username="user1",
            password="pass1234",
            documento="11111111",
        )
        self.assertEqual(user.email, "user@test.com")
        self.assertFalse(user.is_staff)
        self.assertFalse(user.is_superuser)
        self.assertTrue(user.check_password("pass1234"))

    def test_create_user_normalizes_email_domain(self):
        user = Usuario.objects.create_user(
            email="User@TEST.com",
            username="user2",
            password="pass1234",
            documento="22222222",
        )
        self.assertEqual(user.email, "User@test.com")

    def test_create_user_requires_email(self):
        with self.assertRaises(ValueError):
            Usuario.objects.create_user(
                email="",
                username="user3",
                password="pass1234",
                documento="33333333",
            )

    def test_create_superuser_sets_staff_and_superuser(self):
        admin = Usuario.objects.create_superuser(
            email="admin@test.com",
            username="admin1",
            password="admin1234",
            documento="99999999",
        )
        self.assertTrue(admin.is_staff)
        self.assertTrue(admin.is_superuser)

    def test_create_superuser_rejects_non_staff(self):
        with self.assertRaises(ValueError):
            Usuario.objects.create_superuser(
                email="admin2@test.com",
                username="admin2",
                password="admin1234",
                documento="88888888",
                is_staff=False,
            )

    def test_usuario_str(self):
        user = Usuario.objects.create_user(
            email="str@test.com",
            username="struser",
            password="pass1234",
            documento="77777777",
            first_name="Juan",
            last_name="Pérez",
        )
        self.assertEqual(str(user), "Juan Pérez")


class PatologiaModelTests(TestCase):

    def test_create_patologia(self):
        p = Patologia.objects.create(nombre="Lumbalgia")
        self.assertEqual(p.nombre, "Lumbalgia")
        self.assertEqual(str(p), "Lumbalgia")

    def test_patologia_nombre_unique(self):
        Patologia.objects.create(nombre="Cervicalgia")
        with self.assertRaises(Exception):
            Patologia.objects.create(nombre="Cervicalgia")


class DiagnosticoModelTests(TestCase):

    def setUp(self):
        self.paciente = Paciente.objects.create(
            nombre="Ana",
            apellido_1="López",
            tipo_documento_identificacion="CC",
            documento="55555555",
            telefono="3001234567",
            grupo_sanguineo="O+",
            estatura=1.65,
            peso=60.0,
        )

    def test_create_diagnostico_without_patologias(self):
        diag = Diagnostico.objects.create(paciente=self.paciente)
        self.assertEqual(diag.paciente, self.paciente)
        self.assertEqual(diag.patologias.count(), 0)

    def test_create_diagnostico_with_patologias(self):
        p1 = Patologia.objects.create(nombre="Escoliosis")
        p2 = Patologia.objects.create(nombre="Tendinitis")
        diag = Diagnostico.objects.create(paciente=self.paciente)
        diag.patologias.set([p1, p2])
        self.assertEqual(diag.patologias.count(), 2)

    def test_diagnostico_str_contains_documento(self):
        diag = Diagnostico.objects.create(paciente=self.paciente)
        self.assertIn("55555555", str(diag))
