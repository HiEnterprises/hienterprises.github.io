import { Page, Panel, Text } from "../../shared/parts";
import { barista } from "./text";

export default function Barista() {
  return (
    <Page title={barista.title} intro={barista.intro} image={barista.image}>
      <Panel title={barista.about.title}>
        <Text lines={barista.about.text} />
      </Panel>
    </Page>
  );
}
