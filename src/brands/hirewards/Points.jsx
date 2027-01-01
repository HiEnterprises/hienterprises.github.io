import { Cards, Columns, Facts, Feature, Page, Panel } from "../../shared/parts";
import { points } from "./text";

export default function Points() {
  const { earn, spend, examples, offers } = points;

  return (
    <Page title={points.title} intro={points.intro}>
      <Columns>
        {[earn, spend].map((side) => (
          <Panel key={side.title} title={side.title}>
            <Facts items={side.facts} />
            <p>{side.text}</p>
          </Panel>
        ))}
      </Columns>
      <Panel title={examples.title}>
        <Cards items={examples.items} />
      </Panel>
      <Feature {...offers} />
    </Page>
  );
}
