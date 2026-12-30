import { PaymentMethods } from "../PaymentMethods/PaymentMethods";
import { SocialMediaLinks } from "../SocialMediaLinks/SocialMediaLinks";

export const FooterCopyright = () => {
  return (
    <>
      <div className="copyright border-border/30 flex items-center justify-between border-t pt-3 pb-5">
        <SocialMediaLinks />
        <PaymentMethods />
        <small className="text-white">Copyright © 2020 Shop Pty. Ltd.</small>
      </div>
    </>
  );
};
