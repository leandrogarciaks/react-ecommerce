import React from 'react';
import { SearchWidget } from '../SearchWidget/SearchWidget';
import { CartWidget } from '../CartWidget/CartWidget';

export const HeaderActions = () => {
  return (
    <>
      <div className="header-actions flex items-center gap-5">
        <SearchWidget />
        <CartWidget />
      </div>
    </>
  );
};
