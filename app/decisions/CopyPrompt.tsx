"use client";
import { useState } from "react";
import s from "./decisions.module.css";
import landing from "../landing/landing.module.css";
import { DECISIONS_PROMPT } from "./prompt";

export function CopyPrompt() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(DECISIONS_PROMPT); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { setCopied(false); }
  };
  return (
    <div className={s.promptBox}>
      <pre className={s.prompt} aria-label="The prompt">{DECISIONS_PROMPT}<span className={s.cursor}>[paste your meeting notes here]</span></pre>
      <div className={s.promptBar}>
        <button type="button" className={`${landing.btn} ${landing.primary}`} onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy the prompt"}</button>
        <span className={s.note}>Works with any assistant. Nothing is sent anywhere from this page.</span>
      </div>
    </div>
  );
}
