// import React, { useState } from 'react';
// import './Contact.css';

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     message: ''
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Handle form submission here
//     console.log('Form submitted:', formData);
//   };

//   return (
//     <section id="contact" className="contact section">
//       <div className="container">
//         <div className="contact-header">
//           <h2 className="section-title">Talk to Our Trusted Advisors at Chowthan Investment Service Private Limited</h2>
//           <p className="section-subtitle">
//             Our experienced advisors are ready to guide you through crypto investments with personalized strategies.
//           </p>
//         </div>
        
//         <div className="contact-content">
//           <div className="contact-info animate-fade-in-left">
//             <div className="contact-item">
//               <div className="contact-icon">📞</div>
//               <div className="contact-details">
//                 <h4>Phone</h4>
//                 <p>9121129968</p>
//               </div>
//             </div>
            
//             <div className="contact-item">
//               <div className="contact-icon">✉️</div>
//               <div className="contact-details">
//                 <h4>Email</h4>
//                 <p>info@paywalletinvestment.com</p>
//               </div>
//             </div>
            
//             <div className="contact-item">
//               <div className="contact-icon">📍</div>
//               <div className="contact-details">
//                 <h4>Address</h4>
//                 <p>
//                   Bachala Balaiah Sanjeevamma Nilayam,<br />
//                   Santhapeta, Ongole,<br />
//                   Andhrapadesh, 523271
//                 </p>
//               </div>
//             </div>
            
//             <div className="contact-item">
//               <div className="contact-icon">🕒</div>
//               <div className="contact-details">
//                 <h4>Working Hours</h4>
//                 <p>Monday to Saturday<br />9.00 AM TO 7:00PM</p>
//               </div>
//             </div>
//           </div>
          
//           <div className="contact-form-container animate-fade-in-right">
//             <form className="contact-form" onSubmit={handleSubmit}>
//               <div className="form-group">
//                 <input
//                   type="text"
//                   name="name"
//                   placeholder="Your Name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
              
//               <div className="form-group">
//                 <input
//                   type="email"
//                   name="email"
//                   placeholder="Your Email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
              
//               <div className="form-group">
//                 <input
//                   type="tel"
//                   name="phone"
//                   placeholder="Your Phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
              
//               <div className="form-group">
//                 <textarea
//                   name="message"
//                   placeholder="Your Message"
//                   value={formData.message}
//                   onChange={handleChange}
//                   rows="5"
//                   required
//                 ></textarea>
//               </div>
              
//               <button type="submit" className="btn btn-primary">
//                 Submit
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;

import React, { useState } from "react";
import "./Contact.css";

const ContactForm = () => {
  const [validated, setValidated] = useState(false);
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }
    setValidated(true);
  };

  return (
    <form
      className="contact-form"
      noValidate
      validated={validated}
      onSubmit={handleSubmit}
    >
      <div className="form-group">
        <input type="text" placeholder="Enter Name" />
      </div>
      <div className="form-group">
        <input type="email" placeholder="Enter Email" />
      </div>
      <div className="form-group">
        <input type="text" placeholder="Enter Phone Number" />
      </div>
      <div className="form-group">
        <textarea name="message" placeholder="Enter Message" rows="4"></textarea>
      </div>
      <div className="submit-btn-container">
        <button type="submit">Submit</button>
      </div>
    </form>
  );
};

const ContactFormCard = () => (
  <div className="contact-form-card">
    <h2>Contact Us</h2>
    {/* <p>Our experienced advisors are ready to guide you through crypto investments with personalized strategies</p> */}
    <ContactForm />
  </div>
);

const Contact = () => {
  return (
    <section className="ezy__contact11 light bg-white dark-bg">
      <div
        className="background-image-container"
        style={{
          backgroundImage:
            "url(https://cdn.easyfrontend.com/pictures/contact/contact_11.png)",
        }}
      >
        <div className="container">
          <div className="grid">
            <div className="text-content">
              <h1 className="heading">Get in Touch</h1>
              <h2 className="description">
                Talk to Our Trusted Advisors at Chowthan Investment Service Private Limited!
              </h2>
              <p>Our experienced advisors are ready to guide you through crypto investments with personalized strategies</p>
            </div>
            <div className="form-content">
              <ContactFormCard />
            </div>
          </div>
        </div>
      </div>
      <div className="ezy__contact11-blank-card"></div>
    </section>
  );
};

export default Contact;

