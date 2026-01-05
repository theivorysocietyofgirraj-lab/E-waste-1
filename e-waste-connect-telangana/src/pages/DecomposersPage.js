import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { user, decomposers } from '../data/mockData';

const DecomposersPage = () => {
  const [filter, setFilter] = useState('all');
  const [filteredDecomposers, setFilteredDecomposers] = useState(decomposers);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (filter === 'all') {
      setFilteredDecomposers(decomposers);
    } else {
      const filtered = decomposers.filter(d => d.type === filter);
      setFilteredDecomposers(filtered);
    }
  }, [filter]);

  const userPosition = user.location ? [user.location.lat, user.location.lon] : null;
  const mapCenter = userPosition || [18.6731, 78.1002];

  return (
    <div>
      <h1>Nearby E-Waste Decomposers</h1>
      <div className="card" style={{ marginBottom: '20px' }}>
        <h2>Filter by Type</h2>
        <button onClick={() => setFilter('all')} disabled={filter === 'all'}>All</button>
        <button onClick={() => setFilter('formal')} disabled={filter === 'formal'} style={{ marginLeft: '10px' }}>Formal</button>
        <button onClick={() => setFilter('informal')} disabled={filter === 'informal'} style={{ marginLeft: '10px' }}>Informal</button>
      </div>

      <div className="card">
        {isClient ? (
          <MapContainer center={mapCenter} zoom={14} scrollWheelZoom={false} style={{ height: '500px', width: '100%' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {userPosition && (
              <Marker position={userPosition}>
                <Popup>
                  <strong>Your Location ({user.name})</strong>
                </Popup>
              </Marker>
            )}
            {filteredDecomposers.map(decomposer => (
              decomposer.lat && decomposer.lon && (
                <Marker key={decomposer.id} position={[decomposer.lat, decomposer.lon]}>
                  <Popup>
                    <strong>{decomposer.name}</strong><br />
                    Type: {decomposer.type}<br />
                    Rating: {decomposer.rating}
                  </Popup>
                </Marker>
              )
            ))}
          </MapContainer>
        ) : (
          <div>Loading map...</div>
        )}
      </div>
    </div>
  );
};

export default DecomposersPage;
