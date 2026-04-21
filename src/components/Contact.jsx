import React from 'react'
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

function Contact() {
    return (

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 bg-amber-50 p-5">
            <div className="flex flex-col gap-1">
                <h4 className='text-amber-900 font-bold'>Quick Links</h4>
                <p>Home</p>
                <p>About us</p>
                <p>Collections</p>
                <p>Contact</p>
            </div>

            <div className="flex flex-col  gap-1">
                <h4 className='text-amber-900 font-bold'>RUBIX</h4>
                <p className>T-Nagar,Chennai</p>
                <p>rubix@gmail.com</p>
                <p>+91 9876543210</p>
            </div >

            <div >
                <h4 className='text-amber-900 font-bold'>Social media</h4>
                <div className="flex gap-4 text-xl mt-2">
                    <FaInstagram className="cursor-pointer text-pink-500 text-2xl" />
                <FaFacebookF className="cursor-pointer text-blue-600 text-2xl"  />
                <FaWhatsapp className="cursor-pointer text-green-500 text-2xl" />
                </div>
                
            </div>
        </div>

    )
}

export default Contact
