import React from 'react';
import { Link } from 'react-router-dom';
import './Registration.css';

function Registration() {
  return (
    <div className="registration-page">
      <section className="registration-section">
        <div className="registration-content">
          <img 
            src={require('../../images/funteam.jpg')} 
            alt="Fun Team Match"
            className="team-image"
          />
          <div className="registration-text">
            <h2>Join the Fun! Become Part of the Action</h2>
            <p>
              Sports is all about teamwork, passion, and fun. Join us and register your team for thrilling tournaments.
              Whether you're here for competition or just fun, there's a place for everyone!
            </p>
          </div>
        </div>
        <Link to="/registration-form">
          <button className="register-btn">Register Now</button>
        </Link>
      </section>
    </div>
  );
}

export default Registration;
