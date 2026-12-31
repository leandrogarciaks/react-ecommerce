import { ChevronDown } from "lucide-react";
import { FooterLink } from "./FooterLink";
import { useState } from "react";

export const FooterSection = ({ title, links }) => {
  const [active, setActive] = useState(false);

  return (
    <>
      <div className="footer-section">
        <div
          className="flex justify-between"
          onClick={() => setActive(!active)}
        >
          <h3 className="pb-4 text-white/50">{title}</h3>
          <ChevronDown className="block text-white/50 lg:hidden" />
        </div>

        <ul
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            active
              ? "max-h-96 pb-8 opacity-100"
              : "max-h-0 opacity-0 lg:max-h-max lg:opacity-100"
          }`}
        >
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
