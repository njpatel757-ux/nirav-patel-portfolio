# Backend Integration Guide

## 🎯 Overview

This portfolio now includes **backend-ready features** with proper API integration, form validation, state persistence, and email notifications.

## ✅ Implemented Features

### 1. **API Service Layer** (`src/services/api.js`)
- Centralized API calls with Axios
- JWT authentication interceptors
- Error handling
- Endpoints for all projects

### 2. **State Persistence** (`src/services/storage.js`)
- localStorage for cart & wishlist
- Persists across page refreshes
- Auth token management

### 3. **Form Validation**
- React Hook Form + Yup validation
- Real-time error messages
- Email format validation
- Phone number validation

### 4. **Email Integration** (`src/services/emailService.js`)
- EmailJS for contact forms
- Reservation confirmations
- Appointment notifications
- Order confirmations

### 5. **Context Providers**
- `CartContext` - Shopping cart & wishlist
- `AuthContext` - User authentication

### 6. **Toast Notifications**
- Success/error messages
- User feedback for all actions

## 🚀 Quick Setup

### Step 1: Install Dependencies (Already Done)
```bash
npm install
```

### Step 2: Configure Environment Variables
```bash
cp .env.example .env
```

Edit `.env` and add your keys:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### Step 3: Setup EmailJS (Free)

1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Create free account
3. Add email service (Gmail/Outlook)
4. Create email template
5. Copy Service ID, Template ID, and Public Key to `.env`

### Step 4: Run Development Server
```bash
npm run dev
```

## 📧 EmailJS Template Setup

Create a template with these variables:
- `{{to_email}}` - Recipient email
- `{{to_name}}` - Recipient name
- `{{from_name}}` - Sender name
- `{{from_email}}` - Sender email
- `{{subject}}` - Email subject
- `{{message}}` - Email message

## 🔌 Backend API Endpoints (To Implement)

### Restaurant API
```
POST /api/restaurant/reservations
GET  /api/restaurant/menu
GET  /api/restaurant/availability?date=&time=
```

### Medical Clinic API
```
POST /api/medical/appointments
GET  /api/medical/doctors
GET  /api/medical/slots?doctorId=&date=
```

### E-commerce API
```
GET  /api/ecommerce/products
POST /api/ecommerce/orders
POST /api/ecommerce/verify-payment
```

### Dashboard API
```
GET  /api/dashboard/stats
GET  /api/dashboard/users?page=&limit=
PUT  /api/dashboard/users/:id
DELETE /api/dashboard/users/:id
GET  /api/dashboard/export?format=
```

### SaaS API
```
POST /api/saas/subscribe
POST /api/saas/checkout
```

### Auth API
```
POST /api/auth/login
POST /api/auth/register
POST /api/auth/logout
GET  /api/auth/profile
```

## 🎨 What Works Now (Frontend Only)

✅ **E-commerce Store**
- Cart persists in localStorage
- Wishlist functionality
- Add/remove items
- Toast notifications

✅ **Contact Form**
- Full validation
- EmailJS integration
- Error handling

✅ **Restaurant Reservations**
- Form validation
- Email confirmations
- Date/time selection

✅ **Medical Appointments**
- Doctor selection
- Appointment booking
- Email notifications

✅ **SaaS Newsletter**
- Email subscription
- Validation

## 🔜 Next Steps (Backend Required)

### Priority 1: Basic Backend
1. Setup Node.js/Express server
2. Connect MongoDB/PostgreSQL
3. Implement authentication (JWT)
4. Create API endpoints

### Priority 2: Payment Integration
1. Setup Razorpay account
2. Add payment gateway
3. Order processing
4. Payment verification

### Priority 3: Advanced Features
1. Real-time updates (WebSockets)
2. File uploads (Cloudinary)
3. Email automation
4. Analytics integration

## 📚 Recommended Backend Stack

### Option 1: Node.js + Express
```bash
npm init -y
npm install express mongoose bcryptjs jsonwebtoken cors dotenv
```

### Option 2: Firebase (Easiest)
```bash
npm install firebase
```

### Option 3: Supabase (Modern)
```bash
npm install @supabase/supabase-js
```

## 🔐 Security Checklist

- [ ] Environment variables for sensitive data
- [ ] JWT token expiration
- [ ] Input validation on backend
- [ ] Rate limiting
- [ ] CORS configuration
- [ ] SQL injection prevention
- [ ] XSS protection

## 📊 Testing

Test all features:
```bash
# E-commerce
- Add items to cart
- Refresh page (cart should persist)
- Add to wishlist
- Remove items

# Forms
- Submit with invalid data (see errors)
- Submit with valid data (see success)
- Check email inbox

# Navigation
- Switch pages (scroll to top)
- Dark mode toggle
```

## 🐛 Troubleshooting

**Cart not persisting?**
- Check browser localStorage
- Clear cache and retry

**EmailJS not working?**
- Verify API keys in `.env`
- Check EmailJS dashboard for errors
- Ensure template variables match

**Forms not validating?**
- Check console for errors
- Verify yup schema

## 📞 Support

For backend development help:
- Node.js: [nodejs.org/docs](https://nodejs.org/docs)
- Express: [expressjs.com](https://expressjs.com)
- MongoDB: [mongodb.com/docs](https://mongodb.com/docs)
- Firebase: [firebase.google.com/docs](https://firebase.google.com/docs)

---

**Status**: ✅ Frontend backend-ready | ⏳ Backend implementation pending
