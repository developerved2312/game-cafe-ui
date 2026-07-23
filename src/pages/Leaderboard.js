import React, { useState } from 'react';
import { useFrappeGetDocList } from 'frappe-react-sdk';
import '../styles/Leaderboard.css';
import LeaderboardView from '../components/LeaderboardView';
import StatsCard from '../components/StatsCard';

function Leaderboard() {
  const [viewType, setViewType] = useState('hours'); // 'hours', 'spending', 'sessions'

  // Fetch customer profiles with stats
  const { data: customers = [] } = useFrappeGetDocList('Customer Profile', {
    fields: ['name', 'customer_name', 'membership_type', 'total_hours_played', 'total_spent', 'total_sessions'],
    limit_page_length: 100,
  });

  // Get top 10 sorted by selected view
  const getTopPlayers = () => {
    const sorted = [...customers].sort((a, b) => {
      switch (viewType) {
        case 'spending':
          return (b.total_spent || 0) - (a.total_spent || 0);
        case 'sessions':
          return (b.total_sessions || 0) - (a.total_sessions || 0);
        case 'hours':
        default:
          return (b.total_hours_played || 0) - (a.total_hours_played || 0);
      }
    });
    return sorted.slice(0, 10);
  };

  const topPlayers = getTopPlayers();

  // Calculate stats
  const totalMembers = customers.length;
  const premiumMembers = customers.filter((c) => ['Silver', 'Gold', 'Platinum'].includes(c.membership_type)).length;
  const premiumPercent = totalMembers > 0 ? Math.round((premiumMembers / totalMembers) * 100) : 0;
  const totalRevenue = customers.reduce((sum, c) => sum + (c.total_spent || 0), 0);

  // Membership distribution
  const membershipDistribution = {
    Regular: customers.filter((c) => c.membership_type === 'Regular').length,
    Silver: customers.filter((c) => c.membership_type === 'Silver').length,
    Gold: customers.filter((c) => c.membership_type === 'Gold').length,
    Platinum: customers.filter((c) => c.membership_type === 'Platinum').length,
  };

  return (
    <div className="leaderboard-container">
      <header className="page-header">
        <h1>🏆 Leaderboard</h1>
        <p>Celebrate your top gaming champions</p>
      </header>

      {/* Stats Cards */}
      <div className="leaderboard-stats">
        <StatsCard title="Total Members" value={totalMembers} icon="👥" />
        <StatsCard title="Premium Members" value={`${premiumPercent}%`} icon="💎" />
        <StatsCard title="Total Revenue" value={`₹${totalRevenue.toFixed(0)}`} icon="💰" />
      </div>

      {/* View Selector */}
      <div className="view-selector">
        <button
          className={`view-btn ${viewType === 'hours' ? 'active' : ''}`}
          onClick={() => setViewType('hours')}
        >
          ⏱️ Top by Hours
        </button>
        <button
          className={`view-btn ${viewType === 'spending' ? 'active' : ''}`}
          onClick={() => setViewType('spending')}
        >
          💰 Top by Spending
        </button>
        <button
          className={`view-btn ${viewType === 'sessions' ? 'active' : ''}`}
          onClick={() => setViewType('sessions')}
        >
          🎮 Most Sessions
        </button>
      </div>

      {/* Leaderboard Table */}
      <LeaderboardView players={topPlayers} viewType={viewType} />

      {/* Membership Distribution */}
      <section className="membership-distribution">
        <h2>Membership Distribution</h2>
        <div className="distribution-grid">
          <div className="distribution-card regular">
            <h3>Regular</h3>
            <p className="count">{membershipDistribution.Regular}</p>
          </div>
          <div className="distribution-card silver">
            <h3>Silver 💎</h3>
            <p className="count">{membershipDistribution.Silver}</p>
          </div>
          <div className="distribution-card gold">
            <h3>Gold 💰</h3>
            <p className="count">{membershipDistribution.Gold}</p>
          </div>
          <div className="distribution-card platinum">
            <h3>Platinum 👑</h3>
            <p className="count">{membershipDistribution.Platinum}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Leaderboard;
