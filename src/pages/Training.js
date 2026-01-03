import React from 'react';
import './Training.css';

const Training = () => {
  return (
    <div className="training-container">
      <div className="text-center mb-5">
        <h2 className="fw-bold" style={{color: '#E65100'}}>Master the Basics</h2>
        <p className="lead">Patience and treats are your best tools.</p>
      </div>

      {/* Existing Circles */}
      <div className="row text-center mb-5">
        <div className="col-md-4 mb-4">
          <div className="training-circle shadow-sm">
            <img src="https://images.unsplash.com/photo-1534361960057-19889db9621e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="Sit" />
            <h4>Sit</h4>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="training-circle shadow-sm">
            <img src="https://images.unsplash.com/photo-1558929996-da64ba858215?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="Stay" />
            <h4>Stay</h4>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="training-circle shadow-sm">
            <img src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="Shake" />
            <h4>Shake</h4>
          </div>
        </div>
      </div>

      {/* New: Common Issues Accordion */}
      <h3 className="mb-4" style={{color: '#E65100'}}>Common Behavioral Issues</h3>
      <div className="accordion shadow-sm" id="trainingAccordion">
        
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingOne">
            <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
              <strong>My dog barks at everything!</strong>
            </button>
          </h2>
          <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#trainingAccordion">
            <div className="accordion-body">
              Identify the trigger (boredom, fear, or territorial). Don't yell; instead, distract them with a command like "Quiet" and reward silence.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header" id="headingTwo">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
              <strong>How to stop chewing furniture?</strong>
            </button>
          </h2>
          <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#trainingAccordion">
            <div className="accordion-body">
              Ensure they have plenty of chew toys. When they chew furniture, firmly say "No" and immediately replace the furniture with a toy.
            </div>
          </div>
        </div>

      </div>

      {/* New: Consistency Visual */}
      <div className="mt-5 p-4 bg-white rounded shadow-sm text-center">
        <h5>Training Success Rate</h5>
        <p className="text-muted small">Consistency is the secret sauce.</p>
        <div className="progress" style={{height: '25px'}}>
          <div className="progress-bar bg-warning progress-bar-striped progress-bar-animated" role="progressbar" style={{width: '90%'}}>
            90% Success with Daily Practice
          </div>
        </div>
      </div>

    </div>
  );
};

export default Training;