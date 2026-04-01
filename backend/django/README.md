Django REST API for AI logic
1. python -m venv venv
2. source venv/bin/activate
3. pip install -r requirements.txt
4. python manage.py migrate
5. python manage.py runserver 0.0.0.0:8000
Endpoint:
POST /api/check-symptoms/
Request JSON: { "symptoms": "fever and cough" }
Response JSON: { "diagnosis": "...", "confidence": "..." }
