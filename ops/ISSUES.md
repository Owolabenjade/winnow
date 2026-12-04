# ISSUES

Status: todo | doing | blocked | done | parked | cut
`done` requires an evidence ID. One `doing` item per owner. New ideas enter as `parked` and wait for a DECISION or a free slot.
If the team also uses GitHub Issues, put the GitHub number in the Title cell and keep this table as the index.

| ID | Title | Owner | Status | Milestone | Done when | Evidence |
|---|---|---|---|---|---|---|
| I-001 | Verify critical dependencies (hosting verified, E-009; left: mock-passport agent I-004, faucets I-014, both waiting on the human) | agent | blocked | M1 | Every critical row in DEPENDENCIES is verified with evidence | E-006, E-009 |
| I-002 | Tracer bullet: intake live at https://winnow-blush.vercel.app; step 2 runs there (E-009); step 3 waits for a registered agent (I-004), USD₮ at that agent and the saved wallet (I-003) | agent | doing | M1 | Smoke check passes on a public URL with a mainnet deposit transaction | E-009 |
| I-003 | Attribution: entry tag issued (E-004); project wallet 0x75f074c6DD0FBEaef4F729Daa42f369B3A533AE2 created (E-007, D-007). Human saves it in Loops House as the agent wallet (it is also the PayTo address); agent wires the tag (appCode) before the first counted transaction | human (save wallet), agent (wire) | doing | M1 | verifyTx decodes our tag on our first tagged transaction; wallet saved in Loops House | E-004, E-007 |
| I-004 | Reporter agents on Self's test network from a mock passport (no personal data). QR links for agents A and B are ready until 2026-12-05T09:40Z (E-010); the human generates a mock passport in the Self app (Settings, Manage ID documents, Generate Mock Document) and scans both | human | todo | M1 | The test-network agentIds read as human-backed through the SDK | E-010 |
| I-005 | Ask Oak Network to list Winnow as an optional route (draft in ops/private/outreach.md) | human | todo | M3 | Oak replies and the link is on their bounty page | |
| I-006 | Two backup named users with self-run stablecoin bounties | agent | todo | M3 | Two programs with a public contact recorded | |
| I-007 | Publish the repo on GitHub (done, E-005) and register it on Loops House at https://www.loops.house/agents-open-for-business/playground/submit, before the bot review on Fri 4 Dec | human (fill form) | doing | M1 | Public repo URL and Loops House project page | E-005 |
| I-008 | Per-person limit: a second agent of the same human is blocked. Code and unit test in (server.js checkQuota, E-009); demo needs agents A and B | agent | todo | M2 | Demo step 4 runs on mainnet | |
| I-009 | Team actions and refund agent: verdict route, refund.js, scripts/grant-refund-agent.mjs and revoke-refund-agent.mjs are in (E-009); the grant waits for the saved and funded wallet | agent | todo | M2 | Demo steps 5 and 6 run on mainnet | |
| I-010 | ERC-8004 identity for Winnow: Altana registers it after the first grant, named Winnow (scripts/grant-refund-agent.mjs) | agent | todo | M2 | Registry read shows Winnow's identity | |
| I-011 | Write ERC-8004 reputation for report outcomes | agent | parked | | | |
| I-012 | Decide on a real passport scan for the Self track (optional, D-005) | human | todo | M2 | A yes or no recorded in DECISIONS before the feature freeze | |
| I-013 | x402 facilitator API key from x402.celo.org (wallet sign-in, no gas; 100 free mainnet settlements) | agent | done | M1 | /settle accepts the key | E-008 |
| I-014 | Fund the project wallet with about 25 CELO (the first grant needs about 18.9, E-007; the rest pays refund fees), from the event faucet through the human's browser wallet or from any wallet. Send USD₮ to the demo agents: 2 to A (0xDD814D3099ba7AEAeD79865728758c109b2a2e41), 1 to B (0xF2231cDD6e799A2F6CA86D9f116036e890F5f619). The faucet is open until 7 Dec | human | todo | M1 | celoscan shows at least 19 CELO at the project wallet and USD₮ at agent A | |

## Notes
Add a `### I-00N` section only when an issue needs more than its row.
