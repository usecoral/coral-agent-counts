// The open project's agents by state. One row in a strip, 28 points tall; one state a line anywhere else,
// since the person can move it and a row squeezes its words where room is short. `slot` says which.
import { stack, row, text, shape, spacer } from "coral/primitives";

const states = [["needsYou", "need you"], ["working", "working"], ["done", "done"]];
const count = (agents, status) => agents.filter(a => a.status === status).length;

export function view({ project, agents, slot }) {
  const label = "Agents in " + (project.name || "this project");
  if (slot === "statusbar") {
    return row({ gap: 16, padding: { x: 12 }, grow: true, label },
      states.map(([status, words]) => row({ key: status, gap: 6 },
        shape({ kind: "circle", fill: status, width: 6, height: 6 }),
        text(count(agents, status) + " " + words, { font: "mono", size: 11.5, color: "textMuted" }))),
      spacer(),
      text(project.name || "", { font: "mono", size: 11.5, color: "textFaint" }));
  }
  return stack({ gap: 0, label },
    states.map(([status, words]) => row({ key: status, gap: 9, padding: { x: 14, y: 7 } },
      shape({ kind: "circle", fill: status, width: 7, height: 7 }),
      text(words),
      spacer(),
      text(String(count(agents, status)), { style: "small", color: "textFaint" }))));
}
