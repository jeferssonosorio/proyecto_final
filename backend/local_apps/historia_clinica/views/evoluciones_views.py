from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from local_apps.historia_clinica.serializers.evoluciones_serializers import (
    EvolucionesSerializer,
)
from local_apps.historia_clinica.models.evoluciones import Evoluciones


class EvolucionesViewSet(viewsets.ModelViewSet):
    queryset = Evoluciones.objects.all().select_related(
        "paciente", "diagnostico"
    ).prefetch_related("procedimiento")
    serializer_class = EvolucionesSerializer
    permission_classes = [IsAuthenticated]
