import { Button, Cards, Columns, Page, Panel, Rows } from "../../shared/parts";
import { home } from "./text";

export default function Home() {
  const { open, install, features, source } = home;

  return (
    <Page title={home.title} intro={home.intro}>
      <Columns>
        <Panel title={open.title}>
          <p>{open.text}</p>
          <Button to={open.link}>{open.button}</Button>
        </Panel>
        <Panel title={install.title}>
          <p>{install.text}</p>
          <Button to="/hiosmobile/download">{install.button}</Button>
        </Panel>
      </Columns>

      <Panel title={features.title}>
        <Cards items={features.items} />
      </Panel>

      <Panel title={source.title}>
        <p>{source.text}</p>
        <Rows items={source.items} />
      </Panel>
    </Page>
  );
}
