import React, { useState, useEffect } from "react";

const RegistrationForm = ({ onCreate, onUpdate, editingStudent, setEditingStudent }) => {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    rollNumber: "",
    course: "",
    year: "",
    phone: "",
    address: ""
  });

  useEffect(() => {
    if (editingStudent) {
      setStudent(editingStudent);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingStudent) {
      onUpdate(student);
    } else {
      onCreate(student);
    }
    setStudent({
      name: "",
      email: "",
      rollNumber: "",
      course: "",
      year: "",
      phone: "",
      address: ""
    });
  };

  return (
    <form onSubmit={handleSubmit} className="registration-form">
      <input name="name" value={student.name} onChange={handleChange} placeholder="Full Name" required />
      <input name="email" value={student.email} onChange={handleChange} placeholder="Email" required />
      <input name="rollNumber" value={student.rollNumber} onChange={handleChange} placeholder="Roll Number" required />
      <input name="course" value={student.course} onChange={handleChange} placeholder="Course" required />
      <input name="year" value={student.year} onChange={handleChange} placeholder="Year" required />
      <input name="phone" value={student.phone} onChange={handleChange} placeholder="Phone" required />
      <input name="address" value={student.address} onChange={handleChange} placeholder="Address" required />
      <button type="submit">{editingStudent ? "Update" : "Register"}</button>
    </form>
  );
};

export default RegistrationForm;
