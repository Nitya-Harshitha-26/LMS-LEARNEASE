# 🎓 LearnEase - Learning Management System

<div align="center">

![LearnEase](https://img.shields.io/badge/LearnEase-Learning%20Management%20System-2563eb?style=for-the-badge&logo=bookstack&logoColor=white)
![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb)
![JWT](https://img.shields.io/badge/JWT-Authentication-orange?style=flat-square)

**A modern Learning Management System (LMS) that enables students, teachers, and administrators to manage courses, quizzes, and learning progress through a secure role-based platform.**

[Features](#-features) • [Tech Stack](#-tech-stack) • [Installation](#-installation) • [Usage](#-usage) • [API Overview](#-api-overview)

</div>

---

# ✨ Features

## 👨‍🎓 Student Portal

- Secure Registration & Login
- JWT Authentication
- Browse Available Courses
- View Course Details
- Enroll in Courses
- Watch Learning Materials
- Attempt Quizzes
- Track Learning Progress
- Personalized Dashboard

---

## 👨‍🏫 Teacher Portal

- Teacher Authentication
- Upload New Courses
- Create Course Content
- Create Quizzes
- Manage Student Learning
- View Course Statistics
- Upload Learning Resources

---

## 👨‍💼 Admin Portal

- Manage Users
- Manage Courses
- Monitor Platform Activity
- Admin Dashboard
- Role-Based Access Control
- Secure User Management

---

## 📚 Course Management

- Course Upload
- Course Details
- Video & Resource Upload
- Organized Learning Modules
- Course Enrollment
- Course Browsing

---

## 📝 Quiz System

- Create Quizzes
- Attempt Quizzes
- Automatic Score Calculation
- Student Performance Tracking
- Quiz History

---

## 📈 Progress Tracking

- Learning Progress Monitoring
- Completed Course Tracking
- Quiz Performance
- Dashboard Statistics
- Progress Reports

---

## 🔐 Authentication & Security

- JWT Authentication
- Password Encryption
- Protected Routes
- Role-Based Authorization
- Admin Middleware
- Teacher Middleware
- Student Middleware

---

# 🛠 Tech Stack

## Frontend

| Technology | Purpose |
|------------|---------|
| **React.js** | Frontend Framework |
| **Vite** | Build Tool |
| **Tailwind CSS** | UI Styling |
| **React Router** | Routing |
| **Axios** | API Communication |

---

## Backend

| Technology | Purpose |
|------------|---------|
| **Node.js** | Runtime Environment |
| **Express.js** | REST API |
| **MongoDB** | Database |
| **Mongoose** | ODM |
| **JWT** | Authentication |
| **bcrypt.js** | Password Hashing |
| **Multer** | File Upload |

---

## Development Tools

| Tool | Purpose |
|------|---------|
| Git | Version Control |
| GitHub | Source Code Hosting |
| VS Code | Development |
| Postman | API Testing |

---

# 📦 Installation

## Prerequisites

- Node.js (18+)
- MongoDB
- Git

---

## 1️⃣ Clone Repository

```bash
git clone https://github.com/Nitya-Harshitha-26/LMS-LEARNEASE.git

cd LMS-LEARNEASE
```

---

## 2️⃣ Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

Run Backend

```bash
npm start
```

or

```bash
npm run dev
```

---

## 3️⃣ Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at

```
http://localhost:5173
```

Backend runs at

```
http://localhost:5000
```

---

# 🚀 Usage

## Student

1. Register/Login
2. Browse Courses
3. Enroll in Courses
4. Learn from Uploaded Content
5. Attempt Quizzes
6. Track Learning Progress

---

## Teacher

1. Login
2. Upload Courses
3. Create Quizzes
4. Upload Learning Resources
5. Monitor Student Progress

---

## Admin

1. Login
2. Manage Users
3. Manage Courses
4. Monitor Platform
5. Maintain Security

---

# 🔌 API Overview

## Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register` | Register User |
| POST | `/api/users/login` | Login User |

---

## Courses

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/courses` | Get All Courses |
| GET | `/api/courses/:id` | Course Details |
| POST | `/api/courses` | Create Course |
| PUT | `/api/courses/:id` | Update Course |
| DELETE | `/api/courses/:id` | Delete Course |

---

## Quiz

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/quizzes` | Get Quizzes |
| POST | `/api/quizzes` | Create Quiz |
| POST | `/api/quizzes/attempt` | Attempt Quiz |

---

## Progress

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/progress` | Student Progress |
| POST | `/api/progress` | Update Progress |

---

# 📁 Project Structure

```text
LMS-LEARNEASE/

│
├── frontend/
│   ├── public/
│   ├── src/
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── Courses.jsx
│   │   ├── CourseDetail.jsx
│   │   ├── UploadCourse.jsx
│   │   ├── CreateCourse.jsx
│   │   ├── CreateQuiz.jsx
│   │   ├── AttemptQuiz.jsx
│   │   ├── Quiz.jsx
│   │   └── Progress.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Course.js
│   │   ├── Quiz.js
│   │   └── Progress.js
│   │
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── quizRoutes.js
│   │   ├── progressRoutes.js
│   │   └── uploadRoutes.js
│   │
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

---

# 🗄 Database Models

The project consists of the following primary MongoDB collections:

| Collection | Description |
|------------|-------------|
| **Users** | Stores students, teachers, and admins |
| **Courses** | Stores course information |
| **Quizzes** | Quiz questions and answers |
| **Progress** | Student learning progress |

---

# 🔒 Authentication Flow

- User Registration
- Secure Password Hashing using bcrypt
- JWT Token Generation
- Protected API Routes
- Role-Based Authorization

### Roles

- 👨‍🎓 Student
- 👨‍🏫 Teacher
- 👨‍💼 Admin

---

# 🌟 Future Enhancements

- Live Video Classes
- Assignment Submission
- Certificates
- Discussion Forums
- Notifications
- AI-Based Course Recommendation
- Attendance Tracking
- Analytics Dashboard
- Mobile Application

---

# 🤝 Contributing

1. Fork the repository

2. Create a feature branch

```bash
git checkout -b feature/NewFeature
```

3. Commit changes

```bash
git commit -m "Added New Feature"
```

4. Push changes

```bash
git push origin feature/NewFeature
```

5. Open a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

---

# 👩‍💻 Authors

**Nitya Harshitha**

GitHub:
https://github.com/Nitya-Harshitha-26

---

<div align="center">

## ⭐ If you found this project useful, don't forget to star the repository!

**Made with ❤️ using the MERN Stack**

</div>
