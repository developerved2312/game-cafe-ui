import React from 'react';

function Cart({ items, total, onUpdateQuantity, onRemoveItem, selectedCustomer, onCustomerChange, customers, onCheckout }) {
  return (
    <div className="cart-sidebar">
      <h2>🛒 Cart</h2>

      {/* Customer Selector */}
      <div className="customer-selector">
        <label>Customer (Optional)</label>
        <select
          value={selectedCustomer?.name || ''}
          onChange={(e) => {
            const customer = customers.find((c) => c.name === e.target.value);
            onCustomerChange(customer);
          }}
        >
          <option value="">Select customer...</option>
          {customers.map((customer) => (
            <option key={customer.name} value={customer.name}>
              {customer.customer_name}
            </option>
          ))}
        </select>
        {selectedCustomer && (
          <p className="wallet-info">
            Wallet: ₹{selectedCustomer.wallet_balance?.toFixed(2)}
          </p>
        )}
      </div>

      {/* Cart Items */}
      <div className="cart-items">
        {items.length === 0 ? (
          <div className="empty-cart">
            <p>🛒 Your cart is empty</p>
          </div>
        ) : (
          <div className="items-list">
            {items.map((item) => (
              <div key={item.name} className="cart-item">
                <div className="item-details">
                  <h4>{item.item_name}</h4>
                  <p className="item-price">₹{item.price}</p>
                </div>

                <div className="item-controls">
                  <div className="qty-control">
                    <button onClick={() => onUpdateQuantity(item.name, item.qty - 1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => onUpdateQuantity(item.name, item.qty + 1)}>+</button>
                  </div>
                  <p className="item-subtotal">₹{(item.price * item.qty).toFixed(2)}</p>
                </div>

                <button
                  className="btn-remove"
                  onClick={() => onRemoveItem(item.name)}
                  title="Remove item"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cart Total */}
      <div className="cart-total">
        <div className="total-row">
          <span>Subtotal:</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
        {selectedCustomer?.membership_type && (
          <div className="discount-info">
            <p>Member Discount: {['Regular', 'Silver', 'Gold', 'Platinum'].includes(selectedCustomer.membership_type) ? '✓' : ''}</p>
          </div>
        )}
        <div className="total-final">
          <span>Total:</span>
          <span className="final-amount">₹{total.toFixed(2)}</span>
        </div>
      </div>

      {/* Checkout Button */}
      <button
        className="btn-checkout"
        onClick={onCheckout}
        disabled={items.length === 0}
      >
        💳 Checkout
      </button>
    </div>
  );
}

export default Cart;
