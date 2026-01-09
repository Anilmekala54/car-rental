import React from "react";

function AboutUs() {
  return (
    <div className="text-white mt-18">
      {/* HERO SECTION */}
      <div className="relative bg-[url('/src/assets/about1.jpg')] bg-cover bg-center h-[90vh] flex items-center justify-center">
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <section className="relative z-10 text-center px-6">
          <h1 className="text-5xl font-bold mb-4">About Our Car Rental Service</h1>
          <p className="max-w-2xl mx-auto text-gray-200 text-lg leading-relaxed">
            We provide a premium selection of cars with flexible rental plans to
            make your journeys smooth, comfortable, and memorable.
          </p>
        </section>
      </div>

     
     

      
      
    </div>
  );
}

export default AboutUs;
