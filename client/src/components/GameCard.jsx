import React from 'react';

/**
 * Displays a single NHL game — home team, away team, date/time, and result if final.
 *
 * @param {{ game: Object }} props
 */
export default function GameCard({ game }) {
  const { homeTeam, awayTeam, startTimeUTC, gameState, gameDate } = game;

  const isLeafsHome = homeTeam.abbrev === 'TOR';
  const opponent = isLeafsHome ? awayTeam : homeTeam;
  const isFinal = gameState === 'FINAL' || gameState === 'OFF';
  const isLive = gameState === 'LIVE' || gameState === 'CRIT';

  const leafsScore = isLeafsHome ? homeTeam.score : awayTeam.score;
  const oppScore = isLeafsHome ? awayTeam.score : homeTeam.score;
  const leafsWon = isFinal && leafsScore > oppScore;

  const gameDateTime = new Date(startTimeUTC);
  const displayDate = new Date(gameDate + 'T00:00:00').toLocaleDateString('en-CA', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  const displayTime = gameDateTime.toLocaleTimeString('en-CA', {
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  });

  return (
    <div className={`game-card ${isFinal ? (leafsWon ? 'win' : 'loss') : ''} ${isLive ? 'live' : ''}`}>
      <div className="game-card-header">
        <span className="game-date">{displayDate}</span>
        {isLive && <span className="live-badge">LIVE</span>}
        {isFinal && (
          <span className={`result-badge ${leafsWon ? 'result-win' : 'result-loss'}`}>
            {leafsWon ? 'W' : 'L'}
          </span>
        )}
      </div>

      <div className="game-matchup">
        <div className="team-block leafs-block">
          <img
            src="https://assets.nhle.com/logos/nhl/svg/TOR_light.svg"
            alt="Toronto Maple Leafs"
            className="team-logo"
          />
          <span className="team-abbrev">TOR</span>
          {(isFinal || isLive) && (
            <span className="team-score">{leafsScore ?? 0}</span>
          )}
        </div>

        <div className="vs-block">
          <span>{isLeafsHome ? 'vs' : '@'}</span>
          {!isFinal && !isLive && <span className="game-time">{displayTime}</span>}
        </div>

        <div className="team-block">
          <img
            src={opponent.logo}
            alt={opponent.placeName?.default ?? opponent.abbrev}
            className="team-logo"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <span className="team-abbrev">{opponent.abbrev}</span>
          {(isFinal || isLive) && (
            <span className="team-score">{oppScore ?? 0}</span>
          )}
        </div>
      </div>

      {!isFinal && !isLive && (
        <p className="game-venue">
          {isLeafsHome ? '📍 Scotiabank Arena' : `📍 Away — ${opponent.placeName?.default ?? ''}`}
        </p>
      )}
    </div>
  );
}
