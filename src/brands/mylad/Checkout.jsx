// The joke checkout: Redirect, then Purchase, Confirm and Thanks.
// Nothing is sold, and nothing typed here is saved or sent anywhere
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { checkout } from "./text";

const Checkout = ({ children }) => (
  <>
    <h1>{checkout.title}</h1>
    <p>--------------------------------</p>
    {children}
    <p style={{ fontSize: 32 }}>👍</p>
    <p>{checkout.copyright}</p>
    <p>{checkout.copyrightChinese}</p>
  </>
);

export function Redirect() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate("/mylad/purchase", { replace: true }), 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <>
      <h2>
        <i>{checkout.redirect}</i>
      </h2>
      <p>⏳ Loading...</p>
    </>
  );
}

export function Purchase() {
  const navigate = useNavigate();
  const { form } = checkout;

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/mylad/confirm");
  };

  return (
    <Checkout>
      <p>{form.text}</p>
      <form onSubmit={handleSubmit} autoComplete="off">
        <label>
          {form.product} <input required />
        </label>
        <label>
          {form.name} <input required />
        </label>
        {form.locked.map((label) => (
          <label key={label}>
            {label} <input disabled placeholder={form.lockedText} />
          </label>
        ))}
        <button type="submit">{form.button}</button>
      </form>
    </Checkout>
  );
}

export function Confirm() {
  const navigate = useNavigate();

  return (
    <Checkout>
      <p>{checkout.confirm.text}</p>
      {checkout.confirm.buttons.map((label, index) => (
        <button key={index} type="button" onClick={() => navigate("/mylad/thanks")}>
          {label}
        </button>
      ))}
    </Checkout>
  );
}

export function Thanks() {
  return (
    <Checkout>
      <p>{checkout.thanks.text}</p>
      <Link className="button" to="/mylad">
        {checkout.thanks.button}
      </Link>
    </Checkout>
  );
}
