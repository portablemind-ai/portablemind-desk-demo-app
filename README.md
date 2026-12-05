# Desk demo: a cards app on PortableMind

An app that is only a manifest: three tools and one view, no server. The tools run inside PortableMind as the
person using them, and the view draws what a tool returns. Connect a chat tool that supports MCP Apps (Claude, for
one) to the app's address and the view is drawn as a card in the chat. The same view opens inside PortableMind,
from the app switcher or the jump bar.

The data is invented and lives in `tools/_desk.js`. The sample reads and writes nothing in your workspace.

> This needs manifest format `app_manifest/1.2` (tools and views), which is rolling out in December 2026. On a
> PortableMind that does not have it yet, the install is refused with a format error.

## What is here

| File | What it is |
|---|---|
| `manifest.json` | The packed manifest. This is the file you install. |
| `manifest.src.json` | The same manifest with tool code and view HTML kept in separate files. |
| `tools/*.js` | The three tools. `_desk.js` is shared and listed first in each tool's `code`. |
| `views/card.html` | The one view: a list, a detail, buttons, an "Open in PortableMind" link. |
| `pack.py` | Writes `manifest.json` from `manifest.src.json`. Python 3, no dependencies. |

After editing a tool or the view, run `python3 pack.py` and install the new `manifest.json`.

## Install it

As a workspace admin with custom apps on: Administration → Apps → Custom apps → paste or upload `manifest.json` →
Review (dry run) → Install → Enable. The review lists each tool and view with its size and SHA-256.

"Desk demo" then appears in the app switcher and the jump bar and opens at `/app/v/desk_demo/card`.

## Use it from a chat tool

Add a connector with your PortableMind's address for the app and sign in:

```
https://<your PortableMind API host>/api/v1/mcp/apps/desk_demo
```

That connection carries this app's tools and nothing else, and the sign-in it gets works on this address only.
Then ask, for example, "what's on my desk?" or "where are we on the board pre-read?".

After you install a changed view, disconnect and reconnect the connector: chat tools keep the card they first drew.

## How it works

**Tools** (`manifest.src.json` → `tools`). Each is a JavaScript function body. `params` holds the arguments; the
returned object is handed to the view, and its `summary` string is what the model reads.

- `desk_demo_desk` and `desk_demo_where_are_we` draw the card (`"view": "desk_demo.card"`). Both declare
  `"read_only": true`, which is required for a tool that can run with no click: opening the app from the nav, or
  following an "Open in PortableMind" link. PortableMind holds a read-only tool to it: a write to workspace data
  fails.
- `desk_demo_what_i_said` has `"visibility": ["app"]`: only the card's button can call it. The model never sees it.
  It only reads, so it declares `"read_only": true` too.
- A tool that changes data leaves `read_only` out. A card can call such a tool only when its `visibility` lists
  `"app"`, and inside PortableMind the person is asked before each call (your view gets the error
  `The person said no.` when they decline). Left without a `visibility`, a tool that changes data is the model's
  alone. A `read_only` tool cannot call a model (`llmComplete`).

**The view** (`views/card.html`). One self-contained HTML file with no network access: no fetch, no outside
scripts, images or fonts. It talks to its host with the MCP Apps messages (JSON-RPC over `postMessage`):

1. `ui/initialize`, then `ui/notifications/initialized`.
2. The host sends `ui/notifications/tool-result`; the view draws `structuredContent`.
3. A button sends `tools/call` for one of this app's own tools, with no model step.
4. "Open in PortableMind" sends `ui/open-link` with `structuredContent.portablemind.open_url`, a signed link
   PortableMind adds when the call came from a chat tool. If the host refuses, the view shows the address to copy.

The view writes data with `textContent`, never `innerHTML`.

**The nav entry** (`commands`, `nav`). A command with `"action": { "type": "view", "tool": "desk_demo_desk" }`
opens that tool's view inside PortableMind, drawn by running the tool with no arguments.

## Rules worth knowing

- Tool names are `<app iid>_<name>` and cannot end in `_tool`.
- A tool has 20 seconds, runs as the person, and can reach only what that person can.
- Whatever a tool returns, the view's code can read. Return what the card needs.
- Guests of a workspace cannot use an app's tools or views.

## License

MIT. See [LICENSE](LICENSE).
