# Evals

Numbers from our own repository and calls, built by the team that wrote the code, so read them as a regression guard rather than a public benchmark. Full reports: [code search](code-search.md), [Team Memory](team-memory.md).

![Eval charts](../media/evals.gif)

**Code search (Code Navigator).** Metrics follow repository-level retrieval practice: function accuracy and recall at k, MRR and nDCG@10, with bootstrap 95% intervals ([CoIR](https://arxiv.org/abs/2407.02883) and the graded nDCG@10 protocol of CoREB). The method is lexical-semantic: BM25 over symbols, concept expansion, one hop of graph propagation and pseudo-relevance feedback. It runs offline in the browser with no embeddings.

| Question set | n | Keyword (BM25) Acc@5 | Ours Acc@5 | Ours MRR@10 | Ours nDCG@10 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Development (used to tune) | 28 | 46% | 100% | 0.68 | 0.72 |
| Hinglish and colloquial stress | 14 | 36% | 71% | 0.40 | 0.44 |
| Earlier held-out | 12 | 17% | 42% | 0.20 | 0.25 |
| **Fresh test, written before this round of tuning** | 22 | 50% | **77%** | 0.45 | 0.55 |

![Grouped bar chart comparing BM25 baseline and Kaam Ki Baat Acc@5 across four internal evaluation sets](../media/code-retrieval-comparison.svg)

*Code retrieval accuracy at five (Acc@5), using the rounded values in the table above.*

On the fresh test set the change in this round moved Acc@5 from 64% to 77% and nDCG@10 from 0.51 to 0.55. The held-out gap shows where lexical search stops: questions that share no words with the code. One caveat: the same people wrote the test questions and the search changes.

**Team Memory.** Question types follow the five long-term memory abilities in [LongMemEval](https://arxiv.org/abs/2410.10813) (ICLR 2025): extraction, multi-session, temporal reasoning, knowledge updates and abstention. A conflict category follows [MemoryAgentBench](https://openreview.net/pdf?id=ea2b7a90e40507191ac122fb5aabc382faa44318) (ICLR 2026), and a privacy-scope category checks per-person visibility. The safety numbers matter most: across 35 questions there were **0 false confirmations and 0 out-of-scope passages**. Abstention, conflict, scope, knowledge-update and Hinglish questions are all correct; reworded questions that share no words with the meeting reach 75% on the dev set and **33% on a blind set**, which is the honest limit of word matching and the reason the next step is embedding re-ranking.

**Tests.** 148 to 223 passing tests across the hackathon day on GitHub Actions with zero failures, now 230+ including torn-write recovery, concurrent tool calls and the glance-and-latch selector.

**Calls.** Seven real Bolna attempts, each with a written review: three phone calls (48 s, 94 s, 50 s; the 94 s call ended with a voice-provider error) and four browser attempts. See [`/evals`](https://kaam-ki-baat-xi.vercel.app/evals).

## Run them yourself

```bash
npx tsx scripts/eval-retrieval.ts --code-ref HEAD   # code search, all four question sets
npx tsx scripts/eval-memory.ts                      # Team Memory
```
