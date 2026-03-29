<<<<<<< HEAD
import React from 'react';

export default function Button({ children, onClick, className = '' }) {
  return (
    <button onClick={onClick} className={`px-4 py-2 rounded-md bg-primary text-white ${className}`}>
      {children}
    </button>
  );
}
=======

import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = 'inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-all';
  
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
    outline: 'border-2 border-slate-200 text-slate-700 hover:border-blue-600 hover:text-blue-600',
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
>>>>>>> your-branch-dev-aman
