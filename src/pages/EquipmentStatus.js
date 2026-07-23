import React, { useState, useMemo } from 'react';
import { useFrappeGetDocList } from 'frappe-react-sdk';
import '../styles/EquipmentStatus.css';
import EquipmentCard from '../components/EquipmentCard';
import QuickSessionModal from '../components/QuickSessionModal';

function EquipmentStatus({ setCurrentPage }) {
  const [filterType, setFilterType] = useState('All');
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [isQuickStartOpen, setIsQuickStartOpen] = useState(false);

  // Fetch equipment
  const { data: equipment = [], error, isLoading } = useFrappeGetDocList('Gaming Equipment', {
    fields: ['name', 'equipment_name', 'equipment_type', 'status', 'hourly_rate', 'cpu', 'gpu', 'ram'],
    realtime: true,
  });

  // Filter equipment
  const filteredEquipment = useMemo(() => {
    return filterType === 'All'
      ? equipment
      : equipment.filter((e) => e.equipment_type === filterType);
  }, [equipment, filterType]);

  const getStatusBadgeColor = (status) => {
    const colors = {
      Available: '#22C55E',
      InUse: '#3B82F6',
      Maintenance: '#F59E0B',
      OutOfOrder: '#EF4444',
    };
    return colors[status] || '#6B7280';
  };

  const equipmentTypes = ['All', 'PC', 'PS5', 'Xbox', 'VR'];

  return (
    <div className="equipment-status-container">
      <header className="page-header">
        <h1>🖥️ Equipment Status</h1>
        <p>Monitor and manage all gaming equipment</p>
      </header>

      {error && (
        <div style={{ padding: '20px', color: '#ef4444', backgroundColor: '#fee2e2', borderRadius: '8px', margin: '20px' }}>
          <p>⚠️ Failed to load equipment: {error?.message || 'Unknown error'}</p>
          <p style={{ fontSize: '12px', marginTop: '8px' }}>Check console for details. Verify Frappe server is running and accessible.</p>
        </div>
      )}

      {isLoading && !error && (
        <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
          📦 Loading equipment...
        </div>
      )}

      {!isLoading && !error && equipment.length === 0 && (
        <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
          ℹ️ No equipment found
        </div>
      )}

      {/* Filter Tabs */}
      <div className="filter-tabs">
        {equipmentTypes.map((type) => (
          <button
            key={type}
            className={`filter-tab ${filterType === type ? 'active' : ''}`}
            onClick={() => setFilterType(type)}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Equipment Grid */}
      <div className="equipment-grid">
        {filteredEquipment.length === 0 ? (
          <div className="empty-state">
            <h2>No equipment found</h2>
            <p>No {filterType} equipment available in the system.</p>
          </div>
        ) : (
          filteredEquipment.map((item) => (
            <EquipmentCard
              key={item.name}
              equipment={item}
              statusColor={getStatusBadgeColor(item.status)}
              onQuickStart={() => {
                setSelectedEquipment(item);
                setIsQuickStartOpen(true);
              }}
            />
          ))
        )}
      </div>

      {/* Quick Session Modal */}
      {isQuickStartOpen && selectedEquipment && (
        <QuickSessionModal
          isOpen={isQuickStartOpen}
          equipment={selectedEquipment}
          onClose={() => {
            setIsQuickStartOpen(false);
            setSelectedEquipment(null);
          }}
        />
      )}
    </div>
  );
}

export default EquipmentStatus;
