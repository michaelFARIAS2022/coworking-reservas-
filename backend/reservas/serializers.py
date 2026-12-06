from rest_framework import serializers
from .models import Reserva

class ReservaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reserva
        fields = ["id", "hora_de_inicio", "hora_de_fin", "fecha", "cantidad_de_personas", "usuario"]