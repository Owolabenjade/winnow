// The refund agent: an Altana session key on the project wallet that may only call USD₮ transfer,
// under a daily cap, until it expires or the team revokes it. The server never holds the admin key.
import { createClient, CELO, NATIVE_TOKEN, deserializeSession, signerFromPrivateKey } from "@altananetwork/sdk";
import { encodeFunctionData, erc20Abi } from "viem";

export const USDT = "0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e"; // USD₮ on Celo mainnet
export const APP_CODE = "celo_544a8f82d6ed"; // our Loops House attribution tag; Altana adds it to every transaction

let agent;
function refundAgent() {
  const { REFUND_SESSION, REFUND_SESSION_KEY } = process.env;
  if (!REFUND_SESSION || !REFUND_SESSION_KEY) return null;
  agent ??= {
    client: createClient({ chains: [CELO], appCode: APP_CODE, agentIdentity: false }),
    session: deserializeSession(JSON.parse(REFUND_SESSION), signerFromPrivateKey(REFUND_SESSION_KEY)),
  };
  return agent;
}

// What the session key may do, for the public page.
export function refundAgentInfo() {
  const a = refundAgent();
  if (!a) return null;
  const { walletAddress, publicKey, permissions, expiry } = a.session;
  const spend = (permissions.spend ?? []).map((s) => ({ ...s, limit: String(s.limit) }));
  return { walletAddress, publicKey, expiry, calls: permissions.calls, spend };
}

export async function refund(to, amount) {
  const a = refundAgent();
  if (!a) throw new Error("The refund agent has no session key yet");
  const data = encodeFunctionData({ abi: erc20Abi, functionName: "transfer", args: [to, BigInt(amount)] });
  // Fees in CELO, from the session's daily fee cap, so a refund never eats into the deposits it returns.
  const result = await a.client.execute({ session: a.session, calls: [{ to: USDT, data }], feeToken: NATIVE_TOKEN });
  if (result.status !== "CONFIRMED") {
    const error = new Error(`Refund ${result.status.toLowerCase()} (relay code ${result.statusCode ?? "none"})`);
    error.pending = result.status === "PENDING"; // may still land on chain, so it must not be retried
    throw error;
  }
  return result.transactionHash;
}
