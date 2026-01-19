# E-Learning Platform Backend API

A professional, production-ready backend for an e-learning platform built with Node.js, Express, and MongoDB.

## 🚀 Features

- **Authentication & Authorization**
  - JWT-based authentication with httpOnly cookies
  - Role-based access control (User/Admin)
  - Secure password hashing with bcrypt
  - Rate limiting on auth endpoints

- **Course Management**
  - Full CRUD operations for courses
  - Auto-generated SEO-friendly slugs
  - Advanced filtering, search, and pagination
  - Lesson management with progress tracking

- **Enrollment System**
  - Course enrollment with duplicate prevention
  - Progress tracking per lesson
  - Automatic completion detection
  - Enrollment analytics

- **Admin Dashboard**
  - User management
  - Platform statistics and reports
  - Role management
  - Top courses analytics

- **Security**
  - Helmet for security headers
  - MongoDB sanitization
  - CORS configuration
  - Input validation with Zod
  - Rate limiting

## 📋 Prerequisites

- Node.js >= 18.0.0
- MongoDB (local or Atlas)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository** (or navigate to backend folder)

```bash
cd backend
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure environment variables**

```bash
cp .env.example .env
```

Edit `.env` and update the values:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/elearning-platform
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
```

4. **Start MongoDB** (if using local installation)

```bash
mongod
```

5. **Seed sample courses** (optional)

```bash
npm run seed
```

6. **Start the server**

```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

Server will be running at `http://localhost:5000`

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── db.js              # MongoDB connection
│   │   └── cors.js            # CORS configuration
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── courses.controller.js
│   │   ├── enrollments.controller.js
│   │   └── admin.controller.js
│   ├── middleware/
│   │   ├── auth.js            # JWT authentication
│   │   ├── requireRole.js     # Role-based access
│   │   ├── validate.js        # Zod validation
│   │   ├── errorHandler.js    # Global error handling
│   │   └── asyncHandler.js    # Async wrapper
│   ├── models/
│   │   ├── User.js
│   │   ├── Course.js
│   │   └── Enrollment.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── courses.routes.js
│   │   ├── enrollments.routes.js
│   │   └── admin.routes.js
│   ├── utils/
│   │   ├── slugify.js         # Slug generation
│   │   └── apiFeatures.js     # Query filters
│   ├── validators/
│   │   ├── auth.validator.js
│   │   ├── course.validator.js
│   │   └── enrollment.validator.js
│   ├── seed/
│   │   └── seedCourses.js     # Sample data
│   └── server.js              # Entry point
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication

| Method | Endpoint           | Access  | Description       |
| ------ | ------------------ | ------- | ----------------- |
| POST   | `/api/auth/signup` | Public  | Register new user |
| POST   | `/api/auth/login`  | Public  | Login user        |
| GET    | `/api/auth/me`     | Private | Get current user  |
| POST   | `/api/auth/logout` | Private | Logout user       |

### Courses

| Method | Endpoint             | Access | Description                    |
| ------ | -------------------- | ------ | ------------------------------ |
| GET    | `/api/courses`       | Public | Get all courses (with filters) |
| GET    | `/api/courses/:slug` | Public | Get single course by slug      |
| POST   | `/api/courses`       | Admin  | Create new course              |
| PUT    | `/api/courses/:id`   | Admin  | Update course                  |
| DELETE | `/api/courses/:id`   | Admin  | Delete course                  |

**Query Parameters for GET /api/courses:**

- `search` - Search in title/description
- `category` - Filter by category
- `difficulty` - Filter by difficulty
- `price` - 'free' | 'paid' or use minPrice/maxPrice
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `sort` - Sort field (default: -createdAt)

### Enrollments

| Method | Endpoint                        | Access  | Description            |
| ------ | ------------------------------- | ------- | ---------------------- |
| POST   | `/api/enroll`                   | Private | Enroll in a course     |
| GET    | `/api/enrollments/me`           | Private | Get my enrollments     |
| GET    | `/api/enrollments/:id`          | Private | Get single enrollment  |
| PUT    | `/api/enrollments/:id/progress` | Private | Update lesson progress |

### Admin

| Method | Endpoint                    | Access | Description             |
| ------ | --------------------------- | ------ | ----------------------- |
| GET    | `/api/admin/users`          | Admin  | Get all users           |
| GET    | `/api/admin/reports`        | Admin  | Get platform statistics |
| PATCH  | `/api/admin/users/:id/role` | Admin  | Update user role        |

## 🔐 Creating an Admin User

### Method 1: Manual MongoDB Update

```bash
# Connect to MongoDB
mongosh

# Switch to database
use elearning-platform

# Update a user's role to admin
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

### Method 2: Create Admin Script

Create a file `createAdmin.js`:

```javascript
require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./src/models/User");

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const admin = await User.create({
    name: "Admin User",
    email: "admin@example.com",
    passwordHash: "Admin@123", // Will be hashed
    role: "admin",
  });

  console.log("Admin created:", admin.email);
  process.exit(0);
};

createAdmin().catch(console.error);
```

Run:

```bash
node createAdmin.js
```

## 📝 Example API Usage

### Register a User

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123"
  }'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

### Get Courses with Filters

```bash
# Free web development courses
curl "http://localhost:5000/api/courses?category=Web+Development&price=free"

# Search courses
curl "http://localhost:5000/api/courses?search=react&difficulty=Advanced"

# Paginated results
curl "http://localhost:5000/api/courses?page=2&limit=5"
```

### Enroll in Course

```bash
curl -X POST http://localhost:5000/api/enroll \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "courseId": "COURSE_ID_HERE"
  }'
```

### Update Progress

```bash
curl -X PUT http://localhost:5000/api/enrollments/ENROLLMENT_ID/progress \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "lessonId": "LESSON_ID",
    "completed": true
  }'
```

## 🔒 Security Best Practices

1. **Change JWT_SECRET** in production to a strong random string
2. **Use HTTPS** in production (set `NODE_ENV=production`)
3. **Enable MongoDB authentication** in production
4. **Use environment variables** for all sensitive data
5. **Rate limiting** is enabled on auth routes
6. **Input validation** with Zod on all endpoints
7. **Password requirements**: 8+ chars, uppercase, lowercase, number

## 🚢 Deployment

### Environment Variables for Production

```env
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname
JWT_SECRET=super-strong-random-secret-key
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=https://yourdomain.com
```

### MongoDB Atlas Setup

1. Create cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get connection string
3. Whitelist your server IP
4. Update MONGO_URI in .env

### Deploy to Services

- **Heroku**: Add `Procfile` with `web: node src/server.js`
- **Railway/Render**: Use auto-detection or specify start command
- **AWS/DigitalOcean**: Use PM2 for process management

## 🧪 Testing

Test with your preferred API client:

- Postman
- Insomnia
- Thunder Client (VS Code)
- curl

Import the endpoints and start testing!

## 📄 License

MIT

## 👨‍💻 Author

Backend developed as a production-ready API for e-learning platforms.

---

**Need help?** Check the code comments or review the validators for request schemas.
