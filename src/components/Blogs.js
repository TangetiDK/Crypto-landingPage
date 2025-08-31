import React from 'react';
import './Blogs.css';
import community from '../assets/community.jpg';
import technology from '../assets/technology.jpg';
import finance from '../assets/finance.jpg';

const Blogs = () => {
  const blogs = [
    {
      id: 1,
      title: "Empowering Financial",
      description: "Chowthan Investments brings cutting-edge crypto solutions and financial tools designed for everyone — bridging gaps and creating opportunities for all.",
      image: finance,
      category: "Finance"
    },
    {
      id: 2,
      title: "AI-Powered Pay Wallet",
      description: "Manage cryptocurrency and INR securely with our intelligent, decentralized wallet. Safe, transparent, and easy-to-use for every investor.",
      image: technology,
      category: "Technology"
    },
    {
      id: 3,
      title: "Village Marts Initiative",
      description: "Connecting farmers directly with families, Village Marts create rural jobs and deliver fresh, affordable goods—strengthening local economies.",
      image: community,
      category: "Community"
    }
  ];

  return (
    <section id="blogs" className="blogs section">
      <div className="container">
        <div className="blogs-header">
          <h2 className="section-title">Blogs</h2>
          <p className="section-subtitle">
            Explore the latest trends in cryptocurrency, financial inclusion, and sustainable growth with Chowthan Investments.
          </p>
        </div>
        
        <div className="blogs-grid">
          {blogs.map((blog, index) => (
            <div 
              key={blog.id} 
              className={`blog-card animate-fade-in-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="blog-image">
                <div className="blog-icon">
                  <img src={blog.image} alt={blog.title} height={"250px"} width={"100%"}/>
                </div>
                <div className="blog-category">{blog.category}</div>
              </div>
              
              <div className="blog-content">
                <h3 className="blog-title">{blog.title}</h3>
                <p className="blog-description">{blog.description}</p>
                <button className="btn btn-primary">Read More</button>
              </div>
              
              <div className="blog-hover-effect"></div>
            </div>
          ))}
        </div>
        
        <div className="blogs-cta">
          <button className="btn btn-secondary">See More Blogs</button>
        </div>
      </div>
    </section>
  );
};

export default Blogs;
