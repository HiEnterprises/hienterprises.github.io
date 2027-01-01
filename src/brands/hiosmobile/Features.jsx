import { Button, Columns, Feature, JumpLinks, Page, Panel } from "../../shared/parts";
import { flowers, landscapes } from "../../themes/themeList";
import WallpaperStrip from "../../themes/WallpaperStrip";
import { features } from "./text";

export default function Features() {
  const { items, themes } = features;

  return (
    <Page title={features.title} intro={features.intro}>
      <Panel title={features.jump}>
        <JumpLinks
          items={[
            ...items.map((item) => ({ id: item.id, name: item.title })),
            { id: "themes", name: themes.title },
          ]}
        />
      </Panel>

      {items.map((item, index) => (
        <Feature key={item.id} {...item} flip={index % 2 === 1}>
          {item.inApp.map(({ name, link }) => (
            <Button key={name} to={link}>{name}</Button>
          ))}
        </Feature>
      ))}

      <Panel id="themes" title={themes.title}>
        <p>{themes.text}</p>
        <Button to="/themes">{themes.button}</Button>
      </Panel>
      <Columns>
        <WallpaperStrip title="landscapes" wallpapers={landscapes} />
        <WallpaperStrip title="flowers" wallpapers={flowers} />
      </Columns>

      <Panel>
        <Button to={features.link}>{features.button}</Button>
      </Panel>
    </Page>
  );
}
