import type { Metadata } from "next";
import landing from "../landing/landing.module.css";
import s from "./decisions.module.css";
import { CopyPrompt } from "./CopyPrompt";
import { EXAMPLE } from "./prompt";

export const metadata: Metadata = {
  title: "Pull the decisions out of any meeting · Kaam Ki Baat",
  description: "A free prompt that turns meeting notes into a table of decisions, with what was only proposed kept apart from what was decided, and the line each came from.",
};

export default function Decisions() {
  return (
    <div className={landing.page}>
      <main className={s.wrap}>
        <a href="/" className={s.back}>Kaam Ki Baat</a>
        <h1 className={s.h1}>Pull the decisions out of any meeting.</h1>
        <p className={landing.lede}>
          A free prompt for your notes or transcript. It keeps what was only proposed apart from what was decided, names who owns each one,
          and quotes the line it came from.
        </p>
        <CopyPrompt />
        <section className={s.example} aria-labelledby="example-h">
          <h2 id="example-h" className={s.h2}>What comes back</h2>
          <p className={s.exampleNote}>From the sprint-sync scenario on our home page. Illustrative.</p>
          <div className={s.tableWrap}>
            <table className={s.table}>
              <thead><tr><th>Decision</th><th>Status</th><th>Owner</th><th>Due</th><th>Source</th></tr></thead>
              <tbody>
                {EXAMPLE.map((r) => (
                  <tr key={r.decision}>
                    <td>{r.decision}</td>
                    <td><span className={s.status} data-decided={r.status === "Decided"}>{r.status}</span></td>
                    <td>{r.owner}</td>
                    <td>{r.due}</td>
                    <td className={s.source}>{r.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={s.open}><b>Open question for the lead:</b> is the freeze at 3:30, or at 3:45 once CI is green?</p>
        </section>
        <p className={s.more}>
          Kaam Ki Baat does this out loud, during the day: ask &ldquo;freeze kab hai?&rdquo; and it answers from the approved notes, or asks the lead.
        </p>
        <p className={s.moreLink}><a href="/" className={landing.textLink}>See how it works <span aria-hidden="true">→</span></a></p>
      </main>
    </div>
  );
}
