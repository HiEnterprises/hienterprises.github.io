import { Button, Columns, Page, Panel, Steps } from "../../shared/parts";
import { install } from "./text";

export default function Install() {
  return (
    <Page title={install.title} intro={install.intro}>
      <Panel>
        <Button to={install.link}>{install.button}</Button>
      </Panel>

      <Columns>
        {install.devices.map((device) => (
          <Panel key={device.title} title={device.title}>
            <Steps items={device.steps} />
          </Panel>
        ))}
      </Columns>

      <Panel title={install.update.title}>
        <Steps items={install.update.steps} />
        <p>{install.update.note}</p>
        <p>{install.note}</p>
      </Panel>
    </Page>
  );
}
