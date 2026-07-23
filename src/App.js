import React, { useState } from 'react';
import { FrappeProvider } from 'frappe-react-sdk';
import './App.css';
import Dashboard from './pages/Dashboard';
import LiveSessions from './pages/LiveSessions';
import EquipmentStatus from './pages/EquipmentStatus';
import CafePOS from './pages/CafePOS';
import Leaderboard from './pages/Leaderboard';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const FRAPPE_URL = process.env.REACT_APP_FRAPPE_URL || 'http://gamecafe.local:8000';

  return (
    <FrappeProvider url={FRAPPE_URL}>
      <div className="app-container">
        {/* Sidebar Navigation */}
        <nav className="sidebar">
          <div className="logo-section">
            <div className="logo">🎮</div>
            <h1>GameCafé</h1>
          </div>
          
          <ul className="nav-menu">
            <li>
              <button
                className={`nav-item ${currentPage === 'dashboard' ? 'active' : ''}`}
                onClick={() => setCurrentPage('dashboard')}
              >
                <span className="icon">📊</span>
                <span>Dashboard</span>
              </button>
            </li>
            <li>
              <button
                className={`nav-item ${currentPage === 'live-sessions' ? 'active' : ''}`}
                onClick={() => setCurrentPage('live-sessions')}
              >
                <span className="icon">⚡</span>
                <span>Live Sessions</span>
              </button>
            </li>
            <li>
              <button
                className={`nav-item ${currentPage === 'equipment' ? 'active' : ''}`}
                onClick={() => setCurrentPage('equipment')}
              >
                <span className="icon">🖥️</span>
                <span>Equipment</span>
              </button>
            </li>
            <li>
              <button
                className={`nav-item ${currentPage === 'cafe-pos' ? 'active' : ''}`}
                onClick={() => setCurrentPage('cafe-pos')}
              >
                <span className="icon">🍔</span>
                <span>Cafe POS</span>
              </button>
            </li>
            <li>
              <button
                className={`nav-item ${currentPage === 'leaderboard' ? 'active' : ''}`}
                onClick={() => setCurrentPage('leaderboard')}
              >
                <span className="icon">🏆</span>
                <span>Leaderboard</span>
              </button>
            </li>
          </ul>
        </nav>

        {/* Main Content */}
        <main className="main-content">
          {currentPage === 'dashboard' && <Dashboard setCurrentPage={setCurrentPage} />}
          {currentPage === 'live-sessions' && <LiveSessions />}
          {currentPage === 'equipment' && <EquipmentStatus setCurrentPage={setCurrentPage} />}
          {currentPage === 'cafe-pos' && <CafePOS />}
          {currentPage === 'leaderboard' && <Leaderboard />}
        </main>
      </div>
    </FrappeProvider>
  );
}

export default App;
