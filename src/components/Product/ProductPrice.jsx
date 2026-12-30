export const ProductPrice = ({ priceOld, priceNew }) => {
  return (
    <>
      <div className="price-wrapper">
        <div className="price-old text-">
          <p className="text-text-gray-2 line-through">${priceOld}</p>
        </div>
        <div className="price-new">
          <p>${priceNew}</p>
        </div>
      </div>
    </>
  );
};
