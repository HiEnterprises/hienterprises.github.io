import { Page, Panel, Picture } from "../../shared/parts";
import { chef } from "./text";

export default function Chef() {
  return (
    <Page title={chef.title} intro={chef.intro}>
      {chef.items.map((item) => (
        <Panel key={item.title} title={item.title}>
          {item.text && <p>{item.text}</p>}
          <Picture image={item.image} caption={item.caption} />
        </Panel>
      ))}
    </Page>
  );
}
