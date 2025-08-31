import React from 'react';
import './Team.css';
import emp1 from '../assets/emp1.jpeg';
import emp2 from '../assets/emp2.jpeg';
import emp3 from '../assets/emp3.jpeg';
import emp4 from '../assets/emp4.jpeg';
import emp5 from '../assets/emp5.jpeg';
import emp6 from '../assets/emp6.jpeg';
import emp7 from '../assets/emp7.jpeg';
import emp8 from '../assets/emp8.jpeg';
import emp9 from '../assets/emp9.jpeg';
import emp10 from '../assets/emp10.jpeg';
import emp12 from '../assets/emp12.jpeg';
import emp13 from '../assets/emp13.jpeg';
import emp15 from '../assets/emp15.jpeg';
import emp16 from '../assets/emp16.jpeg';
import founder from '../assets/founder.png'


const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: "MAMIDI PRADEEP MAALYADRI",
      position: "Founder & CEO",
      description: "Mr. Mamidi Pradeep Maalyadri, Founder & CEO of Chowthan Investment Service Private Limited, envisioned a platform that combines financial innovation with social responsibility. With years of expertise in finance, blockchain, and business leadership, Pradeep established paywalletinvestments.com to provide secure, transparent, and inclusive financial solutions. His leadership emphasizes ethics, trust, and innovation, driving the company's mission of empowering individuals, businesses, and communities alike.",
      image: founder,
      category: "Founder"
    },
    {
      id: 2,
      name: "P Jagadeshwar Reddy",
      position: "General Manager",
      image: emp1,
      category: "Employee"
    },
    {
      id: 3,
      name: "Gujjula Eshwar Reddy",
      position: "Technical Assistant",
      image: emp2,
      category: "Employee"
    },
    {
      id: 4,
      name: "Pilli Ashwini Reddy",
      position: "Branch Teller",
      image: emp3,
      category: "Employee"
    },
    {
      id: 5,
      name: "Nagireddy Balakrishna",
      position: "Field Officer",
      image: emp4,
      category: "Employee"
    },
    {
      id: 6,
      name: "Shanti Priya",
      position: "Branch Teller",
      image: emp5,
      category: "Employee"
    },
    {
      id: 7,
      name: "Pilli Swetha Reddy",
      position: "Technical Assistant",
      image: emp6,
      category: "Employee"
    },
    {
      id: 8,
      name: "Bezawada Nikitha",
      position: "Cashier",
      image: emp7,
      category: "Employee"
    },
    {
      id: 9,
      name: "Venkata Krishna",
      position: "PRO",
      image: emp8,
      category: "Employee"
    },
    {
      id: 10,
      name: "P Narasimham",
      position: "Teleangana PRO",
      image: emp9,
      category: "Employee"
    },
    {
      id: 11,
      name: "Vangala Srinivas Reddy",
      position: "Teleangana PRO",
      image: emp10,
      category: "Employee"
    },
    {
      id: 12,
      name: "Melam John Paul",
      position: "PRO",
      image: emp12,
      category: "Employee"
    },
    {
      id: 13,
      name: "Boda Mallikarjuna",
      position: "PRO",
      image: emp13,
      category: "Employee"
    },
    {
      id: 14,
      name: "Appanaboyina Leele Venkatarao",
      position: "PRO",
      image: emp15,
      category: "Employee"
    },
    {
      id: 15,
      name: "Palnati Venkateshwarulu",
      position: "PRO",
      image: emp16,
      category: "Employee"
    },
    {
      id: 16,
      name: "Tanneru Padma",
      position: "PRO",
      image: "👩‍💼",
      category: "Employee"
    },
    {
      id: 17,
      name: "Munagala Ankireddy",
      position: "PRO",
      image: "👨‍💼",
      category: "Employee"
    }
  ];

  const [activeCategory, setActiveCategory] = React.useState('all');
  const [visibleMembers, setVisibleMembers] = React.useState(8);

  const categories = ['all', 'Founder', 'Employee'];

  const filteredMembers = teamMembers.filter(member => 
    activeCategory === 'all' || member.category === activeCategory
  );

  const displayedMembers = filteredMembers.slice(0, visibleMembers);

  const loadMore = () => {
    setVisibleMembers(prev => prev + 8);
  };

  return (
    <section id="team" className="team section">
      <div className="container">
        <div className="team-header">
          <h2 className="section-title">Our Team</h2>
          <p className="section-subtitle">
            A passionate group of experts in blockchain, finance, and community development dedicated to building 
            transparent, trustworthy solutions that empower individuals and transform lives. Together, we innovate, 
            lead, and support every step of your journey.
          </p>
        </div>

        <div className="team-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(category);
                setVisibleMembers(8);
              }}
            >
              {category === 'all' ? 'All Members' : category}
            </button>
          ))}
        </div>

        <div className="team-grid">
          {displayedMembers.map((member, index) => (
            <div 
              key={member.id} 
              className={`team-card animate-scale-in`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="team-card-image">
                <div className="member-avatar">
                  <img src={member.image} alt={member.name} height="225px" width="400px" />
                </div>
                {member.category === 'Founder' && (
                  <div className="founder-badge">Founder</div>
                )}
              </div>
              
              <div className="team-card-content">
                <h3 className="member-name">{member.name}</h3>
                <p className="member-position">{member.position}</p>
                {member.description && (
                  <p className="member-description">{member.description}</p>
                )}
              </div>
              
              <div className="team-card-hover">
                <div className="hover-content">
                  <h4>{member.name}</h4>
                  <p>{member.position}</p>
                  <button className="btn btn-secondary">View Profile</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {visibleMembers < filteredMembers.length && (
          <div className="team-cta">
            <button className="btn btn-secondary" onClick={loadMore}>
              See More
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Team;
