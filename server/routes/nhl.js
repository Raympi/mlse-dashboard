const express = require('express');
const router = express.Router();

// ─── In-memory cache ────────────────────────────────────────────────────────
const cache = new Map();
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

function getCached(key) {
  const entry = cache.get(key);
  if (entry && Date.now() - entry.timestamp < CACHE_TTL_MS) {
    return entry.data;
  }
  return null;
}

function setCache(key, data) {
  cache.set(key, { data, timestamp: Date.now() });
}

// ─── NHL API base URL ────────────────────────────────────────────────────────
const NHL_BASE = 'https://api-web.nhle.com/v1';

async function nhlFetch(path, cacheKey) {
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const response = await fetch(`${NHL_BASE}${path}`, {
    headers: { 'User-Agent': 'mlse-dashboard/1.0' },
  });

  if (!response.ok) {
    throw new Error(`NHL API responded with ${response.status}`);
  }

  const data = await response.json();
  setCache(cacheKey, data);
  return data;
}

// ─── Fallback mock data (used if NHL API is unreachable) ─────────────────────
const MOCK_SCHEDULE = {
  games: [
    {
      id: 2025020001,
      gameDate: '2025-10-09',
      startTimeUTC: '2025-10-10T00:00:00Z',
      gameState: 'FUT',
      homeTeam: {
        abbrev: 'TOR',
        placeName: { default: 'Toronto' },
        logo: 'https://assets.nhle.com/logos/nhl/svg/TOR_light.svg',
      },
      awayTeam: {
        abbrev: 'MTL',
        placeName: { default: 'Montréal' },
        logo: 'https://assets.nhle.com/logos/nhl/svg/MTL_light.svg',
      },
    },
    {
      id: 2025020002,
      gameDate: '2025-10-11',
      startTimeUTC: '2025-10-12T00:30:00Z',
      gameState: 'FUT',
      homeTeam: {
        abbrev: 'BOS',
        placeName: { default: 'Boston' },
        logo: 'https://assets.nhle.com/logos/nhl/svg/BOS_light.svg',
      },
      awayTeam: {
        abbrev: 'TOR',
        placeName: { default: 'Toronto' },
        logo: 'https://assets.nhle.com/logos/nhl/svg/TOR_light.svg',
      },
    },
    {
      id: 2025020003,
      gameDate: '2025-10-14',
      startTimeUTC: '2025-10-14T23:30:00Z',
      gameState: 'FINAL',
      homeTeam: {
        abbrev: 'TOR',
        placeName: { default: 'Toronto' },
        logo: 'https://assets.nhle.com/logos/nhl/svg/TOR_light.svg',
        score: 4,
      },
      awayTeam: {
        abbrev: 'OTT',
        placeName: { default: 'Ottawa' },
        logo: 'https://assets.nhle.com/logos/nhl/svg/OTT_light.svg',
        score: 2,
      },
    },
    {
      id: 2025020004,
      gameDate: '2025-10-16',
      startTimeUTC: '2025-10-17T00:00:00Z',
      gameState: 'FUT',
      homeTeam: {
        abbrev: 'TOR',
        placeName: { default: 'Toronto' },
        logo: 'https://assets.nhle.com/logos/nhl/svg/TOR_light.svg',
      },
      awayTeam: {
        abbrev: 'FLA',
        placeName: { default: 'Florida' },
        logo: 'https://assets.nhle.com/logos/nhl/svg/FLA_light.svg',
      },
    },
    {
      id: 2025020005,
      gameDate: '2025-10-18',
      startTimeUTC: '2025-10-18T23:00:00Z',
      gameState: 'FUT',
      homeTeam: {
        abbrev: 'DET',
        placeName: { default: 'Detroit' },
        logo: 'https://assets.nhle.com/logos/nhl/svg/DET_light.svg',
      },
      awayTeam: {
        abbrev: 'TOR',
        placeName: { default: 'Toronto' },
        logo: 'https://assets.nhle.com/logos/nhl/svg/TOR_light.svg',
      },
    },
  ],
};

const MOCK_STANDINGS = {
  standings: [
    { teamAbbrev: { default: 'FLA' }, teamName: { default: 'Panthers' }, teamLogo: 'https://assets.nhle.com/logos/nhl/svg/FLA_light.svg', wins: 58, losses: 18, otLosses: 6, points: 122, gamesPlayed: 82, divisionName: 'Atlantic' },
    { teamAbbrev: { default: 'BOS' }, teamName: { default: 'Bruins' }, teamLogo: 'https://assets.nhle.com/logos/nhl/svg/BOS_light.svg', wins: 54, losses: 20, otLosses: 8, points: 116, gamesPlayed: 82, divisionName: 'Atlantic' },
    { teamAbbrev: { default: 'TOR' }, teamName: { default: 'Maple Leafs' }, teamLogo: 'https://assets.nhle.com/logos/nhl/svg/TOR_light.svg', wins: 46, losses: 26, otLosses: 10, points: 102, gamesPlayed: 82, divisionName: 'Atlantic' },
    { teamAbbrev: { default: 'TBL' }, teamName: { default: 'Lightning' }, teamLogo: 'https://assets.nhle.com/logos/nhl/svg/TBL_light.svg', wins: 45, losses: 28, otLosses: 9, points: 99, gamesPlayed: 82, divisionName: 'Atlantic' },
    { teamAbbrev: { default: 'BUF' }, teamName: { default: 'Sabres' }, teamLogo: 'https://assets.nhle.com/logos/nhl/svg/BUF_light.svg', wins: 39, losses: 33, otLosses: 10, points: 88, gamesPlayed: 82, divisionName: 'Atlantic' },
    { teamAbbrev: { default: 'OTT' }, teamName: { default: 'Senators' }, teamLogo: 'https://assets.nhle.com/logos/nhl/svg/OTT_light.svg', wins: 37, losses: 37, otLosses: 8, points: 82, gamesPlayed: 82, divisionName: 'Atlantic' },
    { teamAbbrev: { default: 'DET' }, teamName: { default: 'Red Wings' }, teamLogo: 'https://assets.nhle.com/logos/nhl/svg/DET_light.svg', wins: 35, losses: 38, otLosses: 9, points: 79, gamesPlayed: 82, divisionName: 'Atlantic' },
    { teamAbbrev: { default: 'MTL' }, teamName: { default: 'Canadiens' }, teamLogo: 'https://assets.nhle.com/logos/nhl/svg/MTL_light.svg', wins: 30, losses: 44, otLosses: 8, points: 68, gamesPlayed: 82, divisionName: 'Atlantic' },
  ],
};

// ─── Routes ──────────────────────────────────────────────────────────────────

/**
 * GET /api/nhl/schedule
 * Returns the Maple Leafs' upcoming weekly schedule.
 */
router.get('/schedule', async (req, res) => {
  try {
    const data = await nhlFetch('/club-schedule/TOR/week/now', 'tor-schedule');
    res.json({ source: 'live', ...data });
  } catch (err) {
    console.warn('NHL API unavailable, serving mock schedule:', err.message);
    res.json({ source: 'mock', ...MOCK_SCHEDULE });
  }
});

/**
 * GET /api/nhl/standings
 * Returns current NHL standings filtered to the Atlantic Division.
 */
router.get('/standings', async (req, res) => {
  try {
    const data = await nhlFetch('/standings/now', 'nhl-standings');
    // Filter to Atlantic Division only for a focused view
    const atlantic = data.standings.filter(
      (t) => t.divisionName === 'Atlantic'
    );
    res.json({ source: 'live', standings: atlantic });
  } catch (err) {
    console.warn('NHL API unavailable, serving mock standings:', err.message);
    res.json({ source: 'mock', ...MOCK_STANDINGS });
  }
});

/**
 * GET /api/nhl/scores
 * Returns today's NHL scores.
 */
router.get('/scores', async (req, res) => {
  try {
    const data = await nhlFetch('/score/now', 'nhl-scores-today');
    res.json({ source: 'live', ...data });
  } catch (err) {
    console.warn('NHL API unavailable, serving empty scores:', err.message);
    res.json({ source: 'mock', games: [] });
  }
});

module.exports = router;
