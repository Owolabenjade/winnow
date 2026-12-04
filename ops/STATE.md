# STATE

Updated (UTC): 2026-12-04T23:05Z
Verified at commit: c80c686
Phase: tracer bullet in progress (gates moved by D-009); next gate is the feature freeze, Sun 6 Dec 06:00Z

Overwrite this file at every handoff and keep it under 60 lines. It describes the present only; history lives in git, DECISIONS and EVIDENCE. Every line under "Works now" cites an evidence ID.

## Works now
- The intake is live at https://winnow-blush.vercel.app on Vercel with a private Blob store (E-009, D-008).
- An agent no human backs is turned away with 401 "Agent not verified on-chain" (E-009).
- The public list and program info answer, and team routes need the token (E-009).
- 4 unit tests pass: the per-person count, the public view without content, the refund rollback and 401s (E-009).
- Reporter agent A (#118, Self test network) passes the live gate and gets the 1 USD₮ deposit challenge (E-011); its key is in the secrets file as REPORTER_A_KEY.
- Reporter agent B (#119) is the same human as A in Self's registry and passes the live gate (E-012); key saved as REPORTER_B_KEY.
- Project wallet 0x75f074c6DD0FBEaef4F729Daa42f369B3A533AE2 exists, unfunded (E-007); the x402 key works (E-008).

## Broken or known issues
- The live page states the deposit and limit rules before either has run on the deployment (C-005, C-006).
- Bot review round 2 (Fri 4 Dec) is likely missed: the project is not registered (I-007).

## In progress
- I-002 Tracer bullet (agent): step 3 waits for a registered agent and USD₮ at it.
- I-003 Human saves the project wallet in Loops House.

## Next action
1. Human: buy about 30 CELO for the project wallet and 3 USD₮ for agent A (I-014); the faucets drip only 0.25 CELO and 0.1 USD₮ (E-013). The wallet is saved in Loops House (I-003).
4. Agent: run step 3 with `node scripts/report.mjs <site> REPORTER_A_KEY ...`, record the deposit hash, then step 4 with agent B.
5. Agent: after the wallet is saved and funded, run `node scripts/grant-refund-agent.mjs <site>` (the first tagged transaction), check it with verifyTx, and add REFUND_SESSION and REFUND_SESSION_KEY to Vercel; then steps 5 and 6.
6. Human: send the Oak message (I-005). The submission form needs the video and the mainnet hashes first: answers are drafted in ops/SUBMISSION.md (I-007).

## Blockers and waiting on
- No mainnet transaction before the wallet is saved in Loops House (I-003, E-004).
- The first grant needs about 23.9 CELO today (E-013), paid only in CELO.
- The Self track needs a real passport scan; declined for now (I-012, D-005).

## Open unknowns
- Whether execute on Celo ever returns PENDING in practice (the refund then stays "refunding" for a manual check).
- The submission form's fields after step 1.
