from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from rest_framework.authtoken.models import Token
from local_apps.historia_clinica.models.usuario import Usuario
from local_apps.historia_clinica.models.patologia import Patologia
from local_apps.historia_clinica.models.paciente import Paciente
from local_apps.historia_clinica.models.diagnostico import Diagnostico


def create_user(email="u@test.com", username="user", documento="11111111", is_staff=False):
    return Usuario.objects.create_user(
        email=email, username=username, password="pass1234",
        documento=documento, is_staff=is_staff,
    )


def auth_client(client, user):
    token, _ = Token.objects.get_or_create(user=user)
    client.credentials(HTTP_AUTHORIZATION=f"Token {token.key}")
    return client


class AuthViewTests(APITestCase):

    def test_login_returns_token(self):
        create_user(email="login@test.com", username="loginuser", documento="12121212")
        response = self.client.post("/auth/login/", {"username": "loginuser", "password": "pass1234"})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("token", response.data)
        self.assertIn("user", response.data)

    def test_login_includes_is_staff(self):
        create_user(email="staff@test.com", username="staffuser", documento="13131313", is_staff=True)
        response = self.client.post("/auth/login/", {"username": "staffuser", "password": "pass1234"})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data["user"]["is_staff"])

    def test_login_invalid_credentials(self):
        response = self.client.post("/auth/login/", {"username": "noexist", "password": "wrong"})
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_me_returns_current_user(self):
        user = create_user(email="me@test.com", username="meuser", documento="14141414")
        auth_client(self.client, user)
        response = self.client.get("/auth/me/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["username"], "meuser")

    def test_me_requires_authentication(self):
        response = self.client.get("/auth/me/")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_logout_deletes_token(self):
        user = create_user(email="logout@test.com", username="logoutuser", documento="15151515")
        auth_client(self.client, user)
        response = self.client.post("/auth/logout/")
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(Token.objects.filter(user=user).exists())


class PatologiaViewTests(APITestCase):

    def setUp(self):
        self.user = create_user(email="pat@test.com", username="patuser", documento="21212121")
        auth_client(self.client, self.user)

    def test_list_patologias(self):
        Patologia.objects.create(nombre="Artritis")
        response = self.client.get("/patologia/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertGreaterEqual(len(response.data), 1)

    def test_create_patologia(self):
        response = self.client.post("/patologia/", {"nombre": "Osteoporosis"})
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["nombre"], "Osteoporosis")

    def test_create_patologia_requires_auth(self):
        self.client.credentials()
        response = self.client.post("/patologia/", {"nombre": "Sinusitis"})
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_delete_patologia(self):
        p = Patologia.objects.create(nombre="ToDelete")
        response = self.client.delete(f"/patologia/{p.id}/")
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)


class DiagnosticoViewTests(APITestCase):

    def setUp(self):
        self.user = create_user(email="diag@test.com", username="diaguser", documento="31313131")
        auth_client(self.client, self.user)
        self.paciente = Paciente.objects.create(
            nombre="Pedro",
            apellido_1="Gómez",
            tipo_documento_identificacion="CC",
            documento="32323232",
            telefono="3001112222",
            grupo_sanguineo="B+",
            estatura=1.80,
            peso=80.0,
        )

    def test_create_diagnostico(self):
        response = self.client.post("/diagnosticos/", {
            "paciente": self.paciente.id,
            "fecha": "2024-03-10",
            "patologias": [],
        }, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_create_diagnostico_with_patologias(self):
        p = Patologia.objects.create(nombre="Ciática")
        response = self.client.post("/diagnosticos/", {
            "paciente": self.paciente.id,
            "fecha": "2024-03-10",
            "patologias": [p.id],
        }, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(len(response.data["patologias"]), 1)

    def test_list_diagnosticos_requires_auth(self):
        self.client.credentials()
        response = self.client.get("/diagnosticos/")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)


class UsuarioViewTests(APITestCase):

    def setUp(self):
        self.staff = create_user(
            email="admin@test.com", username="adminuser",
            documento="41414141", is_staff=True,
        )
        self.regular = create_user(
            email="regular@test.com", username="regularuser",
            documento="42424242", is_staff=False,
        )

    def test_staff_can_list_users(self):
        auth_client(self.client, self.staff)
        response = self.client.get("/usuarios/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_non_staff_cannot_list_users(self):
        auth_client(self.client, self.regular)
        response = self.client.get("/usuarios/")
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_unauthenticated_cannot_list_users(self):
        response = self.client.get("/usuarios/")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_staff_can_create_user(self):
        auth_client(self.client, self.staff)
        response = self.client.post("/usuarios/", {
            "username": "newstaff",
            "email": "newstaff@test.com",
            "documento": "43434343",
            "password": "secret123",
            "is_staff": False,
            "is_active": True,
        }, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertNotIn("password", response.data)

    def test_staff_can_delete_user(self):
        auth_client(self.client, self.staff)
        response = self.client.delete(f"/usuarios/{self.regular.id}/")
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
