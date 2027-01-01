import { Cards, Columns, Page, Panel, Steps, Text } from "../../shared/parts";
import { home } from "./text";

export default function Home() {
  const { about, benefits, steps, trust } = home;

  return (
    <Page title={home.title} intro={home.intro}>
      <Panel title={about.title}>
        <p>{about.text}</p>
      </Panel>
      <Panel title={benefits.title}>
        <Cards items={benefits.items} />
      </Panel>
      <Columns>
        <Panel title={steps.title}>
          <Steps items={steps.items} />
        </Panel>
        <Panel title={trust.title}>
          <Text lines={trust.items} />
        </Panel>
      </Columns>
    </Page>
  );
}
