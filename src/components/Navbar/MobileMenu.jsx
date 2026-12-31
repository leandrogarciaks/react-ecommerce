import { Menu, X } from "lucide-react";
import { useState } from "react";

export const MobileMenu = () => {
  const [active, setActive] = useState(false);

  const handleToggleMenu = (status) => {
    setActive(status);
  };

  return (
    <>
      <div className="block lg:hidden">
        <button
          className="cursor-pointer"
          onClick={() => handleToggleMenu(true)}
        >
          <Menu />
        </button>

        <div
          className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${
            active ? "visible opacity-100" : "invisible opacity-0"
          }`}
          onClick={() => handleToggleMenu(false)}
        ></div>

        <aside
          className={`fixed top-0 left-0 z-50 h-screen w-72 bg-white p-6 shadow-xl transition-transform duration-300 ${
            active ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-8 flex justify-end">
            <button
              className="cursor-pointer"
              onClick={() => handleToggleMenu(false)}
            >
              <X />
            </button>
          </div>

          <ul className="flex flex-col items-start font-semibold">
            <li className="item-hover mb-4 w-full border-b border-black/15 pb-4">
              <a href="#">Smartphones</a>
            </li>
            <li className="item-hover mb-4 w-full border-b border-black/15 pb-4">
              <a href="#">Laptops</a>
            </li>
            <li className="item-hover mb-4 w-full border-b border-black/15 pb-4">
              <a href="#">Accesorios</a>
            </li>
            <li className="item-hover mb-4 w-full border-b border-black/15 pb-4">
              <a href="#">Tablet</a>
            </li>
            <li className="navbar-item-sale mb-4 w-full text-center">
              <a href="#">Ofertas</a>
            </li>
          </ul>
        </aside>
      </div>
    </>
  );
};
