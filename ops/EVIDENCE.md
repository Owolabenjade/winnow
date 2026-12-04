# EVIDENCE

Each entry records a check that actually ran. If it did not run, it is not evidence: write it as a proposed check in ISSUES instead.

Format (copy for each entry, numbering upward):

    ## E-001: <what was checked>
    Date (UTC): 2026-01-01T12:00Z
    Commit: abc1234
    Environment: OS, browser or device, network, chain or model and version
    Method: exact command, steps or URL
    Result: what you observed: output, numbers, links, screenshot path
    Label: OBSERVED or DERIVED
    Limits: what this does not show

## Entries

## E-001: Celo x402 facilitator is live and lists USD₮ on Celo mainnet
Date (UTC): 2026-12-02T10:05Z (approximate)
Commit: none (before the first commit)
Environment: Windows 11, curl in Git Bash, public internet
Method: `curl -s https://api.x402.celo.org/supported`
Result: x402Version 2, scheme exact, network eip155:42220. supportedAssets include USDC 0xcebA9300f2b948710d2653dD7B07f33A8B32118C, USDT 0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e and USAT 0xD2ab3C9A02DBBAB236BfEC45D1d755DF4267F771, all assetTransferMethod eip3009, plus wARS (output read to 900 characters)
Label: OBSERVED
Limits: no payment was settled; the seller-side package is not chosen

## E-002: Self Agent ID registry contract is deployed on Celo mainnet
Date (UTC): 2026-12-02T10:05Z (approximate)
Commit: none (before the first commit)
Environment: Windows 11, curl to https://forno.celo.org
Method: JSON-RPC `eth_getCode` for 0xaC3DF9ABf80d0F5c020C06B04Cced27763355944 at latest
Result: 135 bytes of runtime code
Label: OBSERVED
Limits: the small size suggests a proxy (INFERRED); no verifier call ran and no agent was looked up

## E-003: @selfxyz/agent-sdk version on npm
Date (UTC): 2026-12-02T10:05Z (approximate)
Commit: none (before the first commit)
Environment: Windows 11, npm on Node 22
Method: `npm view @selfxyz/agent-sdk version time.modified`
Result: version 0.3.1, time.modified 2026-11-30T13:31:00.359Z
Label: OBSERVED
Limits: not installed or run

## E-004: Loops House entry attribution tag is issued
Date (UTC): 2026-12-02T11:20Z (approximate)
Commit: 05aa140
Environment: the human's Chrome, signed in to Loops House
Method: Event page, Enter Hackathon Space, then the "Celo · Add wallet" panel on the playground
Result: "Required for this event · Celo mainnet · your entry" shows the tag celo_544a8f82d6ed; the panel also asks for the agent wallet ("Keep the same one for the whole event: your score is tied to it"), not yet saved
Label: OBSERVED
Limits: the tag has not been used in a transaction or checked with verifyTx

## E-005: The repository is public on GitHub
Date (UTC): 2026-12-02T14:27Z
Commit: 36a07c2
Environment: Windows 11, git in Git Bash, GitHub REST API through curl
Method: `git push -u origin main` to https://github.com/Owolabenjade/winnow, then GET /repos/Owolabenjade/winnow and /repos/Owolabenjade/winnow/commits?per_page=3
Result: visibility public; commits 36a07c2, 05aa140 and cdca26e by Owolabenjade; ops/ files listed; a scan of tracked files for private data found nothing
Label: OBSERVED
Limits: the project is not registered on Loops House yet, so the review bot does not see it

## E-006: Live read-only checks of the sponsor SDKs and services
Date (UTC): 2026-12-02T14:35Z
Commit: 36a07c2 (no app code; the probe ran in a scratch folder)
Environment: Windows 11, Node 22.20.0; @altananetwork/sdk 1.2.0, @selfxyz/agent-sdk 0.3.1, @celo/attribution-tags 0.7.0, @x402/express, core, evm and fetch 2.33.0, express 5.3.0, viem 2.58.8; forno.celo.org and forno.celo-sepolia.celo-testnet.org
Method: one probe script: toDataSuffix and fromDataSuffix on celo_544a8f82d6ed; Altana attributionCodes and attributionTag with appCode celo_544a8f82d6ed, decoded with fromDataSuffix; selfProofProvider() and hasHumanProof(1) on both Self registries; Altana createClient({ chains: [CELO] }).feeCurrencies(); an Express server with paymentMiddleware for POST /reports at 1 USD₮ on eip155:42220 through https://api.x402.celo.org, called without payment. Also eth_getCode on the ERC-8004 registries, GET agent-api.self.xyz/api/agent/info/{42220,11142220}/1 and GET api.x402.celo.org/api/config
Result: our suffix 0x63656c6f5f353434613866383264366564110080218021802180218021802180218021 decodes to codes ["celo_544a8f82d6ed"], schema 0; Altana's tag decodes to ["altana","celo_544a8f82d6ed"]. Self proof providers 0x5E61c3051Bf4115F90AacEAE6212bc419f8aBB6c (Sepolia) and 0x4b036aFD959B457A208F676cf44Ea3ef73Ea3E3d (mainnet); agent 1 has a human proof on both. Altana's Celo relay lists CELO, EURm, USAT, USDC and more as fee tokens. The unpaid request returned 402 with x402Version 2, amount 1000000, asset USD₮, extra Tether USD / 1. The ERC-8004 identity and reputation registries return 130 bytes of code on mainnet (0x8004A169…, 0x8004BAa1…) and Sepolia (0x8004A818…, 0x8004B663…); Altana's ERC8004_ADDRESSES[42220] is 0x8004A169…. The Self agent API answers for both chains. Facilitator free credits: 100 on mainnet, 1,000 on testnet
Label: OBSERVED
Limits: no transaction sent, no payment settled, no wallet or agent created; the fee-token list was read to 600 characters, so USD₮ in it is not confirmed

## E-007: The project wallet exists and its first action is quoted
Date (UTC): 2026-12-02T14:45Z
Commit: 41a41c3 (the scripts ran in a scratch folder)
Environment: Windows 11, Node 22.20.0, @altananetwork/sdk 1.2.0, viem 2.58.8, relay.altana.network, Celo mainnet
Method: generatePrivateKey() written to ~/.winnow/secrets.env (outside the repo) before use; createClient({ chains: [CELO] }).createWallet({ signer }) twice; privateKeyToAccount(key).address; client.quoteGrantSession for a refund-agent session (calls to USD₮ only, spend cap 5 USD₮ a day, expiry 5 days), which signs and sends nothing
Result: wallet 0x75f074c6DD0FBEaef4F729Daa42f369B3A533AE2, the same on re-create and equal to the admin key's address. Quote: account line value 9438819289514329843 wei (the 9.44 CELO registration fee, charged twice on a first grant); relay message "needs about 18.877638 CELO, you have 0 CELO"; complete false
Label: OBSERVED
Limits: nothing on chain yet; the relay fee on top is not itemized; the key exists only on this PC, with no backup

## E-008: The x402 facilitator API key works for the project wallet
Date (UTC): 2026-12-02T14:44Z
Commit: 41a41c3
Environment: Windows 11, Node 22.20.0, viem 2.58.8; x402.celo.org dashboard API and api.x402.celo.org
Method: GET x402.celo.org/api/keys/github/start (answer github_gate_disabled, "This deployment does not require GitHub"); GET /api/keys/nonce; the dashboard's sign-in message signed with the project wallet's key (personal_sign, no gas); POST /api/keys; the key saved to the secrets file without printing it. Then POST api.x402.celo.org/settle with body {} without and with the key, and GET /api/account for the wallet
Result: mainnetGrant "granted", balances 100 settlements on mainnet and 1,000 on testnet. /settle without the key: 401 "Missing X-API-Key"; with it: 400 "The request names no asset" (authenticated, nothing settled). The account exists with the same balances
Label: OBSERVED
Limits: no real settlement yet

## E-009: Winnow runs on a public URL, and an unverified agent is turned away
Date (UTC): 2026-12-04T21:42Z
Commit: c80c686 (the Vercel production deployment built from the push)
Environment: Vercel, Express zero-config on the nodejs22.x runtime, private Blob store winnow-reports; local Windows 11, Node 22.20.0
Method: `npm test` (4 tests). `vercel link`, `vercel blob create-store winnow-reports --access private`, `vercel env add` for X402_API_KEY and TEAM_TOKEN (values piped from ~/.winnow/secrets.env, never printed), `vercel deploy --prod`, then `git push`. Against https://winnow-blush.vercel.app: GET / with redirects followed, GET /api/program, GET /api/reports, GET /api/team/reports without a token, and `node scripts/report.mjs <site> --unverified ...`, which signs with a fresh key that no human backs
Result: 4 tests pass. The first deploys failed on every route with ERR_REQUIRE_ESM: Vercel's module loader cannot require() @noble/ed25519, which @selfxyz/agent-sdk requires. It failed on nodejs26.x and again on nodejs22.x; seeding the require cache with the ES module before importing the SDK fixed it. Now: the page answers 200 at /index.html; /api/program answers 200 with payTo 0x75f0…3AE2, deposit 1000000, openLimit 2, selfNetwork testnet and refundAgent null; /api/reports answers 200 with []; the team route answers 401; the unverified agent gets 401 {"error":"Agent not verified on-chain"}
Label: OBSERVED
Limits: the verifier recovers the signer from the signature and does not compare it with a claimed address. This 401 therefore does not prove that the signed body reaches the verifier unchanged on Vercel; only a verified agent will. The 402 and deposit path has not run on the deployment

## E-010: Two test-network agent registrations wait for a mock-passport scan
Date (UTC): 2026-12-04T21:40Z
Commit: c80c686
Environment: self-agent CLI from @selfxyz/agent-sdk 0.3.1; Celo Sepolia registry 0x043DaCac8b0771DD5b444bCC88f2f8BBDBEdd379
Method: `self-agent register init --mode wallet-free --network testnet --ttl-minutes 720`, run twice with session files in .self/ (gitignored), then `register open` for each; decoded each QR link's payload
Result: agent A 0xDD814D3099ba7AEAeD79865728758c109b2a2e41 and agent B 0xF2231cDD6e799A2F6CA86D9f116036e890F5f619. Every disclosure is off: minimumAge 0, and ofac, nationality, name, date_of_birth, gender and issuing_state false. Endpoint staging_celo. Links valid until 2026-12-05T09:40Z. `register wait` runs in the background for both
Label: OBSERVED
Limits: nothing is registered until the human scans; the agent keys exist only in .self/ on this PC

## E-011: A Self-verified test agent passes the gate on the live site and gets the deposit challenge
Date (UTC): 2026-12-04T22:46Z
Commit: c80c686 (live deployment)
Environment: Self app with a mock document; Celo Sepolia registry; https://winnow-blush.vercel.app
Method: the human scanned agent A's QR link with a mock passport; the background `self-agent register wait` returned; `register export --out-key` wrote the key, which a script moved into ~/.winnow/secrets.env as REPORTER_A_KEY without printing it. GET agent-api.self.xyz/api/agent/info/11142220/118. Then one POST /api/reports signed with SelfAgent.fetch and no x402 wrapper, so no payment could be attached
Result: stage onchain_verified, agentId 118, address 0xDD814D3099ba7AEAeD79865728758c109b2a2e41. The Self API shows isVerified true, hasHumanProof true, strength "passport", proof valid until 2027-12-04, credentials nationality null, olderThan 0, ofac all false. The live site answered 402 with exact, eip155:42220, amount 1000000, asset USD₮ and payTo 0x75f0…3AE2. So the Self signature checks out on Vercel with the body intact, the per-person count passes, and the deposit route answers
Label: OBSERVED
Limits: no deposit paid yet: agent A holds no USD₮, and the wallet is not yet saved in Loops House (I-003); agent B is not registered yet

## E-012: Agent B is registered by the same person, and the registry links both agents
Date (UTC): 2026-12-04T22:52Z
Commit: b7222b7 (live deployment at c80c686)
Environment: Celo Sepolia registry 0x043DaCac8b0771DD5b444bCC88f2f8BBDBEdd379 through forno; https://winnow-blush.vercel.app
Method: the human scanned agent B's QR link with the same mock passport; `register wait` returned; the key went into the secrets file as REPORTER_B_KEY without printing. Registry reads: getHumanNullifier(118) and getHumanNullifier(119), sameHuman(118, 119), getAgentCountForHuman(nullifier). Then one unpaid POST /api/reports signed by agent B
Result: agent B is #119, address 0xF2231cDD6e799A2F6CA86D9f116036e890F5f619, stage onchain_verified. Both agents have the same nullifier, sameHuman returns true, and the human has 2 agents, within the verifier's limit of 3. The live site answered agent B with 402 and the deposit challenge
Label: OBSERVED
Limits: the shared two-report limit itself runs only once agent A has two open reports, which needs USD₮ at agent A (I-008)

## E-013: The event faucets drip too little for the grant and the deposits; today's grant quote
Date (UTC): 2026-12-04T23:03Z
Commit: bf60238
Environment: app.faucetdrops.io in the human's Chrome (read only: no code entered, nothing claimed); @altananetwork/sdk 1.2.0 quoteGrantSession, which signs and sends nothing; api.coingecko.com simple price
Method: opened the two event faucets from the Celo faucet list and read their pages; quoted the refund agent's grant with the exact permissions in scripts/grant-refund-agent.mjs; read the CELO and USD₮ prices
Result: "Celo Agentic Hackathons - CELO" (app.faucetdrops.io/faucet/celo-agentic-hackathons-celo-3585) drips 0.25 CELO per wallet; "Celo Agentic Hackathons - USDT" (…/celo-agentic-hackathons-usdt-c654) drips 0.1 USD₮. Both use a drop code entered on the faucet page, then the "Drip Tokens" button, and end about 2 days 10 hours after this check. The grant quote: "needs about 23.882401 CELO", two Keystore registrations at 11.94 CELO each, oracle-priced in USD and paid only in CELO (Altana docs). CELO 0.0459 USD (₦62.34); USD₮ 0.9989 USD (₦1,355.97)
Label: OBSERVED
Limits: the fee moves with the CELO price; the faucets' per-wallet claim rules were read from the page, not tested
