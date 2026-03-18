import React from 'react'
import {Outlet} from "react-router-dom"
import './Product.css'
import Fashion from './productimages/fashion.jpg'
import Chain from './productimages/chain.png'
import Chocolates from './productimages/chocolate.png'
import Dog from './productimages/dogfood.png'
import Face from './productimages/facewash.png'
import Formal from './productimages/formal.png'
import Hair from './productimages/hairoil.png'
import laptop from './productimages/laptop.png'
import Slipper from './productimages/slipper.png'
import Watch from './productimages/watch.png'
import Serem from './productimages/serem.png'
import Saree from './productimages/saree.png'
import Banner from '../banner/Banner'
import { useNavigate } from 'react-router-dom'


const Product = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div className="hero">
  <h1 className="hero-title">Trendora – Where Trends Meet Everything</h1>
  <p className="hero-subtitle">
    Discover fashion, beauty, books, gadgets & more — all in one place.
  </p>
  <button className="hero-btn" onClick={()=> navigate("/Items")}>Shop Now</button>
</div>

    <Banner />
    <section className="product-box">

      {/* first product list */}
      <div className="productlist">
        <div className="listitems">
          <img className='item-img' src={Fashion} alt="Fashion" onClick={()=> navigate("/Items")}/>
          <h3>Fashion</h3>
          <p>Discover the latest styles and trends in clothing for every occasion.</p>
        </div>
        <div className="listitems">
          <img className='item-img' src={laptop} alt="Electronics" onClick={()=> navigate("/Items")}/>
          <h3>Electronics</h3>
          <p>Find the newest gadgets and smart devices for modern living.</p>
        </div>
        <div className="listitems">
          <img className='item-img' src={Face} alt="Beauty" onClick={()=> navigate("/Items")}/>
          <h3>Beauty</h3>
          <p>Enhance your look with premium beauty essentials.</p>
        </div>
        <div className="listitems">
          <img className='item-img' src={Serem} alt="Sunscreen" onClick={()=> navigate("/Items")}/>
          <h3>Sunscreen</h3>
          <p>Protect your skin from harmful UV rays with trusted sun care.</p>
        </div>
      </div>

      {/* second product list */}
      <div className="productlist">
        <div className="listitems">
          <img className='item-img' src={Face} alt="Face Care" onClick={()=> navigate("/Items")}/>
          <h3>Face care</h3>
          <p>Gentle skincare products for a healthy, glowing face.</p>
        </div>
        <div className="listitems">
          <img className='item-img' src={Watch} alt="Watches" onClick={()=> navigate("/Items")}/>
          <h3>Watches</h3>
          <p>Stylish and timeless watches for every occasion.</p>
        </div>
        <div className="listitems">
          <img className='item-img' src={Formal} alt="Shoes" onClick={()=> navigate("/Items")}/>
          <h3>Shoes</h3>
          <p>Trendy and durable footwear for all walks of life.</p>
        </div>
        <div className="listitems">
          <img className='item-img' src={Hair} alt="Hair Oil" onClick={()=> navigate("/Items")}/>
          <h3>Hair oil</h3>
          <p>Nourishing oils that strengthen and add shine to your hair.</p>
        </div>
      </div>

      {/* third product list */}
      <div className="productlist">
        <div className="listitems">
          <img className='item-img' src={Slipper} alt="Slippers" onClick={()=> navigate("/Items")}/>
          <h3>Slippers</h3>
          <p>Casual comfort with stylish slippers for daily wear.</p>
        </div>
        <div className="listitems">
          <img className='item-img' src={Hair} alt="Hair Care" onClick={()=> navigate("/Items")}/>
          <h3>Hair care</h3>
          <p>Shampoos, oils, and serums to nourish and protect your hair.</p>
        </div>
        <div className="listitems">
          <img className='item-img' src={Chain} alt="Accessories" onClick={()=> navigate("/Items")}/>
          <h3>Accessories</h3>
          <p>Complete your look with elegant fashion accessories.</p>
        </div>
        <div className="listitems">
          <img className='item-img' src={Chocolates} alt="Chocolates" onClick={()=> navigate("/Items")}/>
          <h3>Chocolates</h3>
          <p>Delicious treats to satisfy your sweet cravings.</p>
        </div>
      </div>

      {/* fourth product list */}
      <div className="productlist">
        <div className="listitems">
          <img className='item-img' src={Saree} alt="Handbags" onClick={()=> navigate("/Items")}/>
          <h3>Handbags</h3>
          <p>Chic and functional handbags for every style and need.</p>
        </div>
        <div className="listitems">
          <img className='item-img' src={Dog} alt="Dog Foods" onClick={()=> navigate("/Items")}/>
          <h3>Dog foods</h3>
          <p>Nutritious meals to keep your furry friends happy and active.</p>
        </div>
        <div className="listitems">
          <img className='item-img' src={Fashion} alt="Trending" onClick={()=> navigate("/Items")}/>
          <h3>Trending</h3>
          <p>Shop the most popular picks loved by everyone right now.</p>
        </div>
        <div className="listitems">
          <img className='item-img' src={Chocolates} alt="Gifts" onClick={()=> navigate("/Items")}/>
          <h3>Gifts</h3>
          <p>Perfect presents to surprise and delight your loved ones.</p>
        </div>
      </div>

    </section>
    
    <Outlet />
    </div>
  )
}

export default Product
