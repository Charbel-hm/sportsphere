import React, { useEffect, useRef } from 'react';
import './EditVideo.css';
import editVideo from '../../videos/edit-video.mp4';

function EditVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    const videoElement = videoRef.current; // ✅ Store ref in a variable

    if (!videoElement) return; // Exit if videoRef is not available

    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          videoElement.play();
        } else {
          videoElement.pause();
        }
      });
    }, options);

    observer.observe(videoElement);

    return () => {
      observer.unobserve(videoElement);
    };
  }, []);

  return (
    <section className="video-section">
      <div className="video-container">
        <video
          ref={videoRef}
          width="100%"
          height="500"
          controls
          playsInline
          muted
        >
          <source src={editVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
}

export default EditVideo;
