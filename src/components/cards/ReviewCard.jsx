import Image from "next/image";

const ReviewCard = ({ review }) => {
  const { user, photo, rating, review: comment, date } = review;

  return (
    <div className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-5 shadow-lg hover:border-yellow-500/40 transition">
      
      {/* Header */}
      <div className="flex items-center gap-4 mb-3">
        {/* <img
          src={photo}
          alt={user}
          className="w-12 h-12 rounded-full object-cover border border-white/20"
        /> */}
        <Image
        width={56}
        height={56}
          src={photo}
          alt={user}
          className="w-12 h-12 rounded-full object-cover border border-white/20"
        />

        <div className="flex-1">
          <h4 className="text-white font-semibold">{user}</h4>
          <p className="text-xs text-white/50">
            {new Date(date).toLocaleDateString()}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 text-yellow-400">
          {Array.from({ length: rating }).map((_, i) => (
            <span key={i}>★</span>
          ))}
        </div>
      </div>

      {/* Review Text */}
      <p className="text-white/80 text-sm leading-relaxed line-clamp-4">
        {comment}
      </p>
    </div>
  );
};

export default ReviewCard;
