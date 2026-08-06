import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <div>
      <header>
        <nav className='navbar navbar-expand-sm bg-dark navbar-dark'>
          <a className="navbar-brand ms-3" href="http://localhost:3000/">Employee Management System</a>
          <div className="container-fluid">
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className='nav-link' to='/employees'>Employees </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className='nav-link' to='/departments'>Departments </NavLink>
            </li>
          </ul>
          </div>
        </nav>  
      </header>
    </div>
  )
}

export default Header
