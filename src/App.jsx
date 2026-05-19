import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import ReportIssue from './pages/ReportIssue';
import AdminPanel from './pages/AdminPanel';
import Budget from './pages/Budget';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/report" element={<ReportIssue />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/budget" element={<Budget />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
