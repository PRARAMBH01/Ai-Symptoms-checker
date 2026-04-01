Architecture Overview
- Frontend: React (JS files) served by Vite in dev.
- API Gateway: Node.js + Express forwards requests to Django AI service and stores history in MongoDB.
- AI Service: Django REST API contains symptom analysis logic. Replace rule-based logic with ML model for production.
- Database: MongoDB stores users and history.
