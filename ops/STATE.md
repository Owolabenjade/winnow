# STATE

Updated (UTC): 2026-12-02T10:45Z
Verified at commit: none
Phase: foundation done; tracer bullet next

Overwrite this file at every handoff and keep it under 60 lines. It describes the present only; history lives in git, DECISIONS and EVIDENCE. Every line under "Works now" cites an evidence ID.

## Works now
- No product code yet.
- Celo's x402 facilitator is live and lists USD₮ on mainnet (E-001).
- The Self Agent ID registry contract is deployed on mainnet (E-002).
- @selfxyz/agent-sdk 0.3.1 is published (E-003).

## Broken or known issues
- None recorded.

## In progress
- I-001 Verify critical dependencies (agent).

## Next action
1. Agent: build plan and stack choice (I-002), then the tracer bullet: demo steps 2 and 3 on a public URL.
2. Human: install the Self app and scan the QR I prepare, using a mock passport on Self's test network; no personal data (I-004, D-005).
3. Human: enroll the project on Loops House and get the attribution app code (I-003).
4. Human: send the Oak Network message (I-005) and give the go to publish the repo (I-007).

## Blockers and waiting on
- No mainnet transaction may go out before the tag celo_544a8f82d6ed is wired and the PayTo address is saved in Loops House (I-003, E-004).
- Demo step 3 needs a test-network agent from a mock passport (I-004).
- The Self track needs a real passport scan; declined for now, decision before the freeze (I-012, D-005).

## Open unknowns
- ERC-8004 registry address on Celo, and whether Self Agent ID registration counts as the ERC-8004 identity.
- Which x402 v2 seller package to use; hosting and storage.
- Whether Oak Network's docs on a vercel.app domain are official.
- The submission form's fields.
