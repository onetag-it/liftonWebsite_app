<<<<<<< HEAD
import React from 'react';

export default function Card({ title, children }) {
  return (
    <div style={{ border: '1px solid #eee', padding: '1rem', borderRadius: '8px' }}>
      {title && <h3 style={{ marginTop: 0 }}>{title}</h3>}
      <div>{children}</div>
    </div>
  );
}
=======

import React from 'react';

const Card = ({ children, className = '', ...props }) => {
  return (
    <div 
      className={`bg-white rounded-2xl shadow-sm border border-slate-100 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
>>>>>>> your-branch-dev-aman
