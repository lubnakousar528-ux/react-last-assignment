import { useState,useEffect } from "react";

function EmployeeForm({  employees,
  setEmployees,
  editIndex,
  setEditIndex,}) {

  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [department, setDepartment] = useState("");
 
  useEffect(() => {
    if (editIndex !== null) {
      setName(employees[editIndex].name);
      setPosition(employees[editIndex].position);
      setDepartment(employees[editIndex].department);
    }
  }, [editIndex]);

    // 👇 Yahan function likhna hai
    const handleAdd = () => {

  // 👇 Validation sabse pehle
  if (
    name.trim() === "" ||
    position.trim() === "" ||
    department.trim() === ""
  ) {
    alert("Please fill all fields");
    return;
  }

  const newEmployee = {
    name,
    position,
    department,
  };

  if (editIndex !== null) {

    const updatedEmployees = [...employees];

    updatedEmployees[editIndex] = newEmployee;

    setEmployees(updatedEmployees);

    setEditIndex(null);

  } else {

    setEmployees([...employees, newEmployee]);

  }

  setName("");
  setPosition("");
  setDepartment("");
};
//   const handleAdd = () => {

//   const newEmployee = {
//     name,
//     position,
//     department,
//   };

//   if (editIndex !== null) {

//     const updatedEmployees = [...employees];

//     updatedEmployees[editIndex] = newEmployee;

//     setEmployees(updatedEmployees);

//     setEditIndex(null);

//   } else {

//     setEmployees([...employees, newEmployee]);

//   }

//   setName("");
//   setPosition("");
//   setDepartment("");
// };
 

  return(
  <>
<h2>Add Employee</h2>

<input
type="text"
placeholder="Employee Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<br /><br />
<input
type="text"
placeholder="Position"
value={position}
onChange={(e)=>setPosition(e.target.value)}
/>

<br /><br />
<input
type="text"
placeholder="Department"
value={department}
onChange={(e)=>setDepartment(e.target.value)}
/>

<br /><br />
 <button onClick={handleAdd}>
  {editIndex !== null ? "Update Employee" : "Add Employee"}
</button>
  </>

  )
}

export default EmployeeForm;
