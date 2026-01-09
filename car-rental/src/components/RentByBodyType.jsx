import React from 'react'
import brand13 from '../assets/Group 83.svg'
import brand14 from '../assets/Group 85.svg'
import brand15 from '../assets/Group 85.svg'
import brand16 from '../assets/Group 87.svg'
import brand17 from '../assets/Group 89.svg'
import brand18 from '../assets/Group 91.svg'
import brand19 from '../assets/Group 93.svg'
import brand20 from '../assets/Group 94.svg'
import brand21 from '../assets/Group 95.svg'
import brand22 from '../assets/Group 96.svg'
import brand23 from '../assets/Group 97.svg'
import brand24 from '../assets/Group 100.svg'
import {MoveRight} from 'lucide-react'

function RentByBodyType() {
  return (
<div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
     <div className="flex items-center justify-between">
        <h2 className="text-[14px] md:text-3xl font-bold text-black">
          Rent by Body Type
        </h2>
        <button className="flex text-[12px] items-center gap-2 text-black font-semibold hover:text-gray-700 transition">
          View More <MoveRight className="w-5 h-5" />
        </button>
      </div>
    <div>
        <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-6 '>
            <img src={brand13} alt="brand1" className='w-full md:w-[200px] h-[140px] object-contain'/>
            <img src={brand14} alt="brand2" className='w-full md:w-[200px] h-[140px] object-contain'/>
            <img src={brand15} alt="brand3" className='w-full md:w-[200px] h-[140px] object-contain'/>
            <img src={brand16} alt="brand4" className='w-full md:w-[200px] h-[140px] object-contain'/>
            <img src={brand17} alt="brand5" className='w-full md:w-[200px] h-[140px] object-contain'/>
            <img src={brand18} alt="brand6" className='w-full md:w-[200px] h-[140px] object-contain'/>
          
        </div>
         <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6  gap-4 '>
            <img src={brand19} alt="brand1" className=' w-full md:w-[200px] h-[140px] object-contain'/>
            <img src={brand20} alt="brand2" className=' w-full md:w-[200px] h-[140px] object-contain'/>
            <img src={brand21} alt="brand3" className=' w-full md:w-[200px] h-[140px] object-contain'/>
            <img src={brand22} alt="brand4" className='w-full md:w-[200px] h-[140px] object-contain'/>
            <img src={brand23} alt="brand5" className='w-full md:w-[200px] h-[140px] object-contain'/>
            <img src={brand24} alt="brand6" className='w-full md:w-[200px] h-[140px] object-contain'/>
          
        </div>



    </div>
    </div>
  )
}

export default RentByBodyType
