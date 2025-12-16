import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Login from '../login/login';
import './Profile.css';
import initialProfilePic from '../images/initialprofile.jpg';
import moment from 'moment';

const ProfilePage = ({ user, onSignOut, onEditProfile }) => {
  const navigate = useNavigate();

  // Local state for keeping bio & profile picture stored locally
  const [profilePicture, setProfilePicture] = useState(() => {
    return user?.profilePicture || initialProfilePic;
  });
  const [bio, setBio] = useState(localStorage.getItem('bio') || user.bio || '');

  // Other user data is fetched from the database
  const [username, setUsername] = useState(user.username || '');
  const [email, setEmail] = useState(user.email || '');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [age, setAge] = useState('');

  const [isLoggedIn, setIsLoggedIn] = useState(!!user.username);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [newUsername, setNewUsername] = useState(username);
  const [isEditing, setIsEditing] = useState(false);

  // Fetch user data from the API
  useEffect(() => {
    if (user && user.UserID) {
      axios.get(`http://localhost:5000/api/users/${user.UserID}`)
        .then(response => {
          console.log('Fetched user data from DB:', response.data);
          // Update all fields from database:
          setUsername(response.data.Username);
          setEmail(response.data.Email);
          setFirstName(response.data.FirstName);
          setLastName(response.data.LastName);
          setDateOfBirth(response.data.DateOfBirth);
          
          // Calculate age from DateOfBirth
          if (response.data.DateOfBirth) {
            const birthDate = moment(response.data.DateOfBirth);
            const age = moment().diff(birthDate, 'years');
            setAge(age);
          }
        })
        .catch(err => {
          console.error("Error fetching user data from DB:", err);
        });
    }
  }, [user]);

  // Fallback: update state from the passed user prop if necessary
  useEffect(() => {
    if (user) {
      setUsername(user.username);
      setEmail(user.email);
      setProfilePicture(user.profilePicture || initialProfilePic);
      setBio(localStorage.getItem('bio') || user.bio || '');
    }
  }, [user]);

  const handleLogin = (userData) => {
    console.log('Login data received:', userData); // Debug log
    if (!userData.UserID) {
      console.error('No UserID in login data:', userData);
      alert('Login data incomplete. Please try again.');
      return;
    }
    setIsLoggedIn(true);
    onEditProfile(userData);
    setEmail(userData.email);
    // Make sure we're storing the UserID
    localStorage.setItem('userId', userData.UserID);
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    onSignOut();
    navigate('/profile');
  };

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  const handleProfilePictureChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageData = reader.result;
        setProfilePicture(imageData);
        localStorage.setItem('userData', JSON.stringify({
          ...user,
          profilePicture: imageData
        }));
        onEditProfile({ ...user, profilePicture: imageData });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUsernameChange = (event) => {
    setNewUsername(event.target.value);
  };

  const handleBioChange = (event) => {
    setBio(event.target.value);
    localStorage.setItem('bio', event.target.value); // Save it locally
  };

  const handleSaveEdit = async () => {
    try {
      if (newUsername !== username) {
        // Debug logs
        console.log('Current user object:', user);
        console.log('Current UserID:', user?.UserID);
        console.log('New username:', newUsername);

        // Get UserID from user object or localStorage
        const userId = user?.UserID || localStorage.getItem('userId');

        if (!userId) {
          console.error('No UserID available');
          alert('User ID is missing. Please try logging in again.');
          return;
        }

        if (!newUsername) {
          console.error('No username provided');
          alert('Please enter a valid username');
          return;
        }

        const requestData = {
          username: newUsername,
          userId: parseInt(userId, 10) // Ensure userId is a number
        };

        console.log('Sending request with data:', requestData);

        const response = await axios.put('http://localhost:5000/api/updateProfile', requestData);

        if (response.status === 200) {
          console.log('Profile updated successfully:', response.data);
          onEditProfile({ ...user, username: newUsername });
          setUsername(newUsername);
        }
      }
      setIsEditing(false);
    } catch (err) {
      console.error('Full error object:', err);
      console.error('Error response data:', err.response?.data);
      alert(err.response?.data?.error || 'Failed to update profile. Please try again.');
    }
  };

  const handleRemovePicture = () => {
    setProfilePicture(initialProfilePic);
    localStorage.setItem('userData', JSON.stringify({
      ...user,
      profilePicture: ''
    }));
    onEditProfile({ ...user, profilePicture: '' });
    setIsDropdownVisible(false);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="profile-page-container">
      <div className="profile-box">
        <div className="profile-header">
          <div className="profile-picture">
            <img src={profilePicture} alt="Profile" />
            {isEditing && (
              <label className="change-pic-btn">
                Add picture
                <input type="file" accept="image/*" onChange={handleProfilePictureChange} />
              </label>
            )}
          </div>
          <div className="profile-details">
            {isEditing ? (
              <>
                <input
                  type="text"
                  value={newUsername}
                  onChange={handleUsernameChange}
                  className="username-input"
                />
              </>
            ) : (
              <>
                <h1>{username}</h1>
                <p>{email}</p>
                <p>Name: {firstName} {lastName}</p>
                <p>Age: {age} years</p>
              </>
            )}
            <div className="bio-box">
              {isEditing ? (
                <textarea
                  value={bio}
                  onChange={handleBioChange}
                  placeholder="Add a bio!"
                  className="bio-input"
                />
              ) : (
                <p>{bio || 'No bio yet'}</p>
              )}
            </div>
          </div>
        </div>

        <div className="profile-actions">
          <button className="dropdown-btn" onClick={toggleDropdown}>
            ⋮
          </button>
          {isDropdownVisible && (
            <div className="dropdown-menu">
              {isEditing ? (
                <button onClick={handleSaveEdit} className="save-profile">Save Edit</button>
              ) : (
                <button onClick={() => setIsEditing(true)} className="edit-profile">Edit Profile</button>
              )}
              {/* Only show Remove Picture option if not using initial profile picture */}
              {profilePicture !== initialProfilePic && (
                <button onClick={handleRemovePicture} className="remove-picture">
                  Remove Picture
                </button>
              )}
              <button onClick={handleSignOut} className="sign-out">Sign Out</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;