from rest_framework import serializers
from local_apps.historia_clinica.models.diagnostico import Diagnostico
from local_apps.historia_clinica.models.patologia import Patologia


class DiagnosticoSerializer(serializers.ModelSerializer):
    fecha = serializers.DateField(format="%d/%m/%Y", input_formats=["%d/%m/%Y", "%Y-%m-%d"])
    patologias = serializers.PrimaryKeyRelatedField(
        many=True,
        queryset=Patologia.objects.all(),
        allow_empty=True,
    )

    class Meta:
        model = Diagnostico
        fields = "__all__"
