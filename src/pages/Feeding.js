import React from "react";
import "./Feeding.css";

const Feeding = () => {
  return (
    <div className="feeding-wrapper text-center">
      <h2 className="mb-5 section-title">Nutrition & Diet</h2>

      {/* Existing Cards */}
      <div className="row g-4 mb-5">
        <div className="col-md-6">
          <div className="card h-100 border-0 shadow-sm feeding-card">
            <img
              src="https://images.unsplash.com/photo-1608408891486-f5cade977d19?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              className="card-img-top"
              alt="Dog Food"
            />
            <div className="card-body">
              <h3 className="card-title text-brown">Balanced Diet</h3>
              <p className="card-text">Dogs need proteins, carbs, and fats.</p>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card h-100 border-0 shadow-sm feeding-card">
            <img
              src="https://images.unsplash.com/photo-1663501258049-77f9638cbaea?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              className="card-img-top"
              alt="Dog Water"
            />
            <div className="card-body">
              <h3 className="card-title text-brown">Hydration</h3>
              <p className="card-text">Fresh water prevents kidney issues.</p>
            </div>
          </div>
        </div>
      </div>

      {/* New: Food Safety Table */}
      <div className="row text-start mb-5">
        <div className="col-12">
          <h3 className="mb-3 text-brown">✅ Safe vs ❌ Toxic Foods</h3>
          <div className="table-responsive">
            <table className="table table-bordered table-hover bg-white shadow-sm">
              <thead className="table-dark">
                <tr>
                  <th>Safe to Eat</th>
                  <th>Moderation Only</th>
                  <th>Dangerously Toxic</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Chicken (Cooked)</td>
                  <td>Cheese</td>
                  <td className="text-danger fw-bold">Chocolate</td>
                </tr>
                <tr>
                  <td>Carrots</td>
                  <td>Peanut Butter (Unsalted)</td>
                  <td className="text-danger fw-bold">Grapes/Raisins</td>
                </tr>
                <tr>
                  <td>Apples (No seeds)</td>
                  <td>Bread</td>
                  <td className="text-danger fw-bold">Onions/Garlic</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* New: Schedule Box */}
      <div className="bg-light p-4 rounded border border-2">
        <h4 className="text-brown">🕒 Recommended Schedule</h4>
        <p className="mb-0">
          <strong>Puppies:</strong> 3-4 meals a day
        </p>
        <p className="mb-0">
          <strong>Adults:</strong> 2 meals a day (Morning & Evening)
        </p>
      </div>
    </div>
  );
};

export default Feeding;
