import { Button, Cards, Page, Panel } from "../../shared/parts";
import { whatsNew } from "./text";

export default function WhatsNew() {
  const { older } = whatsNew;

  return (
    <Page title={whatsNew.title} intro={whatsNew.intro}>
      <Panel>
        <Cards items={whatsNew.items} />
      </Panel>
      <Panel title={older.title}>
        <p>{older.text}</p>
        <Button to={older.link}>{older.button}</Button>
      </Panel>
    </Page>
  );
}
