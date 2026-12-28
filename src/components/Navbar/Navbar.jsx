export const Navbar = () => {
  return (
    <>
      <nav className="flex-1 pl-12">
        <ul className="font-semibold flex items-center gap-8">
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
      </nav>
    </>
  );
};
