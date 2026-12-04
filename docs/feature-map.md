# Feature map: runtime verification

Use synthetic fixtures and an isolated event store for PR checks. No live calls, private meetings, production writes or credentials are required. A mapped scenario is not evidence that it passed.

| Feature | User-visible invariant | Existing check / next evidence |
| --- | --- | --- |
| Workspace entry | Public landing and team/leader pages open; legacy board links keep their intended destination. | `npm run smoke:zones` against production build |
| Team Memory | Only authorized meeting passages are disclosed; uncertainty is explicit. | `smoke:zones`, memory and scope tests; held-out paraphrase evals |
| Code Navigator | Results identify their source SHA and distinguish candidates from confirmed matches. | `smoke:zones`, codegraph tests and evals |
| Leader Desk | Unauthorized requests are refused; a leader session alone cannot bypass step-up. | `smoke:zones`, zones and identity tests |
| Task updates | No spoken success until authorized, idempotent persisted read-back succeeds. | `lib/core/persist-update.ts`, persistence tests |
| PR status | Current commit checks, merge and production verification remain distinct. | Reconcile tests and deployment source-parity script |
| Hands-free voice/camera | Explicit activation, stop, cancellation and no late input restart. | Hands-free tests; future scripted browser driver, physical-device verification separately |

Run `npm ci`, `npm run typecheck`, `npm test`, `npm run build`, then `npm run smoke:zones`. The smoke starts the packaged app on loopback with a disposable fixture and tests HTTP behavior. It does not prove visual layout, actual speech, camera accuracy or production deployment. The deployment verification script is separate and is not a visual test.

Attach results for the exact commit. A regression test should fail on the original defect and pass after the fix; preserve fixture scope, denial and failure controls.
