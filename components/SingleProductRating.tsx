"use client";

import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { useTranslations } from "next-intl";

const SingleProductRating = ({ rating }: { rating: number }) => {
  const t = useTranslations("products");
  const stars = Array.from({ length: 5 }, (_, i) => i < rating);

  return (
    <div className="flex text-2xl items-center max-[500px]:justify-center">
      {stars.map((filled, index) =>
        filled ? (
          <AiFillStar key={index} className="text-custom-yellow" />
        ) : (
          <AiOutlineStar key={index} className="text-custom-yellow" />
        )
      )}
      <span className="text-xl ml-1 text-gray-500 dark:text-gray-400">
        ({t("reviewsCount", { count: 3 })})
      </span>
    </div>
  );
};

export default SingleProductRating;
