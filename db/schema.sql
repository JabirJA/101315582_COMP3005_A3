-- Create database objects (run inside your target database)
CREATE TABLE IF NOT EXISTS students (
  student_id       INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  first_name       TEXT    NOT NULL,
  last_name        TEXT    NOT NULL,
  email            TEXT    NOT NULL UNIQUE,
  enrollment_date  DATE
);

-- Helpful index (optional – UNIQUE on email already exists implicitly)
-- CREATE UNIQUE INDEX IF NOT EXISTS idx_students_email ON students(email);
