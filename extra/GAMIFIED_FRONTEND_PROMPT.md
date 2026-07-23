# GAMIFIED GAME CAFE FRONTEND - REACT SDK PROMPT

## SYSTEM PROMPT FOR BUILDING GAMIFIED UI

You are building a gamified Game Cafe management frontend using Frappe React SDK. Create an engaging, interactive dashboard that gamifies the gaming experience with:

### CORE GAMIFICATION FEATURES
1. **Leaderboard Gamification**
   - Top 10 Players by Hours/Spending/Sessions
   - Rank badges (#1=Gold 🥇, #2=Silver 🥈, #3=Bronze 🥉)
   - Live score updates
   - Membership tier badges (Regular, Silver 💎, Gold 💰, Platinum 👑)

2. **Achievement System**
   - First Session (5 pts)
   - 10 Hours Milestone (10 pts)
   - 50 Hours Legend (25 pts)
   - Membership Upgrade (Auto badge)
   - Top Spender (50 pts)
   - Most Sessions Today (Badge)

3. **Live Gaming Sessions Dashboard**
   - Real-time card grid showing active sessions
   - Customer name + Equipment + Game + Duration timer + Live cost counter
   - Auto-refresh every 30 seconds
   - Quick "End Session" button with confirmation
   - Color-coded equipment types

4. **Equipment Status Grid**
   - Visual cards with equipment icons/images
   - Status indicators (Green=Available, Blue=InUse, Yellow=Maintenance, Red=OutOfOrder)
   - Filter by type (All/PC/PS5/Xbox/VR)
   - "Quick Start Session" action
   - Hourly rate displayed prominently

5. **Interactive POS (Cafe Menu)**
   - Category tabs (All/Snacks/Drinks/Combos)
   - Menu item cards with images + price + stock status
   - Shopping cart with +/- quantity buttons
   - Real-time total calculation
   - Customer wallet balance display
   - Payment method selector with validation

6. **Member Leaderboard Page**
   - 3 views: Top by Hours / Top by Spending / Most Sessions
   - Top 10 with rank numbers and badges
   - Membership distribution chart (pie/bar)
   - Stats cards: Total Members, Premium%, Total Revenue
   - Click member name to view profile

7. **Session Start Wizard**
   - Step 1: Select customer (with search + wallet display)
   - Step 2: Select equipment (filters by available + shows hourly rate)
   - Step 3: Select game (filters by platform + multiplayer toggle)
   - Step 4: Confirm and start with cost estimate
   - Auto-calculate estimated cost if duration is estimated

8. **Customer Wallet System**
   - Wallet balance display on every screen
   - Quick add balance button (+500/+1000/+5000)
   - Wallet payment validation on orders
   - Transaction history (optional)
   - Discount amount preview before checkout

### UI/UX PATTERNS

**Colors & Themes**
- Primary: Gaming Purple (#7C3AED)
- Success: Neon Green (#22C55E)
- Warning: Amber (#F59E0B)
- Danger: Red (#EF4444)
- Available: Green, In Use: Blue, Maintenance: Yellow, Offline: Gray
- Tier colors: Regular=Gray, Silver=Silver, Gold=Gold, Platinum=Purple

**Animations & Interactions**
- Smooth card transitions and hover effects
- Real-time counters animate on updates
- Badge pop-in animations on achievements
- Confetti effect on reaching milestones
- Toast notifications for actions (Session started, Payment successful, etc.)

**Responsive Design**
- Mobile-first layout
- Desktop: Grid layouts (2-4 columns)
- Tablet: 2-3 columns
- Mobile: 1-2 columns
- Touch-friendly buttons (min 48x48px)

### DATA FLOWS

**Session Start Flow**
1. User clicks "Start Session" on Equipment card
2. Opens modal with customer selector (searchable, shows wallet)
3. Equipment pre-filled, select game (filters by platform)
4. Show estimated cost (time estimate × hourly_rate)
5. Confirm → Creates Game Session with status=Running
6. Updates equipment status to In Use
7. Redirect to live sessions dashboard

**Order Creation Flow**
1. User clicks menu item → Add to cart (qty selector)
2. Real-time total = Σ(qty × price)
3. Optional: Search customer to link order
4. Select payment method: Cash/UPI/Card/Wallet
5. If Wallet: validate balance >= total
6. Submit → Creates Cafe Order with payment_status=Paid
7. Stock auto-deducts from Cafe Items
8. Show order confirmation with receipt preview

**Billing Flow**
1. User clicks "Generate Bill" on completed session/order
2. System fetches: session cost + cafe orders + customer membership
3. Auto-apply membership discount (Regular=0%, Silver=5%, Gold=10%, Platinum=15%)
4. Show breakdown: Session + Cafe + Discount = Final
5. Select payment method
6. Process payment (wallet or note as cash)
7. Create Billing document + receipt
8. Update customer wallet if wallet payment

### KEY SCREENS TO BUILD

**1. Dashboard (Home)**
- Stats cards: Active sessions, Revenue today, Members online, Equipment busy%
- Top 5 players this week (mini leaderboard)
- Quick action buttons (Start Session, New Order, Generate Bill)
- Recent activity feed

**2. Live Sessions**
- Full session grid with live updates
- Session cards: Customer photo + name + equipment icon + game title + duration timer + cost display + end button
- Summary: Total sessions, Total revenue, Avg duration
- Filter by status/equipment

**3. Equipment Status**
- Equipment grid (2-4 per row on desktop)
- Color-coded status badges
- Type filter tabs
- "Quick Start" button on each card
- Equipment details popup (specs, rate, last used)

**4. Cafe POS**
- Left: Menu grid (tabs for categories) with item images + price + stock
- Right: Cart summary with qty controls + remove buttons
- Bottom: Customer selector (optional) + payment method + total
- Out-of-stock items appear faded/disabled

**5. Leaderboard**
- Top section: View selector (Hours/Spending/Sessions)
- Main: Top 10 with rank badges + member name + value + tier badge
- Stats cards: Members count, Distribution by tier (pie chart)
- Click member → Profile view

**6. Member Profiles**
- Avatar + name + stats (hours, sessions, spent, tier)
- Membership expiry date
- Favorite game
- Last visit
- Wallet balance
- Action: Quick "Start Session" or "View History"

### REACT SDK IMPLEMENTATION EXAMPLE

```jsx
import { FrappeProvider, useFrappeGetList, useFrappeCreateDoc, useFrappeCall } from 'frappe-react-sdk';

// Setup
<FrappeProvider url="http://gamecafe.local:8000">
  <GameCafeApp />
</FrappeProvider>

// Fetch live sessions
const { data: liveSessions } = useFrappeGetList('Game Session', {
  filters: [['status', '=', 'Running']],
  fields: ['name', 'customer', 'customer_name', 'equipment', 'equipment_name', 'game', 'start_time', 'cost']
});

// Create session
const { createDoc } = useFrappeCreateDoc();
const handleStartSession = async (customerId, equipmentId, gameId) => {
  const session = await createDoc('Game Session', {
    customer: customerId,
    equipment: equipmentId,
    game: gameId,
    start_time: new Date().toISOString(),
    status: 'Running'
  });
  toast.success('Session started!');
};

// End session via method
const handleEndSession = async (sessionName) => {
  const result = await frappe.call({
    method: 'game_cafe.game_cafe.doctype.game_session.game_session.end_session',
    args: { session_name: sessionName }
  });
  // Update local state + refresh list
};

// Get leaderboard data
const { data: leaderboard } = useFrappeGetList('Customer Profile', {
  orderBy: 'total_hours_played desc',
  limit: 10,
  fields: ['name', 'customer_name', 'membership_type', 'total_hours_played', 'total_spent']
});
```

### BONUS GAMIFICATION IDEAS
- Daily login streak counter
- Achievement badges popup when unlocked
- Weekly challenges ("Play 3 different games", "Spend ₹500")
- Referral rewards (Invite friend → Both get ₹200 wallet)
- Season leaderboard reset monthly
- Equipment upgrade feedback ("You just unlocked RTX 4090 session!")
- Level progression (Lvl 1-10 based on hours)
- Multiplayer session matching (Auto-pair players for same game)

### PERFORMANCE TIPS
- Cache customer + equipment data (refresh every 5 min)
- Live sessions: Auto-refresh 30s, cost counter updates every 10s
- Lazy load leaderboard (pagination for 50+ members)
- Debounce search in customer selector
- Use React Context for global state (user session, equipment list)

---

**This prompt can be fed to ChatGPT/Claude to generate full React component code with styling.**
