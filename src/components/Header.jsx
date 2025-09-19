import React, { useState, useEffect } from 'react';
import Button from './Button';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Cleanup event listener on component unmount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <div className="logo-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="16" fill="white" fillOpacity="0.2"/>
                <circle cx="16" cy="16" r="8" fill="white"/>
                <circle cx="16" cy="16" r="4" fill="currentColor"/>
              </svg>
            </div>
            <span className="logo-text">Brainly.AI</span>
          </div>

          {/* Navigation Menu */}
          <nav className="navigation">
            <ul className="nav-menu">
              <li className="nav-item">
                <a href="#home" className="nav-link active">Home</a>
              </li>
              <li className="nav-item">
                <a href="#about" className="nav-link">About Us</a>
              </li>
              <li className="nav-item">
                <a href="#technology" className="nav-link">Technology</a>
              </li>
              <li className="nav-item">
                <a href="#solutions" className="nav-link">Solutions</a>
              </li>
              <li className="nav-item">
                <a href="#pricing" className="nav-link">Pricing</a>
              </li>
            </ul>
          </nav>

          {/* Contact Button */}
          <div className="header-cta">
            <Button 
              variant="dark" 
              rightIcon={
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 3L11 3M11 3L11 11M11 3L3 11" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              }
            >
              Contact Us
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="mobile-menu-toggle" aria-label="Toggle mobile menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
