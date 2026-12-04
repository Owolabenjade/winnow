# ISSUES

Status: todo | doing | blocked | done | parked | cut
`done` requires an evidence ID. One `doing` item per owner. New ideas enter as `parked` and wait for a DECISION or a free slot.
If the team also uses GitHub Issues, put the GitHub number in the Title cell and keep this table as the index.

| ID | Title | Owner | Status | Milestone | Done when | Evidence |
|---|---|---|---|---|---|---|
| I-001 | Verify critical dependencies (all verified: hosting E-009, mock-passport agents E-011 and E-012, faucets E-013; funding itself is I-014) | agent | done | M1 | Every critical row in DEPENDENCIES is verified with evidence | E-006, E-009, E-011, E-012, E-013 |
| I-002 | Tracer bullet: intake live at https://winnow-blush.vercel.app; step 2 runs there (E-009); step 3 waits for a registered agent (I-004), USD₮ at that agent and the saved wallet (I-003) | agent | doing | M1 | Smoke check passes on a public URL with a mainnet deposit transaction | E-009 |
| I-003 | Attribution: entry tag issued (E-004); project wallet created (E-007, D-007) and saved in Loops House as the agent wallet (seen 2026-12-04 in the human's screenshot: "Agent wallet on file"); agent wires the tag (appCode) before the first counted transaction | human (save wallet), agent (wire) | doing | M1 | verifyTx decodes our tag on our first tagged transaction; wallet saved in Loops House | E-004, E-007 |
| I-004 | Reporter agents on Self's test network from a mock passport (no personal data): A is #118 and B is #119, same human, both pass the live gate (E-011, E-012) | human | done | M1 | The test-network agentIds read as human-backed through the SDK | E-011, E-012 |
| I-005 | Ask Oak Network to list Winnow as an optional route (draft in ops/private/outreach.md) | human | todo | M3 | Oak replies and the link is on their bounty page | |
| I-006 | Two backup named users with self-run stablecoin bounties | agent | todo | M3 | Two programs with a public contact recorded | |
| I-007 | Publish the repo on GitHub (done, E-005) and register it on Loops House at https://www.loops.house/agents-open-for-business/playground/submit, before the bot review on Fri 4 Dec | human (fill form) | doing | M1 | Public repo URL and Loops House project page | E-005 |
| I-008 | Per-person limit: a second agent of the same human is blocked. Code and unit test in (server.js checkQuota, E-009); demo needs agents A and B | agent | todo | M2 | Demo step 4 runs on mainnet | |
| I-009 | Team actions and refund agent: verdict route, refund.js, scripts/grant-refund-agent.mjs and revoke-refund-agent.mjs are in (E-009); the grant waits for the saved and funded wallet | agent | todo | M2 | Demo steps 5 and 6 run on mainnet | |
| I-010 | ERC-8004 identity for Winnow: Altana registers it after the first grant, named Winnow (scripts/grant-refund-agent.mjs) | agent | todo | M2 | Registry read shows Winnow's identity | |
| I-011 | Write ERC-8004 reputation for report outcomes | agent | parked | | | |
| I-012 | Decide on a real passport scan for the Self track (optional, D-005) | human | todo | M2 | A yes or no recorded in DECISIONS before the feature freeze | |
| I-013 | x402 facilitator API key from x402.celo.org (wallet sign-in, no gas; 100 free mainnet settlements) | agent | done | M1 | /settle accepts the key | E-008 |
| I-014 | Fund the demo from the human's Binance: buy CELO with 5 USDT (Binance's minimum order), withdraw 30 CELO to the project wallet on the CELO network, and 5 USDT to agent A (0xDD814D3099ba7AEAeD79865728758c109b2a2e41) on the CELO network (Binance's minimum there; contract 0x4806…3d5e, the same USD₮). The grant needs about 23.9 CELO today (E-013) | human | todo | M1 | celoscan shows at least 24 CELO at the project wallet and 2 USD₮ at agent A | E-013 |

| I-015 | Switch the live intake to real passports after the video (D-010): store each report's identity network so test-network agent links stay right, set SELF_NETWORK=mainnet on Vercel, redeploy, rerun the smoke check, update the page note and claim C-003 | agent | todo | M4 | The live site answers a test-network agent with 401 and /api/program shows selfNetwork mainnet | |

## Notes
Add a `### I-00N` section only when an issue needs more than its row.
