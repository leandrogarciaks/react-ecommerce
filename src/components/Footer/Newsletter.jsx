import { ButtonPrimary } from "../ui/ButtonPrimary";

export const Newsletter = () => {
  return (
    <>
      <div className="newsletter text-white">
        <h3 className="text-2xl font-semibold">
          Suscríbete a nuestro Newletter
        </h3>
        <p className="text-lg">
          Sé el primero en enterarte de las últimas ofertas.
        </p>
        <form action="" className="flex flex-col gap-5 pt-5 lg:flex-row">
          <label htmlFor="email">
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Ingrese su email"
              className="w-full rounded-sm border px-5 py-2"
            />
          </label>
          <ButtonPrimary textButton={"Suscribase"} />
        </form>
      </div>
    </>
  );
};
