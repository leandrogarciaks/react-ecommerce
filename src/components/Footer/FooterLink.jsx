export const FooterLink = ({ textHref, textLabel }) => {
  return (
    <>
      <li className="text-white">
        <a href={textHref}>{textLabel}</a>
      </li>
    </>
  );
};
