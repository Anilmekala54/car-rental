import React from 'react'
import ContactHeadding from '../components/ContactHeadding'
import Navbar from '../components/Navbar';
import CantactForms from '../components/CantactForms';
import Footer from '../components/Footer';

function Contact() {
  return (
    <div>
    <Navbar/>
   <ContactHeadding/>
   <CantactForms/>
  <div className="bg-[#0f0f0f] text-white mx-0  overflow-hidden  ">
        <Footer />
      </div>
    </div>
  )
}

export default Contact
