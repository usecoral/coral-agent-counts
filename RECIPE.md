# Agent counts

How many of this project's agents need you, are working, or are done, as a quiet line in the status bar.

## Where it shows

- `slots: ["statusbar"]`, API 1, plain `view.js`. No data, no commands, no network: it reads only the `agents` and `project` Coral hands every view.
- It can be moved anywhere; `slot` says where it is.

## What it shows

- **In the status bar** (`slot === "statusbar"`): one row, gap 16, padding 12 on the sides. For each of needs you, working and done: a 6 pt dot in that state's color and "N need you", "N working", "N done" in mono 11.5 pt, muted. Then a spacer and the project's name in mono, faint.
- **Anywhere else**: a stack of three rows, one state a line: a 7 pt dot, the words ("need you", "working", "done"), a spacer, and the count, small and faint.
- The view's label is "Agents in <project name>", or "Agents in this project".

## Check

- No agents: every count is 0.
- One agent of each state: 1, 1, 1, each by its own color.
