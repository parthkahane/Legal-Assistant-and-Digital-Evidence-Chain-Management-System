# Smart Court Management System

A comprehensive full-stack digital judiciary management platform built with the MERN Stack (MongoDB, Express.js, React.js, Node.js).

## 🏛️ Overview

SmartCourt is a digital court management platform with 3 role-based portals:
- **Judge Portal** – Manage cases, schedule hearings, review evidence, deliver judgments
- **Lawyer Portal** – File cases, upload documents, track progress, manage clients
- **Police Portal** – Register FIRs, upload evidence, manage investigations

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS 3 |
| State | Redux Toolkit |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas + Mongoose |
| Auth | JWT + bcryptjs |
| Real-Time | Socket.io |
| File Upload | Multer + Cloudinary |
| Charts | Chart.js |
| Calendar | FullCalendar |
| Animations | Framer Motion |

## 📦 Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Cloudinary account (free tier)

### 1. Clone & Install
```bash
npm run install-all
```

### 2. Configure Environment
Edit `server/.env` with your credentials:
```env
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 3. Run Development
```bash
npm run dev
```
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 📁 Project Structure
```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route pages (judge/, lawyer/, police/, public/)
│   │   ├── layouts/        # PublicLayout, DashboardLayout
│   │   ├── redux/          # Redux store & slices
│   │   ├── services/       # API service (Axios)
│   │   ├── routes/         # App routing
│   │   └── utils/          # Utilities & constants
│
├── server/                 # Express backend
│   ├── config/             # DB & Cloudinary config
│   ├── controllers/        # Route handlers
│   ├── middleware/          # Auth, validation, upload
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
│   ├── sockets/            # Socket.io handlers
│   ├── services/           # Email service
│   └── utils/              # Helpers
```

## 🔐 API Endpoints

| Route | Description |
|-------|-------------|
| POST /api/auth/register | Register new user |
| POST /api/auth/login | Login |
| GET /api/cases | Get cases (role-filtered) |
| POST /api/cases | File new case (lawyer) |
| PUT /api/cases/:id/approve | Approve/reject case (judge) |
| GET /api/hearings/calendar | Calendar events |
| POST /api/firs | Register FIR (police) |
| POST /api/evidence | Upload evidence |
| POST /api/judgments | Upload judgment (judge) |
| GET /api/notifications | Get notifications |

## 🌐 Deployment

- **Frontend**: Deploy `client/` to [Vercel](https://vercel.com)
- **Backend**: Deploy `server/` to [Render](https://render.com)
- **Database**: [MongoDB Atlas](https://www.mongodb.com/atlas)
- **Storage**: [Cloudinary](https://cloudinary.com)

## 📝 License
MIT
