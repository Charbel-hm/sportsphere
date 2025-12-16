import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import './TeamDisplay.css';
import axios from "axios";

function VolleyballTeamDisplay() {
  const { teamName } = useParams();
  const [teamData, setTeamData] = useState(null);
  const [players, setPlayers] = useState([]);
  const [upcomingMatches, setUpcomingMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeamData = async () => {
      const normalizedTeamName = teamName.toLowerCase().replace(/ /g, '-');
      try {
        // Fetch team data
        const teamResponse = await axios.get(`http://localhost:5000/api/volleyball-teams/${normalizedTeamName}`);
        setTeamData(teamResponse.data);

        // Extract the team ID from the retrieved team data
        const teamId = teamResponse.data.TeamID;
        console.log("Team data received:", teamResponse.data);
        console.log("Using TeamID for players:", teamId);
        
        // Now fetch players using the actual team ID
        const playersResponse = await axios.get(`http://localhost:5000/api/teams/${teamId}/players`);
        setPlayers(playersResponse.data);
        console.log("Players state:", playersResponse.data);
        
        // Fetch upcoming matches using the actual team ID
        const matchesResponse = await axios.get(`http://localhost:5000/api/teams/${teamId}/upcoming-matches`);
        setUpcomingMatches(matchesResponse.data);
        console.log("Upcoming matches state:", matchesResponse.data);
      } catch (error) {
        console.error(
          'Error fetching data:',
          error.response ? error.response.data : error.message
        );
        setError('Failed to fetch data.');
      } finally {
        setLoading(false);
      }
    };

    fetchTeamData();
  }, [teamName]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!teamData) return <div>No team data available.</div>;

  return (
    <div className="team-display" style={{ boxShadow: '0 10px 25px rgba(0, 0, 255, 0.5), 0 10px 25px rgba(255, 255, 255, 0.5), 0 10px 25px rgba(255, 255, 0, 0.5)' }}>
      <h1>{teamData.TeamName}</h1>
      <div className="team-logo">
        <img src={teamData.logo} alt={teamData.TeamName} />
      </div>
      <div className="team-info">
        <p>Sport Type: {teamData.SportType}</p>
        <p>Number of Players: {teamData.NumberOfPlayers}</p>
        <p>Current Tournament Victories: {teamData.CurrentTournamentVictories}</p>
        <p>Available Spots: {teamData.AvailableSpots}</p>
        <p>Tournament Rank: {teamData.TournamentRank}</p>
      </div>

      <h3 style={{ background: 'linear-gradient(to right,rgba(255, 255, 0, 0.5), rgba(0, 0, 255, 0.5), rgba(255, 255, 255, 0.5), rgba(0, 0, 255, 0.5), rgba(255, 255, 0, 0.5))' }}>Players</h3>
      <table className="table-container">
        <thead>
          <tr>
            <th>Name</th>
            <th>Number</th>
            <th>Age</th>
            <th>Position</th>
            <th>Country</th>
            <th>Rank</th>
          </tr>
        </thead>
        <tbody>
          {players?.length ? (
            players.map((player, index) => (
              <tr key={index}>
                <td>
                  {player.FirstName} {player.LastName}
                </td>
                <td>{player.PlayerNumber}</td>
                <td>{player.Age}</td>
                <td>{player.Position}</td>
                <td>{player.Country}</td>
                <td>{player.Ranking}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No players available.</td>
            </tr>
          )}
        </tbody>
      </table>

      <h3 style={{ background: 'linear-gradient(to right,rgba(255, 255, 0, 0.5), rgba(0, 0, 255, 0.5), rgba(255, 255, 255, 0.5), rgba(0, 0, 255, 0.5), rgba(255, 255, 0, 0.5))' }}>Upcoming Matches</h3>
      <table className="table-container">
        <thead>
          <tr>
            <th>Opponent</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {upcomingMatches?.length ? (
            upcomingMatches.map((match, index) => (
              <tr key={index}>
                <td>{match.Opponent}</td>
                <td>{match.Date}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="2">No upcoming matches available.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default VolleyballTeamDisplay;