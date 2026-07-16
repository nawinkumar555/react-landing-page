import React from 'react';

function About() {
  return (
    <div style={{ padding: '60px 10%', minHeight: '60vh' }}>
      <h2 style={{ color: '#1e3c72', marginBottom: '20px' }}>About Our Project</h2>
      <p style={{ color: '#555', lineHeight: '1.6', fontSize: '1.1rem' }}>
        This application demonstrates how client-side routing splits an interface into logical pages. 
        Instead of requesting new HTML documents from a remote host server, the router intercepts browser actions 
        and updates the view tree instantly.
      </p>
    </div>
  );
}

export default About;