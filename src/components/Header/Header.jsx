import { Container } from "../Container/Container";
import { HeaderActions } from "../HeaderActions/HeaderActions";
import { Logo } from "../Logo/Logo";
import { Navbar } from "../Navbar/Navbar";

export const Header = () => {
  return (
    <>
      <header>
        <Container>
          <div className="header-content flex items-center justify-between pt-6 pb-6">
            <Logo />
            <Navbar />
            <HeaderActions />
          </div>
        </Container>
      </header>
    </>
  );
};
