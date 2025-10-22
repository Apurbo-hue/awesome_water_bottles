import React, { use, useState } from 'react';
import Bottle from '../bottle/bottle';

const Bottles = ({bottlesPromise}) => {

    const [cart,setCart]=useState([])

    const addToCart = () =>{
        console.log('added to cart')
    }


    const bottles = use(bottlesPromise)


    console.log(bottles)
    return (
        <div>
           <h1 className='text-center text-black'>Total bottles: {bottles.length}</h1>
           <div className='grid grid-cols-3'>
            {bottles.map((bottle)=><Bottle key={bottle.id} addToCart={addToCart} bottle={bottle}></Bottle>)}
           </div>
        </div>
    );
};

export default Bottles;