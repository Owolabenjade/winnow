# CLOCK

Kickoff: 2026-11-20T00:00:00+00:00
Deadline: 2026-12-07T09:00:00+00:00
Timezone of record: Africa/Lagos
Timebox: hackathon

Times are ISO 8601 with an offset, for example 2026-11-15T23:59:00-08:00. The deadline is the organizer's, copied from the event page with its timezone; the Submitted gate is ours and comes earlier.
Agents do not know the time. Read it from the system (`date -u`) at every boot.

Kickoff is the start of the fresh-code window ("code written from 20 Nov"). Work on Winnow started 2026-12-02, so the gates below run from then. Submitted sits 24 hours before the deadline, as the hackathon skill asks for events a week or longer.

## Gates
| Gate | At | Exit condition |
|---|---|---|
| Research done | 2026-12-02T10:30Z | Gate A pick and Gate B thesis and name done; remaining critical dependencies are verified in I-001 |
| Tracer bullet | 2026-12-03T12:00Z | Demo path steps 2 and 3 run on a public URL, before the bot review round 2 on Fri 4 Dec |
| Feature freeze | 2026-12-06T06:00Z | No new features after this; fixes, states, polish and docs only (moved by D-009) |
| Video recorded | 2026-12-06T15:00Z | Final cut uploaded and plays logged out (moved by D-009) |
| Submitted | 2026-12-06T21:00Z | Platform shows submitted; evidence recorded (moved by D-009) |

## Unavailable blocks
Sleep, travel, classes, work. Plan the gates around these.
- Nightly sleep, assumed 21:00 to 05:00 UTC (22:00 to 06:00 WAT). INFERRED: confirm with the human.
- The human's PC sleeps when idle: unattended agent runs need sleep turned off first.

## Session log
| Start (UTC) | End (UTC) | Who | Did | Next |
|---|---|---|---|---|
| 2026-12-02T05:00Z | 2026-12-02T10:45Z | human + Claude | Event research, problem-first today test (Nigeria pass, then worldwide), Gate A (bug-report gate), Gate B (Winnow), foundation init. Start time approximate | I-001 dependencies, I-002 tracer bullet |
| 2026-12-02T14:20Z | 2026-12-02T14:50Z | human + Claude | Repo public (E-005); dependency checks (E-006); D-006; project wallet and x402 key (E-007, E-008, D-007) | Human: save the wallet in Loops House, fund about 20 CELO, go for Vercel; agent: tracer bullet |
| 2026-12-04T21:09Z | 2026-12-04T21:50Z | human + Claude | Deadline check; human said yes to Vercel; intake built, reviewed and deployed at https://winnow-blush.vercel.app (E-009); two agent registrations wait for a scan (E-010); D-008, D-009 | Human: save the wallet, fund about 25 CELO, scan both QR links with a mock passport, send USD₮ to the agents; agent: first deposit (step 3), then the grant |
