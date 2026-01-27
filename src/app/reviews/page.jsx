import React from 'react';
import ReviewsPage from './ReviewsPage';


export const metadata = {
  // title: "Reviews",
  title: {
    absolute:"All Reviews"
  },
  description: "Best Fast Food",
};

const page = () => {
  return (
    <div>
      
      <ReviewsPage></ReviewsPage>

    </div>
  );
};

export default page;