import React, { useState, useEffect } from 'react';
import { useFrappeGetDocList } from 'frappe-react-sdk';
import '../styles/Dashboard.css';
import StatCard from '../components/StatCard';
import MiniLeaderboard from '../components/MiniLeaderboard';
import ActionButton from '../components/ActionButton';
import SessionStartModal from '../components/SessionStartModal';

function Dashboard({ setCurrentPage }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [stats, setStats] = useState({
    activeSessions: 0,
    revenueToday: 0,
    membersOnline: 0,
    equipmentBusyPercent: 0,
  });

  // Fetch live sessions
  const { data: liveSessions = [], error: sessionsError, isLoading: sessionsLoading } = useFrappeGetDocList('Game Session', {
    filters: [['status', '=', 'Running']],
    fields: ['name', 'customer', 'equipment', 'cost', 'start_time'],
    realtime: true,
  });

  // Fetch equipment
  const { data: equipment = [], error: equipmentError, isLoading: equipmentLoading } = useFrappeGetDocList('Gaming Equipment', {
    fields: ['name', 'status'],
  });

  const hasError = sessionsError || equipmentError;
  const isLoading = sessionsLoading || equipmentLoading;

  // Calculate stats
  useEffect(() => {
    const busyEquipment = equipment.filter((e) => e.status === 'InUse').length;
    const busyPercent = equipment.length > 0 ? Math.round((busyEquipment / equipment.length) * 100) : 0;
    const totalCost = liveSessions.reduce((sum, session) => sum + (session.cost || 0), 0);

    setStats({
      activeSessions: liveSessions.length,
      revenueToday: totalCost,
      membersOnline: liveSessions.length,
      equipmentBusyPercent: busyPercent,
    });
  }, [liveSessions, equipment]);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Welcome to GameCafé! 🎮</h1>
        <p>Manage your gaming cafe with gamification</p>
      </header>

      {/* Stats Cards */}
      <div className="stats-grid">
        <StatCard
          title="Active Sessions"
          value={stats.activeSessions}
          icon="⚡"
          color="#7C3AED"
        />
        <StatCard
          title="Revenue Today"
          value={`₹${stats.revenueToday.toFixed(2)}`}
          icon="💰"
          color="#22C55E"
        />
        <StatCard
          title="Members Online"
          value={stats.membersOnline}
          icon="👥"
          color="#3B82F6"
        />
        <StatCard
          title="Equipment Busy"
          value={`${stats.equipmentBusyPercent}%`}
          icon="🖥️"
          color="#F59E0B"
        />
      </div>

      {/* Quick Actions */}
      <section className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <ActionButton
            label="Start Session"
            icon="🎮"
            onClick={() => setIsModalOpen(true)}
            color="#7C3AED"
          />
          <ActionButton
            label="New Order"
            icon="🍔"
            onClick={() => setCurrentPage('cafe-pos')}
            color="#22C55E"
          />
          <ActionButton
            label="View Leaderboard"
            icon="🏆"
            onClick={() => setCurrentPage('leaderboard')}
            color="#F59E0B"
          />
          <ActionButton
            label="Equipment Status"
            icon="🖥️"
            onClick={() => setCurrentPage('equipment')}
            color="#3B82F6"
          />
        </div>
      </section>

      {/* Mini Leaderboard */}
      <section className="mini-leaderboard-section">
        <h2>Top 5 Players This Week 🏅</h2>
        <MiniLeaderboard />
      </section>

      {/* Active Sessions Summary */}
      <section className="active-sessions-summary">
        <h2>Active Gaming Sessions</h2>
        <div className="sessions-list">
          {liveSessions.length === 0 ? (
            <div className="empty-state">
              <p>No active sessions. Start one now! 🚀</p>
            </div>
          ) : (
            liveSessions.slice(0, 5).map((session) => (
              <div key={session.name} className="session-item">
                <div className="session-info">
                  <h3>{session.customer}</h3>
                  <p>{session.equipment} | 💵 ₹{session.cost?.toFixed(2)}</p>
                </div>
                <div className="session-time">
                  {new Date(session.start_time).toLocaleTimeString()}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Modal */}
      {isModalOpen && (
        <SessionStartModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}

export default Dashboard;
