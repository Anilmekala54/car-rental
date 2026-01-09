import React from "react";
import { MapPin, MoveRight } from "lucide-react";

function SearchBar() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 relative md:-mt-20 lg:-mt-24 xl:-mt-25 w-full ">
      <form className="flex  md:flex-row flex-wrap items-end justify-between gap-4 md:gap-4 bg-[#E7E7E7] border rounded-xl p-4 sm:p-6 w-full shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
        
        {/* Pick-up Location */}
        <div className="flex flex-col gap-2 h-[85px] w-[280px]">
          <label className="text-sm font-medium text-black">Pick-up Location</label>
          <div className="flex items-center gap-2 w-full h-[56px] bg-white text-black rounded-lg px-4">
            <MapPin className="text-gray-600 w-5 h-5 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search a location"
              className="w-full bg-transparent outline-none placeholder-gray-500 text-sm sm:text-base"
            />
          </div>
        </div>

        {/* Pick-up Date */}
        <div className="flex flex-col gap-2 h-[85px] w-[180px]  [@media(min-width:767px)]: ">
          <label className="text-sm font-medium text-black">Pick-up Date</label>
          <div className="flex items-center h-[56px] bg-white text-black rounded-lg px-4">
            <input 
              type="date" 
              className="w-full bg-transparent outline-none text-sm sm:text-base" 
            />
          </div>
        </div>

        {/* Drop-off Location */}
        <div className="flex flex-col gap-2 h-[85px] w-[280px]">
          <label className="text-sm font-medium text-black">Drop-off Location</label>
          <div className="flex items-center gap-2 w-full h-[56px] bg-white text-black rounded-lg px-4">
            <MapPin className="text-gray-600 w-5 h-5 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search a location"
              className="w-full bg-transparent outline-none placeholder-gray-500 text-sm sm:text-base"
            />
          </div>
        </div>

        {/* Drop-off Date */}
        <div className="flex flex-col gap-2 ">
          <label className="text-sm font-medium text-black">Drop-off Date</label>
          <div className="flex items-center w-full h-[50px] sm:h-[56px] bg-white text-black rounded-lg px-4">
            <input 
              type="date" 
              className="w-full bg-transparent outline-none text-sm sm:text-base" 
            />
          </div>
        </div>

       
        <div className="flex flex-col gap-2  ">
          <label className="text-sm font-medium text-black opacity-0">Action</label>
          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-black text-white font-semibold py-3 px-6 rounded-full w-full h-[50px] sm:h-[56px] text-sm sm:text-base hover:bg-gray-800 transition-colors duration-300"
          >
            Book Now <MoveRight className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}

export default SearchBar;