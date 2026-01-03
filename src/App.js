import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Import Pages
import Home from './pages/Home';
import Feeding from './pages/Feeding';
import Grooming from './pages/Grooming';
import Training from './pages/Training';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="container mt-4 flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/feeding" element={<Feeding />} />
          <Route path="/grooming" element={<Grooming />} />
          <Route path="/training" element={<Training />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;