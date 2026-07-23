import React from 'react';

function EquipmentCard({ equipment, statusColor, onQuickStart }) {
  const getEquipmentIcon = (type) => {
    const icons = {
      PC: '🖥️',
      PS5: '🎮',
      Xbox: '🎯',
      VR: '🥽',
    };
    return icons[type] || '⚙️';
  };

  const getStatusLabel = (status) => {
    const labels = {
      Available: '✓ Available',
      InUse: '🔴 In Use',
      Maintenance: '🔧 Maintenance',
      OutOfOrder: '❌ Out of Order',
    };
    return labels[status] || status;
  };

  return (
    <div className="equipment-card">
      <div className="equipment-header">
        <div className="equipment-icon">{getEquipmentIcon(equipment.equipment_type)}</div>
        <div className="equipment-status" style={{ backgroundColor: statusColor }}>
          {getStatusLabel(equipment.status)}
        </div>
      </div>

      <div className="equipment-body">
        <h3>{equipment.equipment_name}</h3>
        <p className="equipment-type">{equipment.equipment_type}</p>

        {equipment.status === 'Available' && (
          <>
            <div className="equipment-specs">
              {equipment.cpu && <span className="spec">CPU: {equipment.cpu}</span>}
              {equipment.gpu && <span className="spec">GPU: {equipment.gpu}</span>}
              {equipment.ram && <span className="spec">RAM: {equipment.ram}GB</span>}
            </div>

            <div className="equipment-rate">
              <span className="label">Hourly Rate:</span>
              <span className="rate">₹{equipment.hourly_rate}/hr</span>
            </div>

            <button className="btn-quick-start" onClick={onQuickStart}>
              ⚡ Quick Start
            </button>
          </>
        )}

        {equipment.status !== 'Available' && (
          <div className="unavailable-notice">
            <p>This equipment is currently {equipment.status.toLowerCase()}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default EquipmentCard;
