import facebook from "../../assets/icons/social-media/facebook-syntex.svg";
import instagram from "../../assets/icons/social-media/instagram-syntex.svg";

export const SocialMediaLinks = () => {
  return (
    <>
      <div className="social-media flex items-center gap-4">
        <img src={facebook} alt="Facebook Syntex" />
        <img src={instagram} alt="Instagram Syntex" />
      </div>
    </>
  );
};
