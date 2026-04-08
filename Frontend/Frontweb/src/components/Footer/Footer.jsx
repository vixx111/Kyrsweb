import React from 'react';
import './Footer.scss';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__logo">CRISP</div>
          
          <div className="footer__columns">
            <div className="footer__column">
              <h4>FEATURES</h4>
              <ul>
                <li><a href="#">Men</a></li>
                <li><a href="#">Women</a></li>
                <li><a href="#">Boys</a></li>
                <li><a href="#">Girls</a></li>
                <li><a href="#">New Arrivals</a></li>
                <li><a href="#">Shoes</a></li>
                <li><a href="#">Clothes</a></li>
                <li><a href="#">Accessories</a></li>
              </ul>
            </div>

            <div className="footer__column">
              <h4>MENU</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">My Account</a></li>
                <li><a href="#">Orders History</a></li>
                <li><a href="#">My Wishlist</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Login</a></li>
              </ul>
            </div>

            <div className="footer__column">
              <h4>CONTACT US</h4>
              <address>
                <p><strong>Address:</strong></p>
                <p>123 Street Name, City, England</p>
                <p><strong>Phone:</strong></p>
                <p>123 456 7890</p>
                <p><strong>Email:</strong></p>
                <p>mail@example.com</p>
                <p><strong>Working Days/Hours:</strong></p>
                <p>Mon - Sun / 9:00AM - 8:00PM</p>
              </address>
            </div>

            <div className="footer__column">
              <h4>FOLLOW US</h4>
              <div className="footer__social">
                <a href="#" className="footer__social-link">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M13.934 1.834H10.5A1.5 1.5 0 0 0 9 3.334V5.5H6.5V3.334A1.5 1.5 0 0 0 5 1.834H1.566A1.5 1.5 0 0 0 .066 3.334v11a1.5 1.5 0 0 0 1.5 1.5H13.934a1.5 1.5 0 0 0 1.5-1.5v-11a1.5 1.5 0 0 0-1.5-1.5Z"/>
                  </svg>
                  Facebook
                </a>
                <a href="#" className="footer__social-link">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M14.25 3.75a.75.75 0 0 0-1.5 0v8.5a.75.75 0 0 0 1.5 0v-8.5ZM11 6.5a.75.75 0 0 0-1.5 0v5.75a.75.75 0 0 0 1.5 0V6.5ZM7.75 9.25a.75.75 0 0 0-1.5 0v3a.75.75 0 0 0 1.5 0v-3ZM4.5 11.25a.75.75 0 0 0-1.5 0v1a.75.75 0 0 0 1.5 0v-1Z"/>
                  </svg>
                  Twitter
                </a>
                <a href="#" className="footer__social-link">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Z"/>
                    <circle cx="8" cy="8" r="2"/>
                    <circle cx="12.5" cy="3.5" r="1"/>
                  </svg>
                  Instagram
                </a>
              </div>
            </div>

            <div className="footer__column">
              <h4>JOURNAL</h4>
              <p className="footer__newsletter-text">Subscribe to our newsletters</p>
              <form className="footer__newsletter">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="footer__newsletter-input"
                />
                <button type="submit" className="footer__newsletter-btn">
                  SUBSCRIBE!
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2019. CRISP THEME DEVELOPED BY BEYOU</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;