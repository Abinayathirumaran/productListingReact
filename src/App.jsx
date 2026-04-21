import React, { useState } from 'react'
import Navbar from './components/Navbar'
import { products } from "./data/product";
import ProductList from './components/ProductList'
import Home from './components/Home';
import Contact from './components/Contact';


function App() {

  const [search, setSearch] = useState("");    //search state
  const [sortOrder, setSortOrder] = useState(""); //sort state
  const [cart, setCart] = useState([]); //cart state


  return (
    <div >
      <Navbar cart={cart} sortOrder={sortOrder} setSortOrder={setSortOrder} />
      <div className='flex justify-center mt-2 px-2 '>
        <div style={{ outline: "none" }} className="w-full max-w-md p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400" >
          <input type="text" placeholder='Search Products ....' value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <Home className=''/>
      <div className='font-semibold text-amber-800 text-center mt-3 text-3xl'>
        <h3>Our Collections</h3>
      </div>
      <div className='p-2 mt-6'>
        <ProductList products={products} search={search} sortOrder={sortOrder} setCart={setCart} cart={cart} />
      </div>
<div>
  <Contact />
</div>

    </div >
  )
}

export default App