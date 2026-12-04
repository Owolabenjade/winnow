// Revokes the refund agent's session key in one transaction; its next refund is refused on chain.
//   node scripts/revoke-refund-agent.mjs
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { CELO, createClient, signerFromPrivateKey } from "@altananetwork/sdk";
import { APP_CODE } from "../refund.js";
import { SECRETS_DIR, secret } from "./secrets.mjs";

const admin = signerFromPrivateKey(secret("ALTANA_ADMIN_KEY"));
const client = createClient({ chains: [CELO], appCode: APP_CODE, agentIdentity: false });
const wallet = await client.createWallet({ signer: admin });
const { publicKey } = JSON.parse(readFileSync(join(SECRETS_DIR, "refund-session.json"), "utf8"));

const result = await client.revokeSession({ wallet, signer: admin, session: publicKey });
console.log(JSON.stringify(result, (_k, x) => (typeof x === "bigint" ? String(x) : x), 2));
