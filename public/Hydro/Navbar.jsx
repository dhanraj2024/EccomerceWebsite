import React from 'react';
import './Navbar.css';
import logo from '../../assets/Hydro.svg.jpeg';


function NavBar() {
  return (
    <nav className="navbar">
        <div className="logo-section">
     <img src={logo} alt="Hydroponics Logo" className="logo-img" />
     {/* <span className="brand-text">Hydroponics</span> */}
   </div>
<nav className="navbar">
  <div className="nav-links nav-left">
    <a href="#">HOME</a>
    <a href="#">ABOUT HYDRONOVA</a>
    <a href="#">HYDROPONICS</a>
    <a href="#">CONTACT US</a>
  </div>

  <div className="nav-links nav-right">
    <a href="#" className="btn">LOGIN</a>
    <a href="#" className="btn">SIGNUP</a>
  </div>
</nav>

    </nav>
  );
}

export default NavBar;
