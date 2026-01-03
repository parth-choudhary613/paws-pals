import React from 'react';
import './Home.css';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">
      {/* 1. Hero Section (Existing) */}
      <div className="row align-items-center min-vh-75 mb-5">
        <div className="col-lg-6 text-center text-lg-start">
          <h1 className="display-3 fw-bold mb-4" style={{ color: '#5D4037' }}>
            Love Your Dog,<br /> Live Happier.
          </h1>
          <p className="lead fs-4 mb-4">
            Everything you need to know about raising a healthy, happy, and well-behaved best friend.
          </p>
          <Link to="/feeding" className="btn btn-custom btn-lg shadow">Start with Nutrition</Link>
        </div>
        <div className="col-lg-6 mt-4 mt-lg-0">
          <img 
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
            alt="Happy Dog" 
            className="img-fluid rounded-4 shadow-lg home-hero-img"
          />
        </div>
      </div>

      {/* 2. New: Features Section */}
      <div className="row text-center mb-5">
        <div className="col-md-4 mb-4">
          <div className="p-4 bg-white rounded shadow-sm h-100">
            <div className="fs-1 mb-3">❤️</div>
            <h4 className="fw-bold text-brown">Health First</h4>
            <p>Expert tips on keeping your dog's physical health in check.</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="p-4 bg-white rounded shadow-sm h-100">
            <div className="fs-1 mb-3">🧠</div>
            <h4 className="fw-bold text-brown">Smart Training</h4>
            <p>Positive reinforcement techniques that actually work.</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="p-4 bg-white rounded shadow-sm h-100">
            <div className="fs-1 mb-3">🏠</div>
            <h4 className="fw-bold text-brown">Happy Home</h4>
            <p>Create a safe and loving environment for your pet.</p>
          </div>
        </div>
      </div>

      {/* 3. New: Newsletter Section */}
      <div className="newsletter-box rounded-4 text-center p-5 text-white">
        <h2>Join Our Pack!</h2>
        <p className="mb-4">Get weekly dog care tips delivered to your inbox.</p>
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="input-group">
              <input type="email" className="form-control" placeholder="Enter your email" />
              <button className="btn btn-warning" type="button">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;