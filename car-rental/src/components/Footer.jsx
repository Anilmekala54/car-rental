import React from 'react';
import btn1 from '../assets/btn1.svg';
import btn2 from '../assets/btn2.svg';
import logo from '../assets/Heading.svg';
import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16  ">
    
      <div className="bg-[#0F0F0F] rounded-[10px] p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-4 text-center md:text-start">
          <h3 className="font-bold text-3xl sm:text-[20px] md:text-[32px] ">
            Download our mobile app ⚡️
          </h3>
          <p className="font-normal text-base sm:text-[16px] text-white/80">
            Get exclusive access to car rentals with our mobile app. Download <br className="hidden md:block" />
            now and experience convenience on the go.
          </p>
        </div>
        <div className="flex gap-4 md:gap-6 mt-4 md:mt-0 flex-wrap justify-center">
          <img src={btn1} alt="App Store" className="h-[60px] cursor-pointer" />
          <img src={btn2} alt="Play Store" className="h-[60px] cursor-pointer" />
        </div>
      </div>

      {/* Footer Links and Socials */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-16 gap-6 md:gap-0 text-white/80">
        {/* Logo */}
        <img src={logo} alt="Logo" className="mb-4 md:mb-0" />

        {/* Navigation Links */}
       <div className="hidden md:flex items-center gap-8 text-white font-medium">
          <Link to='/' className="hover:text-cyan-300 cursor-pointer transition-colors duration-300">
            Home
          </Link>
          <Link to='/about' className="hover:text-cyan-300 cursor-pointer transition-colors duration-300">
            About
          </Link>
          <Link to='/service' className="hover:text-cyan-300 cursor-pointer transition-colors duration-300">
            Services
          </Link>
          <Link to='/contact' className="hover:text-cyan-300 cursor-pointer transition-colors duration-300">
            Contact
          </Link>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 md:gap-6">
          {[Instagram, Facebook, Twitter, Youtube].map((Icon, idx) => (
            <div
              key={idx}
              className="p-3 bg-[#272727] rounded-full hover:bg-[#3b3b3b] transition-transform duration-300 ease-in-out cursor-pointer flex items-center justify-center"
            >
              <Icon className="w-5 h-5 text-white" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Footer;
