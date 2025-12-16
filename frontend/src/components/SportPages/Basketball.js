import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios"; 
import "./SportPage.css";

function Basketball() {
  const [showTeams, setShowTeams] = useState(false);
  const [teams, setTeams] = useState([]); // State to hold teams data
  const [tournamentMatches, setTournamentMatches] = useState([]); // State to hold tournament matches data
  const [loading, setLoading] = useState(true); // State to manage loading
  const [error, setError] = useState(null); // State to manage errors

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/basketball-teams');
        console.log('Fetched Teams:', response.data);
        setTeams(response.data); // Set the fetched teams data
      } catch (error) {
        console.error('Error fetching teams:', error);
        setError('Failed to fetch teams.'); // Set error message
      } finally {
        setLoading(false); // Set loading to false after fetching
      }
    };

    fetchTeams();
  }, []);

  useEffect(() => {
    const fetchTournamentMatches = async () => {
      try {
        const matchesResponse = await axios.get('http://localhost:5000/api/basketball-tournament-matches'); // Fetch latest tournament matches
        console.log('Fetched Tournament Matches:', matchesResponse.data);
        setTournamentMatches(matchesResponse.data); // Set the fetched tournament matches data
      } catch (error) {
        console.error('Error fetching tournament matches:', error);
        setError('Failed to fetch tournament matches.'); // Set error message
      } finally {
        setLoading(false); // Set loading to false after fetching
      }
    };

    fetchTournamentMatches();
  }, []);

  if (loading) return <p>Loading...</p>; // Show loading message
  if (error) return <p>{error}</p>; // Show error message

  return (
    <div className="sport-page">
      <div className="sport-header" style={{ backgroundImage: `url(${require("../images/basketball-header.jpg")})` }}>
        <h1>Basketball League</h1>
      </div>
      <p className="sport-description">
        The Basketball Tournament features fast-paced action, slam dunks, and clutch shots as the best teams battle for the title.
      </p>

      <div className="view-all-button-container">
        <button className="view-all-button" onClick={() => setShowTeams(!showTeams)}>
          {showTeams ? "Hide Teams" : "View All Teams"}
        </button>
      </div>

      {showTeams && (
        <div className="teams-grid">
          {teams.length > 0 ? (
            teams.map((team) => (
              <Link key={team.TeamID} to={`/basketball/${team.TeamName.toLowerCase().replace(/\s+/g, '-')}`} className="team-card">
                <img src={team.logo} alt={team.TeamName} />
                <h3>{team.TeamName}</h3>
              </Link>
            ))
          ) : (
            <p>No teams available.</p>
          )}
        </div>
      )}

      {/* Tournament Matches Table */}
      <div className="tournament-display">
        <h2>Tournament Matches</h2>
        <table className="tournament-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Team 1</th>
              <th>Score</th>
              <th>Team 2</th>
            </tr>
          </thead>
          <tbody>
            {tournamentMatches.length > 0 ? (
              tournamentMatches.map((match) => (
                <tr key={match.MatchNb}>
                  <td>{new Date(match.Date).toLocaleDateString()}</td>
                  <td>{match.Team1}</td>
                  <td>{match.Score ? match.Score : "Upcoming"}</td>
                  <td>{match.Team2}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No matches available.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Basketball;
