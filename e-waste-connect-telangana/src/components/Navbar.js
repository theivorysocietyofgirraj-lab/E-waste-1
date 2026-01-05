import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const getLinkClassName = ({ isActive }) => isActive ? 'active' : '';

  return (
    <nav className="navbar">
      <NavLink to="/" end className={getLinkClassName}>Home</NavLink>
      <NavLink to="/decomposers" className={getLinkClassName}>Nearby Decomposers</NavLink>
      <NavLink to="/facilities" className={getLinkClassName}>Facilities</NavLink>
      <NavLink to="/appointments" className={getLinkClassName}>Appointments</NavLink>
    </nav>
  );
};

export default Navbar;
