// The front door: logging in and signing up. The same as HiOSMobile's Gateway
import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Columns, Panel } from "../shared/parts";
import {
  ActionButton,
  Field,
  FormError,
  Info,
  PasswordField,
  Tabs,
} from "../shared/controls";
import { useAuth } from "./AuthContext";
import { getAuthErrorMessage } from "./authErrors";
import GoogleButton from "./GoogleButton";

const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  return hour <= 17 ? "Good afternoon" : "Good evening";
};

export default function Login({ startTab = "login" }) {
  const { currentUser, login, signup, loginWithGoogle } = useAuth();
  const [tab, setTab] = useState(startTab);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");

  // Once someone has logged in, they're sent to their account
  if (currentUser) return <Navigate to="/account" replace />;

  const tabs = [
    {
      id: "login",
      label: "Log-in",
      description: `${greeting()}! Welcome to HiEnterprises™.`,
    },
    {
      id: "signup",
      label: "Sign-up",
      description: "Create your HiAccount to begin your journey with us.",
    },
  ];

  const set = (field) => (value) => {
    setForm((old) => ({ ...old, [field]: value }));
    setError("");
  };

  // The name and email are kept, for anyone who picked the wrong tab
  const changeTab = (next) => {
    setTab(next);
    setError("");
    setForm((old) => ({ ...old, password: "" }));
  };

  const run = async (kind, action) => {
    if (busy) return;
    setBusy(kind);
    setError("");
    try {
      await action();
    } catch (err) {
      console.error(`${kind} error:`, err);
      setError(getAuthErrorMessage(err, kind));
    } finally {
      setBusy("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = form.email.trim();
    if (tab === "login") run("login", () => login(email, form.password));
    else run("signup", () => signup(email, form.password, form.name.trim()));
  };

  const emailField = (
    <Field
      label="email address"
      type="email"
      autoComplete="username"
      value={form.email}
      onChange={set("email")}
    />
  );

  const google = (
    <GoogleButton disabled={!!busy} onClick={() => run("google", loginWithGoogle)}>
      {busy === "google" ? "Waiting for Google..." : "Continue with Google"}
    </GoogleButton>
  );

  return (
    <Tabs tabs={tabs} value={tab} onChange={changeTab}>
      {tab === "login" ? (
        <Columns>
          <Panel title="Log-in with email">
            <form className="hm-form" onSubmit={handleSubmit}>
              <div className="hm-stack">
                {emailField}
                <PasswordField
                  autoComplete="current-password"
                  value={form.password}
                  onChange={set("password")}
                />
              </div>
              <FormError>{error}</FormError>
              <ActionButton type="submit" icon="login" main disabled={!!busy}>
                {busy === "login" ? "Logging in..." : "Continue"}
              </ActionButton>
            </form>
            <Link
              to="/forgot-password"
              state={{ email: form.email.trim() }}
              className="hm-text-button"
            >
              Forgot your password?
            </Link>
            <h3>or</h3>
            {google}
          </Panel>

          <Panel>
            <div className="hm-stack">
              <Info icon="flare" title="Your HiAccount, for all of HiEnterprises™.">
                You can do so much with your HiAccount. The sky's (almost) your limit!
              </Info>
              <Info icon="shield_with_heart" title="Your details are safe with us.">
                Your HiAccount details are kept encrypted, so not even we can see it.
                Now that's how privacy and security should be.
              </Info>
              <Info icon="lock_person" title="We don't sell your data.">
                It's scummy, it's bad for you, it's bad for us, and it's bad practice. So
                rest assured, your data is in safe hands.
              </Info>
            </div>
          </Panel>
        </Columns>
      ) : (
        <Columns>
          <Panel title="Sign-up with email">
            <form className="hm-form" onSubmit={handleSubmit}>
              <div className="hm-stack">
                <Field
                  label="first and last name"
                  autoComplete="name"
                  pattern=".*\S.*"
                  value={form.name}
                  onChange={set("name")}
                />
                {emailField}
                <PasswordField
                  label="password (at least 6 characters)"
                  autoComplete="new-password"
                  minLength={6}
                  value={form.password}
                  onChange={set("password")}
                />
              </div>
              <FormError>{error}</FormError>
              <ActionButton type="submit" icon="how_to_reg" main disabled={!!busy}>
                {busy === "signup" ? "Creating..." : "Create HiAccount"}
              </ActionButton>
            </form>
            <h3>or</h3>
            {google}
          </Panel>

          <Panel title="What can HiOSMobile do?">
            <div className="hm-stack">
              <Info icon="dashboard" title="Your dashboard.">
                HiOSMobile has a beautiful dashboard for you to see all your HiCafe™ info
                at a glance.
              </Info>
              <Info icon="restaurant" title="Your HiCafe™, your way.">
                Browse menus, order ahead, and book tables at The Highland Cafe™ and
                CafeFiesta™.
              </Info>
              <Info icon="hotel" title="Your weB&B stays">
                Manage your hotel reservations, check in digitally, and access your mobile
                room key.
              </Info>
              <Info icon="award_star" title="Rewards with HiRewards™">
                Earn points on every purchase and unlock exclusive discounts across all
                our locations. When you create a HiAccount, you get access to <i>the</i>{" "}
                best rewards platform on the planet.
              </Info>
            </div>
          </Panel>
        </Columns>
      )}
    </Tabs>
  );
}
