import { FooterLink } from "./FooterLink";

export const FooterSection = ({ title, links }) => {
  return (
    <>
      <div className="footer-section">
        <h3 className="pb-4 text-white/50">{title}</h3>
        <ul>
          {links.map((link) => (
            <FooterLink
              key={link.label}
              textHref={link.href}
              textLabel={link.label}
            />
          ))}
        </ul>
      </div>
    </>
  );
};
