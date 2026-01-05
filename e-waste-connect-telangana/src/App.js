import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import DecomposersPage from './pages/DecomposersPage';
import FacilitiesPage from './pages/FacilitiesPage';
import AppointmentsPage from './pages/AppointmentsPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/decomposers" element={<DecomposersPage />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
