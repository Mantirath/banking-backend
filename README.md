# Production Banking Backend ✅

## Quick Start
1. Atlas whitelist `0.0.0.0/0`
2. `cp .env.example .env` → Add password/JWT_SECRET
3. `npm install && npm run dev`

**Endpoints:**
- `POST /api/auth/register` - `{username, email, password}` → token
- `POST /api/auth/login` - `{email, password}` → token
- `GET/POST/PUT/DELETE /api/notes` - JWT `Authorization: Bearer <token>`

**Test:**
```bash
# Register (JWT token returned)
curl -X POST http://localhost:3000/api/auth/register \\
 -H \"Content-Type: application/json\" \\
 -d '{\"username\":\"alice\",\"email\":\"alice@test.com\",\"password\":\"secure123\"}' | jq .token

# Login → copy token
TOKEN=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Notes GET
curl http://localhost:3000/api/notes

# POST Note
curl -X POST http://localhost:3000/api/notes \\
 -H \"Content-Type: application/json\" \\
 -H \"Authorization: Bearer $TOKEN\" \\
 -d '{\"title\":\"Bank Balance\",\"content\":\"$1000\"}'
```

**Features:**
- JWT auth (protected routes)
- Full validation (express-validator)
- Security (helmet/cors/rate-limit)
- Logging (morgan)
- Error handling
- Full notes CRUD (user-owned)
- Stable deps (express@4)

Production-ready! PR #2 merged → live.


