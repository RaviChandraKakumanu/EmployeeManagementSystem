import axios from "axios"

const BASE_REST_API_URL = "http://localhost:8080/api/employees";

export const listAllEmployees = () => axios.get(BASE_REST_API_URL);

export const createEmployee = (employee) => axios.post(BASE_REST_API_URL,employee);

export const getEmployee = (Employeeid) => axios.get(`${BASE_REST_API_URL}/${Employeeid}`);

export const updateEmployee = (employeeid,employee) => axios.put(`${BASE_REST_API_URL}/update/${employeeid}`,employee);

export const deleteEmployee = (Employeeid) => axios.delete(`${BASE_REST_API_URL}/delete/${Employeeid}`);
