import React, { useState, useEffect } from 'react';
import { useFrappeGetDocList, useFrappePostCall } from 'frappe-react-sdk';
import '../styles/LiveSessions.css';
import SessionCard from '../components/SessionCard';
import EndSessionModal from '../components/EndSessionModal';

function LiveSessions() {
  const [selectedSession, setSelectedSession] = useState(null);
  const [isEndModalOpen, setIsEndModalOpen] = useState(false);
  const [sessions, setSessions] = useState([]);

  // Fetch live sessions with real-time updates
  const { data: liveSessions = [], mutate, error, isLoading } = useFrappeGetDocList('Game Session', {
    filters: [['status', '=', 'Running']],
    fields: ['name', 'customer', 'customer_name', 'equipment', 'equipment_name', 'game', 'game_name', 'start_time', 'cost', 'hourly_rate', 'status'],
    realtime: true,
  });

  const { call: endSessionCall } = useFrappePostCall();

  // Update sessions and set auto-refresh
  useEffect(() => {
    setSessions(liveSessions);
    const interval = setInterval(() => {
      mutate();
    }, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, [liveSessions, mutate]);

  const handleEndSession = async (sessionName) => {
    try {
      await endSessionCall({
        method: 'game_cafe.game_cafe.doctype.game_session.game_session.end_session',
        args: { session_name: sessionName },
      });
      mutate();
      setIsEndModalOpen(false);
      alert('Session ended successfully!');
    } catch (error) {
      console.error('Error ending session:', error);
      alert('Failed to end session');
    }
  };

  const totalRevenue = sessions.reduce((sum, s) => sum + (s.cost || 0), 0);
  const avgDuration = sessions.length > 0 ? 
    (sessions.reduce((sum, s) => sum + (new Date() - new Date(s.start_time)), 0) / sessions.length / 3600000).toFixed(1) 
    : 0;

  return (
    <div className="live-sessions-container">
      <header className="page-header">
        <h1>⚡ Live Gaming Sessions</h1>
        <p>Real-time session management with live cost tracking</p>
      </header>

      {/* Summary Stats */}
      <div className="sessions-summary">
        <div className="summary-card">
          <h3>Active Sessions</h3>
          <p className="value">{sessions.length}</p>
        </div>
        <div className="summary-card">
          <h3>Total Revenue</h3>
          <p className="value">₹{totalRevenue.toFixed(2)}</p>
        </div>
        <div className="summary-card">
          <h3>Avg Duration</h3>
          <p className="value">{avgDuration}h</p>
        </div>
      </div>

      {/* Sessions Grid */}
      <div className="sessions-grid">
        {sessions.length === 0 ? (
          <div className="empty-state">
            <h2>No Active Sessions</h2>
            <p>All equipment is available. Start a new session to begin!</p>
          </div>
        ) : (
          sessions.map((session) => (
            <SessionCard
              key={session.name}
              session={session}
              onEnd={() => {
                setSelectedSession(session);
                setIsEndModalOpen(true);
              }}
            />
          ))
        )}
      </div>

      {/* End Session Modal */}
      {isEndModalOpen && selectedSession && (
        <EndSessionModal
          isOpen={isEndModalOpen}
          session={selectedSession}
          onConfirm={() => handleEndSession(selectedSession.name)}
          onCancel={() => {
            setIsEndModalOpen(false);
            setSelectedSession(null);
          }}
        />
      )}
    </div>
  );
}

export default LiveSessions;
