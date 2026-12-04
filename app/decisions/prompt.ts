/** The prompt shown on /decisions. Plain text, so people can paste it into any assistant. */
export const DECISIONS_PROMPT = `You are reading the notes or transcript of a team meeting. Find every decision in it.

Make a table with these columns:
- Decision: one plain sentence.
- Status: "Decided" only if someone with the authority to decide confirmed it in these notes. Anything suggested, assumed or said confidently without confirmation is "Proposed".
- Owner: a name from the notes, or "none recorded".
- Due: the date or condition, if the notes state one.
- Source: the exact line from the notes, quoted, with its timestamp if there is one.

Rules:
- Never mark something Decided because it sounded certain.
- If two people said different things, list both as Proposed and add "conflict".
- Do not add anything the notes do not say. If something is unclear, write "unclear" instead of guessing.

After the table, list the open questions someone should take to the lead, one line each.

Here are the notes:
`;

/** A worked example of what the prompt returns, from the landing page's demo scenario (illustrative). */
export const EXAMPLE = [
  { decision: "Code freeze happens before the release branch is cut.", status: "Decided", owner: "Charan", due: "Today", source: "“Freeze before we cut the branch.” (11:02)" },
  { decision: "Freeze time is 3:30.", status: "Proposed", owner: "none recorded", due: "unclear", source: "“3:30 should work?” (11:04)" },
  { decision: "Freeze time is 3:45, once CI is green.", status: "Proposed · conflict", owner: "none recorded", due: "After CI", source: "“Maybe 3:45, if CI is green.” (11:04)" },
] as const;
