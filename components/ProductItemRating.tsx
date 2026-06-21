"use client";

import { AiFillStar, AiOutlineStar } from "react-icons/ai";

const ProductItemRating = ({ productRating }: { productRating: number }) => {
  const stars = Array.from({ length: 5 }, (_, i) => i < productRating);

  return (
    <div className="flex">
      {stars.map((filled, index) => (
        <span key={index}>
          {filled ? (
            <AiFillStar className="text-yellow-400 text-xl" />
          ) : (
            <AiOutlineStar className="text-yellow-400 text-xl" />
          )}
        </span>
      ))}
    </div>
  );
};

export default ProductItemRating;
