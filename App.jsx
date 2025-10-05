import React, { useEffect, useState } from "react";
import RegistrationForm from "./components/RegistrationForm";
import StudentList from "./components/StudentList";
import { getStudents, createStudent, updateStudent, deleteStudent } from "./api";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  // Load students from backend
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  const handleCreate = async (student) => {
    await createStudent(student);
    fetchStudents();
  };

  const handleUpdate = async (student) => {
    await updateStudent(student._id, student);
    setEditingStudent(null);
    fetchStudents();
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    fetchStudents();
  };

  return (
    <div className="App">
      <h1>Student Registration</h1>
      <RegistrationForm
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        editingStudent={editingStudent}
        setEditingStudent={setEditingStudent}
      />
      <StudentList
        students={students}
        onEdit={setEditingStudent}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
