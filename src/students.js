import { withClient } from './db.js';

/**
 * Retrieves and returns all students.
 */
export async function getAllStudents() {
  return withClient(async (client) => {
    const res = await client.query(
      `SELECT student_id, first_name, last_name, email, enrollment_date
       FROM students
       ORDER BY student_id ASC;`
    );
    return res.rows;
  });
}

/**
 * Inserts a new student and returns the inserted row.
 */
export async function addStudent(first_name, last_name, email, enrollment_date) {
  return withClient(async (client) => {
    const res = await client.query(
      `INSERT INTO students (first_name, last_name, email, enrollment_date)
       VALUES ($1, $2, $3, $4)
       RETURNING student_id, first_name, last_name, email, enrollment_date;`,
      [first_name, last_name, email, enrollment_date]
    );
    return res.rows[0];
  });
}

/**
 * Updates a student's email by id and returns the updated row.
 */
export async function updateStudentEmail(student_id, new_email) {
  return withClient(async (client) => {
    const res = await client.query(
      `UPDATE students
         SET email = $2
       WHERE student_id = $1
       RETURNING student_id, first_name, last_name, email, enrollment_date;`,
      [student_id, new_email]
    );
    return res.rows[0] ?? null;
  });
}

/**
 * Deletes a student by id. Returns true if a row was deleted, false otherwise.
 */
export async function deleteStudent(student_id) {
  return withClient(async (client) => {
    const res = await client.query(
      `DELETE FROM students WHERE student_id = $1;`,
      [student_id]
    );
    return res.rowCount > 0;
  });
}
