# DECISIONS

Append only. To change a decision, add a new entry that supersedes it and mark the old one `superseded by D-00N`.

## D-001: Adopt the Foundation operating files
Date (UTC): 2026-12-02T10:30Z
Status: accepted
Context: The build is timeboxed and agents lose context between sessions.
Decision: The repository carries current truth in ops/, and every session follows the protocol in AGENTS.md.
Alternatives: Rely on chat history, or keep one notes file.
Consequences: Each session spends about 15 minutes on boot and handoff. Any agent can continue from the files.

## D-002: Gate A: build a per-person gate for bug-bounty reports
Date (UTC): 2026-12-02T10:20Z
Status: accepted (human pick)
Context: Problem-first research with the today test, first limited to Nigeria by an unstated assumption, then worldwide once the human pointed out the rules have no country limit. Two problems passed: AI-generated fake bug reports, and fraud in paid online surveys.
Decision: Build the bug-report gate (score 4.0 against 3.75). Aim first at web3 projects that already pay bounties in stablecoins, and run the gate on one named project's security page.
Alternatives: Survey fraud (respondents unlikely to scan a passport for a small reward; ID-checked panels exist); the kill list in ops/RESEARCH.md.
Consequences: First named-user target is Oak Network; the main risk is thin real traffic this week, since security reports are rare.

## D-003: Gate B: thesis and the name Winnow
Date (UTC): 2026-12-02T10:30Z
Status: accepted (human lock)
Context: The thesis becomes C-001. Names were checked on npm, GitHub and the web.
Decision: Thesis as in PLAN; the name is Winnow (to separate grain from chaff).
Alternatives: BugBond (a bug-bounty protocol on GenLayer uses it), ReportBond (an Arc project already does deposit-backed reports), Goodfaith (a bug-bounty scope tool), Anteroom (a crypto trading terminal), Earnest (generic, a US fintech brand), SlopStop (taken on npm).
Consequences: The bare npm name "winnow" is taken by an unrelated library, so any package needs a scoped name. The demo must show the per-person limit, since deposits alone already exist in ReportBond.

## D-004: Tracks: Self Agent ID main, Altana partner
Date (UTC): 2026-12-02T10:30Z
Status: superseded by D-005
Context: The event allows up to two winning tracks per project. The hackathon skill drops prizes whose requirements sit outside the demo path.
Decision: Enter Self Agent ID (demo steps 2 to 4) and Altana (steps 5 and 6).
Alternatives: Stablecoin Corridors (would need local-currency bounty payouts, outside the demo path); Agent Vault (no use for stored logins or cards here).
Consequences: Demo needs a mainnet agentId, an x402 deposit hash, a session key and a revoke transaction.

## D-005: No personal data in the start phase; the Self track becomes conditional
Date (UTC): 2026-12-02T10:50Z
Status: accepted (human instruction)
Context: The human will not use critical personal information, theirs or a third party's, at this start phase. The Self track requires an agent registered with Self Agent ID on Celo mainnet, and mainnet takes real passports only; Self's test network takes mock passports only (event page).
Decision: Identity runs on Self's test network with a mock passport, so no real person's data is used. Money runs on Celo mainnet: x402 deposits, the Altana refund agent and the revoke. Altana is the main track. The Self track is entered only if the human opts in to a real passport scan before the feature freeze; switching the verifier to mainnet is a network setting.
Alternatives: A real scan now (declined); a third party's passport (declined); dropping Self (would remove the product's core).
Consequences: Public copy states that identities in the demo come from Self's test network with a mock passport (C-003). If the Self track stays out, the second track slot is open; Stablecoin Corridors would need bounty payouts in local stablecoins, which is a separate decision. Real reporters on a live program would verify on their own phones; Winnow receives only the proof.

## D-006: x402 seller package and the verifier's sybil setting
Date (UTC): 2026-12-02T14:38Z
Status: accepted (agent, within I-001)
Context: The deposit needs an x402 seller package, and the per-person limit needs the human's nullifier from Self's verifier.
Decision: Use @x402/express 2.33.0 with Celo's hosted facilitator, as Celo's x402 docs show. Run SelfAgentVerifier with a small sybil limit (3 agents per person), not 0.
Alternatives: @altananetwork/x402-server 0.4.0 (settles by itself, so payments would skip Celo's facilitator, which the Self track asks for); sybilLimit(0) as the event page suggests for testing (the verifier then returns nullifier 0, which removes the per-person limit).
Consequences: The server needs a facilitator API key (I-013). One person can back at most 3 agents at Winnow; all of them share one report quota.

## D-007: One project wallet for every role
Date (UTC): 2026-12-02T14:47Z
Status: accepted (the human said yes to creating the wallet and the API key; the agent chose the layout)
Context: Loops House ties the score to one agent wallet for the whole event; x402 settlements carry no tag, so the PayTo address is what counts them; the x402 dashboard needs a wallet signature; Altana XP goes to the wallet registered on the Keystore.
Decision: One Altana wallet, 0x75f074c6DD0FBEaef4F729Daa42f369B3A533AE2, is the Loops House agent wallet, the x402 PayTo address, the refund agent's wallet with its ERC-8004 identity, and the x402 facilitator account. Its admin key lives in ~/.winnow/secrets.env, outside the repo; the server will hold only a session key.
Alternatives: a separate key for the facilitator account (one more secret, no gain); the human's own browser wallet (mixes personal funds with the project and needs their signature each time).
Consequences: The admin key never goes to the server or the repo. Losing this PC loses the key; the wallet will hold a few dollars. The first grant needs about 20 CELO (E-007).

## D-008: Host on Vercel with a private Vercel Blob store
Date (UTC): 2026-12-04T21:42Z
Status: accepted (the human said yes to Vercel on 2026-12-04; the agent chose the details)
Context: I-002 needs a public URL and a place to keep reports. The Vercel CLI on this PC is signed in to the human's account.
Decision: One Express app (server.js) on Vercel's zero-config Express support, Node 22.x.
- Storage: reports live in one private JSON blob in the store winnow-reports. Every write names the ETag it read, so concurrent writes retry instead of overwriting each other.
- Deploys: the GitHub repo is connected, so a push to main redeploys production.
- Root URL: it redirects to /index.html, because Vercel sends rewrites to the function and ignores express.static.
- Self's SDK: it is imported after @noble/ed25519 is seeded into the require cache, because Vercel's module loader cannot require() an ES module.
- Status code: the verifier's own Express middleware answers unverified agents with 401, so PLAN step 2 now says 401, not 403.
Alternatives:
- Railway, Fly or Render: CLIs not installed, and each needs a new account.
- A database from the Vercel Marketplace: a third-party account to create.
- One blob per event: more reads per request.
- Bundling the server with esbuild: a build step. Kept as the fallback if the cache seeding breaks.
Consequences:
- Every request reads the whole report file. That is fine for a demo; past a few hundred reports, use a database.
- Production URL: https://winnow-blush.vercel.app.
- Vercel holds X402_API_KEY, TEAM_TOKEN and the Blob token. The refund session joins after the first grant (I-009).

## D-009: Gates move by about a day
Date (UTC): 2026-12-04T21:42Z
Status: accepted (agent; proposed to the human at 21:09Z, who replied with the next steps and no objection)
Context: No session ran between 2026-12-02T14:50Z and 2026-12-04T21:09Z, so the tracer bullet gate (Thu 3 Dec 12:00Z) passed with no code, and the freeze gate was 12 hours away.
Decision: Feature freeze Sun 6 Dec 06:00Z, video recorded Sun 6 Dec 15:00Z, submitted Sun 6 Dec 21:00Z. The organizer's deadline stays Mon 7 Dec 09:00Z.
Alternatives: keep the gates (no time left to build); submit at the deadline (no buffer).
Consequences: 12 hours of buffer instead of 24. The bot review on Fri 4 Dec is likely missed, because the project is not registered yet (I-007).

## D-010: After the video, the live intake switches to real passports
Date (UTC): 2026-12-04T23:25Z
Status: accepted (human request; the agent set the timing)
Context: The human wants reviewers to judge Winnow running on real passports once the mock-passport demo is recorded. D-005 kept identity on Self's test network with mock passports for the build.
Decision: After the video gate, set SELF_NETWORK=mainnet on Vercel and redeploy. From then on, only agents registered with a real passport on Celo mainnet get in. Reports already filed keep their test-network agent IDs, so each report records the identity network it was checked on (I-015).
Alternatives: keep the test network (reviewers can't see real-passport behavior); accept both networks (mock identities would weaken the per-person limit on the same deployment).
Consequences: The demo agents (#118, #119) stop working on the live site; the video carries the full flow. A reviewer who wants to try it live needs their own real-passport agent and 1 USD₮. The Self track still needs our own mainnet agentId, which only a team member's real scan can give (I-012).
