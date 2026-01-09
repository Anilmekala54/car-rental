import React from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import SearchBar from "../components/SearchBar";
import RentByBrand from "../components/RentByBrand";
import RentByBrandtype from "../components/RentByBodyType";
import ImpresssiveCollection from "../components/ImpresssiveCollection";
import HowItWorks from "../components/HowItWorks";
import OurSevices from "../components/OurSevices";
import TestMonial from "../components/TestMonial";
import Footer from "../components/Footer";

function LandingPage() {
  return (
    <>
      {/* Main Hero Section */}
      <div className="relative bg-[#0F0F0F] text-white   overflow-hidden">
        <Navbar />
        <HeroSection />
      </div>

      {/* Search Bar Section */}
      <div className=" bg-white z-20 flex justify-center py-10">
        <SearchBar />
      </div>
      <div className="bg-white text-black mx-0  overflow-hidden  ">
        <RentByBrand />
        <RentByBrandtype />
      </div>
      <div className="bg-[#F5F5F5] text-black mx-0  overflow-hidden  ">
        <ImpresssiveCollection />
      </div>
      <div className="bg-white text-black mx-0  overflow-hidden  ">
        <HowItWorks />
      </div>
      <div className="bg-[#0f0f0f] text-white mx-0  overflow-hidden  ">
        <OurSevices />
      </div>
      <div className="bg-white text-black mx-0  overflow-hidden  ">
        <TestMonial />
      </div>
      <div className="bg-[#0f0f0f] text-white mx-0  overflow-hidden  ">
        <Footer />
      </div>
    </>
  );
}

export default LandingPage;
