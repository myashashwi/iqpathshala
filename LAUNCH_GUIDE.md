# IQ Pathshala — Complete Launch Guide

## Tech Stack
- **Frontend**: React 18, React Router v6, Axios, React Hot Toast
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT, bcrypt
- **Payments**: Razorpay (UPI, Card, EMI, Net Banking)
- **Email**: Nodemailer (Gmail SMTP) — 5 templates

## Run Locally
```bash
npm run install:all          # install all deps
cp server/.env.example server/.env  # fill credentials
npm run dev                  # start both servers
# Frontend: http://localhost:3000
# Backend:  http://localhost:5000
# Health:   http://localhost:5000/api/health
```

## Fill server/.env
| Variable | Get From |
|----------|---------|
| MONGO_URI | https://cloud.mongodb.com (free M0) |
| JWT_SECRET | Any 64-char random string |
| RAZORPAY_KEY_ID | https://dashboard.razorpay.com |
| RAZORPAY_KEY_SECRET | Same |
| SMTP_USER | Your Gmail |
| SMTP_PASS | Gmail → 2FA → App Passwords |

## Deploy to Railway
```bash
npm i -g @railway/cli && railway login && railway init
railway add  # choose MongoDB
railway variables set MONGO_URI="..." JWT_SECRET="..." RAZORPAY_KEY_ID="..." ...
railway variables set CLIENT_URL="https://your-app.railway.app" NODE_ENV="production"
railway up
```

## API Endpoints
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | No | Create account + welcome email |
| POST | /api/auth/login | No | Login → JWT |
| GET | /api/auth/me | Yes | Current user |
| PUT | /api/auth/profile | Yes | Update profile |
| GET | /api/tutors | No | List tutors |
| POST | /api/sessions | Yes | Book session |
| GET | /api/sessions | Yes | My sessions |
| POST | /api/payment/order | Yes | Create Razorpay order |
| POST | /api/payment/verify | Yes | Verify + email receipt |
| POST | /api/tutor-request | No | Ola-style home tutor request |
| GET | /api/tutor-request/nearby | No | Nearby available tutors |
| GET | /api/dashboard | Yes | Student stats |
| POST | /api/quiz/result | Yes | Save quiz result |
| POST | /api/contact | No | Contact form |
| GET | /api/health | No | Server health |

## Pages (21)
Home · Learn · Lesson · Quiz · Tutors · BookTutor
TutorRequest (Ola-style) · TutorApply · TutorDashboard
Kids · Library · StudyMaterial · English · Compare
GlobalComparison · Payment · Dashboard · ParentDashboard
Login · Signup · NotFound

## Emails Sent Automatically
1. Welcome email on registration
2. Demo class confirmed (tutor + student)
3. Payment success with receipt
4. Home tutor request notification to nearby tutors
5. Password reset OTP
