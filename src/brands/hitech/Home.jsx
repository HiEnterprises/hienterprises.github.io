import { Button, Page, Panel, Picture, Rows } from "../../shared/parts";
import { home } from "./text";

export default function Home() {
  const { banner, categories, headquarters } = home;

  return (
    <Page title={home.title} intro={home.intro}>
      <Panel>
        <Picture image={banner.image} />
        <Button to={banner.link}>{banner.button}</Button>
      </Panel>
      <Panel title={categories.title}>
        <p>{categories.text}</p>
        <Rows items={categories.items} />
      </Panel>
      <Panel title={headquarters.title}>
        <Picture image={headquarters.image} />
      </Panel>
    </Page>
  );
}
