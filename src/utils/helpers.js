// Utility functions for GameCafé

// Format currency
export const formatCurrency = (amount) => {
  return `₹${parseFloat(amount).toFixed(2)}`;
};

// Format time duration
export const formatDuration = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(
    2,
    '0'
  )}:${String(secs).padStart(2, '0')}`;
};

// Get membership badge
export const getMembershipBadge = (type) => {
  const badges = {
    Regular: '⭐',
    Silver: '💎',
    Gold: '💰',
    Platinum: '👑',
  };
  return badges[type] || '⭐';
};

// Get membership discount percentage
export const getMembershipDiscount = (type) => {
  const discounts = {
    Regular: 0,
    Silver: 5,
    Gold: 10,
    Platinum: 15,
  };
  return discounts[type] || 0;
};

// Calculate session cost
export const calculateSessionCost = (startTime, endTime, hourlyRate) => {
  if (!startTime || !endTime) return 0;
  const durationMs = new Date(endTime) - new Date(startTime);
  const durationHours = durationMs / (1000 * 60 * 60);
  return durationHours * hourlyRate;
};

// Format date time
export const formatDateTime = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleString('en-IN');
};

// Validate email
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate phone
export const validatePhone = (phone) => {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone);
};

// Get equipment status color
export const getStatusColor = (status) => {
  const colors = {
    Available: '#22C55E',
    InUse: '#3B82F6',
    Maintenance: '#F59E0B',
    OutOfOrder: '#EF4444',
  };
  return colors[status] || '#6B7280';
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Throttle function
export const throttle = (func, limit) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// Generate random ID
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Check if dark mode is enabled
export const isDarkMode = () => {
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
};
