import { Page, Panel, Reviews, Rows } from "../../shared/parts";
import { home } from "./text";

export default function Home() {
  return (
    <Page title={home.title} intro={home.intro} image={home.image}>
      <Panel title={home.about.title}>
        <p>{home.about.text}</p>
        <Rows items={home.links} />
      </Panel>
      <Panel title={home.reviews.title}>
        <Reviews items={home.reviews.items} />
      </Panel>
    </Page>
  );
}
