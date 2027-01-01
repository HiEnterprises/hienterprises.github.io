import { Button, Cards, Feature, Page, Panel } from "../../shared/parts";
import { whatsNew } from "./text";

export default function WhatsNew() {
  const { main, items, before, older } = whatsNew;

  return (
    <Page title={whatsNew.title} intro={whatsNew.intro}>
      {main.map((item, index) => (
        <Feature key={item.title} {...item} flip={index % 2 === 1} />
      ))}
      <Panel>
        <Cards items={items} />
      </Panel>
      <Panel title={before.title}>
        <Cards items={before.items} />
      </Panel>
      <Panel title={older.title}>
        <p>{older.text}</p>
        <Button to={older.link}>{older.button}</Button>
      </Panel>
    </Page>
  );
}
