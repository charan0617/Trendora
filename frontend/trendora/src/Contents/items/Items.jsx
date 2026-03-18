import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { WishlistContext } from "../../context/WishlistContext";
import { CartContext } from "../../context/CartContext";
import './Items.css'
import Bracelet from './itemimg/bracelet.png'
import Chain from './itemimg/chain.png'
import Facpack from './itemimg/facepack.png'
import Facewash from './itemimg/facewash.png'
import Formal from './itemimg/formal.png'
import Formalslipper from './itemimg/formalslip.png'
import Indoor from './itemimg/indoor.png'
import Jacket from './itemimg/jacket.png'
import Jean from './itemimg/jean.png'
import Kid from './itemimg/kidsdress.png'
import Laptop from './itemimg/laptop.png'
import Mobile from './itemimg/mobiles.png'
import Ring from './itemimg/ring.png'
import Saree from './itemimg/saree.png'
import Men from './itemimg/shirt.png'
import Shoe from './itemimg/shoe.png'
import Short from './itemimg/shorts.png'
import Slipper from './itemimg/slipper.png'
import Snekker from './itemimg/snekker.png'
import Sun from './itemimg/sunscreen.png'
import Top from './itemimg/top.png'
import Watch from './itemimg/watch.png'
import Women from './itemimg/womendress.png'


const Items = () => {
  const { addToWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div>
      <div className="hero">
  <h1 className="hero-title">Products of Trend with Aura</h1>
  <p className="hero-subtitle">
    Discover fashion, beauty, books, gadgets & more — all in one place.
  </p>
</div>
    <div className="items">
      <div className="fashion">
    
        {/* Men's Shirt */}
        <div className="fashion-items" id='1'>
          <img src={Men} alt="Men's Shirt" />
          <h4>Men's Shirt</h4>
          <p>Stylish cotton slim-fit men's shirt, perfect for office wear and casual outings.</p>
          <p>Price: ₹1499</p>
          <p>Rating: ⭐4.9</p>
          <button onClick={()=> navigate("/Login")}>Shop</button>
           <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
        </div>

        {/* Women's Dress */}
        <div className="fashion-items" id='2'>
          <img src={Women} alt="Women's Dress" />
          <h4>Women's Dress</h4>
          <p>Elegant floral dress designed for parties and evening occasions.</p>
          <p>Price: ₹1999</p>
          <p>Rating: ⭐4.7</p>
          <button onClick={()=> navigate("/Login")}>Shop</button>
           <button onClick={() =>{
    addToCart({ id: 2, name: "Women's Dress", price: 1999, img: Women })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 2, name: "Women's Dress", price: 1999, img: Women })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
        </div>

        {/* Kids T-Shirt */}
        <div className="fashion-items" id='3'>
          <img src={Kid} alt="Kids T-Shirt" />
          <h4>Kids T-Shirt</h4>
          <p>Soft cotton printed t-shirt for kids with playful cartoon design.</p>
          <p>Price: ₹799</p>
          <p>Rating: ⭐4.8</p>
          <button onClick={()=> navigate("/Login")}>Shop</button>
           <button onClick={() =>{
    addToCart({ id: 3, name: "Kids T-Shirt", price: 799, img: Kid })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 3, name: "Kids T-Shirt", price: 799, img: Kid })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
        </div>

        {/* Men's Jeans */}
        <div className="fashion-items" id='4'>
          <img src={Jean} alt="Men's Jeans" />
          <h4>Men's Jeans</h4>
          <p>Blue denim jeans with a slim-fit style for everyday casual wear.</p>
          <p>Price: ₹1799</p>
          <p>Rating: ⭐4.6</p>
          <button onClick={()=> navigate("/Login")}>Shop</button>
          <button onClick={() =>{
    addToCart({ id: 4, name: "Men's Jeans", price: 1799, img: Jean })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 4, name: "Men's Jeans", price: 1799, img: Jean })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
        </div>

        {/* Women's Saree */}
        <div className="fashion-items" id='5'>
          <img src={Saree} alt="Women's Saree" />
          <h4>Women's Saree</h4>
          <p>Beautiful silk saree with modern touch, suitable for traditional events.</p>
          <p>Price: ₹2499</p>
          <p>Rating: ⭐4.9</p>
          <button onClick={()=> navigate("/Login")}>Shop</button>
          <button onClick={() =>{
    addToCart({ id: 5, name: "Women's Saree", price: 2499, img: Saree })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 5, name: "Women's Saree", price: 2499, img: Saree  })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
        </div>

        {/* Kids Shorts */}
        <div className="fashion-items" id='6'>
          <img src={Short} alt="Kids Shorts" />
          <h4>Kids Shorts</h4>
          <p>Comfortable cotton shorts for kids, perfect for summer wear.</p>
          <p>Price: ₹499</p>
          <p>Rating: ⭐4.5</p>
          <button onClick={()=> navigate("/Login")}>Shop</button>
           <button onClick={() =>{
    addToCart({ id: 6, name: "Kids Shorts", price: 499, img: Short })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 6, name: "Kids Shorts", price: 499, img: Short  })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
        </div>

        {/* Men's Jacket */}
        <div className="fashion-items" id='7'>
          <img src={Jacket} alt="Men's Jacket" />
          <h4>Men's Jacket</h4>
          <p>Trendy winter jacket with warm lining and stylish design.</p>
          <p>Price: ₹2999</p>
          <p>Rating: ⭐4.8</p>
          <button onClick={()=> navigate("/Login")}>Shop</button>
           <button onClick={() =>{
    addToCart({ id: 7, name: "Men's Jacket", price: 2999, img: Jacket })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 7, name: "Men's Jacket", price: 2999, img: Jacket})
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
        </div>

        {/* Women's Top */}
        <div className="fashion-items" id='8'>
          <img src={Top} alt="Women's Top" />
          <h4>Women's Top</h4>
          <p>Casual women's top with modern prints, easy to pair with jeans.</p>
          <p>Price: ₹1299</p>
          <p>Rating: ⭐4.7</p>
          <button onClick={()=> navigate("/Login")}>Shop</button>
           <button onClick={() =>{
    addToCart({ id: 8, name: "Women's Top", price: 1299, img: Top })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 8, name: "Women's Top", price: 1299, img: Top })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
        </div>

         </div>

    <div className="beauty">
      <div className="beauty-items" id='9'>
        <img src={Facewash} alt="Facewash" />
        <h4>Herbal Facewash</h4>
        <p>A refreshing herbal facewash that deeply cleanses and keeps skin soft and glowing.</p>
        <p>Price: ₹299</p>
        <p>Rating: 4.7</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
       <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="beauty-items" id='10'>
        <img src={Sun} alt="Moisturizer" />
        <h4>Moisturizing Cream</h4>
        <p>A lightweight cream that hydrates your skin for 24 hours without being greasy.</p>
        <p>Price: ₹499</p>
        <p>Rating: 4.8</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
       <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="beauty-items" id='11'>
        <img src={Facewash} alt="Serum" />
        <h4>Vitamin C Serum</h4>
        <p>Brightens skin, reduces dark spots, and improves overall skin texture with daily use.</p>
        <p>Price: ₹799</p>
        <p>Rating: 4.9</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
       <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="beauty-items" id='12'>
        <img src={Sun} alt="Sunscreen" />
        <h4>SPF 50 Sunscreen</h4>
        <p>Protects skin from harmful UV rays with lightweight and non-sticky formula.</p>
        <p>Price: ₹399</p>
        <p>Rating: 4.6</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
       <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="beauty-items" id='13'>
        <img src={Facpack} alt="Face Pack" />
        <h4>Clay Face Pack</h4>
        <p>Detoxifies skin, removes dirt and oil, and refreshes your skin after every use.</p>
        <p>Price: ₹349</p>
        <p>Rating: 4.5</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
        <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="beauty-items" id='14'>
        <img src={Facewash} alt="Hair Serum" />
        <h4>Hair Serum</h4>
        <p>Nourishes hair, reduces frizz, and gives smooth and shiny finish instantly.</p>
        <p>Price: ₹599</p>
        <p>Rating: 4.7</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
       <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>
     </div>

     <div className="electronics" id='15'>

      <div className="electronic-items">
        <img src={Mobile} alt="Smartphone" />
        <h4>Smartphone</h4>
        <p>Latest Android smartphone with powerful processor and high-resolution camera.</p>
        <p>Price: ₹19,999</p>
        <p>Rating: 4.7</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
     <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="electronic-items" id='16'>
        <img src={Laptop} alt="Laptop" />
        <h4>Laptop</h4>
        <p>Sleek and lightweight laptop with Intel i7 processor, 16GB RAM, and 512GB SSD.</p>
        <p>Price: ₹59,999</p>
        <p>Rating: 4.8</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
       <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="electronic-items" id='17'>
        <img src={Watch} alt="Smartwatch" />
        <h4>Smartwatch</h4>
        <p>Track your fitness, heart rate, and stay connected with a stylish smartwatch.</p>
        <p>Price: ₹4,999</p>
        <p>Rating: 4.5</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
        <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="electronic-items" id='18'>
        <img src={Mobile} alt="Headphones" />
        <h4>Wireless Headphones</h4>
        <p>Experience crystal clear sound with noise cancellation and long battery life.</p>
        <p>Price: ₹2,999</p>
        <p>Rating: 4.6</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
       <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="electronic-items" id='19'>
        <img src={Laptop} alt="Tablet" />
        <h4>Tablet</h4>
        <p>Portable tablet with large display, perfect for study, movies, and multitasking.</p>
        <p>Price: ₹14,999</p>
        <p>Rating: 4.4</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
      <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="electronic-items" id='20'>
        <img src={Watch} alt="Camera" />
        <h4>DSLR Camera</h4>
        <p>Capture high-quality photos and videos with this professional DSLR camera.</p>
        <p>Price: ₹45,999</p>
        <p>Rating: 4.7</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
        <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="electronic-items" id='21'>
        <img src={Mobile} alt="Bluetooth Speaker" />
        <h4>Bluetooth Speaker</h4>
        <p>Compact speaker with deep bass and long-lasting battery for nonstop music.</p>
        <p>Price: ₹1,999</p>
        <p>Rating: 4.5</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
    <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="electronic-items" id='22'>
        <img src={Laptop} alt="Powerbank" />
        <h4>Powerbank</h4>
        <p>High-capacity powerbank to charge your devices on the go with fast charging.</p>
        <p>Price: ₹1,499</p>
        <p>Rating: 4.6</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
      <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>
    </div>

    <div className="shoes">
      <div className="shoe-items" id='23'>
        <img src={Shoe} alt="Casual Shoes" />
        <h4>Casual Shoes</h4>
        <p>Comfortable everyday shoes, perfect for casual outings and daily wear.</p>
        <p>Price: ₹1,299</p>
        <p>Rating: 4.5</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
      <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="shoe-items" id='24'>
        <img src={Formal} alt="Formal Shoes" />
        <h4>Formal Shoes</h4>
        <p>Elegant leather formal shoes for office, meetings, and special occasions.</p>
        <p>Price: ₹2,499</p>
        <p>Rating: 4.6</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
   <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="shoe-items" id='25'>
        <img src={Snekker} alt="Sneakers" />
        <h4>Sneakers</h4>
        <p>Trendy sneakers with cushioned sole for style and comfort.</p>
        <p>Price: ₹1,799</p>
        <p>Rating: 4.7</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
    <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="shoe-items" id='26'>
        <img src={Shoe} alt="Sports Shoes" />
        <h4>Sports Shoes</h4>
        <p>Durable and lightweight sports shoes designed for running and training.</p>
        <p>Price: ₹2,199</p>
        <p>Rating: 4.8</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
  <button onClick={() =>{
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
     alert("Your product has been added to cart ✅")
  }}>
    Add to Cart
  </button>
  <button onClick={() =>{
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
    alert("Your product has been added to wishlist ❤️");
  }}>
    Add to Wishlist
  </button>
      </div>

      <div className="shoe-items" id='27'>
        <img src={Snekker} alt="Loafers" />
        <h4>Loafers</h4>
        <p>Stylish slip-on loafers for both casual and semi-formal wear.</p>
        <p>Price: ₹1,599</p>
        <p>Rating: 4.4</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="shoe-items" id='28'>
        <img src={Formal} alt="Boots" />
        <h4>Boots</h4>
        <p>Rugged boots with sturdy design for outdoor adventure and tough weather.</p>
        <p>Price: ₹2,999</p>
        <p>Rating: 4.6</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="shoe-items" id='29'>
        <img src={Slipper} alt="Sandals" />
        <h4>Sandals</h4>
        <p>Lightweight sandals with breathable design, ideal for hot weather.</p>
        <p>Price: ₹999</p>
        <p>Rating: 4.3</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="shoe-items" id='30'>
        <img src={Indoor} alt="Flip Flops" />
        <h4>Flip Flops</h4>
        <p>Casual and comfy flip flops for home and beach wear.</p>
        <p>Price: ₹499</p>
        <p>Rating: 4.2</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>
    </div>

      <div className="slippers">
      <div className="slipper-items" id='31'>
        <img src={Formalslipper} alt="Casual Slippers" />
        <h4>Casual Slippers</h4>
        <p>Soft and comfortable slippers for daily home wear.</p>
        <p>Price: ₹399</p>
        <p>Rating: 4.3</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="slipper-items" id='32'>
        <img src={Slipper} alt="Formal Slippers" />
        <h4>Formal Slippers</h4>
        <p>Elegant and stylish slippers suitable for office and meetings.</p>
        <p>Price: ₹799</p>
        <p>Rating: 4.4</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="slipper-items" id='33'>
        <img src={Formalslipper} alt="Leather Slippers" />
        <h4>Leather Slippers</h4>
        <p>Durable leather slippers with premium quality design.</p>
        <p>Price: ₹1,099</p>
        <p>Rating: 4.6</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="slipper-items" id='34'>
        <img src={Indoor} alt="Indoor Slippers" />
        <h4>Indoor Slippers</h4>
        <p>Cozy slippers designed for comfort inside your home.</p>
        <p>Price: ₹299</p>
        <p>Rating: 4.2</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="slipper-items" id='35'>
        <img src={Slipper} alt="Beach Slippers" />
        <h4>Beach Slippers</h4>
        <p>Lightweight slippers perfect for beaches and summer outings.</p>
        <p>Price: ₹499</p>
        <p>Rating: 4.5</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="slipper-items" id='36'>
        <img src={Shoe} alt="Flip-Flop Slippers" />
        <h4>Flip-Flop Slippers</h4>
        <p>Trendy flip-flops with cushioned sole for all-day wear.</p>
        <p>Price: ₹299</p>
        <p>Rating: 4.1</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="slipper-items" id='37'>
        <img src={Formal} alt="Orthopedic Slippers" />
        <h4>Orthopedic Slippers</h4>
        <p>Comfort slippers designed for foot support and posture care.</p>
        <p>Price: ₹1,299</p>
        <p>Rating: 4.7</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="slipper-items" id='38'>
        <img src={Snekker} alt="Designer Slippers" />
        <h4>Designer Slippers</h4>
        <p>Premium design slippers for parties and casual fashion wear.</p>
        <p>Price: ₹1,499</p>
        <p>Rating: 4.6</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>
    </div>

     <div className="accessories" id='39'>
      <div className="accessory-items">
        <img src={Ring} alt="Gold Ring" />
        <h4>Gold Ring</h4>
        <p>Elegant gold-plated ring with a sleek and modern design.</p>
        <p>Price: ₹2,499</p>
        <p>Rating: 4.6</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="accessory-items" id='40'>
        <img src={Chain} alt="Silver Chain" />
        <h4>Silver Chain</h4>
        <p>Stylish silver chain that matches both formal and casual wear.</p>
        <p>Price: ₹1,199</p>
        <p>Rating: 4.5</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="accessory-items" id='41'>
        <img src={Bracelet} alt="Bracelet" />
        <h4>Bracelet</h4>
        <p>Trendy bracelet designed with intricate detailing for style lovers.</p>
        <p>Price: ₹799</p>
        <p>Rating: 4.3</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="accessory-items" id='42'>
        <img src={Chain} alt="Earrings" />
        <h4>Earrings</h4>
        <p>Beautiful earrings that enhance your traditional and modern outfits.</p>
        <p>Price: ₹999</p>
        <p>Rating: 4.4</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="accessory-items" id='43'>
        <img src={Bracelet} alt="Sunglasses" />
        <h4>Sunglasses</h4>
        <p>Stylish sunglasses with UV protection for outdoor activities.</p>
        <p>Price: ₹1,499</p>
        <p>Rating: 4.7</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="accessory-items" id='44'>
        <img src={Ring} alt="Handbag" />
        <h4>Handbag</h4>
        <p>Trendy handbag with spacious compartments and modern design.</p>
        <p>Price: ₹2,199</p>
        <p>Rating: 4.5</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="accessory-items" id='45'>
        <img src={Chain} alt="Belt" />
        <h4>Belt</h4>
        <p>Classic leather belt suitable for formal and casual outfits.</p>
        <p>Price: ₹699</p>
        <p>Rating: 4.2</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="accessory-items" id='46'>
        <img src={Bracelet} alt="Wallet" />
        <h4>Wallet</h4>
        <p>Premium quality leather wallet with multiple compartments.</p>
        <p>Price: ₹1,299</p>
        <p>Rating: 4.6</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>
    </div>

    <div className="watches">
      <div className="watch-items" id='47'>
        <img src={Watch} alt="Classic Wristwatch" />
        <h4>Classic Wristwatch</h4>
        <p>Elegant leather strap wristwatch for timeless style.</p>
        <p>Price: ₹3,499</p>
        <p>Rating: 4.6</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="watch-items" id='48'>
        <img src={Mobile} alt="Digital Watch" />
        <h4>Digital Watch</h4>
        <p>Modern digital watch with stopwatch and backlight features.</p>
        <p>Price: ₹1,899</p>
        <p>Rating: 4.4</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="watch-items" id='49'>
        <img src={Watch} alt="Wall Clock" />
        <h4>Wall Clock</h4>
        <p>Stylish wall clock perfect for living room or office decor.</p>
        <p>Price: ₹1,299</p>
        <p>Rating: 4.5</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="watch-items" id='50'>
        <img src={Laptop} alt="Sports Watch" />
        <h4>Sports Watch</h4>
        <p>Durable sports watch with water resistance and stopwatch.</p>
        <p>Price: ₹2,199</p>
        <p>Rating: 4.3</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="watch-items" id='51'>
        <img src={Mobile} alt="Smartwatch" />
        <h4>Smartwatch</h4>
        <p>Track fitness, calls, and notifications with this smartwatch.</p>
        <p>Price: ₹4,999</p>
        <p>Rating: 4.7</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="watch-items" id='52'>
        <img src={Laptop} alt="Casual Watch" />
        <h4>Casual Watch</h4>
        <p>Lightweight casual watch suitable for everyday wear.</p>
        <p>Price: ₹1,499</p>
        <p>Rating: 4.2</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="watch-items" id='53'>
        <img src={Watch} alt="Luxury Watch" />
        <h4>Luxury Watch</h4>
        <p>Premium luxury watch with stainless steel design.</p>
        <p>Price: ₹8,999</p>
        <p>Rating: 4.8</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>

      <div className="watch-items" id='54'>
        <img src={Mobile} alt="Kids Watch" />
        <h4>Kids Watch</h4>
        <p>Colorful and fun wristwatch specially designed for kids.</p>
        <p>Price: ₹799</p>
        <p>Rating: 4.1</p>
        <button onClick={()=> navigate("/Login")}>Shop</button>
         <button onClick={() =>
    addToCart({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Cart
  </button>
  <button onClick={() =>
    addToWishlist({ id: 1, name: "Men's Shirt", price: 1499, img: Men })
  }>
    Add to Wishlist
  </button>
      </div>
    </div>

    </div>
    </div>
  )
}

export default Items
