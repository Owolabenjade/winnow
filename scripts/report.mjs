// Files one bug report the way a reporter's agent would: signs the request with its Self Agent ID key
// and pays the deposit when Winnow answers 402.
//   node scripts/report.mjs <site> <KEY_NAME | --unverified> "<title>" "<body>"
// KEY_NAME is an agent key saved in ~/.winnow/secrets.env; --unverified uses a fresh key no human backs.
import { SelfAgent } from "@selfxyz/agent-sdk";
import { decodePaymentResponseHeader, wrapFetchWithPayment, x402Client } from "@x402/fetch";
import { registerExactEvmScheme } from "@x402/evm/exact/client";
import { generatePrivateKey, privateKeyToAccount } from "viem/accounts";
import { secret } from "./secrets.mjs";

const [site, who, title, body] = process.argv.slice(2);
const key = who === "--unverified" ? generatePrivateKey() : who && secret(who);
if (!site || !key || !title || !body) {
  console.error('usage: node scripts/report.mjs <site> <KEY_NAME | --unverified> "<title>" "<body>"');
  process.exit(1);
}

const agent = new SelfAgent({ privateKey: key, network: process.env.SELF_NETWORK ?? "testnet" });
const payments = new x402Client();
registerExactEvmScheme(payments, { signer: privateKeyToAccount(key) });

// The x402 wrapper hands over a Request; sign each attempt so the paid retry carries a fresh Self signature.
const signedFetch = async (request) =>
  agent.fetch(request.url, {
    method: request.method,
    headers: Object.fromEntries(request.headers),
    body: await request.text(),
  });

console.log(`agent ${agent.address}`);
const res = await wrapFetchWithPayment(signedFetch, payments)(`${site}/api/reports`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ title, body }),
});
console.log(res.status, await res.text());
const receipt = res.headers.get("payment-response");
if (receipt) console.log("deposit", decodePaymentResponseHeader(receipt));
