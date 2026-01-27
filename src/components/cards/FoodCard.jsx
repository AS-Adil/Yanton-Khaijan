import Link from "next/link";
import CartButton from "../buttons/CartButton";
import style from"@/app/foods/foods.module.css"
import Image from "next/image";

const FoodCard = ({ food }) => {
  const { title, foodImg, price, category } = food;

  return (
    // <div className={`bg-[#0f0f0f] rounded-2xl overflow-hidden border border-white/10 hover:border-yellow-500/40 transition shadow-lg group ${style.bgred}`}>

     <div className="bg-[#0f0f0f] rounded-2xl overflow-hidden border border-white/10 hover:border-yellow-500/40 transition shadow-lg group"> 

      {/* Image */}
      <div className="relative h-52 w-full overflow-hidden">
        {/* <img
          src={foodImg}
          alt={title}
          className="object-cover group-hover:scale-105 transition duration-300"
        /> */}
        <Image
        width={300}
        height={150}
          src={foodImg}
          alt={title}
          className="object-cover group-hover:scale-105 transition duration-300"
        />

        {/* Category badge */}
        <span className="absolute top-3 left-3 bg-yellow-500 text-black text-xs font-semibold px-3 py-1 rounded-full">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <h3 className="text-lg font-semibold text-white line-clamp-1">
          {title}
        </h3>

        <div className="flex items-center justify-between">
          <p className="text-yellow-400 font-bold text-lg">৳ {price}</p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <CartButton food={food}></CartButton>

          <Link
            href={`foods/${food.id}`}
            className="flex-1 border text-center border-white/20 hover:border-yellow-500 text-white hover:text-yellow-400 py-2 rounded-xl transition"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
