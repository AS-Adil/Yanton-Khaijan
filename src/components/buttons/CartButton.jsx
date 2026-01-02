"use client"
import { CartContext } from "@/context/CartProvider";
import React, { useContext, useState } from "react";
const CartButton = ({food}) => {
  const [inCart, setInCart] = useState(false);
  const {addToCart, } =useContext(CartContext)
  const handleAdd2Cart = () => {
    addToCart(food)
    setInCart(true);
  };

  return (
    <button
      onClick={() => handleAdd2Cart()}
      disabled={inCart}
      className={`flex-1 ${inCart ? "bg-yellow-600" :"bg-yellow-500 hover:bg-yellow-600"} text-black font-medium py-2 rounded-xl transition  `}
    >
      { inCart ? "Added" : "Add to Cart"}
    </button>
  );
};

export default CartButton;
