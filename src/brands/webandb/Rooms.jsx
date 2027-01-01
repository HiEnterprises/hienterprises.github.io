import { Cards, JumpLinks, Page, Panel, Text } from "../../shared/parts";
import { rooms } from "./text";

export default function Rooms() {
  return (
    <Page title={rooms.title} intro={rooms.intro} image={rooms.image}>
      <Panel title={rooms.types.title}>
        <Cards logos items={rooms.types.items} />
        <JumpLinks
          items={rooms.details.map((room) => ({
            id: room.title,
            name: `About ${room.title}`,
          }))}
        />
      </Panel>

      {rooms.details.map((room) => (
        <Panel key={room.title} id={room.title} title={room.title}>
          <Text lines={room.text} />
          <Cards items={room.pictures} />
        </Panel>
      ))}
    </Page>
  );
}
