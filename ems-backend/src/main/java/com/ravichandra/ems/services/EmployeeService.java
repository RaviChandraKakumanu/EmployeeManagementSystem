package com.ravichandra.ems.services;

import com.ravichandra.ems.dto.EmployeeDTO;

import java.util.List;

public interface EmployeeService {
    EmployeeDTO createEmployee(EmployeeDTO  employeeDTO);

    EmployeeDTO getEmployeeById(long employeeId);

    List<EmployeeDTO> getAllEmployees();

    EmployeeDTO updateEmployee(long employeeId , EmployeeDTO updatedEmployee);

    void deleteEmployee(long id);
}
