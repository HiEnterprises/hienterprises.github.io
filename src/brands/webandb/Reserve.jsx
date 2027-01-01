import { Button, Columns, Page, Panel, Picture } from "../../shared/parts";
import { reserve } from "./text";

export default function Reserve() {
  const { app, install } = reserve;

  return (
    <Page title={reserve.title} intro={reserve.intro} image={reserve.image}>
      <Columns>
        <Panel title={app.title}>
          <p>{app.text}</p>
          <Button to={app.link}>{app.button}</Button>
        </Panel>
        <Panel title={install.title}>
          <p>{install.text}</p>
          <Button to="/hiosmobile/download">{install.button}</Button>
        </Panel>
      </Columns>
      <Panel>
        <Picture image={reserve.bed} />
      </Panel>
    </Page>
  );
}
