import { Button, Columns, Page, Panel } from "../../shared/parts";
import { menu } from "./text";

export default function Menu() {
  return (
    <Page title={menu.title}>
      <Columns>
        <Panel title={menu.intro}>
          <Button to={menu.link}>{menu.button}</Button>
        </Panel>
        <Panel title={menu.app.title}>
          <p>{menu.app.text}</p>
          <Button to={menu.app.link}>{menu.app.button}</Button>
        </Panel>
      </Columns>
    </Page>
  );
}
