# Task Manager Application

A full-stack task management application built with React, Node.js, Express, PostgreSQL and Sequelize ORM.

The application supports user authentication, personal task management and administrator functionality.

## Features

### User Features
- User registration
- User login
- JWT authentication
- Current-user profile
- Create personal tasks
- View personal tasks
- Filter tasks by status
- Edit tasks
- Mark tasks completed
- Reopen completed tasks
- Delete tasks
- Secure task ownership

### Administrator Features
- Seeded administrator account
- Role-based authorization
- View application statistics
- View all users
- Activate users
- Deactivate users
- View all tasks
- View task-owner information
- Self-deactivation protection

## Technology Stack

### Backend
- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- JSON Web Token
- bcrypt
- dotenv
- cors

### Frontend
- React
- Vite
- Tailwind CSS
- Axios
- React Router
- React Context

## Project Structure
- task-manager-app/
- ├── backend/
- ├── frontend/
- └── README.md


## Requirements

Install these tools before running the project:
- Node.js
- PostgreSQL
- pgAdmin
- Git

## Database Setup

Create an empty PostgreSQL database:
task_manager_db


No SQL table-creation queries are required. Sequelize ORM creates the tables automatically when the backend starts.

## Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=task_manager_db
DB_USER=your_postgresql_username
DB_PASSWORD=your_postgresql_password

JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d

FRONTEND_URL=http://localhost:5173

ADMIN_NAME=System Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=replace_with_a_strong_password
```

Start the backend:

```bash
npm run dev
```

- Backend URL: `http://localhost:5000`
- Health endpoint: `GET http://localhost:5000/api/health`

## Frontend Setup

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

- Frontend URL: `http://localhost:5173`

## Administrator Account

The backend creates the administrator automatically from `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `backend/.env`.

The seed is safe to run multiple times — it does not create duplicate administrators.

## Main API Endpoints

### Health
- GET /api/health


### Authentication
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me

### Personal Tasks

- POST /api/tasks
- GET /api/tasks
- GET /api/tasks/:id
- PUT /api/tasks/:id
- DELETE /api/tasks/:id


### Optional task filter:

- GET /api/tasks?status=PENDING
- GET /api/tasks?status=COMPLETED

### Administrator

- GET /api/admin/stats
- GET /api/admin/users
- GET /api/admin/tasks
- PATCH /api/admin/users/:id/status


## User Roles

**USER** — Can manage only their own tasks.

**ADMIN** — Can:
- Manage personal tasks
- View all users
- View all tasks
- View statistics
- Activate users
- Deactivate users

## Security

- Passwords are hashed using bcrypt.
- JWT protects authenticated routes.
- Role middleware protects administrator APIs.
- Task ownership is checked for every personal task operation.
- Password hashes are never returned through API responses.
- Public registration cannot create administrators.
- Deactivated users cannot log in or continue using existing tokens.
- Environment files are ignored by Git.

## Frontend Production Build

```bash
cd frontend
npm run build
```

Production files are created inside `frontend/dist`.

## Backend Production Start

```bash
cd backend
npm start
```

## Important Notes

- Never commit `.env` files.
- Never expose the JWT secret.
- Never expose database credentials.
- Never expose the administrator password.
- Change default credentials before deployment.
- Configure the deployed frontend URL in backend CORS.
- Configure the deployed backend URL in the frontend environment.
- Configure frontend route fallback on the hosting platform.

## Future Improvements

- Password reset
- Email verification
- Refresh tokens
- Pagination
- Search
- Task priority
- Task categories
- Team tasks
- File attachments
- Notifications
- Audit logging
- Automated tests
- Docker support
- Cloud deployment