
import React from 'react';

const PrimaryButton = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-full transition-all duration-300';
  
  const variants = {
    primary: 'text-white bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl',
    outline: 'text-blue-600 bg-transparent border-2 border-blue-600 hover:bg-blue-50',
    white: 'text-blue-600 bg-white hover:bg-blue-50 shadow-lg',
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;
