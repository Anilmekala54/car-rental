import React from 'react';
import { Sparkles, HandCoins, BadgeCheck } from 'lucide-react';

function OurServices() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
      {/* Heading */}
      <h2 className="text-3xl font-bold text-center mb-4">Our Services & Benefits</h2>
      <p className="font-medium text-center mb-12">
        To make renting easy and hassle-free, we provide a variety of services and advantages.<br />
        We have you covered with a variety of vehicles and flexible rental terms.
      </p>

      {/* Services Grid */}
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        {/* Service 1 */}
        <div className="flex flex-col items-center p-6 rounded-lg">
          <div className="flex items-center justify-center bg-white p-4 rounded-4xl mb-4 border-2 border-[#E7E7E7]">
            <Sparkles className="w-[24px] h-[24px] text-black" />
          </div>
          <p className="font-semibold text-xl mb-2 text-center">Quality Choice</p>
          <p className="font-normal text-center text-[#D6D6D6] text-[16px]">
            We offer a wide range of high-quality vehicles to choose from, including luxury cars, SUVs, vans, and more.
          </p>
        </div>

        {/* Service 2 */}
        <div className="flex flex-col items-center p-6 rounded-lg">
          <div className="flex items-center justify-center bg-white p-4 rounded-4xl mb-4 border-2 border-[#E7E7E7]">
            <HandCoins className="w-[24px] h-[24px] text-black" />
          </div>
          <p className="font-semibold text-xl mb-2 text-center">Affordable Prices</p>
          <p className="font-normal text-center text-[#D6D6D6] text-[16px]">
            Our rental rates are highly competitive and affordable, allowing our customers to enjoy their trips without breaking the bank.
          </p>
        </div>

        {/* Service 3 */}
        <div className="flex flex-col items-center p-6 rounded-lg">
          <div className="flex items-center justify-center bg-white p-4 rounded-4xl mb-4 border-2 border-[#E7E7E7]">
            <BadgeCheck className="w-[24px] h-[24px] text-black" />
          </div>
          <p className="font-semibold text-xl mb-2 text-center">Convenient Online Booking</p>
          <p className="font-normal text-center text-[#D6D6D6] text-[16px]">
            With our easy-to-use online booking system, customers can quickly and conveniently reserve their rental car from anywhere, anytime.
          </p>
        </div>
      </div>
    </div>
  );
}

export default OurServices;
