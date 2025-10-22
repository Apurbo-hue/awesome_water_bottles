import React from 'react';

const Bottle = ({ bottle , addToCart }) => {
    // console.log(bottle.image)
    return (
        <div className='border m-10 p-6 rounded-xl bg-cyan-800 shadow-2xl'>
            <img className='rounded-xl' src={bottle.img} alt="" />
            <h2>Name: {bottle.name}</h2>
            <h2>Seller: {bottle.seller}</h2>
            <h2>Price: ${bottle.price}</h2>
            <h2>Stock: {bottle.stock}</h2>
            <button onClick={()=>{addToCart(bottle)}}>Buy Now</button>
        </div>
    );
};

export default Bottle;