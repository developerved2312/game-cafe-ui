import React, { useState, useMemo } from 'react';
import { useFrappeGetDocList, useFrappeCreateDoc } from 'frappe-react-sdk';
import '../styles/CafePOS.css';
import MenuItem from '../components/MenuItem';
import Cart from '../components/Cart';
import PaymentModal from '../components/PaymentModal';

function CafePOS() {
  const [cart, setCart] = useState([]);
  const [filterCategory, setFilterCategory] = useState('All');
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // Fetch menu items
  const { data: menuItems = [] } = useFrappeGetDocList('Cafe Items', {
    fields: ['name', 'item_name', 'category', 'price', 'stock_qty', 'is_available', 'image', 'description'],
  });

  // Fetch customers
  const { data: customers = [] } = useFrappeGetDocList('Customer Profile', {
    fields: ['name', 'customer_name', 'wallet_balance', 'membership_type'],
  });

  const { createDoc } = useFrappeCreateDoc();

  // Filter items
  const filteredItems = useMemo(() => {
    return filterCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === filterCategory);
  }, [menuItems, filterCategory]);

  const handleAddToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.name === item.name);
      if (existing) {
        return prev.map((c) =>
          c.name === item.name ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const handleRemoveFromCart = (itemName) => {
    setCart((prev) => prev.filter((item) => item.name !== itemName));
  };

  const handleUpdateQuantity = (itemName, qty) => {
    if (qty <= 0) {
      handleRemoveFromCart(itemName);
    } else {
      setCart((prev) =>
        prev.map((item) => (item.name === itemName ? { ...item, qty } : item))
      );
    }
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = async (paymentMethod) => {
    try {
      const items = cart.map((item) => ({
        item: item.name,
        item_name: item.item_name,
        qty: item.qty,
        rate: item.price,
      }));

      const order = await createDoc('Cafe Order', {
        customer: selectedCustomer?.name,
        order_date: new Date().toISOString(),
        items,
        total_amount: totalAmount,
        payment_method: paymentMethod,
        payment_status: paymentMethod === 'Wallet' ? 'Pending' : 'Paid',
      });

      alert(`Order created: ${order.name}`);
      setCart([]);
      setIsPaymentOpen(false);
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Failed to create order');
    }
  };

  const categories = ['All', 'Snacks', 'Drinks', 'Combo'];

  return (
    <div className="cafe-pos-container">
      <div className="pos-left">
        <header className="page-header">
          <h1>🍔 Cafe POS</h1>
          <p>Manage food and beverage orders</p>
        </header>

        {/* Category Tabs */}
        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-tab ${filterCategory === cat ? 'active' : ''}`}
              onClick={() => setFilterCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="menu-grid">
          {filteredItems.length === 0 ? (
            <div className="empty-state">
              <p>No items in this category</p>
            </div>
          ) : (
            filteredItems.map((item) => (
              <MenuItem
                key={item.name}
                item={item}
                onAddToCart={handleAddToCart}
                isOutOfStock={!item.is_available || item.stock_qty <= 0}
              />
            ))
          )}
        </div>
      </div>

      {/* Cart Sidebar */}
      <div className="pos-right">
        <Cart
          items={cart}
          total={totalAmount}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveFromCart}
          selectedCustomer={selectedCustomer}
          onCustomerChange={setSelectedCustomer}
          customers={customers}
          onCheckout={() => setIsPaymentOpen(true)}
        />
      </div>

      {/* Payment Modal */}
      {isPaymentOpen && (
        <PaymentModal
          isOpen={isPaymentOpen}
          totalAmount={totalAmount}
          customerWallet={selectedCustomer?.wallet_balance}
          onPayment={handleCheckout}
          onClose={() => setIsPaymentOpen(false)}
        />
      )}
    </div>
  );
}

export default CafePOS;
