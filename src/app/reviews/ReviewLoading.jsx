import ReviewSkeleton from '@/components/lading-skeleton/ReviewSkeleton';
import React from 'react';

const ReviewLoading = () => {
    return (
        <div className='my-5 grid grid-cols-3 gap-5'>
            {
                [...Array(12)].map((_,index)=><ReviewSkeleton key={index}></ReviewSkeleton>)
            }
            Review loading
        </div>
    );
};

export default ReviewLoading;