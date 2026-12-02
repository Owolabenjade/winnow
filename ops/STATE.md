# STATE

Updated (UTC): 2026-12-02T14:50Z
Verified at commit: 41a41c3
Phase: dependencies verified except funding and hosting; tracer bullet next

Overwrite this file at every handoff and keep it under 60 lines. It describes the present only; history lives in git, DECISIONS and EVIDENCE. Every line under "Works now" cites an evidence ID.

## Works now
- No product code yet.
- The repo is public at https://github.com/Owolabenjade/winnow (E-005).
- Project wallet 0x75f074c6DD0FBEaef4F729Daa42f369B3A533AE2 exists, unfunded; its admin key sits in ~/.winnow/secrets.env, outside the repo (E-007, D-007).
- Our x402 facilitator API key passes auth, with 100 free mainnet settlements (E-008).
- Celo's x402 facilitator returns a correct 1 USD₮ challenge through @x402/express 2.33.0 (E-001, E-006).
- Self's registries and the judges' agent lookup answer on mainnet and Celo Sepolia (E-002, E-006).
- Our attribution tag encodes and decodes, also inside Altana's tag (E-006).

## Broken or known issues
- None recorded.

## In progress
- I-001 Verify critical dependencies (agent): left are the mock-passport agent (I-004), hosting (I-002) and funding (I-014).
- I-003 Human saves the project wallet in Loops House; agent wires the tag.
- I-007 Register the project on Loops House (human).

## Next action
1. Human: save 0x75f074c6DD0FBEaef4F729Daa42f369B3A533AE2 as the agent wallet in Loops House (I-003).
2. Human: send about 20 CELO to it, from the event faucet (browser wallet, then a transfer) or any wallet (I-014); yes or no to deploying on their Vercel account (I-002).
3. Agent: build the tracer bullet (I-002). Once the wallet is saved and funded, grant the refund agent's session (first tagged transaction) and check it with verifyTx.
4. Human: register the project (I-007), send the Oak message (I-005), install the Self app (I-004).

## Blockers and waiting on
- No mainnet transaction before the wallet is saved in Loops House (I-003, E-004).
- The first grant needs about 18.9 CELO (E-007).
- Demo step 3 needs a test-network agent from a mock passport (I-004).
- The Self track needs a real passport scan; declined for now (I-012, D-005).

## Open unknowns
- Hosting and storage: Vercel CLI is signed in on this PC; storage not chosen (I-002).
- Faucet amounts (I-014).
- The submission form's fields after step 1.
- Whether Oak Network's docs on a vercel.app domain are official.
