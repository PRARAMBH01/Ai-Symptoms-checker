API Specification
1. POST /api/symptoms (Node)
   - Body: { "symptoms": "text" }
   - Response: forwarded JSON from Django API

2. POST /api/check-symptoms/ (Django)
   - Body: { "symptoms": "text" }
   - Response: { "diagnosis": "string", "confidence": "0.00" }
