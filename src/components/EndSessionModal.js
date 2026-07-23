import React from 'react';

function EndSessionModal({ isOpen, session, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content small" onClick={(e) => e.stopPropagation()}>
        <h2>⏹️ End Session?</h2>
        
        <div className="confirmation-text">
          <p>Are you sure you want to end the session for <strong>{session.customer_name}</strong>?</p>
          <div className="session-summary">
            <div className="summary-item">
              <span>Equipment:</span>
              <strong>{session.equipment_name}</strong>
            </div>
            <div className="summary-item">
              <span>Game:</span>
              <strong>{session.game_name}</strong>
            </div>
            <div className="summary-item">
              <span>Current Cost:</span>
              <strong>₹{session.cost?.toFixed(2)}</strong>
            </div>
          </div>
        </div>

        <div className="modal-buttons">
          <button className="btn-secondary" onClick={onCancel}>
            ← Cancel
          </button>
          <button className="btn-danger" onClick={onConfirm}>
            ✓ End Session
          </button>
        </div>
      </div>
    </div>
  );
}

export default EndSessionModal;
