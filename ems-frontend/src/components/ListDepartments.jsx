import React, { useEffect, useState } from 'react'
import { deleteDepartment, listDepartments } from '../Services/DepartmentService'
import { Link, useNavigate } from 'react-router-dom';

const ListDepartments = () => {


  const [departments, setDepartments]= useState([])
  const navigator = useNavigate()

  useEffect(() => {
  listAllDepartments();
}, []);

function listAllDepartments(){
  listDepartments()
    .then((response) => {
      setDepartments(response.data); // if you're using axios, response.data contains actual list
    })
    .catch((error) => {
      console.error(error);
    });
}



  function updateDepartment(id){
    navigator(`/update-department/${id}`)
  }
  function removeDepartment(departmentId){
    deleteDepartment(departmentId).then((response) => {
      
      listAllDepartments();
    }).catch(error => {
      console.error(error)
    })
  }
  return (
    <div className='container'>
      <br />
      <h2 className='text-center'>List of All Departments </h2>
      <br />

      <Link to='/add-department' className='btn btn-dark mb-2'>Add Department</Link>
      <table className='table table-bordered table-hover  '>
        <thead>
          <tr className='table-dark'>
             <th>Department id</th>
          <th>DepartmentName</th>
          <th>DepartmentDescription</th>
          <th>Actions</th>
          </tr>
         
        </thead>
        <tbody>
          {
            departments.map(department => 
            <tr key={department.id}>
              <td>{department.id}</td>
              <td>{department.departmentName}</td>
              <td>{department.departmentDescription}</td>
              <td>
                <button className='btn btn-info' onClick={() => updateDepartment(department.id)}>Update</button>
                <button className='btn btn-danger ms-2' onClick={() => removeDepartment(department.id)}>Delete</button>
              </td>
            </tr>)
          }
        </tbody>
      </table>
      
    </div>
  )
}

export default ListDepartments
