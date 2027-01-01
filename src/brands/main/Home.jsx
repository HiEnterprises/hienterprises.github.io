import { allBrands } from "../brands";
import { Button, Columns, Page, Panel, Reviews, Rows, Text } from "../../shared/parts";
import Tiles from "../../motion/Tiles";
import { home } from "./text";

export default function Home() {
  const { about, brands, reviews, partners, careers } = home;

  return (
    <Page title={home.title} intro={home.intro} tabTitle="HiEnterprises™">
      <Panel title={brands.title}>
        <Tiles items={allBrands} />
        <Button to="/brands">{brands.button}</Button>
      </Panel>

      <Columns>
        <div className="hm-column">
          <Panel title={about.title}>
            <Text lines={about.text} />
          </Panel>
          <Panel title={partners.title}>
            <Rows items={partners.items} />
          </Panel>
        </div>

        <Panel title={careers.title}>
          <p>{careers.text}</p>
          <Button to={careers.link}>{careers.button}</Button>
          <img src={careers.image} alt="" />
        </Panel>
      </Columns>

      <Panel title={reviews.title}>
        <Reviews items={reviews.items} />
      </Panel>
    </Page>
  );
}
