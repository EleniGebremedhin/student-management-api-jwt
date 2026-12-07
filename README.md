# Student Management REST API with JWT Authentication

## Project Description

A RESTful API for managing student records with user authentication and role-based authorization. The API is built using Node.js and Express.js, with JWT for authentication and bcrypt for password hashing.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON Web Tokens (JWT)
- bcryptjs
- dotenv

## Features

- User registration and login
- Password hashing using bcrypt
- JWT authentication
- Role-based authorization (Admin and User)
- Student CRUD operations
- Student search and filtering
- Student statistics
- Input validation
- Duplicate email prevention
- Centralized error handling
- Request logging middleware

## Project Structure

```text
student-management-api/
├── controllers/
├── data/
├── middleware/
├── routes/
├── services/
├── utils/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/EleniGebremedhin/student-management-api-jwt.git
```

2. Navigate to the project directory:

```bash
cd student-management-api-jwt
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory:

```env
PORT=5000
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1h
```

5. Start the development server:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

## API Endpoints

### Authentication

| Method | Endpoint             | Description      |
| ------ | -------------------- | ---------------- |
| POST   | `/api/auth/register` | Register a user  |
| POST   | `/api/auth/login`    | Log in a user    |
| GET    | `/api/auth/me`       | Get current user |
| POST   | `/api/auth/logout`   | Log out          |

### Students

| Method | Endpoint                  | Description                | Access     |
| ------ | ------------------------- | -------------------------- | ---------- |
| GET    | `/api/students`           | Get all students           | Admin/User |
| GET    | `/api/students/:id`       | Get student by ID          | Admin/User |
| GET    | `/api/students?name=Sara` | Search students            | Admin/User |
| GET    | `/api/students/stats`     | Get student statistics     | Admin      |
| POST   | `/api/students`           | Create a student           | Admin      |
| PUT    | `/api/students/:id`       | Replace student details    | Admin      |
| PATCH  | `/api/students/:id`       | Partially update a student | Admin      |
| DELETE | `/api/students/:id`       | Delete a student           | Admin      |

## Authentication

Protected endpoints require a JWT token in the Authorization header:

```text
Authorization: Bearer YOUR_TOKEN
```

## Error Handling

The API uses appropriate HTTP status codes, including:

- 200 – Successful request
- 201 – Resource created
- 400 – Bad request
- 401 – Unauthorized
- 403 – Forbidden
- 404 – Resource not found
- 409 – Conflict
- 500 – Internal server error

## Data Storage

This project uses in-memory arrays to store users and student records. Data is reset when the server restarts.

## Testing

API endpoints can be tested using Postman.

## Author

Developed as part of the Nexus Backend Bootcamp.
