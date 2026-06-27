import React from 'react';

/**
 * Simple animated loading indicator shown while data is being fetched.
 *
 * @param {{ message?: string }} props
 */
export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="spinner-wrapper">
      <div className="spinner" aria-label="Loading" />
      <p className="spinner-text">{message}</p>
    </div>
  );
}
