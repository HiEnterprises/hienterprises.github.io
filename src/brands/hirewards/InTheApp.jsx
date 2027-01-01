import { Cards, Feature, JumpLinks, Page, Panel } from "../../shared/parts";
import { app } from "./text";

export default function InTheApp() {
  const { items, questions } = app;

  return (
    <Page title={app.title} intro={app.intro}>
      <Panel title={app.jump}>
        <JumpLinks items={[...items, questions].map(({ id, title }) => ({ id, name: title }))} />
      </Panel>
      {items.map((item, index) => (
        <Feature key={item.id} {...item} flip={index % 2 === 1} />
      ))}
      <Panel id={questions.id} title={questions.title}>
        <Cards items={questions.items} />
      </Panel>
    </Page>
  );
}
