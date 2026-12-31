import { ProductCard } from "../Product/ProductCard";

export const ItemListContainer = ({ greeting }) => {
  return (
    <>
      <h1 className="p-7 text-center text-2xl font-bold">{greeting}</h1>
    
      <ProductCard />
    </>
  );
};
