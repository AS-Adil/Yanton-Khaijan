"use client";
import ReviewCard from "@/components/cards/ReviewCard";
import React, { useEffect, useState } from "react";
import ReviewLoading from "./ReviewLoading";
import { Anek_Bangla } from "next/font/google";

const anek = Anek_Bangla({
    weight:["400"]
})

const ReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://taxi-kitchen-api.vercel.app/api/v1/reviews")
      .then((res) => res.json())
      .then((data) => {
        setReviews(data.reviews);
        setLoading(false)
      });
  }, []);

  if(loading) return <ReviewLoading></ReviewLoading>

  return (
    <div className={anek.className}>
      <h1 className="text-4xl font-bold">
        Total <span className="text-yellow-500">{reviews.length}</span> Found
      </h1>

      <div className="my-5 grid grid-cols-3 gap-5">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review}></ReviewCard>
        ))}
      </div>
    </div>
  );
};

export default ReviewsPage;
