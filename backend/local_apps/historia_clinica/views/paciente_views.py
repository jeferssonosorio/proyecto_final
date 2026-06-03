from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from local_apps.historia_clinica.serializers.paciente_serializers import (
    PacienteSerializer,
)
from local_apps.historia_clinica.models.paciente import Paciente


class PacienteViewSet(viewsets.ModelViewSet):
    queryset = Paciente.objects.all().prefetch_related("patologia")
    serializer_class = PacienteSerializer
    permission_classes = [IsAuthenticated]
