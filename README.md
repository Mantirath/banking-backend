# Banking Backend (Node.js + Express + MongoDB)

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and add your `MONGODB_URI` (MongoDB Atlas or local).
3. `npm start` (runs on port 3000 or $PORT)

## API Endpoints
- POST `/api/auth/register` - Register user (JSON: {username, email, password})
- GET `/notes` - Fetch all notes

## Notes
- Passwords hashed with bcrypt.
- Add `.env` and `node_modules/` to `.gitignore`.
- Tested with nodemon.
