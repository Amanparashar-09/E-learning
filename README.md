# Full-Stack E-Learning Platform

A modern, production-ready e-learning platform with React frontend and Node.js backend.

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.0.0
- MongoDB (local or Atlas)
- npm or yarn

### 1. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file (already created)
# Edit backend/.env if needed

# Seed sample courses (optional)
npm run seed

# Start backend server
npm run dev
```

Backend will run on **http://localhost:5000**

### 2. Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file (already created)
# Edit frontend/.env if needed

# Start frontend dev server
npm run dev
```

Frontend will run on **http://localhost:5173**

## 📁 Project Structure

```
Enginow2/
├── backend/           # Node.js + Express + MongoDB
│   ├── src/
│   │   ├── config/    # DB & CORS config
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── seed/
│   │   └── server.js
│   ├── .env
│   └── package.json
│
└── frontend/          # React + TypeScript + Vite
    ├── src/
    │   ├── components/
    │   ├── contexts/
    │   ├── pages/
    │   ├── services/
    │   └── types/
    ├── .env
    └── package.json
```

## 🔌 API Connection

The frontend and backend are now fully connected:

- **Backend API:** `http://localhost:5000/api`
- **Frontend:** `http://localhost:5173`
- **CORS Configured:** Frontend can make requests to backend
- **Cookies Enabled:** JWT tokens stored in httpOnly cookies
- **Bearer Token Support:** Also supports Authorization header

## ✅ Features

### Backend

- ✅ JWT Authentication (httpOnly cookies + Bearer token)
- ✅ Role-based access control (User/Admin)
- ✅ Course CRUD with filtering & pagination
- ✅ Enrollment system with progress tracking
- ✅ Admin dashboard with analytics
- ✅ Rate limiting & security headers
- ✅ Zod validation
- ✅ MongoDB indexes for performance

### Frontend

- ✅ React with TypeScript
- ✅ Tailwind CSS + shadcn/ui components
- ✅ Protected routes
- ✅ Course browsing with filters
- ✅ User dashboard with enrollments
- ✅ Admin panel
- ✅ Responsive design
- ✅ Dark mode support

## 🔐 Create Admin User

After signing up, connect to MongoDB and update user role:

```javascript
// MongoDB Shell
use elearning-platform
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

Or create a script:

```javascript
// backend/createAdmin.js
require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./src/models/User");

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const admin = await User.create({
    name: "Admin User",
    email: "admin@example.com",
    passwordHash: "Admin@123",
    role: "admin",
  });
  console.log("Admin created:", admin.email);
  process.exit(0);
};

createAdmin().catch(console.error);
```

Run: `node backend/createAdmin.js`

## 📝 API Endpoints

### Auth

- `POST /api/auth/signup` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Courses

- `GET /api/courses` - List courses (with filters)
- `GET /api/courses/:slug` - Get course details
- `POST /api/courses` - Create course (Admin)
- `PUT /api/courses/:id` - Update course (Admin)
- `DELETE /api/courses/:id` - Delete course (Admin)

### Enrollments

- `POST /api/enroll` - Enroll in course
- `GET /api/enrollments/me` - My enrollments
- `PUT /api/enrollments/:id/progress` - Update progress

### Admin

- `GET /api/admin/users` - List users
- `GET /api/admin/reports` - Platform stats
- `PATCH /api/admin/users/:id/role` - Update user role

## 🧪 Testing the Connection

1. **Start both servers:**

   ```bash
   # Terminal 1 - Backend
   cd backend && npm run dev

   # Terminal 2 - Frontend
   cd frontend && npm run dev
   ```

2. **Access the application:**
   - Open browser: `http://localhost:5173`
   - Create an account
   - Browse courses
   - Enroll in a course
   - Track progress

3. **Test admin features:**
   - Update user role to admin (see above)
   - Access admin panel
   - Create/edit courses
   - View platform statistics

## 🛠️ Development

### Backend Development

```bash
cd backend
npm run dev  # Runs with nodemon
```

### Frontend Development

```bash
cd frontend
npm run dev  # Runs Vite dev server
```

### Seed Database

```bash
cd backend
npm run seed
```

## 🚢 Production Deployment

### Backend

1. Set environment variables:

   ```env
   NODE_ENV=production
   MONGO_URI=<your-mongodb-atlas-uri>
   JWT_SECRET=<strong-random-secret>
   CLIENT_ORIGIN=https://yourdomain.com
   ```

2. Deploy to your hosting service (Heroku, Railway, Render, etc.)

### Frontend

1. Update `.env`:

   ```env
   VITE_API_BASE_URL=https://your-backend-api.com/api
   ```

2. Build and deploy:
   ```bash
   npm run build
   # Deploy dist/ folder to Vercel, Netlify, etc.
   ```

## 📚 Documentation

- Backend README: [backend/README.md](backend/README.md)
- Frontend README: [frontend/README.md](frontend/README.md)

## 🔒 Security

- ✅ httpOnly cookies prevent XSS
- ✅ CORS properly configured
- ✅ MongoDB sanitization
- ✅ Helmet security headers
- ✅ Rate limiting on auth routes
- ✅ Password hashing with bcrypt
- ✅ Input validation with Zod
- ✅ JWT expiration handling

## 🐛 Troubleshooting

### Connection Issues

- Ensure backend is running on port 5000
- Check CORS settings in `backend/src/config/cors.js`
- Verify `.env` files in both directories

### MongoDB Connection

- Ensure MongoDB is running
- Check MONGO_URI in `backend/.env`
- For Atlas, whitelist your IP

### Authentication Issues

- Clear cookies and localStorage
- Check JWT_SECRET is set
- Verify token is being sent in requests

## 📄 License

MIT

---

**Happy Learning! 🎓**
