import React from 'react';

interface StarRatingProps {
  rating: number;
  onChange: (value: number) => void;
}

/**
 * A simple 5-star rating component. Users can click a star to select a rating.
 */
const StarRating: React.FC<StarRatingProps> = ({ rating, onChange }) => {
  // Render an array of five stars and color them based on the current rating.
  return (
    <div style={{ display: 'flex', gap: '4px' }}>
      {Array.from({ length: 5 }, (_, idx) => {
        const starIndex = idx + 1;
        return (
          <span
            key={starIndex}
            onClick={() => onChange(starIndex)}
            style={{
              cursor: 'pointer',
              fontSize: '1.5rem',
              color: starIndex <= rating ? '#ffbf00' : '#ccc',
            }}
          >
            ★
          </span>
        );
      })}
    </div>
  );
};

export default StarRating;