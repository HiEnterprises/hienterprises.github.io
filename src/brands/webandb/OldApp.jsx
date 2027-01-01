import { Button, Page, Panel } from "../../shared/parts";
import { app } from "./text";

export default function OldApp() {
  return (
    <Page title={app.title}>
      <Panel>
        <p>{app.text}</p>
        <Button to="/hiosmobile">{app.button}</Button>
      </Panel>
    </Page>
  );
}
