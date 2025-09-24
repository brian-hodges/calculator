import React from 'react';
import { ButtonType } from '../types/calculator';

interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  type?: ButtonType;
  className?: string;
  span?: number;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  type = 'number',
  className = '',
  span = 1
}) => {
  const getButtonStyles = () => {
    const baseStyles = "h-16 rounded-xl font-semibold text-lg transition-all duration-150 active:scale-95 shadow-lg hover:shadow-xl";
    
    switch (type) {
      case 'number':
        return `${baseStyles} bg-gray-700 hover:bg-gray-600 text-white`;
      case 'operator':
        return `${baseStyles} bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-white`;
      case 'function':
        return `${baseStyles} bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-400 hover:to-indigo-400 text-white`;
      case 'clear':
        return `${baseStyles} bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-400 hover:to-pink-400 text-white`;
      case 'equals':
        return `${baseStyles} bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-white`;
      default:
        return `${baseStyles} bg-gray-700 hover:bg-gray-600 text-white`;
    }
  };

  return (
    <button
      className={`${getButtonStyles()} ${className} ${span > 1 ? `col-span-${span}` : ''}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};