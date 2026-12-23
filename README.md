# Library Book Manager

A full-stack CRUD app: React (Vite) frontend, Express REST API and MongoDB Atlas database.

## Run locally
You need Node.js 20 or newer and a MongoDB Atlas connection string.

Backend (first terminal):

    cd backend
    npm install
    copy .env.example .env      (then put your MongoDB connection string in .env)
    npm run dev

Frontend (second terminal):

    cd frontend
    npm install
    copy .env.example .env
    npm run dev

Open http://localhost:5173

## API
| Method | Endpoint | Success | Errors |
|---|---|---|---|
| GET | /api/books | 200 | 500 |
| GET | /api/books/:id | 200 | 404, 500 |
| POST | /api/books | 201 | 400, 500 |
| PUT / PATCH | /api/books/:id | 200 | 400, 404, 500 |
| DELETE | /api/books/:id | 200 | 404, 500 |
