import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MetroDashboard from './pages/MetroDashboard';
import DataLiveFeed from './pages/DataLiveFeed';
import CanvasBuilder from './pages/CanvasBuilder';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MetroDashboard />} />
        <Route path="/live-feed" element={<DataLiveFeed />} />
        <Route path="/builder" element={<CanvasBuilder />} />
        {/* Fallback to Metro Dashboard */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
