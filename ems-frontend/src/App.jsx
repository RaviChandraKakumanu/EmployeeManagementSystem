import EmployeeComponent from "./components/EmployeeComponent"
import Header from "./components/header"
import ListAllEmployees from "./components/ListAllEmployees"
import { BrowserRouter,Routes,Route } from "react-router-dom"
import ListDepartments from "./components/ListDepartments"
import DepartmentComponent from "./components/DepartmentComponent"


function App() {
  

  return (
    <div>
      <BrowserRouter>
      <Header />
      <Routes>
        <Route path = "/" element={<ListAllEmployees />}></Route>
        <Route path = "/employees" element={<ListAllEmployees />}></Route>
        <Route path = "/add-employee" element={<EmployeeComponent />}></Route>
        <Route path="/update-employee/:id" element={<EmployeeComponent />}></Route>
        <Route path="/departments" element={<ListDepartments />}></Route>
        <Route path="/add-department" element={<DepartmentComponent />}></Route>
        <Route path="/update-department/:id" element={<DepartmentComponent />}></Route>
      
      </Routes>

      
      </BrowserRouter>
     
      
    </div>
  )
}

export default App
