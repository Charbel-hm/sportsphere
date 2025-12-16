import React, { useRef, useEffect } from 'react';
import './SportSlider.css';

const images = [
  require('../../images/silhouette-baseball.png'),
  require('../../images/silhouette-football.png'),
  require('../../images/silhouette-basketball.png'),
  require('../../images/silhouette-volleyball.png'),
  require('../../images/silhouette-cricket.png'),
  require('../../images/silhouette-hockeypng.png'),
  require('../../images/silhouette-soccer.png'),
  require('../../images/silhouette-lacrosse.png'),
];

function SportSlider() {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    let scrollSpeed = 1; // Adjust scroll speed for smoothness
    let animationFrame;

    const infiniteScroll = () => {
      if (slider) {
        slider.scrollLeft += scrollSpeed;

        // If the slider reaches the end of the duplicated content, reset it to the start
        if (slider.scrollLeft >= slider.scrollWidth / 2) {
          slider.scrollLeft = 0;
        }
      }
      animationFrame = requestAnimationFrame(infiniteScroll);
    };

    // Start infinite scrolling
    animationFrame = requestAnimationFrame(infiniteScroll);

    return () => cancelAnimationFrame(animationFrame); // Cleanup on component unmount
  }, []);

  return (
    <div className="slider-container">
      <div className="slider" ref={sliderRef}>
        {/* Duplicate images for seamless scrolling */}
        {images.concat(images).map((src, index) => (
          <img key={index} src={src} alt={`Sport ${index + 1}`} className="slide-image" />
        ))}
      </div>
    </div>
  );
}

export default SportSlider;
