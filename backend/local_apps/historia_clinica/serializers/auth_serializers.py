from rest_framework import serializers
from local_apps.historia_clinica.models.usuario import Usuario


class UsuarioAuthSerializer(serializers.ModelSerializer):
    class Meta:
        model = Usuario
        fields = (
            "id",
            "username",
            "first_name",
            "last_name",
            "email",
            "documento",
            "tipo_documento_identificacion",
            "is_staff",
        )


class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True, style={"input_type": "password"})
