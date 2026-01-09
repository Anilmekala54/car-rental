import React, { useState } from "react";
import { MoveRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import car1 from "../assets/car1.svg";
import car2 from "../assets/car2.svg";
import car3 from "../assets/car3.svg";
import car4 from "../assets/car4.svg";
import car5 from "../assets/car5.svg";
import car6 from "../assets/Jaguar.png";
import Jaguar1 from "../assets/jaguar1.png";
import BMW from "../assets/1-bmw-7-series-hybrid.webp";
import audi from "../assets/images.jpeg";
import exterior from "../assets/s-class-exterior-left-side-view-2.avif";
import lambo from "../assets/LR_Lambo_Urus-2023.webp";
import Tesla from "../assets/White_Cruise-1440.jpg";

import speed1 from "../assets/speed1.svg";
import manualgearbox from "../assets/manualgearbox.svg";
import user from "../assets/user.svg";
import gas from "../assets/gas.svg";

function ImpressiveCollection() {
  const navigate = useNavigate();

  
 const cars = [
  {
    id: 1,
    title: "Audi A8 L 2022",
    price: "78.9/day",
    seat: "4 persons",
    Transmission: "Auto",
   
     image: car3,
    image1: audi,
    kilometers: "4000",
    fuel: "Electric",
    description1: `Experience the ultimate blend of luxury and technology. 
The Audi A8 L features spacious interiors and supreme comfort. 
Advanced safety systems ensure a smooth and confident drive. 
Electric powertrain delivers quiet yet powerful performance. 
Perfect for those who appreciate elegance, innovation, and class.`,

    description2: `From its adaptive suspension to smart driving assistance, every detail is refined. 
Ambient lighting and massage seats create a serene atmosphere. 
Premium sound system immerses you in rich, clear audio. 
Elegant design blends timeless beauty with modern sophistication. 
Choose the A8 L for the finest expression of electric luxury.`
  },
  {
    id: 2,
    title: "BMW 7 Series",
    price: "92.5/day",
    seat: "5 persons",
    Transmission: "Auto",
    image: car4,
    image1: BMW,
    kilometers: "4500",
    fuel: "Petrol",
    description1: `A masterpiece of luxury, performance, and precision. 
Enjoy a refined drive with cutting-edge German engineering. 
Spacious cabin and plush seats elevate every journey. 
Smart infotainment keeps you entertained on the go. 
Ideal for executives who value prestige and comfort.`,

    description2: `The 7 Series delivers power and poise in perfect balance. 
Gesture controls and voice command redefine convenience. 
Adaptive air suspension ensures unmatched ride comfort. 
High-quality materials surround you in elegance and style. 
It’s the ultimate sedan for success and sophistication.`
  },
  {
    id: 3,
    title: "Mercedes-Benz S-Class",
    price: "105.0/day",
    seat: "4 persons",
    Transmission: "Auto",
    image: car1,
    image1: exterior,
    kilometers: "3900",
    fuel: "Diesel",
    description1: `The S-Class defines sophistication and timeless luxury. 
Enjoy effortless power with its refined diesel engine. 
Quiet cabins ensure a serene and peaceful drive. 
Packed with technology for comfort and convenience. 
A true symbol of elegance and superior craftsmanship.`,

    description2: `Rear-seat comfort rivals a first-class experience. 
Voice and gesture control offer seamless command. 
MBUX system personalizes your driving preferences instantly. 
Ambient lighting creates a relaxing mood at night. 
The S-Class represents perfection in motion and design.`
  },
  {
    id: 4,
    title: "Lamborghini Urus",
    price: "210.0/day",
    seat: "4 persons",
    Transmission: "Auto",
   
      image: car2,
    image1: lambo,
    kilometers: "3200",
    fuel: "Petrol",
    description1: `The Urus combines SUV versatility with supercar speed. 
Bold, aggressive styling commands attention everywhere. 
Precision handling keeps you in control at high speeds. 
Interiors offer premium comfort with sporty flair. 
Made for thrill-seekers who love raw power and style.`,

    description2: `Twin-turbo V8 delivers explosive acceleration and roar. 
Advanced traction systems handle any terrain with ease. 
Carbon-fiber details highlight its racing DNA inside out. 
Luxurious leather seats balance sport and sophistication. 
The Urus proves performance and practicality can coexist.`
  },
  {
    id: 5,
    title: "Tesla Model X",
    price: "150.0/day",
    seat: "5 persons",
    Transmission: "Auto",
    image: car5,
    image1: Tesla,
    kilometers: "5000",
    fuel: "Electric",
    description1: `The Model X redefines electric driving with innovation. 
Autopilot tech makes every ride smooth and effortless. 
Spacious cabin ensures comfort for every passenger. 
Instant torque delivers breathtaking acceleration. 
Ideal for eco-conscious drivers with futuristic taste.`,

    description2: `Falcon-wing doors make every entrance feel iconic. 
Minimalist design pairs luxury with cutting-edge software. 
Long range and supercharging keep trips worry-free. 
Panoramic windshield offers unmatched road visibility. 
The Model X turns sustainability into pure performance.`
  },
  {
    id: 6,
    title: "Jaguar F-Type",
    price: "130.0/day",
    seat: "2 persons",
    Transmission: "Manual",
    image: car6,
    image1: Jaguar1,
    kilometers: "2800",
    fuel: "Petrol",
    description1: `The F-Type embodies pure speed, sound, and sensation. 
Sleek design and agile handling define its character. 
Luxurious cockpit crafted for true driving enthusiasts. 
Powerful engine offers heart-pounding acceleration. 
Perfect for those who live for performance and thrill.`,

    description2: `Every curve and contour celebrates racing heritage. 
Exhaust notes deliver an unforgettable driving soundtrack. 
Lightweight frame ensures agility on winding roads. 
Interior blends sportiness with fine British craftsmanship. 
The F-Type is passion, precision, and power combined.`
  },
];



  // 
  const handleRentNow = (car) => {
    localStorage.setItem("selectedCar", JSON.stringify(car));
    console.log("Car saved to localStorage:", car);
    navigate("/service"); 
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
     
      <div className="text-center flex flex-col gap-6">
        <p className="font-bold text-4xl md:text-5xl">
          Our Impressive Collection of Cars
        </p>
        <p className="font-medium text-base md:text-lg">
          Ranging from elegant sedans to powerful sports cars, all carefully
          selected to provide our customers with the ultimate driving experience.
        </p>
      </div>

    
      <div className="flex flex-wrap justify-center gap-4 mt-10">
        {["Popular Car", "Luxury Car", "Vintage Car", "Family Car", "Off-Road Car"].map(
          (category, i) => (
            <button
              key={i}
              className={`flex items-center justify-center text-sm md:text-base font-medium py-3 px-4 rounded-full w-[140px] h-[50px] ${
                i === 0
                  ? "bg-black text-white"
                  : "bg-white text-black hover:bg-black hover:text-white"
              } transition-all duration-300`}
            >
              {category}
            </button>
          )
        )}
      </div>

     
      <div className="flex flex-wrap justify-center gap-6 mt-16">
        {cars.map((car) => (
          <div
            key={car.id}
            className="bg-white text-black rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 
                       w-full sm:w-[47%] lg:w-[30%] flex-shrink-0"
          >
            <img
              src={car.image}
              alt={car.title}
              className="w-full h-[250px] object-cover rounded-t-2xl"
            />

            <div className="px-4 sm:px-6 py-4 flex flex-col h-[288px] justify-between">
              <div>
                <p className="font-semibold text-lg">{car.title}</p>
                <p className="font-extrabold text-2xl mt-2">{car.price}</p>

                <div className="bg-[#F6F6F6] rounded-xl flex justify-between mt-4 py-3 px-3 sm:px-4">
                  <div className="flex flex-col items-center gap-1">
                    <img src={speed1} alt="Speed" className="w-4 h-4 sm:w-5 sm:h-5" />
                    <p className="text-xs sm:text-sm text-gray-700">{car.kilometers}</p>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <img
                      src={manualgearbox}
                      alt="Transmission"
                      className="w-4 h-4 sm:w-5 sm:h-5"
                    />
                    <p className="text-xs sm:text-sm text-gray-700">{car.Transmission}</p>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <img src={user} alt="Seats" className="w-4 h-4 sm:w-5 sm:h-5" />
                    <p className="text-xs sm:text-sm text-gray-700">{car.seat}</p>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <img src={gas} alt="Fuel type" className="w-4 h-4 sm:w-5 sm:h-5" />
                    <p className="text-xs sm:text-sm text-gray-700">{car.fuel}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleRentNow(car)}
                className="flex items-center justify-center text-[16px] sm:text-[18px] font-medium border-2 border-black text-black py-3 px-4 rounded-full w-full mt-6 hover:bg-black hover:text-white transition-all duration-300"
              >
                Rent Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Button */}
      <div className="flex justify-center items-center mt-10">
        <button className="flex items-center gap-2 text-white bg-[#0f0f0f] font-semibold border-2 border-white py-3 px-6 rounded-full transition-all duration-300 hover:bg-white hover:border-black hover:text-black">
          See More
          <MoveRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 mt-1" />
        </button>
      </div>
    </div>
  );
}

export default ImpressiveCollection;
