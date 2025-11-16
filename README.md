# Fullstack Todo App (React+TS, Node+TS, MongoDB)

## Features
- User signup / login with JWT
- Create / Update / List / Delete todos
- Mark todo complete / not complete
- Backend error logging stored in Mongo `logs` collection
- Frontend uses react-query, zustand, react-hook-form, zod (forms validation)

## Setup

### Backend
1. `cd backend`
2. create `.env` with `MONGO_URI`, `JWT_SECRET`, `PORT`
3. `npm install`
4. `npm run dev` (for development)

### Frontend
1. `cd frontend`
2. create `.env` with `VITE_API_URL=http://localhost:5000/api`
3. `npm install`
4. `npm run dev`

## MongoDB
- Use MongoDB Atlas free tier. Replace `MONGO_URI` in backend `.env`.

## How to push to GitHub
1. In repo root:
```bash
git init
git add .
git commit -m "Initial commit - todo fullstack"
# create repo on GitHub (or use gh cli)
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
