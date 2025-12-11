import React, { useState } from 'react';
import './App.css';

function ProfileCard() {
  const [formData, setFormData] = useState({
    name: 'Alex Johnson',
    age: '28',
    city: 'New York'
  });
  
  const [theme, setTheme] = useState('light');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleReset = () => {
    setFormData({
      name: 'Alex Johnson',
      age: '28',
      city: 'New York'
    });
    setTheme('light');
  };

  return (
    <div className={`app-container ${theme}`}>
      <div className="app-header">
        <h1>Personal Profile Card</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
      </div>

      <div className="app-content">
        <div className="input-section">
          <h2>Edit Your Profile</h2>
          <form>
            <div className="form-group">
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="age">Age:</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
                placeholder="Enter your age"
                min="1"
                max="120"
              />
            </div>

            <div className="form-group">
              <label htmlFor="city">City:</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                placeholder="Enter your city"
              />
            </div>

            <div className="form-actions">
              <button type="button" className="reset-btn" onClick={handleReset}>
                Reset Profile
              </button>
            </div>
          </form>
        </div>

        <div className="preview-section">
          <h2>Live Preview</h2>
          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-icon">👤</div>
              <h3>{formData.name || 'Your Name'}</h3>
              <p className="profile-subtitle">Profile Card</p>
            </div>
            
            <div className="profile-details">
              <div className="detail-item">
                <span className="detail-label">Age:</span>
                <span className="detail-value">{formData.age || '--'}</span>
              </div>
              
              <div className="detail-item">
                <span className="detail-label">City:</span>
                <span className="detail-value">{formData.city || '--'}</span>
              </div>
              
              <div className="detail-item">
                <span className="detail-label">Member Since:</span>
                <span className="detail-value">2024</span>
              </div>
              
              <div className="detail-item">
                <span className="detail-label">Status:</span>
                <span className="detail-value">Active</span>
              </div>
            </div>
            
            <div className="profile-footer">
              <div className="profile-id">ID: #{Math.floor(Math.random() * 9000 + 1000)}</div>
            </div>
          </div>
          
          <div className="preview-info">
            <p>Changes appear instantly as you type!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main App component
function App() {
  return (
    <div className="App">
      <ProfileCard />
    </div>
  );
}

export default App;