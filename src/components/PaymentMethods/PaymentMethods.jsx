import paypal from "../../assets/icons/payment-methods/paypal.svg";
import visa from "../../assets/icons/payment-methods/visa.svg";
import maestro from "../../assets/icons/payment-methods/maestro.svg";
import discover from "../../assets/icons/payment-methods/discover.svg";
import americanExpress from "../../assets/icons/payment-methods/american-express.svg";

export const PaymentMethods = () => {
  return (
    <>
      <div className="payment-methods flex items-center gap-3.5">
        <img src={paypal} alt="Paypal" />
        <img src={visa} alt="Visa" />
        <img src={maestro} alt="Maestro" />
        <img src={discover} alt="Discover" />
        <img src={americanExpress} alt="american Express" />
      </div>
    </>
  );
};
