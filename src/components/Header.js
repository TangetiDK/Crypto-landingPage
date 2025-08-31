import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">₿</div>
            <div className="logo-text">
              <span className="logo-main">CHOWTHAN</span>
              <span className="logo-sub">INVESTMENT</span>
            </div>
          </div>

          <nav className={`nav ${isMobileMenuOpen ? 'open' : ''}`}>
            <ul className="nav-list">
              <li><a href="#home" onClick={closeMobileMenu}>Home</a></li>
              <li><a href="#services" onClick={closeMobileMenu}>Services</a></li>
              <li><a href="#team" onClick={closeMobileMenu}>Our Team</a></li>
              <li><a href="#about" onClick={closeMobileMenu}>About us</a></li>
              <li><a href="#contact" onClick={closeMobileMenu}>Contact us</a></li>
              <li><a href="#blogs" onClick={closeMobileMenu}>Blogs</a></li>
            </ul>
          </nav>

          <div className="header-actions">
            <button className="btn btn-primary">Get Started</button>
            <button 
              className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
              onClick={toggleMobileMenu}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
