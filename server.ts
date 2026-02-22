import express from "express";
import { createServer as createViteServer } from "vite";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Database from "better-sqlite3";
import multer from "multer";
import path from "path";
import fs from "fs";

const db = new Database("vanguard.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    resume_text TEXT,
    skills TEXT,
    durability_report TEXT,
    roadmap TEXT,
    job_alignment TEXT,
    interview_prep TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || "vanguard_ai_secret_key_change_me";

app.use(express.json());

// Auth Middleware
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// --- API Routes ---

// Register
app.post("/api/auth/register", (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = bcrypt.hashSync(password, 10);

  try {
    const stmt = db.prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
    const result = stmt.run(name, email, hashedPassword);
    const token = jwt.sign({ id: result.lastInsertRowid, email }, JWT_SECRET);
    res.json({ token, user: { id: result.lastInsertRowid, name, email } });
  } catch (error) {
    res.status(400).json({ error: "Email already exists" });
  }
});

// Login
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const user: any = db.prepare("SELECT * FROM users WHERE email = ?").get(email);

  if (user && bcrypt.compareSync(password, user.password)) {
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET);
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

// Get User Profile
app.get("/api/user/profile", authenticateToken, (req: any, res) => {
  const user: any = db.prepare("SELECT id, name, email, resume_text, skills, durability_report, roadmap, job_alignment, interview_prep FROM users WHERE id = ?").get(req.user.id);
  res.json(user);
});

// Update User Data (Save reports)
app.post("/api/user/update", authenticateToken, (req: any, res) => {
  const { resume_text, skills, durability_report, roadmap, job_alignment, interview_prep } = req.body;
  
  const updates: string[] = [];
  const params: any[] = [];

  if (resume_text !== undefined) { updates.push("resume_text = ?"); params.push(resume_text); }
  if (skills !== undefined) { updates.push("skills = ?"); params.push(JSON.stringify(skills)); }
  if (durability_report !== undefined) { updates.push("durability_report = ?"); params.push(JSON.stringify(durability_report)); }
  if (roadmap !== undefined) { updates.push("roadmap = ?"); params.push(JSON.stringify(roadmap)); }
  if (job_alignment !== undefined) { updates.push("job_alignment = ?"); params.push(JSON.stringify(job_alignment)); }
  if (interview_prep !== undefined) { updates.push("interview_prep = ?"); params.push(JSON.stringify(interview_prep)); }

  if (updates.length === 0) return res.json({ message: "No updates provided" });

  params.push(req.user.id);
  const sql = `UPDATE users SET ${updates.join(", ")} WHERE id = ?`;
  db.prepare(sql).run(...params);

  res.json({ message: "Profile updated successfully" });
});

// --- Vite Middleware ---
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve("dist/index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
