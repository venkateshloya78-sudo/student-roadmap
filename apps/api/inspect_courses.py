import sqlite3
import os

db_path = os.path.abspath('dev.db')
print("DB Path:", db_path)
conn = sqlite3.connect(db_path)
c = conn.cursor()

c.execute("SELECT id, slug, title, category, difficulty, duration_weeks FROM courses ORDER BY rowid")
courses = c.fetchall()
print(f"Total courses in dev.db: {len(courses)}")
for idx, (cid, slug, title, cat, diff, dur) in enumerate(courses, 1):
    c.execute("SELECT count(*) FROM course_modules WHERE course_id = ?", (cid,))
    m_count = c.fetchone()[0]
    c.execute("SELECT count(*) FROM lessons JOIN course_modules ON lessons.module_id = course_modules.id WHERE course_modules.course_id = ?", (cid,))
    l_count = c.fetchone()[0]
    c.execute("SELECT count(*) FROM quiz_questions JOIN course_modules ON quiz_questions.module_id = course_modules.id WHERE course_modules.course_id = ?", (cid,))
    q_count = c.fetchone()[0]
    print(f"{idx}. [{slug}] \"{title}\" | Cat: {cat} | Diff: {diff} | Weeks: {dur} | Modules: {m_count} | Lessons: {l_count} | Quizzes: {q_count}")

conn.close()
