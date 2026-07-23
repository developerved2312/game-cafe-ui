import React from 'react';

function LeaderboardView({ players, viewType }) {
  const getRankBadge = (rank) => {
    const badges = ['🥇', '🥈', '🥉'];
    return badges[rank] || `#${rank + 1}`;
  };

  const getMembershipBadge = (type) => {
    const badges = {
      Regular: '⭐',
      Silver: '💎',
      Gold: '💰',
      Platinum: '👑',
    };
    return badges[type] || '';
  };

  const getMembershipColor = (type) => {
    const colors = {
      Regular: '#E5E7EB',
      Silver: '#E8E8E8',
      Gold: '#FCD34D',
      Platinum: '#A78BFA',
    };
    return colors[type] || '#E5E7EB';
  };

  const getValue = (player) => {
    switch (viewType) {
      case 'spending':
        return `₹${player.total_spent?.toFixed(0) || 0}`;
      case 'sessions':
        return `${player.total_sessions || 0} sessions`;
      case 'hours':
      default:
        return `${player.total_hours_played?.toFixed(1) || 0}h`;
    }
  };

  return (
    <div className="leaderboard-view">
      {players.length === 0 ? (
        <div className="empty-state">
          <p>No players yet</p>
        </div>
      ) : (
        <div className="leaderboard-table">
          {players.map((player, index) => (
            <div key={player.name} className="leaderboard-row">
              <div className="rank-column">
                <span className="rank-badge">{getRankBadge(index)}</span>
              </div>

              <div className="player-column">
                <h4>{player.customer_name}</h4>
              </div>

              <div className="value-column">
                <span className="value">{getValue(player)}</span>
              </div>

              <div className="tier-column">
                <span
                  className="membership-badge"
                  style={{ backgroundColor: getMembershipColor(player.membership_type) }}
                  title={player.membership_type}
                >
                  {getMembershipBadge(player.membership_type)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LeaderboardView;
