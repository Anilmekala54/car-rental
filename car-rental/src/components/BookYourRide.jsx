import React,{useState,useEffect} from "react";
import book from "../assets/book-your-ride.jpg";
import CarBookingPopup from "./CarBookingPopu";

export default function BookYourRide() {
   const [car, setCar] = useState(null);
    const [showPopup, setShowPopup] = useState(false);
  
    useEffect(() => {
      const currentCar = JSON.parse(localStorage.getItem("selectedCar"));
      if (currentCar) setCar(currentCar);
    }, []);
  
    if (!car) return <p>Please select a car first.</p>;
  return (
    <div className="mb-20 relative">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      <section
        className="relative flex flex-col items-center justify-center text-center mx-auto max-w-6xl w-full rounded-2xl overflow-hidden py-24 md:py-32 px-6"
        style={{
          backgroundImage: `url(${book})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
       
        <div className="absolute inset-0 bg-black/90"></div>

       
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-semibold mb-6 text-white">
            Book Your Ride Today
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Experience luxury, style, and performance — all in one ride. Choose from our premium collection and make every drive unforgettable.
          </p>
          <button onClick={()=>setShowPopup(true)} className="bg-white cursor-pointer text-black px-10 py-3.5 rounded-full font-medium text-lg hover:bg-gray-200 transition-all duration-300 shadow-md">
            Get Started
          </button>
          <CarBookingPopup
        show={showPopup}
        onClose={() => setShowPopup(false)}
        car={car}
      />
        </div>
      </section>
    </div>
  );
}
