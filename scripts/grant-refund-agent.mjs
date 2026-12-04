// Gives the refund agent its session key on the project wallet: it may only call USD₮ transfer,
// at most 5 USD₮ a day, with fees in CELO capped at 1 a day, for 10 days.
// This is the wallet's first transaction, tagged with our attribution code. Run it on the admin's PC:
//   node scripts/grant-refund-agent.mjs <site>
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { CELO, NATIVE_TOKEN, createClient, serializeSession, signerFromPrivateKey } from "@altananetwork/sdk";
import { generatePrivateKey } from "viem/accounts";
import { APP_CODE, USDT } from "../refund.js";
import { SECRETS_DIR, saveSecret, secret } from "./secrets.mjs";

const site = process.argv[2];
if (!site) throw new Error("usage: node scripts/grant-refund-agent.mjs <site>");

const admin = signerFromPrivateKey(secret("ALTANA_ADMIN_KEY"));
const client = createClient({
  chains: [CELO],
  appCode: APP_CODE,
  agentIdentity: {
    name: "Winnow",
    description:
      "Bug-report intake that accepts only agents backed by a verified human, two open reports per person, each with a refundable 1 USD₮ deposit. Its refund agent returns deposits for valid reports.",
    endpoint: site,
  },
});
const wallet = await client.createWallet({ signer: admin });

// Save the session key before granting: a granted key that is lost can only be revoked.
const sessionKey = secret("REFUND_SESSION_KEY") ?? saveSecret("REFUND_SESSION_KEY", generatePrivateKey());
const session = await client.grantSession({
  wallet,
  signer: admin,
  sessionSigner: signerFromPrivateKey(sessionKey),
  permissions: {
    calls: [{ to: USDT, signature: "transfer(address,uint256)" }],
    spend: [{ token: USDT, limit: 5_000_000n, period: "day" }],
  },
  expiry: Math.floor(Date.now() / 1000) + 10 * 86400,
  feeToken: NATIVE_TOKEN,
  onStatus: (status, detail) => console.log("grant:", status, detail?.reason ?? ""),
});

const file = join(SECRETS_DIR, "refund-session.json");
writeFileSync(file, JSON.stringify(serializeSession(session))); // no secret inside; the key stays in secrets.env
const show = (v) => JSON.stringify(v, (_k, x) => (typeof x === "bigint" ? String(x) : x), 2);
console.log(show({ status: session.status, transactionHash: session.transactionHash, legs: session.legs, saved: file }));
console.log("keystore:", show(await session.registration));
