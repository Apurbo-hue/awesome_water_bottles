import React, { use, useState } from 'react';
import Bottle from '../bottle/bottle';

const Bottles = ({bottlesPromise}) => {

    const [cart,setCart]=useState([])

    const addToCart = (bottle) =>{
        console.log('added to cart',bottle)
        const newCart = [...cart,bottle]
        setCart(newCart)
    }


    const bottles = use(bottlesPromise)


    console.log(bottles)
    return (
        <div>
           <h1 className='text-center'>Total bottles categories: {bottles.length}</h1>
           <h4 className='text-center text-red-500'>Added to cart: {cart.length}</h4>
           <div className='grid grid-cols-3'>
            {bottles.map((bottle)=><Bottle key={bottle.id} addToCart={addToCart} bottle={bottle}></Bottle>)}
           </div>
        </div>
    );
};

export default Bottles;