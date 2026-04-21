import React, { useState } from 'react'
import { navLinks } from '../data/navbar'
import Button from './Button';
import { FaShoppingCart } from "react-icons/fa";
import { FaBars } from "react-icons/fa";


function Navbar({ sortOrder, setSortOrder, cart }) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <nav className='bg-amber-50 font-semibold p-4'>
            <div className='max-w-6xl mx-auto flex justify-between items-center'>
                {/* logo */}
                <div className='w-1/3'>
                    <h1 className='text-xl font-bold tracking-widest uppercase text-amber-900'>RUBIX</h1>
                </div>

                {/* nav-links */}
                <ul className='hidden md:flex w-1/3 justify-center gap-6'>
                    {
                        navLinks.map(data => (
                            <li key={data.id} className='cursor-pointer hover:text-amber-600 transition'>
                                {data.name}
                            </li>
                        ))
                    }
                </ul>

                {/* sort and cart icons */}
                <div className='flex items-center gap-8'>
                    <div className='border p-1 rounded shadow'>
                        <select onChange={(e) => setSortOrder(e.target.value)} value={sortOrder}>
                            <option value="">Sort By</option>
                            <option value="low">Low to Hight</option>
                            <option value="high">High to Low</option>
                        </select>
                    </div>
                    <div className='relative bg-amber-200 rounded-full px-1'>
                        <FaShoppingCart className="text-xl text-amber-900" />
                        <span className='absolute bg-red-500 bottom-4 left-2 text-white text-xs px-1 rounded-full'> {cart.length}</span>

                    </div>
                </div>
                <Button label="☰" className='md:hidden text-2xl text-bold' onClick={() => setIsOpen(!isOpen)} />

            </div>
            {/* mobile view */}

            {isOpen && (
                <ul className='md:hidden flex flex-col gap-4 mt-4 '>
                    {
                        navLinks.map(data => (
                            <li key={data.id}>
                                {data.name}
                            </li>
                        )

                        )
                    }
                </ul>
            )

            }
        </nav>
    );
}

export default Navbar