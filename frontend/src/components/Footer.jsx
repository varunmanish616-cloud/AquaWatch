import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
          <span style={{ fontSize: '1.2rem' }}>💧</span>
          <h4 style={{ color: '#f8fafc', fontFamily: 'Outfit, sans-serif' }}>AquaWatch</h4>
        </div>
        <p>Sustainable Development Goal 6: Clean Water & Sanitation</p>
        <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: '#64748b' }}>
          &copy; {new Date().getFullYear()} AquaWatch. Supporting water management accountability and citizen transparency.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
