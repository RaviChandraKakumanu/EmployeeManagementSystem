package com.ravichandra.ems.services;

import com.ravichandra.ems.dto.DepartmentDTO;

import java.util.List;

public interface DepartmentServices {

    //Service to create or add a new Department
    DepartmentDTO createDepartment(DepartmentDTO departmentDTO);

    //Service to get a department using id
    DepartmentDTO getDepartmentById(long id);

    //Service to get all departments details
    List<DepartmentDTO> getAllDepartments();

    //deleting a department
    void deleteDepartment(long id);

    //updating a department

    DepartmentDTO updateDepartment(long id, DepartmentDTO departmentDTO);

}
