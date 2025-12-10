"use client";

import { useState, useEffect } from "react";
import { BiMenu } from "react-icons/bi";
import { AiOutlineClose } from "react-icons/ai";
import { BsSun, BsMoon } from "react-icons/bs";
import { useDarkMode } from "@/app/DarkModeContext";

const Navbar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [logoHovered, setLogoHovered] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Detect which section is currently in view
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { name: "Home", element: null, position: 0 },
        { name: "Consumer", element: document.querySelector('#products'), position: 0 },
        { name: "Explore", element: document.querySelector('#gallery'), position: 0 },
        { name: "Contact", element: document.querySelector('#contact'), position: 0 },
      ];

      // Get positions of all sections
      sections.forEach(section => {
        if (section.element) {
          section.position = section.element.getBoundingClientRect().top + window.scrollY;
        }
      });

      const scrollPosition = window.scrollY + 200;
      let currentSection = "Home";

      // Find the section that matches the current scroll position
      for (let i = sections.length - 1; i >= 0; i--) {
        if (scrollPosition >= sections[i].position) {
          currentSection = sections[i].name;
          break;
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleMenu = () => {
    setToggleMenu(!toggleMenu);
  };

  const handleNavClick = (item) => {
    console.log('=== NAVBAR CLICK ===');
    console.log('Professional check:', item === 'Professional');
    console.log('Enterprise check:', item === 'Enterprise');
    // Close mobile menu if open
    setToggleMenu(false);
    
    // Direct scroll to products for all product-related items
    if (item === "Home") {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (item === "Consumer" || item === "Professional" || item === "Enterprise") {
      console.log('Scrolling to products section');
      const element = document.querySelector('#products');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (item === "Explore") {
      const element = document.querySelector('#gallery');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (item === "Contact") {
      const element = document.querySelector('#contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const menuItems = ["Home", "Consumer", "Explore", "Contact"];

  if (!mounted) return null;

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-300 ${isDarkMode ? 'bg-[#1a1a1a] shadow-lg' : 'bg-white shadow-sm'}`}>
      <div className="container mx-auto">
        <nav className={`flex items-center justify-between px-5 py-4 ${isDarkMode ? 'text-white' : 'text-black'}`}>
          <div className="flex-shrink-0">
            <h3 
              style={{ 
                cursor: 'pointer',
                color: logoHovered ? '#db7858' : isDarkMode ? '#fff' : '#000',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={() => setLogoHovered(true)}
              onMouseLeave={() => setLogoHovered(false)}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold select-none"
            >
              DJI
            </h3>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:flex-1 md:justify-end md:gap-4">
            <ul className="flex items-center justify-end gap-6 lg:gap-8">
              {menuItems.map((item, idx) => (
                <li 
                  key={idx}
                  role="button"
                  tabIndex={0}
                  style={{ 
                    cursor: 'pointer',
                    color: activeSection === item ? '#ef4444' : hoveredItem === item ? '#ef4444' : isDarkMode ? '#e0e0e0' : '#27272a',
                    transition: 'color 0.3s ease',
                    userSelect: 'none',
                  }}
                  onMouseEnter={() => setHoveredItem(item)}
                  onMouseLeave={() => setHoveredItem(null)}
                  onClick={() => {
                    console.log('Item clicked:', item);
                    handleNavClick(item);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      handleNavClick(item);
                    }
                  }}
                  className="text-sm lg:text-base font-medium relative group select-none"
                >
                  {item}
                  <span 
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      width: activeSection === item || hoveredItem === item ? '100%' : '0%',
                      height: '2px',
                      backgroundColor: '#ef4444',
                      transition: 'width 0.3s ease',
                    }}
                  ></span>
                </li>
              ))}
            </ul>

            {/* Dark Mode Toggle Button */}
            <button
              onClick={toggleDarkMode}
              style={{ cursor: 'pointer' }}
              className={`p-2 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#db7858] ${isDarkMode ? 'bg-[#2a2a2a] text-yellow-400 hover:bg-[#3a3a3a]' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <BsSun size={20} /> : <BsMoon size={20} />}
            </button>
          </div>

          {/* Mobile Menu Button and Dark Mode */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Dark Mode Toggle for Mobile */}
            <button
              onClick={toggleDarkMode}
              style={{ cursor: 'pointer' }}
              className={`p-2 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#db7858] ${isDarkMode ? 'bg-[#2a2a2a] text-yellow-400' : 'bg-gray-100 text-gray-700'}`}
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <BsSun size={20} /> : <BsMoon size={20} />}
            </button>

            {/* Mobile Menu Button */}
            <button 
              type="button"
              onClick={handleToggleMenu}
              style={{ cursor: 'pointer' }}
              className={`p-2 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#db7858] z-50 ${isDarkMode ? 'hover:bg-[#2a2a2a]' : 'hover:bg-gray-100'}`}
              aria-label="Toggle menu"
            >
              {toggleMenu ? <AiOutlineClose size={28} color={isDarkMode ? '#fff' : '#000'} /> : <BiMenu size={28} color={isDarkMode ? '#fff' : '#000'} />}
            </button>
          </div>

          {/* Mobile Menu Dropdown */}
          {toggleMenu && (
            <div className={`fixed inset-x-0 top-[70px] shadow-2xl z-40 animate-slideDown ${isDarkMode ? 'bg-[#2a2a2a]' : 'bg-[#1a1a2e]'}`}>
              <ul className={`${isDarkMode ? 'text-white' : 'text-white'} py-4 px-6 space-y-1`}>
                {menuItems.map((item, idx) => (
                  <li 
                    key={idx}
                    onClick={() => handleNavClick(item)}
                    style={{ cursor: 'pointer' }}
                    className={`py-3 px-4 rounded-lg transition-all duration-300 hover:bg-[#db7858] hover:translate-x-2 ${
                      activeSection === item ? "bg-[#db7858]" : ""
                    }`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </nav>
      </div>
      
      {/* Overlay for mobile menu */}
      {toggleMenu && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setToggleMenu(false)}
          style={{ cursor: 'pointer' }}
        ></div>
      )}
    </header>
  );
};
export default Navbar;
