"use client";

import { useState } from "react";

const Button = ({ children, onClick, className = "" }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);

  return (
    <button 
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsActive(false);
      }}
      onMouseDown={() => setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
      style={{
        cursor: 'pointer',
        backgroundColor: isHovered ? '#c46647' : '#db7858',
        transform: isActive ? 'scale(0.95)' : isHovered ? 'scale(1.05)' : 'scale(1)',
        transition: 'all 0.3s ease',
        boxShadow: isHovered ? '0 10px 25px rgba(0,0,0,0.2)' : 'none',
      }}
      className={`text-white px-6 py-3 sm:px-8 sm:py-3 rounded focus:outline-none focus:ring-2 focus:ring-[#db7858] focus:ring-offset-2 text-sm sm:text-base font-medium select-none ${className}`}
    >
      {children}
    </button>
  );
};
export default Button;
