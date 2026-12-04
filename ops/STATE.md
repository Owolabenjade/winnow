# STATE

Updated (UTC): 2026-12-04T21:50Z
Verified at commit: c80c686
Phase: tracer bullet in progress (gates moved by D-009); next gate is the feature freeze, Sun 6 Dec 06:00Z

Overwrite this file at every handoff and keep it under 60 lines. It describes the present only; history lives in git, DECISIONS and EVIDENCE. Every line under "Works now" cites an evidence ID.

## Works now
- The intake is live at https://winnow-blush.vercel.app on Vercel with a private Blob store (E-009, D-008).
- An agent no human backs is turned away with 401 "Agent not verified on-chain" (E-009).
- The public list and program info answer, and team routes need the token (E-009).
- 4 unit tests pass: the per-person count, the public view without content, the refund rollback and 401s (E-009).
- QR links for two test-network reporter agents are ready until 2026-12-05T09:40Z, with no disclosures (E-010).
- Project wallet 0x75f074c6DD0FBEaef4F729Daa42f369B3A533AE2 exists, unfunded (E-007); the x402 key works (E-008).

## Broken or known issues
- Unproven on Vercel: whether the signed body reaches the verifier unchanged. The first verified agent will show it (E-009).
- The live page states the deposit and limit rules before either has run on the deployment (C-005, C-006).
- Bot review round 2 (Fri 4 Dec) is likely missed: the project is not registered (I-007).

## In progress
- I-002 Tracer bullet (agent): step 3 waits for a registered agent and USD₮ at it.
- I-003 Human saves the project wallet in Loops House.

## Next action
1. Human: save the wallet in Loops House (I-003); send about 25 CELO to it (I-014).
2. Human: in the Self app, generate a mock passport and scan both QR links (I-004). The background `register wait` jobs notice the scans; then export the keys into ~/.winnow/secrets.env as REPORTER_A_KEY and REPORTER_B_KEY without printing them.
3. Human: send 2 USD₮ to agent A and 1 to agent B (I-014).
4. Agent: run step 3 with `node scripts/report.mjs <site> REPORTER_A_KEY ...`, record the deposit hash, then step 4 with agent B.
5. Agent: after the wallet is saved and funded, run `node scripts/grant-refund-agent.mjs <site>` (the first tagged transaction), check it with verifyTx, and add REFUND_SESSION and REFUND_SESSION_KEY to Vercel; then steps 5 and 6.
6. Human: register the project (I-007); Oak message (I-005).

## Blockers and waiting on
- I-001 waits on the human: the mock-passport scan (I-004) and the faucet (I-014).
- No mainnet transaction before the wallet is saved in Loops House (I-003, E-004).
- The first grant needs about 18.9 CELO (E-007).
- The Self track needs a real passport scan; declined for now (I-012, D-005).

## Open unknowns
- Faucet amounts (I-014).
- Whether execute on Celo ever returns PENDING in practice (the refund then stays "refunding" for a manual check).
- The submission form's fields after step 1.
