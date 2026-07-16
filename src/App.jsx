import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import ProjectDetail from './pages/ProjectDetail';

function App() {
  return (
    <Router>
      <div style={{ fontFamily: 'Segoe UI, sans-serif', backgroundColor: '#f8f9fa', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {/* Navbar stays fixed across all route changes */}
        <Navbar />

        {/* Dynamic Route View Switching Area */}
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/project" element={<ProjectDetail />} />
          </Routes>
        </div>

        {/* Footer stays fixed across all route changes */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;