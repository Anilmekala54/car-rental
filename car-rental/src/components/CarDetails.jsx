import React, { useEffect, useState } from "react";
import { Gauge } from "lucide-react";

function CarDetails() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const storedCar = JSON.parse(localStorage.getItem("selectedCar"));
    if (storedCar) {
      setData(storedCar);
    }
  }, []);

 
  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        <p>No car details found. Please select a car first.</p>
      </div>
    );
  }

  
  return (
    <div className="pt-16 pb-4 px-6 md:px-20  mt-10">
      <div className="flex flex-col md:flex-row gap-12  mb-20">
        <div
  className="flex-shrink-0 w-full sm:w-[400px] md:w-[450px] lg:w-[500px] aspect-square 
             rounded-xl overflow-hidden shadow-lg mx-auto"
>
          <img
            src={data.image}
            alt={data.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 space-y-4">
          <h2 className="text-4xl font-bold">{data.title}</h2>
          <p>{data.description1}</p>

          <div className="space-y-2 mt-4 text-black-200">
            <p className="font-semibold">Slug: {data.title}</p>
            <p className="font-semibold">Price: ₹{data.price}</p>

            <p className="flex items-center font-semibold">
              <Gauge className="mr-2" size={18} /> Transmission:{" "}
              {data.Transmission}
            </p>

            {data.kilometors && (
              <p className="font-semibold">Mileage: {data.kilometors} km/l</p>
            )}

            <p className="font-semibold">Rating: ⭐ 4.5</p>
            <p className="font-semibold">Available: ✅ Yes</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarDetails;
