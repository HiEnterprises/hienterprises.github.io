// The forms that open on the account page. Each one calls done() with a message
// when it has worked
import { useState } from "react";
import { ActionButton, Field, FormError, PasswordField } from "../shared/controls";
import { useAuth } from "./AuthContext";
import { getAuthErrorMessage } from "./authErrors";

const wrongPassword = ["auth/wrong-password", "auth/invalid-credential"];

// Shared by all of them: the error, and the button while it's working
export function useSave() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const save = async (action) => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (err) {
      console.error("Account error:", err);
      setError(
        wrongPassword.includes(err.code)
          ? "That isn't your current password."
          : getAuthErrorMessage(err),
      );
      setBusy(false);
    }
  };
  return { error, busy, save };
}

function Form({ button, icon, working, action, children }) {
  const { error, busy, save } = useSave();

  return (
    <form
      className="hm-form hm-open"
      onSubmit={(e) => {
        e.preventDefault();
        save(action);
      }}
    >
      {children}
      <FormError>{error}</FormError>
      <ActionButton type="submit" icon={icon} main disabled={busy}>
        {busy ? working : button}
      </ActionButton>
    </form>
  );
}

export function NameForm({ done }) {
  const { currentUser, changeName } = useAuth();
  const [name, setName] = useState(currentUser.displayName ?? "");

  const action = async () => {
    await changeName(name.trim());
    done("Your name has been changed.");
  };

  return (
    <Form button="Save name" icon="check_circle" working="Saving..." action={action}>
      <Field
        label="your name"
        autoComplete="name"
        pattern=".*\S.*"
        autoFocus
        value={name}
        onChange={setName}
      />
    </Form>
  );
}

export function PasswordForm({ done }) {
  const { currentUser, changePassword } = useAuth();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const action = async () => {
    await changePassword(oldPassword, newPassword);
    done("Your password has been changed.");
  };

  return (
    <Form button="Save password" icon="check_circle" working="Saving..." action={action}>
      {/* Tells password managers whose password this is */}
      <input type="hidden" autoComplete="username" value={currentUser.email} readOnly />
      <div className="hm-stack">
        <PasswordField
          label="current password"
          autoComplete="current-password"
          autoFocus
          value={oldPassword}
          onChange={setOldPassword}
        />
        <PasswordField
          label="new password (at least 6 characters)"
          autoComplete="new-password"
          minLength={6}
          value={newPassword}
          onChange={setNewPassword}
        />
      </div>
    </Form>
  );
}

// Once it's deleted they're logged out, so the page moves on by itself
export function DeleteForm() {
  const { deleteAccount, hasPassword } = useAuth();
  const [password, setPassword] = useState("");

  return (
    <Form
      button="Delete forever"
      icon="warning"
      working="Deleting..."
      action={() => deleteAccount(password)}
    >
      <p>
        This is permanent, and we can't bring it back. You won't be able to log in to
        HiOSMobile with it either.
      </p>
      {hasPassword ? (
        <PasswordField
          label="current password"
          autoComplete="current-password"
          autoFocus
          value={password}
          onChange={setPassword}
        />
      ) : (
        <p>Google will ask you to log in again first.</p>
      )}
    </Form>
  );
}
