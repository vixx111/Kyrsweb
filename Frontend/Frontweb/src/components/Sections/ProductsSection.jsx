import React from 'react';
import './ProductsSection.scss';
import dressImage from '../../images/image2.jpg'; // Floral dress

const products = [
  { id: 1, name: 'Angela malu zip jeans slim black used', price: 139.00, category: 'TOP WOMEN' },
  { id: 2, name: 'Angela malu zip jeans slim black used', price: 235.00, category: 'TOP WOMEN' },
  { id: 3, name: 'Angela malu zip jeans slim black used', price: 90.00, category: 'TOP WOMEN' },
  { id: 4, name: 'Angela malu zip jeans slim black used', price: 139.00, oldPrice: 199.00, sale: true, category: 'TOP WOMEN' },
  { id: 5, name: 'Angela malu zip jeans slim black used', price: 139.00, category: 'TOP WOMEN' },
  { id: 6, name: 'Angela malu zip jeans slim black used', price: 139.00, oldPrice: 199.00, sale: true, category: 'TOP WOMEN' },
  { id: 7, name: 'Angela malu zip jeans slim black used', price: 139.00, category: 'TOP WOMEN' },
  { id: 8, name: 'Angela malu zip jeans slim black used', price: 139.00, category: 'TOP WOMEN' },
];

const categories = [
  'BEST SELLERS',
  'NEW ARRIVALS',
  'TOP WOMEN',
  'COLLECTION SUMMER',
  'COLLECTION SPRING',
  'TRENDING'
];

const ProductsSection = () => {
  return (
    <section className="products container">
      <div className="products__layout">
        <aside className="products__sidebar">
          <h3 className="sidebar__title">Shop Some Wear:</h3>
          <ul className="sidebar__menu">
            {categories.map((category, index) => (
              <li key={index} className={index === 2 ? 'active' : ''}>
                <a href="#">
                  <span className="sidebar__checkbox">
                    {index === 2 ? '✓' : '□'}
                  </span>
                  {category}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <div className="products__area">
          <div className="products__grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-card__image">
                  {product.sale && <span className="product-card__badge product-card__badge--sale">-30%</span>}
                  {product.id === 1 && <span className="product-card__badge product-card__badge--new">NEW</span>}
                  <img src={dressImage} alt={product.name} />
                  <div className="product-card__actions">
                    <button className="product-card__add-cart">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M6 15C6.55228 15 7 14.5523 7 14C7 13.4477 6.55228 13 6 13C5.44772 13 5 13.4477 5 14C5 14.5523 5.44772 15 6 15Z" fill="currentColor"/>
                        <path d="M14 15C14.5523 15 15 14.5523 15 14C15 13.4477 14.5523 13 14 13C13.4477 13 13 13.4477 13 14C13 14.5523 13.4477 15 14 15Z" fill="currentColor"/>
                        <path d="M2 3H4L6 13H14L16 5H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Add to Cart
                    </button>
                  </div>
                </div>
                <div className="product-card__info">
                  <span className="product-card__category">{product.category}</span>
                  <h4 className="product-card__name">
                    <a href={`/product/${product.id}`}>{product.name}</a>
                  </h4>
                  <div className="product-card__price">
                    <span className="product-card__price-current">{product.price.toFixed(2)} EUR</span>
                    {product.oldPrice && (
                      <span className="product-card__price-old">{product.oldPrice.toFixed(2)} EUR</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="products__load-more">
            <button className="btn-outline-dark">LOAD MORE</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;