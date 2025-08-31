import React from "react";
import "./AboutIntro.css";

const AboutIntro = () => (
  <div className="about-intro-card card-with-grid-bg">
    <h1 className="about-intro-title">
      Welcome To Chowthan Investment Service Private Limited
    </h1>
    <h3 className="about-intro-desc">
      Introducing your trusted partner for secure, transparent, and innovative financial solutions.
      we combine the power of AI, blockchain, and sustainable development to deliver inclusive opportunities for individuals, businesses, and communities.
    </h3>
    {/* <p className="about-intro-desc">
      From digital investments to rural empowerment and education, we are redefining the future of finance—built on trust, growth, and responsibility.
    </p> */}
    <form className="about-intro-form">
      <input
        type="email"
        className="about-intro-input"
        placeholder="Enter your email"
        autoComplete="off"
      />
      <button type="submit" className="about-intro-btn">
        Search
      </button>
    </form>
  </div>
);

export default AboutIntro;
