import React from 'react';
import Card from '../components/Card';

function Home() {
  return (
    <div>
      <header style={{
        background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        color: 'white',
        textAlign: 'center',
        padding: '80px 20px'
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '15px' }}>Welcome to the Home Page</h1>
        <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>Discover our component-driven layout ecosystem.</p>
      </header>

      <section style={{ display: 'flex', padding: '60px 10%', gap: '20px' }}>
        <Card title="Home Feature 1" description="Core content mapped directly to the primary landing dashboard layout." />
        <Card title="Home Feature 2" description="Fully scalable design architecture leveraging React router state management." />
      </section>
    </div>
  );
}

export default Home;