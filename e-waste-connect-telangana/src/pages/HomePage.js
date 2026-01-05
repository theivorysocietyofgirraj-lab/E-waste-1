import React from 'react';
import { user } from '../data/mockData';

const HomePage = () => {
  return (
    <div>
      <h1>E-Waste Connect Telangana</h1>
      <p>This application helps users in Nizamabad, Telangana find nearby e-waste decomposers, view facilities, and manage e-waste pickup/drop appointments.</p>

      <div className="card">
        <h2>User Information (Mock Data)</h2>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Location:</strong> {user.city}, {user.state}</p>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h2>Future Features (Planned)</h2>
        <ul>
          <li>Real-time appointment scheduling</li>
          <li>Notifications and reminders</li>
          <li>Educational resources on e-waste</li>
        </ul>
      </div>
    </div>
  );
};

export default HomePage;
