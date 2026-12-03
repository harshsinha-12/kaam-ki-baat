# Kaam Ki Baat — research field notes

Append dated observations, source URLs, evidence strength, an implementation hypothesis, a falsifiable test and its measured outcome here. A public post is a qualitative signal, not a representative survey. Paper results do not establish our own system's quality.

## 2026-12-03 — from meeting notes to verified engineering decisions

| Source | Observation and implications | Experiment (not yet run) |
| --- | --- | --- |
| [Evaluating Real-Time Voice Agents](https://arxiv.org/abs/2609.30798), Sep 2026 preprint | Evaluate timing, repair after disruption and state-verified outcomes; multi-speaker authority matters. | Use consenting participants or synthetic fixtures; score false saves, correct speaker/role, interruption recovery and p95 turn latency separately. |
| [Word-level full-duplex dialogue](https://arxiv.org/abs/2611.14774), Nov 2026 preprint | Turn-taking can be separated from reasoning with a bounded control loop. | Test cancel/backchannel versus a user pausing mid-instruction; never infer approval from tone. |
| [PROJECTMEM](https://arxiv.org/abs/2606.12329), Jun 2026 preprint | Event-sourced memory can support governance rather than only retrieval; study has limited generalizability. | Compare retrieval-only against current-state projection for proposed/accepted/superseded decisions, exact sources and read-back. |
| [Agent Zero Memory](https://arxiv.org/abs/2608.29606), Aug 2026 preprint | Provenance and compact memory can affect cost/latency. | Compare source precision, false confirmations, stale answers and per-query cost against current baseline. |
| [Trustworthy AI Agents joint statement](https://arxiv.org/abs/2611.41223), Nov 2026 | Structured knowledge and provenance matter; this is a statement, not comparative proof. | Pin a decision to meeting passage, repository SHA, PR/check SHA; revalidate before reporting done. |
| [Missing memory after meetings](https://www.reddit.com/r/SaaS/comments/1umfbk2/meetings_are_not_the_problem_missing_memory_after/) and [meeting transcripts to follow-ups](https://www.linkedin.com/posts/wespomeroy_your-meeting-transcripts-just-sit-there-activity-7487872785457967104-eMep) | Qualitative signals that decision context and follow-through matter; possible promotional bias. | Five consenting teams: time to answer a decision/owner/status question, then inspect source and actual task state. |

### Shared technical direction with Scout

Both products need typed event records, current-state projections, stable source references, authorization checks and precise invalidation when a premise changes. Kaam Ki Baat is not a marketing tool: its vertical is spoken team knowledge and verified work. Reuse concepts and evaluation patterns before extracting a shared library; no new service until repeated integration costs justify it.

First experiment: add decision transition fixtures for proposed -> accepted -> superseded, owner conflict, cancelled write and PR changed during retrieval. Compare answers to the existing team-memory benchmark and require no false confirmation. Avoid exposing private meeting data or external messages. All writes remain explicit, idempotent, and read-back verified.

### Distribution experiment

The [Jellykit creator's Nov 30 X post](https://x.com/AbhinavXJ/status/2127243601809928271) was visible via an [indexed mirror](https://www.nitter.cf/AbhinavXJ/status/2127243601809928271). The product's free browser tools and no-signup positioning suggest immediate value before onboarding. Traffic/sponsorship claims are self-reported, not verified revenue. Test a public-repository-only "what did this PR change and where is its evidence?" experience on a seeded public snapshot. No private imports, writes, calls or sign-in bypass. Measure time to first evidence, repeat usage and share rate, not impressions alone.

External research sources: [Hacker News official API](https://github.com/HackerNews/API), [Stack Exchange API](https://api.stackexchange.com/docs), public GitHub Issues/Discussions with permitted access, public papers and practitioner posts. Keep external evidence separate from authorized project memory. Validate data rights and respect deletion/retention obligations; no scraping private groups or collecting user identities for outreach.

No live provider calls, real microphone experiments, or product validation were performed for this field note.
