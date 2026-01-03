import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const navStyle = { backgroundColor: '#5D4037' }; // Inline style for specific brown

  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-sm" style={navStyle}>
      <div className="container">
        <Link className="navbar-brand fs-3" to="/">🐾 Paws & Pals</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto fs-5">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/feeding">Feeding</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/grooming">Grooming</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/training">Training</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;