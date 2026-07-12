import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Droplet, LogOut, LayoutDashboard, FileText, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAuthenticated, isCitizen, isOfficer } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand">
          <Droplet size={24} color="#0284c7" fill="#0284c7" />
          <span>AquaWatch</span>
        </Link>

        <div className="navbar-menu">
          <NavLink 
            to="/" 
            className={({ isActive }) => `navbar-item ${isActive ? 'active' : ''}`}
            end
          >
            Home
          </NavLink>

          {isAuthenticated ? (
            <>
              {isCitizen && (
                <>
                  <NavLink 
                    to="/citizen-dashboard" 
                    className={({ isActive }) => `navbar-item ${isActive ? 'active' : ''}`}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <LayoutDashboard size={16} /> My Dashboard
                    </span>
                  </NavLink>
                  <NavLink 
                    to="/submit-complaint" 
                    className={({ isActive }) => `navbar-item ${isActive ? 'active' : ''}`}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <FileText size={16} /> Report Issue
                    </span>
                  </NavLink>
                </>
              )}

              {isOfficer && (
                <NavLink 
                  to="/officer-dashboard" 
                  className={({ isActive }) => `navbar-item ${isActive ? 'active' : ''}`}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <LayoutDashboard size={16} /> Control Panel
                  </span>
                </NavLink>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '0.5rem' }}>
                <span className="user-badge" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <User size={12} /> {user.name} ({user.role})
                </span>
                
                <button 
                  onClick={handleLogout} 
                  className="btn btn-secondary btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                  title="Logout"
                >
                  <LogOut size={14} />
                  <span>Logout</span>
                </button>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <Link to="/login" className="btn btn-secondary btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
