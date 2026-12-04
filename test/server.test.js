import assert from "node:assert/strict";
import { test } from "node:test";
import app, { OPEN_LIMIT, openCount, publicView } from "../server.js";
import { update } from "../store.js";

const report = (person, status) => ({ id: `${person}-${status}`, person, status, title: "t", body: "secret details", agentId: "7" });

test("the per-person limit counts only that person's open reports", () => {
  const db = { reports: [report("a", "open"), report("a", "junk"), report("a", "pending"), report("b", "open")] };
  assert.equal(openCount(db, "a"), 1);
  assert.equal(OPEN_LIMIT, 2);
});

test("the public list never carries a report's title or body", () => {
  const shown = publicView(report("a", "open"));
  assert.equal("title" in shown || "body" in shown || "person" in shown, false);
});

test("a failed refund puts the report back to valid, and a valid report can't become junk", async () => {
  process.env.TEAM_TOKEN = "team-secret";
  await update((db) => db.reports.push({ ...report("p", "open"), id: "r1", payer: "0x0000000000000000000000000000000000000001" }));
  const server = app.listen(0);
  const verdict = (v) =>
    fetch(`http://localhost:${server.address().port}/api/team/reports/r1/verdict`, {
      method: "POST",
      headers: { authorization: "Bearer team-secret", "content-type": "application/json" },
      body: JSON.stringify({ verdict: v }),
    });
  try {
    const first = await verdict("valid"); // no refund session in tests, so nothing is sent
    assert.equal(first.status, 502);
    const after = await first.json();
    assert.equal(after.status, "valid");
    assert.match(after.refundError, /no session key/);
    assert.equal((await verdict("junk")).status, 409);
  } finally {
    server.close();
    await update((db) => db.reports.splice(0)); // leave the store empty for the next test
  }
});

test("requests without a Self signature are turned away, team routes need the token", async () => {
  const server = app.listen(0);
  const base = `http://localhost:${server.address().port}`;
  try {
    const post = await fetch(`${base}/api/reports`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: "Reentrancy in withdraw", body: "Calling withdraw twice drains the vault." }),
    });
    assert.equal(post.status, 401);
    assert.equal((await fetch(`${base}/api/team/reports`)).status, 401);
    assert.deepEqual(await (await fetch(`${base}/api/reports`)).json(), []);
  } finally {
    server.close();
  }
});
