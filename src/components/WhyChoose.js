import React, { useRef } from "react";
import "./WhyChoose.css";

const WhyChoose = () => {
  const reasons = [
    {
      id: 1,
      title: "Trust & Security",
      description: "Clear, ethical, and customer-first practices.",
      icon: "🛡️",
      color: "var(--primary-blue)",
    },
    {
      id: 2,
      title: "Secure Solutions",
      description: "AI-powered and blockchain-backed platforms with bank-level security.",
      icon: "🔐",
      color: "var(--secondary-blue)",
    },
    {
      id: 3,
      title: "Inclusive Growth",
      description: "Creating jobs, supporting rural development, and investing in education.",
      icon: "🌱",
      color: "var(--accent-gold)",
    },
    {
      id: 4,
      title: "Proven Expertise",
      description: "Experienced leadership and professional advisory team.",
      icon: "🎯",
      color: "var(--accent-orange)",
    },
    {
      id: 5,
      title: "Innovation-Driven",
      description: "Continuous evolution to meet global financial and social challenges.",
      icon: "🚀",
      color: "var(--primary-blue)",
    },
  ];

  const carouselRef = useRef(null);

  const scroll = (direction) => {
    if (!carouselRef.current) return;
    const scrollAmount = carouselRef.current.clientWidth;
    if (direction === "left") {
      carouselRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="why-choose section">
      <div className="container">
        <div className="why-choose-header">
          <h2 className="section-title">
            Why to choose Chowthan Investment Service Private Limited
          </h2>
          <p className="section-subtitle">
            Behind every number and transaction is a person with a story. Our customers share how they've built 
            confidence, achieved milestones, and discovered new possibilities with crypto—proving that real trust 
            comes from real results.
          </p>
        </div>

        <div className="carousel-wrapper">
          <button
            className="carousel-btn carousel-btn-left"
            onClick={() => scroll("left")}
            aria-label="Scroll left"
          >
            ‹
          </button>

          <div className="reasons-carousel" ref={carouselRef} tabIndex={0}>
            {reasons.map((reason) => (
              <div
                key={reason.id}
                className="reason-card"
                style={{ borderColor: reason.color }}
              >
                <div className="reason-icon" style={{ color: reason.color }}>
                  {reason.icon}
                </div>
                <h3 className="reason-title">{reason.title}</h3>
                <p className="reason-description">{reason.description}</p>
                <div className="reason-hover-effect"></div>
              </div>
            ))}
          </div>

          <button
            className="carousel-btn carousel-btn-right"
            onClick={() => scroll("right")}
            aria-label="Scroll right"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
