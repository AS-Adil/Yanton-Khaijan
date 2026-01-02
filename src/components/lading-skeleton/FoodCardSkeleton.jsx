const FoodCardSkeleton = () => {
  return (
    <div className="bg-neutral-900 rounded-2xl overflow-hidden shadow-md animate-pulse">
      {/* Image Skeleton */}
      <div className="h-48 w-full bg-neutral-800" />

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Title */}
        <div className="h-5 bg-neutral-800 rounded w-3/4" />

        {/* Category */}
        <div className="h-4 bg-neutral-800 rounded w-1/3" />

        {/* Price */}
        <div className="h-6 bg-neutral-800 rounded w-1/4" />

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <div className="h-10 bg-neutral-800 rounded-lg flex-1" />
          <div className="h-10 bg-neutral-800 rounded-lg flex-1" />
        </div>
      </div>
    </div>
  );
};

export default FoodCardSkeleton;
