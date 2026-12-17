import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { handler } from "../src/servidor.ts";

test("health, demo and post", async () => {
  const server = createServer(handler);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = (server.address() as any).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json() as any;
    assert.deepEqual(health, { ok: true, agente: "ara1377", porta: 13770 });
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json() as any;
    assert.equal(demo.count, 6);
    const bad = await fetch(`http://127.0.0.1:${port}/api/archive`,
      { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
    assert.equal(bad.status, 400);
  } finally {
    server.close();
  }
});
