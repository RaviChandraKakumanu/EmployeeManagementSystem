import React, { useEffect, useState } from 'react'
import { deleteEmployee, listAllEmployees } from '../Services/EmployeeServices';
import { useNavigate } from 'react-router-dom';

const ListAllEmployees = () => {

  const [employees,setAllEmployees]= useState([]);
  const navigator = useNavigate();
  useEffect(() => {
  getAllEmployees()},
[]);
  function getAllEmployees(){
    listAllEmployees()
    .then((response) => {
      setAllEmployees(response.data);
    })
    .catch((error) => {
      console.error(error);
    });
  }

  function addNewEmployee(){
    navigator('/add-employee')
  }

  function updateEmployee(id){
    navigator(`/update-employee/${id}`)
  }
  function removeEmployee(id){
    console.log(id)
    deleteEmployee(id).then((response) => {
      getAllEmployees();
    }).catch(error => {
      console.error(error)
    })
  }
  
  return (
    <div className='container'>
      <br />
      <h2 className='text-center'>List of All Employees </h2>
      <br />
      <button className='btn btn-dark mb-2' onClick={addNewEmployee} >
        Add New
      </button>
      <table className='table table-bordered table-hover  '>
        <thead>
          <tr className='table-dark'>
             <th>Employee id</th>
          <th> FirstName</th>
          <th> LastName</th>
          <th> Email</th>
          <th>Actions</th>
          </tr>
         
        </thead>
        <tbody>
          {
            employees.map(employee => 
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.firstName}</td>
              <td>{employee.lastName}</td>
              <td>{employee.email}</td>
              <td>
                <button className='btn btn-info' onClick={() => updateEmployee(employee.id)}>Update</button>
                <button className='btn btn-danger ms-2' onClick={() => removeEmployee(employee.id)}>Delete</button>
              </td>
              
            </tr>)
          }
        </tbody>
      </table>
      
    </div>
  )
}

export default ListAllEmployees;
