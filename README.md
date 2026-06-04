# IQ Pathshala — Full-Stack Platform v1.0

**React 18 · Node.js · Express · MongoDB · Razorpay**  
India's Premier Tutorial Services — Learn · Grow · Succeed

---

## 🚀 Quick Start (Development)

```bash
# 1. Install all dependencies
npm run install:all

# 2. Set up environment
cp server/.env.example server/.env
# Fill in: MONGO_URI, JWT_SECRET, RAZORPAY keys, SMTP credentials

# 3. Seed the database (tutors + admin)
npm run seed

# 4. Start dev servers (server + client together)
npm run dev
# Server → http://localhost:5000
# React  → http://localhost:3000
```

---

## 🏭 Production Build & Launch

```bash
npm run build        # builds React into client/build/
npm start            # serves React + API from port 5000
```

---

## 🌐 Deploy to Render (Free)

1. Push repo to GitHub
2. New Web Service on render.com → connect repo
3. **Build Command**: `npm run install:all && npm run build`
4. **Start Command**: `npm start`
5. Add all env vars from `server/.env.example`
6. Done!

---

## 📁 Project Structure

```
iq-pathshala/
├── server/
│   ├── config/db.js
│   ├── middleware/         auth · validate · rateLimit
│   ├── models/             User · Session · Enrollment · Contact
│   │                       BookDemo · TutorApplication · QuizResult
│   ├── routes/             auth · tutors · sessions · enrollments
│   │                       contact · quiz · payment · dashboard
│   ├── seed.js             ← seed 7 tutors + admin
│   ├── index.js
│   └── .env.example
│
└── client/src/
    ├── App.js              17 routes
    ├── context/AuthContext.js
    ├── utils/api.js        Axios + JWT interceptor
    ├── components/layout/  Navbar · Footer · ProtectedRoute
    └── pages/
        Home · Learn · Tutors · Quiz · Dashboard
        ParentDashboard · Kids · Login · Payment · Compare
        Lesson · StudyMaterial · BookTutor · Library
        TutorApply · English · NotFound
```

---

## 📄 All 17 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | / | Hero, features, FAQ, CTA |
| Learn | /learn | Classes + free study material per class |
| Tutors | /tutors | Search & filter tutor directory |
| Quiz | /quiz | Live 10-question MCQ with scoring |
| Dashboard | /dashboard | Student stats, sessions, progress |
| Parent Dashboard | /parent-dashboard | Child progress, tutor feedback |
| Kids Zone | /kids | 4 interactive games |
| Login | /login | Student / Parent / Tutor auth |
| Payment | /payment | Pricing + Razorpay checkout |
| Compare | /compare | IQ Pathshala vs competitors |
| Lesson | /lesson | Video player + notes + Q&A |
| Study Material | /study-material | Free & premium downloads |
| Book Tutor | /book-tutor | 4-step demo booking wizard |
| Library | /library | NCERT books, papers, formulas |
| Tutor Apply | /tutor-apply | Teacher application form |
| **English** | **/english** | **Class-wise grammar: all 12 tenses with formula, examples, quiz, literature, writing skills, study material** |
| 404 | * | Custom not-found page |

---

## 🌐 API Endpoints (22 total)

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | /api/auth/register | — | Register |
| POST | /api/auth/login | — | Login → JWT |
| GET  | /api/auth/me | JWT | Current user |
| PUT  | /api/auth/profile | JWT | Update profile |
| PUT  | /api/auth/change-password | JWT | Change password |
| GET  | /api/tutors | — | List tutors |
| GET  | /api/tutors/:id | — | Tutor profile |
| POST | /api/sessions | JWT | Book session |
| GET  | /api/sessions/me | JWT | My sessions |
| PUT  | /api/sessions/:id | JWT | Update session |
| POST | /api/enrollments | JWT | Enroll in plan |
| GET  | /api/enrollments/me | JWT | My enrollment |
| POST | /api/contact | — | Contact form |
| POST | /api/contact/book-demo | — | Book demo |
| POST | /api/contact/tutor-apply | — | Apply to teach |
| POST | /api/quiz/submit | JWT | Submit quiz + earn points |
| GET  | /api/quiz/history | JWT | Quiz history |
| GET  | /api/quiz/leaderboard | — | Top students |
| POST | /api/payment/order | JWT | Razorpay order |
| POST | /api/payment/verify | JWT | Verify HMAC |
| GET  | /api/dashboard/student | JWT | Student data |
| GET  | /api/dashboard/parent | JWT | Parent data |
| GET  | /api/health | — | Health check |

---

## 🔧 Environment Variables (server/.env)

```env
PORT=5000
NODE_ENV=production

MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/iq_pathshala
JWT_SECRET=your_64_char_random_secret
JWT_EXPIRE=7d

RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASS=your_app_password
FROM_EMAIL=hello@iqpathshala.in
FROM_NAME=IQ Pathshala

CLIENT_URL=https://iqpathshala.in
ADMIN_EMAIL=admin@iqpathshala.in
ADMIN_PHONE=919569363985
```

---

## 👤 Default Login After Seeding

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@iqpathshala.in | Admin@123 |
| Tutor | anita@iqpathshala.in | Tutor@123 |

---

## 📞 Contact
- **WhatsApp**: +91 9569363985
- **Email**: hello@iqpathshala.in
