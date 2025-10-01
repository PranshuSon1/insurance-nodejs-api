1. Copy files into a folder 'insurance-api'.
2. Create .env using .env.example and set MONGODB_URI.
3. npm install
4. npm run dev (or npm start)
5. Endpoints:
- POST /api/upload (multipart form field 'file')
- GET /api/policy/search?username=<name>
- GET /api/policy/aggregate-by-user
- POST /api/schedule { message, datetime }