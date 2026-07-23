import React from 'react';

function ActionButton({ label, icon, onClick, color }) {
  return (
    <button className="action-button" onClick={onClick} style={{ borderColor: color }}>
      <span className="action-icon">{icon}</span>
      <span className="action-label">{label}</span>
    </button>
  );
}

export default ActionButton;
