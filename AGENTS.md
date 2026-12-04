# Winnow: agent guide

For web3 teams who pay bug bounties in stablecoins and are buried in AI-generated fake reports, Winnow accepts reports only from verified people or their AI agents, gives each person a small quota and a refundable deposit, and uses Self to prove one human per reporter without revealing who, so bans stick and junk reports cost the sender, not the security team.

This repository is the project's memory; chat history is not. Every session starts from these files and ends by updating them, so any agent can pick up the work in a fresh session.

## Session protocol

**Boot** (about 5 minutes)
1. Get the real time from the system (`date -u`) and read `ops/CLOCK.md`: time left, current phase, next gate.
2. Read `ops/STATE.md`, the current milestone in `ops/PLAN.md`, and `ops/ISSUES.md`.
3. Check reality: `git status`, `git log --oneline -10`, and the smoke check below. If STATE disagrees with what you observe, sync the docs before building.
4. Take your `doing` issue, or the top `todo` in the current milestone. Before editing, state the issue ID, its done-when, your time budget, and what is out of scope.

**Work**
- One issue at a time, small commits.
- A choice between real alternatives: add it to `ops/DECISIONS.md`.
- Anything verified: add it to `ops/EVIDENCE.md` with method, result and limits.
- Public wording (README, UI copy, video script, submission form): update `ops/CLAIMS.md`.
- A new dependency or tool: verify it and add it to `ops/DEPENDENCIES.md` before it goes on the critical path.
- New ideas: add them to `ops/ISSUES.md` as `parked`. Do not build them now.

**Handoff** (reserve the last 10 minutes)
1. Run the smoke check and the tests you touched; record the results, failures included, in EVIDENCE.
2. Overwrite `ops/STATE.md`; update ISSUES, PLAN and the session log in CLOCK.
3. Run the foundation check if the skill is installed (`foundation.mjs check`); fix or record what it reports.
4. Commit `chore(ops): handoff: <summary>` and push.
5. Report in five lines: done (with evidence IDs), broken, next action, blockers, time to the next gate.

## Truth rules

- Authority, highest first: running code and executed checks, git history, `ops/` files, memory or chat. When they disagree, fix the docs to match reality.
- Label what you report: OBSERVED (you ran or saw it), DERIVED (read in source or docs), INFERRED (hypothesis or estimate), UNKNOWN. Write NOT_ENOUGH_INFO instead of guessing.
- Never report a check, measurement or result that did not run. A retry that passed is not a root cause.
- No public claim without a row in `ops/CLAIMS.md` that is verified or honestly labeled.
- Changing the plan takes a DECISION entry. After the feature freeze gate: fixes, states, polish and docs only.
- Never commit secrets: `.env` stays untracked and `.env.example` lists the variables.

## Commands

| Purpose | Command |
|---|---|
| Install | `npm install` (Node 22) |
| Run locally | `npm start` serves http://localhost:3000 with reports in memory; `node --env-file=.env.local server.js` after `vercel env pull` uses the real Blob store |
| Smoke check (demo path) | `node scripts/report.mjs https://winnow-blush.vercel.app --unverified "Title" "Body of at least 20 characters"` must print 401; with a verified agent's key name (saved in ~/.winnow/secrets.env) it prints 201 and the deposit transaction |
| Tests | `npm test` |
| Deploy | `git push` (Vercel builds main), or `vercel deploy --prod` |
| Refund agent (admin PC only) | `node scripts/grant-refund-agent.mjs <site>` grants the session key; `node scripts/revoke-refund-agent.mjs` revokes it |

## Where things live

| Path | Holds |
|---|---|
| `ops/STATE.md` | Current truth, overwritten at each handoff |
| `ops/PLAN.md` | Thesis, demo path, milestones, targeted prizes, out of scope |
| `ops/ISSUES.md` | Work items with owner, status and evidence |
| `ops/DECISIONS.md` | Append-only decision log |
| `ops/EVIDENCE.md` | Records of checks that ran |
| `ops/CLAIMS.md` | Public claims and their evidence |
| `ops/DEPENDENCIES.md` | Verified dependency facts |
| `ops/CLOCK.md` | Deadline, gates, session log |
| `ops/private/` | Gitignored notes that must not be public |
| `ops/RESEARCH.md` | Event facts, rules, the today test, saturation, pick and kill list |
| `server.js` | Intake: Self verification, per-person limit, x402 deposit, team verdicts |
| `store.js` | Reports in one private Vercel Blob, ETag-checked writes (memory without a token) |
| `refund.js` | Refund agent: Altana session key, USD₮ transfer only |
| `public/index.html` | Intake page: rules, public list, refund agent, team view |
| `scripts/` | Reporter agent, grant and revoke of the refund agent, secrets helper |
| `test/` | `node --test` checks |
