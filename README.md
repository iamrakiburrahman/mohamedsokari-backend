# E-Commerce App Backend API

A full-featured, scalable E-Commerce backend service built with **Node.js**, **Express.js**, **TypeScript**, and **MongoDB**. It powers user authentication, product & category management, shopping carts, buyer/seller order workflows, Stripe payments, real-time chat via Socket.IO, notifications, and an admin dashboard.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running the Application](#running-the-application)
- [Available Scripts](#available-scripts)
- [API Endpoints Overview](#api-endpoints-overview)
- [Error Handling & Validation](#error-handling--validation)
- [Deployment](#deployment)

---

## Features

- **Authentication & Authorization**: JWT access/refresh tokens, role-based access control (`USER`, `ADMIN`, `SUPER_ADMIN`), Google & Facebook OAuth (Passport.js), OTP phone verification (Twilio), and password reset/change flows.
- **Product & Category Management**: Create and browse products (including recent and featured listings), multi-file image uploads via Multer, and category organization.
- **Cart & Order Management**: Add/manage cart items, buyer & seller order confirmation flows, order cancellation, and admin transaction tracking.
- **Payments**: Stripe integration for checkout, connected accounts, and payment status views (EJS templates).
- **Real-Time Communication**: Socket.IO-powered chat, messaging, and notifications.
- **Customer Engagement**: Favorites/likes, product reviews, feedback, tutorials, banners, reports, and support tickets.
- **Admin Dashboard**: Dedicated endpoints for user management, product management, analytics, and platform settings.
- **Logging & Monitoring**: Structured logging with Winston (`winston-daily-rotate-file`), HTTP request logging with Morgan, and Firebase/GA4 integration.

---

## Tech Stack

- **Runtime & Language**: Node.js, TypeScript
- **Framework**: Express.js, EJS (for payment/status views)
- **Database & ODM**: MongoDB, Mongoose
- **Validation**: Zod
- **Authentication**: Passport.js (`passport-jwt`, `passport-google-oauth20`, `passport-facebook`), `jsonwebtoken`, `bcrypt`
- **Payments**: Stripe
- **Real-Time**: Socket.IO
- **Messaging & Notifications**: Nodemailer (Email), Twilio (SMS)
- **File Uploads**: Multer
- **Logging**: Winston, Morgan
- **Code Quality**: ESLint, Prettier

---

## Project Structure

```text
src/
├── app/
│   ├── builder/          # QueryBuilder, StripeService, TwilioService
│   ├── middleware/       # Auth, Zod validation, file upload, 404 handler
│   └── modules/          # Feature modules (auth, users, products, cart, orders, chat, admin, etc.)
├── config/               # Environment config, Passport, Stripe setup
├── enums/                # Shared enums (e.g., user roles)
├── errors/               # Custom error classes & handlers (Cast, Duplicate, Validation, Zod)
├── globalErrorHandler/   # Global Express & process error handlers
├── handlers/             # Stripe webhook & subscription event handlers
├── helpers/              # JWT, email, Firebase, Socket.IO, pagination, Stripe webhook helpers
├── interface/            # TypeScript interfaces
├── routes/               # Central API router (/api/v1)
├── seed/                 # Super admin seeding script
├── shared/               # Logger, catchAsync, sendResponse, sendSMS, file & email utilities
├── types/                # Custom TypeScript type definitions
├── utils/                # Token, OTP, order number, and greeting utilities
├── views/                # EJS templates (pay, success, cancel, success-account)
├── app.ts                # Express app configuration & middleware
└── server.ts             # Server entry point, MongoDB connection & Socket.IO setup
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **MongoDB** (local instance or MongoDB Atlas URI)
- **npm**

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/iamrakiburrahman/mohamedsokari-backend.git
   cd mohamedsokari-backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

### Environment Variables

Create a `.env` file in the project root and configure the following variables (as defined in `src/config/index.ts`):

```env
# Server
NODE_ENV=development
IP_ADDRESS=127.0.0.1
PORT=5000
SOCKET_PORT=5001
EXPRESS_SESSION_SECRET_KEY=your_session_secret

# Database
DATABASE_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/ecommerce

# Auth & JWT
BCRYPT_SALT_ROUNDS=12
JWT_SECRET=your_jwt_secret
JWT_EXPIRE_IN=1d
JWT_REFRESH_SECRET=your_jwt_refresh_secret
JWT_REFRESH_EXPIRE_IN=30d
RESET_PASS_UI_LINK=http://localhost:3000/reset-password
RESET_TOKEN_EXPIRE_TIME=10m

# OAuth (Google & Facebook)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/v1/auth/google/callback
FACEBOOK_CLIENT_ID=your_facebook_client_id
FACEBOOK_CLIENT_SECRET=your_facebook_client_secret

# Stripe
STRIPE_SECRET_KYE=your_stripe_secret_key

# Email (Nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_app_password
EMAIL_FROM=your_email@example.com

# Twilio (SMS)
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1234567890

# Firebase / GA4
MEASUREMENT_ID=your_measurement_id
GA4_API_SECRET=your_ga4_api_secret

# Super Admin Seeding
SUPER_ADMIN_EMAIL=admin@example.com
SUPER_ADMIN_PASSWORD=your_admin_password
```

### Running the Application

Start the development server:

```bash
npm run dev
```

Seed the Super Admin account (optional):

```bash
npm run seed
```

---

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the server in development mode with `ts-node-dev` |
| `npm start` | Start the server using `ts-node-dev` |
| `npm run seed` | Run the Super Admin seed script (`src/seed/seedAdmin.ts`) |
| `npm run lint` | Run ESLint across `src/**/*.ts` |
| `npm run lint:fix` | Run ESLint and automatically fix issues |
| `npm run format` | Format codebase with Prettier |

---

## API Endpoints Overview

All API routes are mounted under `/api/v1`.

| Base Path | Description |
| --- | --- |
| `/api/v1/auth` | Login, token refresh, OTP verification, password reset & change |
| `/api/v1/users` | User profile & account operations |
| `/api/v1/products` | Create, list, filter (recent/featured), and view products |
| `/api/v1/cart` | Shopping cart management |
| `/api/v1/orders` | Buyer/seller order confirmation, order history, cancellation & admin transactions |
| `/api/v1/category` | Product categories (also under `/api/v1/admin/category`) |
| `/api/v1/banner` | Promotional banners (also under `/api/v1/admin/banner`) |
| `/api/v1/tutorials` | App tutorials (also under `/api/v1/admin/tutorials`) |
| `/api/v1/chat` & `/api/v1/messages` | Real-time chat rooms and messages |
| `/api/v1/likes` | User favorites / likes |
| `/api/v1/reviews` | Customer product reviews |
| `/api/v1/feedback` | User feedback (also under `/api/v1/admin/feedback`) |
| `/api/v1/reports` | Reports management (also under `/api/v1/admin/reports`) |
| `/api/v1/support` | Customer support (also under `/api/v1/admin/support`) |
| `/api/v1/notifications` | User & admin notifications (also under `/api/v1/admin/notifications`) |
| `/api/v1/accaunts` | Payment / connected account management |
| `/api/v1/settings` | Application settings |
| `/api/v1/firebase` | Firebase / analytics endpoints |
| `/api/v1/admin` | Admin management, `/admin/dashboard`, `/admin/users-managments`, `/admin/product-managments` |

---

## Error Handling & Validation

- **Request Validation**: Incoming payloads are validated against **Zod** schemas via `validateRequest`.
- **Global Error Handler**: Centralized error middleware (`src/globalErrorHandler/globalErrorHandler.ts`) normalizes Mongoose validation, cast, duplicate key, and Zod errors into consistent JSON responses.

---

## Deployment

The repository includes a `vercel.json` configuration targeting `dist/server.js` with `@vercel/node`. Ensure TypeScript is compiled to `dist/` before deploying.
