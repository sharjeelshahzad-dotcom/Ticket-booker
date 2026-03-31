import React, { useState } from 'react';

function App() {
  // 1. State Setup: Yahan hum form ka poora data control kar rahe hain
  const [name, setName] = useState('');
  const [destination, setDestination] = useState('Karachi');
  const [vipMeal, setVipMeal] = useState(false);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4 text-primary">Daewoo Express Booking</h2>

      <div className="row">
        {/* LEFT SIDE: Booking Form */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm p-4">
            <h4 className="mb-3">Passenger Details</h4>
            
            {/* Passenger Name Input */}
            <div className="mb-3">
              <label className="form-label">Passenger Name</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Enter your name..."
                // Yahan input ko State ka ghulam banaya hai:
                value={name} 
                onChange={(e) => setName(e.target.value)} 
              />
            </div>

            {/* Destination Dropdown */}
            <div className="mb-3">
              <label className="form-label">Destination</label>
              <select 
                className="form-select"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              >
                <option value="Lahore">Lahore</option>
                <option value="Karachi">Karachi</option>
                <option value="Islamabad">Islamabad</option>
              </select>
            </div>

            {/* VIP Meal Checkbox */}
            <div className="form-check mb-4">
              <input 
                className="form-check-input" 
                type="checkbox" 
                // Checkbox ke liye 'value' nahi, 'checked' use hota hai
                checked={vipMeal}
                onChange={(e) => setVipMeal(e.target.checked)}
              />
              <label className="form-check-label">
                Need VIP Meal? (Rs. 500 extra)
              </label>
            </div>

            {/* Confirm Button - Agar naam khali hai to button disabled rahay ga */}
            <button 
              className="btn btn-primary w-100"
              disabled={name.trim() === ''}
            >
              Confirm Booking
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: Live Ticket Preview */}
        <div className="col-md-6">
          <div className="card border-primary shadow" style={{ borderStyle: 'dashed', borderWidth: '2px' }}>
            <div className="card-header bg-primary text-white text-center">
              <h4 className="mb-0">🎫 BOARDING PASS</h4>
            </div>
            <div className="card-body">
              <div className="row mb-3">
                <div className="col-6">
                  <p className="text-muted mb-0">Passenger</p>
                  <h5>{name === '' ? '---' : name.toUpperCase()}</h5>
                </div>
                <div className="col-6 text-end">
                  <p className="text-muted mb-0">Destination</p>
                  <h5>{destination}</h5>
                </div>
              </div>
              
              <hr />
              
              <div className="d-flex justify-content-between align-items-center">
                <span className="badge bg-dark fs-6">Departure: Lahore Terminal</span>
                {/* Conditional Rendering for Meal */}
                {vipMeal ? (
                  <span className="badge bg-success fs-6">🍽️ VIP Meal Added</span>
                ) : (
                  <span className="badge bg-secondary fs-6">No Meal</span>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;