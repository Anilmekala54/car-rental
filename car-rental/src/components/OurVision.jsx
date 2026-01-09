import React from 'react'

function OurVision() {
    const vision =
      [
            {
              title: "Our Mission",
              text: "Deliver exceptional car rental experiences with ease and transparency.",
            },
            {
              title: "Our Vision",
              text: "To be the most trusted and preferred car rental brand globally.",
            },
            {
              title: "Our Values",
              text: "Reliability, Integrity, and Customer Satisfaction drive everything we do.",
            },
          ] 
  return (
    <div>
       <section className="py-20 px-6 md:px-22 text-center bg-black text-white">
        <h2 className="text-3xl font-semibold mb-8">Our Mission & Vision</h2>
        <div className="grid md:grid-cols-3 gap-10">
         {vision.map((item, idx) => (
            <div
              key={idx}
              className="p-8 border border-gray-700 rounded-2xl hover:bg-gray-900 transition"
            >
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default OurVision
