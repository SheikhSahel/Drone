"use client";

import { useState } from "react";
import { BiSearch } from "react-icons/bi";

const SubBar = () => {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [searchHovered, setSearchHovered] = useState(false);

  const linkStyle = (itemName) => ({
    cursor: 'pointer',
    color: hoveredItem === itemName ? '#db7858' : '#969696',
    transition: 'color 0.3s ease',
  });

  const handleStoreClick = () => {
    alert('Redirecting to Store... (In a real app, this would navigate to /store)');
    // In a real app: window.location.href = '/store' or use Next.js router
  };

  const handleLoginClick = () => {
    alert('Redirecting to Login... (In a real app, this would navigate to /login)');
    // In a real app: window.location.href = '/login' or use Next.js router
  };

  const handleRegisterClick = () => {
    alert('Redirecting to Register... (In a real app, this would navigate to /register)');
    // In a real app: window.location.href = '/register' or use Next.js router
  };

  const handleSearchClick = () => {
    const searchTerm = prompt('What would you like to search for?');
    if (searchTerm) {
      alert(`Searching for: ${searchTerm}`);
      // In a real app: navigate to search results page
    }
  };

  return (
    <div className="flex items-center justify-center p-3 md:p-5 md:justify-end border-b border-gray-100">
      <div className="flex items-center justify-center gap-3 sm:gap-5">
        <div className="font-[300] text-[11px] sm:text-[14px] md:text-[16px]">
          <span 
            style={linkStyle('store')}
            onMouseEnter={() => setHoveredItem('store')}
            onMouseLeave={() => setHoveredItem(null)}
            onClick={handleStoreClick}
            className="select-none"
          >
            View Store
          </span>
          <span className="mx-2 sm:mx-3 md:mx-5 text-zinc-950">|</span>
          <span 
            style={linkStyle('login')}
            onMouseEnter={() => setHoveredItem('login')}
            onMouseLeave={() => setHoveredItem(null)}
            onClick={handleLoginClick}
            className="select-none"
          >
            Login
          </span>
          <span className="mx-2 sm:mx-3 md:mx-5 text-zinc-950">|</span>
          <span 
            style={linkStyle('register')}
            onMouseEnter={() => setHoveredItem('register')}
            onMouseLeave={() => setHoveredItem(null)}
            onClick={handleRegisterClick}
            className="select-none"
          >
            Register
          </span>
        </div>
        <button 
          style={{
            cursor: 'pointer',
            transform: searchHovered ? 'scale(1.1)' : 'scale(1)',
            transition: 'all 0.3s ease',
            backgroundColor: searchHovered ? '#f3f4f6' : 'transparent',
          }}
          onMouseEnter={() => setSearchHovered(true)}
          onMouseLeave={() => setSearchHovered(false)}
          onClick={handleSearchClick}
          className="p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-[#db7858]" 
          aria-label="Search"
        >
          <BiSearch className="text-lg sm:text-xl" />
        </button>
      </div>
    </div>
  );
};
export default SubBar;
