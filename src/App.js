import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Team from './components/Team';
import WhyChoose from './components/WhyChoose';
import Testimonials from './components/Testimonials';
import Stats from './components/Stats';
import Blogs from './components/Blogs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';
import AboutIntro from './components/AboutIntro';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner">
          <div className="bitcoin-logo">₿</div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <Header />
      <Hero />
      <AboutIntro />
      <About />
      <Services />
      <Team />
      <WhyChoose />
      <Testimonials />
      <Stats />
      <Blogs />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
