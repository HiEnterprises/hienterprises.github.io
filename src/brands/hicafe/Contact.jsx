import { Columns, Facts, Map, Page, Panel, Picture } from "../../shared/parts";
import { contact } from "./text";

export default function Contact() {
  const { map, details, hours, restaurant } = contact;

  return (
    <Page title={contact.title}>
      <Columns>
        <Panel title={details.title}>
          <Facts items={details.items} />
        </Panel>
        <Panel title={hours.title}>
          <Facts items={hours.items} />
          <p>{hours.note}</p>
        </Panel>
      </Columns>
      <Panel title={map.title}>
        <Map link={map.link} title={map.title} />
      </Panel>
      <Panel title={restaurant.title}>
        <p>{restaurant.text}</p>
        <Picture image={restaurant.image} caption={restaurant.caption} />
      </Panel>
    </Page>
  );
}
