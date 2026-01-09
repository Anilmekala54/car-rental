import React from "react";
import OurStory1 from '../assets/OurStory.svg'

export default function OurStory() {
  return (
    <>
     
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12 px-6 py-20 overflow-hidden">
        {/* Soft background glow */}
        <div className="absolute size-[600px] rounded-full blur-[300px] -z-10 bg-[#FBFFE1]/20"></div>

        {/* Image Section */}
        <div className="md:w-1/2 flex justify-center">
          <img
            className="rounded-2xl w-full max-w-sm  "
            src={OurStory1}
            alt="Luxury car"
          />
        </div>

        {/* Text Section */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-4xl font-semibold mb-6 text-black">
            Our Story
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            Founded with a passion for driving excellence, our company started
            with a small fleet and a big dream — to redefine how people
            experience car rentals. Today, we bring you a curated selection of
            premium vehicles, blending comfort, technology, and luxury into
            every journey.
          </p>
        </div>
      </div>
    </>
  );
}
