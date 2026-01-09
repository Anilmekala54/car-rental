import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AboutUsHerosSection from "../components/AboutUsHerosSection";
import OurStory from "../components/OurStory";
import OurVision from "../components/OurVision";
import WhyChooseUs from "../components/WhyChooseUs";
import BookYourRide from "../components/BookYourRide";

function About() {
  return (
    <div>
      <Navbar />

      <AboutUsHerosSection />
      <OurStory />
      <OurVision />
      <WhyChooseUs/>
      <BookYourRide/>
      <div className="bg-[#0f0f0f] text-white mx-0  overflow-hidden  ">
        <Footer />
      </div>
    </div>
  );
}

export default About;
