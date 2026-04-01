from rest_framework import serializers
from .models import SymptomRecord

class SymptomRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = SymptomRecord
        fields = "__all__"
