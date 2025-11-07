import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import RegionalDashboardPage from './pages/RegionalDashboardPage';
import ProvinceDetailPage from './pages/ProvinceDetailPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<RegionalDashboardPage />} />
          <Route path="/province/:provinceId" element={<ProvinceDetailPage />} />
          <Route path="/map" element={<div className="p-8">Map page coming soon...</div>} />
          <Route path="/about" element={<div className="p-8">About page coming soon...</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
