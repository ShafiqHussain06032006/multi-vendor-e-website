# NexMart — Multi-Vendor E-Commerce Platform

A modern, full-stack multi-vendor marketplace built with the MERN stack.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React (Vite), Tailwind CSS, Redux Toolkit |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Real-time | Socket.io |
| Auth | JWT + Nodemailer |
| File Uploads | Multer |

## Project Structure

```
ecommerce/
├── frontend/          # React + Vite app
│   └── src/
│       ├── components/
│       │   ├── common/    # Reusable UI components
│       │   ├── layout/    # Header, Footer, Navbar
│       │   └── sections/  # Homepage sections
│       ├── pages/
│       ├── redux/
│       │   ├── store.js
│       │   └── slices/
│       ├── utils/
│       └── App.jsx
└── backend/           # Node + Express API
    ├── controllers/
    ├── models/
    ├── routes/
    ├── middleware/
    ├── utils/
    ├── uploads/
    └── server.js
```

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### Backend Setup

```bash
cd backend
cp .env.example .env   # fill in your values
npm install
npm run dev
```

### Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Environment Variables

See `backend/.env` for required variables (MongoDB URI, JWT secret, SMTP credentials).

## Features

- 🔐 JWT Auth with email verification
- 🛍️ Multi-vendor seller system
- 🛒 Cart & Wishlist with Redux state
- 💳 Multi-step checkout (Card, PayPal, COD)
- 💬 Real-time chat (Socket.io)
- 🎉 Events with countdown timers
- ⭐ Post-order review system
- 📦 Order tracking
- 📱 Fully responsive
