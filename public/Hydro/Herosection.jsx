import React from 'react';
import './HeroSection.css';
import video from '../../assets/HYDROvid.mp4'

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-heading">
          Welcome to <span>Hydronova</span>
        </h1>
        <p className="hero-description">
          Fueling the Future, Naturally!
        </p>
      </div>

      <div className="hero-video">
        <video  autoPlay loop muted src={video}  style={{height:'600px', width:'600px'}}></video>
      </div>
    </section>
  );
}

export default HeroSection;
