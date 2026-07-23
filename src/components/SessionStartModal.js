import React, { useState } from 'react';
import { useFrappeGetDocList, useFrappeCreateDoc } from 'frappe-react-sdk';

function SessionStartModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    customer: '',
    equipment: '',
    game: '',
  });
  const [searchCustomer, setSearchCustomer] = useState('');
  const [searchGame, setSearchGame] = useState('');

  const { data: customers = [], error: customersError } = useFrappeGetDocList('Customer Profile', {
    fields: ['name', 'customer_name', 'wallet_balance'],
  });

  const { data: equipment = [], error: equipmentError } = useFrappeGetDocList('Gaming Equipment', {
    filters: [['status', '=', 'Available']],
    fields: ['name', 'equipment_name', 'equipment_type', 'hourly_rate'],
  });

  const { data: games = [], error: gamesError } = useFrappeGetDocList('Game Library', {
    fields: ['name', 'game_name', 'platform', 'multiplayer'],
  });

  const { createDoc } = useFrappeCreateDoc();
  const dataError = customersError || equipmentError || gamesError;

  const filteredCustomers = customers.filter((c) =>
    c.customer_name?.toLowerCase().includes(searchCustomer.toLowerCase())
  );

  const filteredGames = games.filter(
    (g) =>
      g.game_name?.toLowerCase().includes(searchGame.toLowerCase()) &&
      (formData.equipment
        ? equipment.find((e) => e.name === formData.equipment)?.equipment_type === g.platform
        : true)
  );

  const selectedEquipment = equipment.find((e) => e.name === formData.equipment);
  const selectedCustomer = customers.find((c) => c.name === formData.customer);

  const handleNext = () => {
    if (step < 4 && formData.customer && formData.equipment && formData.game) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleStartSession = async () => {
    try {
      await createDoc('Game Session', {
        customer: formData.customer,
        equipment: formData.equipment,
        game: formData.game,
        start_time: new Date().toISOString(),
        status: 'Running',
      });
      alert('Session started successfully!');
      onClose();
      setStep(1);
      setFormData({ customer: '', equipment: '', game: '' });
    } catch (error) {
      console.error('Error creating session:', error);
      alert('Failed to start session');
    }
  };

  if (!isOpen) return null;

  // Show error modal if data fetch failed
  if (dataError) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <span className="close" onClick={onClose}>&times;</span>
          <h2>⚠️ Error Loading Data</h2>
          <p>{dataError?.message || 'Failed to load required data for session'}</p>
          <button onClick={onClose} style={{ padding: '10px 20px', marginTop: '20px' }}>Close</button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <h2>🎮 Start New Gaming Session</h2>
        <div className="step-indicator">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`step ${s === step ? 'active' : ''} ${s < step ? 'completed' : ''}`}
            >
              {s}
            </div>
          ))}
        </div>

        {/* Step 1: Select Customer */}
        {step === 1 && (
          <div className="modal-step">
            <h3>Step 1: Select Customer</h3>
            <div className="search-box">
              <input
                type="text"
                placeholder="Search customer..."
                value={searchCustomer}
                onChange={(e) => setSearchCustomer(e.target.value)}
              />
            </div>
            <div className="options-list">
              {filteredCustomers.map((customer) => (
                <div
                  key={customer.name}
                  className={`option-item ${formData.customer === customer.name ? 'selected' : ''}`}
                  onClick={() => setFormData({ ...formData, customer: customer.name })}
                >
                  <div>
                    <h4>{customer.customer_name}</h4>
                    <p>Wallet: ₹{customer.wallet_balance?.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Select Equipment */}
        {step === 2 && (
          <div className="modal-step">
            <h3>Step 2: Select Equipment</h3>
            <div className="options-list">
              {equipment.map((item) => (
                <div
                  key={item.name}
                  className={`option-item ${formData.equipment === item.name ? 'selected' : ''}`}
                  onClick={() => setFormData({ ...formData, equipment: item.name })}
                >
                  <div>
                    <h4>{item.equipment_name}</h4>
                    <p>{item.equipment_type} | ₹{item.hourly_rate}/hour</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Select Game */}
        {step === 3 && (
          <div className="modal-step">
            <h3>Step 3: Select Game</h3>
            <div className="search-box">
              <input
                type="text"
                placeholder="Search game..."
                value={searchGame}
                onChange={(e) => setSearchGame(e.target.value)}
              />
            </div>
            <div className="options-list">
              {filteredGames.map((game) => (
                <div
                  key={game.name}
                  className={`option-item ${formData.game === game.name ? 'selected' : ''}`}
                  onClick={() => setFormData({ ...formData, game: game.name })}
                >
                  <div>
                    <h4>{game.game_name}</h4>
                    <p>{game.platform} {game.multiplayer ? '👥 Multiplayer' : ''}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Confirm */}
        {step === 4 && (
          <div className="modal-step">
            <h3>Step 4: Confirm Session</h3>
            <div className="confirmation-summary">
              <div className="summary-item">
                <span>Customer:</span>
                <strong>{selectedCustomer?.customer_name}</strong>
              </div>
              <div className="summary-item">
                <span>Equipment:</span>
                <strong>{selectedEquipment?.equipment_name}</strong>
              </div>
              <div className="summary-item">
                <span>Game:</span>
                <strong>{games.find((g) => g.name === formData.game)?.game_name}</strong>
              </div>
              <div className="summary-item">
                <span>Hourly Rate:</span>
                <strong>₹{selectedEquipment?.hourly_rate}</strong>
              </div>
            </div>
          </div>
        )}

        <div className="modal-buttons">
          {step > 1 && (
            <button className="btn-secondary" onClick={handleBack}>
              ← Back
            </button>
          )}
          {step < 4 && (
            <button className="btn-primary" onClick={handleNext} disabled={!formData.customer || !formData.equipment || !formData.game}>
              Next →
            </button>
          )}
          {step === 4 && (
            <button className="btn-primary" onClick={handleStartSession}>
              🎮 Start Session
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default SessionStartModal;
