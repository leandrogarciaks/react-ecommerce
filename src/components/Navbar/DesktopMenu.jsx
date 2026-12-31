export const DesktopMenu = () => {
  return (
    <>
      <div className="hidden lg:block">
        <ul className="flex items-center gap-8 font-semibold">
          <li className="item-hover">
            <a href="#">Smartphones</a>
          </li>
          <li className="item-hover">
            <a href="#">Laptops</a>
          </li>
          <li className="item-hover">
            <a href="#">Accesorios</a>
          </li>
          <li className="item-hover">
            <a href="#">Tablet</a>
          </li>
          <li className="navbar-item-sale">
            <a href="#">Ofertas</a>
          </li>
        </ul>
      </div>
    </>
  );
};
