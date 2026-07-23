import React, { useState } from 'react';
import { useFrappeGetDocList, useFrappeCreateDoc } from 'frappe-react-sdk';

function QuickSessionModal({ isOpen, equipment, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    customer: '',
    game: '',
  });
  const [searchCustomer, setSearchCustomer] = useState('');
  const [searchGame, setSearchGame] = useState('');

  const { data: customers = [], error: customersError, isLoading: customersLoading } = useFrappeGetDocList('Customer Profile', {
    fields: ['name', 'customer_name', 'wallet_balance'],
  });

  const { data: games = [], error: gamesError, isLoading: gamesLoading } = useFrappeGetDocList('Game Library', {
    fields: ['name', 'game_name', 'platform'],
  });

  const { createDoc } = useFrappeCreateDoc();
  const dataError = customersError || gamesError;

  const filteredCustomers = customers.filter((c) =>
    c.customer_name?.toLowerCase().includes(searchCustomer.toLowerCase())
  );

  const filteredGames = games.filter(
    (g) => g.game_name?.toLowerCase().includes(searchGame.toLowerCase()) &&
    g.platform === equipment.equipment_type
  );

  const handleStartQuick = async () => {
    if (!formData.customer || !formData.game) {
      alert('Please select customer and game');
      return;
    }

    try {
      await createDoc('Game Session', {
        customer: formData.customer,
        equipment: equipment.name,
        game: formData.game,
        start_time: new Date().toISOString(),
        status: 'Running',
      });
      alert('Session started successfully!');
      onClose();
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to start session: ' + (error?.message || 'Unknown error'));
    }
  };

  if (!isOpen) return null;

  // Show error modal if data fetch failed
  if (dataError) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={onClose}>×</button>
          <h2>⚠️ Error Loading Data</h2>
          <p>{dataError?.message || 'Failed to load required data'}</p>
          <button onClick={onClose} style={{ padding: '10px 20px', marginTop: '20px' }}>Close</button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <h2>⚡ Quick Start Session</h2>
        <p className="modal-subtitle">Equipment: <strong>{equipment.equipment_name}</strong></p>

        {step === 1 && (
          <div className="modal-step">
            <h3>Select Customer</h3>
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
                    <p>₹{customer.wallet_balance?.toFixed(2)} wallet</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="modal-step">
            <h3>Select Game</h3>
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
                  <h4>{game.game_name}</h4>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="modal-buttons">
          {step === 2 && (
            <button className="btn-secondary" onClick={() => setStep(1)}>
              ← Back
            </button>
          )}
          {step === 1 && (
            <button
              className="btn-primary"
              onClick={() => setStep(2)}
              disabled={!formData.customer}
            >
              Next →
            </button>
          )}
          {step === 2 && (
            <button
              className="btn-primary"
              onClick={handleStartQuick}
              disabled={!formData.game}
            >
              🎮 Start Session
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuickSessionModal;
