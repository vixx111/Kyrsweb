import React from 'react';
import './PromoSection.scss';
import promoImage1 from '../../images/image3.jpg';
import promoImage2 from '../../images/image4.jpg';
import promoImage3 from '../../images/image1.jpg';

const PromoSection = () => {
  return (
    <section className="promo container">
      <div className="promo__grid">
        <div className="promo__row">
          <div className="promo__item promo__item--choose">
            <div className="promo__image">
              <img src={promoImage1} alt="Choose Your Look" />
            </div>
            <div className="promo__content">
              <h2 className="promo__title">CHOOSE<br />YOUR LOOK</h2>
              <p className="promo__text">See our clothing collections</p>
              <a href="/shop" className="btn-outline-dark">SEE OFFERS</a>
            </div>
          </div>

          <div className="promo__item promo__item--discount">
            <div className="promo__image">
              <img src={promoImage2} alt="Up to 40% Off" />
            </div>
            <div className="promo__content">
              <h2 className="promo__title">UP TO<br />40% OFF</h2>
              <p className="promo__text">Special offers and great deals</p>
              <a href="/shop" className="btn-outline-dark">SHOP NOW</a>
            </div>
          </div>
        </div>

        <div className="promo__item promo__item--full">
          <div className="promo__image3">
            <img src={promoImage3} alt="Brand New Style" />
          </div>
          <div className="promo__content">
            <h2 className="promo__title">BRAND NEW STYLE</h2>
            <p className="promo__text">Popular clothing brands</p>
            <a href="/shop" className="btn-outline-dark">SEE OFFERS</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;