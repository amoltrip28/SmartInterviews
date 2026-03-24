# Task Management System

A full-stack Task Management System built with React (Vite), Node.js, Express, and MongoDB.

## Features
- **User Authentication**: Secure JWT-based signup and login.
- **Task Management**: Create, Read, Update, and Delete tasks.
- **Organization**: Filter by status and priority, text-search by title, sort by due date/priority/status.
- **Analytics**: Basic dashboard insights (total, completed, pending tasks and completion percentage).
- **UI/UX**: Clean Vanilla CSS design with a fully functional Dark Mode and responsive layout.

## Design Decisions
- **Frontend Stack**: Chose React with Vite for fast HMR and optimized builds. Used pure Vanilla CSS instead of Tailwind/Bootstrap to demonstrate custom CSS architecture and CSS variable-based theming (Dark Mode).
- **Backend Stack**: Node + Express with MongoDB (Mongoose). Separated routes, controllers (in routes for brevity), and middleware for a clean architecture.
- **Database Optimization**: Added Mongoose indexes on `user`, `status`, and `priority` fields. Also added a `text` index on the `title` field to enable fast full-text searching without scanning all documents.
- **State Management**: Used React Context API for global authentication state to keep it simple and avoid heavy libraries like Redux.

## Setup Steps

### Prerequisites
- Node.js (v18+)
- MongoDB running locally at `mongodb://127.0.0.1:27017/task-manager` or a Mongo Atlas URI.

### Environment Setup
1. **Backend**
   Create a `.env` file in the `backend/` directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/task-manager
   JWT_SECRET=your_super_secret_jwt_key
   ```

2. **Frontend**
   No strict `.env` required. It connects to `http://localhost:5000/api` by default.

### Installation & Running

Open two terminal tabs:

**Tab 1: Backend**
```bash
cd backend
npm install
npm run dev
```

**Tab 2: Frontend**
```bash
cd frontend
npm install
npm run dev
```

The application will be running at `http://localhost:5173`.

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Authenticate a user

### Tasks (Protected via Bearer Token)
- `GET /api/tasks` - Get tasks (Query params: `page`, `limit`, `search`, `status`, `priority`, `sort`, `order`)
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `GET /api/tasks/analytics/stats` - Get analytics for the user's tasks
