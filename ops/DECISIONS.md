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
