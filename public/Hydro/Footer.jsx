import React from 'react';
import './Footer.css';
// import logo from '../assets/Hydro.jpeg'; // Ensure path is correct

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-logo-section">
          {/* <img src={logo} alt="Hydronova Logo" className="footer-logo" /> */}
          <p className="company-name">Hydronova Tech India Private Limited</p>
        </div>

        <div className="footer-address">
          <h4>Corporate Office</h4>
          <p>
            B-102, Kuber Estoria,<br />
            Near Chaitanya Parathas, Ganraj Chowk,<br />
            Baner, Pune - 411045
          </p>
        </div>

        <div className="footer-links">
          <h4>Company</h4>
          <ul>
            <li><a href="#">Technology</a></li>
            <li><a href="#">Shop</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Call</a></li>
          </ul>
        </div>

        <div className="footer-newsletter">
          <h4>Join Us on the Journey</h4>
          <p>Sign up to Receive News & Information</p>
          <form className="email-form">
            <input type="email" placeholder="Enter your email" required />
            <button type="submit">Join</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 by Hydronova India. All Rights Reserved.</p>
        <p>Proudly designed by Dhanraj Patole</p>
      </div>
    </footer>
  );
}

export default Footer;
