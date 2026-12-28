import { ShoppingCart } from 'lucide-react';

export const CartWidget = () => {
  return (
    <div className="icon-shopping-cart relative">
      <button type="button" className="relate cursor-pointer" aria-label="Abrir minicart">
        <ShoppingCart size={30} strokeWidth={2} className="item-hover" />

        <span
          className="absolute -top-[5px] -right-[8px] z-10 bg-blue-600 rounded-full text-white w-5 h-5 flex justify-center items-center text-xs"
          aria-label="3 productos en el carrito"
        >
          3
        </span>
      </button>
    </div>
  );
};
