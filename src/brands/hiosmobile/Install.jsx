import { Button, Columns, Feature, Page, Panel, Steps } from "../../shared/parts";
import { install } from "./text";

export default function Install() {
  const { why, start, devices, update } = install;

  return (
    <Page title={install.title} intro={install.intro}>
      <Feature {...why} />

      <Columns>
        {devices.map((device) => (
          <Panel key={device.title} title={device.title}>
            <Steps items={device.steps} />
          </Panel>
        ))}

        <Panel title={start.title}>
          <Steps items={start.steps} />
          <Button to="/signup">{start.button}</Button>
        </Panel>
        <Panel title={update.title}>
          <Steps items={update.steps} />
          <p>{update.note}</p>
          <p>{install.note}</p>
        </Panel>
      </Columns>
    </Page>
  );
}
