import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import { MiniCart } from "./MiniCart";

export const CartWidget = () => {
  const [active, setActive] = useState(false);

  const handleToggleMinicart = (status) => {
    setActive(status);
  };

  return (
    <>
      <div className="icon-shopping-cart relative">
        <button
          type="button"
          className="relative cursor-pointer"
          aria-label="Abrir minicart"
          onClick={() => handleToggleMinicart(true)}
        >
          <ShoppingCart size={30} strokeWidth={2} className="item-hover" />

          <span
            className="absolute -top-1.25 -right-2 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs text-white"
            aria-label="3 productos en el carrito"
          >
            3
          </span>
        </button>
      </div>
      <MiniCart open={active} close={() => handleToggleMinicart(false)} />
    </>
  );
};
