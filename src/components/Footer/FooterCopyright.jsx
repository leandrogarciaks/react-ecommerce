import { PaymentMethods } from "../PaymentMethods/PaymentMethods";
import { SocialMediaLinks } from "../SocialMediaLinks/SocialMediaLinks";

export const FooterCopyright = () => {
  return (
    <>
      <div className="copyright border-border/30 flex flex-col items-center justify-between gap-5 border-t pt-2.5 pb-5 lg:flex-row">
        <SocialMediaLinks />
        <PaymentMethods />
        <small className="text-white">Copyright © 2020 Shop Pty. Ltd.</small>
      </div>
    </>
  );
};
