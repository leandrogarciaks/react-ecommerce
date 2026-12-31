import { X } from "lucide-react";

export const MiniCart = ({ open, close }) => {
  return (
    <>
      <div className="minicart-wrapper">
        <div
          className={`minicart-overlay fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${
            open ? "visible opacity-100" : "invisible opacity-0"
          }`}
          onClick={close}
        ></div>

        <aside
          className={`fixed top-0 right-0 z-50 h-dvh w-full overflow-hidden bg-white p-2.5 shadow-xl transition-transform duration-300 sm:w-96 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="minicart-header flex justify-between">
            <h2>Carrito de compras</h2>
            <button onClick={close} className="item-hover cursor-pointer">
              <X />
            </button>
          </div>

          <div className="minicart-content">{/* CartItem */}</div>

          <div className="minicart-footer">{/* CartSummary */}</div>
        </aside>
      </div>
    </>
  );
};
