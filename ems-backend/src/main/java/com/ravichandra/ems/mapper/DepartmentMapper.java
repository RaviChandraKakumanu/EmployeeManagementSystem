package com.ravichandra.ems.mapper;

import com.ravichandra.ems.dto.DepartmentDTO;
import com.ravichandra.ems.entity.Department;

public class DepartmentMapper {
    public static DepartmentDTO mapToDepartmentDTO(Department department){
        return new DepartmentDTO(
                department.getId(),
                department.getDepartmentName(),
                department.getDepartmentDescription()
        );
    }

    public static Department maptoDepartment(DepartmentDTO departmentDTO){
        return new Department(
                departmentDTO.getId(),
                departmentDTO.getDepartmentName(),
                departmentDTO.getDepartmentDescription()
        );
    }
}
