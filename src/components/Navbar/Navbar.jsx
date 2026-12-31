import { DesktopMenu } from "./DesktopMenu";
import { MobileMenu } from "./MobileMenu";

export const Navbar = () => {
  return (
    <>
      <nav className="order-1 flex-none lg:order-2 lg:flex-1 lg:pl-12">
        <DesktopMenu />
        <MobileMenu />
      </nav>
    </>
  );
};
