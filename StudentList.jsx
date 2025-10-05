import React from "react";

const StudentList = ({ students, onEdit, onDelete }) => {
  return (
    <div className="student-list">
      <h2>Students</h2>
      {students.length === 0 ? (
        <p>No students yet</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Roll</th>
              <th>Course</th>
              <th>Year</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.rollNumber}</td>
                <td>{student.course}</td>
                <td>{student.year}</td>
                <td>{student.phone}</td>
                <td>
                  <button onClick={() => onEdit(student)}>Edit</button>
                  <button onClick={() => onDelete(student._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StudentList;
