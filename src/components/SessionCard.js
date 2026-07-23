import React, { useState, useEffect } from 'react';

function SessionCard({ session, onEnd }) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const start = new Date(session.start_time);
      const diff = (now - start) / 1000; // seconds
      setElapsed(diff);
    }, 1000);
    return () => clearInterval(interval);
  }, [session]);

  const hours = Math.floor(elapsed / 3600);
  const minutes = Math.floor((elapsed % 3600) / 60);
  const seconds = Math.floor(elapsed % 60);

  const formattedTime = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className="session-card">
      <div className="session-card-header">
        <h3>{session.customer_name}</h3>
        <span className="session-status">🔴 Live</span>
      </div>

      <div className="session-card-body">
        <div className="session-detail">
          <span className="label">Equipment:</span>
          <span className="value">{session.equipment_name}</span>
        </div>
        <div className="session-detail">
          <span className="label">Game:</span>
          <span className="value">{session.game_name}</span>
        </div>
        <div className="session-detail time">
          <span className="label">Duration:</span>
          <span className="value timer">{formattedTime}</span>
        </div>
        <div className="session-detail cost">
          <span className="label">Cost:</span>
          <span className="value">₹{session.cost?.toFixed(2)}</span>
        </div>
      </div>

      <button className="btn-end-session" onClick={onEnd}>
        ⏹️ End Session
      </button>
    </div>
  );
}

export default SessionCard;
