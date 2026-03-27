import React from 'react';

export default function Card({ title, children }) {
  return (
    <div style={{ border: '1px solid #eee', padding: '1rem', borderRadius: '8px' }}>
      {title && <h3 style={{ marginTop: 0 }}>{title}</h3>}
      <div>{children}</div>
    </div>
  );
}
