export const ButtonPrimary = ({ textButton, onClick }) => {
  return (
    <>
      <button
        type="submit"
        className="bg-primary hover:bg-primary/80 cursor-pointer rounded-4xl px-5 py-2 text-sm text-white transition-all duration-100"
        onClick={onClick}
      >
        {textButton}
      </button>
    </>
  );
};
