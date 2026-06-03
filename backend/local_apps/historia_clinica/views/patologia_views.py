from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from local_apps.historia_clinica.serializers.patologia_serializers import (
    PatologiaSerializer,
)
from local_apps.historia_clinica.models.patologia import Patologia


class PatologiaViewSet(viewsets.ModelViewSet):
    queryset = Patologia.objects.all()
    serializer_class = PatologiaSerializer
    permission_classes = [IsAuthenticated]
