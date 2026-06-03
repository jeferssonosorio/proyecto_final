from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from local_apps.historia_clinica.models.diagnostico import Diagnostico
from local_apps.historia_clinica.serializers.diagnostico_serializers import (
    DiagnosticoSerializer,
)


class DiagnosticoViewSet(viewsets.ModelViewSet):
    queryset = Diagnostico.objects.all().select_related("paciente").prefetch_related(
        "patologias"
    )
    serializer_class = DiagnosticoSerializer
    permission_classes = [IsAuthenticated]
