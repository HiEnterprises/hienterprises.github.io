import { Button, Page, Panel } from "./parts";

export default function NotFound() {
  return (
    <Page title="Page not found" intro="This page doesn't exist, or it has moved.">
      <Panel>
        <Button to="/">Go to the home page</Button>
      </Panel>
    </Page>
  );
}
