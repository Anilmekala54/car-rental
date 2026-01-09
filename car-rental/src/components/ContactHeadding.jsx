import React from "react";

function ContactHeadding() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center my-16 sm:my-20">
      
      {/* Title */}
      <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-4">
        Get In Touch
      </h1>

      {/* Subtitle */}
      <p className="text-gray-700 text-base sm:text-lg md:text-xl font-medium leading-relaxed max-w-3xl mx-auto">
        Have questions? We'd love to hear from you. Send us a message and we’ll
        respond as soon as possible.
      </p>

    </div>
  );
}

export default ContactHeadding;
