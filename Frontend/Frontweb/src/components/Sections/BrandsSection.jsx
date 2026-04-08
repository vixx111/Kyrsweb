import React from 'react';
import './BrandsSection.scss';

const brands = ['CHANEL', 'BURBERRY', 'Dior', 'FENDI', 'VERSACE', 'GUCCI', 'ARMANI'];

const BrandsSection = () => {
  return (
    <section className="brands">
      <div className="container">
        <div className="brands__list">
          {brands.map((brand, index) => (
            <div 
              key={index} 
              className={`brands__item ${index === 1 ? 'brands__item--active' : ''} ${brand === 'Dior' ? 'brands__item--serif' : ''}`}
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;