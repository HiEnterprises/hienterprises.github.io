import { Page, Panel, Picture, SmartLink, Text } from "../../shared/parts";
import { staying } from "./text";
import "./staying.css";

export default function Staying() {
  const { about, visit } = staying;

  return (
    <Page title={staying.title} intro={staying.intro} image={staying.image}>
      <Panel title={about.title}>
        <Text lines={about.text} />
        <Picture image={about.image} />
      </Panel>

      <Panel title={visit.title}>
        <p>{visit.text}</p>
        <div className="directions">
          <Picture image={visit.first} caption="1." />
          <SmartLink to={visit.arrowLink}>
            <img src={visit.arrow} alt="Next step" />
          </SmartLink>
          <Picture image={visit.second} caption="2." />
        </div>
      </Panel>
    </Page>
  );
}
