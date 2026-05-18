# Employee Management Backend

## 1. Project Overview

The Employee Management Backend is a RESTful API built with Node.js and Express that manages employee and department information. It provides authentication, user signup/login, and CRUD operations for managing employees and departments with role-based access control.

**Key Features:**
- User authentication with JWT tokens
- Employee management (Create, Read, Update, Delete)
- Department management
- Password encryption with bcrypt
- Database persistence with MySQL
- CORS enabled for cross-origin requests
- Comprehensive error handling

---

## 2. Tech Stack Used

### Backend Framework
- **Node.js** - Runtime environment
- **Express.js** - Web framework for building REST APIs

### Database
- **MySQL** - Relational database
- **Sequelize** - ORM for Node.js (Object-Relational Mapping)

### Authentication & Security
- **JWT (jsonwebtoken)** - Token-based authentication
- **bcrypt** - Password hashing and encryption

### Additional Libraries
- **dotenv** - Environment variable management
- **cors** - Cross-Origin Resource Sharing middleware
- **nodemon** - Development tool for automatic restart on file changes
- **mysql2** - MySQL client for Node.js

### Development Tools
- **npm** - Package manager

---

## 3. Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL server (running locally or remotely)
- npm (comes with Node.js)

### Installation Steps

1. **Clone or extract the project**
   ```bash
   cd "e:\interview\Node js Assignment"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a `.env` file** in the root directory with the following variables:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=employee_db
   PORT=5000
   JWT_SECRET=your_jwt_secret_key
   ```

   **Example:**
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=mysql123
   DB_NAME=employee_db
   PORT=5000
   JWT_SECRET=mysecretkey123
   ```

4. **Create the MySQL database**
   ```sql
   CREATE DATABASE employee_db;
   ```

5. **Start the server**
   ```bash
   npm run server
   ```

   The server will start on `http://localhost:5000` and automatically sync the database tables.

---

## 4. Folder Structure Explanation

```
Node js Assignment/
├── src/
│   ├── app.js                      # Express app configuration and routes
│   ├── server.js                   # Server entry point
│   ├── config/
│   │   └── db.js                   # Database connection configuration
│   ├── controllers/
│   │   ├── auth.controller.js      # Authentication logic (login, signup)
│   │   ├── employee.controller.js  # Employee CRUD operations
│   │   └── department.controller.js # Department operations
│   ├── middleware/
│   │   └── auth.middleware.js      # JWT authentication middleware
│   ├── models/
│   │   ├── index.js                # Model associations and exports
│   │   ├── user.model.js           # User database schema
│   │   ├── employee.model.js       # Employee database schema
│   │   └── department.model.js     # Department database schema
│   ├── routes/
│   │   ├── auth.routes.js          # Authentication endpoints
│   │   ├── employee.routes.js      # Employee endpoints
│   │   └── department.routes.js    # Department endpoints
│   └── seed/
│       ├── admin.seed.js           # Initialize admin user
│       └── department.seed.js      # Initialize departments
├── package.json                    # Project dependencies and scripts
├── .env                            # Environment variables (not in repo)
└── README.md                       # This file
```

### File Descriptions

| File/Folder | Purpose |
|------------|---------|
| `app.js` | Configures Express, sets up middleware, and registers routes |
| `server.js` | Entry point; connects to database and starts the server |
| `config/db.js` | MySQL database connection using Sequelize |
| `controllers/` | Business logic for each API endpoint |
| `middleware/` | JWT authentication verification |
| `models/` | Database schema definitions and associations |
| `routes/` | API route definitions and controller bindings |
| `seed/` | Database seed scripts for initial data |

---

## 5. API Details

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Sign Up
- **URL:** `/auth/signup`
- **Method:** `POST`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
  ```

#### Login
- **URL:** `/auth/login`
- **Method:** `POST`
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "message": "Login successful",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

---

### Employee Endpoints (Protected with JWT)

All employee endpoints require an `Authorization` header with a valid JWT token:
```
Authorization: Bearer <your_jwt_token>
```

#### Create Employee
- **URL:** `/employees`
- **Method:** `POST`
- **Body:**
  ```json
  {
    "employeeId": "EMP001",
    "name": "Shylash Maran",
    "departmentId": 1,
    "email": "shylash@gmail.com",
    "mobileNumber": "9876543210",
    "department": "IT",
    "joiningDate": "2026-05-18",
    "status": "Active"
  }
  ```
- **Response:** `201 Created` with employee object

#### Get All Employees
- **URL:** `/employees`
- **Method:** `GET`
- **Query Parameters:**
  - `search` - Search by employee name
  - `department` - Filter by department
  - `status` - Filter by status (Active/Inactive)
- **Example:** `/employees?search=Shylash&department=IT&status=Active`
- **Response:** `200 OK` with array of employees

#### Get Employee by ID
- **URL:** `/employees/:id`
- **Method:** `GET`
- **Response:** `200 OK` with employee object

#### Update Employee
- **URL:** `/employees/:id`
- **Method:** `PUT`
- **Body:** Any fields to update
  ```json
  {
    "status": "Inactive"
  }
  ```
- **Response:** `200 OK` with updated employee object

#### Delete Employee
- **URL:** `/employees/:id`
- **Method:** `DELETE`
- **Response:** `200 OK` with success message

---

### Department Endpoints (Protected with JWT)

#### Create Department
- **URL:** `/departments`
- **Method:** `POST`
- **Body:**
  ```json
  {
    "name": "Marketing",
    "description": "Marketing Department"
  }
  ```
- **Response:** `201 Created` with department object

#### Get All Departments
- **URL:** `/departments`
- **Method:** `GET`
- **Response:** `200 OK` with array of departments

---

## 6. Database Details

### Database Name
```
employee_db
```

### Tables & Schemas

#### Users Table
| Column | Type | Constraints |
|--------|------|------------|
| `id` | INTEGER | PRIMARY KEY, AUTO_INCREMENT |
| `name` | VARCHAR(255) | NOT NULL |
| `email` | VARCHAR(255) | NOT NULL, UNIQUE |
| `password` | VARCHAR(255) | NOT NULL |
| `createdAt` | DATETIME | Default: NOW() |
| `updatedAt` | DATETIME | Default: NOW() |

#### Employees Table
| Column | Type | Constraints |
|--------|------|------------|
| `id` | INTEGER | PRIMARY KEY, AUTO_INCREMENT |
| `employeeId` | VARCHAR(255) | NOT NULL, UNIQUE |
| `name` | VARCHAR(255) | NOT NULL |
| `departmentId` | INTEGER | NOT NULL, FOREIGN KEY → Departments(id) |
| `email` | VARCHAR(255) | NOT NULL, UNIQUE |
| `mobileNumber` | VARCHAR(10) | NOT NULL |
| `department` | VARCHAR(255) | NOT NULL |
| `joiningDate` | DATE | NOT NULL |
| `status` | ENUM('Active', 'Inactive') | DEFAULT: 'Active' |
| `createdAt` | DATETIME | Default: NOW() |
| `updatedAt` | DATETIME | Default: NOW() |

#### Departments Table
| Column | Type | Constraints |
|--------|------|------------|
| `id` | INTEGER | PRIMARY KEY, AUTO_INCREMENT |
| `name` | VARCHAR(255) | NOT NULL, UNIQUE |
| `description` | VARCHAR(255) | OPTIONAL |
| `createdAt` | DATETIME | Default: NOW() |
| `updatedAt` | DATETIME | Default: NOW() |

### Database Relationships

```
Department (1) ──────── (Many) Employee
  ├─ Department.hasMany(Employee)
  └─ Employee.belongsTo(Department)
```

- A department can have multiple employees
- Each employee belongs to exactly one department
- Foreign key: `Employee.departmentId` → `Department.id`
- ON DELETE CASCADE enabled for referential integrity

### Sample Default Data

The application automatically creates the following departments on startup:
1. **IT** - Information Technology
2. **HR** - Human Resources
3. **Finance** - Finance Department
4. **Sales** - Sales Department

---

## Notes

- **JWT Token:** Expires in 1 day (24 hours)
- **Password Hashing:** All passwords are hashed using bcrypt with 10 salt rounds
- **CORS:** Enabled for all origins
- **Database Sync:** Uses `alter: true` mode to preserve data across restarts
- **Error Handling:** Comprehensive error messages for debugging

---

## License

This project is provided as-is for educational purposes.
