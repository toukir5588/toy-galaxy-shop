
import React from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import AnimationLTR from "../../Animation/AnimationLTR";
import AnimationRTL from "../../Animation/AnimationRTL";
import AnimationY from "../../Animation/AnimationY";






export default function CarouselPlugin() {

  
  const sloganTextColor = 'text-white';

  const slidesData = [
    { imgSrc: "https://i.ibb.co/0xdCP7x/hero-3.webp", id: 1 },
    { imgSrc: "https://i.ibb.co/4nNZ4CGM/hero-2.webp", id: 2 },
    { imgSrc: "https://i.ibb.co/9mfFNqXR/hero-1.webp", id: 3 },
  ];

  const heroSlog = (
    <div className={`text-left  space-y-1.5 md:space-y-4  my-6 md:my-10 ${sloganTextColor}`}>
      <AnimationLTR>
        <h3 className="text-xl md:text-2xl text-pink-600 font-serif">CHILDHOOD MAGIC</h3> 
      </AnimationLTR>
      <AnimationRTL>
        <h1 className="text-3xl text-pink-600 md:text-5xl font-bold leading-tight">
          Unbox Moments of <br className="hidden md:inline"/> Childhood Delight
        </h1>
      </AnimationRTL>
      <AnimationLTR>
        <p className="text-base text-gray-800 md:text-xl font-medium max-w-sm md:max-w-none">
          Quality toys designed to be safe, fun, and memorable for <br className="hidden md:inline"/> your child's journey of growth.
        </p>
      </AnimationLTR>
      <AnimationRTL>
        <button className={`btn btn-outline border-2 border-solid  border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white mt-3 md:mt-5`}>
          Explore Collection → 
        </button>
      </AnimationRTL>
    </div>
  );

 

  return (
    <div className="">
      
      <AnimationY>
        <Swiper
          className="h-[350px] sm:h-[450px] lg:h-[500px] "
          modules={[Autoplay, Navigation, Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          navigation={true} 
          pagination={{ clickable: true }}
        >
          {slidesData.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div
                id={`slide${slide.id}`}
                className="relative w-full h-full"
              >
             
                  <img
                  src={slide.imgSrc}
                  alt={`Slide ${slide.id}`}
                  className=" w-full  h-full object-cover"
                />
              

                <div className="absolute inset-0 flex items-center justify-start px-5 md:px-10">
                  <div className="flex-1 lg:flex lg:justify-start lg:ml-20"> 
                    {heroSlog}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </AnimationY>
    </div>
  );
}