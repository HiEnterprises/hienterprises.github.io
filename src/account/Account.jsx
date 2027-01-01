// The same settings as Profile in HiOSMobile. Changes show in both
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Button, Columns, Page, Panel } from "../shared/parts";
import { ActionButton, Info, Progress, Switch } from "../shared/controls";
import { useTheme } from "../themes/ThemeContext";
import { useAuth } from "./AuthContext";
import { DeleteForm, NameForm, PasswordForm } from "./AccountForms";
import Avatar from "./Avatar";
import PictureForm from "./PictureForm";
import { appLinks } from "../brands/hiosmobile/appLinks";
import VerifyEmail from "./VerifyEmail";

const monthAndYear = (date) =>
  new Date(date).toLocaleDateString("en-GB", { month: "long", year: "numeric" });

export default function Account() {
  const { currentUser, loading, logout, hasPassword } = useAuth();
  const { syncs, setSync } = useTheme();
  const navigate = useNavigate();
  const [open, setOpen] = useState("");
  const [message, setMessage] = useState("");

  if (loading) {
    return (
      <Page title="Your HiAccount" intro="Loading...">
        <Progress />
      </Page>
    );
  }
  if (!currentUser) return <Navigate to="/login" replace />;
  if (!currentUser.emailVerified) return <VerifyEmail />;

  const done = (text) => {
    setOpen("");
    setMessage(text);
  };

  // A button that opens its form underneath
  const opener = (name, icon, label) => (
    <ActionButton
      icon={icon}
      aria-expanded={open === name}
      onClick={() => {
        setOpen(open === name ? "" : name);
        setMessage("");
      }}
    >
      {label}
    </ActionButton>
  );

  return (
    <Page title="Your HiAccount" intro="One account for HiOSMobile and this website.">
      <Columns>
        <div className="hm-column">
          <Panel>
            <div className="hm-profile">
              <Avatar />
              <div>
                <h2>{currentUser.displayName || "No name yet"}</h2>
                <p>{currentUser.email}</p>
                <p>
                  {hasPassword ? "Logs in with a password" : "Logs in with Google"}. Joined{" "}
                  {monthAndYear(currentUser.metadata.creationTime)}.
                </p>
              </div>
            </div>
            {message && (
              <p className="hm-done" role="status">
                {message}
              </p>
            )}
            <div className="hm-stack">
              {opener("picture", "photo_camera", "Change picture")}
              {open === "picture" && <PictureForm done={done} />}
              {opener("name", "badge", "Change name")}
              {open === "name" && <NameForm done={done} />}
              {hasPassword && opener("password", "password", "Change password")}
              {open === "password" && <PasswordForm done={done} />}
              <ActionButton icon="logout" onClick={logout}>
                Log out
              </ActionButton>
            </div>
            {!hasPassword && (
              <p>You log in with Google, so your password is changed with them.</p>
            )}
          </Panel>

          <Panel title="The danger zone">
            <div className="hm-stack">
              {opener("delete", "warning", "Delete HiAccount")}
              {open === "delete" && <DeleteForm />}
            </div>
          </Panel>
        </div>

        <div className="hm-column">
          <Panel title="Your experience">
            <div className="hm-stack">
              <ActionButton icon="palette" onClick={() => navigate("/themes")}>
                Themes
              </ActionButton>
              <ActionButton icon="accessibility" onClick={() => navigate("/ease-of-access")}>
                Ease of access
              </ActionButton>
            </div>
          </Panel>

          <Panel title="Backup and sync">
            <div className="hm-stack">
              <Switch
                label="Sync appearance"
                checked={syncs.appearance}
                onChange={(on) => setSync("appearance", on)}
              />
              <Switch
                label="Sync ease of access"
                checked={syncs.accessibility}
                onChange={(on) => setSync("accessibility", on)}
              />
              <Info icon="cloud_sync" title="Your account comes first.">
                When you turn something on, this browser switches to what's saved in your
                HiAccount. HiOSMobile picks up changes the next time you open it.
              </Info>
            </div>
          </Panel>

          <Panel title="Points and bookings">
            <p>Your HiRewards points, member pass, orders and bookings are in HiOSMobile.</p>
            <div className="hm-buttons">
              <Button to={appLinks.rewards}>See your points</Button>
              <Button to={appLinks.bookings}>See your bookings</Button>
            </div>
          </Panel>
        </div>
      </Columns>
    </Page>
  );
}
