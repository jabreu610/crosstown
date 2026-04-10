import protobuf from "protobufjs";
import path from "path";

const FEED_URL =
  "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/mnr%2Fgtfs-mnr";
const POLL_INTERVAL_MS = 30_000;
const PROTO_PATH = path.resolve(
  import.meta.dir,
  "../../../packages/shared/proto/gtfs-realtime.proto"
);

async function poll(FeedMessage: protobuf.Type): Promise<void> {
  console.log("[poller] tick", new Date().toISOString());

  const response = await fetch(FEED_URL);
  if (!response.ok) {
    console.error("[poller] fetch failed", response.status, response.statusText);
    return;
  }

  const buffer = await response.arrayBuffer();
  const message = FeedMessage.decode(new Uint8Array(buffer));
  const feed = FeedMessage.toObject(message, {
    longs: String,
    enums: String,
    bytes: String,
  });

  console.log(JSON.stringify(feed, null, 2));
}

async function main(): Promise<void> {
  console.log("[poller] starting — loading proto schema");
  const root = await protobuf.load(PROTO_PATH);
  const FeedMessage = root.lookupType("transit_realtime.FeedMessage");

  console.log("[poller] ready");
  await poll(FeedMessage);
  setInterval(() => poll(FeedMessage), POLL_INTERVAL_MS);
}

main();
