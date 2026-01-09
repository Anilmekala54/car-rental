import React, { useState } from "react";

function CarBookingPopup({ show, onClose, car }) {
  if (!show) return null; 

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white text-gray-700 rounded-xl shadow-2xl w-[90%] md:w-[600px] p-6 relative animate-fadeIn">
       
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black text-2xl"
        >
          &times;
        </button>

        
        <h2 className="text-2xl font-semibold text-center mb-5">
          Book Your Ride — {car?.title || "Selected Car"}
        </h2>

        
        <form className="flex flex-col gap-5">
          {/* Destination */}
          <div>
            <label className="flex items-center gap-2 font-medium">
              <svg
                className="w-4 h-4 text-gray-600"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"
                />
              </svg>
              Destination
            </label>
            <input
              list="destinations"
              id="destinationInput"
              type="text"
              className="w-full rounded border border-gray-300 px-3 py-2 mt-2 text-sm outline-none focus:ring-2 focus:ring-black"
              placeholder="Type destination..."
              required
            />
          </div>

          {/* Check-in / Check-out */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="font-medium">Pick Up Point</label>
              <input
                type="date"
                className="w-full rounded border border-gray-300 px-3 py-2 mt-2 text-sm outline-none focus:ring-2 focus:ring-black"
                required
              />
            </div>

            <div className="flex-1">
              <label className="font-medium">Droping Point</label>
              <input
                type="date"
                className="w-full rounded border border-gray-300 px-3 py-2 mt-2 text-sm outline-none focus:ring-2 focus:ring-black"
                required
              />
            </div>
          </div>

          
          <div>
            <label className="font-medium">Members</label>
            <input
              min={1}
              max={7}
              type="number"
              className="w-full rounded border border-gray-300 px-3 py-2 mt-2 text-sm outline-none focus:ring-2 focus:ring-black"
              placeholder="Number of guests"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="bg-black text-white py-3 rounded-md hover:bg-gray-800 transition-all"
          >
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}

export default CarBookingPopup;
