import FoodCard from "@/components/cards/FoodCard";
import React from "react";
import CartItems from "./CartItems";
import InputSearch from "@/components/InputSearch";

const getFoods = async (search) => {
  const res = await fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/random?search=${search}`
  );
  const data = await res.json();
  await new Promise((resolve) => setTimeout(resolve, 1000)); // A Promise represents something that will finish later and resolve means “I’m done”
  return data.foods || [];
};

const FoodsPage = async ({searchParams}) => {
  const {search =""} =await searchParams
  const foods = await getFoods(search);

  return (
    <div>
      <h1 className="text-4xl font-bold">
        Total <span className="text-yellow-500">{foods.length}</span> Found
      </h1>
      <div >
        <InputSearch></InputSearch>
      </div>

      <div className="flex gap-1.5  justify-center">
        <div className="flex-1 my-5 grid grid-cols-3 gap-5">
          {foods.map((food) => (
            <FoodCard key={food.id} food={food}></FoodCard>
          ))}
        </div>

        <div className="w-[300px] border-2 border-r-gray-200">
          <CartItems></CartItems>
        </div>
      </div>
    </div>
  );
};

export default FoodsPage;
