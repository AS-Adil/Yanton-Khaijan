"use client"
import { CartContext } from '@/context/CartProvider';
import React, { useContext } from 'react';

const CartItems = () => {
    const {cart} =useContext(CartContext)
    return (
        <div>
            <h1 className='text-3xl font-semibold text-center'><span className='text-yellow-500'>{cart.length} </span>Cart found</h1>
        </div>
    );
};

export default CartItems;