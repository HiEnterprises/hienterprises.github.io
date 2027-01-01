import { Cards, Page, Panel, Video } from "../../shared/parts";
import { home } from "./text";

export default function Home() {
  const { about, attire } = home;

  return (
    <Page title={home.title} intro={home.intro} image={home.image}>
      <Panel title={about.title}>
        <p>{about.text}</p>
        <Cards items={home.items} />
        <Video id={about.video} title="Welcome to weB&B" />
      </Panel>
      <Panel title={attire.title}>
        <p>{attire.text}</p>
      </Panel>
    </Page>
  );
}
