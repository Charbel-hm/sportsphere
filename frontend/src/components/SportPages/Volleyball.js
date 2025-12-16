import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./SportPage.css";

function Volleyball() {
  const [showTeams, setShowTeams] = useState(false);
  const [teams, setTeams] = useState([]);
  const [tournamentMatches, setTournamentMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/volleyball-teams');
        console.log('Fetched Teams:', response.data);
        setTeams(response.data);
      } catch (error) {
        console.error('Error fetching teams:', error);
        setError('Failed to fetch teams.');
      } finally {
        setLoading(false);
      }
    };

    fetchTeams();
  }, []);

  useEffect(() => {
    const fetchTournamentMatches = async () => {
      try {
        const matchesResponse = await axios.get('http://localhost:5000/api/volleyball-tournament-matches');
        console.log('Fetched Tournament Matches:', matchesResponse.data);
        setTournamentMatches(matchesResponse.data);
      } catch (error) {
        console.error('Error fetching tournament matches:', error);
        setError('Failed to fetch tournament matches.');
      } finally {
        setLoading(false);
      }
    };

    fetchTournamentMatches();
  }, []);

  if (loading) return <p>Loading...</p>; // Show loading message
  if (error) return <p>{error}</p>; // Show error message

  return (
    <div className="sport-page">
      <div className="sport-header" style={{ backgroundImage: `url(${require("../images/volleyball-header.jpg")})` }}>
        <h1>Volleyball League</h1>
      </div>
      <p className="sport-description">
        The Volleyball Tournament features intense competition as the top teams vie for the championship.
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
              <Link key={team.TeamID} to={`/volleyball/${team.TeamName.toLowerCase().replace(/\s+/g, '-')}`} className="team-card">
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

export default Volleyball;
