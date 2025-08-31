import React, { useState, useEffect } from 'react';
import './Hero.css';
import bitcoin from '../assets/bitcoin.png';

const Hero = () => {
  const [countdown, setCountdown] = useState({
    days: 10,
    hours: 20,
    minutes: 11,
    seconds: 5
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="floating-bitcoin bitcoin-1">₿</div>
        <div className="floating-bitcoin bitcoin-2">₿</div>
        <div className="floating-bitcoin bitcoin-3">₿</div>
        <div className="floating-bitcoin bitcoin-4">₿</div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-left animate-fade-in-left">
            <div className="countdown-section">
              <h2 className="countdown-title">Launch Begins In</h2>
              <div className="countdown-timer">
                <div className="countdown-item">
                  <div className="countdown-number">{countdown.days}</div>
                  <div className="countdown-label">Days</div>
                </div>
                <div className="countdown-item">
                  <div className="countdown-number">{countdown.hours}</div>
                  <div className="countdown-label">Hours</div>
                </div>
                <div className="countdown-item">
                  <div className="countdown-number">{countdown.minutes}</div>
                  <div className="countdown-label">Minutes</div>
                </div>
                <div className="countdown-item">
                  <div className="countdown-number">{countdown.seconds}</div>
                  <div className="countdown-label">Seconds</div>
                </div>
              </div>
            </div>
            
            <h1 className="hero-title">
              <span className="company-name">CHOWTHAN INVESTMENT</span>
              <span className="company-type">SERVICE PRIVATE LIMITED</span>
            </h1>
            
            <p className="hero-subtitle">
              Empowering Your Future with Secure and Innovative Crypto Solutions
            </p>
            
            <div className="hero-buttons">
              <button className="btn btn-primary">Discover More</button>
              <button className="btn btn-secondary">Learn About Crypto</button>
            </div>
          </div>
          
          <div className="hero-right animate-fade-in-right">
            <div className="hero-image">
              <div className="rotating-bitcoin"><img src={bitcoin} alt="Bitcoin" height={400} width={350}  /></div>
              <div className="crypto-graphics">
                <div className="crypto-chart"></div>
                <div className="crypto-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" fill="currentColor"></path>
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.71,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" fill="currentColor"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="currentColor"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
