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
| Install | not set yet: the stack is chosen in I-002 |
| Run locally | not set yet (I-002) |
| Smoke check (demo path) | not set yet (I-002): unverified agent gets 403, verified agent gets 402 then 201 after the deposit |
| Tests | not set yet (I-002) |
| Deploy | not set yet (I-002) |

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
| not created yet (I-002) | Application code |
