# DEPENDENCIES

Fail closed: nothing goes on the critical path until its row here is `verified` with evidence.
Covers libraries, SDKs, APIs, models, chains and testnets, faucets, hosting, data sources, agent skills and MCP servers.
Status: verified | unverified | failed | dropped
Role: critical (the demo path breaks without it) | optional

| Dependency | Pinned version | Role | Verified (UTC) | Evidence | Status | Limits, keys, gotchas |
|---|---|---|---|---|---|---|
| Celo x402 facilitator, api.x402.celo.org | x402 v2 | critical | 2026-12-02T10:05Z | E-001 | verified | Settles USDC, USD₮ and USAT by EIP-3009 on eip155:42220. Fee gas + 0.3% (DERIVED, Celo x402 docs read 2026-12-02). No payment settled yet |
| USD₮ on Celo mainnet, 0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e | n/a | critical | 2026-12-02T10:05Z | E-001 | verified | Deposit token. Listed by the facilitator; hackathon faucet code in ops/private |
| Self Agent ID registry, Celo mainnet, 0xaC3DF9ABf80d0F5c020C06B04Cced27763355944 | n/a | critical | | E-002 | unverified | Deployed (E-002); no agent looked up yet. Judges check agents at agent-api.self.xyz/api/agent/info/42220/<agentId>. Mainnet takes real passports only; mock passports work on Celo Sepolia only (event page) |
| @selfxyz/agent-sdk | 0.3.1 | critical | | E-003 | unverified | SelfAgentVerifier allows one agent per person by default; use .sybilLimit(0) while testing; verify the raw request body (event page). Classes default to mainnet; pass network "testnet" for the test network (SDK README, read 2026-12-02). License BUSL-1.1. Not installed yet |
| Self test-network agent from a mock passport (Self app, no personal data) | n/a | critical | | | unverified | Registration needs a human to scan a QR in the Self app once (SDK README); the test network accepts mock passports only (event page). Owner: human (I-004) |
| A mainnet agent from a real passport scan | n/a | optional (Self track only) | | | unverified | Declined for the start phase (D-005); the human decides before the freeze (I-012) |
| ERC-8021 attribution tags, @celo/attribution-tags; entry tag celo_544a8f82d6ed | 0.7.0 (npm, not installed) | critical | | E-004 | unverified | Tag issued at enrollment (E-004); not yet used in a transaction. Every counted transaction needs it from the first one; it cannot be added later. x402 payments carry no tags yet: register the PayTo address in Loops House before the first payment (event FAQ). The agent wallet saved in Loops House must stay the same for the whole event. verifyTx decodes Altana relayed intents since PR #32 (23 Nov) (DERIVED) |
| ERC-8004 identity registry on Celo | | critical | | | unverified | Required for every entry. Address UNKNOWN; whether Self Agent ID registration counts is UNKNOWN |
| Altana SDK and wallet (sessions, revoke, Keystore) | | critical (Altana track) | | | unverified | grantSession, execute, revokeSession, fetchWithX402, appCode attribution (DERIVED, Altana docs read 2026-12-02) |
| x402 seller middleware for v2 | | critical | | | unverified | Package not chosen (I-002) |
| Hosting and storage | | critical | | | unverified | Not chosen (I-002) |
| Celo mainnet RPC, forno.celo.org | n/a | critical | 2026-12-02T10:05Z | E-002 | verified | Public endpoint; rate limits UNKNOWN |

## How to verify a dependency
1. Read the current official docs; note the URL and the date you read them.
2. Install the exact version you will use and pin it (lockfile, foundry.toml, requirements file).
3. Run the smallest real call against the real service, not a mock: one request, one transaction, one completion.
4. Record the command and its output as an EVIDENCE entry, then fill the row.
5. Write down what could stop you during the event: key approval time, quotas and rate limits, cost, faucet limits, region limits, breaking changes, missing features.
