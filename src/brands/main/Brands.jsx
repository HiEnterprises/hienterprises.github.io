import { brandGroups } from "../brands";
import { Columns, Page, Panel, Rows } from "../../shared/parts";
import { brands } from "./text";

const Group = ({ title, brands }) => (
  <Panel title={title}>
    <Rows items={brands} />
  </Panel>
);

export default function Brands() {
  // Groups with a single brand sit side by side at the end
  const big = brandGroups.filter((group) => group.brands.length > 1);
  const small = brandGroups.filter((group) => group.brands.length === 1);

  return (
    <Page title={brands.title} intro={brands.intro}>
      {big.map((group) => (
        <Group key={group.title} {...group} />
      ))}
      <Columns>
        {small.map((group) => (
          <Group key={group.title} {...group} />
        ))}
      </Columns>
    </Page>
  );
}
