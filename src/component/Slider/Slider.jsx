import React from "react";
import slider1 from "../../assets/hero-1.webp";
import slider2 from "../../assets/hero-2.webp";
import slider3 from "../../assets/hero-3.webp";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const Slider = () => {
  const slideText = (
    <>
      <div className="flex flex-col justify-center items-center gap-3">
        <h1 className="text-4xl font-semibold text-pink-600 text-center">
          You are welcome to Toy Galaxy
        </h1>
        <p className="text-lg text-pink-600"> Where your child's joy begins!</p>
        <button className="btn btn-secondary">Explore</button>
      </div>
    </>
  );

  return (
    <div>
      
      <div className="carousel w-full">
        <div id="slide1" className="carousel-item relative w-full">
          <img src={slider3} className="w-full" />
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide1" className="btn btn-circle">
              ❮
            </a>
            <div className="max-w-[800px ] flex">{slideText}</div>
            <a href="#slide3" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
        <div id="slide3" className="carousel-item relative w-full">
          <img src={slider2} className="w-full" />
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide2" className="btn btn-circle">
              ❮
            </a>
            <div className="max-w-[800px]">{slideText}</div>

            <a href="#slide4" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
        <div id="slide4" className="carousel-item relative w-full">
          <img src={slider1} className="w-full" />
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide3" className="btn btn-circle">
              ❮
            </a>
            <div className="max-w-[800px]">{slideText}</div>
            <a href="#slide1" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slider;
