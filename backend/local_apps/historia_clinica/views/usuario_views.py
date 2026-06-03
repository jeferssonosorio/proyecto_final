from rest_framework import viewsets
from rest_framework.permissions import IsAdminUser
from local_apps.historia_clinica.serializers.usuario_serializers import UsuarioSerializer
from local_apps.historia_clinica.models.usuario import Usuario


class UsuarioViewSet(viewsets.ModelViewSet):
    queryset = Usuario.objects.all().order_by("id")
    serializer_class = UsuarioSerializer
    permission_classes = [IsAdminUser]
