import { Search } from 'lucide-react';
import React from 'react';

export const SearchWidget = () => {
  return (
    <>
      <div className="icon-search relative">
        <button type="button" className="relative cursor-pointer" aria-label="Abrir Buscador">
          <Search size={30} strokeWidth={2} className="item-hover" />
        </button>
      </div>
    </>
  );
};
