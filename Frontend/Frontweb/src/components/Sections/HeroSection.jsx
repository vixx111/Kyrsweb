import React from 'react';
import './HeroSection.scss';
import heroImage from '../../images/image5.jpg'; // Beach photo
import model1 from '../../images/image7.jpg'; // Woman in black
import model2 from '../../images/image6.jpg'; // Woman in black dress

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero__background">
        <img src={heroImage} alt="Summer Sale Background" />
        <div className="hero__overlay"></div>
      </div>
      
      <div className="hero__content container">
        <div className="hero__text">
          <h1 className="hero__title">
            <span className="hero__subtitle">SUMMER SALE</span>
            <br />
            GET <span className="hero__discount">30% OFF</span>
            <br />
            ON ALL DRESS.
          </h1>
          <a href="/shop" className="hero__btn btn-outline">SHOP NOW</a>
        </div>
        
        <div className="hero__images">
          <img src={model1} alt="Model 1" className="hero__image hero__image--1" />
          <img src={model2} alt="Model 2" className="hero__image hero__image--2" />
        </div>
      </div>

      <div className="hero__slider-controls">
        <button className="hero__arrow hero__arrow--left">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div className="hero__dots">
          <span className="hero__dot hero__dot--active"></span>
          <span className="hero__dot"></span>
          <span className="hero__dot"></span>
        </div>
        <button className="hero__arrow hero__arrow--right">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </section>
  );
};

export default HeroSection;