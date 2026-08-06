import React, { useEffect, useState } from 'react'
import { createEmployee, getEmployee, listAllEmployees, updateEmployee } from '../Services/EmployeeServices';
import { useNavigate, useParams } from 'react-router-dom';
import { listDepartments } from '../Services/DepartmentService';

const EmployeeComponent = () => {

  const [firstName,setFirstName] = useState('');
  const [lastName,setLastName] = useState('');
  const [email,setEmail] = useState('');
  const [departmentId,setDepartmentId] = useState('');
  const [departments,setDepartments]= useState([]);

  useEffect(()=>{
      listDepartments().then((response) => {
        setDepartments(response.data);
      }).catch(error =>{
        console.error(error)
      })
  },[])
  
  const {id}= useParams();

  const [errors,setErrors] = useState({
    firstName : "",
    lastName : '',
    email:'',
    department:''
  })


  const navigator = useNavigate();

  function validateForm(){
    let valid = true;
    const errorCopy = {...errors}
    if(firstName.trim()){
      errorCopy.firstName = '';
    }else{
      errorCopy.firstName = 'first name is req';
      valid = false;
    }
    if(lastName.trim()){
      errorCopy.lastName = '';
    }else{
      errorCopy.lastName = 'last name is req';
      valid = false;
    }
    if(email.trim()){
      errorCopy.email = '';
    }else{
      errorCopy.email = 'email is req';
      valid = false;
    }
    if(departmentId){
      errorCopy.department = ''
    }else{
      errorCopy.department ='department is req';
      valid = false;
    }
    setErrors(errorCopy);
    return valid;
  }
  
  useEffect(()=>{
    if(id){
      getEmployee(id).then((response) => {
        setFirstName(response.data.firstName);
    setLastName(response.data.lastName);
    setEmail(response.data.email);
    setDepartmentId(response.data.departmentId);
      }).catch(error => {
        console.log(error)
      })
    }
  },[id]);

  function saveOrUpdateEmployee(e){
    e.preventDefault();
    const employee = {firstName,lastName,email,departmentId}
     console.log(employee)

    if(validateForm()){
      if(id){
        updateEmployee(id,employee).then((response)=>{
          console.log(employee)
          navigator('/employees')
        }).catch(error => {
          console.error(error);
        })
      }else{
        createEmployee(employee).then((response) =>{
        console.log(employee);
      }).catch(error => {
        console.log(error)
      })
      navigator('/employees');

      }
      
   

    
    }
    

    
  }

  function pageTitle(){
    if(id){
      return  <h2 className='text-center'>Update Employee {id}</h2>
    }
    else{
      return  <h2 className='text-center'>Add Employee</h2>
    }
  }

  return (
    <div className='container'>
      <br />
      <div className='row'>
        <div className='card col-md-6 offset-md-3 offset-md-3'>
          {
            pageTitle()
          }
          <div className='card-body'>
            <form>
              <div className='form-group mb-2'>
                <label className='form-label'> First Name</label>
                <input type="text"
                placeholder='enter first name'
                name='firstName'
                value={firstName}
                className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                onChange={(e) => setFirstName(e.target.value)}
                 />
                 {errors.firstName && <div className='invalid-feedback'>{errors.firstName}</div>}

              </div>

              <div className='form-group mb-2'>
                <label className='form-label'> Last Name</label>
                <input type="text"
                placeholder='enter Last name'
                name='lastName'
                value={lastName}
                className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                onChange={(e) =>setLastName(e.target.value)}
                 />
                 {errors.lastName && <div className='invalid-feedback'>{errors.lastName}</div>}

              </div>
              <div className='form-group mb-2'>
                <label className='form-label'>Email</label>
                <input type="text"
                placeholder='Enter Email '
                name='email'
                value={email}
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                onChange={(e) => setEmail(e.target.value)}
                 />
                 {errors.email && <div className='invalid-feedback'>{errors.email}</div>}

              </div>

              <div className='form-group mb-2'>
                <label className='form-label'>Select Department</label>
                <select className={`form-control ${errors.department ? 'is-invalid' : ''}`} value={departmentId} onChange={(e)=> setDepartmentId(e.target.value)}>
                   <option value="" disabled hidden>Select Department</option>
                  {
                    departments.map(department => 
                      <option key={department.id} value={department.id}>{department.departmentName}</option>
                    )
                  }
                    
                </select>
                 {errors.department && <div className='invalid-feedback'>{errors.department}</div>}

              </div>
              <button className='btn btn-success' onClick={saveOrUpdateEmployee}>Submit</button>
            </form>

          </div>
        </div>
      </div>
     
    </div>
  )
}

export default EmployeeComponent