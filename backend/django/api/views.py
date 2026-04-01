from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(["POST"])
def check_symptoms(request):
    symptoms = request.data.get("symptoms", "")
    text = symptoms.lower() if isinstance(symptoms, str) else ""

    # Simple rule-based logic for demo. Replace with ML model integration.
    if "fever" in text and "cough" in text:
        diagnosis = "Possible viral infection such as flu"
        confidence = "0.78"
    elif "fever" in text:
        diagnosis = "Fever detected. Could be infection"
        confidence = "0.65"
    elif "headache" in text:
        diagnosis = "Tension or migraine possible"
        confidence = "0.55"
    else:
        diagnosis = "Symptoms unclear. Recommend doctor consultation"
        confidence = "0.40"

    return Response({"diagnosis": diagnosis, "confidence": confidence})
