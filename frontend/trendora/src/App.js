import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Contents/navbar/Navbar";
import Product from "./Contents/products/Product";
import Items from "./Contents/items/Items";
import Login from "./Contents/login/Login";
import Signup from "./Contents/signup/Signup";
import Offers from "./Contents/offers/Offer";
import Wishlist from "./Contents/wishlist/Wishlist"
import Cart from "./Contents/cart/Cart"
import Profile from "./Contents/profile/Profile"
import Footer from "./Contents/footer/Footer"
import { WishlistProvider } from "../src/context/WishlistContext";
import { CartProvider } from "../src/context/CartContext";
function App() {
  return (
    <CartProvider>
    <WishlistProvider>
      
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Product />}/>
        <Route path="/Items" element={<Items/>}/>
        <Route path="/Offers" element={<Offers />}/>
        <Route path="/Wishlist" element={<Wishlist />}/>
        <Route path="/Cart" element={<Cart />}/>
        <Route path="/Profile" element={<Profile />}/>
        <Route path="/Login" element={<Login />}/>
        <Route path="/Signup" element={<Signup />}/>
      </Routes>
      <Footer />
    </Router>
    
    </WishlistProvider>
    </CartProvider>
  );
}

export default App;
