# 🎮 GameCafé - Quick Reference Guide

## File Structure Quick Guide

```
src/
├── App.js                           → Main app with sidebar navigation
├── App.css                          → Global app styles & layout
├── index.js                         → React entry point
├── index.css                        → Global CSS variables & animations
│
├── pages/                           → Page components
│   ├── Dashboard.js                 → Home page with stats & quick actions
│   ├── LiveSessions.js             → Real-time gaming sessions
│   ├── EquipmentStatus.js          → Equipment management & filtering
│   ├── CafePOS.js                  → Menu & shopping cart system
│   └── Leaderboard.js              → Rankings & membership stats
│
├── components/                      → Reusable UI components
│   ├── StatCard.js                 → Metric display card
│   ├── ActionButton.js             → Action button component
│   ├── SessionCard.js              → Individual session card
│   ├── SessionStartModal.js        → 4-step session wizard
│   ├── QuickSessionModal.js        → Quick session from equipment
│   ├── EndSessionModal.js          → Confirm session end
│   ├── EquipmentCard.js            → Equipment info card
│   ├── MenuItem.js                 → Menu item card
│   ├── Cart.js                     → Shopping cart sidebar
│   ├── PaymentModal.js             → Payment method selector
│   ├── LeaderboardView.js          → Leaderboard table
│   ├── MiniLeaderboard.js          → Small leaderboard widget
│   └── StatsCard.js                → Stats card for leaderboard
│
├── styles/                          → Page-specific styles
│   ├── Dashboard.css               → Dashboard styling
│   ├── LiveSessions.css            → Live sessions styling
│   ├── EquipmentStatus.css         → Equipment page styling
│   ├── CafePOS.css                 → POS page styling
│   └── Leaderboard.css             → Leaderboard page styling
│
├── hooks/                           → Custom React hooks
│   └── useCustom.js                → All custom hooks (7 total)
│
└── utils/                           → Utilities & configuration
    ├── helpers.js                  → 15+ utility functions
    └── config.js                   → Central configuration
```

## Component Usage Examples

### StatCard
```jsx
<StatCard 
  title="Active Sessions" 
  value="5" 
  icon="⚡" 
  color="#7C3AED" 
/>
```

### ActionButton
```jsx
<ActionButton
  label="Start Session"
  icon="🎮"
  onClick={() => handleStartSession()}
  color="#7C3AED"
/>
```

### SessionCard
```jsx
<SessionCard 
  session={sessionData}
  onEnd={() => handleEndSession()}
/>
```

### EquipmentCard
```jsx
<EquipmentCard 
  equipment={equipmentData}
  statusColor="#22C55E"
  onQuickStart={() => handleQuickStart()}
/>
```

## Hook Usage Examples

### useToast
```jsx
const { toast, showToast } = useToast();
showToast('Session started!', 'success', 3000);
```

### useModal
```jsx
const { isOpen, open, close, toggle } = useModal();
<SessionStartModal isOpen={isOpen} onClose={close} />
```

### useForm
```jsx
const { values, handleChange, handleSubmit } = useForm({
  customer: '',
  equipment: ''
});
```

### usePagination
```jsx
const { currentItems, goToPage, nextPage } = usePagination(items, 10);
```

## Utility Functions Quick Reference

### Formatting
```javascript
formatCurrency(100)           // → "₹100.00"
formatDuration(3661)          // → "01:01:01"
formatDateTime(dateString)    // → "14/12/2025, 2:30 PM"
```

### Membership
```javascript
getMembershipBadge('Gold')      // → "💰"
getMembershipDiscount('Platinum') // → 15
```

### Validation
```javascript
validateEmail('test@example.com')  // → true
validatePhone('9876543210')        // → true
```

### Calculations
```javascript
calculateSessionCost(start, end, rate)
getStatusColor('Available')         // → "#22C55E"
```

### Helpers
```javascript
debounce(func, 300)
throttle(func, 1000)
generateId()
isDarkMode()
```

## Configuration Keys

### Colors
```javascript
config.ui.primary           // #7C3AED
config.ui.success           // #22C55E
config.ui.warning           // #F59E0B
config.ui.danger            // #EF4444
```

### Membership
```javascript
config.memberships.Regular  // {discount: 0%, color, badge}
config.memberships.Silver   // {discount: 5%, color, badge}
config.memberships.Gold     // {discount: 10%, color, badge}
config.memberships.Platinum // {discount: 15%, color, badge}
```

### Equipment Types
```javascript
config.equipmentTypes       // ['PC', 'PS5', 'Xbox', 'VR']
config.statusColors         // {Available, InUse, Maintenance, OutOfOrder}
```

## Common Patterns

---

# 🎮 QUICK REFERENCE - API Fixes Summary

## 🔴 → 🟢 Problems Fixed

| Issue | Before | After |
|-------|--------|-------|
| API Error | Nothing shown | "⚠️ Failed to load: [reason]" |
| Data Loading | Blank page | "💡 Loading..." indicator |
| Server Down | No feedback | Clear error message |

## 🚀 Quick Test

```bash
# Terminal 1: Frappe
bench start

# Terminal 2: React
npm start

# Open http://localhost:3000
```

## 🔍 Test Error Handling

```
1. Stop Frappe (Ctrl+C)
2. Refresh React page
3. Should see error message
4. Restart Frappe
5. Click Retry or auto-reload
```

## 📚 Documentation Files

- **README-API-FIXES.md** - Complete fix summary
- **API_INTEGRATION_GUIDE.md** - Best practices
- **DEPLOYMENT_CHECKLIST.md** - Before deployment
- **FIXES_APPLIED.md** - Technical changes

---

### Fetching Data with Frappe
```jsx
const { data: sessions } = useFrappeGetList('Game Session', {
  filters: [['status', '=', 'Running']],
  fields: ['name', 'customer', 'cost'],
  realtime: true
});
```

### Creating Documents
```jsx
const { createDoc } = useFrappeCreateDoc();
await createDoc('Game Session', {
  customer: customerId,
  equipment: equipmentId,
  status: 'Running'
});
```

### Calling Server Methods
```jsx
const { call } = useFrappeCall();
await call({
  method: 'game_cafe.module.method_name',
  args: { param: value }
});
```

## CSS Classes & Colors

### Primary Colors
- `.btn-primary` → Purple gradient
- `.btn-secondary` → Gray
- `.btn-danger` → Red

### Status Indicators
- Green (#22C55E) → Available/Success
- Blue (#3B82F6) → In Use/Info
- Amber (#F59E0B) → Maintenance/Warning
- Red (#EF4444) → Out of Order/Danger

### Membership Colors
- Gray → Regular
- Silver → Silver tier
- Gold (#FFD700) → Gold tier
- Purple (#7C3AED) → Platinum tier

## Common Tasks

### Add a New Page
1. Create `src/pages/NewPage.js`
2. Add import in `App.js`
3. Add navigation button in sidebar
4. Create `src/styles/NewPage.css`

### Create a New Component
1. Create `src/components/NewComponent.js`
2. Import in required pages
3. Add component-specific styles in page CSS

### Add a Custom Hook
1. Add to `src/hooks/useCustom.js`
2. Export from the file
3. Import where needed: `import { useCustom } from '../hooks/useCustom'`

### Add Utility Function
1. Add to `src/utils/helpers.js`
2. Export the function
3. Import where needed: `import { utilFunc } from '../utils/helpers'`

## Environment Setup

```bash
# Copy example env
cp .env.example .env

# Update values
REACT_APP_FRAPPE_URL=http://your-server:8000
REACT_APP_ENV=development
REACT_APP_DEBUG_MODE=false
```

## Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject configuration (⚠️ irreversible)
npm run eject
```

## Performance Tips

1. Use React.memo for expensive components
2. Implement useMemo for heavy calculations
3. Use debounce for search/filter inputs
4. Implement virtual scrolling for long lists
5. Lazy load components with React.lazy

## Debugging

### Enable Debug Mode
```env
REACT_APP_DEBUG_MODE=true
```

### Common Issues

**Frappe Connection Failed**
- Check REACT_APP_FRAPPE_URL in .env
- Verify Frappe server is running
- Check CORS settings

**Real-time Updates Not Working**
- Verify WebSocket support
- Check Frappe realtime settings
- Ensure user authentication

**Styling Issues**
- Clear browser cache
- Check CSS specificity
- Verify CSS file imports

## Mobile Optimization

- Test on actual devices
- Use Chrome DevTools mobile emulation
- Check touch target sizes (min 48x48px)
- Verify responsive layouts
- Test on slow 3G networks

## Accessibility Checklist

✓ Use semantic HTML
✓ Add alt text to images
✓ Ensure color contrast (WCAG AA)
✓ Implement keyboard navigation
✓ Add ARIA labels where needed
✓ Test with screen readers

## Deployment Checklist

✓ Remove console.log statements
✓ Update API endpoints
✓ Configure CORS properly
✓ Enable HTTPS
✓ Optimize images
✓ Minify CSS/JS
✓ Set proper caching headers
✓ Test on target browsers

## Getting Help

- Check README-IMPLEMENTATION.md for features
- Review component JSDoc comments
- Look at similar components for patterns
- Check Frappe React SDK documentation
- Review config.js for settings

---

**Happy Coding! 🚀**

For more details, see README-IMPLEMENTATION.md
