import { Cards, Feature, Page, Panel, Rows } from "../../shared/parts";
import { home } from "./text";

export default function Home() {
  const { about, active, story, harmony, discontinued } = home;

  return (
    <Page title={home.title} intro={home.intro} image={home.image}>
      <Panel title={about.title}>
        <p>{about.text}</p>
      </Panel>
      <Panel title={active.title}>
        <Rows items={active.items} />
      </Panel>
      <Panel title={story.title}>
        <Cards items={story.items} />
      </Panel>
      <Feature {...harmony} />
      <Panel title={discontinued.title}>
        <Cards logos items={discontinued.items} />
      </Panel>
    </Page>
  );
}
