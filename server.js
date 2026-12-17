const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { DatabaseSync } = require("node:sqlite");

const { CODING_TRACKS, DSA_SHEET, MATHS_CENTRE } = require("./data/coding_maths");
const { CAREER_ROADMAPS, IMPLEMENTATION_CENTRE } = require("./data/roadmaps_impl");
const { PROJECTS_CATALOG, PROJECT_DOMAINS } = require("./data/projects_catalog");
const {
  INTERVIEW_CATEGORIES,
  INTERVIEW_BANKS,
  APTITUDE_QUIZZES,
  PLACEMENT_COMPANIES,
  DAILY_CHALLENGES,
  RESUME_CHECKLIST
} = require("./data/interviews_placement");

const PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const DB_PATH = path.join(ROOT_DIR, "careerlaunch.db");

const db = new DatabaseSync(DB_PATH);
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    target_career TEXT NOT NULL DEFAULT 'ai-ml-engineer',
    college TEXT DEFAULT '',
    grad_year INTEGER DEFAULT 2027,
    created_at TEXT DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS user_progress (
    user_id INTEGER NOT NULL,
    item_type TEXT NOT NULL,
    item_id TEXT NOT NULL,
    completed_at TEXT DEFAULT (datetime('now')),
    PRIMARY KEY (user_id, item_type, item_id)
  );
  CREATE TABLE IF NOT EXISTS quiz_attempts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    quiz_id TEXT NOT NULL,
    quiz_title TEXT NOT NULL,
    category TEXT NOT NULL,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    pct REAL NOT NULL,
    weak_tags TEXT DEFAULT '[]',
    created_at TEXT DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS bookmarks (
    user_id INTEGER NOT NULL,
    item_type TEXT NOT NULL,
    item_id TEXT NOT NULL,
    title TEXT NOT NULL,
    subtitle TEXT DEFAULT '',
    created_at TEXT DEFAULT (datetime('now')),
    PRIMARY KEY (user_id, item_type, item_id)
  );
  CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    eligibility TEXT DEFAULT '',
    ctc TEXT DEFAULT '',
    rounds TEXT DEFAULT '',
    status TEXT NOT NULL DEFAULT 'Not Started',
    notes TEXT DEFAULT '',
    updated_at TEXT DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS study_tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    day_label TEXT NOT NULL,
    task_title TEXT NOT NULL,
    section TEXT NOT NULL DEFAULT 'Coding',
    duration_min INTEGER NOT NULL DEFAULT 45,
    done INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS dsa_progress (
    user_id INTEGER NOT NULL,
    problem_id TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Solved',
    PRIMARY KEY (user_id, problem_id)
  );
  CREATE TABLE IF NOT EXISTS resume_checks (
    user_id INTEGER NOT NULL,
    check_id TEXT NOT NULL,
    PRIMARY KEY (user_id, check_id)
  );
`);

function hashPassword(pw) {
  return crypto.createHash("sha256").update("careerlaunch:" + pw).digest("hex");
}

function seedUserDefaults(userId) {
  const existingApps = db.prepare("SELECT COUNT(*) AS c FROM applications WHERE user_id = ?").get(userId).c;
  if (existingApps === 0) {
    const insApp = db.prepare(
      "INSERT INTO applications (user_id, company, role, eligibility, ctc, rounds, status, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    );
    for (const c of PLACEMENT_COMPANIES) {
      insApp.run(userId, c.company, c.role, c.eligibility, c.ctc, c.rounds, c.status, "");
    }
  }
  const existingTasks = db.prepare("SELECT COUNT(*) AS c FROM study_tasks WHERE user_id = ?").get(userId).c;
  if (existingTasks === 0) {
    const insTask = db.prepare(
      "INSERT INTO study_tasks (user_id, day_label, task_title, section, duration_min, done) VALUES (?, ?, ?, ?, ?, ?)"
    );
    insTask.run(userId, "Today", "Solve 2 DSA Array/HashMap problems", "Coding & DSA", 45, 1);
    insTask.run(userId, "Today", "Review Statistics & Bayes' Theorem MCQs", "Mathematics", 30, 0);
    insTask.run(userId, "Tomorrow", "Complete 1 Timed Quantitative Aptitude Mock", "Placement", 20, 0);
    insTask.run(userId, "This Week", "Build & document 1 Guided Domain Project", "Projects", 90, 0);
  }
}

(function ensureDemoUser() {
  const demo = db.prepare("SELECT id FROM users WHERE email = ?").get("demo@careerlaunch.edu");
  if (!demo) {
    const info = db.prepare(
      "INSERT INTO users (name, email, password_hash, target_career, college, grad_year) VALUES (?, ?, ?, ?, ?, ?)"
    ).run("Demo Student", "demo@careerlaunch.edu", hashPassword("Career@2026"), "ai-ml-engineer", "NIT CareerLaunch Campus", 2027);
    const uid = Number(info.lastInsertRowid);
    seedUserDefaults(uid);
    db.prepare("INSERT OR IGNORE INTO user_progress (user_id, item_type, item_id) VALUES (?, ?, ?)").run(uid, "coding", "python-basics");
    db.prepare("INSERT OR IGNORE INTO user_progress (user_id, item_type, item_id) VALUES (?, ?, ?)").run(uid, "maths", "stat-central-tendency");
    db.prepare("INSERT OR IGNORE INTO user_progress (user_id, item_type, item_id) VALUES (?, ?, ?)").run(uid, "roadmap", "rm-aiml-1");
    db.prepare("INSERT OR IGNORE INTO dsa_progress (user_id, problem_id, status) VALUES (?, ?, ?)").run(uid, "dsa-1", "Solved");
    db.prepare("INSERT OR IGNORE INTO dsa_progress (user_id, problem_id, status) VALUES (?, ?, ?)").run(uid, "dsa-2", "Solved");
    db.prepare(
      "INSERT INTO quiz_attempts (user_id, quiz_id, quiz_title, category, score, total, pct, weak_tags) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    ).run(uid, "quant-aptitude", "Quantitative Aptitude", "Aptitude", 4, 6, 66.7, JSON.stringify(["Time & Work", "Permutations"]));
  }
})();

function parseCookies(req) {
  const header = req.headers.cookie || "";
  const out = {};
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}

function getAuthUser(req) {
  const cookies = parseCookies(req);
  const token = cookies.cl_session || req.headers["x-session-token"];
  if (!token) return null;
  const row = db.prepare(
    "SELECT u.id, u.name, u.email, u.target_career, u.college, u.grad_year FROM sessions s JOIN users u ON s.user_id = u.id WHERE s.token = ?"
  ).get(token);
  return row ? { ...row, token } : null;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", chunk => {
      raw += chunk;
      if (raw.length > 2_000_000) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, status, data, extraHeaders = {}) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", ...extraHeaders });
  res.end(JSON.stringify(data));
}

function createSessionCookie(token) {
  return `cl_session=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`;
}

function buildDashboardData(user) {
  const progressRows = db.prepare("SELECT item_type, item_id FROM user_progress WHERE user_id = ?").all(user.id);
  const dsaRows = db.prepare("SELECT problem_id, status FROM dsa_progress WHERE user_id = ?").all(user.id);
  const quizRows = db.prepare(
    "SELECT id, quiz_id, quiz_title, category, score, total, pct, weak_tags, created_at FROM quiz_attempts WHERE user_id = ? ORDER BY id DESC LIMIT 20"
  ).all(user.id);
  const bookmarkRows = db.prepare("SELECT item_type, item_id, title, subtitle FROM bookmarks WHERE user_id = ? ORDER BY created_at DESC").all(user.id);
  const appRows = db.prepare("SELECT * FROM applications WHERE user_id = ? ORDER BY id ASC").all(user.id);
  const taskRows = db.prepare("SELECT * FROM study_tasks WHERE user_id = ? ORDER BY done ASC, id ASC").all(user.id);
  const resumeRows = db.prepare("SELECT check_id FROM resume_checks WHERE user_id = ?").all(user.id);

  // Weak topic aggregation from quiz attempts + low scores
  const weakCounts = {};
  for (const q of quizRows) {
    let tags = [];
    try { tags = JSON.parse(q.weak_tags || "[]"); } catch {}
    for (const t of tags) {
      weakCounts[t] = (weakCounts[t] || 0) + 1;
    }
    if (q.pct < 70 && tags.length === 0) {
      weakCounts[q.quiz_title] = (weakCounts[q.quiz_title] || 0) + 1;
    }
  }
  const weakTopics = Object.entries(weakCounts)
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => b.count - a.count);

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      target_career: user.target_career,
      college: user.college,
      grad_year: user.grad_year
    },
    progress: progressRows,
    dsa: dsaRows,
    quizzes: quizRows,
    weak_topics: weakTopics,
    bookmarks: bookmarkRows,
    applications: appRows,
    study_tasks: taskRows,
    resume_checks: resumeRows.map(r => r.check_id)
  };
}

function answerAiTutor(question, careerId) {
  const qLower = (question || "").toLowerCase().trim();
  if (!qLower) {
    return { reply: "Ask me anything about C, C++, Java, Python, SQL, Machine Learning, Statistics, Linear Algebra, Probability, Calculus, Career Roadmaps, Projects, or Placement Interviews!" };
  }

  const roadmap = CAREER_ROADMAPS.find(r => r.id === careerId) || CAREER_ROADMAPS[0];
  if (qLower.includes("roadmap") || qLower.includes("path") || qLower.includes("plan") || qLower.includes("how to start")) {
    return {
      reply: `**Recommended Path for ${roadmap.title}:**\nSequence: ${roadmap.sequence.join(" -> ")}\n\n${roadmap.summary}\n\nNext steps in CareerLaunch:\n` +
        roadmap.steps.map((s, i) => `${i + 1}. **${s.title}** (${s.section}): ${s.desc}`).join("\n")
    };
  }

  // Search coding topics
  for (const track of CODING_TRACKS) {
    for (const t of track.topics) {
      if (qLower.includes(t.title.toLowerCase()) || (qLower.includes(track.id) && qLower.includes(t.id.split("-")[1] || ""))) {
        return {
          reply: `**${track.name} — ${t.title}** (${t.difficulty})\n\n${t.explanation}\n\n**Example Output:** \`${t.expected_output}\`\n\n**Try Practice:** ${t.practice_questions[0]}`
        };
      }
    }
  }

  // Search maths topics
  for (const m of MATHS_CENTRE) {
    for (const t of m.topics) {
      const keywords = t.title.toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 3);
      if (keywords.some(k => qLower.includes(k))) {
        return {
          reply: `**Maths Centre (${m.name}) — ${t.title}**\n\n${t.explanation}\n\n**Key Formula:** \`${t.formula}\`\n\n**Solved Example:** ${t.solved_example}`
        };
      }
    }
  }

  // Search interview Q&As
  for (const bank of INTERVIEW_BANKS) {
    for (const iv of bank.questions) {
      const words = qLower.split(/\s+/).filter(w => w.length > 3);
      const hay = (iv.question + " " + iv.topic + " " + bank.domain).toLowerCase();
      if (words.filter(w => hay.includes(w)).length >= 2) {
        return {
          reply: `**${bank.domain} Interview Q&A (${iv.category}):**\n*Q: ${iv.question}*\n\n**Model Answer:** ${iv.answer}\n\n**Intuition:** ${iv.explanation}\n\n**Follow-up to prepare:** ${iv.follow_up}`
        };
      }
    }
  }

  // Search projects
  for (const p of PROJECTS_CATALOG) {
    if (qLower.includes(p.title.toLowerCase())) {
      return {
        reply: `**Project Guide: ${p.title}** (${p.domainName} · ${p.level})\n\n**Problem Solved:** ${p.problem}\n\n**Architecture:** ${p.architecture}\n\n**Tech Stack:** ${p.technologies.join(", ")}\n\nOpen the Projects Centre to inspect the complete 13-part implementation & source code!`
      };
    }
  }

  return {
    reply: `Here is how to tackle **"${question}"** for your **${roadmap.title}** track:\n\n` +
      `1. **Concept Check:** Review the relevant lesson in **Coding Practice** or **Mathematics Centre** for beginner-friendly explanations + solved examples.\n` +
      `2. **Hands-on Proof:** Apply it in one of the **${roadmap.title}** projects in the **Projects Centre**.\n` +
      `3. **Interview Readiness:** Test yourself in the **Interview Centre** (${roadmap.interview_domain}) and timed **Placement Mock Tests**.\n\n` +
      `Tip: Try asking specifically about *Bayes' theorem*, *overfitting*, *pointers*, *JDK vs JVM*, *eigenvalues*, or *SQL joins*!`
  };
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png"
};

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const pathname = url.pathname;

    // API routes
    if (pathname.startsWith("/api/")) {
      if (req.method === "GET" && pathname === "/api/health") {
        return sendJson(res, 200, { ok: true, projects: PROJECTS_CATALOG.length, roadmaps: CAREER_ROADMAPS.length });
      }

      if (req.method === "GET" && pathname === "/api/curriculum") {
        return sendJson(res, 200, {
          coding_tracks: CODING_TRACKS,
          dsa_sheet: DSA_SHEET,
          maths_centre: MATHS_CENTRE,
          career_roadmaps: CAREER_ROADMAPS,
          implementation_centre: IMPLEMENTATION_CENTRE,
          projects_catalog: PROJECTS_CATALOG,
          project_domains: PROJECT_DOMAINS,
          interview_categories: INTERVIEW_CATEGORIES,
          interview_banks: INTERVIEW_BANKS,
          aptitude_quizzes: APTITUDE_QUIZZES,
          daily_challenges: DAILY_CHALLENGES,
          resume_checklist: RESUME_CHECKLIST
        });
      }

      if (req.method === "POST" && pathname === "/api/auth/register") {
        const body = await readJsonBody(req);
        const name = (body.name || "").trim();
        const email = (body.email || "").trim().toLowerCase();
        const password = body.password || "";
        const targetCareer = body.target_career || "ai-ml-engineer";
        if (!name || !email || password.length < 6) {
          return sendJson(res, 400, { error: "Name, valid email, and password (min 6 chars) are required." });
        }
        const exists = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
        if (exists) return sendJson(res, 409, { error: "An account with this email already exists." });
        const info = db.prepare(
          "INSERT INTO users (name, email, password_hash, target_career, college, grad_year) VALUES (?, ?, ?, ?, ?, ?)"
        ).run(name, email, hashPassword(password), targetCareer, body.college || "", Number(body.grad_year || 2027));
        const uid = Number(info.lastInsertRowid);
        seedUserDefaults(uid);
        const token = crypto.randomBytes(24).toString("hex");
        db.prepare("INSERT INTO sessions (token, user_id) VALUES (?, ?)").run(token, uid);
        const user = db.prepare("SELECT id, name, email, target_career, college, grad_year FROM users WHERE id = ?").get(uid);
        return sendJson(res, 201, { dashboard: buildDashboardData(user) }, { "Set-Cookie": createSessionCookie(token) });
      }

      if (req.method === "POST" && pathname === "/api/auth/login") {
        const body = await readJsonBody(req);
        const email = (body.email || "").trim().toLowerCase();
        const password = body.password || "";
        const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
        if (!user || user.password_hash !== hashPassword(password)) {
          return sendJson(res, 401, { error: "Invalid email or password." });
        }
        const token = crypto.randomBytes(24).toString("hex");
        db.prepare("INSERT INTO sessions (token, user_id) VALUES (?, ?)").run(token, user.id);
        return sendJson(res, 200, { dashboard: buildDashboardData(user) }, { "Set-Cookie": createSessionCookie(token) });
      }

      if (req.method === "POST" && pathname === "/api/auth/demo") {
        const user = db.prepare("SELECT * FROM users WHERE email = ?").get("demo@careerlaunch.edu");
        const token = crypto.randomBytes(24).toString("hex");
        db.prepare("INSERT INTO sessions (token, user_id) VALUES (?, ?)").run(token, user.id);
        return sendJson(res, 200, { dashboard: buildDashboardData(user) }, { "Set-Cookie": createSessionCookie(token) });
      }

      if (req.method === "POST" && pathname === "/api/auth/logout") {
        const cookies = parseCookies(req);
        if (cookies.cl_session) {
          db.prepare("DELETE FROM sessions WHERE token = ?").run(cookies.cl_session);
        }
        return sendJson(res, 200, { ok: true }, { "Set-Cookie": "cl_session=; Path=/; Max-Age=0" });
      }

      const user = getAuthUser(req);
      if (!user) return sendJson(res, 401, { error: "Please log in to continue." });

      if (req.method === "GET" && pathname === "/api/auth/me") {
        return sendJson(res, 200, { dashboard: buildDashboardData(user) });
      }

      if (req.method === "PATCH" && pathname === "/api/profile/career") {
        const body = await readJsonBody(req);
        const valid = CAREER_ROADMAPS.some(r => r.id === body.target_career);
        if (!valid) return sendJson(res, 400, { error: "Invalid career path." });
        db.prepare("UPDATE users SET target_career = ? WHERE id = ?").run(body.target_career, user.id);
        user.target_career = body.target_career;
        return sendJson(res, 200, { dashboard: buildDashboardData(user) });
      }

      if (req.method === "POST" && pathname === "/api/progress/toggle") {
        const body = await readJsonBody(req);
        const { itemType, itemId, completed } = body;
        if (!itemType || !itemId) return sendJson(res, 400, { error: "Missing itemType or itemId." });
        if (completed) {
          db.prepare("INSERT OR IGNORE INTO user_progress (user_id, item_type, item_id) VALUES (?, ?, ?)").run(user.id, itemType, itemId);
        } else {
          db.prepare("DELETE FROM user_progress WHERE user_id = ? AND item_type = ? AND item_id = ?").run(user.id, itemType, itemId);
        }
        return sendJson(res, 200, { dashboard: buildDashboardData(user) });
      }

      if (req.method === "POST" && pathname === "/api/dsa/toggle") {
        const body = await readJsonBody(req);
        const { problemId, solved } = body;
        if (solved) {
          db.prepare("INSERT OR REPLACE INTO dsa_progress (user_id, problem_id, status) VALUES (?, ?, 'Solved')").run(user.id, problemId);
        } else {
          db.prepare("DELETE FROM dsa_progress WHERE user_id = ? AND problem_id = ?").run(user.id, problemId);
        }
        return sendJson(res, 200, { dashboard: buildDashboardData(user) });
      }

      if (req.method === "POST" && pathname === "/api/quiz/submit") {
        const body = await readJsonBody(req);
        const { quizId, title, category, score, total, weakTags } = body;
        const pct = total > 0 ? Math.round((score / total) * 1000) / 10 : 0;
        db.prepare(
          "INSERT INTO quiz_attempts (user_id, quiz_id, quiz_title, category, score, total, pct, weak_tags) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
        ).run(user.id, quizId, title, category || "Quiz", Number(score), Number(total), pct, JSON.stringify(weakTags || []));
        if (pct >= 60 && (category === "Coding MCQ" || category === "Maths MCQ")) {
          const itemType = category === "Coding MCQ" ? "coding" : "maths";
          db.prepare("INSERT OR IGNORE INTO user_progress (user_id, item_type, item_id) VALUES (?, ?, ?)").run(user.id, itemType, quizId);
        }
        return sendJson(res, 200, { pct, dashboard: buildDashboardData(user) });
      }

      if (req.method === "POST" && pathname === "/api/bookmarks/toggle") {
        const body = await readJsonBody(req);
        const { itemType, itemId, title, subtitle } = body;
        const exists = db.prepare("SELECT 1 FROM bookmarks WHERE user_id = ? AND item_type = ? AND item_id = ?").get(user.id, itemType, itemId);
        if (exists) {
          db.prepare("DELETE FROM bookmarks WHERE user_id = ? AND item_type = ? AND item_id = ?").run(user.id, itemType, itemId);
        } else {
          db.prepare("INSERT INTO bookmarks (user_id, item_type, item_id, title, subtitle) VALUES (?, ?, ?, ?, ?)").run(user.id, itemType, itemId, title || itemId, subtitle || "");
        }
        return sendJson(res, 200, { dashboard: buildDashboardData(user) });
      }

      if (req.method === "POST" && pathname === "/api/applications") {
        const body = await readJsonBody(req);
        if (!body.company || !body.role) return sendJson(res, 400, { error: "Company and role are required." });
        db.prepare(
          "INSERT INTO applications (user_id, company, role, eligibility, ctc, rounds, status, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
        ).run(user.id, body.company, body.role, body.eligibility || "Open", body.ctc || "TBD", body.rounds || "OA -> Tech -> HR", body.status || "Researching", body.notes || "");
        return sendJson(res, 201, { dashboard: buildDashboardData(user) });
      }

      const appMatch = pathname.match(/^\/api\/applications\/(\d+)$/);
      if (appMatch) {
        const appId = Number(appMatch[1]);
        if (req.method === "PATCH") {
          const body = await readJsonBody(req);
          db.prepare("UPDATE applications SET status = ?, notes = COALESCE(?, notes), updated_at = datetime('now') WHERE id = ? AND user_id = ?")
            .run(body.status, body.notes ?? null, appId, user.id);
          return sendJson(res, 200, { dashboard: buildDashboardData(user) });
        }
        if (req.method === "DELETE") {
          db.prepare("DELETE FROM applications WHERE id = ? AND user_id = ?").run(appId, user.id);
          return sendJson(res, 200, { dashboard: buildDashboardData(user) });
        }
      }

      if (req.method === "POST" && pathname === "/api/planner") {
        const body = await readJsonBody(req);
        if (!body.task_title) return sendJson(res, 400, { error: "Task title is required." });
        db.prepare("INSERT INTO study_tasks (user_id, day_label, task_title, section, duration_min, done) VALUES (?, ?, ?, ?, ?, 0)")
          .run(user.id, body.day_label || "Today", body.task_title, body.section || "General", Number(body.duration_min || 30));
        return sendJson(res, 201, { dashboard: buildDashboardData(user) });
      }

      const taskMatch = pathname.match(/^\/api\/planner\/(\d+)$/);
      if (taskMatch) {
        const taskId = Number(taskMatch[1]);
        if (req.method === "PATCH") {
          const body = await readJsonBody(req);
          db.prepare("UPDATE study_tasks SET done = ? WHERE id = ? AND user_id = ?").run(body.done ? 1 : 0, taskId, user.id);
          return sendJson(res, 200, { dashboard: buildDashboardData(user) });
        }
        if (req.method === "DELETE") {
          db.prepare("DELETE FROM study_tasks WHERE id = ? AND user_id = ?").run(taskId, user.id);
          return sendJson(res, 200, { dashboard: buildDashboardData(user) });
        }
      }

      if (req.method === "POST" && pathname === "/api/resume/toggle") {
        const body = await readJsonBody(req);
        const exists = db.prepare("SELECT 1 FROM resume_checks WHERE user_id = ? AND check_id = ?").get(user.id, body.checkId);
        if (exists) {
          db.prepare("DELETE FROM resume_checks WHERE user_id = ? AND check_id = ?").run(user.id, body.checkId);
        } else {
          db.prepare("INSERT INTO resume_checks (user_id, check_id) VALUES (?, ?)").run(user.id, body.checkId);
        }
        return sendJson(res, 200, { dashboard: buildDashboardData(user) });
      }

      if (req.method === "POST" && pathname === "/api/resume/analyze") {
        const body = await readJsonBody(req);
        const text = (body.text || "").toLowerCase();
        const roadmap = CAREER_ROADMAPS.find(r => r.id === (body.careerId || user.target_career)) || CAREER_ROADMAPS[0];
        const expected = [...roadmap.sequence, "git", "sql", "project", "api"].map(s => s.toLowerCase());
        const matched = expected.filter(k => text.includes(k.split(" ")[0]));
        const hasNumbers = /\d+%|\d+x|\d+\+/.test(text);
        const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
        const score = Math.min(100, Math.round((matched.length / expected.length) * 65 + (hasNumbers ? 20 : 0) + (wordCount >= 80 ? 15 : Math.floor(wordCount / 6))));
        return sendJson(res, 200, {
          score,
          matched,
          missing: expected.filter(k => !matched.includes(k)),
          hasNumbers,
          wordCount,
          advice: hasNumbers
            ? "Good use of quantified metrics! Ensure your top 2 domain projects include live links."
            : "Add quantified impact numbers (e.g., 'cut API latency by 35%' or '92% F1-score') to boost ATS/recruiter impact."
        });
      }

      if (req.method === "POST" && pathname === "/api/ai-tutor") {
        const body = await readJsonBody(req);
        return sendJson(res, 200, answerAiTutor(body.question, body.careerId || user.target_career));
      }

      return sendJson(res, 404, { error: "API route not found" });
    }

    // Static file serving
    let filePath = pathname === "/" ? "/index.html" : pathname;
    const safePath = path.normalize(filePath).replace(/^(\.\.[/\\])+/, "");
    let fullPath = path.join(PUBLIC_DIR, safePath);
    if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
      fullPath = path.join(PUBLIC_DIR, "index.html");
    }
    const ext = path.extname(fullPath);
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    fs.createReadStream(fullPath).pipe(res);
  } catch (err) {
    console.error("Server error:", err);
    sendJson(res, 500, { error: "Internal server error" });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`CareerLaunch running at http://localhost:${PORT}`);
});
