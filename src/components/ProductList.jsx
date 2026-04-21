import React from 'react'
import ProductCard from './ProductCard';

function ProductList({ products, search, sortOrder, cart, setCart }) {      //props

    const filterProducts = [...products].filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) //filter function
    );

    //sort function
    if (sortOrder === "low") {
        filterProducts.sort((a, b) => a.price - b.price);
    }
    if (sortOrder === "high") {
        filterProducts.sort((a, b) => b.price - a.price);
    }

    return (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {
                filterProducts.map(data => (
                    // <div key={data.id} className="border border-gray-400 m-2.5 p-2.5">
                    //     <img src={data.image} alt="" width="150" />
                    //     <h3>{data.name}</h3>
                    //     <p>₹{data.price}</p>
                    // </div>  instead of this
                      
                    <ProductCard key={data.id} data={data} cart={cart} setCart={setCart} />
                ))
            }
        </div>
    )
}

export default ProductList