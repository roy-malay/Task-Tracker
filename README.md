# Task & Daily Work Tracker

A MERN app to manage daily tasks.

## Live Links
- Frontend: https://task-tracker-three-amber.vercel.app
- Backend: https://task-tracker-3uin.onrender.com

> The backend uses Render's free plan, so the first request after inactivity can take about a minute.

## Features
- Register, login and logout with JWT
- Protected dashboard
- Create, view, edit and delete tasks
- Priority, due date and status
- Task statistics
- Search by title, filter by status and priority
- Responsive design

## Tech Stack
React (Vite), Tailwind CSS, Node.js, Express, MongoDB Atlas, JWT

## Setup
Requires Node.js (LTS) and a MongoDB Atlas database.

```bash
git clone https://github.com/roy-malay/Task-Tracker.git
cd Task-Tracker
```

### Backend
```bash
cd Backend
npm install
npm run dev
```

Create `Backend/.env`:

| Variable | Description |
|---|---|
| PORT | Server port, e.g. 5000 |
| MONGO_URI | MongoDB Atlas connection string |
| JWT_SECRET | Long random string used to sign tokens |
| CLIENT_URL | Frontend URL, e.g. http://localhost:5173 |

### Frontend
```bash
cd Frontend
npm install
npm run dev
```

Create `Frontend/.env`:

| Variable | Description |
|---|---|
| VITE_API_URL | Backend URL ending in /api, e.g. http://localhost:5000/api |

## API Endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Current user |
| GET | /api/tasks | List, search and filter tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/dashboard/stats | Task statistics |