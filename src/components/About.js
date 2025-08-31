import React from 'react';
import './About.css';
import illustration from '../assets/Illustration.png';

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about-content">
          <div className="about-left animate-fade-in-left">
            <div className="about-image">
              <div className="image-placeholder">
                <div className="bitcoin-symbol"><img src={illustration} alt="Bitcoin Symbol" height={"100%"} width={"100%"} /></div>
                <div className="crypto-pattern"></div>
              </div>
            </div>
          </div>
          
          <div className="about-right animate-fade-in-right">      
            <div className="about-features">
              <div className="feature-item">
                <div className="feature-icon">🔒</div>
                <div className="feature-text">
                  <h4>Secure & Transparent</h4>
                  <p>Bank-level security with blockchain transparency</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">🤖</div>
                <div className="feature-text">
                  <h4>AI-Powered</h4>
                  <p>Intelligent solutions for better investment decisions</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">🌱</div>
                <div className="feature-text">
                  <h4>Sustainable Growth</h4>
                  <p>Building lasting progress and empowered communities</p>
                </div>
              </div>
            </div>
            
            <div className="about-actions">
              <button className="btn btn-primary">Learn More</button>
              <button className="btn btn-secondary">Our Mission</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
