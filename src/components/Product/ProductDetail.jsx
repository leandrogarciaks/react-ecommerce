import { CircleCheck, CircleX } from "lucide-react";
import { ProductReviews } from "./ProductReviews";
import { ProductPrice } from "./ProductPrice";
import { ButtonPrimary } from "../ui/ButtonPrimary";

export const ProductDetail = ({ data, purchase }) => {
  const { id, image, stock, reviews, title, price } = data;

  return (
    <>
      <div className="product-detail w-70" id={id}>
        {stock > 0 ? (
          <span className="text-check flex items-center gap-1 text-sm">
            <CircleCheck fill="var(--color-check)" color="#ffffff" />
            In stock
          </span>
        ) : (
          <span className="text-cross flex items-center gap-1 text-sm">
            <CircleX fill="var(--color-cross)" color="#ffffff" />
            Out of Stock
          </span>
        )}
        <img src={image} alt={title} />
        <ProductReviews countReviews={reviews.length} />
        <div className="product-name">
          <p className="line-clamp-2">{title}</p>
        </div>
        <ProductPrice priceNew={price} priceOld={price} />

        {stock > 0 ? (
          <ButtonPrimary textButton={"Comprar"} onClick={purchase} />
        ) : (
          <p className="bg-text-gray flex w-full items-center justify-center py-2 text-white">
            Out of Stock
          </p>
        )}
      </div>
    </>
  );
};
