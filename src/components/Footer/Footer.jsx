import { Container } from "../Container/Container";
import { Logo } from "../Logo/Logo";
import { FooterCopyright } from "./FooterCopyright";
import { FooterSection } from "./FooterSection";
import { Newsletter } from "./Newsletter";
import "./Footer.css";
import {
  address,
  informationLinks,
  laptopLinks,
  pcDesktopLinks,
  pcPartsLinks,
} from "../../data/footer";

export const Footer = () => {
  return (
    <>
      <footer className="bg-secondary-2">
        <Container>
          <div className="newsletter-content flex flex-col items-stretch justify-between pt-5 lg:flex-row lg:items-center">
            <Logo />
            <Newsletter />
          </div>
          <div className="section-footer-content flex flex-col justify-between pt-12 pb-12 lg:flex-row">
            <FooterSection title={"Información"} links={informationLinks} />
            <FooterSection title={"PC Parts"} links={pcPartsLinks} />
            <FooterSection title={"Desktop PCs"} links={pcDesktopLinks} />
            <FooterSection title={"Laptops"} links={laptopLinks} />
            <FooterSection title={"Address"} links={address} />
          </div>
          <FooterCopyright />
        </Container>
      </footer>
    </>
  );
};
