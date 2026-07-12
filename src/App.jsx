import { useState, useEffect } from "react";

import "./App.css";
import EmployeeForm from "./EmployeeForm";
import EmployeeList from "./EmployeeList";

function App() {
  const [employees, setEmployees] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    console.log("Edit Index:", editIndex);
  }, [editIndex]);

  return (
    <>
      <h1 lassName="text-4xl font-bold text-center mb-10 text-blue-700">Employee Management System</h1>
      <EmployeeForm
        employees={employees}
        setEmployees={setEmployees}
        editIndex={editIndex}
        setEditIndex={setEditIndex}
      />

      <EmployeeList
        employees={employees}
        setEmployees={setEmployees}
        setEditIndex={setEditIndex}
      />
    </>
  );
}

export default App;
