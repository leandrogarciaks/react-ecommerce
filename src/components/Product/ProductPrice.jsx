export const ProductPrice = ({ priceOld, priceNew }) => {
  return (
    <>
      <div className="price-wrapper flex gap-2.5">
        <div className="price-old text-">
          <p className="text-cross line-through">${priceOld}</p>
        </div>
        <div className="price-new">
          <p>${priceNew}</p>
        </div>
      </div>
    </>
  );
};
