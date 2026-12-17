"""Database models for CareerLaunch using SQLAlchemy (SQLite by default, MySQL-compatible)."""

from datetime import datetime, timezone
import os
from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    String,
    Text,
    UniqueConstraint,
    create_engine,
)
from sqlalchemy.orm import declarative_base, relationship, sessionmaker

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DEFAULT_DB_URL = f"sqlite:///{os.path.join(BASE_DIR, 'careerlaunch.db')}"
DATABASE_URL = os.environ.get("DATABASE_URL", DEFAULT_DB_URL)

connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
engine = create_engine(DATABASE_URL, connect_args=connect_args, future=True)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False, future=True)
Base = declarative_base()


def utcnow():
    return datetime.now(timezone.utc)


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(120), nullable=False)
    email = Column(String(160), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)
    target_career = Column(String(80), default="ai-ml-engineer", nullable=False)
    college = Column(String(160), default="", nullable=False)
    branch = Column(String(80), default="CSE", nullable=False)
    graduation_year = Column(Integer, default=2027, nullable=False)
    streak_days = Column(Integer, default=1, nullable=False)
    last_challenge_date = Column(String(20), default="", nullable=False)
    created_at = Column(DateTime, default=utcnow, nullable=False)

    progress_items = relationship("TopicProgress", back_populates="user", cascade="all, delete-orphan")
    quiz_attempts = relationship("QuizAttempt", back_populates="user", cascade="all, delete-orphan")
    bookmarks = relationship("Bookmark", back_populates="user", cascade="all, delete-orphan")
    applications = relationship("PlacementApplication", back_populates="user", cascade="all, delete-orphan")
    study_tasks = relationship("StudyTask", back_populates="user", cascade="all, delete-orphan")
    dsa_items = relationship("DsaProgress", back_populates="user", cascade="all, delete-orphan")
    resume_profile = relationship("ResumeProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    mock_interviews = relationship("MockInterviewLog", back_populates="user", cascade="all, delete-orphan")


class TopicProgress(Base):
    __tablename__ = "topic_progress"
    __table_args__ = (UniqueConstraint("user_id", "module", "item_id", name="uq_user_module_item"),)

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    module = Column(String(40), nullable=False)
    item_id = Column(String(120), nullable=False)
    status = Column(String(30), default="completed", nullable=False)
    score = Column(Float, default=100.0, nullable=False)
    notes = Column(Text, default="", nullable=False)
    updated_at = Column(DateTime, default=utcnow, onupdate=utcnow, nullable=False)

    user = relationship("User", back_populates="progress_items")


class QuizAttempt(Base):
    __tablename__ = "quiz_attempts"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    category = Column(String(60), nullable=False)
    topic = Column(String(120), nullable=False)
    score = Column(Integer, nullable=False)
    total = Column(Integer, nullable=False)
    percentage = Column(Float, nullable=False)
    time_taken_sec = Column(Integer, default=0, nullable=False)
    weak_areas_json = Column(Text, default="[]", nullable=False)
    created_at = Column(DateTime, default=utcnow, nullable=False)

    user = relationship("User", back_populates="quiz_attempts")


class Bookmark(Base):
    __tablename__ = "bookmarks"
    __table_args__ = (UniqueConstraint("user_id", "item_type", "item_id", name="uq_user_bookmark"),)

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    item_type = Column(String(40), nullable=False)
    item_id = Column(String(120), nullable=False)
    title = Column(String(220), nullable=False)
    meta_json = Column(Text, default="{}", nullable=False)
    created_at = Column(DateTime, default=utcnow, nullable=False)

    user = relationship("User", back_populates="bookmarks")


class PlacementApplication(Base):
    __tablename__ = "placement_applications"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    company_name = Column(String(120), nullable=False)
    role = Column(String(120), nullable=False)
    ctc_lpa = Column(String(40), default="TBD", nullable=False)
    eligibility_status = Column(String(60), default="Eligible", nullable=False)
    application_status = Column(String(40), default="Wishlist", nullable=False)
    deadline = Column(String(30), default="", nullable=False)
    notes = Column(Text, default="", nullable=False)
    updated_at = Column(DateTime, default=utcnow, onupdate=utcnow, nullable=False)

    user = relationship("User", back_populates="applications")


class StudyTask(Base):
    __tablename__ = "study_tasks"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    title = Column(String(200), nullable=False)
    category = Column(String(60), default="Coding", nullable=False)
    scheduled_date = Column(String(20), nullable=False)
    duration_mins = Column(Integer, default=45, nullable=False)
    is_completed = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime, default=utcnow, nullable=False)

    user = relationship("User", back_populates="study_tasks")


class DsaProgress(Base):
    __tablename__ = "dsa_progress"
    __table_args__ = (UniqueConstraint("user_id", "problem_id", name="uq_user_dsa_problem"),)

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    problem_id = Column(String(80), nullable=False)
    status = Column(String(30), default="Todo", nullable=False)
    personal_notes = Column(Text, default="", nullable=False)
    updated_at = Column(DateTime, default=utcnow, onupdate=utcnow, nullable=False)

    user = relationship("User", back_populates="dsa_items")


class ResumeProfile(Base):
    __tablename__ = "resume_profiles"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
    checklist_json = Column(Text, default="{}", nullable=False)
    ats_score = Column(Integer, default=0, nullable=False)
    updated_at = Column(DateTime, default=utcnow, onupdate=utcnow, nullable=False)

    user = relationship("User", back_populates="resume_profile")


class MockInterviewLog(Base):
    __tablename__ = "mock_interview_logs"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    domain = Column(String(60), nullable=False)
    question_id = Column(String(120), nullable=False)
    self_rating = Column(Integer, default=3, nullable=False)
    notes = Column(Text, default="", nullable=False)
    created_at = Column(DateTime, default=utcnow, nullable=False)

    user = relationship("User", back_populates="mock_interviews")


def init_db():
    Base.metadata.create_all(bind=engine)
