// Winnow intake. A bug report gets in only from an agent whose human is verified with Self Agent ID;
// each person may have two open reports across all their agents; every report carries a 1 USD₮ deposit,
// paid over x402, that the refund agent returns when the team marks the report valid.
import express from "express";
import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import * as ed25519 from "@noble/ed25519";
import { paymentMiddleware, x402ResourceServer } from "@x402/express";
import { HTTPFacilitatorClient } from "@x402/core/server";
import { ExactEvmScheme } from "@x402/evm/exact/server";
import { load, update } from "./store.js";
import { USDT, refund, refundAgentInfo } from "./refund.js";

// Self's SDK is CommonJS and require()s @noble/ed25519, which is ESM only; Vercel's module loader
// can't require() ESM. Load it as ESM and seed the require cache so the SDK's require() finds it.
const require = createRequire(import.meta.url);
require.cache[require.resolve("@noble/ed25519")] ??= { exports: ed25519, loaded: true };
const { SelfAgentVerifier } = await import("@selfxyz/agent-sdk");

const PAY_TO = process.env.PAY_TO ?? "0x75f074c6DD0FBEaef4F729Daa42f369B3A533AE2"; // project wallet (D-007)
const DEPOSIT = "1000000"; // 1 USD₮, 6 decimals
export const OPEN_LIMIT = 2;
const SELF_NETWORK = process.env.SELF_NETWORK ?? "testnet"; // mock passports until a real scan (D-005)

// sybilLimit(0) would zero the nullifier, and with it the per-person limit (D-006).
const verifier = SelfAgentVerifier.create().network(SELF_NETWORK).sybilLimit(3).build();

export const openCount = (db, person) => db.reports.filter((r) => r.person === person && r.status === "open").length;
// Reports describe vulnerabilities: the public sees only who filed, when, and what happened to the money.
export const publicView = ({ id, createdAt, status, agentId, depositTx, refundTx }) =>
  ({ id, createdAt, status, agentId, depositTx, refundTx });

// Moves a report out of one of the `from` states atomically; null if it was in none of them.
const move = (id, from, patch) =>
  update((db) => {
    const report = db.reports.find((r) => r.id === id);
    return report && from.includes(report.status) ? Object.assign(report, patch) : null;
  });

const apiKey = { "X-API-Key": process.env.X402_API_KEY ?? "" };
const x402 = new x402ResourceServer(
  new HTTPFacilitatorClient({
    url: "https://api.x402.celo.org",
    createAuthHeaders: async () => ({ verify: apiKey, settle: apiKey, supported: apiKey }),
  }),
);
x402.register("eip155:42220", new ExactEvmScheme());
// The handler stores the report before the deposit settles; once the deposit is on chain, open the report.
x402.onAfterSettle(async ({ result, paymentPayload, transportContext }) => {
  const { id } = JSON.parse(String(transportContext.responseBody));
  const payer = result.payer ?? paymentPayload.payload?.authorization?.from;
  console.log(`deposit ${id} ${result.transaction}`); // kept in the logs even if the write below fails
  await move(id, ["pending"], { status: "open", depositTx: result.transaction, payer });
});
const deposit = paymentMiddleware(
  {
    "POST /api/reports": {
      accepts: [
        {
          scheme: "exact",
          network: "eip155:42220",
          payTo: PAY_TO,
          price: { amount: DEPOSIT, asset: USDT, extra: { name: "Tether USD", version: "1" } },
        },
      ],
      description: "Refundable deposit for one bug report",
    },
  },
  x402,
);

function checkReport(req, res, next) {
  const { title, body } = req.body ?? {};
  if (typeof title !== "string" || title.trim().length < 5 || title.length > 200) {
    return res.status(400).json({ error: "title must be 5 to 200 characters" });
  }
  if (typeof body !== "string" || body.trim().length < 20 || body.length > 20000) {
    return res.status(400).json({ error: "body must be 20 to 20,000 characters" });
  }
  next();
}

async function checkQuota(req, res, next) {
  // shortcut: two reports sent at the same instant can both pass; fine at demo traffic, hold a slot before payment if abused.
  const open = openCount((await load()).db, String(req.agent.nullifier));
  if (open >= OPEN_LIMIT) {
    return res.status(429).json({
      error: `This person already has ${open} open reports; the limit is ${OPEN_LIMIT}, shared by all their agents. Wait until the team closes one.`,
    });
  }
  next();
}

const sha256 = (s) => createHash("sha256").update(s).digest();
function teamOnly(req, res, next) {
  const token = process.env.TEAM_TOKEN;
  const given = (req.get("authorization") ?? "").replace(/^Bearer /, "");
  if (!token || !timingSafeEqual(sha256(given), sha256(token))) {
    return res.status(401).json({ error: "Team token required" });
  }
  next();
}

const app = express();
app.use(express.static("public")); // local runs; on Vercel the CDN serves public/

app.get("/api/program", (_req, res) =>
  res.json({
    payTo: PAY_TO,
    asset: USDT,
    deposit: DEPOSIT,
    network: "eip155:42220",
    openLimit: OPEN_LIMIT,
    selfNetwork: SELF_NETWORK,
    refundAgent: refundAgentInfo(),
  }),
);

app.get("/api/reports", async (_req, res) => {
  const { db } = await load();
  res.json(db.reports.filter((r) => r.status !== "pending").map(publicView));
});

// The Self signature covers the exact body bytes, so keep them for the verifier.
const json = express.json({ limit: "64kb", verify: (req, _res, buf) => { req.rawBody = buf; } });

app.post("/api/reports", json, verifier.auth(), checkReport, checkQuota, deposit, async (req, res) => {
  const report = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    status: "pending",
    title: req.body.title.trim(),
    body: req.body.body.trim(),
    agentId: String(req.agent.agentId),
    agentAddress: req.agent.address,
    person: String(req.agent.nullifier),
  };
  await update((db) => {
    db.reports.push(report);
    return report;
  });
  res.status(201).json({ id: report.id, message: "Report received. Your deposit comes back if the team marks it valid." });
});

app.get("/api/team/reports", teamOnly, async (_req, res) => res.json((await load()).db.reports));

app.post("/api/team/reports/:id/verdict", teamOnly, express.json(), async (req, res) => {
  const { id } = req.params;
  const { verdict } = req.body ?? {};
  const decidedAt = new Date().toISOString();
  if (verdict === "junk") {
    const report = await move(id, ["open"], { status: "junk", decidedAt });
    return report ? res.json(report) : res.status(409).json({ error: "Only an open report can be marked junk" });
  }
  if (verdict !== "valid") return res.status(400).json({ error: "verdict must be valid or junk" });
  // Claim the report before paying, so a double click can't refund twice; "valid" retries a failed refund.
  // shortcut: a crash or a pending relay leaves the report "refunding"; check the chain and fix it by hand.
  const report = await move(id, ["open", "valid"], { status: "refunding", decidedAt });
  if (!report) return res.status(409).json({ error: "Only an open report can be marked valid" });
  try {
    const refundTx = await refund(report.payer, DEPOSIT);
    console.log(`refund ${id} ${refundTx}`); // kept in the logs even if the write below fails
    res.json(await move(id, ["refunding"], { status: "refunded", refundTx, refundError: null }));
  } catch (error) {
    const status = error.pending ? "refunding" : "valid";
    res.status(502).json(await move(id, ["refunding"], { status, refundError: error.message }));
  }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(error.status ?? 500).json({ error: error.expose ? error.message : "Something went wrong" });
});

if (resolve(process.argv[1] ?? "") === import.meta.filename) {
  const port = process.env.PORT ?? 3000;
  app.listen(port, () => console.log(`Winnow on http://localhost:${port}`));
}

export default app;
