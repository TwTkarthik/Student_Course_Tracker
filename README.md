# 🎓 Student Course Tracker — MERN Stack

A production-ready full-stack web app for students to manage courses, assignments, and track academic progress.

---

## 🏗️ Tech Stack

| Layer      | Technology |
|------------|------------|
| Frontend   | React + Vite, React Router, Axios, Recharts |
| Backend    | Node.js + Express.js |
| Database   | MongoDB + Mongoose |
| Auth       | JWT + bcryptjs |
| Styling    | Vanilla CSS (dark mode, glassmorphism) |

---

## 📁 Folder Structure

```
mongodb_project/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── courseController.js
│   │   └── assignmentController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Course.js
│   │   └── Assignment.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── courseRoutes.js
│   │   └── assignmentRoutes.js
│   ├── server.js
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── api/axios.js
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── CourseCard.jsx
    │   │   ├── AssignmentItem.jsx
    │   │   └── StatsCard.jsx
    │   ├── context/AuthContext.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Courses.jsx
    │   │   ├── CourseDetail.jsx
    │   │   └── Assignments.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    └── vite.config.js
```

---

## ⚙️ Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/try/download/community) running locally on port **27017**
  - Or use a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

---

## 🚀 Running Locally

### 1. Start MongoDB
Make sure MongoDB is running locally:
```bash
mongod
```
Or use MongoDB Compass / Atlas and update `MONGO_URI` in `backend/.env`.

---

### 2. Start the Backend

```bash
cd backend
npm install        # only first time
npm run dev        # starts on http://localhost:5000
```

Backend `.env` (already created at `backend/.env`):
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/student_course_tracker
JWT_SECRET=your_super_secret_jwt_key_change_in_production
NODE_ENV=development
```

---

### 3. Start the Frontend

```bash
cd frontend
npm install        # only first time
npm run dev        # starts on http://localhost:5173
```

Open **http://localhost:5173** in your browser.

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint              | Access  | Description       |
|--------|-----------------------|---------|-------------------|
| POST   | /api/auth/register    | Public  | Register user     |
| POST   | /api/auth/login       | Public  | Login user        |
| GET    | /api/auth/me          | Private | Get current user  |

### Courses
| Method | Endpoint              | Access  | Description             |
|--------|-----------------------|---------|-------------------------|
| GET    | /api/courses          | Private | Get all (+ search)      |
| POST   | /api/courses          | Private | Create course           |
| GET    | /api/courses/:id      | Private | Get single + assignments|
| PUT    | /api/courses/:id      | Private | Update course           |
| DELETE | /api/courses/:id      | Private | Delete course           |

### Assignments
| Method | Endpoint                          | Access  | Description         |
|--------|-----------------------------------|---------|---------------------|
| GET    | /api/assignments                  | Private | Get all (+ filter)  |
| GET    | /api/assignments/stats            | Private | Dashboard stats     |
| GET    | /api/assignments/course/:courseId | Private | By course           |
| POST   | /api/assignments                  | Private | Create              |
| PUT    | /api/assignments/:id              | Private | Update / toggle     |
| DELETE | /api/assignments/:id              | Private | Delete              |

---

## ✨ Features

- 🔐 JWT auth with bcrypt password hashing
- 🎓 Full CRUD for courses with progress tracking
- 📝 Full CRUD for assignments with status toggle
- 📊 Dashboard with stats and pie chart
- 🔍 Course search (name, code, instructor)
- 🔎 Filter assignments by status / course
- 📅 Sort assignments by due date
- ⚠️ Overdue assignment highlighting
- 🔔 Upcoming deadlines on dashboard
- 📱 Fully responsive — mobile friendly
- 🌙 Premium dark mode design
