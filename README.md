# 📌 Task Assignment Management System

## 📖 Project Overview

The Task Assignment Management System is a full-stack web application designed to help managers assign tasks to team members and track their progress.
It implements secure authentication, role-based access control, and ensures proper scheduling rules using a database-backed system.

---

## 🎯 Objective

* Enable managers to create and assign tasks
* Allow members to view assigned tasks
* Enforce scheduling constraints
* Maintain persistent data using a database

---

## 👥 User Roles & Permissions

### 👨‍💼 Manager

* Register and log in
* Create tasks with start date and deadline
* Assign tasks to members
* View all tasks and assignments

### 👨‍💻 Member

* Register and log in
* View assigned tasks
* (Optional) Update task progress

---

## ⚙️ Tech Stack

### 🔹 Frontend

* React (Vite)
* Axios
* React Router DOM

### 🔹 Backend

* Node.js
* Express.js

### 🔹 Database

* MongoDB (Mongoose)

### 🔹 Authentication

* JSON Web Token (JWT)
* bcrypt.js (password hashing)

---

## 🔐 Authentication & Security

* JWT-based authentication
* Protected API routes
* Role-based authorization (Manager / Member)
* Passwords stored securely using hashing

---

## 📋 Features

* User Registration & Login
* Role-based dashboards
* Task creation and assignment
* Task viewing for members
* Persistent database storage
* Real-time data reflection
* Business rule enforcement

---

## ⚠️ Business Rule (Critical)

A task deadline must not be earlier than its start date.
If violated, task creation is rejected.

---

## 🗄️ Database Schema

### 👤 User

* name: String
* email: String (unique)
* password: String (hashed)
* role: "manager" | "member"

### 📋 Task

* title: String
* description: String
* startDate: Date
* deadline: Date
* assignedTo: User (ObjectId)
* createdBy: Manager (ObjectId)

---

## 🔌 API Endpoints

### 🔐 Auth Routes

* `POST /auth/register` → Register user
* `POST /auth/login` → Login and get JWT token

---

### 📋 Task Routes

#### Manager Only

* `POST /tasks` → Create task
* `GET /tasks` → View all tasks

#### Member

* `GET /tasks/my` → View assigned tasks

---

## ▶️ How to Run the Project

### 🔹 Backend Setup

```bash
cd backend
npm install
node server.js
```

### 🔹 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🌐 Application Flow

1. User registers with role (Manager / Member)
2. User logs in and receives JWT token
3. Token is used to access protected APIs
4. Manager creates and assigns tasks
5. Members view assigned tasks
6. Data is stored and retrieved from MongoDB

---

## 📦 Project Structure

```
task-management-system/
│
├── backend/
├── frontend/
└── README.md
```

---

## 🚀 Future Enhancements

* Task status updates (In Progress / Completed)
* Notifications system
* UI improvements
* Deployment using cloud services

---

## 📌 Evaluation Focus

* Date validation logic
* Role-based access control
* JWT authentication
* End-to-end functionality
* Database persistence

---

## 🔗 Deployment Links

* Frontend: (Add your link here)
* Backend: (Add your link here)

---

## 👨‍💻 Author

Developed as part of Full Stack Development Assignment.
