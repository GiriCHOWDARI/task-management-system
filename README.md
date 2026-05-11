# Task Management REST API

A full-stack task management platform built with React, Flask, PostgreSQL, SQLAlchemy ORM, and JWT authentication.

---

# Features

## Authentication
- User registration
- Secure login system
- JWT authentication
- Password hashing with Flask-Bcrypt
- Protected API routes

## Task Management
- Create tasks
- Read tasks
- Update tasks
- Delete tasks
- Task status tracking
- User-specific tasks

## Backend
- Flask REST APIs
- PostgreSQL database
- SQLAlchemy ORM
- Alembic database migrations
- JWT-secured endpoints
- Multi-user architecture

## Frontend
- React dashboard
- Tailwind CSS UI
- Dynamic task management
- Protected routes
- Login/Register pages
- CRUD integration with backend APIs

---

# Tech Stack

## Frontend
- React
- Tailwind CSS
- Axios
- React Router DOM

## Backend
- Flask
- Flask-JWT-Extended
- Flask-Bcrypt
- Flask-Migrate
- Flask-CORS
- SQLAlchemy

## Database
- PostgreSQL

---

# Project Structure

```bash
project-root/
│
├── task-management-frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── task-management-backend/
│   ├── migrations/
│   ├── venv/
│   ├── app.py
│   ├── requirements.txt
│   └── .env
│
└── README.md
```

---

# Backend Setup

## 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/task-management-system.git
cd task-management-system
```

---

## 2. Create Virtual Environment

```bash
cd task-management-backend
python -m venv venv
```

Activate virtual environment:

### Windows

```bash
venv\Scripts\activate
```

### Linux/Mac

```bash
source venv/bin/activate
```

---

## 3. Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 4. PostgreSQL Configuration

Create PostgreSQL database:

```sql
CREATE DATABASE task_management_db;
```

Update database URI in `app.py`:

```python
app.config['SQLALCHEMY_DATABASE_URI'] = \
    'postgresql://postgres:YOUR_PASSWORD@localhost/task_management_db'
```

---

## 5. Run Database Migration

```bash
flask db init
flask db migrate -m "Initial migration"
flask db upgrade
```

---

## 6. Run Backend Server

```bash
python app.py
```

Backend runs on:

```bash
http://127.0.0.1:5000
```

---

# Frontend Setup

## 1. Install Dependencies

```bash
cd task-management-frontend
npm install
```

---

## 2. Run Frontend

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# API Endpoints

## Authentication

### Register

```http
POST /api/auth/register
```

### Login

```http
POST /api/auth/login
```

---

## Tasks

### Get Tasks

```http
GET /api/tasks
```

### Create Task

```http
POST /api/tasks
```

### Update Task

```http
PUT /api/tasks/<id>
```

### Delete Task

```http
DELETE /api/tasks/<id>
```

---

# Authentication

Protected routes require JWT token.

Example:

```http
Authorization: Bearer YOUR_TOKEN
```

---

# Sample User

```text
Email: admin@gmail.com
Password: 123456
```

---

# Future Improvements

- Swagger/OpenAPI documentation
- Docker deployment
- Redis caching
- CI/CD pipeline
- Task filtering and search
- Email notifications
- Team collaboration
- Real-time updates

---

# GitHub Push Commands

## Initialize Git

```bash
git init
```

## Add Remote Repository

```bash
git remote add origin https://github.com/YOUR_USERNAME/task-management-system.git
```

## Add Files

```bash
git add .
```

## Commit

```bash
git commit -m "Initial commit"
```

## Push to GitHub

```bash
git branch -M main
git push -u origin main
```

---

# Author

Giri chowdari Vemana

---

# License

This project is for educational and portfolio purposes.