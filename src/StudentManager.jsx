import { useState } from 'react';
import './StudentManager.css';

const initialStudents = [
  { id: 1, name: 'Alice',   course: 'Computer Science' },
  { id: 2, name: 'Bob',     course: 'Information Technology' },
  { id: 3, name: 'Charlie', course: 'Electronics' },
  { id: 4, name: 'Diana',   course: 'Mechanical Engineering' },
  { id: 5, name: 'Eve',     course: 'Civil Engineering' },
];

function StudentManager() {
  const [students, setStudents] = useState(initialStudents);
  const [newStudent, setNewStudent] = useState({ id: '', name: '', course: '' });

  // Task 4: Update newStudent object on input change
  const handleChange = (e) => {
    setNewStudent({ ...newStudent, [e.target.name]: e.target.value });
  };

  // Task 5: Add student and clear inputs
  const handleAdd = () => {
    if (!newStudent.id || !newStudent.name || !newStudent.course) return;
    setStudents([...students, { ...newStudent, id: Number(newStudent.id) }]);
    setNewStudent({ id: '', name: '', course: '' });
  };

  // Task 7: Delete student by id
  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="container">
      <h2>Student Manager</h2>

      {/* Task 4: Input fields */}
      <div className="form">
        <input
          type="number"
          name="id"
          placeholder="Student ID"
          value={newStudent.id}
          onChange={handleChange}
        />
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={newStudent.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="course"
          placeholder="Course"
          value={newStudent.course}
          onChange={handleChange}
        />
        {/* Task 5: Add button */}
        <button className="btn-add" onClick={handleAdd}>Add Student</button>
      </div>

      {/* Task 6 & 8: Display list or empty message */}
      {students.length === 0 ? (
        <p className="empty-msg">No students available</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>
                {/* Task 7: Delete button */}
                <td>
                  <button className="btn-delete" onClick={() => handleDelete(s.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentManager;
