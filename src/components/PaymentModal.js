import React, { useState } from 'react';

function PaymentModal({ isOpen, totalAmount, customerWallet, onPayment, onClose }) {
  const [paymentMethod, setPaymentMethod] = useState('Cash');

  if (!isOpen) return null;

  const canPayWithWallet = customerWallet !== undefined && customerWallet >= totalAmount;

  const handlePayment = () => {
    if (paymentMethod === 'Wallet' && !canPayWithWallet) {
      alert('Insufficient wallet balance!');
      return;
    }
    onPayment(paymentMethod);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content small" onClick={(e) => e.stopPropagation()}>
        <h2>💳 Select Payment Method</h2>

        <div className="payment-total">
          <p className="total-label">Total Amount:</p>
          <p className="total-amount">₹{totalAmount.toFixed(2)}</p>
        </div>

        <div className="payment-methods">
          {['Cash', 'UPI', 'Card', 'Wallet'].map((method) => {
            const isDisabled = method === 'Wallet' && !canPayWithWallet;
            return (
              <label key={method} className={`payment-option ${isDisabled ? 'disabled' : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  disabled={isDisabled}
                />
                <span className="radio-label">
                  {method === 'Cash' && '💵'} {method === 'UPI' && '📱'} {method === 'Card' && '💳'} {method === 'Wallet' && '💎'} {method}
                </span>
                {method === 'Wallet' && customerWallet !== undefined && (
                  <span className="wallet-balance">
                    {canPayWithWallet
                      ? `(Balance: ₹${customerWallet.toFixed(2)})`
                      : `(Insufficient: ₹${customerWallet.toFixed(2)})`}
                  </span>
                )}
              </label>
            );
          })}
        </div>

        <div className="modal-buttons">
          <button className="btn-secondary" onClick={onClose}>
            ✕ Cancel
          </button>
          <button className="btn-primary" onClick={handlePayment}>
            ✓ Confirm Payment
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaymentModal;
