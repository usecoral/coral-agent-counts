# Agent counts

How many of this project's agents need you, are working, or are done, as a quiet line in the status bar.

![Agent counts in Coral Terminal](preview.png)

A mod for [Coral Terminal](https://usecoral.app). The picture is drawn by Coral from these files, with sample agents.

## Install

- Open it in the [gallery](https://usecoral.app/gallery/usecoral/coral-agent-counts) and press **Install in Coral**.
- Or paste `https://github.com/usecoral/coral-agent-counts` into Coral: **Settings › Mods › Import…**, or ⌘K › **Import from GitHub or herdr…**.

Coral checks it and shows a card before anything is added. **Undo** takes it out.

## What it does

- In the status bar: one line, such as "1 need you  2 working  4 done", each count with a dot in its state's color.
- Anywhere else: one state per line with its count.

## What's inside

- `mods/agent-counts/`: `mod.json` and `view.js`. It goes in the status bar, and you can move it anywhere.
- `RECIPE.md`: the brief an agent can rebuild it from with an empty folder.

## What it can do

Nothing but draw. It reads the agents and project Coral gives every view, and runs no command, reads no file and uses no network.

## Make one like it

Ask your agent in Coral for one like it, or start from [`RECIPE.md`](RECIPE.md).

## License

[MIT](LICENSE)
