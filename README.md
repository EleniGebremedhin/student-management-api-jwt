# Student Management REST API with JWT Authentication

## Project Description

A RESTful API for managing student records with user authentication and role-based authorization. The API is built using Node.js and Express.js, with JWT for authentication and bcryptjs for password hashing.

The system allows administrators to manage student records, while authenticated regular users can view, search, and filter student information.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON Web Tokens (JWT)
- bcryptjs
- dotenv
- Postman

## Features

### Authentication and Authorization

- User registration and login
- Password hashing using bcryptjs
- JWT-based authentication
- Protected routes using authentication middleware
- Role-based authorization (Admin and User)
- Automatic admin account initialization using environment variables
- Current authenticated user information
- Logout endpoint

### Student Management

- Create, view, update, and delete student records
- Full student updates using PUT
- Partial student updates using PATCH
- Search students by name
- Filter students by course and status
- Student statistics
- Duplicate student email prevention during creation and updates

### Middleware and Validation

- Request logging middleware
- Authentication middleware
- Role authorization middleware
- Student input validation
- Registration and login validation
- Centralized error handling
- Appropriate HTTP status codes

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

### 1. Clone the repository

```bash
git clone https://github.com/EleniGebremedhin/student-management-api-jwt.git
```

### 2. Navigate to the project directory

```bash
cd student-management-api-jwt
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add:

```env
PORT=5000
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1h

ADMIN_NAME=Admin User
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password
```

Replace the example secret and admin credentials with your own values.

The admin account is automatically initialized when the server starts. Keep your `.env` file private and never upload it to GitHub.

### 5. Start the development server

```bash
npm run dev
```

The API runs at:

`http://localhost:5000`

## API Endpoints

### Authentication

| Method | Endpoint             | Description                  | Access        |
| ------ | -------------------- | ---------------------------- | ------------- |
| POST   | `/api/auth/register` | Register a new user          | Public        |
| POST   | `/api/auth/login`    | Log in a user                | Public        |
| GET    | `/api/auth/me`       | Get current user information | Authenticated |
| POST   | `/api/auth/logout`   | Log out                      | Authenticated |
| GET    | `/api/auth/admin`    | Test admin access            | Admin         |

Public registration creates regular user accounts. Admin accounts are initialized separately using environment variables.

### Students

| Method | Endpoint                                      | Description                | Access     |
| ------ | --------------------------------------------- | -------------------------- | ---------- |
| GET    | `/api/students`                               | Get all students           | Admin/User |
| GET    | `/api/students/:id`                           | Get student by ID          | Admin/User |
| GET    | `/api/students?name=Sara`                     | Search students by name    | Admin/User |
| GET    | `/api/students?course=Software%20Engineering` | Filter by course           | Admin/User |
| GET    | `/api/students?status=active`                 | Filter by status           | Admin/User |
| GET    | `/api/students/stats`                         | Get student statistics     | Admin      |
| POST   | `/api/students`                               | Create a student           | Admin      |
| PUT    | `/api/students/:id`                           | Update student details     | Admin      |
| PATCH  | `/api/students/:id`                           | Partially update a student | Admin      |
| DELETE | `/api/students/:id`                           | Delete a student           | Admin      |

## Authentication

Protected endpoints require a valid JWT token in the Authorization header.

```text
Authorization: Bearer YOUR_TOKEN
```

To access protected endpoints:

1. Register or log in.
2. Copy the JWT token returned after login.
3. Select Bearer Token in Postman's Authorization tab.
4. Paste the token and send your request.

## Role-Based Authorization

The API supports two user roles:

- **Admin:** Can manage student records, access student statistics, and perform administrative operations.
- **User:** Can view, search, and filter student records but cannot create, update, or delete records.

Unauthorized requests return appropriate HTTP status codes.

## Error Handling

The API uses appropriate HTTP status codes:

| Status Code | Description                            |
| ----------- | -------------------------------------- |
| 200         | Successful request                     |
| 201         | Resource created                       |
| 400         | Bad request or validation error        |
| 401         | Unauthorized or invalid authentication |
| 403         | Forbidden                              |
| 404         | Resource not found                     |
| 409         | Conflict, such as duplicate email      |
| 500         | Internal server error                  |

Error responses include a success status and an explanatory message.

## Data Storage

This project uses in-memory JavaScript arrays to store user accounts and student records.

Data is reset when the server restarts. The admin account is initialized again from the environment variables when the server starts.

## Testing

API endpoints can be tested using Postman.

The following operations have been tested:

- User registration and login
- Invalid login credentials
- Accessing protected routes without a token
- Accessing protected routes with an invalid token
- Admin and regular user permissions
- Student creation and retrieval
- Student search and filtering
- Student PUT and PATCH updates
- Student deletion
- Duplicate email prevention
- Student statistics
- Invalid student IDs and missing routes
- Current authenticated user information

## Security

- Passwords are hashed before storage.
- JWT secrets and admin credentials are stored in environment variables.
- The `.env` file is excluded from Git using `.gitignore`.
- Protected routes require valid authentication.
- Administrative operations require the admin role.
- Passwords are not included in user responses.

## Author

Developed as part of the Nexus Backend Bootcamp.
