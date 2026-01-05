import React, { useState, useEffect } from 'react';
import { appointments as initialAppointments, decomposers } from '../data/mockData';

// Helper function to safely normalize date strings
const normalizeDate = (dateString) => {
  if (!dateString) return null;
  // Handles 'YYYY-MM-DD', 'DD/MM/YYYY', and ISO 8601 formats
  let date;
  if (/^\d{4}-\d{2}-\d{2}/.test(dateString)) {
    date = new Date(dateString);
  } else if (/^\d{2}\/\d{2}\/\d{4}/.test(dateString)) {
    const [day, month, year] = dateString.split('/');
    date = new Date(`${year}-${month}-${day}`);
  } else {
    // Fallback for other formats like ISO 8601
    date = new Date(dateString);
  }
  // Return null for invalid dates
  return isNaN(date.getTime()) ? null : date;
};

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [filteredAppointments, setFilteredAppointments] = useState(appointments);

  // State for filters
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [decomposerType, setDecomposerType] = useState('all');

  // State for the new appointment form
  const [newAppointment, setNewAppointment] = useState({
    decomposerId: decomposers[0]?.id || '',
    wasteCategory: '',
    date: '',
  });

  const decomposerMap = decomposers.reduce((acc, decomposer) => {
    acc[decomposer.id] = { name: decomposer.name, type: decomposer.type };
    return acc;
  }, {});

  useEffect(() => {
    let result = appointments;

    // Filter by decomposer type
    if (decomposerType !== 'all') {
      result = result.filter(appt => appt.type === decomposerType);
    }

    // Filter by date range
    const start = startDate ? new Date(startDate) : null;
    const end = endDate ? new Date(endDate) : null;

    if (start || end) {
      result = result.filter(appt => {
        const apptDate = normalizeDate(appt.date);
        if (!apptDate) return false; // Exclude appointments with invalid dates
        if (start && apptDate < start) return false;
        if (end && apptDate > end) return false;
        return true;
      });
    }

    setFilteredAppointments(result);
  }, [startDate, endDate, decomposerType, appointments]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAppointment(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!newAppointment.decomposerId || !newAppointment.wasteCategory || !newAppointment.date) {
      alert('Please fill out all fields.');
      return;
    }
    const newId = `appt_${Date.now()}`;
    const decomposer = decomposers.find(d => d.id === newAppointment.decomposerId);

    setAppointments(prev => [
      ...prev,
      {
        id: newId,
        ...newAppointment,
        type: decomposer?.type || 'formal', // Default type
        status: 'Scheduled',
      },
    ]);
    // Reset form
    setNewAppointment({ decomposerId: decomposers[0]?.id || '', wasteCategory: '', date: '' });
  };

  return (
    <div>
      <h1>Manage Appointments</h1>
      <p><i>Demo Data - Updates are stored in local state and will reset on page refresh.</i></p>

      {/* Form for adding a new appointment */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <h2>Schedule New Appointment</h2>
        <form onSubmit={handleFormSubmit}>
          <select name="decomposerId" value={newAppointment.decomposerId} onChange={handleInputChange}>
            {decomposers.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
          <input
            type="text"
            name="wasteCategory"
            placeholder="Waste Category (e.g., Laptops)"
            value={newAppointment.wasteCategory}
            onChange={handleInputChange}
            style={{ margin: '0 10px' }}
          />
          <input
            type="date"
            name="date"
            value={newAppointment.date}
            onChange={handleInputChange}
          />
          <button type="submit" style={{ marginLeft: '10px' }}>Add Appointment</button>
        </form>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <h2>Filter Appointments</h2>
        <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
        <span style={{ margin: '0 10px' }}>to</span>
        <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
        <select value={decomposerType} onChange={e => setDecomposerType(e.target.value)} style={{ marginLeft: '10px' }}>
          <option value="all">All Types</option>
          <option value="formal">Formal</option>
          <option value="informal">Informal</option>
        </select>
      </div>

      {/* Appointments Table */}
      {filteredAppointments.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Decomposer</th>
              <th>Type</th>
              <th>Date</th>
              <th>Waste Category</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppointments.map(appt => (
              <tr key={appt.id}>
                <td>{decomposerMap[appt.decomposerId]?.name || 'N/A'}</td>
                <td>{appt.type}</td>
                <td>{normalizeDate(appt.date)?.toLocaleDateString() || 'Invalid Date'}</td>
                <td>{appt.wasteCategory}</td>
                <td>{appt.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No appointments match the selected filters.</p>
      )}
    </div>
  );
};

export default AppointmentsPage;
