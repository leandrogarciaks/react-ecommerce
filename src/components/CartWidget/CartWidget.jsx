import { ShoppingCart } from "lucide-react";

export const CartWidget = () => {
  return (
    <div className="icon-shopping-cart relative">
      <button
        type="button"
        className="relate cursor-pointer"
        aria-label="Abrir minicart"
      >
        <ShoppingCart size={30} strokeWidth={2} className="item-hover" />

        <span
          className="absolute -top-[5px] -right-[8px] z-10 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs text-white"
          aria-label="3 productos en el carrito"
        >
          3
        </span>
      </button>
    </div>
  );
};
