import React from "react";
import { SearchWidget } from "../SearchWidget/SearchWidget";
import { CartWidget } from "../cart/CartWidget";

export const HeaderActions = () => {
  return (
    <>
      <div className="header-actions header-actions order-3 flex items-center gap-5">
        <SearchWidget />
        <CartWidget />
      </div>
    </>
  );
};
