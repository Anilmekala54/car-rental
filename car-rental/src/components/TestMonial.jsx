import React from 'react';
import { MoveLeft, MoveRight } from 'lucide-react';
import test1 from '../assets/testimonial.svg';

function TestMonial() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center text-center mt-10 mb-10 gap-4 md:gap-0">
        <h2 className="font-bold text-3xl sm:text-4xl md:text-[40px]">
          What Our Customers Say
        </h2>
        <div className="flex gap-4">
          <div className="border-2 border-[#C0C0C0] bg-[#FFFFFF] w-16 h-16 rounded-4xl flex items-center justify-center">
            <MoveLeft className="w-6 h-6 text-[#C0C0C0]" />
          </div>
          <div className="border-2 border-[#0F0F0F] bg-[#0F0F0F] w-16 h-16 rounded-4xl flex items-center justify-center">
            <MoveRight className="w-6 h-6 text-[#FFFFFF]" />
          </div>
        </div>
      </div>

      {/* Testimonial Text */}
      <div className="mt-10 mb-10">
        <p className="font-medium text-lg sm:text-xl md:text-2xl text-[#0F0F0F] text-center md:text-left">
          “I was really impressed with the level of service I received from this car rental company. The process was smooth and easy, and the car I rented was in excellent condition. The staff was friendly and helpful, and I felt well taken care of throughout my rental period. I would definitely recommend this company to anyone looking for a premium car rental experience.”
        </p>
      </div>

      {/* Customer Info */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
        <div className="w-20 h-20 rounded-full flex-shrink-0">
          <img src={test1} alt="Lokman Hossain" className="w-20 h-20 rounded-full object-cover" />
        </div>
        <div className="text-center sm:text-left">
          <p className="font-bold text-xl sm:text-2xl">Lokman Hossain</p>
          <p className="font-normal text-sm text-[#C0C0C0]">From Texas</p>
        </div>
      </div>
    </div>
  );
}

export default TestMonial;
