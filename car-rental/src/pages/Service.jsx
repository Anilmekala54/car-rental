import React from 'react'
import Navbar from '../components/Navbar'
import CarDetails from '../components/CarDetails'
import WhyYouShouldHire from '../components/WhyYouShouldHire'
import Footer from '../components/Footer'

function Service() {
  return (
    <div>
     <Navbar/>
     <CarDetails/>
     <WhyYouShouldHire/>
      <div className="bg-[#0f0f0f] text-white mx-0  overflow-hidden  ">
        <Footer />
      </div>
    </div>
  )
}

export default Service
