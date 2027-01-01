import { Button, Cards, JumpLinks, Page, Panel, Picture, Text } from "../../shared/parts";
import { himaterial, versions } from "./versions";

const idOf = (version) => `version-${version.number}`;

export default function HiMaterial() {
  const { about, source } = himaterial;

  return (
    <Page title={himaterial.title} intro={himaterial.intro}>
      <Panel title={about.title}>
        <p>{about.text}</p>
        <JumpLinks
          items={versions.map((version) => ({
            id: idOf(version),
            name: `Version ${version.number}`,
          }))}
        />
      </Panel>

      {versions.map((version) => (
        <Panel key={version.number} id={idOf(version)} title={`HiMaterial ${version.number}`}>
          <Text lines={version.text} />
          {version.link && <Button to={version.link.to}>{version.link.name}</Button>}
          {version.points && <Cards items={version.points} />}
          {version.pictures && <Cards tall items={version.pictures} />}
          {version.wide && <Picture {...version.wide} />}
        </Panel>
      ))}

      <Panel>
        <Button to={source.link}>{source.button}</Button>
      </Panel>
    </Page>
  );
}
