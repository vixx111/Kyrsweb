import React, { useState } from 'react';
import './Header.scss';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__container container">
        <div className="header__logo">
          <a href="/">CRISP</a>
        </div>

        <nav className={`header__nav ${isMenuOpen ? 'header__nav--active' : ''}`}>
          <ul className="header__menu">
            <li><a href="/" className="active">HOME</a></li>
            <li><a href="/shop">SHOP</a></li>
            <li><a href="/blog">BLOG</a></li>
            <li><a href="/sale">SALE</a></li>
            <li><a href="/contact">CONTACT US</a></li>
          </ul>
        </nav>

        <div className="header__actions">
          <a href="/signin" className="header__signin">SIGN IN</a>
          <a href="/create-account" className="header__create-account">CREATE AN ACCOUNT</a>
          <div className="header__icons">
            <a href="/search" className="header__icon">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="7.5" cy="7.5" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M12 12L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </a>
            <a href="/wishlist" className="header__icon">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 17.35L8.55 16.03C6.25 13.95 5 12.82 5 10.5C5 8.5 6.5 7 8.5 7C9.5 7 10.5 7.4 11.25 8.15C12 7.4 13 7 14 7C16 7 17.5 8.5 17.5 10.5C17.5 12.82 16.25 13.95 13.95 16.04L12.45 17.35C11.68 18.05 10.82 18.05 10 17.35Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="/cart" className="header__cart">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7.5 16.5C7.5 16.7761 7.27614 17 7 17C6.72386 17 6.5 16.7761 6.5 16.5C6.5 16.2239 6.72386 16 7 16C7.27614 16 7.5 16.2239 7.5 16.5Z" fill="currentColor"/>
                <path d="M15.5 16.5C15.5 16.7761 15.2761 17 15 17C14.7239 17 14.5 16.7761 14.5 16.5C14.5 16.2239 14.7239 16 15 16C15.2761 16 15.5 16.2239 15.5 16.5Z" fill="currentColor"/>
                <path d="M2.5 2.5H5L7.5 15H15L17.5 5H7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="header__cart-total">0.00 EUR</span>
            </a>
          </div>
        </div>

        <button 
          className="header__burger"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
};

export default Header;