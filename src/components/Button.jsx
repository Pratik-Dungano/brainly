import React from 'react';
import './Button.css';

const Button = ({ 
  variant = 'primary', 
  children, 
  leftIcon, 
  rightIcon, 
  onClick, 
  className = '',
  ...props 
}) => {
  return (
    <button 
      className={`btn btn-${variant} ${className}`}
      onClick={onClick}
      {...props}
    >
      {leftIcon && (
        <div className="btn-icon-left">
          {leftIcon}
        </div>
      )}
      
      <span className="btn-text">{children}</span>
      
      {rightIcon && (
        <div className="btn-icon-right">
          {rightIcon}
        </div>
      )}
    </button>
  );
};

export default Button;

