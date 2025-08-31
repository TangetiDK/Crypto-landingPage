import React from 'react';
import './Footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faXTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <div className="logo-icon">₿</div>
              <div className="logo-text">
                <span className="logo-main">CHOWTHAN</span>
                <span className="logo-sub">INVESTMENT</span>
                <span className="logo-type">SERVICE PRIVATE LIMITED</span>
              </div>
            </div>
            <p className="footer-description">
              Empowering Your Future with Secure and Innovative Crypto Solutions
            </p>
            <div className="social-links">
              <span>Follow Us</span>
              <div className="social-icons">
                <a href="#" className="social-icon">
                  <FontAwesomeIcon icon={faFacebook} />
                </a>
                <a href="#" className="social-icon">
                  <FontAwesomeIcon icon={faXTwitter} />
                </a>
                <a href="#" className="social-icon">
                  <FontAwesomeIcon icon={faInstagram} />
                </a>
              </div>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#team">Our Team</a></li>
              <li><a href="#about">About us</a></li>
              <li><a href="#contact">Contact us</a></li>
              <li><a href="#blogs">Blogs</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Our Services</h4>
            <ul className="footer-links">
              <li><a href="#services">Paywallet</a></li>
              <li><a href="#services">Village marts</a></li>
              <li><a href="#services">Stable employment</a></li>
              <li><a href="#services">Chowthan Modal Schools</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Working Hours</h4>
            <p className="working-hours">
              Monday to Saturday<br />
              9.00 AM TO 7:00PM
            </p>
            
            <h4>Contact Details</h4>
            <div className="contact-info">
              <p>📞 9121129968</p>
              <p>✉️ info@paywalletinvestment.com</p>
              <p>📍 Bachala Balaiah Sanjeevamma Nilayam,<br />
                  Santhapeta, Ongole,<br />
                  Andhrapadesh, 523271</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 Chowthan Investment Service Private Limited. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
