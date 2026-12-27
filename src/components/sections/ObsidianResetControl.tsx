'use client';

import { useState } from 'react';

export default function ObsidianResetControl() {
  const [status, setStatus] = useState('');

  const resetLocalState = () => {
    try {
      localStorage.removeItem('dwh-obsidian-learning-v1');
      localStorage.removeItem('dwh-obsidian-memory-v1');
      window.dispatchEvent(new CustomEvent('dwh:obsidian-reset'));
      setStatus('Obsidian’s local behavioural state has been reset.');
    } catch {
      setStatus('Local storage is unavailable in this browser.');
    }
  };

  return (
    <div style={{ marginTop: '16px' }}>
      <button type="button" className="btn-outline-dark" onClick={resetLocalState}>
        Reset Obsidian learned state
      </button>
      <p role="status" aria-live="polite" style={{ marginTop: '10px', fontSize: '14px', fontWeight: 600 }}>
        {status}
      </p>
    </div>
  );
}
