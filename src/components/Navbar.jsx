import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{
      display: 'flex', 
      justifyContent: 'space-between', 
      padding: '20px 10%', 
      background: '#fff', 
      boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
    }}>
      <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#1e3c72' }}>ReactStart</div>
      <ul style={{ display: 'flex', listStyle: 'none', gap: '20px', margin: 0 }}>
        <li><Link to="/" style={{ textDecoration: 'none', color: '#333' }}>Home</Link></li>
        <li><Link to="/about" style={{ textDecoration: 'none', color: '#333' }}>About</Link></li>
        <li><Link to="/project" style={{ textDecoration: 'none', color: '#333' }}>Project Detail</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;