import React from 'react';
import './Grooming.css';

const Grooming = () => {
  return (
    <div className="grooming-container">
      {/* Existing Hero */}
      <div className="row align-items-center bg-white p-4 rounded-4 shadow mb-5">
        <div className="col-md-5">
          <img 
            src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
            alt="Dog Bath" 
            className="img-fluid rounded-3 mb-3 mb-md-0"
          />
        </div>
        <div className="col-md-7 ps-md-4">
          <h2 className="grooming-header">Keep Them Sparkling</h2>
          <p className="fs-5 text-muted">Regular grooming isn't just about looks; it's about health.</p>
          <ul className="list-unstyled mt-3">
            <li className="grooming-item"><span className="icon">🚿</span> <strong>Bathing:</strong> Monthly wash.</li>
            <li className="grooming-item"><span className="icon">✂️</span> <strong>Brushing:</strong> Daily care.</li>
          </ul>
        </div>
      </div>

      {/* New: Tool Kit Grid */}
      <h3 className="text-center mb-4 grooming-header">Essential Tools</h3>
      <div className="row text-center">
        <div className="col-6 col-md-3 mb-3">
          <div className="tool-card p-3 bg-white rounded shadow-sm">
            <div className="fs-1">🧴</div>
            <h5>Shampoo</h5>
          </div>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <div className="tool-card p-3 bg-white rounded shadow-sm">
            <div className="fs-1">🤚</div>
            <h5>Slicker Brush</h5>
          </div>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <div className="tool-card p-3 bg-white rounded shadow-sm">
            <div className="fs-1">✂️</div>
            <h5>Nail Clipper</h5>
          </div>
        </div>
        <div className="col-6 col-md-3 mb-3">
          <div className="tool-card p-3 bg-white rounded shadow-sm">
            <div className="fs-1">👂</div>
            <h5>Ear Wipes</h5>
          </div>
        </div>
      </div>

      {/* New: Pro Tip Alert */}
      <div className="alert alert-info mt-4 d-flex align-items-center" role="alert">
        <span className="fs-3 me-3">💡</span>
        <div>
          <strong>Pro Tip:</strong> Start handling your dog's paws and ears when they are a puppy so they get used to it!
        </div>
      </div>
    </div>
  );
};

export default Grooming;