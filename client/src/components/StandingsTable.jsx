import React from 'react';

/**
 * Renders the Atlantic Division standings table.
 * Highlights the Maple Leafs row for quick reference.
 *
 * @param {{ standings: Array }} props
 */
export default function StandingsTable({ standings }) {
  if (!standings || standings.length === 0) {
    return <p className="empty-state">No standings data available.</p>;
  }

  return (
    <div className="standings-wrapper">
      <table className="standings-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Team</th>
            <th>GP</th>
            <th>W</th>
            <th>L</th>
            <th>OTL</th>
            <th className="highlight-col">PTS</th>
          </tr>
        </thead>
        <tbody>
          {standings.map((team, index) => {
            const abbrev = team.teamAbbrev?.default ?? team.teamAbbrev;
            const name = team.teamName?.default ?? team.teamName;
            const isLeafs = abbrev === 'TOR';

            return (
              <tr key={abbrev} className={isLeafs ? 'leafs-row' : ''}>
                <td className="rank">{index + 1}</td>
                <td className="team-cell">
                  <img
                    src={team.teamLogo}
                    alt={name}
                    className="standings-logo"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <span className="standings-name">{name}</span>
                  {isLeafs && <span className="leafs-tag">★</span>}
                </td>
                <td>{team.gamesPlayed}</td>
                <td>{team.wins}</td>
                <td>{team.losses}</td>
                <td>{team.otLosses}</td>
                <td className="highlight-col pts">{team.points}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
