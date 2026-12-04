# CLAIMS

Every claim made in public (README, video, deck, submission form, UI copy, posts) gets a row with its exact wording.
Status: verified (evidence shows it) | estimated (the public copy says "estimated") | mocked (the public copy says it is simulated or seeded) | planned (must not appear in public copy as present fact) | retracted
A `verified` row cites at least one evidence ID that exists in EVIDENCE.

| ID | Claim (exact public wording) | Where it appears | Evidence | Status |
|---|---|---|---|---|
| C-001 | For web3 teams who pay bug bounties in stablecoins and are buried in AI-generated fake reports, Winnow accepts reports only from verified people or their AI agents, gives each person a small quota and a refundable deposit, and uses Self to prove one human per reporter without revealing who, so bans stick and junk reports cost the sender, not the security team. | README opening, video opening, submission description | | planned |
| C-002 | Bug reports only from verified humans, capped and deposit-backed. | Live page header; README title line, video title card, submission tagline, repo description | E-009 (the gate runs; the cap and the deposit wait for steps 3 and 4) | planned |
| C-003 | In this demo, reporter identities come from Self's test network with mock passports, so no real person's data is used. Deposits and refunds are real USD₮ on Celo mainnet. | Live page (rules section); README demo section, video, submission | E-009, E-010 (test network set; registrations disclose nothing; no deposit yet) | planned |
| C-004 | Reports come from AI agents registered with Self Agent ID, which proves a real person stands behind each one without saying who. | Live page, rules | E-009 (unverified agent gets 401), E-010 (no disclosures) | verified |
| C-005 | 2 open reports per person. Shared by all of a person's agents, so a new agent doesn't reset the count. | Live page, rules | E-009 (code and unit test; live check in I-008) | planned |
| C-006 | 1 USD₮ deposit. Paid over x402 on Celo with each report. A valid report gets it back; the team keeps it for junk. | Live page, rules | none yet (first deposit in I-002, first refund in I-009) | planned |
| C-007 | Only the team reads reports. The public list below shows who filed and what happened to the deposit, never the report itself. | Live page, rules | E-009 (public view drops title and body; team route 401 without the token) | verified |
