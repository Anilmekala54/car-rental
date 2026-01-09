import React, { useState, useEffect } from "react";
import CarBookingPopup from "../components/CarBookingPopu";

function WhyYouShouldHire() {
  const [car, setCar] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const currentCar = JSON.parse(localStorage.getItem("selectedCar"));
    if (currentCar) setCar(currentCar);
  }, []);

  if (!car) return <p>Please select a car first.</p>;

  return (
    <div className="px-6 md:px-20 min-h-screen bg-white text-black flex flex-col justify-center">
      <h1 className="font-bold text-4xl md:text-5xl text-center mb-12">
        Why You Should Hire {car.title}
      </h1>

      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 overflow-hidden rounded-2xl shadow-lg">
          <img
            src={car.image1}
            alt={car.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full md:w-1/2 space-y-5">
          <h2 className="text-3xl font-semibold mb-2">
            Why Rent the {car.title}
          </h2>
          <p className="leading-relaxed text-justify whitespace-pre-line">
            {car.description1}
          </p>
          <p className="leading-relaxed text-justify whitespace-pre-line">
            {car.description2}
          </p>
          <button
            onClick={() => setShowPopup(true)}
            className="mt-4 px-6 py-3 border border-gray-600 rounded-full hover:bg-black hover:text-white transition-all duration-300 mb-5"
          >
            Book Your Ride Now
          </button>
        </div>
      </div>

      
      <CarBookingPopup
        show={showPopup}
        onClose={() => setShowPopup(false)}
        car={car}
      />
    </div>
  );
}

export default WhyYouShouldHire;
