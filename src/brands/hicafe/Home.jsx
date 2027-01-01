import { Button, Page, Panel, Reviews, Rows } from "../../shared/parts";
import { home, reviews } from "./text";

export default function Home() {
  // The home page shows the first few reviews, without the replies
  const firstReviews = reviews.items
    .slice(0, home.reviews.howMany)
    .map(({ reply, ...review }) => review);

  return (
    <Page title={home.title} intro={home.intro} image={home.image}>
      <Panel title={home.options.title}>
        <Rows items={home.options.items} />
      </Panel>
      <Panel title={home.reviews.title}>
        <Reviews items={firstReviews} />
        <Button to="/hicafe/reviews">{home.reviews.button}</Button>
      </Panel>
    </Page>
  );
}
