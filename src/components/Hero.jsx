import React from "react";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row border">

        <div className="flex items-center justify-center w-full md:w-1/2 bg-gray-100 p-10">
          <div>
            <p className="text-sm tracking-widest text-gray-500 mb-2">
              ― OUR BESTSELLERS
            </p>

            <h1 className=" prata-regular text-4xl md:text-5xl font-light mb-4">
              Latest Arrivals
            </h1>

            <p className="text-sm tracking-widest cursor-pointer">
              SHOP NOW ―
            </p>
          </div>
        </div>

        <div className="w-full md:w-1/2">
          <img
            src={assets.hero_img}
            alt="hero"
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </div>
  );
};

export default Hero;