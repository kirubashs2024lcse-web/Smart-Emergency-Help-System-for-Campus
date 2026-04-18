import React, { useState, useEffect } from 'react';
import './App.css';

// Header Component
function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <h1> Smart Emergency Help System</h1>
        <p className="tagline">Campus Safety Made Simple</p>
      </div>
    </header>
  );
}

// SOS Button Component
function SOSButton({ onEmergency }) {
  const handleSOSClick = () => {
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        onEmergency({
          type: 'sos',
          location: { latitude, longitude },
          timestamp: new Date().toLocaleString(),
          message: 'Emergency Alert Sent!'
        });
        alert(`Emergency Alert Sent!\nLocation: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
      }, (error) => {
        alert('Unable to get location. Alert sent with last known location.');
        onEmergency({
          type: 'sos',
          location: { latitude: 'N/A', longitude: 'N/A' },
          timestamp: new Date().toLocaleString(),
          message: 'Emergency Alert Sent!'
        });
      });
    } else {
      alert('Geolocation not supported. Emergency alert sent.');
    }
  };

  return (
    <div className="sos-section">
      <h2>Emergency SOS</h2>
      <button className="sos-button" onClick={handleSOSClick}>
        <span className="sos-icon">🆘</span>
        <span>SEND HELP</span>
      </button>
      <p className="sos-subtitle">Press in case of emergency</p>
    </div>
  );
}

// Emergency Contacts Component
function EmergencyContacts() {
  const [contacts] = useState([
    { id: 1, name: 'Campus Security', phone: '+1-555-0101', icon: '👮' },
    { id: 2, name: 'Hostel Warden', phone: '+1-555-0102', icon: '🏢' },
    { id: 3, name: 'Medical Center', phone: '+1-555-0103', icon: '🏥' }
  ]);

  const handleCall = (contactName, phone) => {
    alert(`Calling ${contactName}...\nPhone: ${phone}`);
  };

  return (
    <div className="contacts-section">
      <h2>Emergency Contacts</h2>
      <div className="contacts-grid">
        {contacts.map((contact) => (
          <div key={contact.id} className="contact-card">
            <div className="contact-icon">{contact.icon}</div>
            <h3>{contact.name}</h3>
            <p className="phone">{contact.phone}</p>
            <button 
              className="call-button"
              onClick={() => handleCall(contact.name, contact.phone)}
            >
              📞 Call Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Report Form Component
function ReportForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    emergencyType: 'Other',
    description: ''
  });

  const [successMessage, setSuccessMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.department || !formData.description) {
      alert('Please fill in all fields');
      return;
    }

    // Store report in state
    const report = {
      ...formData,
      timestamp: new Date().toLocaleString(),
      id: Date.now()
    };

    onSubmit(report);
    
    // Show success message
    setSuccessMessage('✓ Report submitted successfully!');
    
    // Clear form
    setFormData({
      name: '',
      department: '',
      emergencyType: 'Other',
      description: ''
    });

    // Clear success message after 3 seconds
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="report-section">
      <h2>Report an Incident</h2>
      {successMessage && <div className="success-message">{successMessage}</div>}
      
      <form onSubmit={handleSubmit} className="report-form">
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="department">Department *</label>
          <input
            type="text"
            id="department"
            name="department"
            value={formData.department}
            onChange={handleInputChange}
            placeholder="Enter your department"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="emergencyType">Type of Emergency *</label>
          <select
            id="emergencyType"
            name="emergencyType"
            value={formData.emergencyType}
            onChange={handleInputChange}
          >
            <option value="Fire">🔥 Fire</option>
            <option value="Medical">🏥 Medical</option>
            <option value="Theft">🚨 Theft</option>
            <option value="Other">⚠️ Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Describe the incident in detail"
            rows="4"
            required
          ></textarea>
        </div>

        <button type="submit" className="submit-button">Submit Report</button>
      </form>
    </div>
  );
}

// Emergency History Component
function EmergencyHistory({ history }) {
  return (
    <div className="history-section">
      <h2>Emergency History</h2>
      {history.length === 0 ? (
        <p className="no-history">No emergency alerts or reports yet.</p>
      ) : (
        <div className="history-list">
          {history.map((entry, index) => (
            <div key={entry.id || index} className="history-item">
              <div className="history-header">
                <span className="history-type">
                  {entry.type === 'sos' ? '🆘 SOS Alert' : '📋 ' + entry.emergencyType}
                </span>
                <span className="history-time">{entry.timestamp}</span>
              </div>
              {entry.type === 'sos' && (
                <div className="history-details">
                  <p><strong>Status:</strong> {entry.message}</p>
                  <p><strong>Location:</strong> Lat: {entry.location.latitude}, Lon: {entry.location.longitude}</p>
                </div>
              )}
              {entry.type === 'report' && (
                <div className="history-details">
                  <p><strong>Name:</strong> {entry.name}</p>
                  <p><strong>Department:</strong> {entry.department}</p>
                  <p><strong>Description:</strong> {entry.description}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Main App Component
function App() {
  const [emergencyHistory, setEmergencyHistory] = useState([]);

  const handleEmergency = (emergencyData) => {
    setEmergencyHistory(prev => [emergencyData, ...prev]);
  };

  const handleReportSubmit = (report) => {
    const reportEntry = {
      ...report,
      type: 'report'
    };
    setEmergencyHistory(prev => [reportEntry, ...prev]);
  };

  return (
    <div className="App">
      <Header />
      
      <main className="main-content">
        <div className="container">
          <SOSButton onEmergency={handleEmergency} />
          <EmergencyContacts />
          <ReportForm onSubmit={handleReportSubmit} />
          <EmergencyHistory history={emergencyHistory} />
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2026 Smart Emergency Help System. Stay Safe!</p>
      </footer>
    </div>
  );
}

export default App;
