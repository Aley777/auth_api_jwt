<div align="center">

# 🔐 Auth API JWT

A production-ready RESTful Authentication API built with **Node.js**, **Express.js**, **MongoDB**, and **JWT**.

Secure authentication system with JWT, Refresh Tokens, Role-Based Authorization, Swagger documentation, Docker support, automated testing, and CI/CD.

![Node.js](https://img.shields.io/badge/Node.js-22-green?logo=node.js)
![Express](https://img.shields.io/badge/Express-5-black?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?logo=mongodb)
![JWT](https://img.shields.io/badge/Auth-JWT-blue)
![Docker](https://img.shields.io/badge/Docker-Ready-blue?logo=docker)
![Jest](https://img.shields.io/badge/Test-Jest-red?logo=jest)
![GitHub Actions](https://img.shields.io/badge/CI-GitHub%20Actions-blue?logo=githubactions)
![License](https://img.shields.io/badge/License-MIT-yellow)

</div>

---

# 🚀 Live Demo

### API

https://auth-api-jwt-gwae.onrender.com

### Swagger Documentation

https://auth-api-jwt-gwae.onrender.com/api-docs

## 📸 Swagger Preview

![Swagger UI](image.png)

---

# ✨ Features

- ✅ User Registration
- ✅ User Login
- ✅ JWT Authentication
- ✅ Refresh Token Authentication
- ✅ Protected Routes
- ✅ Role-Based Authorization (Admin/User)
- ✅ User Profile Management
- ✅ Update Profile
- ✅ Change Password
- ✅ Delete Account
- ✅ Global Error Handling
- ✅ Request Validation
- ✅ Helmet Security
- ✅ Rate Limiting
- ✅ Swagger Documentation
- ✅ Docker Support
- ✅ Docker Compose
- ✅ GitHub Actions CI
- ✅ Jest + Supertest Tests
- ✅ MongoDB Atlas
- ✅ Render Deployment

---

# 🛠 Tech Stack

## Backend

- Node.js
- Express.js

## Database

- MongoDB Atlas
- Mongoose

## Authentication

- JSON Web Token (JWT)
- Refresh Token
- bcrypt

## Validation

- express-validator

## Security

- Helmet
- CORS
- Express Rate Limit

## Testing

- Jest
- Supertest

## Documentation

- Swagger UI

## DevOps

- Docker
- Docker Compose
- GitHub Actions
- Render

---

# 📂 Project Structure

```text
auth_api_jwt/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   └── app.js
│
├── tests/
│   ├── health.test.js
│   ├── register.test.js
│   ├── login.test.js
│   ├── profile.test.js
│   ├── password.test.js
│   ├── delete.test.js
│   └── refresh.test.js
│
├── Dockerfile
├── docker-compose.yml
├── server.js
├── package.json
└── README.md
```

---

# ⚙ Environment Variables

Create a `.env` file.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_access_token_secret

JWT_REFRESH_SECRET=your_refresh_token_secret
```

---

# 📦 Installation

Clone the repository

```bash
git clone https://github.com/Aley777/auth_api_jwt.git
```

Move into the project

```bash
cd auth_api_jwt
```

Install dependencies

```bash
npm install
```

---

# ▶ Running Locally

Development

```bash
npm run dev
```

Production

```bash
npm start
```

---

# 🐳 Docker

Build image

```bash
docker build -t auth-api-jwt .
```

Run container

```bash
docker run -p 5000:5000 --env-file .env auth-api-jwt
```

Docker Compose

```bash
docker compose up
```

---

# 🧪 Running Tests

Run all tests

```bash
npm test
```

Current test suite includes:

- Health Check
- Register
- Login
- Get Profile
- Update Profile
- Change Password
- Delete Account
- Refresh Token

**32+ automated integration tests**

![Test Results](image-1.png)

---

# 🔒 Authentication Flow

```text
Register
    │
    ▼
Login
    │
    ▼
Access Token + Refresh Token
    │
    ▼
Protected Routes
    │
    ▼
Refresh Token
    │
    ▼
New Access Token
```

---

# 📚 API Documentation

Swagger UI

```
/api-docs
```

Example:

```
https://auth-api-jwt-gwae.onrender.com/api-docs
```
![API](image-2.png)

---

# 📌 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| POST | `/api/auth/refresh-token` | Generate new access token |
| GET | `/api/auth/profile` | Get current profile |
| PATCH | `/api/auth/profile` | Update profile |
| PATCH | `/api/auth/change-password` | Change password |
| DELETE | `/api/auth/profile` | Delete account |
| GET | `/api/auth/users` | Admin only |

---

# 📈 Future Improvements

- Email Verification
- Forgot Password
- Password Reset via Email
- OAuth (Google / GitHub Login)
- Redis Token Blacklist
- User Avatar Upload
- API Versioning
- Logging with Winston
- Unit Test Coverage Report

---

# 👨‍💻 Author

**Aleyna Aydoğdu**

Software Engineering

GitHub

https://github.com/Aley777

LinkedIn

https://www.linkedin.com/in/aleyna-aydo%C4%9Fdu-370a85307/

---

# 📄 License

This project is licensed under the MIT License.