import React from 'react';
import Header from './components/Header.jsx';
import GameCard from './components/GameCard.jsx';
import StandingsTable from './components/StandingsTable.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import { useSchedule } from './hooks/useSchedule.js';
import { useStandings } from './hooks/useStandings.js';

/**
 * Root component — composes the MLSE Dashboard layout.
 * Fetches Maple Leafs schedule and Atlantic Division standings
 * via custom hooks that communicate with the Express backend.
 */
export default function App() {
  const { games, loading: scheduleLoading, error: scheduleError } = useSchedule();
  const { standings, loading: standingsLoading, error: standingsError } = useStandings();

  // Split games into upcoming and recent results
  const upcomingGames = games.filter(
    (g) => g.gameState === 'FUT' || g.gameState === 'PRE'
  );
  const recentGames = games.filter(
    (g) => g.gameState === 'FINAL' || g.gameState === 'OFF'
  );

  return (
    <div className="app">
      <Header />

      <main className="main-content">

        {/* ── Schedule Section ─────────────────────────────── */}
        <section className="section">
          <h2 className="section-title">
            <span className="section-icon">📅</span> Upcoming Games
          </h2>
          {scheduleLoading ? (
            <LoadingSpinner message="Fetching schedule..." />
          ) : scheduleError ? (
            <p className="error-state">Could not load schedule: {scheduleError}</p>
          ) : upcomingGames.length === 0 ? (
            <p className="empty-state">No upcoming games this week.</p>
          ) : (
            <div className="games-grid">
              {upcomingGames.map((game) => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
          )}
        </section>

        {/* ── Recent Results Section ────────────────────────── */}
        {recentGames.length > 0 && (
          <section className="section">
            <h2 className="section-title">
              <span className="section-icon">🏒</span> Recent Results
            </h2>
            <div className="games-grid">
              {recentGames.map((game) => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
          </section>
        )}

        {/* ── Standings Section ─────────────────────────────── */}
        <section className="section">
          <h2 className="section-title">
            <span className="section-icon">🏆</span> Atlantic Division Standings
          </h2>
          {standingsLoading ? (
            <LoadingSpinner message="Fetching standings..." />
          ) : standingsError ? (
            <p className="error-state">Could not load standings: {standingsError}</p>
          ) : (
            <StandingsTable standings={standings} />
          )}
        </section>

      </main>

      <footer className="footer">
        <p>
          Data sourced from the NHL API &nbsp;·&nbsp; Built with React &amp; Node.js &nbsp;·&nbsp;
          <a
            href="https://github.com/Raympi/mlse-dashboard"
            target="_blank"
            rel="noreferrer"
          >
            View on GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}
