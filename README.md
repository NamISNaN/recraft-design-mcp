# Recraft Design MCP

Find UI references, bring a design kit into your editor, and turn screenshot reviews into focused changes with **Codex, Claude Code or Cursor**.

[Connect your editor](https://recraft.design/en/#/workbench/mcp) · [Setup guide](https://recraft.design/en/mcp/) · [Interactive examples](https://recraft.design/en/examples/) · [中文指南](https://recraft.design/mcp/)

This repository contains the public installer for Recraft Design Model Context Protocol (MCP). It verifies the official device client before running it. Tools, design data and membership checks stay on the Recraft servers.

## Installation

1. Run `node --version` to check for Node.js 20 or newer. MCP access requires **Recraft Pro**.
2. Choose your editor: `codex`, `claude-code` or `cursor`.
3. Run `npx github:NamISNaN/recraft-design-mcp install --client codex` in Terminal or PowerShell, replacing `codex` with your editor. Alternatively, use [MCP setup](https://recraft.design/en/#/workbench/mcp).
4. Confirm your account and device in the browser. Start a new editor session and try this read-only request:

> Use Recraft to find three mobile booking interfaces. Return the reference IDs and sources. Don't edit my files.

For manual setup add `--manual` to the install command, then use the printed local command or this stdio configuration on the same device:

```json
{
  "mcpServers": {
    "recraft": {
      "command": "npx",
      "args": ["-y", "github:NamISNaN/recraft-design-mcp", "serve"]
    }
  }
}
```

Use `check` instead of `install --client codex` to verify the download without installing. After setup, `status` checks your session and `logout` revokes device access. Prefer the printed local command for offline startup without fetching the launcher from GitHub.

## Example: redesign a trip search

[![Trip search with date and guest filters](https://recraft.design/official-covers/weekend-route.webp)](https://recraft.design/en/examples/weekend-route/)

> Compare the date and guest controls in the three references. Which layout makes it easiest to change the return date on a small screen? Separate visible details from assumptions about behavior.

Choose a kit in the workspace, then replace KIT_ID with its ID:

> Read KIT_ID with get_bundle. Update only the date and guest controls. Preserve pricing, validation and routing. Verify keyboard navigation and check the layout at 360px.

## Tools

| Tool | Use it to |
| --- | --- |
| `search_knowledge` | Find references by platform, task and UI controls. |
| `match_dna` | Narrow references by visual style. |
| `get_bundle` | Read a saved design kit before editing components. |
| `get_diagnosis` | Retrieve a [UI review](https://recraft.design/en/ui-review/) and prioritize fixes. |

## Troubleshooting

If tools are missing, check that your editor can find Node.js, confirm the selected editor in MCP setup and restart the session. If authorization fails, verify your plan and linked devices.

Never post device codes, credentials, private screenshots or generated installation commands in public issues. Contact [Recraft Design support](https://recraft.design/en/contact/) for account help.
