from rest_framework import serializers
from local_apps.historia_clinica.models.evoluciones import Evoluciones


class EvolucionesSerializer(serializers.ModelSerializer):
    fecha = serializers.DateField(format="%d/%m/%Y", input_formats=["%d/%m/%Y", "%Y-%m-%d"])

    class Meta:
        model = Evoluciones
        fields = "__all__"

    def validate(self, attrs):
        paciente = attrs.get("paciente") or getattr(self.instance, "paciente", None)
        diagnostico = attrs.get("diagnostico") or getattr(self.instance, "diagnostico", None)
        if paciente and diagnostico and paciente.id != diagnostico.paciente_id:
            raise serializers.ValidationError(
                "El diagnóstico seleccionado no pertenece al paciente indicado."
            )
        return attrs
