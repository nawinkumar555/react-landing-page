import React from 'react';

function ProjectDetail() {
  return (
    <div style={{ padding: '60px 10%', minHeight: '60vh' }}>
      <h2 style={{ color: '#ff6b6b', marginBottom: '20px' }}>Project Specifications Overview</h2>
      <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <h3>Module Core Features:</h3>
        <ul style={{ lineHeight: '2', color: '#666', marginTop: '15px' }}>
          <li>🚀 Compiled instantly using Vite Bundler</li>
          <li>🧩 Modular component breakdown structures</li>
          <li>🗺️ Declared routing rules via declarative URL matching</li>
        </ul>
      </div>
    </div>
  );
}

export default ProjectDetail;