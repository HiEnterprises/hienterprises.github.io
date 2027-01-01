import { Button, Columns, Facts, Page, Panel, Picture, Text, Video } from "../../shared/parts";
import { phones } from "./text";

export default function Phones() {
  return (
    <Page title={phones.title} intro={phones.intro}>
      <Panel title={phones.about.title}>
        <p>{phones.about.text}</p>
      </Panel>
      <Columns>
        {phones.items.map((phone) => (
          <Panel key={phone.name} title={phone.name}>
            <Picture image={phone.image} />
            <Text lines={phone.text} />
            <Facts items={phone.details} />
            <Video id={phone.video} title={phone.name} />
            <Button to="/mylad/buynow">{phones.buy}</Button>
          </Panel>
        ))}
      </Columns>
    </Page>
  );
}
