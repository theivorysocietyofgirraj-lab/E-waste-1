import React from 'react';
import { facilities, decomposers } from '../data/mockData';

const FacilitiesPage = () => {
  // Create a map of decomposer IDs to names for easy lookup
  const decomposerMap = decomposers.reduce((acc, decomposer) => {
    acc[decomposer.id] = decomposer.name;
    return acc;
  }, {});

  return (
    <div>
      <h1>E-Waste Facilities in Nizamabad</h1>
      {facilities.length > 0 ? (
        <div className="card-list">
          {facilities.map(facility => (
            <div key={facility.id} className="card">
              <h2>{facility.name}</h2>
              <p><strong>Address:</strong> {facility.address}</p>
              <p><strong>Linked Decomposer:</strong> {decomposerMap[facility.decomposerId] || 'N/A'}</p>
              <p><strong>Processing Capacity:</strong> {facility.capacityKgPerDay} kg/day</p>
              <p><strong>Status:</strong> <span style={{ color: facility.verified ? 'green' : 'red' }}>{facility.verified ? 'Verified' : 'Unverified'}</span></p>
            </div>
          ))}
        </div>
      ) : (
        <p>No facilities data available.</p>
      )}
    </div>
  );
};

export default FacilitiesPage;
