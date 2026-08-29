# Medical Appointment System

A RESTful backend API for a medical appointment system, built with Node.js, TypeScript, Express.js, and MongoDB.

## Technologies

* Node.js
* TypeScript
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt
* Swagger

## Features

* User registration and login
* JWT authentication
* Role-based authorization
* Patient, Doctor, and Admin roles
* Doctor schedule management
* Doctor profile management
* Appointment management
* MongoDB database integration
* Swagger API documentation

## Project Structure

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

## Installation

Clone the repository:

```bash
git clone https://github.com/ayacode12334/medical-appointment-system.git
```

Navigate to the project:

```bash
cd medical-appointment-system
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory and add your own configuration:

```env
PORT=3002
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Do not upload the `.env` file to GitHub.

## Running the Project

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Start the production build:

```bash
npm start
```

## API Documentation

When the server is running, Swagger documentation is available at:

```text
http://localhost:3002/api-docs
```

## Database Models

The system includes the following main models:

* User
* Appointment
* Schedule
* DoctorProfile

## Authentication & Authorization

The API uses JWT for authentication and bcrypt for password hashing.

Access to protected operations is controlled using authentication and role-based authorization middleware.

## GitHub Repository

https://github.com/ayacode12334/medical-appointment-system
