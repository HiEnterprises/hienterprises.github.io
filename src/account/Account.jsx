import { Navigate, useNavigate } from "react-router-dom";
import { Button, Columns, Page, Panel } from "../shared/parts";
import { ActionButton, Info, Switch } from "../shared/controls";
import { useTheme } from "../themes/ThemeContext";
import { useAuth } from "./AuthContext";
import VerifyEmail from "./VerifyEmail";

export default function Account() {
  const { currentUser, loading, logout } = useAuth();
  const { syncEnabled, setSyncEnabled } = useTheme();
  const navigate = useNavigate();

  if (loading) return <Page title="Your HiAccount" intro="Loading..." />;
  if (!currentUser) return <Navigate to="/login" replace />;
  if (!currentUser.emailVerified) return <VerifyEmail />;

  return (
    <Page title={currentUser.displayName || "Your HiAccount"} intro={currentUser.email}>
      <Columns>
        <Panel title="Your HiAccount">
          <p>You can change your name, picture and password in HiOSMobile.</p>
          <Button to="https://hiosmobile.github.io/app">Open HiOSMobile</Button>
          <div className="hm-stack">
            <ActionButton icon="palette" onClick={() => navigate("/themes")}>
              Themes
            </ActionButton>
            <ActionButton icon="logout" onClick={logout}>
              Log out
            </ActionButton>
          </div>
        </Panel>

        <Panel title="Backup and sync">
          <div className="hm-stack">
            <Switch
              label="Sync appearance"
              checked={syncEnabled}
              onChange={setSyncEnabled}
            />
            <Info icon="palette" title="Sync your themes like a pro.">
              Themes you pick here also change in HiOSMobile, and the other way round.
            </Info>
          </div>
        </Panel>
      </Columns>
    </Page>
  );
}
