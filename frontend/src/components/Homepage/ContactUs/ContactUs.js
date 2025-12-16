import React from 'react';
import './ContactUs.css';

function ContactUs() {
  return (
    <div className="contact-banner">
      <div className="contact-text">
        <h1>Contact Us</h1>
        <p>
          We would love to hear from you! Whether you have a question, feedback, or need assistance, feel free to reach out to us. Our team is dedicated to providing you with the best support possible. We understand that every inquiry is important, and we are here to ensure that your experience with us is smooth and enjoyable. Don't hesitate to contact us for any concerns or suggestions you may have; we value your input and are eager to assist you in any way we can.
        </p>
        <a href="mailto:contact@sportsphere.com" className="contact-button">
          Contact Us
        </a>
      </div>
      <div className="contact-image">
        <img
          src={require('../../images/contact-us.png')}
          alt="Contact Us"
        />
      </div>
    </div>
  );
}

export default ContactUs;
