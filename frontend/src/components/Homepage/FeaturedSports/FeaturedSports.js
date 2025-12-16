import React from 'react';
import { Link } from 'react-router-dom';
import './FeaturedSports.css';

function FeaturedSports() {
  return (
    <section className="featured-sports">
      <h2>Featured Sports</h2>
      <div className="featured-sports-grid">
        <div className="featured-sports-card">
          <img src={require('../../images/basketball-ball.jpg')} alt="basketball" />
          <h3>Basketball League</h3>
          <Link to="./B"><button>View Sport</button></Link>
        </div>
        <div className="featured-sports-card">
          <img src={require('../../images/soccer-ball.avif')} alt="soccer" />
          <h3>Soccer League</h3>
          <Link to="./S"><button>View Sport</button></Link>
        </div>
        <div className="featured-sports-card">
          <img src={require('../../images/volleyball-ball.avif')} alt="volleyball" />
          <h3>Volleyball League</h3>
          <Link to="./V"><button>View Sport</button></Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedSports;
