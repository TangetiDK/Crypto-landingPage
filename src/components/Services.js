// import React from 'react';
// import './Services.css';

// const Services = () => {
//   const services = [
//     {
//       id: 1,
//       number: "01",
//       title: "Pay Wallet",
//       description: "A decentralized, AI-powered wallet for crypto and INR—secure, transparent, and bank-level trusted.",
//       icon: "💳",
//       color: "var(--primary-blue)"
//     },
//     {
//       id: 2,
//       number: "02",
//       title: "Village Mart",
//       description: "Essential goods from farmers to families—empowering rural jobs and ensuring affordability.",
//       icon: "🏪",
//       color: "var(--accent-gold)"
//     },
//     {
//       id: 3,
//       number: "03",
//       title: "Stable Employment",
//       description: "1,200+ staff, 200+ branches, and fixed monthly salaries with secure, compliant careers.",
//       icon: "👥",
//       color: "var(--accent-orange)"
//     },
//     {
//       id: 4,
//       number: "04",
//       title: "Chowthan Modal Schools",
//       description: "World-class CBSE schools with full support, housing, and a ₹40L grant for graduates.",
//       icon: "🎓",
//       color: "var(--secondary-blue)"
//     }
//   ];

//   return (
//     <section id="services" className="services section">
//       <div className="container">
//         <div className="services-header">
//           <h2 className="section-title">Our Services</h2>
//           <p className="section-subtitle">
//             By leading with innovation and responsibility, our key initiatives set the foundation for lasting progress, 
//             financial growth, and empowered communities.
//           </p>
//         </div>
        
//         <div className="services-grid">
//           {services.map((service, index) => (
//             <div 
//               key={service.id} 
//               className={`service-card animate-scale-in`}
//               style={{ animationDelay: `${index * 0.1}s` }}
//             >
//               <div className="service-number" style={{ color: service.color }}>
//                 {service.number}
//               </div>
//               <div className="service-icon">
//                 {service.icon}
//               </div>
//               <h3 className="service-title">{service.title}</h3>
//               <p className="service-description">{service.description}</p>
//               <div className="service-hover-effect"></div>
//             </div>
//           ))}
//         </div>
        
//         <div className="services-cta">
//           <button className="btn btn-primary">See More Services</button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Services;

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWallet,
  faHouse,
  faBriefcase,
  faSchool,
} from "@fortawesome/free-solid-svg-icons";
import PropTypes from "prop-types";
// import { faAsymmetrik } from "@fortawesome/free-brands-svg-icons";
import "./Services.css"; 

const serviceList = [
  {
    icon: faWallet,
    title: "Pay Wallet",
    description:
      "A decentralized, AI-powered wallet for crypto and INR—secure, transparent, and bank-level trusted.",
  },
  {
    icon: faHouse,
    title: "Village Mart",
    description:
      "Essential goods from farmers to families—empowering rural jobs and ensuring affordability.",
  },
  {
    icon: faBriefcase,
    title: "Stable Employment",
    description:
      "1,200+ staff, 200+ branches, and fixed monthly salaries with secure, compliant careers.",
  },
  {
    icon: faSchool,
    title: "Chowthan Modal Schools",
    description:
      "World-class CBSE schools with full support, housing, and a ₹40L grant for graduates.",
  },
];

const ServiceItem = ({ service }) => (
  <div className="service-item">
    <div className="service-item-inner">
      <div className="service-icon">
        <FontAwesomeIcon icon={service.icon} />
      </div>
      <h5 className="service-title">{service.title}</h5>
      <p className="service-description">{service.description}</p>
    </div>
  </div>
);

ServiceItem.propTypes = {
  service: PropTypes.object.isRequired,
};

function ShapeOne() {
  return (
    <svg
      className="shape-one"
      width="405"
      height="626"
      viewBox="0 0 405 626"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="-302.65"
        y="296.986"
        width="433.92"
        height="140"
        rx="73.8464"
        transform="rotate(-33.796 -302.65 296.986)"
        fill="#7434F8"
        fillOpacity="0.5"
      />
      <rect
        x="-315"
        y="502.403"
        width="666.584"
        height="140"
        rx="73.8464"
        transform="rotate(-33.796 -315 502.403)"
        fill="#FAA515"
        fillOpacity="0.5"
      />
    </svg>
  );
}

function ShapeTwo() {
  return (
    <svg
      className="shape-two"
      width="340"
      height="658"
      viewBox="0 0 495 778"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="389" cy="389" r="389" fill="#0d6efd" fillOpacity="0.19" />
    </svg>
  );
}

const Services = () => {
  return (
    <section className="service20-section">
      <ShapeOne />
      <ShapeTwo />

      <div className="container">
        <div className="grid">
          <div className="intro-col">
            <h1 className="intro-title">
              Our Services
            </h1>
            <p className="intro-text">
              By leading with innovation and responsibility, our key initiatives set the foundation for lasting progress, financial growth, and empowered communities.
            </p>
          </div>
          <div className="services-col">
            <div className="services-grid">
              <div className="services-column">
                {serviceList.slice(0, 2).map((service, i) => (
                  <ServiceItem key={i} service={service} />
                ))}
              </div>

              <div className="services-column services-column-offset">
                {serviceList.slice(2, 4).map((service, i) => (
                  <ServiceItem key={i} service={service} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

