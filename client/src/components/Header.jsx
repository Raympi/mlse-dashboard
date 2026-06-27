import React from 'react';

/**
 * Site header — displays MLSE branding and the current date.
 */
export default function Header() {
  const today = new Date().toLocaleDateString('en-CA', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <span className="header-leaf">🍁</span>
          <div>
            <h1 className="header-title">MLSE Dashboard</h1>
            <p className="header-subtitle">Toronto Maple Leafs Hub</p>
          </div>
        </div>
        <p className="header-date">{today}</p>
      </div>
    </header>
  );
}
