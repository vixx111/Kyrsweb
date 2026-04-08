import React from 'react';
import './FeaturesSection.scss';
import featuresImage from '../../images/image5.jpg'; // Beach photo

const FeaturesSection = () => {
  return (
    <section className="features">
      <div className="features__background">
        <img src={featuresImage} alt="Shopping Without Limits" />
        <div className="features__overlay"></div>
      </div>
      
      <div className="container">
        <div className="features__content">
          <h2 className="features__title">SHOPING WITHOUT LIMITS.</h2>
          <p className="features__text">
            You can choose the best option for you, and it does not matter whether you are in Prague or San Francisco. 
            We will deliver your purchase anywhere!
          </p>
          <a href="/shop" className="btn-outline-dark">SHOP NOW</a>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;