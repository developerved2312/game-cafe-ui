import React from 'react';

function MenuItem({ item, onAddToCart, isOutOfStock }) {
  return (
    <div className={`menu-item ${isOutOfStock ? 'out-of-stock' : ''}`}>
      <div className="menu-image">
        {item.image ? (
          <img src={item.image} alt={item.item_name} />
        ) : (
          <div className="placeholder-image">🍔</div>
        )}
      </div>

      <div className="menu-info">
        <h3>{item.item_name}</h3>
        <p className="description">{item.description || 'Delicious item'}</p>
      </div>

      <div className="menu-footer">
        <span className="price">₹{item.price}</span>
        <button
          className="btn-add-cart"
          onClick={() => onAddToCart(item)}
          disabled={isOutOfStock}
        >
          {isOutOfStock ? '❌ Out of Stock' : '+ Add'}
        </button>
      </div>
    </div>
  );
}

export default MenuItem;
