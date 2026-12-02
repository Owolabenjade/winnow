# RESEARCH
Checked (UTC): 2026-12-02    Event: Agents Open for Business (Loops House and Celo) https://www.loops.house/agents-open-for-business

Scores, prize math and competitor notes live in ops/private/research-notes.md.

## Event facts
| Fact | Value | Source | Read (UTC) |
|---|---|---|---|
| Deadline | Mon 7 Dec 2026, 09:00 GMT (10:00 WAT) | event page | 2026-12-02 |
| Bot review, round 2 | Fri 4 Dec 2026 | event page | 2026-12-02 |
| Winners | Fri 11 Dec 2026 | event page | 2026-12-02 |
| Prizes | $5K in total, paid in CELO | event page | 2026-12-02 |
| Tracks | A project may enter all four and win in up to two | event page | 2026-12-02 |
| Network | Celo mainnet only | rules | 2026-12-02 |
| Fresh code | Code written from 20 Nov | rules | 2026-12-02 |
| Eligibility | No country or region limit stated | rules | 2026-12-02 |
| Office hours | Thursdays 12:00 GMT | event page | 2026-12-02 |

## Rules and deliverables checklist
- [x] Public GitHub repo at registration (rules): https://github.com/Owolabenjade/winnow (E-005); registration pending (I-007)
- [ ] ERC-8004 identity; Self Agent ID recommended (rules)
- [ ] ERC-8021 attribution tag, @celo/attribution-tags, on every counted transaction; cannot be added later (rules)
- [ ] Independent users are wallets outside the team that we did not fund; sponsored gas is not a builder contribution (rules)
- [ ] Self track: agentId of an agent registered with Self Agent ID on mainnet; an x402 payment hash; the file and line of the SelfAgentVerifier check; demo with a verified agent paying and an unverified agent turned away; two agents of one person share one limit; public X post tagging @selfxyz and @Celo (verbatim in PLAN)
- [ ] Altana: agent acts from an Altana wallet on mainnet; a session key with a spend cap, allowlist or expiry shown in the demo; a revoke transaction stopping the agent (verbatim in PLAN)
- [ ] Altana XP is credited to the Altana wallet registered on the Keystore: put that address in the submission
- [ ] Submission form fields: UNKNOWN until the form is opened

## Rubric
- Self Agent ID and Agent Vault: integration 30%, innovation 30%, named user 25%, real use 15%.
- Stablecoin Corridors and Altana: execution, value proposition, tagged traction, named user with a real job, 25% each.

## Tracks and prizes
| Track | Prize | Places | Musts (verbatim) | Judged by | Our depth level |
|---|---|---|---|---|---|
| Self Agent ID | $700, $300 | 2 | in PLAN | Self (INFERRED) | L3: one limit shared by all of a person's agents, human-backed agents only, the deposit over x402 |
| Altana | $750 + 25,000 XP, $250 + 10,000 XP | 2 | in PLAN | Altana (INFERRED) | L2: refund agent under a session key, revoke in the demo |
| Stablecoin Corridors (Textile FX) | $1,000, $600, $400 | 3 | a tagged Textile conversion in a listed corridor; local-stablecoin payment to a recipient outside the team | Textile (INFERRED) | not entered |
| Agent Vault (Self) | $700, $300 | 2 | | Self (INFERRED) | not entered |

## Sponsor intent
- Self lists a "Know-Your-Agent Gateway": a gateway or x402 seller that serves, prices or rate-limits agents by whether a real, unique person stands behind them. Winnow applies that to one user and one job, bug-bounty intake. Self's demo tip: show the rejection.
- Self: testnet takes mock passports only and mainnet takes real ones; the verifier allows one agent per person by default (use .sybilLimit(0) while testing); verify the raw request body.
- Altana: session keys with a per-token spend cap, a contract allowlist and an expiry, recorded in the Keystore on Celo; one transaction revokes.
- The event's listed corridors are USD₮ with cNGN, IDRX, wARS, wBRL, wMXN and wCOP (event page). Textile also lists COPM, VGBP, VCHF and G$ on Celo, but the track names only those six. Textile's bank ramp is NGN only and runs on BSC and Base.
- Attribution (event FAQ, read 2026-12-02): the entry tag is issued at enrollment; x402 payments carry no tags yet, so x402 sellers register their PayTo address instead; the agent wallet saved in Loops House stays the same for the whole event.
- AskBots reviews every registered project on 24 Nov and 4 Dec, posted as GitHub issues on the repo (event page).

## Problems and the today test
| Problem | Who has it | What they do today | Why that fails (evidence) | What the sponsor tech changes | Verdict |
|---|---|---|---|---|---|
| AI-generated fake bug reports | Maintainers and security teams running bug bounties | Platform bans per account, AI-use disclosure, flags after 10 invalid reports, ending the bounty | curl ended its bounty in Jan 2026 after about 20% of reports were AI slop; HackerOne lets projects set no reputation threshold; a deposit was floated on the curl list; Bugcrowd and Immunefi limits are per account; crypto bounty slop rose in 2026 | One limit per person across all their wallets and agents (Self), a refundable deposit (x402), agents only with a human behind them | Pass: picked |
| Fraud in paid online surveys | Researchers recruiting through social media | CAPTCHA, honeypots, IP checks, panels | 21% same-device duplicates in a 2025 Nigerian study; 80% non-legitimate in a 2025 Australian study; a survey dropped at 95% bots (NORC); AI agents pass attention checks | One response per person per study, verified age and gender, no ID data kept | Pass: runner-up |
| Fake job applicants | Employers hiring remotely | ID-check software, used by over 40% of temp-staffing employers in one survey | Today's way works | Cheaper and more private only | Out |
| One free tier per person | AI and API startups | Cards, phone checks, fingerprinting | Another entry already counts free tiers per human | | Out: taken |
| Payouts, payroll, bills and gifting in Nigeria and Latin America | | Fintech and crypto apps | Solved today; about 20 entries already | | Out |
| Build checks for owners abroad; paying foreign SaaS; receiving international payments; referral abuse; supplier payments; pay-per-crawl | | A trusted relative, virtual dollar cards, Paystack and Raenest, BVN checks, exchanges, blocking crawlers | Today's way works or no buyer | | Out |
| Sybils in crypto grants | Grant programs | Human Passport | Solved | | Out |

## Past winners and patterns
- NOT_ENOUGH_INFO: winners of the earlier edition, Agents on Open Rails, were not studied.

## Saturation scan
| Candidate | Close matches (links) | Level | Angle |
|---|---|---|---|
| Winnow | ReportBond on Arc, Oct 2026 (github.com/clatsonhacks/reportbond): refundable USDC deposits on GitHub security reports. None of the 89 entries read for this event | Low | The same person across many wallets and agents shares one limit; agents get in only with a verified human behind them |

## Dependencies
See ops/DEPENDENCIES.md.

## Candidates and scores
Winnow 4.0, survey fraud 3.75 on the hackathon skill's weights. Arithmetic in ops/private/research-notes.md.

## Pick and rationale
Gate A, 2026-12-02: Winnow. Maintainers asked for exactly what no platform offers (a reputation threshold, a deposit), the Self track's musts are the product itself, and no entry in this event does it. First target users: web3 projects that already pay bounties in stablecoins, starting with Oak Network (self-run bounty for Celo mainnet contracts, $100 to $10,000 in USDC, reports by email).

## Kill list
Every row marked Out above, plus the survey-fraud runner-up. Also dropped earlier: agents hiring people for real-world checks (no named person needing the result) and Agent Vault for foreign checkout (Agent Vault charges the user's own card and moves no money).

## Open unknowns
| Question | Why it matters | How and when we resolve it |
|---|---|---|
| ERC-8004 registry address on Celo; does Self Agent ID registration count | Required for every entry | Read Self and Celo docs in I-001, before the tracer bullet |
| The Loops House attribution app code | Every counted transaction needs the tag from the first one | Human enrolls (I-003) before the first mainnet transaction |
| The submission form's fields | Deliverables checklist | Human opens the form by Sat 5 Dec |
| Will Oak Network list Winnow | Named user is 25% of the Self score | Outreach today (I-005), backups (I-006) |

## Sources
- Event page: https://www.loops.house/agents-open-for-business
- Textile FX docs: https://fx-docs.textilecredit.com/
- curl ends bounty: https://hackaday.com/2026/01/26/the-curl-project-drops-bug-bounties-due-to-ai-slop
- Stenberg, Death by a thousand slops: https://daniel.haxx.se/blog/2025/07/14/
- curl list on reputation thresholds: https://curl.se/mail/lib-2025-08/0009.html
- Bugcrowd policy changes: https://www.bugcrowd.com/blog/bugcrowd-policy-changes-to-address-ai-slop-submissions/
- Crypto bounty slop: https://cointelegraph.com/news/ai-crypto-bug-bounty-submissions-surge
- Immunefi bans: https://www.theblock.co/amp/post/240758/immunefi-chatgpt-generated-web3-bug-bounty-reports
- Survey fraud: https://surveyinsights.org/?p=20106, https://publichealth.jmir.org/2025/1/e76622, https://www.norc.org/content/dam/norc-org/pdf2026/cpss-research-brief-fraud-lit-review.pdf
- Staffing ID checks: https://www.staffingindustry.com/news/global-daily-news/ai-job-scams-push-employers-into-digital-identity-checks
- Oak Network bounty: https://docs-ccp-rotocol.vercel.app/docs/security/bug-bounty
- ReportBond: https://github.com/clatsonhacks/reportbond
