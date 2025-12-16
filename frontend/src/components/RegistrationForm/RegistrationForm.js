import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import './RegistrationForm.css';


const RegistrationForm = () => {
  const navigate = useNavigate();
  const [countries, setCountries] = useState([]);
  const [sports, setSports] = useState([]);  // State to hold the list of sports
  const [teams, setTeams] = useState([]);
  const [age, setAge] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    yearsOfExperience: '',
    sport: '',
    team: '',
    dateOfBirth: '',
  });

  useEffect(() => {
    // Check if user is authenticated and get user data
    const token = localStorage.getItem('authToken');
    const userData = JSON.parse(localStorage.getItem('userData'));

    if (!token || !userData) {
      alert('Please log in to register for a team');
      navigate('/login');
      return;
    }

    // Fetch user's complete data including DOB from backend
    axios.get(`http://localhost:5000/api/users/${userData.UserID}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(response => {
        const userDetails = response.data;
        console.log('User details received:', userDetails); // Debug log
        
        // Calculate age from DateOfBirth
        if (userDetails.DateOfBirth) {
          const birthDate = moment(userDetails.DateOfBirth);
          const calculatedAge = moment().diff(birthDate, 'years');
          setAge(calculatedAge);

          // Format the date as YYYY-MM-DD
          const formattedDOB = moment(userDetails.DateOfBirth).format('YYYY-MM-DD');
          console.log('Formatted DOB:', formattedDOB); // Debug log
          
          setFormData(prevData => ({
            ...prevData,
            firstName: userDetails.FirstName || '',
            lastName: userDetails.LastName || '',
            email: userDetails.Email || '',
            dateOfBirth: formattedDOB,
          }));
        } else {
          console.log('DateOfBirth is missing from user details');
        }
      })
      .catch(error => {
        console.error('Error fetching user details:', error);
        alert('Error loading user data');
      });

    fetchData();
  }, [navigate]);

  const fetchData = () => {
    // Fetch countries data
    axios.get('https://restcountries.com/v3.1/all')
      .then(response => {
        const countryNames = response.data.map(country => country.name.common);
        setCountries(countryNames);
      })
      .catch(error => console.error('Error fetching countries:', error));

    // Fetch sports data from the backend
    axios.get('http://localhost:5000/api/sports')  // Updated endpoint path
      .then(response => {
        console.log('Sports response:', response.data); // Debug log
        if (Array.isArray(response.data)) {
          const validSports = response.data.map(sportObj => sportObj.sport);
          console.log('Processed sports:', validSports); // Debug log
          setSports(validSports);
        } else {
          console.error('Unexpected response format:', response.data);
        }
      })
      .catch(error => {
        console.error('Error fetching sports:', error);
        if (error.response) {
          console.log('Error response:', error.response.data);
          console.log('Error status:', error.response.status);
          console.log('Error headers:', error.response.headers);
        } else if (error.request) {
          console.log('No response received:', error.request);
        } else {
          console.log('Error setting up request:', error.message);
        }
      });
  };

  useEffect(() => {
    if (formData.sport) {
      const token = localStorage.getItem('authToken');
      axios.get(`http://localhost:5000/teams/${formData.sport}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(response => {
          console.log('Teams response:', response.data); // Debug log
          setTeams(prevTeams => ({
            ...prevTeams,
            [formData.sport]: response.data
          }));
        })
        .catch(error => {
          console.error('Error fetching teams:', error);
          if (error.response) {
            console.log('Error response:', error.response.data);
          }
        });
    }
  }, [formData.sport]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSportChange = (e) => {
    const selectedSport = e.target.value;
    setFormData({
      ...formData,
      sport: selectedSport,
      team: '',
    });
  };

  const handleTeamChange = (e) => {
    const selectedTeam = e.target.value;
    setFormData({
      ...formData,
      team: selectedTeam,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const token = localStorage.getItem('authToken');
    const userData = JSON.parse(localStorage.getItem('userData'));

    if (!token || !userData) {
      alert('Please log in to register for a team');
      navigate('/login');
      return;
    }

    console.log('Current form data:', formData);

    const registrationData = {
      ...formData,
      userId: userData.UserID,
      dateOfBirth: formData.dateOfBirth
    };

    console.log('Registration data being sent:', registrationData);

    axios.post('http://localhost:5000/api/register', registrationData, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(response => {
        console.log('Registration response:', response.data);
        if (Notification.permission === "granted") {
          new Notification("Team Registration", {
            body: `Successfully applied for ${formData.team}!`,
            icon: require(`../images/logos/logo.png`),  
          });
        } else if (Notification.permission !== "denied") {
          Notification.requestPermission().then(permission => {
            if (permission === "granted") {
              new Notification("Team Registration", {
                body: `Successfully applied for ${formData.team}!`,
                icon: require(`../images/logos/logo.png`),  
              });
            }
          });
        }
        navigate('/profile');
      })
      .catch(error => {
        console.error('Error submitting form:', error);
        if (error.response) {
          console.log('Error response data:', error.response.data);
          alert(error.response.data.error || 'There was an error submitting the form!');
        } else {
          alert('There was an error submitting the form!');
        }
      });
  };

  const isFormValid = () => {
    return (
      formData.firstName && 
      formData.lastName && 
      formData.email && 
      formData.phone && 
      formData.country && 
      formData.yearsOfExperience && 
      formData.sport && 
      formData.team
    );
  };

  return (
    <form className="registration-form" onSubmit={handleSubmit}>
      <h2>Registration Form</h2>

      <div className="form-field">
        <label>First Name:</label>
        <input 
          type="text" 
          name="firstName" 
          value={formData.firstName} 
          readOnly 
          className="readonly-field"
        />
      </div>

      <div className="form-field">
        <label>Last Name:</label>
        <input 
          type="text" 
          name="lastName" 
          value={formData.lastName} 
          readOnly 
          className="readonly-field"
        />
      </div>

      <div className="form-field">
        <label>Email:</label>
        <input 
          type="email" 
          name="email" 
          value={formData.email} 
          readOnly 
          className="readonly-field"
        />
      </div>

      <div className="form-field">
        <label>Age:</label>
        <input 
          type="text" 
          name="age" 
          value={`${age} years`} 
          readOnly 
          className="readonly-field"
        />
      </div>

      <div className="form-field">
        <label>Phone:</label>
        <input 
          type="tel" 
          name="phone" 
          value={formData.phone} 
          onChange={handleChange} 
          placeholder="Phone" 
          required 
        />
      </div>

      <select name="country" value={formData.country} onChange={handleChange} required>
        <option value="">Select Country</option>
        {countries.map((country, index) => (
          <option key={index} value={country}>{country}</option>
        ))}
      </select>

      <input 
        type="number" 
        name="yearsOfExperience" 
        value={formData.yearsOfExperience} 
        onChange={handleChange} 
        placeholder="Years of Experience" 
        required 
        min="0" 
      />
      
      <select name="sport" value={formData.sport} onChange={handleSportChange} required>
        <option value="">Select Sport</option>
        {sports.map((sport, index) => (
          <option key={index} value={sport}>
            {sport ? sport.charAt(0).toUpperCase() + sport.slice(1) : ''}
          </option>
        ))}
      </select>

      {formData.sport && (
        <select name="team" value={formData.team} onChange={handleTeamChange} required>
          <option value="">Select Team</option>
          {teams[formData.sport]?.map((team, index) => (
            <option key={index} value={team}>{team}</option>
          ))}
        </select>
      )}

      <button 
        type="submit" 
        className={`submit-button ${!isFormValid() ? 'disabled' : ''}`}
        disabled={!isFormValid()}
      >
        Apply
      </button>
    </form>
  );
};

export default RegistrationForm;
