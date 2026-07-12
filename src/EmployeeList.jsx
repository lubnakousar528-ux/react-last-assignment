import React from "react";

function EmployeeList({ employees, setEmployees, setEditIndex }) {
       const handleDelete = (index) => {

  const updatedEmployees = employees.filter((employee, i) => i !== index);

  setEmployees(updatedEmployees);
};
  return (
    <>
      <h2>Employee List</h2>
 

      {employees.map((employee, index) => (
        <div key={index}>
          <h3>{employee.name}</h3>
          <p>Position: {employee.position}</p>
          <p>Department: {employee.department}</p>
          <button
            onClick={() => {
              setEditIndex(index);
              console.log("Edit:", index);
            }}
          >
            Edit
          </button>
          <br />
        <button onClick={() => handleDelete(index)}>
  Delete
</button>
          <hr />
        </div>
      ))}
    </>
  );
}

export default EmployeeList;
