import React from 'react';


function WhyChooseUs() {
  return (
    <div>
          <section className="bg-white text-black py-20 px-6 md:px-22">
        <h2 className="text-3xl font-semibold text-center mb-12">
          Why Choose Us
        </h2>
        <div className="grid md:grid-cols-4 gap-8 text-center">

          {[
           "Luxury Cars",
            "Affordable Rates",
            "24/7 Support",
            "Flexible Plans",
          ].map((feature, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition"
            >
              <h3 className="font-semibold text-lg mb-2">{feature}</h3>
              <p className="text-gray-500">
                We ensure you get the best experience with top-notch service.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default WhyChooseUs
