import React from "react";
import Slider from "react-slick";
import "./Banner.css";

import Sale from "./img/salebanner.png";
import Fashion from "./img/fashionbanner.png";
import Shoe from "./img/shoebanner.png";
import Beauty from "./img/beautybanner.png";

const Banner = () => {
  const settings = {
    dots: true, // small navigation dots
    infinite: true,
    speed: 800,
    slidesToShow: 1, // one at a time
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000, // 3 sec delay
    arrows: true // left & right arrows
  };

  return (
    <div className="banner">
      <Slider {...settings}>
        <div>
          <img src={Sale} alt="Sale Banner" />
        </div>
        <div>
          <img src={Fashion} alt="Fashion Banner" />
        </div>
        <div>
          <img src={Shoe} alt="Shoe Banner" />
        </div>
        <div>
          <img src={Beauty} alt="Beauty Banner" />
        </div>
      </Slider>
    </div>
  );
};

export default Banner;
