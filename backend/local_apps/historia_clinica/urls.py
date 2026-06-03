from django.urls import include, path
from rest_framework import routers
from local_apps.historia_clinica.views.evoluciones_views import EvolucionesViewSet
from local_apps.historia_clinica.views.procedimiento_views import ProcedimientoViewSet
from local_apps.historia_clinica.views.paciente_views import PacienteViewSet
from local_apps.historia_clinica.views.patologia_views import PatologiaViewSet
from local_apps.historia_clinica.views.diagnostico_views import DiagnosticoViewSet
from local_apps.historia_clinica.views.usuario_views import UsuarioViewSet
from local_apps.historia_clinica.views.auth_views import (
    LoginView,
    LogoutView,
    CurrentUserView,
)

router = routers.DefaultRouter()
router.register(r"evoluciones", EvolucionesViewSet)
router.register(r"procedimientos", ProcedimientoViewSet)
router.register(r"pacientes", PacienteViewSet)
router.register(r"patologia", PatologiaViewSet)
router.register(r"diagnosticos", DiagnosticoViewSet)
router.register(r"usuarios", UsuarioViewSet)

urlpatterns = [
    path("auth/login/", LoginView.as_view(), name="auth-login"),
    path("auth/logout/", LogoutView.as_view(), name="auth-logout"),
    path("auth/me/", CurrentUserView.as_view(), name="auth-me"),
    path("", include(router.urls)),
]
