from django.db import models

class SymptomRecord(models.Model):
    symptoms = models.TextField()
    diagnosis = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
