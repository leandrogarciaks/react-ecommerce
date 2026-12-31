import { productData } from "../../data/products";
import { ProductDetail } from "./ProductDetail";

export const ProductCard = () => {
  const handlePurchase = (id) => {
    console.log(`handlePurchase ${id}`);
  };

  return (
    <>
      <div className="product-content flex flex-wrap">
        {productData.map((product) => (
          <ProductDetail
            key={product.id}
            data={product}
            purchase={() => handlePurchase(product.id)}
          />
        ))}
      </div>
    </>
  );
};
