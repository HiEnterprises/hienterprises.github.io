// Shown to anyone logged in who hasn't tapped the link in their email yet
import { useState } from "react";
import { Page, Panel } from "../shared/parts";
import { ActionButton, FormError } from "../shared/controls";
import { useAuth } from "./AuthContext";
import { getAuthErrorMessage } from "./authErrors";

export default function VerifyEmail() {
  const { currentUser, logout, refreshUser, resendVerification } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const [sentAgain, setSentAgain] = useState(false);

  const run = async (kind, action) => {
    if (busy) return;
    setBusy(kind);
    setError("");
    try {
      await action();
    } catch (err) {
      console.error(`${kind} error:`, err);
      setError(getAuthErrorMessage(err));
    } finally {
      setBusy("");
    }
  };

  // Once it's verified, the account page takes over by itself
  const check = () =>
    run("check", async () => {
      if (!(await refreshUser())) {
        setError("It isn't verified yet. Tap the link in the email, then try again.");
      }
    });

  const resend = () =>
    run("resend", async () => {
      await resendVerification();
      setSentAgain(true);
    });

  return (
    <Page title="Verify your email" intro="One last thing before you come in.">
      <Panel>
        <p>
          Please tap the link we sent to <strong>{currentUser.email}</strong> to activate
          your HiAccount.
        </p>
        <p>
          If it's "not there", it is -- just look in your spam folder. Let's not be lazy.
        </p>
        <FormError>{error}</FormError>
        <div className="hm-stack">
          <ActionButton icon="check_circle" main disabled={!!busy} onClick={check}>
            {busy === "check" ? "Checking..." : "I've tapped the link"}
          </ActionButton>
          <ActionButton icon="send" disabled={!!busy || sentAgain} onClick={resend}>
            {busy === "resend" ? "Sending..." : sentAgain ? "Sent again" : "Send it again"}
          </ActionButton>
          <ActionButton icon="arrow_back" onClick={logout}>
            Back to log-in page
          </ActionButton>
        </div>
      </Panel>
    </Page>
  );
}
