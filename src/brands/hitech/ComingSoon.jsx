import { Button, Page, Panel, Picture } from "../../shared/parts";
import { comingSoon } from "./text";

// category: tablets, consoles, computers or televisions
export default function ComingSoon({ category }) {
  const { title, intro, image } = comingSoon[category];

  return (
    <Page title={title} intro={intro}>
      <Panel>
        <Picture image={image} />
        <Button to="/hitech">Back to HiTech</Button>
      </Panel>
    </Page>
  );
}
