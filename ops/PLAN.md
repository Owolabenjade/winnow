# PLAN

Project: Winnow
Thesis: For web3 teams who pay bug bounties in stablecoins and are buried in AI-generated fake reports, Winnow accepts reports only from verified people or their AI agents, gives each person a small quota and a refundable deposit, and uses Self to prove one human per reporter without revealing who, so bans stick and junk reports cost the sender, not the security team.
Tagline: Bug reports only from verified humans, capped and deposit-backed.
Timebox: hackathon
Deadline and gates: see ops/CLOCK.md

Change this plan only through a DECISION entry. Keep it to one screen.

## Demo path
The single flow that must work every time. Everything else is optional.
1. A security team's bug-bounty page links to its Winnow intake (first target: Oak Network). The intake states the rules: a verified person or a human-backed agent, 2 open reports per person, a 1 USD₮ deposit refunded when the report is valid.
2. An AI agent with no verified human behind it submits a report and is turned away (HTTP 401 with the reason, D-008).
3. A reporter's agent registered with Self Agent ID submits. Winnow checks the human proof with SelfAgentVerifier, answers 402, and the agent pays the deposit over x402 through Celo's facilitator, attribution-tagged. The report is accepted and only the team can read it. Until the human opts in to a real passport scan (D-005), the agent is registered on Self's test network with a mock passport.
4. The same person files again from a second agent and is blocked: both agents share one per-person limit.
5. The team marks one report valid and one junk. Winnow's refund agent returns the valid deposit from an Altana wallet under a session key (spend cap, allowlist, expiry); the junk deposit stays.
6. The team revokes the refund agent's session key in one transaction; the next refund attempt is stopped.

## Milestones
| ID | Milestone | Done when (observable) | Gate | Status |
|---|---|---|---|---|
| M1 | Tracer bullet | Steps 2 and 3 on a public URL: an unverified agent gets 401; a Self-verified agent (test network, mock passport) gets 402, pays 1 USD₮ on Celo mainnet with the attribution tag, and its report is stored; smoke check passes | Tracer bullet | doing |
| M2 | Core | Steps 4 to 6 work on mainnet; Winnow has an ERC-8004 identity | Feature freeze | todo |
| M3 | Hardened | A named team outside ours links Winnow from its bounty page; at least one deposit from a wallet outside the team; loading, empty and error states on the demo path | Video recorded | todo |
| M4 | Shipped | README, video, X post and submission done; pre-submission checks pass; platform shows submitted | Submitted | todo |

Status: todo | doing | done | cut

## Targeted tracks and prizes
Rules for every entry (event page, read 2026-12-02): Celo mainnet only; ERC-8004 identity; ERC-8021 attribution tag on every counted transaction, which cannot be added later; public GitHub repo at registration; code written from 20 Nov.

| Track or prize | Requirement (verbatim, with source) | Where we meet it | Status |
|---|---|---|---|
| Self Agent ID: $700 / $300 | "Agent registered with Self Agent ID on Celo mainnet; submit its agentId" · "At least one x402 payment through Celo's native facilitator (submit the hash)" · "Identity changes what the product does: the service checks the human proof with SelfAgentVerifier or a registry read before it serves, pays or limits an agent; link the file and line" · "The demo shows a verified agent paying or getting paid and an unverified agent turned away; if you limit anything per person, two agents from the same person share one limit" · "ERC-8004 identity" · "Public X post from a team member with what you built, a demo clip and the repo link, tagging @selfxyz and @Celo" (loops.house/agents-open-for-business, Self tab, read 2026-12-02T05:32Z) | Steps 2 to 4; the deposit is the x402 payment; X post in M4 | conditional: needs a mainnet agent from a real passport scan (D-005) |
| Altana: $750 + 25,000 XP / $250 + 10,000 XP | "Agent acts from an Altana wallet on Celo mainnet" · "At least one session key with a spend cap, contract allowlist, or expiry, shown in the demo" · "The demo shows a revoke transaction and the agent being stopped" · "ERC-8004 identity" (same page, Altana tab, read 2026-12-02T05:32Z) | Steps 5 and 6 | todo |

## Out of scope
- Integrations with HackerOne, Immunefi or Bugcrowd
- Pull-request and issue spam (the same gate, later)
- AI triage of report content
- Paying bounties, and payouts in local currencies (Stablecoin Corridors track)
- Agent Vault track
- More than one program in the demo; reporter profiles; ERC-8004 reputation writes (parked)
