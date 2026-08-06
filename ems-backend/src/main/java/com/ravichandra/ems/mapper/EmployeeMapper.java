package com.ravichandra.ems.mapper;

import com.ravichandra.ems.dto.EmployeeDTO;
import com.ravichandra.ems.entity.Employee;

public class EmployeeMapper {
    public static EmployeeDTO mapToEmployeeDTO(Employee employee){
        return new EmployeeDTO(
                employee.getId(),
        employee.getFirstName(),
        employee.getLastName(),
        employee.getEmail(),
                employee.getDepartment().getId()
        );
    }
    public static Employee mapToEmployee(EmployeeDTO employeeDTO){
        Employee employee =  new Employee  ();
        employee.setId(employeeDTO.getId());
        employee.setFirstName(employeeDTO.getFirstName());
        employee.setLastName(employeeDTO.getLastName());
        employee.setEmail(employeeDTO.getEmail());
        return employee;
    }
}
