# CareerLaunch – Smart Placement Preparation App

A full-stack Python (Flask + SQLAlchemy + SQLite, MySQL-ready) placement preparation platform covering Coding Practice (C, C++, Java, Python, SQL, ML, DSA), Mathematics Centre (Statistics, Linear Algebra, Probability, Calculus), 9 Career Roadmaps, 70 Guided Projects (7 per domain across 10 domains), Implementation Centre, Field-wise Interview Preparation, Timed Aptitude & Company Mock Tests, Placement Tracker, Resume ATS Readiness Scorer, Study Planner, Daily Challenge, Bookmarks, and AI Study Assistant.

## Quick Start

```bash
cd C:\Users\lenovo\.gemini\antigravity\scratch\careerlaunch
python app.py
```

Open **http://127.0.0.1:8000** in your browser.

### Demo Student Account
- **Email:** `demo@careerlaunch.edu`
- **Password:** `Career@2026`
(Or click **"Quick Demo Login"** on the welcome/login page, or register a new student account.)

## Architecture
- `app.py` – Flask server, REST API endpoints, auth & session handling, quiz grading, ATS analyzer, and AI tutor engine.
- `models.py` – SQLAlchemy ORM models (`users`, `user_progress`, `quiz_attempts`, `bookmarks`, `applications`, `study_tasks`, `dsa_progress`, `resume_checklists`).
- `schema.sql` – MySQL 8+ equivalent schema for migrating from local SQLite (`careerlaunch.db`) to MySQL.
- `data/` – Modular curriculum & question datasets:
  - `data/coding_maths.py` – C, C++, Java, Python, SQL, ML topics, DSA sheet problems, and Mathematics Centre (Statistics, Linear Algebra, Probability, Calculus).
  - `data/roadmaps_impl.py` – 9 Career Roadmaps + 10-domain Implementation Centre (distinguishing Language, Framework, Tool, and Application Area).
  - `data/projects_catalog.py` – 70 structured projects (7 per domain x 10 domains) with full 13-part learning pages.
  - `data/interviews_placement.py` – Field-wise Interview Banks (5 categories per domain), Mock Interview simulator prompts, Aptitude/Reasoning/Verbal/Company-wise Timed Quizzes, Company Placement info, and Daily Challenges.
- `templates/` & `static/` – Responsive modern single-page dashboard + welcome/auth UI.
- `tests/` – Pytest test suite verifying auth, progress tracking, quizzes, roadmaps, projects, and all API routes.
