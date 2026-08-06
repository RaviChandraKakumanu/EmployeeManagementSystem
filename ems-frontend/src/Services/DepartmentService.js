import axios from "axios";

const BASE_REST_API_URL = "http://localhost:8080/api/departments";

export const listDepartments = () => axios.get(BASE_REST_API_URL);

export const createDepartment = (department) => axios.post(BASE_REST_API_URL,department);

export const getDepartmentById = (departmentId) => axios.get(BASE_REST_API_URL+'/'+departmentId);

export const updateDepartment = (departmentId, department) => axios.put(BASE_REST_API_URL+ '/update'+ '/'+departmentId, department);

export const deleteDepartment = (departmentId)=> axios.delete(BASE_REST_API_URL + '/delete/'+ departmentId);