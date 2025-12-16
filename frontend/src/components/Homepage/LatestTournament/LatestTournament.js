import React, { useState, useEffect } from 'react';
import './LatestTournament.css';
import axios from 'axios';

function LatestTournament() {
  const [tournament, setTournament] = useState(null);
  const [winnerTeam, setWinnerTeam] = useState(null);
  const [starPlayer, setStarPlayer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch latest tournament
        const tournamentResponse = await axios.get('http://localhost:5000/api/latest-tournament');
        console.log('Tournament Data:', tournamentResponse.data);

        // Fetch winner team
        const winnerTeamResponse = await axios.get('http://localhost:5000/api/latest-tournament-winnerteam');
        console.log('Winner Team Data:', winnerTeamResponse.data);

        // Fetch star player
        const starPlayerResponse = await axios.get('http://localhost:5000/api/latest-tournament-starplayer');
        console.log('Star Player Data:', starPlayerResponse.data);
        console.log('Star Player Image URL:', starPlayerResponse.data.Picture);

        // Update state
        setTournament(tournamentResponse.data);
        setWinnerTeam(winnerTeamResponse.data);
        setStarPlayer(starPlayerResponse.data);
      } catch (error) {
        console.error('Error fetching data:', error);
        setError('Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p style={{ color: 'green' }}>Loading...</p>;
  if (error) return <p style={{ color: 'green' }}>{error}</p>;

  return (
    <div className="latest-tournament">
      <div className="tournament-card">
        <div className="tournament-header">
          <h1>{tournament ? tournament.SportType : 'N/A'}</h1>
          <p className="date" style={{ color: 'green' }}>End Date: {tournament ? new Date(tournament.EndDate).toLocaleDateString() : 'N/A'}</p>
        </div>
        <div className="tournament-info">
          <div className="tournament-details">
            <h3>Tournament Details</h3>
            <p>Winner Team: <span style={{ color: 'green' }}>{winnerTeam ? winnerTeam.TeamName : 'N/A'}</span></p>
            <p>Country: <span style={{ color: 'green' }}>{tournament.Country}</span></p>
            <p>Prize: <span style={{ color: 'green' }}>{tournament.Prize}</span></p>
          </div>
          <div className="winner-logo">
            {winnerTeam && winnerTeam.logo && (
              <img src={winnerTeam.logo} alt={`${winnerTeam.TeamName} logo`} />
            )}
          </div>
        </div>
        <hr className="separator" />
        <div className="star-player-details">
          <h3>Star Player Details</h3>
          <div className="player-info">
            {starPlayer && (
              <div>
                {console.log('Rendering image with URL:', starPlayer.Picture)}
                <img 
                  src={starPlayer.Picture} 
                  alt={`${starPlayer.FirstName} ${starPlayer.LastName}`} 
                  className="player-image"
                  onError={(e) => console.error('Image failed to load:', e)}
                />
              </div>
            )}
            <div>
              <p>Name: <span style={{ color: 'green' }}>{starPlayer ? `${starPlayer.FirstName} ${starPlayer.LastName}` : 'N/A'}</span></p>
              <p>Country: <span style={{ color: 'green' }}>{starPlayer.Country}</span></p>
              <p>Position: <span style={{ color: 'green' }}>{starPlayer.Position}</span></p>
              <p>Score: <span style={{ color: 'green' }}>{starPlayer.Score}</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LatestTournament;