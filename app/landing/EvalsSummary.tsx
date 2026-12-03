"use client";
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import s from "./landing.module.css";

// The landing page's evaluation summary, moved to /evals so the landing page
// speaks to teams and this page speaks to judges and engineers.
const REPO = "https://github.com/harshsinha-12/kaam-ki-baat";

function useReducedMotion() {
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(q.matches);
    on();
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);
  return reduced;
}

function useInView<T extends Element>(threshold = 0.25): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [inView, set] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) { set(true); return; }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) set(true); }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ------------------------------------------------------------- evals */
// Real numbers: docs/codegraph/EVAL.md (28 dev questions), GitHub Actions test
// counts on every push on 15 Nov, and the seven recorded Bolna attempts.
const SEARCH_EVAL: [string, number | null, string][] = [["grep", null, "files only"], ["Keyword (BM25)", 46, "baseline"], ["First graph", 39, "one seed"], ["Semantic graph", 93, "ours"]];
const TEST_HISTORY: [string, number][] = [["10:14", 148], ["10:16", 155], ["10:18", 158], ["10:19", 155], ["10:21", 156], ["10:24", 156], ["10:25", 167], ["10:31", 169], ["10:43", 172], ["10:47", 173], ["10:48", 173], ["10:53", 173], ["11:01", 173], ["11:03", 179], ["11:20", 183], ["11:24", 187], ["11:27", 193], ["11:38", 193], ["11:44", 193], ["11:51", 203], ["11:58", 193], ["12:05", 194], ["12:08", 207], ["12:11", 207], ["12:21", 217], ["12:45", 220], ["20:19", 223]];
const CALLS: [string, number, "ok" | "err" | "web" | "idle"][] = [["Phone", 48, "ok"], ["Phone", 94, "err"], ["Phone", 50, "ok"], ["Browser", 158.5, "web"], ["Browser", 102.1, "web"], ["Browser", 11.3, "idle"], ["Browser", 0, "idle"]];
export function EvalsSummary() {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.25);
  const run = inView || reduced;
  const lo = 140, hi = 230, W = 560, H = 220;
  const pts = TEST_HISTORY.map(([, v], i) => `${((i / (TEST_HISTORY.length - 1)) * W).toFixed(1)},${(H - ((v - lo) / (hi - lo)) * H).toFixed(1)}`).join(" ");
  const last = TEST_HISTORY[TEST_HISTORY.length - 1];
  return (
    <div ref={ref} className={s.evals} data-run={run}>
      <article className={s.eCard}>
        <header><h3>Code search</h3><span>Right function in the top 3 · 28 questions</span></header>
        <div className={s.bars}>
          {SEARCH_EVAL.map(([l, v, sub], i) => (
            <div key={l} className={s.barCol} data-hl={i === 3}>
              <b>{v == null ? "n/a" : `${v}%`}</b>
              <div className={s.barTrack}><i style={{ "--h": `${v ?? 0}%`, "--d": `${i * 120}ms` } as CSSProperties} /></div>
              <span>{l}</span><small>{sub}</small>
            </div>))}
        </div>
        <p className={s.eNote}>Held-out set of 12 questions never used for tuning: 33% vs 17%. <a href={`${REPO}/blob/main/docs/codegraph/EVAL.md`} target="_blank" rel="noreferrer">Full eval</a></p>
      </article>
      <article className={s.eCard}>
        <header><h3>Tests on every push</h3><span>GitHub Actions, 15 Nov · 0 failures</span></header>
        <svg className={s.trendSvg} viewBox={`-10 -20 ${W + 20} ${H + 40}`} preserveAspectRatio="none" aria-label={`Passing tests rose from ${TEST_HISTORY[0][1]} to ${last[1]}`}>
          {[150, 175, 200, 225].map((g) => <line key={g} x1="0" x2={W} y1={H - ((g - lo) / (hi - lo)) * H} y2={H - ((g - lo) / (hi - lo)) * H} className={s.grid} />)}
          <polyline points={pts} pathLength={1} className={s.trend} />
        </svg>
        <div className={s.lineFoot}><span>{TEST_HISTORY[0][1]} at {TEST_HISTORY[0][0]}</span><b>{last[1]} / {last[1]} passing</b></div>
      </article>
      <article className={s.eCard}>
        <header><h3>Every call, evaluated</h3><span>7 Bolna attempts · 45 s quality gate</span></header>
        <div className={s.calls}>
          <i className={s.gate} style={{ left: `calc(64px + (100% - 124px) * ${45 / 170})` }}><span>45 s</span></i>
          {CALLS.map(([ch, sec, k], i) => (
            <div key={i} className={s.callRow}><span>{ch}</span><div><i data-k={k} style={{ "--w": `${Math.max(1, (sec / 170) * 100)}%`, "--d": `${i * 90}ms` } as CSSProperties} /></div><b>{sec}s</b></div>))}
        </div>
        <p className={s.eNote}>The 94 s call ended with a voice-provider error. Each call has a written review. <a href="/evals">Open call evals</a></p>
      </article>
    </div>
  );
}
