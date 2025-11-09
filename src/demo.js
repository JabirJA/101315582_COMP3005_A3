import {
  getAllStudents,
  addStudent,
  updateStudentEmail,
  deleteStudent
} from './students.js';

(async () => {
  try {
    console.log('== Initial students ==');
    console.table(await getAllStudents());

    console.log('\n== INSERT ==');
    const inserted = await addStudent('Aisha', 'Khan', 'aisha.khan@example.com', '2024-01-10');
    console.log('Inserted:', inserted);

    console.log('\n== After insert ==');
    console.table(await getAllStudents());

    console.log('\n== UPDATE (change Aisha email) ==');
    const updated = await updateStudentEmail(inserted.student_id, 'aisha.k@example.com');
    console.log('Updated:', updated);

    console.log('\n== After update ==');
    console.table(await getAllStudents());

    console.log('\n== DELETE (remove Aisha) ==');
    const deleted = await deleteStudent(inserted.student_id);
    console.log('Deleted:', deleted);

    console.log('\n== Final students ==');
    console.table(await getAllStudents());
  } catch (err) {
    console.error('Error during demo:', err);
    process.exit(1);
  }
})();
