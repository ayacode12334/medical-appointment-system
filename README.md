# 🩺 Medical Appointment System API

A RESTful backend API for managing medical appointments between patients and doctors.

The system allows patients to book and manage appointments, doctors to manage their profiles and schedules, and administrators to oversee doctors and appointments.

## ✨ Features

* User registration and login
* Password hashing with bcrypt
* JWT-based authentication
* Role-based authorization
* Patient appointment management
* Doctor profile management
* Doctor schedule management
* Appointment status management
* Doctor and specialty search
* Appointment filtering
* MongoDB database integration using Mongoose
* Swagger API documentation
* Centralized error handling

## 👥 User Roles

### Patient

* Register and login
* View doctors
* View doctor schedules
* Book appointments
* View appointment history
* Cancel appointments before the scheduled time

### Doctor

* Register and login
* Create and update professional profile
* Manage personal schedules
* View appointments
* Confirm, complete, or cancel appointments

### Admin

* Manage doctors
* View all appointments
* Remove inactive doctors

## 🛠️ Tech Stack

* Node.js
* TypeScript
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt
* Swagger
* dotenv

## 📁 Project Structure

```text
src/
├── config/
│   ├── db.ts
│   └── swagger.ts
│
├── controllers/
│   ├── appointment.controller.ts
│   ├── auth.controller.ts
│   ├── doctorProfile.controller.ts
│   └── schedule.controller.ts
│
├── middlewares/
│   ├── auth.middleware.ts
│   ├── errorHandler.middleware.ts
│   └── role.middleware.ts
│
├── models/
│   ├── appointment.model.ts
│   ├── doctorProfile.model.ts
│   ├── schedule.model.ts
│   └── user.model.ts
│
├── routes/
│   ├── appointment.router.ts
│   ├── auth.router.ts
│   ├── doctorProfile.router.ts
│   └── schedule.router.ts
│
└── server.ts
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd medical-appointment-system
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=3002
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Do not commit the `.env` file to GitHub.

### 4. Run the development server

```bash
npm run dev
```

The API will run locally on:

```text
http://localhost:3000
```

## 📚 API Documentation

Swagger UI is available at:

```text
http://localhost:3000/api-docs
```

## 🔐 Authentication

Protected endpoints require a JWT token in the request header:

```text
Authorization: Bearer YOUR_TOKEN
```

## 📌 Main API Endpoints

### Authentication

```text
POST /auth/register
POST /auth/login
```

### Doctors

```text
GET    /doctors
PUT    /doctors/profile
DELETE /doctors/:id
```

### Schedules

```text
POST   /schedules
GET    /schedules
PUT    /schedules/:id
DELETE /schedules/:id
```

### Appointments

```text
POST  /appointments
GET   /appointments/my
GET   /appointments/doctor
GET   /appointments/all
PATCH /appointments/:id/cancel
PATCH /appointments/:id/status
```

## 📋 Business Rules

* Patients can only book appointments for future dates.
* A patient cannot book the same doctor and time slot twice.
* Doctors can only manage their own schedules.
* Patients can only cancel their own appointments before the scheduled time.
* Completed appointments cannot be cancelled or edited.
* Doctors can manage the status of their own appointments.
* Only administrators can manage doctors and view all appointments.

## 🧪 Testing

The API can be tested using Swagger UI or an API client such as Postman.

