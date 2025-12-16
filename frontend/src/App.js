import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import "font-awesome/css/font-awesome.min.css";
import ScrollToTop from "./components/ScrollToTop";
import Header from "./components/Header/Header";
import Homepage from "./components/Homepage/Homepage/Homepage";
import Footer from "./components/Footer/Footer";
import Profile from "./components/profile/Profile";
import Signup from "./components/signup/Signup";
import FeaturedSports from "./components/Homepage/FeaturedSports/FeaturedSports";
import BasketballPage from "./components/SportPages/Basketball";
import SoccerPage from "./components/SportPages/Soccer";
import VolleyballPage from "./components/SportPages/Volleyball";
import Registration from "./components/Homepage/Registration/Registration";
import RegistrationForm from "./components/RegistrationForm/RegistrationForm";
import BasketballTeamDisplay from "./components/TeamDisplay/BasketballTeamDisplay"; 
import SoccerTeamDisplay from "./components/TeamDisplay/SoccerTeamDisplay"; 
import VolleyballTeamDisplay from "./components/TeamDisplay/VolleyballTeamDisplay"; 
import Login from "./components/login/login.js";

const App = () => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('userData');
    return savedUser ? JSON.parse(savedUser) : {
      username: "",
      email: "",
      tournaments: [],
      profilePicture: "",
    };
  });

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('authToken');
      const savedUser = localStorage.getItem('userData');
      
      if (token && savedUser) {
        try {
          const userData = JSON.parse(savedUser);
          setUser(userData);
        } catch (error) {
          console.error('Error parsing stored user data:', error);
          handleSignOut();
        }
      }
    };

    checkAuth();
  }, []);

  const handleSignOut = () => {
    setUser({ 
      username: "", 
      email: "", 
      tournaments: [],
      profilePicture: "",
    });
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    console.log("User signed out");
  };

  const handleEditProfile = (updatedData) => {
    const newUserData = { ...user, ...updatedData };
    setUser(newUserData);
    localStorage.setItem('userData', JSON.stringify(newUserData));
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="sportsApp">
        <Header />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/featured-sports" element={<FeaturedSports />} />
          <Route path="/b" element={<BasketballPage />} />
          <Route path="/basketball/:teamName" element={<BasketballTeamDisplay />} />
          <Route path="/s" element={<SoccerPage />} />
          <Route path="/soccer/:teamName" element={<SoccerTeamDisplay />} />
          <Route path="/v" element={<VolleyballPage />} />
          <Route path="/volleyball/:teamName" element={<VolleyballTeamDisplay />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/registration-form" element={<RegistrationForm />} />
          <Route
            path="/profile"
            element={
              <Profile
                user={user}
                onSignOut={handleSignOut}
                onEditProfile={handleEditProfile}
              />
            }
          />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login onLogin={setUser} />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
