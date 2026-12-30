import { Container } from "../Container/Container";
import { Logo } from "../Logo/Logo";
import { FooterCopyright } from "./FooterCopyright";
import { FooterSection } from "./FooterSection";
import { Newsletter } from "./Newsletter";

const informationLinks = [
  { label: "Sobre nosotros", href: "#" },
  { label: "Política de privacidad", href: "#" },
  { label: "Términos y condiciones", href: "#" },
  { label: "Contacto", href: "#" },
];

const pcPartsLinks = [
  { label: "Procesadores", href: "#" },
  { label: "Discos duros", href: "#" },
  { label: "Tarjetas gráficas", href: "#" },
  { label: "Teclados / Ratones", href: "#" },
];

const pcDesktopLinks = [
  { label: "Custom PCs", href: "#" },
  { label: "Servers", href: "#" },
  { label: "MSI All-In-One PCs", href: "#" },
  { label: "HP/Compaq PCs", href: "#" },
  { label: "ASUS PCs", href: "#" },
  { label: "Tecs PCs", href: "#" },
];

const laptopLinks = [
  { label: "Evryday Use Notebooks", href: "#" },
  { label: "MSI Workstation Series", href: "#" },
  { label: "MSI Prestige Series", href: "#" },
  { label: "Tablets and Pads", href: "#" },
  { label: "Netbooks", href: "#" },
  { label: "Infinity Gaming Notebooks", href: "#" },
];

const address = [
  { label: "Address: 1234 Street Adress City Address, 1234" },
  { label: "Phones: (00) 1234 5678" },
  { label: "We are open: Monday-Thursday: 9:00 AM - 5:30 PM" },
  { label: "Friday: 9:00 AM - 6:00 PM" },
  { label: "Saturday: 11:00 AM - 5:00 PM" },
  { label: "E-mail: shop@email.com" },
];

export const Footer = () => {
  return (
    <>
      <footer className="bg-secondary-2">
        <Container>
          <div className="flex items-center justify-between pt-5">
            <Logo />
            <Newsletter />
          </div>
          <div className="section-footer-content flex justify-between pt-12 pb-12">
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
