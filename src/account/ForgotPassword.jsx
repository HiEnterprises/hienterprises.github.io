import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Columns, Page, Panel } from "../shared/parts";
import { ActionButton, Field, FormError, Info } from "../shared/controls";
import { useAuth } from "./AuthContext";
import { getAuthErrorMessage } from "./authErrors";

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState(useLocation().state?.email ?? "");
  const [sentTo, setSentTo] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await resetPassword(email.trim());
      setSentTo(email.trim());
    } catch (err) {
      console.error("Reset password error:", err);
      setError(getAuthErrorMessage(err, "resetPassword"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Page
      title="Forgot your password?"
      intro="No worries, we'll email you a link to set a new one."
    >
      <Columns>
        <Panel>
          {sentTo ? (
            <div className="hm-stack" role="status">
              <Info icon="mark_email_unread" title="check your inbox!">
                If {sentTo} has a HiAccount, there's a link on its way. Look in your spam
                folder too.
              </Info>
              <ActionButton icon="send" onClick={() => setSentTo("")}>
                Send it again
              </ActionButton>
            </div>
          ) : (
            <form className="hm-form" onSubmit={handleSubmit}>
              <Field
                label="email address"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(value) => {
                  setEmail(value);
                  setError("");
                }}
              />
              <FormError>{error}</FormError>
              <ActionButton type="submit" icon="send" main disabled={busy}>
                {busy ? "Sending..." : "Send reset link"}
              </ActionButton>
            </form>
          )}
          <Link to="/login" className="hm-text-button">
            Back to log-in page
          </Link>
        </Panel>

        <Panel>
          <Info icon="digital_wellbeing" title="We've got your back.">
            We'll help you get your account back, and you'll be up and running again in no
            time.
          </Info>
        </Panel>
      </Columns>
    </Page>
  );
}
