import React from "react";
import "./Testimonials.css";

// Import your avatar images from assets folder
import men1 from "../assets/men1.jpeg";
import men2 from "../assets/men2.jpeg";
import men3 from "../assets/men3.jpeg";
import women1 from "../assets/women1.jpeg";
import women12 from "../assets/women12.jpeg";
import women3 from "../assets/women3.jpeg";

const testimonials = [
  {
    id: 1,
    name: "Rajesh S",
    position: "Crypto Investor",
    review:
      "Excellent customer support and secure system. I gained huge confidence by joining here!",
    rating: 4.0,
    avatar: men1,
  },
  {
    id: 2,
    name: "Priya M",
    position: "Business Analyst",
    review:
      "The services are reliable and best platform for steady growth in crypto investments.",
    rating: 5.0,
    avatar: women1,
  },
  {
    id: 3,
    name: "Anil K",
    position: "Branch Manager",
    review: "Great experience! Safe, secure and easy to grow wealth. Highly recommended.",
    rating: 4.0,
    avatar: men2,
  },
  {
    id: 4,
    name: "Sneha R",
    position: "Teacher",
    review:
      "I feel confident and motivated at Chowthan! Their support system is great for learners.",
    rating: 5.0,
    avatar: women12,
  },
  {
    id: 5,
    name: "Vikram T",
    position: "Finance Head",
    review: "Professional approach and transparent services. Best experience ever!",
    rating: 5.0,
    avatar: men3,
  },
  {
    id: 6,
    name: "Asha P",
    position: "Business Owner",
    review:
      "Great platform for growth. Highly trusted and recommended by many experts.",
    rating: 5.0,
    avatar: women3,
  },
];

const renderStars = (rating) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  for (let i = 0; i < fullStars; i++) {
    stars.push(
      <span key={i} className="star full" aria-hidden="true">
        ★
      </span>
    );
  }

  if (hasHalfStar) {
    stars.push(
      <span key="half" className="star half" aria-hidden="true">
        ★
      </span>
    );
  }

  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars.push(
      <span key={`empty-${i}`} className="star empty" aria-hidden="true">
        ★
      </span>
    );
  }

  return <div className="stars" aria-label={`${rating} out of 5 stars`}>{stars}</div>;
};

const Testimonials = () => {
  return (
    <section className="testimonials section" aria-label="Customer testimonials">
      <div className="container">
        <div className="testimonials-header">
          <h2 className="section-title">Our Customers Speak for Us</h2>
          <p className="section-subtitle">
            Behind every number and transaction is a person with a story. Our customers share how they've built confidence,
            achieved milestones, and discovered new possibilities with crypto—proving that real trust comes from real results.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.id}
              className="testimonial-card animate-fade-in-up"
              style={{ animationDelay: `${index * 0.12}s` }}
              tabIndex={0}
            >
              <div className="testimonial-header">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="customer-avatar"
                  loading="lazy"
                />
                <div className="customer-info">
                  <h4 className="customer-name">{testimonial.name}</h4>
                  <p className="customer-position">{testimonial.position}</p>
                </div>
              </div>

              <div className="rating-and-review">
                {renderStars(testimonial.rating)}
                <span className="rating-number">{testimonial.rating.toFixed(1)}</span>
              </div>

              <blockquote className="testimonial-content">
                <p className="testimonial-text">"{testimonial.review}"</p>
              </blockquote>

              <div className="testimonial-quote" aria-hidden="true">❝</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
