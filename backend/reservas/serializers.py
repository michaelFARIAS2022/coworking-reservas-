from rest_framework import serializers
from .models import Reserva

class ReservaSerializer(serializers.ModelSerializer):
    class Meta:
        read_only_fields = ["usuario"]
        model = Reserva
        fields = ["id", "hora_inicio", "hora_fin", "fecha", "cantidad_personas", "usuario"]

    def validate_cantidad_personas(self,value):
     if value <= 0:
        raise serializers.ValidationError("La cantidad de personas debe ser de una persona al menos")
     return value

    def validate(self, data):
        if self.instance:
            hora_inicio = data.get("hora_inicio",self.instance.hora_inicio)
        else:
            hora_inicio = data["hora_inicio"]

        if self.instance:
            hora_fin = data.get("hora_fin",self.instance.hora_fin)
        else:
            hora_fin = data["hora_fin"]

        if self.instance:
            fecha = data.get("fecha",self.instance.fecha)
        else:
            fecha = data["fecha"]
        
        
        if hora_inicio >= hora_fin:
            raise serializers.ValidationError({"hora_fin":"La hora de fin debe ser mayor a la de inicio"})
        reservas = Reserva.objects.filter(fecha=fecha,hora_inicio__lt=hora_fin,hora_fin__gt=hora_inicio)
        if self.instance:
            reservas = reservas.exclude(pk=self.instance.pk)
        conflicto= reservas.first()     
        if conflicto:
            raise serializers.ValidationError({"hora_inicio":f" Entre las {conflicto.hora_inicio} y las {conflicto.hora_fin} ya se encuentra reservado"})
        return data 


