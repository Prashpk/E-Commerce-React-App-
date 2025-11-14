import React, { useState } from 'react';
import Designer from "../assets/images/Designer.png";
import "./Header.css";
import {NavLink, useNavigate} from "react-router-dom";

function Header() {

const [menuOpen, setMenuOpen] = useState(false);

const navigate = useNavigate();


  return (
    <div className="container">

      {/* Brand on the left */}
      <div className="brand">
        <img src={Designer} alt="PrashuHub Logo" />
      </div>

      
      {/* Hamburger icon for mobile */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>


      {/* NAV BAR SECTION */}
      {/* Navbar + Cart button on the right */}
      <div className={ ` navbar-section ${menuOpen ? "open" : ""}`}>
        <nav className="navbar">
          <ul>
            <li className="nav-items"><NavLink to="/">Home</NavLink></li>
            <li className="nav-items"><NavLink to="/about">About</NavLink></li>
            <li className="nav-items"><NavLink to="/products">Products</NavLink></li>
            <li className="nav-items"><NavLink to="/cart">Contact</NavLink></li>
          </ul>
        </nav>

        <div className="buttons">
            <button onClick={()=> navigate("/cart")}>Cart</button>
        </div>
      </div>
    </div>
  );
}

export default Header;