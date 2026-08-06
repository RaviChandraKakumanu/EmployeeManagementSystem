package com.ravichandra.ems.controller;


import com.ravichandra.ems.dto.DepartmentDTO;
import com.ravichandra.ems.services.DepartmentServices;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


import java.util.List;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/departments")
@AllArgsConstructor
public class DepartmentController {
    private DepartmentServices departmentServices;

    //add or create new department rest api
    // the url to be used to hit this api is "http://localhost:8080/api/deparments"
    @PostMapping
    public ResponseEntity<DepartmentDTO> createDepartment(@RequestBody DepartmentDTO departmentDTO){
        DepartmentDTO department = departmentServices.createDepartment(departmentDTO);
        return new ResponseEntity<>(department, HttpStatus.CREATED);
    }

    //finding the department using id
    // http://localhost:8080/api/departments/id
    @GetMapping("/{id}")
    public ResponseEntity<DepartmentDTO> getDepartmentUsingID(@PathVariable("id") long id){
        DepartmentDTO foundDepartment = departmentServices.getDepartmentById(id);
        return ResponseEntity.ok(foundDepartment);
    }

    //getting information of all departments
    // http://localhost:8080/api/departments
    @GetMapping
    public ResponseEntity<List<DepartmentDTO>> getDepartments(){
        List<DepartmentDTO> departments = departmentServices.getAllDepartments();
        return new ResponseEntity<>(departments,HttpStatus.OK);
    }

    //deleting a department
    // http://localhost:8080/api/departments/delete/1
    @DeleteMapping("/delete/{id}")
    public void removeDepartment(@PathVariable("id") long id){
        departmentServices.deleteDepartment(id);
    }

    //updating a department
    // http://localhost:8080/api/departments/update/1
    @PutMapping("/update/{id}")
    public ResponseEntity<DepartmentDTO> modifyDepartment(@PathVariable("id") long id,@RequestBody DepartmentDTO departmentDTO){
        DepartmentDTO savedDepartment = departmentServices.updateDepartment(id,departmentDTO);
        return ResponseEntity.ok(savedDepartment);
    }
}
