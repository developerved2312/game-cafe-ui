import React from 'react';
import { useFrappeGetDocList } from 'frappe-react-sdk';

function MiniLeaderboard() {
  const { data: topPlayers = [] } = useFrappeGetDocList('Customer Profile', {
    fields: ['name', 'customer_name', 'membership_type', 'total_hours_played', 'total_spent'],
    orderBy: 'total_hours_played desc',
    limit_page_length: 5,
  });

  const getRankBadge = (rank) => {
    const badges = {
      0: '🥇',
      1: '🥈',
      2: '🥉',
      3: '#️⃣4',
      4: '#️⃣5',
    };
    return badges[rank] || '⭐';
  };

  const getMembershipColor = (type) => {
    const colors = {
      Regular: '#6B7280',
      Silver: '#C0C0C0',
      Gold: '#FFD700',
      Platinum: '#7C3AED',
    };
    return colors[type] || '#6B7280';
  };

  return (
    <div className="mini-leaderboard">
      {topPlayers.length === 0 ? (
        <div className="empty-state">
          <p>No players yet. Start a session to appear on the leaderboard!</p>
        </div>
      ) : (
        <div className="leaderboard-list">
          {topPlayers.map((player, index) => (
            <div key={player.name} className="leaderboard-item">
              <div className="rank-badge">{getRankBadge(index)}</div>
              <div className="player-info">
                <h4>{player.customer_name}</h4>
                <p>{player.total_hours_played?.toFixed(1)}h played</p>
              </div>
              <div className="player-tier">
                <span
                  className="tier-badge"
                  style={{ backgroundColor: getMembershipColor(player.membership_type) }}
                >
                  {player.membership_type}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MiniLeaderboard;
