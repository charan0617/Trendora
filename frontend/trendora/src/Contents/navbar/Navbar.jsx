import React from "react";
import {Link} from "react-router-dom"
import "./Navbar.css";
import '../items/Items'

function Navbar() {
  return(
    <nav className="navbar">
      <img className="navlogo" src="logo.png" alt="" />
      <div className="navbaritems">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/Items">Products</Link></li>
          <li><Link to="/Offers">Offers</Link></li>
          <li><Link to="/Wishlist">Wishlist</Link></li>
          <li><Link to="/Cart">Cart</Link></li>
          <li><Link to="/Profile">Profile</Link></li>
          <li><Link to="/Login">Login</Link></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar;
