import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiDatabase, FiLogOut } from 'react-icons/fi';

const Navbar = () => {
  const navigate = useNavigate();
  const userInfo = localStorage.getItem('userInfo');

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <FiDatabase className="gradient-text" /> 
        <span><span className="gradient-text">Redundancy</span>Remover</span>
      </Link>
      <div className="navbar-nav">
        {userInfo ? (
          <>
            <span className="nav-link">Hello, {JSON.parse(userInfo).name}</span>
            <button onClick={handleLogout} className="btn btn-danger" style={{ padding: '0.5rem 1rem' }}>
              <FiLogOut /> Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="nav-link active">Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
