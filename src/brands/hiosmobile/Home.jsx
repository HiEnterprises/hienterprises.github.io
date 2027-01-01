import { Button, Cards, Feature, Page, Panel, Rows } from "../../shared/parts";
import { home } from "./text";

export default function Home() {
  const { open, install, screens, features, latest, source } = home;

  return (
    <Page title={home.title} intro={home.intro}>
      <Feature {...open}>
        <Button to="/hiosmobile/download">{install}</Button>
      </Feature>

      <Panel title={screens.title}>
        <Cards tall items={screens.items} />
      </Panel>

      <Panel title={features.title}>
        <Cards items={features.items} />
        <Button to="/hiosmobile/features">{features.button}</Button>
      </Panel>

      <Feature {...latest} flip />

      <Panel title={source.title}>
        <p>{source.text}</p>
        <Rows items={source.items} />
      </Panel>
    </Page>
  );
}
