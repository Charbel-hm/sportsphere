import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './login.css';
import logo from '../images/logos/logo.png';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/login', {
        username,
        password,
      });

      if (response.data.token) {
        // Store both token and user data in localStorage
        localStorage.setItem('authToken', response.data.token);
        localStorage.setItem('userData', JSON.stringify(response.data.user));
        
        // Pass the user data to the app state
        onLogin(response.data.user);
        
        navigate('/profile');
      } else {
        setError(response.data.error || 'Incorrect password');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'User Not Found!');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Sports Sphere</h1>
        <img src={logo} alt="Sport Sphere Logo" className='loginlogo' />
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            className="login-input"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="login-input"
            required
          />
          <button type="submit" className="login-button">Log In</button>
        </form>
        {error && <p className="error-message">{error}</p>}
        <div className="signup-link">
          <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;