/* eslint-disable */
import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';

export function mountVoiceOverlay() {
  const el = document.createElement('div');
  el.style.position = 'fixed';
  el.style.right = '12px';
  el.style.bottom = '72px';
  el.style.zIndex = '9999';
  document.body.appendChild(el);
  ReactDOM.render(<Overlay />, el);
}

function Overlay() {
  const [status, setStatus] = useState('Voice Spells: Initializing…');
  const [last, setLast] = useState('');

  useEffect(() => {
    window.__voiceSpellsSet = (s) => setStatus(s);
    window.__voiceSpellsLast = (s) => setLast(s);
  }, []);

  return (
    <div style={{
      padding: '8px 12px',
      background: 'rgba(10,10,30,0.6)',
      border: '1px solid rgba(160,160,255,0.5)',
      borderRadius: 8,
      color: '#cfd8ff',
      fontFamily: 'Inter, sans-serif',
      fontSize: 12,
    }}
    >
      <div>{status}</div>
      {last ? (
        <div style={{ color: '#9fb3ff' }}>
          Last:
          {last}
        </div>
      ) : null}
    </div>
  );
}
