import React from 'react'
import banner from '../assets/banner.png'

function Home() {
    return (
        <div className='bg-gray-100 min-h-[300px] mt-3  md:h-96 flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-6 overflow-hidden'>
            <div className='text-center md:text-left max-w-md'>
                <p className='text-sm md:text-base mb-2'>Quick parcel delivery <span className='text-amber-700 font-bold'>,from ₹25</span></p>
                <h1 className='text-xl md:text-3xl font-bold leading-snug'>Chill Up! Summer is coming
                    Extra 40% off now.
                </h1>
                 <div>
                <button className='bg-amber-600 p-4 text-amber-100 font-bold rounded mt-2'>Start Shopping</button>
            </div>
            </div>
           
            <div className='mt-2 md:mt-0'>
                <img src={banner} alt="modal" className='w-48 md:w-72 lg:w-100 object-contain' />
            </div>


        </div>
    )
}

export default Home