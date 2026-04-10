const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

const server = Bun.serve({
  port: PORT,
  fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/health") {
      return Response.json({ status: "ok" });
    }

    return new Response("Not Found", { status: 404 });
  },
});

console.log(`[api] listening on http://localhost:${server.port}`);
