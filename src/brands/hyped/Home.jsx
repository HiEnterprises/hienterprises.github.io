import { Cards, Columns, Facts, JumpLinks, Map, Page, Panel, Picture } from "../../shared/parts";
import { home } from "./text";

export default function Home() {
  const { vision, cafe, menus, flavours, shop, headquarters } = home;

  return (
    <Page title={home.title} intro={home.intro} image={home.image} tabTitle="HYPED">
      <Panel title={vision.title}>
        <p>{vision.text}</p>
        <JumpLinks items={home.jumps} />
        <Cards items={vision.items} />
      </Panel>

      <Panel title={cafe.title} id="cafe">
        <p>{cafe.text}</p>
        <Picture image={cafe.image} />
      </Panel>

      <Columns>
        {menus.map((menu) => (
          <Panel key={menu.title} title={menu.title}>
            <p>{menu.text}</p>
            <Facts items={menu.items} />
          </Panel>
        ))}
      </Columns>

      <Panel title={flavours.title} id="flavours">
        <p>{flavours.text}</p>
        <Cards items={flavours.items} />
        <Picture image={flavours.image} />
      </Panel>

      <Panel title={shop.title} id="shop">
        <p>{shop.text}</p>
        <Cards items={shop.items} />
      </Panel>

      <Panel title={headquarters.title}>
        <Map link={headquarters.map} title={headquarters.title} />
      </Panel>
    </Page>
  );
}
