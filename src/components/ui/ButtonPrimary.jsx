export const ButtonPrimary = ({ textButton }) => {
  return (
    <>
      <button
        type="submit"
        className="bg-primary rounded-4xl py-2 px-5 text-sm hover:bg-primary/80 transition-all duration-100"
      >
        {textButton}
      </button>
    </>
  );
};
