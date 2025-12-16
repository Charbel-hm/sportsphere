import React from 'react';
import Intro from '../Intro/Intro'; 
import Banner from '../Banner/Banner'; 
import IntroVideo from '../IntroVideo/IntroVideo'; 
import AboutUs from '../AboutUs/AboutUs'; 
import FeaturedSports from '../FeaturedSports/FeaturedSports';
import LatestTournament from '../LatestTournament/LatestTournament'; 
import EditVideo from '../EditVideo/EditVideo';
import SportSlider from '../SPortSlider/SportSlider'; 
import Registration from '../Registration/Registration';
import ContactUs from '../ContactUs/ContactUs';

function Homepage() {
  return (
    <main className="homepageContent">
      <Intro />
      <Banner />
      <IntroVideo />
      <AboutUs />
      <FeaturedSports />
      <LatestTournament />
      <EditVideo />
      <SportSlider />
      <Registration />
      <ContactUs/>
    </main>
  );
}

export default Homepage;
