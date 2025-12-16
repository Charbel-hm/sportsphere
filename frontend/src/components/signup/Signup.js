import React, { useState } from 'react';
import axios from 'axios';
import './signup.css';
import validator from 'validator';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

const Signup = () => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [ageError, setAgeError] = useState('');
  const [backendError, setBackendError] = useState('');
  const [showPassword, setShowPassword] = useState(false); // State for password visibility

  const handleSubmit = async (e) => {
    e.preventDefault();
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    if (age < 18) {
      setAgeError('You must be at least 18 years old to sign up.');
      return;
    } else {
      setAgeError('');
    }

    try {
      const response = await axios.post('http://localhost:5000/api/signup', {
        username,
        password,
        email,
        firstName,
        lastName,
        dateOfBirth,
        flag_admin: 0,
      });
      console.log(response.data);
      navigate('/profile');
    } catch (error) {
      console.error('Signup failed:', error.response?.data || error.message);
      setBackendError(error.response?.data?.error || 'Signup failed. Please try again.');
    }
  };

  const validatePassword = (value) => {
    if (validator.isStrongPassword(value, {
      minLength: 8, minLowercase: 1,
      minUppercase: 1, minNumbers: 1, minSymbols: 1
    })) {
      setErrorMessage(<span style={{ color: 'green' }}>Is Strong Password</span>);
    } else {
      setErrorMessage(<span style={{ color: 'red' }}>Is Not Strong Password</span>);
    }
  }

  const isFormValid = () => {
    return firstName && lastName && dateOfBirth && email && password && username && validator.isStrongPassword(password);
  }

  return (
    <div className="signup-card">
      <h2>Sign Up</h2>
      {backendError && <span style={{ color: 'red', fontWeight: 'bold' }}>{backendError}</span>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Last Name</label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Date of Birth</label>
          <input
            type="date"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            required
          />
        </div>
        {ageError && <span style={{ color: 'red', fontWeight: 'bold' }}>{ageError}</span>}
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <div style={{ position: 'relative' }}>
            <input
              type={showPassword ? 'text' : 'password'} // Toggle between text and password
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                validatePassword(e.target.value);
              }}
              required
            />
            <button
              type="button"
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
              }}
              onClick={() => setShowPassword(!showPassword)} // Toggle visibility
            >
              <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
            </button>
          </div>
        </div>
        {errorMessage === '' ? null :
          <span style={{
            fontWeight: 'bold',
          }}>{errorMessage}</span>}
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="signup-button" disabled={!isFormValid()}>Sign Up</button>
      </form>
      <p>Already have an account? <Link to="/login" style={{ color: '#0077b6' }}>Login</Link></p>
    </div>
  );
};

export default Signup;