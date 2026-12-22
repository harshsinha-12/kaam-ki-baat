# Kaam Ki Baat

**Meeting mein bola. Repo mein bana?**

A voice teammate for engineering teams. Look left to ask what the team decided. Face the screen to reach the lead. Look right to land on the exact line of code. Every answer comes with its source.

[Live site](https://kaam-ki-baat-xi.vercel.app) · [Workspace](https://kaam-ki-baat-xi.vercel.app/team) · [How it works](docs/how-it-works.md) · [Evals](docs/evals/README.md) · [Run it](#run-it)

![Turning left wakes Team Memory; the lead approves from the centre; turning right opens the Code Navigator](docs/media/agents.gif)

## Why

Teams decide things in meetings, then lose them. Hours later someone asks in Slack: *what did we decide? who owns it? did it make it into the code?* The person who knows is in another meeting, so people guess, and guesses ship.

<img src="docs/media/slack.gif" width="49%" alt="Questions piling up in Slack after a sprint sync"> <img src="docs/media/problem.gif" width="49%" alt="68% lack focus time, 57% of the day goes to communication, 55% say next steps are unclear, 61% of developers search 30+ minutes a day">

Sources: [Microsoft Work Trend Index 2023](https://www.microsoft.com/en-us/worklab/work-trend-index/will-ai-fix-work), [Stack Overflow Developer Survey 2024](https://survey.stackoverflow.co/2024/professional-developers).

## Three teammates, one glance away

| Look | Agent | Ask it |
| :--- | :--- | :--- |
| ← left | **Team Memory** | "What did we decide?" It answers from approved meeting passages, says when something was only proposed, and offers to ask the lead instead of guessing. |
| front | **Leader Desk** | Lead only, behind a passkey. Approves or corrects a decision; the new version is written once and read back. |
| right → | **Code Navigator** | "Where is that in the code?" It walks the repo's code graph to the file, the lines and the test, pinned to a commit. |

A small turn of the head picks one, and it stays picked while you talk. Your webcam, AirPods or arrow keys all work.

<img src="docs/media/code-walk.gif" width="100%" alt="Code Navigator walks from the decision to persistVerifiedUpdate and highlights the read-back lines in GitHub, then runs the tests">

| Team Memory | Leader Desk | Code Navigator |
| :---: | :---: | :---: |
| ![Team Memory says the freeze time was only proposed](docs/media/team-memory.png) | ![The lead approves 3:45 and Bolna confirms with the team](docs/media/leader-desk.png) | ![Code graph walk and the highlighted read-back lines](docs/media/code-navigator.png) |

*Product visuals are frames from the launch film, rendered from the same flows the app implements; demo conversations are fictional.*

## It won't make things up

- **Proposed isn't decided.** Fixed rules decide the status, not the model. "Someone said maybe" never becomes "confirmed".
- **Saved means read back.** It says "saved" only after reading the saved copy.
- **Everyone sees only their own.** Your answers use only the meeting passages tied to your tasks.
- **When it doesn't know, it asks the lead**, and the answer comes back to you with its source.

Across 35 test questions it confirmed nothing false and showed nobody a passage they shouldn't see. It finds the right code in the top five for 77% of fresh questions, against 50% for keyword search. The questions are our own: [how we tested, and where it still misses](docs/evals/README.md).

![How a question gets answered: 1 glance, 2 ask, 3 tool call, 4 find, 5 check, 6 answer; 7 doubt, 8 approve, 9 read back; A meeting quotes from Wispr Flow and B code and CI from GitHub are synced before you ask](docs/images/architecture.png)

## Run it

Requires Node.js 20 or later.

```bash
git clone https://github.com/harshsinha-12/kaam-ki-baat.git
cd kaam-ki-baat
npm ci
npm test            # 230+ deterministic tests
npm run typecheck
npm run dev         # http://localhost:3000
```

The landing page, `/graph`, `/story` and `/evals` render without private credentials. Team and leader actions and Bolna calls need the server-side settings in [`.env.example`](.env.example) and [the workspace setup guide](docs/workspace-setup.md). Never commit secrets, private meetings or phone numbers.

## More

- [How it works, and where everything lives](docs/how-it-works.md)
- [Architecture, decisions and trade-offs](docs/architecture.md)
- [Current status and who's doing what](docs/plan.md)
- Agents working here: read [`AGENTS.md`](AGENTS.md)

## Built with

[Wispr Flow](https://wisprflow.ai) for meeting context, [Bolna](https://bolna.ai) for voice, GitHub for code evidence, Next.js on Vercel. Built at **Build Out Loud**, the voice-only hackathon by Wispr Flow and Bolna (Bengaluru, 15 November 2026). The spatial interaction idea is inspired by [Air Agents](https://github.com/ahmedfahim21/Spatial-Agents).
