# Employee Management System

A full-stack Employee Management System built using **React**, **Spring Boot**, and **MySQL**. The application provides an intuitive interface to manage employee records with complete CRUD (Create, Read, Update, Delete) functionality through RESTful APIs.

---

## 🚀 Features

- ➕ Add new employees
- 📋 View all employee records
- ✏️ Update employee details
- ❌ Delete employees
- 🔍 Search and manage employee information
- 🌐 RESTful API architecture
- 📱 Responsive user interface

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Axios
- HTML5
- CSS3
- Bootstrap

### Backend
- Spring Boot
- Spring MVC
- Spring Data JPA
- Hibernate

### Database
- MySQL

### Tools
- IntelliJ IDEA / Eclipse
- VS Code
- Postman
- Maven
- Git & GitHub

---

## 📂 Project Structure

```
EmployeeManagementSystem
│
├── backend
│   ├── Controller
│   ├── Entity
│   ├── Repository
│   ├── Service
│   └── Application
│
├── frontend
│   ├── Components
│   ├── Pages
│   ├── Services
│   └── App.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/RaviChandraKakumanu/EmployeeManagementSystem.git
```

### Backend Setup

1. Open the backend project in IntelliJ IDEA or Eclipse.
2. Configure MySQL database credentials in:

```properties
src/main/resources/application.properties
```

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ems
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
```

3. Run the Spring Boot application.

---

### Frontend Setup

Navigate to the frontend folder.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Start the React application.

```bash
npm start
```

The application will run at:

```
http://localhost:3000
```

---

## 📡 REST API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/{id}` | Get employee by ID |
| POST | `/api/employees` | Add employee |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |

---


## 📖 Learning Outcomes

Through this project I gained hands-on experience with:

- Building REST APIs using Spring Boot
- Implementing CRUD operations
- React component architecture
- Axios for API communication
- Spring Data JPA & Hibernate
- MySQL database integration
- MVC architecture
- Full-stack application development

---

## 🔮 Future Improvements

- User Authentication (JWT)
- Role-Based Access Control
- Employee Profile Images
- Pagination & Sorting
- Advanced Search and Filters
- Dashboard with Analytics
- Docker Deployment
- Cloud Deployment (AWS/Render)

---

## 👨‍💻 Author

**Ravi Chandra Kakumanu**

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.
