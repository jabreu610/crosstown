const POLL_INTERVAL_MS = 30_000;

async function poll(): Promise<void> {
  console.log("[poller] tick", new Date().toISOString());
  // TODO: fetch MTA GTFS-RT feed and write to Postgres
}

async function main(): Promise<void> {
  console.log("[poller] starting");
  await poll();
  setInterval(poll, POLL_INTERVAL_MS);
}

main();
