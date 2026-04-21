import React from 'react'

function ProductCard({ data, setCart, cart }) { //props from productList.jsx

  const handleAddToCart = () => {                 //button add to cart 
    const existingItem = cart.find(item => item.id === data.id);
    if (existingItem) {
      alert("Already added");
    } else {
      setCart([...cart, data]);
    }
  };
  return (

    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition ">
      <img src={data.image} alt=""  className="w-full h-40 object-contain rounded" />
      <h3 className="mt-2 font-semibold">{data.name}</h3>
      <p className="text-gray-600"  >₹{data.price}</p>


      <button
        onClick={handleAddToCart}
         className="bg-amber-600 font-bold text-amber-100 px-3 py-1 mt-2 rounded w-full hover:bg-amber-800 transition cursor-pointer"
      >
        Add to cart
      </button>
    </div>
  )
}

export default ProductCard