# MLSE Dashboard — Maple Leafs Hub

A full-stack web application that displays real-time Toronto Maple Leafs schedule, recent results, and Atlantic Division standings — built with **React** (frontend) and **Node.js/Express** (backend).

![MLSE Dashboard Preview](https://assets.nhle.com/logos/nhl/svg/TOR_light.svg)

## Tech Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Frontend  | React 18, Vite, CSS3                    |
| Backend   | Node.js, Express, REST API              |
| Data      | NHL API (`api-web.nhle.com`)            |
| Tooling   | Git, npm, Vite proxy                    |

## Features

- **Live schedule** — upcoming Maple Leafs games with opponent, date, time, and venue
- **Recent results** — past games with final scores and win/loss indicator
- **Atlantic Division standings** — full division table with Leafs highlighted
- **Node.js caching** — backend caches NHL API responses for 5 minutes to reduce external calls
- **Graceful fallback** — mock data served automatically if the NHL API is unreachable
- **Responsive design** — works on desktop and mobile

## Project Structure

```
mlse-dashboard/
├── client/                 # React frontend (Vite)
│   └── src/
│       ├── components/     # Header, GameCard, StandingsTable, LoadingSpinner
│       ├── hooks/          # useSchedule, useStandings (custom React hooks)
│       ├── App.jsx         # Root component
│       └── App.css         # All styles
└── server/                 # Node.js/Express backend
    ├── index.js            # Server entry point
    └── routes/nhl.js       # NHL API proxy routes with in-memory caching
```

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm

### 1. Clone the repository

```bash
git clone https://github.com/Raympi/mlse-dashboard.git
cd mlse-dashboard
```

### 2. Install dependencies

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 3. Run the application

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
# Server running on http://localhost:3001
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
# App running on http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## API Endpoints (Backend)

| Method | Endpoint              | Description                          |
|--------|-----------------------|--------------------------------------|
| GET    | `/api/health`         | Server health check                  |
| GET    | `/api/nhl/schedule`   | Maple Leafs weekly schedule          |
| GET    | `/api/nhl/standings`  | Atlantic Division standings          |
| GET    | `/api/nhl/scores`     | Today's NHL scores                   |

## Architecture Notes

The Vite dev server proxies all `/api/*` requests to the Express backend on port 3001, so the React frontend never calls the NHL API directly. The backend:

1. Receives the request
2. Checks the in-memory cache (5-minute TTL)
3. If cache is stale, fetches fresh data from `api-web.nhle.com`
4. Returns data to the frontend (or falls back to mock data if the NHL API is unreachable)

This pattern is the same architecture used in production Node.js/React applications.

---

Built by Raymond Mpi
