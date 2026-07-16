import React, { useState } from 'react';

function Card({ title, description }) {
  // 1. Declare a state variable named 'isFavorite' initialized to false
  const [isFavorite, setIsFavorite] = useState(false);

  // 2. Build the click handler function
  const handleFavoriteToggle = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <div style={{
      background: '#fff',
      padding: '30px',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
      textAlign: 'center',
      flex: 1,
      borderTop: isFavorite ? '4px solid #e1b12c' : '4px solid #ff6b6b', // Changes border color based on state
      transition: 'all 0.3s ease',
      position: 'relative'
    }}>
      <h3 style={{ marginBottom: '10px', color: '#1e3c72' }}>{title}</h3>
      <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: '1.4', marginBottom: '20px' }}>{description}</p>
      
      {/* 3. Add the interactive state toggle button */}
      <button 
        onClick={handleFavoriteToggle}
        style={{
          background: isFavorite ? '#e1b12c' : '#f1f3f5',
          color: isFavorite ? '#fff' : '#333',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '20px',
          cursor: 'pointer',
          fontWeight: '500',
          transition: 'all 0.2s ease'
        }}
      >
        {isFavorite ? '⭐ Favorited' : '☆ Add to Favorites'}
      </button>
    </div>
  );
}

export default Card;