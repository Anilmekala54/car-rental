import { Search, Calendar, Laugh } from "lucide-react";
import React, { useState, useEffect } from "react";
import howItWorksImage from "../assets/howWork.svg";
import CarBookingPopup from "./CarBookingPopu";

function HowItWorks() {
  const [car, setCar] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const currentCar = JSON.parse(localStorage.getItem("selectedCar"));
    if (currentCar) setCar(currentCar);
  }, []);

  if (!car) return <p className="text-center py-10 text-gray-600">Please select a car first.</p>;

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 py-16">
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-4">
        How It Works
      </h2>
      <p className="text-sm sm:text-base md:text-lg font-medium text-center text-gray-700">
        Ranging from elegant sedans to powerful sports cars, all carefully selected
        to provide our <br className="hidden sm:block" />
        customers with the ultimate driving experience.
      </p>

      {/* Main Content */}
      <div className="flex flex-col xl:flex-row mt-12 gap-10 items-center justify-between">

        {/* Steps Column */}
        <div className="flex flex-col items-center xl:items-start gap-6 w-full xl:w-1/2">
          {[
            {
              icon: <Search className="w-6 h-6 text-black" />,
              title: "Book and Confirm",
              text: "Book your desired car with just a few clicks and receive an instant confirmation via email or SMS.",
              clickable: true,
            },
            {
              icon: <Calendar className="w-6 h-6 text-black" />,
              title: "Enjoy Your Ride",
              text: "Pick up your car at the designated location and enjoy your premium driving experience with our top-quality service.",
            },
            {
              icon: <Laugh className="w-6 h-6 text-black" />,
              title: "Browse and Select",
              text: "Choose from our wide range of premium cars, select the pickup and return dates and locations that suit you best.",
            },
          ].map((step, i) => (
            <div
              key={i}
              className="flex w-full sm:w-[480px] md:w-[550px] bg-white border border-gray-300 
                         rounded-[20px] p-5 sm:p-6 shadow-sm hover:shadow-md hover:scale-[1.02] 
                         transition-transform duration-300 ease-in-out gap-4"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#f5f5f5] flex items-center justify-center rounded-lg">
                {step.icon}
              </div>
              <div className="flex flex-col justify-center">
                <p className="font-bold text-lg sm:text-xl md:text-2xl mb-1">{step.title}</p>
                <p
                  onClick={step.clickable ? () => setShowPopup(true) : undefined}
                  className={`text-sm sm:text-base md:text-lg text-gray-600 ${
                    step.clickable ? "cursor-pointer hover:text-black" : ""
                  }`}
                >
                  {step.text}
                </p>
              </div>
            </div>
          ))}

          {/* Popup */}
          <CarBookingPopup show={showPopup} onClose={() => setShowPopup(false)} car={car} />
        </div>

        {/* Image Column */}
        <div className="w-full xl:w-1/2 flex justify-center">
          <div
            className="w-full sm:w-[400px] md:w-[520px] lg:w-[620px] xl:w-[740px] 
                       aspect-square bg-[#f5f5f5] rounded-[24px] flex items-center justify-center"
          >
            <img
              src={howItWorksImage}
              alt="How It Works"
              className="w-[85%] sm:w-[80%] h-auto object-contain rounded-lg"
            />
          </div>
        </div>

      </div>
    </div>
  );
}

export default HowItWorks;
