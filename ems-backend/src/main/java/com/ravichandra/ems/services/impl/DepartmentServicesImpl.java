package com.ravichandra.ems.services.impl;

import com.ravichandra.ems.dto.DepartmentDTO;
import com.ravichandra.ems.entity.Department;
import com.ravichandra.ems.exceptions.ResourceNotFoundException;
import com.ravichandra.ems.mapper.DepartmentMapper;
import com.ravichandra.ems.mapper.EmployeeMapper;
import com.ravichandra.ems.repository.DepartmentRepository;
import com.ravichandra.ems.services.DepartmentServices;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;


@Service
@AllArgsConstructor
public class DepartmentServicesImpl implements DepartmentServices {

    private DepartmentRepository departmentRepository;

    @Override
    public DepartmentDTO createDepartment(DepartmentDTO departmentDTO) {
        Department department = DepartmentMapper.maptoDepartment(departmentDTO);
        Department savedDeparment = departmentRepository.save(department);
        return DepartmentMapper.mapToDepartmentDTO(savedDeparment);
    }

    @Override
    public DepartmentDTO getDepartmentById(long id) {
        Department departmentFound = departmentRepository.findById(id).orElseThrow(
                () -> new ResourceNotFoundException("the department with given id is not found")
        );
        return DepartmentMapper.mapToDepartmentDTO(departmentFound);
    }

    @Override
    public List<DepartmentDTO> getAllDepartments() {
        List<Department> departments = departmentRepository.findAll();
        return departments.stream().map((department) ->
                DepartmentMapper.mapToDepartmentDTO(department)

        ).collect(Collectors.toList());
    }

    @Override
    public void deleteDepartment(long id) {
        Department dep = departmentRepository.findById(id).orElseThrow(
                ()-> new ResourceNotFoundException("department with given id is not found")
        );
        departmentRepository.delete(dep);
    }

    @Override
    public DepartmentDTO updateDepartment(long id, DepartmentDTO departmentDTO) {
        Department department = departmentRepository.findById(id).orElseThrow(() ->
                new ResourceNotFoundException("department with id is not found"));
        department.setDepartmentName(departmentDTO.getDepartmentName());
        department.setDepartmentDescription(departmentDTO.getDepartmentDescription());
        Department savedDepartment = departmentRepository.save(department);
        return DepartmentMapper.mapToDepartmentDTO(savedDepartment);
    }
}
