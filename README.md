# 🚀 ResumeAI — AI-Powered Resume Analyzer

A production-ready full-stack MERN application that analyzes resumes against job descriptions using OpenAI GPT, providing ATS scores, keyword gap analysis, section-wise feedback, and AI-generated improved resumes.

---

## ✨ Features

- **ATS Score** (0–100) with detailed reasoning
- **Job Match Percentage** — how well your resume aligns
- **Missing Keyword Detection** — keywords from JD not in resume
- **Section-wise Feedback** — Skills, Experience, Projects, Summary
- **AI Resume Rewrite** — full improved version by OpenAI GPT
- **PDF Download** — download improved resume as PDF
- **Analysis History** — all past analyses saved and paginated
- **JWT Authentication** — secure register/login
- **Responsive UI** — works on all screen sizes

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| AI | OpenAI GPT-4o-mini |
| Auth | JWT (JSON Web Tokens) |
| File Parse | pdf-parse, mammoth |
| PDF Export | jsPDF |

---

## 📁 Project Structure

```
resume-analyzer/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Register, login, profile
│   │   ├── resumeController.js   # Upload & parse PDF/DOCX
│   │   ├── analyzeController.js  # OpenAI GPT analysis
│   │   └── historyController.js  # CRUD for past analyses
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT verification
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Analysis.js           # Analysis schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── resumeRoutes.js
│   │   ├── analyzeRoutes.js
│   │   └── historyRoutes.js
│   ├── server.js                 # Express app entry point
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   └── Loader.jsx
│   │   │   ├── dashboard/
│   │   │   │   └── FileUpload.jsx
│   │   │   └── results/
│   │   │       ├── ScoreCard.jsx
│   │   │       ├── FeedbackCard.jsx
│   │   │       └── KeywordList.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Global auth state
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── ResultsPage.jsx
│   │   │   ├── ImprovedResumePage.jsx
│   │   │   └── HistoryPage.jsx
│   │   ├── utils/
│   │   │   ├── api.js            # Axios instance
│   │   │   └── pdfUtils.js       # jsPDF resume export
│   │   ├── App.jsx               # Routes
│   │   ├── main.jsx
│   │   └── index.css             # Tailwind + custom styles
│   ├── .env.example
│   └── package.json
│
├── package.json                  # Root scripts (concurrently)
└── README.md
```

---

## ⚙️ Setup Instructions

### Prerequisites

- Node.js v18 or higher
- MongoDB (local or MongoDB Atlas)
- OpenAI API key ([get one here](https://platform.openai.com/api-keys))

---

### Step 1 — Clone the repo

```bash
git clone <your-repo-url>
cd resume-analyzer
```

---

### Step 2 — Backend environment

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/resume-analyzer
JWT_SECRET=your_super_secret_jwt_key_make_it_long_random_string_here
OPENAI_API_KEY=sk-proj-your-key-here
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

> **MongoDB Atlas** (free cloud DB): Go to https://cloud.mongodb.com, create a free cluster, and replace MONGO_URI with your connection string.

> **OpenAI API Key**: Go to https://platform.openai.com → API Keys → Create Key

---

### Step 3 — Frontend environment

```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

---

### Step 4 — Install dependencies

From the root directory:
```bash
npm install          # installs concurrently
npm run install:all  # installs backend + frontend deps
```

Or manually:
```bash
cd backend && npm install
cd ../frontend && npm install
```

---

### Step 5 — Start development servers

```bash
# From root directory — starts both servers
npm run dev
```

Or separately:
```bash
# Terminal 1 — Backend (port 5000)
cd backend && npm run dev

# Terminal 2 — Frontend (port 5173)
cd frontend && npm run dev
```

Open: **http://localhost:5173**

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | ❌ |
| POST | `/api/auth/login` | Login user | ❌ |
| GET | `/api/auth/me` | Get current user | ✅ |

### Resume
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/resume/upload` | Upload & parse PDF/DOCX | ✅ |

### Analysis
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/analyze` | Run AI analysis | ✅ |
| GET | `/api/analyze/:id` | Get single analysis | ✅ |

### History
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/history` | Get paginated history | ✅ |
| DELETE | `/api/history/:id` | Delete an analysis | ✅ |

---

## 🤖 AI Integration

OpenAI GPT is prompted with your resume text + job description and returns structured JSON:

```json
{
  "ats_score": 72,
  "match_percentage": 68,
  "missing_keywords": ["Docker", "Kubernetes", "TypeScript"],
  "feedback": {
    "skills": "Strong Python and SQL skills...",
    "experience": "Experience section is well-structured...",
    "projects": "Projects demonstrate relevant skills...",
    "summary": "Overall good resume, focus on..."
  },
  "reasoning": "Score reflects solid technical match with...",
  "improved_resume": "JOHN DOE\njohn@email.com | ...\n\nPROFESSIONAL SUMMARY\n..."
}
```

---

## 🎨 UI Design

- **Glassmorphism** — frosted glass card effects
- **Dark theme** — deep navy/black background with green accents
- **Syne + DM Sans fonts** — distinctive display + readable body
- **Circular progress bars** — visual score display
- **Toast notifications** — real-time feedback
- **Responsive** — mobile-first design

---

## 🚀 Production Deployment

### Backend (Railway / Render / Heroku)
1. Set all environment variables in your hosting platform
2. Change `NODE_ENV=production`
3. Update `CLIENT_URL` to your frontend URL

### Frontend (Vercel / Netlify)
1. Set `VITE_API_URL` to your backend URL
2. Build: `npm run build`
3. Deploy the `dist/` folder

---

## 📝 Notes

- Resume files are parsed **in-memory** (no disk storage needed)
- Analysis takes **20–30 seconds** due to AI processing
- File size limit: **5MB** per resume
- Supported formats: **PDF, DOCX, DOC**
- JWT tokens expire after **7 days**

---

## 🐛 Troubleshooting

**MongoDB connection error**
- Check MONGO_URI is correct
- Ensure MongoDB is running locally or Atlas IP is whitelisted

**OpenAI API errors**
- Verify OPENAI_API_KEY is valid
- Check your OpenAI account has credits/quota

**PDF parsing returns empty text**
- Ensure PDF is text-based, not a scanned image
- Try converting to DOCX format

**CORS errors**
- Ensure CLIENT_URL in backend .env matches your frontend URL exactly

---

Built with ❤️ using OpenAI GPT, React, Node.js, and MongoDB.
