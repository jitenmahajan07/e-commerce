import React from 'react';
import './footer.css';
import logo from './images/logo.png'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
       
        <div className="footer-section about">
         <img src={logo} alt="" style={{height:'200px', }}/>
          <p >
            Your trusted source for fresh, organic vegetables delivered straight from the farm to your door. 
            We ensure quality, freshness, and sustainability in every product.
          </p>
        </div>

      
        <div className="footer-section contact">
          <h3>Contact Us</h3>
          <p>Email: support@drfresh.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Address: 123 Green Street, Fresh City, India</p>
        </div>

   
        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/Product">Products</a></li>
            <li><a href="/About">About Us</a></li>
            <li><a href="/Seller">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section social">
          <h3>Follow Us</h3>
          <ul className="social-links">
            <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a></li>
            <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </div>
      </div>

   
      <div className="footer-bottom">
        <p>© 2024 Dr Fresh Vegetables. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
