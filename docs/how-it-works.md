# How it works

## How a question flows

1. **Wispr Flow** supplies reviewed, consented meeting passages through a read-only import. Each passage keeps its speaker and character range.
2. **GitHub** supplies PRs, changed files and check runs, each pinned to a commit SHA, plus a code graph of the repository (454 nodes, 1,277 edges at the indexed commit).
3. **Fixed rules decide status**, not the model: proposed is not accepted, an open PR is not merged, a check on an older commit is stale. The language model only explains.
4. **Bolna** carries the voice, in the browser or on a phone call, and calls six authenticated HTTPS tools mid-sentence ([`lib/tools/runtime.ts`](../lib/tools/runtime.ts)).
5. Unknown answers become **questions for the lead**. The approved answer comes back with its source, even if you hung up in the meantime.

## Choosing an agent by looking

**Glance and latch.** A natural 30 to 40 degree glance selects a side within about a third of a second, and the choice stays selected when you look back at the screen, so you never have to hold your head turned while you talk. Facing the screen for four seconds, or pressing ↑, returns to the Leader Desk. Head pose only *selects* an agent; it never proves who you are. Webcam, native AirPods motion and the arrow keys all drive the same selector ([`lib/focus/selector.ts`](../lib/focus/selector.ts), mirrored in [`native/airpods`](../native/airpods)).

## What makes it different

- **Where you look is the interface.** Three agents are placed in space, like teammates around a desk. Choosing one is a glance, not a menu.
- **Proposed is not decided.** Status comes from fixed rules over evidence. The model is never allowed to promote "someone said maybe" into "confirmed".
- **Saved means read back.** Every write is idempotent, written once and read back before the agent says "saved". A timeout is a failure.
- **Scoped by person.** Each teammate only sees the meeting passages tied to their own tasks; the lead's private items never leak into a member's answer.
- **The lead stays in the loop.** Unknowns become tickets for the lead, approved behind a passkey, versioned, and delivered back with their source.

Read the full reasoning, decisions and trade-offs in [docs/architecture.md](architecture.md).

## Repository map

| Path | What lives there |
| :--- | :--- |
| [`app/landing/`](../app/landing) | Landing page: hook, problem in numbers, agents, evals |
| [`app/team/`](../app/team) | The workspace: three agents, webcam and keyboard selection, code panel |
| [`app/leader/`](../app/leader) | Leader Desk: passkey step-up, approvals |
| [`app/api/`](../app/api) | Zones, Bolna tools, call webhooks, evals, health |
| [`lib/zones/`](../lib/zones) | Focus, escalation, Team Memory, identity, passkeys |
| [`lib/codegraph/`](../lib/codegraph) | Code graph, semantic search, first-principles explanations |
| [`lib/core/`](../lib/core) | Evidence rules, verified persistence, conversation ledger |
| [`lib/store/`](../lib/store) | Append-only event store, leases, Redis backend |
| [`lib/focus/`](../lib/focus) | Head-turn selector and webcam pose |
| [`native/airpods/`](../native/airpods) | Native AirPods motion companion |
| [`scripts/`](../scripts) | Snapshot builders, eval harnesses, call tooling |
| [`docs/plan.md`](plan.md) | Current status and work split |
