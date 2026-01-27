import React from "react";

export function generateStaticParams() {
  return [{ id: "52898" }, { id: "52955" }, { id: "52926" }];
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const res = await fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`,
  );
  const { details = {} } = await res.json();
  console.log("------------------consloe---------------------", details);

  return {
    title: details.title,
    generator: "Next.js",
    applicationName: "Yanton Khaijan",
    referrer: "origin-when-cross-origin",
    keywords: ["Next.js", "React", "JavaScript"],
    authors: [{ name: "Seb" }, { name: "Josh", url: "https://nextjs.org" }],
    creator: "Jiachi Liu",
    publisher: "Sebastian Markbåge",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}

const getSingleFood = async (id) => {
  const res = await fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`,
  );
  const data = await res.json();
  return data.details;
};

const FoodDetails = async ({ params }) => {
  const { id } = await params;
  // console.log("id ----------------------", id);

  const food = await getSingleFood(id);
  const { title, foodImg, price, category, area, video } = food;
  // console.log(food);
  return (
    <div className="max-w-4xl mx-auto bg-[#0f0f0f] rounded-2xl overflow-hidden border border-white/10 shadow-lg mt-10 flex flex-col md:flex-row gap-6 group">
      {/* Image */}
      <div className="md:w-1/2 relative h-80 overflow-hidden rounded-2xl">
        <img
          src={foodImg}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />

        {/* Category badge */}
        <span className="absolute top-3 left-3 bg-yellow-500 text-black text-xs font-semibold px-3 py-1 rounded-full">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="md:w-1/2 p-6 flex flex-col justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 line-clamp-2">
            {title}
          </h1>
          <p className="text-sm text-white/60 mb-4">{area} Cuisine</p>
          <p className="text-2xl font-bold text-yellow-400 mb-6">৳ {price}</p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-auto">
          <button className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-medium py-3 rounded-xl transition shadow-md">
            Add to Cart
          </button>
          <a
            href={video}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 border border-white/20 hover:border-yellow-500 text-white hover:text-yellow-400 text-center py-3 rounded-xl transition shadow-md"
          >
            Watch Video
          </a>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
