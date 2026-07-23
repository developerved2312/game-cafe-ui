// Configuration for GameCafé Frontend

const config = {
  // Frappe Server Configuration
  frappe: {
    url: process.env.REACT_APP_FRAPPE_URL || 'http://localhost:8000',
    apiEndpoint: '/api/resource',
    methodEndpoint: '/api/method',
  },

  // App Configuration
  app: {
    name: 'GameCafé',
    version: '1.0.0',
    description: 'Gamified Game Cafe Management System',
  },

  // Feature Flags
  features: {
    enableLeaderboard: true,
    enableAchievements: true,
    enableWallet: true,
    enableMemberships: true,
    enableNotifications: true,
  },

  // UI Configuration
  ui: {
    itemsPerPage: 10,
    refreshInterval: 30000, // 30 seconds
    animationDuration: 300, // ms
    toastDuration: 3000, // ms
  },

  // Membership Tiers
  memberships: {
    Regular: {
      discount: 0,
      color: '#6B7280',
      badge: '⭐',
    },
    Silver: {
      discount: 5,
      color: '#C0C0C0',
      badge: '💎',
    },
    Gold: {
      discount: 10,
      color: '#FFD700',
      badge: '💰',
    },
    Platinum: {
      discount: 15,
      color: '#7C3AED',
      badge: '👑',
    },
  },

  // Equipment Types
  equipmentTypes: ['PC', 'PS5', 'Xbox', 'VR'],

  // Status Colors
  statusColors: {
    Available: '#22C55E',
    InUse: '#3B82F6',
    Maintenance: '#F59E0B',
    OutOfOrder: '#EF4444',
  },

  // Category Colors
  categoryColors: {
    Snacks: '#FF6B6B',
    Drinks: '#4ECDC4',
    Combo: '#FFE66D',
  },

  // API Endpoints
  endpoints: {
    gameSessions: '/api/resource/Game%20Session',
    equipment: '/api/resource/Gaming%20Equipment',
    games: '/api/resource/Game%20Library',
    customers: '/api/resource/Customer%20Profile',
    cafeItems: '/api/resource/Cafe%20Items',
    cafeOrders: '/api/resource/Cafe%20Order',
    billing: '/api/resource/Billing',
  },

  // Methods
  methods: {
    endSession: 'game_cafe.game_cafe.doctype.game_session.game_session.end_session',
    startSession: 'game_cafe.game_cafe.doctype.game_session.game_session.start_session',
    generateBill: 'game_cafe.game_cafe.doctype.billing.billing.generate_bill',
  },

  // Default Pagination
  pagination: {
    defaultLimit: 20,
    maxLimit: 100,
  },
};

export default config;
