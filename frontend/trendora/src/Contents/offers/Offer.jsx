import React, { useContext } from "react";
import "./Offer.css";
import Jacket from './img/jacket.png'
import Faswash from './img/facewash.png'
import Laptop from './img/laptop.png'
import Mobile from './img/mobiles.png'
import Serem from './img/serem.png'
import Shoe from './img/shoe.png'
import Sun from './img/sunscreen.png'
import Watch from './img/watch.png'
import Women from './img/womendress.png'

import { CartContext } from "../../context/CartContext"; // ✅ Import CartContext

const Offers = () => {
  const { addToCart } = useContext(CartContext); // ✅ Access addToCart

  return (
    <div className="offers-container">
      <h2 className="offers-title">🔥 Special Offers</h2>

      {/* Section 1 */}
      <div className="offer-section">
        <h3>Fashion Deals</h3>
        <div className="offer-products">
          <div className="offer-card">
            <img src={Jacket} alt="Offer Product 1" />
            <h4>Men's Jacket</h4>
            <p><span className="old-price">₹2999</span> ₹1999</p>
            <button
              onClick={() => {
                addToCart({ id: 101, name: "Men's Jacket", price: 1999, img: Jacket });
                alert("Your product has been added to cart ✅");
              }}
            >
              Add to Cart
            </button>
          </div>

          <div className="offer-card">
            <img src={Women} alt="Offer Product 2" />
            <h4>Women's Dress</h4>
            <p><span className="old-price">₹2499</span> ₹1499</p>
            <button
              onClick={() => {
                addToCart({ id: 102, name: "Women's Dress", price: 1499, img: Women });
                alert("Your product has been added to cart ✅");
              }}
            >
              Add to Cart
            </button>
          </div>

          <div className="offer-card">
            <img src={Shoe} alt="Offer Product 3" />
            <h4>Casual Shoes</h4>
            <p><span className="old-price">₹1999</span> ₹1299</p>
            <button
              onClick={() => {
                addToCart({ id: 103, name: "Casual Shoes", price: 1299, img: Shoe });
                alert("Your product has been added to cart ✅");
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className="offer-section">
        <h3>Beauty & Care</h3>
        <div className="offer-products">
          <div className="offer-card">
            <img src={Faswash} alt="Offer Product 4" />
            <h4>Face Cream</h4>
            <p><span className="old-price">₹999</span> ₹599</p>
            <button
              onClick={() => {
                addToCart({ id: 104, name: "Face Cream", price: 599, img: Faswash });
                alert("Your product has been added to cart ✅");
              }}
            >
              Add to Cart
            </button>
          </div>

          <div className="offer-card">
            <img src={Sun} alt="Offer Product 5" />
            <h4>Perfume</h4>
            <p><span className="old-price">₹1499</span> ₹999</p>
            <button
              onClick={() => {
                addToCart({ id: 105, name: "Perfume", price: 999, img: Sun });
                alert("Your product has been added to cart ✅");
              }}
            >
              Add to Cart
            </button>
          </div>

          <div className="offer-card">
            <img src={Serem} alt="Offer Product 6" />
            <h4>Hair Serum</h4>
            <p><span className="old-price">₹799</span> ₹499</p>
            <button
              onClick={() => {
                addToCart({ id: 106, name: "Hair Serum", price: 499, img: Serem });
                alert("Your product has been added to cart ✅");
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Section 3 */}
      <div className="offer-section">
        <h3>Electronics</h3>
        <div className="offer-products">
          <div className="offer-card">
            <img src={Mobile} alt="Offer Product 7" />
            <h4>Smartphone</h4>
            <p><span className="old-price">₹15999</span> ₹12999</p>
            <button
              onClick={() => {
                addToCart({ id: 107, name: "Smartphone", price: 12999, img: Mobile });
                alert("Your product has been added to cart ✅");
              }}
            >
              Add to Cart
            </button>
          </div>

          <div className="offer-card">
            <img src={Watch} alt="Offer Product 8" />
            <h4>Smartwatch</h4>
            <p><span className="old-price">₹4999</span> ₹3499</p>
            <button
              onClick={() => {
                addToCart({ id: 108, name: "Smartwatch", price: 3499, img: Watch });
                alert("Your product has been added to cart ✅");
              }}
            >
              Add to Cart
            </button>
          </div>

          <div className="offer-card">
            <img src={Laptop} alt="Offer Product 9" />
            <h4>Earbuds</h4>
            <p><span className="old-price">₹2999</span> ₹1999</p>
            <button
              onClick={() => {
                addToCart({ id: 109, name: "Earbuds", price: 1999, img: Laptop });
                alert("Your product has been added to cart ✅");
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Offers;
