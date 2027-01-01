import { Button, Page, Panel } from "../../shared/parts";
import { blog } from "./text";

export default function Blog() {
  return (
    <Page title={blog.title} intro={blog.intro}>
      <Panel>
        <iframe className="hm-embed" src={blog.link} title={blog.title} />
        <Button to={blog.link}>{blog.button}</Button>
      </Panel>
    </Page>
  );
}
