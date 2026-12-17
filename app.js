// CareerLaunch Frontend Controller
const STATE = {
  curriculum: null,
  dashboard: null,
  section: "overview",
  codingTrackId: "c",
  codingTab: "topics", // topics | dsa
  mathsTrackId: "statistics",
  projectDomain: "all",
  projectLevel: "All",
  projectSearch: "",
  implDomain: "java",
  interviewDomain: "java",
  interviewCategory: "All",
  interviewSearch: "",
  mockInterviewActive: false,
  mockInterviewSeconds: 0,
  mockInterviewTimer: null,
  activeQuiz: null,
  quizAnswers: {},
  quizTimer: null,
  quizSecondsLeft: 0,
  quizResult: null,
  chatHistory: [
    { role: "bot", text: "Hi! I am your CareerLaunch AI Learning Assistant. Ask me about any coding topic, math formula, roadmap sequence, project architecture, or interview question!" }
  ]
};

const SECTION_META = {
  overview: ["Overview Dashboard", "Your unified placement command center"],
  coding: ["01 · Coding Practice Centre", "C, C++, Java, Python, SQL, Machine Learning & DSA Sheet"],
  maths: ["02 · Mathematics Learning Centre", "Statistics, Linear Algebra, Probability & Calculus for AI/ML & Data Science"],
  roadmaps: ["03 · Career Roadmap Centre", "Structured learning paths connecting every CareerLaunch module"],
  projects: ["04 · Projects Centre (70 Guided Projects)", "10 career domains · Beginner to Advanced · Full 13-part learning pages"],
  implementation: ["05 · Implementation Centre", "Where technologies are used in industry · Language vs Framework vs Tool"],
  interviews: ["06 · Interview Preparation Centre", "10 career banks · 5 question categories · Company tags & Mock Mode"],
  placement: ["07 · Placement Preparation & Tracker", "Timed Aptitude & Company Mocks, Resume ATS Scorer & Application Tracker"],
  progress: ["08 · Progress Tracker & Study Planner", "Weak-topic analysis, Bookmarks, Daily Challenge & Study Schedule"],
  tutor: ["09 · AI Learning Assistant", "Instant explanations, formulas, project guidance & interview coaching"]
};

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function api(url, opts = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(opts.headers || {}) },
    ...opts
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

function isDone(itemType, itemId) {
  return (STATE.dashboard?.progress || []).some(p => p.item_type === itemType && p.item_id === itemId);
}

function isBookmarked(itemType, itemId) {
  return (STATE.dashboard?.bookmarks || []).some(b => b.item_type === itemType && b.item_id === itemId);
}

function getSelectedRoadmap() {
  const id = STATE.dashboard?.user?.target_career || "ai-ml-engineer";
  return STATE.curriculum.career_roadmaps.find(r => r.id === id) || STATE.curriculum.career_roadmaps[0];
}

// Init
window.addEventListener("DOMContentLoaded", async () => {
  try {
    STATE.curriculum = await api("/api/curriculum");
    populateCareerDropdowns();
    try {
      const me = await api("/api/auth/me");
      enterDashboard(me.dashboard);
    } catch {
      // stay on welcome screen
    }
  } catch (e) {
    console.error("Failed to initialize:", e);
  }
});

function populateCareerDropdowns() {
  const opts = STATE.curriculum.career_roadmaps
    .map(r => `<option value="${esc(r.id)}">${esc(r.title)}</option>`)
    .join("");
  document.getElementById("reg-career").innerHTML = opts;
  document.getElementById("global-career-select").innerHTML = opts;
}

function openAuthTab(tab) {
  const isLogin = tab === "login";
  document.getElementById("tab-login").classList.toggle("active", isLogin);
  document.getElementById("tab-register").classList.toggle("active", !isLogin);
  document.getElementById("login-form").classList.toggle("hidden", !isLogin);
  document.getElementById("register-form").classList.toggle("hidden", isLogin);
}

async function handleLogin(e) {
  e.preventDefault();
  const errEl = document.getElementById("auth-error");
  errEl.classList.add("hidden");
  try {
    const res = await api("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: document.getElementById("login-email").value,
        password: document.getElementById("login-password").value
      })
    });
    enterDashboard(res.dashboard);
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove("hidden");
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const errEl = document.getElementById("reg-error");
  errEl.classList.add("hidden");
  try {
    const res = await api("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        name: document.getElementById("reg-name").value,
        email: document.getElementById("reg-email").value,
        password: document.getElementById("reg-password").value,
        target_career: document.getElementById("reg-career").value,
        college: document.getElementById("reg-college").value,
        grad_year: document.getElementById("reg-year").value
      })
    });
    enterDashboard(res.dashboard);
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove("hidden");
  }
}

async function quickDemoLogin() {
  const res = await api("/api/auth/demo", { method: "POST" });
  enterDashboard(res.dashboard);
}

async function handleLogout() {
  await api("/api/auth/logout", { method: "POST" });
  STATE.dashboard = null;
  document.getElementById("app-view").classList.add("hidden");
  document.getElementById("welcome-view").classList.remove("hidden");
}

function enterDashboard(dashboard) {
  STATE.dashboard = dashboard;
  const rm = getSelectedRoadmap();
  if (rm) {
    if (rm.coding_tracks?.length) STATE.codingTrackId = rm.coding_tracks[0];
    if (rm.maths_tracks?.length) STATE.mathsTrackId = rm.maths_tracks[0];
    STATE.implDomain = rm.implementation_domain || "java";
    STATE.interviewDomain = rm.interview_domain || "java";
  }
  document.getElementById("welcome-view").classList.add("hidden");
  document.getElementById("app-view").classList.remove("hidden");
  syncUserHeader();
  switchSection("overview");
}

function syncUserHeader() {
  const u = STATE.dashboard.user;
  document.getElementById("sidebar-user-name").textContent = u.name;
  document.getElementById("sidebar-user-email").textContent = u.email;
  document.getElementById("global-career-select").value = u.target_career;
}

async function changeTargetCareer(careerId) {
  const res = await api("/api/profile/career", {
    method: "PATCH",
    body: JSON.stringify({ target_career: careerId })
  });
  STATE.dashboard = res.dashboard;
  const rm = getSelectedRoadmap();
  if (rm.coding_tracks?.length) STATE.codingTrackId = rm.coding_tracks[0];
  if (rm.maths_tracks?.length) STATE.mathsTrackId = rm.maths_tracks[0];
  STATE.implDomain = rm.implementation_domain;
  STATE.interviewDomain = rm.interview_domain;
  renderSection();
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
}

function switchSection(sec) {
  STATE.section = sec;
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.section === sec);
  });
  const [title, sub] = SECTION_META[sec] || ["CareerLaunch", ""];
  document.getElementById("section-title").textContent = title;
  document.getElementById("section-subtitle").textContent = sub;
  document.getElementById("sidebar").classList.remove("open");
  renderSection();
}

function jumpToRoadmapTarget(section, target) {
  if (section === "coding") { STATE.codingTrackId = target; STATE.codingTab = "topics"; }
  if (section === "dsa") { section = "coding"; STATE.codingTab = "dsa"; }
  if (section === "maths") { STATE.mathsTrackId = target; }
  if (section === "projects") { STATE.projectDomain = target; }
  if (section === "implementation") { STATE.implDomain = target; }
  if (section === "interviews") { STATE.interviewDomain = target; }
  switchSection(section);
}

async function toggleProgress(itemType, itemId, completed) {
  const res = await api("/api/progress/toggle", {
    method: "POST",
    body: JSON.stringify({ itemType, itemId, completed })
  });
  STATE.dashboard = res.dashboard;
  renderSection();
}

async function toggleBookmark(itemType, itemId, title, subtitle = "") {
  const res = await api("/api/bookmarks/toggle", {
    method: "POST",
    body: JSON.stringify({ itemType, itemId, title, subtitle })
  });
  STATE.dashboard = res.dashboard;
  renderSection();
}

function renderSection() {
  const root = document.getElementById("content-root");
  if (!STATE.curriculum || !STATE.dashboard) return;
  switch (STATE.section) {
    case "overview": root.innerHTML = renderOverview(); break;
    case "coding": root.innerHTML = renderCoding(); break;
    case "maths": root.innerHTML = renderMaths(); break;
    case "roadmaps": root.innerHTML = renderRoadmaps(); break;
    case "projects": root.innerHTML = renderProjects(); break;
    case "implementation": root.innerHTML = renderImplementation(); break;
    case "interviews": root.innerHTML = renderInterviews(); break;
    case "placement": root.innerHTML = renderPlacement(); break;
    case "progress": root.innerHTML = renderProgress(); break;
    case "tutor": root.innerHTML = renderTutor(); break;
  }
}

// 1. OVERVIEW
function renderOverview() {
  const rm = getSelectedRoadmap();
  const d = STATE.dashboard;
  const totalCodingTopics = STATE.curriculum.coding_tracks.reduce((a, t) => a + t.topics.length, 0);
  const totalMathsTopics = STATE.curriculum.maths_centre.reduce((a, m) => a + m.topics.length, 0);
  const codingDone = d.progress.filter(p => p.item_type === "coding").length;
  const mathsDone = d.progress.filter(p => p.item_type === "maths").length;
  const projectsDone = d.progress.filter(p => p.item_type === "project").length;
  const avgQuiz = d.quizzes.length ? Math.round(d.quizzes.reduce((s, q) => s + q.pct, 0) / d.quizzes.length) : 0;

  return `
    <div class="grid-4">
      <div class="stat-card">
        <div class="stat-label">Coding + Maths Completed</div>
        <div class="stat-val">${codingDone + mathsDone} / ${totalCodingTopics + totalMathsTopics}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(((codingDone + mathsDone) / (totalCodingTopics + totalMathsTopics)) * 100)}%"></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">DSA Sheet Solved</div>
        <div class="stat-val">${d.dsa.length} / ${STATE.curriculum.dsa_sheet.length}</div>
        <span class="badge badge-green">Interview Core</span>
      </div>
      <div class="stat-card">
        <div class="stat-label">Projects Completed</div>
        <div class="stat-val">${projectsDone} / ${STATE.curriculum.projects_catalog.length}</div>
        <span class="badge">${esc(rm.project_domain)} track</span>
      </div>
      <div class="stat-card">
        <div class="stat-label">Avg Quiz & Mock Score</div>
        <div class="stat-val">${avgQuiz}%</div>
        <span class="badge badge-amber">${d.quizzes.length} attempts logged</span>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <span class="badge badge-green">Connected Career Journey</span>
          <h3 style="margin-top:6px;">${esc(rm.title)} — Personalized Learning Pipeline</h3>
          <p class="muted" style="margin:0;">${esc(rm.summary)}</p>
        </div>
        <button class="btn btn-outline btn-sm" onclick="switchSection('roadmaps')">Compare All 9 Roadmaps</button>
      </div>
      <div class="sequence-flow">
        ${rm.sequence.map((s, i) => `<span class="seq-node">${esc(s)}</span>${i < rm.sequence.length - 1 ? '<span class="seq-arrow">→</span>' : ''}`).join("")}
      </div>
      <div class="grid-3" style="margin-top:12px;">
        ${rm.steps.map((step, idx) => {
          const done = isDone("roadmap", step.id);
          return `
            <div class="part-block">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span class="badge">Step ${idx + 1}</span>
                <label style="display:flex;align-items:center;gap:5px;font-size:0.8rem;cursor:pointer;">
                  <input type="checkbox" style="width:auto" ${done ? "checked" : ""} onchange="toggleProgress('roadmap','${esc(step.id)}',this.checked)"> Done
                </label>
              </div>
              <h4 style="margin-top:8px;">${esc(step.title)}</h4>
              <p class="muted" style="margin:0 0 10px;">${esc(step.desc)}</p>
              <button class="btn btn-primary btn-sm" onclick="jumpToRoadmapTarget('${esc(step.section)}','${esc(step.target)}')">Open ${esc(step.section)} →</button>
            </div>
          `;
        }).join("")}
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>🎯 Quick Jump to All 9 CareerLaunch Centres</h3></div>
        <div class="grid-3">
          <button class="btn btn-outline" onclick="switchSection('coding')">01 Coding (6 Tracks + DSA)</button>
          <button class="btn btn-outline" onclick="switchSection('maths')">02 Mathematics (4 Areas)</button>
          <button class="btn btn-outline" onclick="switchSection('roadmaps')">03 Roadmaps (9 Paths)</button>
          <button class="btn btn-outline" onclick="switchSection('projects')">04 Projects (70 Guides)</button>
          <button class="btn btn-outline" onclick="switchSection('implementation')">05 Implementation (10)</button>
          <button class="btn btn-outline" onclick="switchSection('interviews')">06 Interviews (5 Cats)</button>
          <button class="btn btn-outline" onclick="switchSection('placement')">07 Placement & Mocks</button>
          <button class="btn btn-outline" onclick="switchSection('progress')">08 Progress & Planner</button>
          <button class="btn btn-outline" onclick="switchSection('tutor')">09 AI Learning Tutor</button>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3>⚠️ Weakness Analysis & Recent Scores</h3>
          <button class="btn btn-ghost btn-sm" onclick="switchSection('placement')">Take Mock Test</button>
        </div>
        ${d.weak_topics.length ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">${d.weak_topics.map(w => `<span class="badge badge-amber">Revise: ${esc(w.topic)} (${w.count})</span>`).join("")}</div>` : `<p class="muted">No weak areas flagged yet—take a quiz to calibrate!</p>`}
        <div class="table-wrap">
          <table>
            <thead><tr><th>Assessment</th><th>Category</th><th>Score</th></tr></thead>
            <tbody>
              ${d.quizzes.slice(0, 4).map(q => `<tr><td>${esc(q.quiz_title)}</td><td>${esc(q.category)}</td><td><strong>${q.score}/${q.total} (${q.pct}%)</strong></td></tr>`).join("") || `<tr><td colspan="3" class="muted">No quiz attempts yet.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

// 2. CODING PRACTICE CENTRE
function renderCoding() {
  const tracks = STATE.curriculum.coding_tracks;
  const activeTrack = tracks.find(t => t.id === STATE.codingTrackId) || tracks[0];
  const dsaSolvedIds = new Set(STATE.dashboard.dsa.map(x => x.problem_id));

  return `
    <div class="card">
      <div class="card-header">
        <div class="tab-strip">
          <button class="tab-btn ${STATE.codingTab === "topics" ? "active" : ""}" onclick="STATE.codingTab='topics';renderSection()">📚 Language & ML Tracks (6)</button>
          <button class="tab-btn ${STATE.codingTab === "dsa" ? "active" : ""}" onclick="STATE.codingTab='dsa';renderSection()">🧩 DSA Practice Sheet (${dsaSolvedIds.size}/${STATE.curriculum.dsa_sheet.length})</button>
        </div>
      </div>
      ${STATE.codingTab === "topics" ? `
        <div class="tab-strip" style="margin-bottom:14px;">
          ${tracks.map(t => `<button class="tab-btn ${t.id === activeTrack.id ? "active" : ""}" onclick="STATE.codingTrackId='${t.id}';renderSection()">${esc(t.name)}</button>`).join("")}
        </div>
        <p class="muted" style="margin:0 0 14px;"><strong>${esc(activeTrack.name)}:</strong> ${esc(activeTrack.tagline)}</p>
        <div style="display:grid;gap:14px;">
          ${activeTrack.topics.map(topic => renderCodingTopicCard(activeTrack.id, topic)).join("")}
        </div>
      ` : `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Done</th><th>Problem</th><th>Topic</th><th>Difficulty</th><th>Companies</th><th>Complexity & Hint</th></tr></thead>
            <tbody>
              ${STATE.curriculum.dsa_sheet.map(p => {
                const solved = dsaSolvedIds.has(p.id);
                const diffCls = p.difficulty === "Easy" ? "badge-green" : (p.difficulty === "Medium" ? "badge-amber" : "badge-red");
                return `
                  <tr>
                    <td><input type="checkbox" style="width:auto" ${solved ? "checked" : ""} onchange="toggleDsa('${p.id}', this.checked)"></td>
                    <td><strong>${esc(p.title)}</strong></td>
                    <td>${esc(p.topic)}</td>
                    <td><span class="badge ${diffCls}">${esc(p.difficulty)}</span></td>
                    <td>${p.companies.map(c => `<span class="badge">${esc(c)}</span>`).join(" ")}</td>
                    <td><small>Time: <code>${esc(p.time)}</code> · Space: <code>${esc(p.space)}</code></small><br/><span class="muted">${esc(p.hint)}</span></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      `}
    </div>
  `;
}

function renderCodingTopicCard(trackId, topic) {
  const done = isDone("coding", topic.id);
  const bm = isBookmarked("coding", topic.id);
  const diffCls = topic.difficulty === "Beginner" ? "badge-green" : "badge-amber";
  return `
    <div class="part-block">
      <div class="card-header">
        <div>
          <span class="badge ${diffCls}">${esc(topic.difficulty)}</span>
          <h3 style="display:inline;margin-left:8px;">${esc(topic.title)}</h3>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button class="btn btn-ghost btn-sm" onclick="toggleBookmark('coding','${topic.id}','${esc(topic.title)}','${esc(trackId.toUpperCase())}')">${bm ? "★ Saved" : "☆ Bookmark"}</button>
          <label style="display:flex;align-items:center;gap:5px;font-size:0.84rem;cursor:pointer;">
            <input type="checkbox" style="width:auto" ${done ? "checked" : ""} onchange="toggleProgress('coding','${topic.id}',this.checked)"> Completed
          </label>
        </div>
      </div>

      <p>${esc(topic.explanation)}</p>
      <div class="grid-2">
        <div>
          <small class="muted">Example Code</small>
          <pre>${esc(topic.example_code)}</pre>
          <small class="muted">Expected Output: <code>${esc(topic.expected_output)}</code></small>
        </div>
        <div>
          <small class="muted">Coding Challenge: <strong>${esc(topic.coding_challenge.title)}</strong></small>
          <p style="margin:4px 0 8px;font-size:0.88rem;">${esc(topic.coding_challenge.prompt)}</p>
          <textarea rows="4" id="chal-${topic.id}">${esc(topic.coding_challenge.starter_code)}</textarea>
          <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="document.getElementById('hint-${topic.id}').classList.toggle('hidden')">💡 Hint</button>
            <button class="btn btn-primary btn-sm" onclick="document.getElementById('sol-${topic.id}').classList.toggle('hidden')">👁️ Reveal Solution</button>
          </div>
          <p id="hint-${topic.id}" class="muted hidden" style="margin-top:6px;">Hint: ${esc(topic.coding_challenge.hint)}</p>
          <pre id="sol-${topic.id}" class="hidden">${esc(topic.coding_challenge.solution)}\n// Expected Output: ${esc(topic.coding_challenge.expected_output)}</pre>
        </div>
      </div>

      <div style="margin-top:10px;">
        <small class="muted">Practice Questions:</small>
        <ul style="margin:4px 0 8px;padding-left:18px;font-size:0.88rem;">
          ${topic.practice_questions.map(pq => `<li>${esc(pq)}</li>`).join("")}
        </ul>
      </div>

      <div class="mcq-box">
        <strong>Topic Quick Quiz (${topic.mcqs.length} MCQs)</strong>
        ${topic.mcqs.map((m, idx) => `
          <div style="margin-top:8px;">
            <div>${idx + 1}. ${esc(m.q)}</div>
            ${m.options.map((opt, oi) => `
              <label class="mcq-opt">
                <input type="radio" name="mcq-${topic.id}-${idx}" value="${oi}" />
                <span>${esc(opt)}</span>
              </label>
            `).join("")}
          </div>
        `).join("")}
        <button class="btn btn-accent btn-sm" style="margin-top:10px;" onclick="gradeInlineMcq('${topic.id}', '${esc(topic.title)}', 'Coding MCQ', 'coding')">Check & Save Score</button>
        <div id="res-${topic.id}" style="margin-top:8px;"></div>
      </div>
    </div>
  `;
}

async function toggleDsa(problemId, solved) {
  const res = await api("/api/dsa/toggle", { method: "POST", body: JSON.stringify({ problemId, solved }) });
  STATE.dashboard = res.dashboard;
  renderSection();
}

async function gradeInlineMcq(topicId, title, category, sourceType) {
  let item = null;
  if (sourceType === "coding") {
    for (const tr of STATE.curriculum.coding_tracks) {
      item = tr.topics.find(t => t.id === topicId);
      if (item) break;
    }
  } else {
    for (const m of STATE.curriculum.maths_centre) {
      item = m.topics.find(t => t.id === topicId);
      if (item) break;
    }
  }
  if (!item) return;
  let score = 0;
  const feedback = [];
  item.mcqs.forEach((m, idx) => {
    const sel = document.querySelector(`input[name="mcq-${topicId}-${idx}"]:checked`);
    const chosen = sel ? Number(sel.value) : -1;
    const ok = chosen === m.ans;
    if (ok) score++;
    feedback.push(`<div style="font-size:0.84rem;color:${ok ? '#6ee7b7' : '#fca5a5'}">Q${idx + 1}: ${ok ? "Correct" : "Wrong (Ans: " + esc(m.options[m.ans]) + ")"} — ${esc(m.exp)}</div>`);
  });
  const res = await api("/api/quiz/submit", {
    method: "POST",
    body: JSON.stringify({
      quizId: topicId,
      title,
      category,
      score,
      total: item.mcqs.length,
      weakTags: score < item.mcqs.length ? [title] : []
    })
  });
  STATE.dashboard = res.dashboard;
  document.getElementById(`res-${topicId}`).innerHTML = `<strong>Score: ${score}/${item.mcqs.length} (${res.pct}%)</strong>` + feedback.join("");
}

// 3. MATHEMATICS CENTRE
function renderMaths() {
  const areas = STATE.curriculum.maths_centre;
  const active = areas.find(a => a.id === STATE.mathsTrackId) || areas[0];
  return `
    <div class="card">
      <div class="tab-strip" style="margin-bottom:12px;">
        ${areas.map(a => `<button class="tab-btn ${a.id === active.id ? "active" : ""}" onclick="STATE.mathsTrackId='${a.id}';renderSection()">${esc(a.name)}</button>`).join("")}
      </div>
      <p class="muted">${esc(active.subtitle)}</p>
      <div style="display:grid;gap:14px;">
        ${active.topics.map(t => {
          const done = isDone("maths", t.id);
          return `
            <div class="part-block">
              <div class="card-header">
                <h3>${esc(t.title)}</h3>
                <label style="display:flex;align-items:center;gap:5px;font-size:0.84rem;cursor:pointer;">
                  <input type="checkbox" style="width:auto" ${done ? "checked" : ""} onchange="toggleProgress('maths','${t.id}',this.checked)"> Completed
                </label>
              </div>
              <p>${esc(t.explanation)}</p>
              <p><strong>Formula:</strong> <code>${esc(t.formula)}</code></p>
              <p><strong>Solved Example:</strong> ${esc(t.solved_example)}</p>
              <p class="muted"><strong>Exercise:</strong> ${esc(t.exercise)}</p>
              <div class="mcq-box">
                <strong>Topic Test</strong>
                ${t.mcqs.map((m, idx) => `
                  <div style="margin-top:8px;">
                    <div>${idx + 1}. ${esc(m.q)}</div>
                    ${m.options.map((opt, oi) => `
                      <label class="mcq-opt"><input type="radio" name="mcq-${t.id}-${idx}" value="${oi}" /><span>${esc(opt)}</span></label>
                    `).join("")}
                  </div>
                `).join("")}
                <button class="btn btn-accent btn-sm" style="margin-top:10px;" onclick="gradeInlineMcq('${t.id}', '${esc(t.title)}', 'Maths MCQ', 'maths')">Submit Maths Test</button>
                <div id="res-${t.id}" style="margin-top:8px;"></div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

// 4. CAREER ROADMAPS
function renderRoadmaps() {
  const activeId = STATE.dashboard.user.target_career;
  return `
    <div style="display:grid;gap:14px;">
      ${STATE.curriculum.career_roadmaps.map(rm => {
        const isCurrent = rm.id === activeId;
        return `
          <div class="card" style="${isCurrent ? "border-color: var(--primary);" : ""}">
            <div class="card-header">
              <div>
                ${isCurrent ? '<span class="badge badge-green">Active Career Path</span>' : '<span class="badge">Career Roadmap</span>'}
                <h3 style="margin-top:6px;">${esc(rm.title)}</h3>
                <p class="muted" style="margin:0;">${esc(rm.summary)}</p>
              </div>
              <button class="btn ${isCurrent ? "btn-accent" : "btn-primary"} btn-sm" onclick="changeTargetCareer('${rm.id}')">
                ${isCurrent ? "✓ Selected Path" : "Set as My Career Path"}
              </button>
            </div>
            <div class="sequence-flow">
              ${rm.sequence.map((s, i) => `<span class="seq-node">${esc(s)}</span>${i < rm.sequence.length - 1 ? '<span class="seq-arrow">→</span>' : ''}`).join("")}
            </div>
            <div class="grid-3" style="margin-top:10px;">
              ${rm.steps.map((st, idx) => `
                <div class="part-block">
                  <strong>${idx + 1}. ${esc(st.title)}</strong>
                  <p class="muted" style="margin:4px 0 8px;">${esc(st.desc)}</p>
                  <button class="btn btn-outline btn-sm" onclick="jumpToRoadmapTarget('${st.section}','${st.target}')">Go to ${esc(st.section)}</button>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

// 5. PROJECTS CENTRE
function renderProjects() {
  const domains = STATE.curriculum.project_domains;
  const search = STATE.projectSearch.toLowerCase().trim();
  const filtered = STATE.curriculum.projects_catalog.filter(p => {
    if (STATE.projectDomain !== "all" && p.domain !== STATE.projectDomain) return false;
    if (STATE.projectLevel !== "All" && p.level !== STATE.projectLevel) return false;
    if (search && !(p.title + " " + p.domainName + " " + p.technologies.join(" ")).toLowerCase().includes(search)) return false;
    return true;
  });

  return `
    <div class="card">
      <div class="card-header">
        <div class="tab-strip">
          <button class="tab-btn ${STATE.projectDomain === "all" ? "active" : ""}" onclick="STATE.projectDomain='all';renderSection()">All Domains (70)</button>
          ${domains.map(d => `<button class="tab-btn ${STATE.projectDomain === d.id ? "active" : ""}" onclick="STATE.projectDomain='${d.id}';renderSection()">${esc(d.name)} (${d.count})</button>`).join("")}
        </div>
      </div>
      <div class="row-2" style="margin-bottom:14px;">
        <select onchange="STATE.projectLevel=this.value;renderSection()">
          ${["All", "Beginner", "Intermediate", "Advanced"].map(l => `<option ${STATE.projectLevel === l ? "selected" : ""} value="${l}">Difficulty: ${l}</option>`).join("")}
        </select>
        <input type="search" placeholder="Search 70 projects (e.g. Library, Spam, UART, Fraud)..." value="${esc(STATE.projectSearch)}" oninput="STATE.projectSearch=this.value;renderSection()" />
      </div>
      <div class="grid-3">
        ${filtered.map(p => {
          const done = isDone("project", p.id);
          const lvlCls = p.level === "Beginner" ? "badge-green" : (p.level === "Intermediate" ? "badge-amber" : "badge-red");
          return `
            <div class="part-block" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
              <div>
                <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                  <span class="badge ${lvlCls}">${esc(p.level)}</span>
                  <span class="badge">${esc(p.domainName)}</span>
                </div>
                <h3 style="margin:8px 0 4px;">${esc(p.title)}</h3>
                <p class="muted" style="margin:0 0 8px;">${esc(p.introduction)}</p>
                <div style="display:flex;gap:5px;flex-wrap:wrap;">
                  ${p.technologies.slice(0, 3).map(t => `<span class="badge">${esc(t)}</span>`).join("")}
                </div>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <button class="btn btn-primary btn-sm" onclick="openProjectModal('${p.id}')">Open 13-Part Guide</button>
                <label style="font-size:0.8rem;display:flex;align-items:center;gap:4px;cursor:pointer;">
                  <input type="checkbox" style="width:auto" ${done ? "checked" : ""} onchange="toggleProgress('project','${p.id}',this.checked)"> Built
                </label>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function openProjectModal(id) {
  const p = STATE.curriculum.projects_catalog.find(x => x.id === id);
  if (!p) return;
  document.getElementById("pm-badge").textContent = `${p.domainName} · ${p.level}`;
  document.getElementById("pm-title").textContent = p.title;
  document.getElementById("pm-body").innerHTML = `
    <div class="part-block"><h4>1. Project Introduction</h4><p>${esc(p.introduction)}</p></div>
    <div class="part-block"><h4>2. Real-World Problem Being Solved</h4><p>${esc(p.problem)}</p></div>
    <div class="part-block"><h4>3. Project Objectives</h4><ul>${p.objectives.map(o => `<li>${esc(o)}</li>`).join("")}</ul></div>
    <div class="grid-2">
      <div class="part-block"><h4>4. Required Concepts</h4><p>${p.concepts.map(c => `<span class="badge">${esc(c)}</span>`).join(" ")}</p></div>
      <div class="part-block"><h4>5. Technologies Required</h4><p>${p.technologies.map(t => `<span class="badge badge-green">${esc(t)}</span>`).join(" ")}</p></div>
    </div>
    <div class="part-block"><h4>6. System Architecture & Flowchart</h4><pre>${esc(p.architecture)}</pre></div>
    <div class="part-block"><h4>7. Database Design</h4><p>${esc(p.database_design)}</p></div>
    <div class="part-block"><h4>8. Step-by-Step Implementation</h4><ol>${p.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol></div>
    <div class="part-block"><h4>9. Complete Working Source Code</h4><pre>${esc(p.source_code)}</pre></div>
    <div class="part-block"><h4>10. Expected Output</h4><pre>${esc(p.expected_output)}</pre></div>
    <div class="part-block"><h4>11. Testing & Debugging Checklist</h4><ul>${p.testing_debugging.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
    <div class="part-block"><h4>12. Advanced Features to Add Next</h4><ul>${p.advanced_features.map(a => `<li>${esc(a)}</li>`).join("")}</ul></div>
    <div class="part-block"><h4>13. Project-Based Interview Questions</h4><ul>${p.interview_questions.map(q => `<li>${esc(q)}</li>`).join("")}</ul></div>
  `;
  document.getElementById("project-modal").classList.remove("hidden");
}
function closeProjectModal() { document.getElementById("project-modal").classList.add("hidden"); }

// 6. IMPLEMENTATION CENTRE
function renderImplementation() {
  const domains = STATE.curriculum.implementation_centre;
  const active = domains.find(d => d.id === STATE.implDomain) || domains[0];
  return `
    <div class="card">
      <div class="card-header">
        <div>
          <span class="badge badge-green">Language vs Framework vs Tool vs Application Area</span>
          <h3 style="margin-top:6px;">Understand Where Each Technology Fits in Real Industry</h3>
        </div>
      </div>
      <div class="tab-strip" style="margin-bottom:14px;">
        ${domains.map(d => `<button class="tab-btn ${d.id === active.id ? "active" : ""}" onclick="STATE.implDomain='${d.id}';renderSection()">${esc(d.domain)}</button>`).join("")}
      </div>
      <p>${esc(active.overview)}</p>
      <div class="part-block" style="margin-bottom:14px;border-color:rgba(16,185,129,0.45);">
        <strong>💡 ${esc(active.taxonomy_note)}</strong>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Application Area</th><th>Category</th><th>Language</th><th>Framework / Library</th><th>Tool / Platform</th><th>Real-World Usage</th></tr></thead>
          <tbody>
            ${active.items.map(it => `
              <tr>
                <td><strong>${esc(it.area)}</strong></td>
                <td><span class="badge">${esc(it.kind)}</span></td>
                <td>${esc(it.language)}</td>
                <td>${esc(it.framework)}</td>
                <td>${esc(it.tool)}</td>
                <td class="muted">${esc(it.usage)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// 7. INTERVIEW PREPARATION CENTRE
function renderInterviews() {
  const banks = STATE.curriculum.interview_banks;
  const bank = banks.find(b => b.id === STATE.interviewDomain) || banks[0];
  const cats = ["All", ...STATE.curriculum.interview_categories];
  const qSearch = STATE.interviewSearch.toLowerCase().trim();
  const filtered = bank.questions.filter(q => {
    if (STATE.interviewCategory !== "All" && q.category !== STATE.interviewCategory) return false;
    if (qSearch && !(q.question + " " + q.topic + " " + q.companies.join(" ")).toLowerCase().includes(qSearch)) return false;
    return true;
  });

  return `
    <div class="card">
      <div class="card-header">
        <div>
          <h3>Field-Wise & 5-Category Interview Question Bank</h3>
          <small class="muted">Note: Company/frequency tags reflect commonly reported interview material to guide revision.</small>
        </div>
        <button class="btn ${STATE.mockInterviewActive ? "btn-accent" : "btn-primary"} btn-sm" onclick="toggleMockInterview()">
          ${STATE.mockInterviewActive ? `⏱️ Mock Active (${formatTime(STATE.mockInterviewSeconds)}) · Stop` : "🎤 Start Timed Mock Round"}
        </button>
      </div>

      <div class="tab-strip" style="margin-bottom:12px;">
        ${banks.map(b => `<button class="tab-btn ${b.id === bank.id ? "active" : ""}" onclick="STATE.interviewDomain='${b.id}';renderSection()">${esc(b.domain)}</button>`).join("")}
      </div>

      <div class="row-2" style="margin-bottom:14px;">
        <select onchange="STATE.interviewCategory=this.value;renderSection()">
          ${cats.map(c => `<option ${STATE.interviewCategory === c ? "selected" : ""} value="${esc(c)}">Category: ${esc(c)}</option>`).join("")}
        </select>
        <input type="search" placeholder="Filter by keyword or company (TCS, Infosys, Zoho)..." value="${esc(STATE.interviewSearch)}" oninput="STATE.interviewSearch=this.value;renderSection()" />
      </div>

      <div style="display:grid;gap:12px;">
        ${filtered.map(item => {
          const bm = isBookmarked("interview", item.id);
          return `
            <div class="part-block">
              <div class="card-header" style="margin-bottom:6px;">
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <span class="badge">${esc(item.category)}</span>
                  <span class="badge badge-green">${esc(item.topic)}</span>
                  ${item.companies.map(c => `<span class="badge badge-amber">${esc(c)}</span>`).join("")}
                </div>
                <button class="btn btn-ghost btn-sm" onclick="toggleBookmark('interview','${item.id}','${esc(item.question)}','${esc(bank.domain)}')">${bm ? "★ Saved" : "☆ Bookmark"}</button>
              </div>
              <h4 style="font-size:1rem;color:#fff;">${esc(item.question)}</h4>
              <button class="btn btn-outline btn-sm" style="margin-top:6px;" onclick="document.getElementById('ans-${item.id}').classList.toggle('hidden')">Reveal Model Answer & Explanation</button>
              <div id="ans-${item.id}" class="${STATE.mockInterviewActive ? "hidden" : ""}" style="margin-top:10px;">
                <p><strong>Model Answer:</strong> ${esc(item.answer)}</p>
                <p class="muted"><strong>Simple Intuition:</strong> ${esc(item.explanation)}</p>
                ${item.code ? `<pre>${esc(item.code)}</pre>` : ""}
                <p style="font-size:0.86rem;color:#a5b4fc;"><strong>Likely Follow-Up:</strong> ${esc(item.follow_up)}</p>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function toggleMockInterview() {
  if (STATE.mockInterviewActive) {
    clearInterval(STATE.mockInterviewTimer);
    STATE.mockInterviewActive = false;
  } else {
    STATE.mockInterviewActive = true;
    STATE.mockInterviewSeconds = 0;
    STATE.mockInterviewTimer = setInterval(() => {
      STATE.mockInterviewSeconds++;
      if (STATE.section === "interviews") renderSection();
    }, 1000);
  }
  renderSection();
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

// 8. PLACEMENT PREPARATION & TRACKER
function renderPlacement() {
  const quizzes = STATE.curriculum.aptitude_quizzes;
  const apps = STATE.dashboard.applications;
  const checks = STATE.dashboard.resume_checks;
  const resumeScore = STATE.curriculum.resume_checklist.reduce((sum, c) => sum + (checks.includes(c.id) ? c.weight : 0), 0);

  return `
    <div class="card">
      <div class="card-header">
        <div>
          <h3>Timed Aptitude & Company-Wise Placement Assessments</h3>
          <small class="muted">Quantitative Aptitude, Logical Reasoning, Verbal Ability, TCS NQT, Infosys/Wipro, Accenture/Cognizant & Full Mock</small>
        </div>
      </div>
      ${STATE.activeQuiz ? renderActiveQuizBox() : `
        <div class="grid-3">
          ${quizzes.map(q => `
            <div class="part-block" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
              <div>
                <span class="badge">${esc(q.category)} · ${Math.round(q.duration_sec / 60)} min</span>
                <h4 style="margin:8px 0 4px;color:#fff;">${esc(q.title)}</h4>
                <p class="muted" style="margin:0;">${esc(q.description)}</p>
              </div>
              <button class="btn btn-primary btn-sm" onclick="startTimedQuiz('${q.id}')">Start Timed Test (${q.questions.length} Qs)</button>
            </div>
          `).join("")}
        </div>
        ${STATE.quizResult ? `
          <div class="part-block" style="margin-top:14px;border-color:var(--accent);">
            <h4>Last Test Result: ${esc(STATE.quizResult.title)} — ${STATE.quizResult.score}/${STATE.quizResult.total} (${STATE.quizResult.pct}%)</h4>
            ${STATE.quizResult.details.map(d => `<div style="font-size:0.86rem;margin-top:4px;">${d}</div>`).join("")}
          </div>
        ` : ""}
      `}
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <div>
            <h3>📄 Resume Preparation & ATS Scorer</h3>
            <small class="muted">Checklist Score: <strong>${resumeScore}%</strong></small>
          </div>
        </div>
        <div style="display:grid;gap:6px;margin-bottom:12px;">
          ${STATE.curriculum.resume_checklist.map(c => `
            <label style="display:flex;align-items:flex-start;gap:8px;font-size:0.86rem;cursor:pointer;">
              <input type="checkbox" style="width:auto;margin-top:3px;" ${checks.includes(c.id) ? "checked" : ""} onchange="toggleResumeCheck('${c.id}')">
              <span>${esc(c.item)} <small class="muted">(${c.weight}%)</small></span>
            </label>
          `).join("")}
        </div>
        <textarea id="resume-text-input" rows="4" placeholder="Paste your resume summary/skills/projects text to check ATS keyword alignment for your selected career..."></textarea>
        <button class="btn btn-primary btn-sm" style="margin-top:8px;" onclick="analyzeResumeText()">Analyze Resume Keywords</button>
        <div id="resume-ats-out" style="margin-top:8px;"></div>
      </div>

      <div class="card">
        <div class="card-header"><h3>🏢 Placement Application Tracker</h3></div>
        <form onsubmit="addApplication(event)" style="display:grid;gap:8px;margin-bottom:12px;">
          <div class="row-2">
            <input id="app-company" placeholder="Company (e.g. Deloitte)" required />
            <input id="app-role" placeholder="Role (e.g. Analyst)" required />
          </div>
          <div class="row-2">
            <input id="app-elig" placeholder="Eligibility (e.g. 6.5+ CGPA)" />
            <button type="submit" class="btn btn-primary btn-sm">+ Add Company</button>
          </div>
        </form>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Company & Eligibility</th><th>Status</th><th></th></tr></thead>
            <tbody>
              ${apps.map(a => `
                <tr>
                  <td><strong>${esc(a.company)}</strong><br/><small class="muted">${esc(a.role)} · ${esc(a.eligibility)} · ${esc(a.ctc)}</small></td>
                  <td>
                    <select onchange="updateAppStatus(${a.id}, this.value)">
                      ${["Not Started", "Researching", "Preparing", "Applied", "Shortlisted", "Interviewing", "Offered"].map(st => `<option ${a.status === st ? "selected" : ""}>${st}</option>`).join("")}
                    </select>
                  </td>
                  <td><button class="btn btn-ghost btn-sm" onclick="deleteApplication(${a.id})">🗑</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function startTimedQuiz(quizId) {
  const q = STATE.curriculum.aptitude_quizzes.find(x => x.id === quizId);
  if (!q) return;
  clearInterval(STATE.quizTimer);
  STATE.activeQuiz = q;
  STATE.quizAnswers = {};
  STATE.quizResult = null;
  STATE.quizSecondsLeft = q.duration_sec;
  STATE.quizTimer = setInterval(() => {
    STATE.quizSecondsLeft--;
    const timerEl = document.getElementById("quiz-timer-val");
    if (timerEl) timerEl.textContent = formatTime(STATE.quizSecondsLeft);
    if (STATE.quizSecondsLeft <= 0) submitActiveQuiz();
  }, 1000);
  renderSection();
}

function renderActiveQuizBox() {
  const q = STATE.activeQuiz;
  return `
    <div class="part-block">
      <div class="card-header">
        <div>
          <h3>${esc(q.title)}</h3>
          <small class="muted">Answer all ${q.questions.length} questions before time runs out.</small>
        </div>
        <span class="badge badge-amber" id="quiz-timer-val">${formatTime(STATE.quizSecondsLeft)}</span>
      </div>
      ${q.questions.map((item, idx) => `
        <div class="mcq-box">
          <strong>Q${idx + 1}. ${esc(item.q)}</strong>
          ${item.options.map((opt, oi) => `
            <label class="mcq-opt">
              <input type="radio" name="aq-${idx}" ${STATE.quizAnswers[idx] === oi ? "checked" : ""} onchange="STATE.quizAnswers[${idx}]=${oi}" />
              <span>${esc(opt)}</span>
            </label>
          `).join("")}
        </div>
      `).join("")}
      <div style="display:flex;gap:10px;margin-top:14px;">
        <button class="btn btn-accent" onclick="submitActiveQuiz()">Submit Test & Evaluate</button>
        <button class="btn btn-ghost" onclick="clearInterval(STATE.quizTimer);STATE.activeQuiz=null;renderSection()">Cancel</button>
      </div>
    </div>
  `;
}

async function submitActiveQuiz() {
  clearInterval(STATE.quizTimer);
  const q = STATE.activeQuiz;
  if (!q) return;
  let score = 0;
  const weakTags = [];
  const details = q.questions.map((item, idx) => {
    const chosen = STATE.quizAnswers[idx];
    const ok = chosen === item.ans;
    if (ok) score++;
    else weakTags.push(q.title);
    return `<span style="color:${ok ? '#6ee7b7' : '#fca5a5'}">Q${idx + 1}: ${ok ? '✓ Correct' : '✗ Wrong (Ans: ' + esc(item.options[item.ans]) + ')'}</span> — ${esc(item.exp)}`;
  });
  const res = await api("/api/quiz/submit", {
    method: "POST",
    body: JSON.stringify({
      quizId: q.id,
      title: q.title,
      category: q.category,
      score,
      total: q.questions.length,
      weakTags: score < q.questions.length ? [q.title] : []
    })
  });
  STATE.dashboard = res.dashboard;
  STATE.quizResult = { title: q.title, score, total: q.questions.length, pct: res.pct, details };
  STATE.activeQuiz = null;
  renderSection();
}

async function toggleResumeCheck(checkId) {
  const res = await api("/api/resume/toggle", { method: "POST", body: JSON.stringify({ checkId }) });
  STATE.dashboard = res.dashboard;
  renderSection();
}

async function analyzeResumeText() {
  const text = document.getElementById("resume-text-input").value;
  const res = await api("/api/resume/analyze", { method: "POST", body: JSON.stringify({ text }) });
  document.getElementById("resume-ats-out").innerHTML = `
    <div class="part-block">
      <strong>ATS Keyword Alignment: ${res.score}%</strong> (${res.wordCount} words)
      <p class="muted" style="margin:4px 0;">Matched: ${res.matched.join(", ") || "None yet"}</p>
      <p class="muted" style="margin:4px 0;">Consider adding: ${res.missing.join(", ") || "Great coverage!"}</p>
      <p style="margin:4px 0 0;color:#a5b4fc;">${esc(res.advice)}</p>
    </div>
  `;
}

async function addApplication(e) {
  e.preventDefault();
  const res = await api("/api/applications", {
    method: "POST",
    body: JSON.stringify({
      company: document.getElementById("app-company").value,
      role: document.getElementById("app-role").value,
      eligibility: document.getElementById("app-elig").value
    })
  });
  STATE.dashboard = res.dashboard;
  renderSection();
}
async function updateAppStatus(id, status) {
  const res = await api(`/api/applications/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
  STATE.dashboard = res.dashboard;
}
async function deleteApplication(id) {
  const res = await api(`/api/applications/${id}`, { method: "DELETE" });
  STATE.dashboard = res.dashboard;
  renderSection();
}

// 9. PROGRESS TRACKER, DAILY CHALLENGE, STUDY PLANNER & BOOKMARKS
function renderProgress() {
  const dc = STATE.curriculum.daily_challenges[0];
  const dcDone = isDone("daily", dc.id);
  const d = STATE.dashboard;
  return `
    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <div>
            <span class="badge badge-amber">⚡ Today's Daily Coding Challenge</span>
            <h3 style="margin-top:6px;">${esc(dc.title)} (${esc(dc.difficulty)})</h3>
          </div>
          <label style="font-size:0.84rem;display:flex;align-items:center;gap:5px;cursor:pointer;">
            <input type="checkbox" style="width:auto" ${dcDone ? "checked" : ""} onchange="toggleProgress('daily','${dc.id}',this.checked)"> Solved Today
          </label>
        </div>
        <p>${esc(dc.prompt)}</p>
        <textarea rows="4">${esc(dc.starter)}</textarea>
        <div style="display:flex;gap:8px;margin-top:8px;">
          <button class="btn btn-outline btn-sm" onclick="document.getElementById('dc-hint').classList.toggle('hidden')">Hint</button>
          <button class="btn btn-primary btn-sm" onclick="document.getElementById('dc-sol').classList.toggle('hidden')">Solution</button>
        </div>
        <p id="dc-hint" class="muted hidden" style="margin-top:6px;">${esc(dc.hint)}</p>
        <pre id="dc-sol" class="hidden">${esc(dc.solution)}</pre>
      </div>

      <div class="card">
        <div class="card-header"><h3>📅 Study Planner</h3></div>
        <form onsubmit="addStudyTask(event)" style="display:grid;gap:8px;margin-bottom:12px;">
          <input id="plan-title" placeholder="Task (e.g. Solve 3 SQL Join queries)" required />
          <div class="row-2">
            <select id="plan-day"><option>Today</option><option>Tomorrow</option><option>This Week</option></select>
            <button type="submit" class="btn btn-primary btn-sm">+ Schedule Task</button>
          </div>
        </form>
        <div style="display:grid;gap:6px;">
          ${d.study_tasks.map(t => `
            <div class="part-block" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 12px;">
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;text-decoration:${t.done ? 'line-through' : 'none'};opacity:${t.done ? 0.6 : 1};">
                <input type="checkbox" style="width:auto" ${t.done ? "checked" : ""} onchange="toggleStudyTask(${t.id}, this.checked)">
                <span><strong>[${esc(t.day_label)}]</strong> ${esc(t.task_title)}</span>
              </label>
              <button class="btn btn-ghost btn-sm" onclick="deleteStudyTask(${t.id})">✕</button>
            </div>
          `).join("")}
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3>🔖 Bookmarked Questions & Topics (${d.bookmarks.length})</h3>
        ${d.bookmarks.length ? d.bookmarks.map(b => `
          <div class="part-block" style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
            <div><strong>${esc(b.title)}</strong><br/><small class="muted">${esc(b.item_type)} · ${esc(b.subtitle)}</small></div>
            <button class="btn btn-ghost btn-sm" onclick="toggleBookmark('${b.item_type}','${b.item_id}','${esc(b.title)}')">Remove</button>
          </div>
        `).join("") : `<p class="muted">Bookmark tricky coding topics or interview questions to revise them here.</p>`}
      </div>

      <div class="card">
        <h3>📈 Full Quiz Score History</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Quiz</th><th>Category</th><th>Score</th></tr></thead>
            <tbody>
              ${d.quizzes.map(q => `<tr><td>${esc(q.quiz_title)}</td><td>${esc(q.category)}</td><td><strong>${q.score}/${q.total} (${q.pct}%)</strong></td></tr>`).join("") || `<tr><td colspan="3" class="muted">No attempts yet.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

async function addStudyTask(e) {
  e.preventDefault();
  const res = await api("/api/planner", {
    method: "POST",
    body: JSON.stringify({
      task_title: document.getElementById("plan-title").value,
      day_label: document.getElementById("plan-day").value
    })
  });
  STATE.dashboard = res.dashboard;
  renderSection();
}
async function toggleStudyTask(id, done) {
  const res = await api(`/api/planner/${id}`, { method: "PATCH", body: JSON.stringify({ done }) });
  STATE.dashboard = res.dashboard;
  renderSection();
}
async function deleteStudyTask(id) {
  const res = await api(`/api/planner/${id}`, { method: "DELETE" });
  STATE.dashboard = res.dashboard;
  renderSection();
}

// 10. AI LEARNING ASSISTANT
function renderTutor() {
  const prompts = [
    "Show my AI/ML Engineer roadmap",
    "Explain Bayes' theorem with example",
    "Difference between JDK, JRE, and JVM",
    "What is overfitting and how do we prevent it?",
    "Explain pointers in C"
  ];
  return `
    <div class="card">
      <div class="card-header">
        <div>
          <h3>🤖 CareerLaunch AI Learning Assistant</h3>
          <small class="muted">Ask concepts, math formulas, interview Q&As, or personalized roadmap guidance</small>
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        ${prompts.map(p => `<button class="btn btn-outline btn-sm" onclick="askTutor('${esc(p)}')">${esc(p)}</button>`).join("")}
      </div>
      <div class="chat-box" id="tutor-chat">
        ${STATE.chatHistory.map(m => `<div class="chat-msg ${m.role === "user" ? "chat-user" : "chat-bot"}">${esc(m.text)}</div>`).join("")}
      </div>
      <form onsubmit="submitTutorForm(event)" style="display:flex;gap:10px;margin-top:12px;">
        <input id="tutor-input" placeholder="Ask anything (e.g. 'Explain Eigenvalues' or 'How to start Java roadmap')..." required />
        <button type="submit" class="btn btn-primary">Ask Tutor</button>
      </form>
    </div>
  `;
}

async function askTutor(text) {
  STATE.chatHistory.push({ role: "user", text });
  renderSection();
  const res = await api("/api/ai-tutor", { method: "POST", body: JSON.stringify({ question: text }) });
  STATE.chatHistory.push({ role: "bot", text: res.reply });
  renderSection();
  const box = document.getElementById("tutor-chat");
  if (box) box.scrollTop = box.scrollHeight;
}
function submitTutorForm(e) {
  e.preventDefault();
  const input = document.getElementById("tutor-input");
  const val = input.value.trim();
  if (val) askTutor(val);
}
