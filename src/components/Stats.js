import React, { useState, useEffect } from 'react';
import './Stats.css';

const Stats = () => {
  const [counts, setCounts] = useState({
    cryptocurrencies: 0,
    investors: 0,
    trades: 0,
    wallets: 0,
    products: 0,
    insights: 0
  });

  const stats = [
    {
      id: 1,
      number: 1200,
      label: "Cryptocurrencies Supported",
      suffix: "+",
      icon: "₿"
    },
    {
      id: 2,
      number: 900,
      label: "Satisfied Investors",
      suffix: "+",
      icon: "👥"
    },
    {
      id: 3,
      number: 350,
      label: "Successful Trades Executed",
      suffix: "+",
      icon: "📈"
    },
    {
      id: 4,
      number: 500,
      label: "Wallets Secured",
      suffix: "+",
      icon: "🔐"
    },
    {
      id: 5,
      number: 100,
      label: "Blockchain Products Supported",
      suffix: "+",
      icon: "🔗"
    },
    {
      id: 6,
      number: 1200,
      label: "Market Insights Delivered",
      suffix: "+",
      icon: "📊"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startCounting();
          }
        });
      },
      { threshold: 0.5 }
    );

    const statsSection = document.querySelector('.stats');
    if (statsSection) {
      observer.observe(statsSection);
    }

    return () => observer.disconnect();
  }, []);

  const startCounting = () => {
    stats.forEach((stat, index) => {
      setTimeout(() => {
        animateCount(stat.id, stat.number);
      }, index * 200);
    });
  };

  function easeOutQuad(t) {
  return t * (2 - t);
}

  const animateCount = (id, target) => {
  const duration = 2000;
  let startTimestamp = null;

  const step = (timestamp) => {
    if(!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const easedProgress = easeOutQuad(progress);
    const current = Math.floor(easedProgress * target);

    setCounts(prev => ({
      ...prev,
      [getCountKey(id)]: current
    }));

    if(progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
};

  const getCountKey = (id) => {
    const keys = ['cryptocurrencies', 'investors', 'trades', 'wallets', 'products', 'insights'];
    return keys[id - 1];
  };

  return (
    <section className="stats section">
      <div className="container">
        <div className="stats-header">
          <h2 className="section-title">Proof in the numbers of customer trust.</h2>
        </div>
        
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div 
              key={stat.id} 
              className={`stat-card animate-scale-in`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="stat-icon">
                {stat.icon}
              </div>
              <div className="stat-number">
                {counts[getCountKey(stat.id)]}{stat.suffix}
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
