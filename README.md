#  Vanguard AI — Skill Obsolescence Forecasting Platform

Vanguard AI is an intelligent career analysis platform that predicts skill durability, identifies market trends, and generates personalized career roadmaps using AI.

It helps users understand whether their skills are future-proof and what to learn next.

---

##  Features

* Authentication (Register / Login with JWT)
*  Resume analysis using AI
*  Skill durability scoring
*  Sunrise vs Sunset skills detection
*  30-60-90 day career roadmap
*  Job alignment suggestions
*  Interview preparation intelligence
*  AI career mentor chat

---

##  Architecture

Frontend → Express API → Gemini AI → Database (SQLite)

The frontend never calls AI directly.
All AI logic runs securely on the backend.

---

## Tech Stack

**Frontend**

* React + TypeScript
* Vite
* TailwindCSS
* Framer Motion
* Lucide Icons

**Backend**

* Node.js + Express
* TypeScript
* better-sqlite3
* JWT Authentication

**AI**

* Google Gemini API

---

## Project Structure

```
project-root
│
├─ server/
│   ├─ server.ts
│   ├─ routes/
│   ├─ services/ai.ts
│   └─ vanguard.db
│
├─ client/
│   └─ src/
│       ├─ pages/
│       ├─ components/
│       ├─ services/api.ts
│       └─ App.tsx
│
└─ .env
```

---

##  Environment Variables

Create `.env` in the server root:

```
GEMINI_API_KEY=your_key_here
JWT_SECRET=your_super_secret
PORT=3000
```

---

##  Running Locally

Install dependencies:

```
npm install
```

Run dev server:

```
npm run dev
```

App runs at:

```
http://localhost:3000
```

---

## How It Works

1. User uploads resume or pastes experience
2. Backend sends structured prompt to Gemini
3. AI returns:

   * skills
   * durability analysis
   * market trends
   * roadmap
   * job alignment
   * interview prep
4. Data is stored in SQLite
5. Dashboard visualizes insights

---

##  Future Improvements

* Real resume PDF parsing
* Progress tracking for roadmap
* Skill graph visualization
* Multi-model AI routing
* Team / recruiter mode
* Vector search memory

---

##  Author

Built for hackathon / portfolio demonstration.

---

##  License

MIT
