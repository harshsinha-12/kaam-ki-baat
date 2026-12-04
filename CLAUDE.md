# Kaam Ki Baat

Before any task, read [AGENTS.md](AGENTS.md) (rules) and [docs/plan.md](docs/plan.md) (single source of truth: status, lanes, file ownership, task board). Claude's lane is `claude/*` branches owning `lib/core`, `lib/store`, `lib/auth`, `lib/specialists`, `lib/tools`, `app/api/tools`. Update docs/plan.md §3–§5 when you finish.

Before building or changing UI, read `DESIGN.md`. The taste hooks in `.claude/settings.json` load its rules when a prompt is about UI and lint every edited stylesheet or component against `HEAD` (`node scripts/taste-lint.mjs --ratchet HEAD <files>`); fix what they report or mark it `taste-allow <rule>: <reason>`.
