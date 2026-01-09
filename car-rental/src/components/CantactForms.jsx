import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

function ContactForms() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 mb-20 flex flex-col lg:flex-row gap-12 lg:gap-16 items-start bg-white">
      
      {/* LEFT SECTION – Contact Info */}
      <div className="flex flex-col gap-6 w-full lg:w-[40%]">
        {[
          {
            icon: <Phone className="text-white w-6 h-6" />,
            title: "Phone",
            subtitle: "Online Support",
            detail: "+91 9010637083",
          },
          {
            icon: <Mail className="text-white w-6 h-6" />,
            title: "Email",
            subtitle: "Mon - Fri, 9am - 6pm",
            detail: "info@luxedrive.com",
          },
          {
            icon: <MapPin className="text-white w-6 h-6" />,
            title: "Location",
            subtitle: "Visit our showroom",
            detail: "123 Luxury Avenue, NYC 10001",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-[#fafafa] p-6 sm:p-8 rounded-2xl border border-gray-200 w-full hover:shadow-md transition"
          >
            <div className="bg-gray-600 rounded-full w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center mb-4 sm:mb-6">
              {item.icon}
            </div>

            <div className="flex flex-col gap-1 sm:gap-2">
              <p className="text-gray-900 text-xl sm:text-2xl font-semibold">
                {item.title}
              </p>
              <p className="text-gray-500 text-base sm:text-lg">
                {item.subtitle}
              </p>
              <p className="text-gray-900 font-medium text-base sm:text-lg">
                {item.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT SECTION – Form */}
      <div className="w-full lg:w-[60%] bg-[#fafafa] p-6 sm:p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          Send us a message
        </h2>

        <form className="space-y-5">
          {/* Name + Email */}
          <div className="flex flex-col md:flex-row gap-5">
            <div className="w-full">
              <label className="text-gray-700 font-medium">
                Your Name
              </label>
              <input
                type="text"
                className="h-12 mt-2 w-full border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-indigo-400 transition"
                required
              />
            </div>

            <div className="w-full">
              <label className="text-gray-700 font-medium">
                Your Email
              </label>
              <input
                type="email"
                className="h-12 mt-2 w-full border border-gray-300 rounded-lg px-3 outline-none focus:ring-2 focus:ring-indigo-400 transition"
                required
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="text-gray-700 font-medium">
              Message
            </label>
            <textarea
              className="w-full mt-2 p-3 h-32 sm:h-40 border border-gray-300 rounded-lg resize-none outline-none focus:ring-2 focus:ring-indigo-400 transition"
              required
            ></textarea>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full sm:w-auto bg-gray-600 hover:bg-gray-700 text-white font-medium h-12 px-10 rounded-lg shadow-md transition active:scale-95"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactForms;
