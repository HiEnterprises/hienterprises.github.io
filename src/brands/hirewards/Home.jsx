import { Button, Cards, Feature, Page, Panel, Rows } from "../../shared/parts";
import { home } from "./text";

export default function Home() {
  const { about, join, how, more } = home;

  return (
    <Page title={home.title} intro={home.intro}>
      <Feature {...about}>
        <Button to="/signup">{join}</Button>
      </Feature>
      <Panel title={how.title}>
        <Cards items={how.items} />
      </Panel>
      <Panel title={more.title}>
        <Rows items={more.items} />
      </Panel>
    </Page>
  );
}
