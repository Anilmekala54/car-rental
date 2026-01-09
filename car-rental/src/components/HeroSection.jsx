import React from "react";
import heroImage from "../assets/cars.png";
import SearchBar from "./SearchBar";
function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center relative pt-20 md:pt-0 lg:mt-[100px] lg:flex xl:mt-0 ">
      <div className="flex-1 flex items-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 flex flex-col xl:flex-row items-center justify-between w-full">
          
         
          <div className="flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-4 md:space-y-6 z-10 py-8 md:py-0">
            <h1 className="text-2xl sm:text-3xl md:text-4xl [@media(min-width:900px)]:text-5xl lg:text-5xl xl:text-6xl font-extrabold leading-snug md:leading-tight">
              Discover the world on wheels with our car rental service
            </h1>

            <p className="text-gray-300 text-sm sm:text-base md:text-lg [@media(min-width:900px)]:text-xl max-w-xl">
              Choose from a wide range of cars that fit your style and budget.
              Experience the freedom of the open road with our reliable and
              efficient rental service.
            </p>

            <div className="w-full">
              <hr className="border-t border-white/30 my-4 md:my-6" />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 sm:justify-start justify-center w-full">
              <button className="bg-white text-black font-semibold py-3 px-6 sm:px-8 rounded-full w-full sm:w-auto">
                Book Now
              </button>
              <button className="border border-white/30 hover:border-cyan-400 text-white font-semibold py-3 px-6 sm:px-8 rounded-full w-full sm:w-auto transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>

         
          <div className="flex-1 flex justify-center items-center relative z-10">
            <img
              src={heroImage}
              alt="Car"
              className="w-full max-w-[300px] sm:max-w-[450px] md:max-w-[600px] [@media(min-width:900px)]:max-w-[700px] lg:max-w-[800px] xl:max-w-[850px]"
            />
          </div>
        </div>
      </div>
      
      {/* Search Bar positioned relative to the container */}
      {/* <div className="flex-shrink-0 pb-8 md:pb-0">
        <SearchBar />
      </div> */}
    </section>
  );
}
export default HeroSection;