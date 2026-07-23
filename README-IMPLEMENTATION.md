# 🎮 GameCafé - Gamified Game Cafe Management System

A modern, interactive React-based frontend for managing a game cafe with gamification features, leaderboards, equipment tracking, and cafe POS system.

## 🌟 Features

### Core Gamification Features
- **🏆 Leaderboard System** - Top 10 players ranked by hours, spending, or sessions with tier badges
- **🎯 Achievement System** - Award points and badges for milestones
- **⚡ Live Gaming Sessions** - Real-time session tracking with live cost counters
- **🖥️ Equipment Status Grid** - Visual equipment management with status indicators
- **🍔 Interactive POS** - Complete cafe menu management with shopping cart
- **💎 Membership Tiers** - Regular, Silver, Gold, Platinum with automatic discounts
- **💰 Wallet System** - Customer wallet balance management and payment integration

### Pages & Screens

1. **Dashboard** 📊
   - Quick stats (active sessions, revenue, members online, equipment usage)
   - Mini leaderboard (top 5 players)
   - Quick action buttons
   - Recent activity feed

2. **Live Sessions** ⚡
   - Real-time session grid with live timers
   - Cost tracking updates every 10 seconds
   - Quick "End Session" button with confirmation
   - Session summary statistics

3. **Equipment Status** 🖥️
   - Equipment grid with color-coded status
   - Filter by type (All/PC/PS5/Xbox/VR)
   - Quick session start from equipment cards
   - Hourly rate display and equipment specs

4. **Cafe POS** 🍔
   - Menu grid organized by categories
   - Shopping cart with quantity controls
   - Customer selection with wallet display
   - Real-time total calculation
   - Payment method selection

5. **Leaderboard** 🏆
   - 3 views: Top by Hours, Top by Spending, Most Sessions
   - Top 10 with rank badges and membership tiers
   - Membership distribution stats
   - Member profile integration

## 🛠️ Tech Stack

- **React 19** - UI Framework
- **Frappe React SDK** - Backend integration
- **CSS3** - Styling with animations and responsive design
- **JavaScript ES6+** - Modern JavaScript

## 📦 Installation

### Prerequisites
- Node.js >= 14.0
- npm or yarn
- Frappe Server (for backend)

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gamecafe-ui
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Frappe URL**
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_FRAPPE_URL=http://your-frappe-server:8000
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 🗂️ Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── StatCard.js
│   ├── ActionButton.js
│   ├── SessionCard.js
│   ├── EquipmentCard.js
│   ├── MenuItem.js
│   ├── Cart.js
│   ├── LeaderboardView.js
│   ├── MiniLeaderboard.js
│   ├── SessionStartModal.js
│   ├── QuickSessionModal.js
│   ├── EndSessionModal.js
│   ├── PaymentModal.js
│   └── StatsCard.js
├── pages/                # Page components
│   ├── Dashboard.js
│   ├── LiveSessions.js
│   ├── EquipmentStatus.js
│   ├── CafePOS.js
│   └── Leaderboard.js
├── styles/               # CSS files
│   ├── Dashboard.css
│   ├── LiveSessions.css
│   ├── EquipmentStatus.css
│   ├── CafePOS.css
│   └── Leaderboard.css
├── hooks/                # Custom React hooks
│   └── useCustom.js
├── utils/                # Utility functions & config
│   ├── helpers.js
│   └── config.js
├── App.js                # Main app component
├── App.css               # App styles
└── index.js              # Entry point
```

## 🎨 Color Scheme

- **Primary**: Purple (#7C3AED)
- **Success**: Green (#22C55E)
- **Warning**: Amber (#F59E0B)
- **Danger**: Red (#EF4444)
- **Info**: Blue (#3B82F6)

## 🔧 Component Documentation

### StatCard
Displays a statistic with icon, title, and value.
```jsx
<StatCard title="Active Sessions" value="5" icon="⚡" color="#7C3AED" />
```

### SessionStartModal
Modal for starting a new gaming session with step-by-step wizard.
```jsx
<SessionStartModal isOpen={true} onClose={() => {}} />
```

### LeaderboardView
Displays top players with rankings and membership tiers.
```jsx
<LeaderboardView players={players} viewType="hours" />
```

## 🚀 Key Features Implementation

### Real-time Updates
- Sessions auto-refresh every 30 seconds
- Cost counters update every second
- Live equipment status changes

### Responsive Design
- Mobile-first approach
- Desktop (2-4 columns), Tablet (2-3 columns), Mobile (1-2 columns)
- Touch-friendly buttons (min 48x48px)

### Accessibility
- ARIA labels for modals
- Keyboard navigation support
- High contrast colors
- Screen reader friendly

### Performance
- Lazy loading of leaderboard data
- Debounced search
- Optimized re-renders
- CSS animations for smooth UX

## 🔌 API Integration

The app uses Frappe React SDK for all backend operations:

```javascript
import { useFrappeGetList, useFrappeCreateDoc } from 'frappe-react-sdk';

// Fetch live sessions
const { data: sessions } = useFrappeGetList('Game Session', {
  filters: [['status', '=', 'Running']],
  fields: ['name', 'customer', 'equipment', 'cost'],
  realtime: true,
});

// Create a new session
const { createDoc } = useFrappeCreateDoc();
await createDoc('Game Session', {
  customer: customerId,
  equipment: equipmentId,
  game: gameId,
  start_time: new Date().toISOString(),
  status: 'Running'
});
```

## 📊 Data Models

The app works with the following doctype models:

- **Game Session** - Active gaming sessions
- **Gaming Equipment** - PC, PS5, Xbox, VR systems
- **Game Library** - Available games
- **Customer Profile** - Player profiles and stats
- **Cafe Items** - Menu items
- **Cafe Order** - Food/beverage orders
- **Billing** - Session and order billing

## 🎯 Gamification Features

### Achievements
- First Session (5 pts)
- 10 Hours Milestone (10 pts)
- 50 Hours Legend (25 pts)
- Top Spender (50 pts)
- Most Sessions Today (Badge)

### Membership Tiers
- **Regular**: 0% discount
- **Silver 💎**: 5% discount
- **Gold 💰**: 10% discount
- **Platinum 👑**: 15% discount

### Leaderboard Badges
- 🥇 Gold (#1)
- 🥈 Silver (#2)
- 🥉 Bronze (#3)
- ⭐ Other ranks

## 🤝 Contributing

1. Create a new branch for your feature
2. Commit your changes
3. Push to the branch
4. Open a Pull Request

## 📝 License

MIT License - See LICENSE file for details

## 📞 Support

For support, email support@gamecafe.local or create an issue in the repository.

---

**Built with ❤️ for gaming enthusiasts**
