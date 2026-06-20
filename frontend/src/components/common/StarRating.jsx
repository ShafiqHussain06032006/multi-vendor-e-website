import { AiOutlineStar, AiFillStar } from 'react-icons/ai';

/**
 * Star rating display component (read-only)
 * @param {number} rating - 0 to 5
 * @param {number} count - number of reviews
 * @param {string} size - 'sm' | 'md' | 'lg'
 */
const StarRating = ({ rating = 0, count, size = 'md' }) => {
  const starSize = { sm: 14, md: 18, lg: 22 }[size];
  const rounded = Math.round(rating * 2) / 2; // Round to nearest 0.5

  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star}>
            {star <= rounded ? (
              <AiFillStar size={starSize} className="star-filled" />
            ) : (
              <AiOutlineStar size={starSize} className="star-empty" />
            )}
          </span>
        ))}
      </div>
      {count !== undefined && (
        <span className="text-textSecondary text-sm ml-1">({count})</span>
      )}
    </div>
  );
};

export default StarRating;
