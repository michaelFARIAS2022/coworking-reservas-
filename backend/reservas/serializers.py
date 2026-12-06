from rest_framework import serializers
from .models import Reserva

class ReservaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reserva
        fields = ["id", "hora_inicio", "hora_fin", "fecha", "cantidad_personas", "usuario"]