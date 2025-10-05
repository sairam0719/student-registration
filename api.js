const API_URL = import.meta.env.VITE_API_URL;

export const getStudents = async () => {
  const res = await fetch(`${API_URL}/students`);
  return await res.json();
};

export const createStudent = async (student) => {
  const res = await fetch(`${API_URL}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  return await res.json();
};

export const updateStudent = async (id, student) => {
  const res = await fetch(`${API_URL}/students/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  return await res.json();
};

export const deleteStudent = async (id) => {
  const res = await fetch(`${API_URL}/students/${id}`, {
    method: "DELETE",
  });
  return await res.json();
};
