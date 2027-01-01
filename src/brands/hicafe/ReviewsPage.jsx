import { Page, Panel, Reviews } from "../../shared/parts";
import { reviews } from "./text";

export default function ReviewsPage() {
  return (
    <Page title={reviews.title} intro={reviews.intro}>
      <Panel>
        <Reviews items={reviews.items} />
        <Reviews items={[reviews.longest]} />
      </Panel>
    </Page>
  );
}
