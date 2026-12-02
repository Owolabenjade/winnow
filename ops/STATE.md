# STATE

Updated (UTC): 2026-12-02T14:38Z
Verified at commit: 36a07c2
Phase: foundation done; dependency checks mostly done; tracer bullet next

Overwrite this file at every handoff and keep it under 60 lines. It describes the present only; history lives in git, DECISIONS and EVIDENCE. Every line under "Works now" cites an evidence ID.

## Works now
- No product code yet.
- The repo is public at https://github.com/Owolabenjade/winnow (E-005).
- Celo's x402 facilitator returns a correct 1 USD₮ challenge through @x402/express 2.33.0 (E-001, E-006).
- Self's registries answer on mainnet and Celo Sepolia, and so does the judges' agent lookup (E-002, E-006).
- Our attribution tag encodes and decodes, also inside Altana's tag (E-006).
- The ERC-8004 registries are deployed on Celo mainnet and Sepolia; Altana's Celo relay answers (E-006).

## Broken or known issues
- None recorded.

## In progress
- I-001 Verify critical dependencies (agent): left are the mock-passport agent (I-004), hosting (I-002) and the faucets (I-014).
- I-007 Register the project on Loops House (human).

## Next action
1. Human: register the project at https://www.loops.house/agents-open-for-business/playground/submit and stop at Review (I-007).
2. Human: yes or no to creating the project's Altana wallet (admin key kept outside the repo) and the x402 API key (I-003, I-013).
3. Agent: then hand over the wallet address for Loops House, and build the tracer bullet (I-002).
4. Human: send the Oak message (I-005); install the Self app (I-004).

## Blockers and waiting on
- No mainnet transaction before the PayTo and agent wallet is saved in Loops House (I-003, E-004).
- Settling an x402 payment needs the facilitator API key (I-013).
- Demo step 3 needs a test-network agent from a mock passport (I-004).
- The Self track needs a real passport scan; declined for now (I-012, D-005).

## Open unknowns
- Hosting and storage (I-002).
- Altana's Keystore registration fee in CELO: quote it before funding.
- Faucet amounts at app.faucetdrops.io (I-014).
- The submission form's fields after step 1.
- Whether Oak Network's docs on a vercel.app domain are official.
