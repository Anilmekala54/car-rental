import React from 'react'
import brand1 from '../assets/Group 71.svg'
import brand2 from '../assets/Group 72.svg'
import brand3 from '../assets/Group 73.svg'
import brand4 from '../assets/Group 74.svg'
import brand5 from '../assets/Group 75.svg'
import brand6 from '../assets/Group 76.svg'
import brand7 from '../assets/Group 77.svg'
import brand8 from '../assets/Group 78.svg'
import brand9 from '../assets/Group 79.svg'
import brand10 from '../assets/Group 80.svg'
import brand11 from '../assets/Group 81.svg'
import brand12 from '../assets/Group 82.svg'
import {MoveRight} from 'lucide-react'

function RentByBrand() {
  return (
<div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
     <div className="flex items-center justify-between">
        <h2 className="text-[14px] md:text-3xl font-bold text-black">
          Rent by Brands
        </h2>
        <button className="tex-[12px] sm:text-[14px] flex items-center gap-2 text-black font-semibold hover:text-gray-700 transition">
          View More <MoveRight className="w-5 h-5" />
        </button>
      </div>
    <div>
        <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 '>
            <img src={brand1} alt="brand1" className='w-[200px] h-[140px] object-contain'/>
            <img src={brand2} alt="brand2" className='w-[200px] h-[140px] object-contain'/>
            <img src={brand3} alt="brand3" className='w-[200px] h-[140px] object-contain'/>
            <img src={brand4} alt="brand4" className='w-[200px] h-[140px] object-contain'/>
            <img src={brand5} alt="brand5" className='w-[200px] h-[140px] object-contain'/>
            <img src={brand6} alt="brand6" className='w-[200px] h-[140px] object-contain'/>
            <img src={brand7} alt="brand7" className='w-[200px] h-[140px] object-contain'/>
            <img src={brand8} alt="brand8" className='w-[200px] h-[140px] object-contain'/>
            <img src={brand9} alt="brand9" className='w-[200px] h-[140px] object-contain'/>
            <img src={brand10} alt="brand10" className='w-[200px] h-[140px] object-contain'/>
            <img src={brand11} alt="brand11" className='w-[200px] h-[140px] object-contain'/>
            <img src={brand12} alt="brand12" className='w-[200px] h-[140px] object-contain'/>
        </div>
    </div>
    </div>
  )
}

export default RentByBrand