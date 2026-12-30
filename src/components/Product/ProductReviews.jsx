import { Star } from "lucide-react";

export const ProductReviews = ({ countReviews }) => {
  return (
    <>
      <div className="reviews flex">
        <Star fill="var(--color-review-check)" stroke="none" />
        <Star fill="var(--color-review-check)" stroke="none" />
        <Star fill="var(--color-review-check)" stroke="none" />
        <Star fill="var(--color-review-check)" stroke="none" />
        <Star fill="var(--color-review-no-check)" stroke="none" />
        <span className="text-text-gray">Reviews ({countReviews})</span>
      </div>
    </>
  );
};
