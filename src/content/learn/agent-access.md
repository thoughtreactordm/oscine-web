---
title: Agent access
description: Let an AI agent on your computer read and organize your library through a local MCP server. Off until you turn it on.
order: 15
section: App
---

Oscine has no AI built in, and it never calls an AI service. If you already use an agent like Claude Code, though, **Settings → Agent access** can run a small [MCP](https://modelcontextprotocol.io) server on your computer, so that agent can read your library and, if you let it, help organize it. It's off by default, and while it's off nothing is listening.

## Before you turn it on

Oscine doesn't send your library anywhere, but your agent does. Anything the agent reads goes to the company that runs its model, just like anything else you show it. With **Read the library** on, that includes your listening history: what you played, how often, and when.

Your tags are text written by other people too. A title, comment, or playlist name can be crafted to try to give your agent instructions. Oscine tells the agent to treat library text as data, but it can't make the agent listen. That's one more reason agent changes go through the review and the change log described below.

## Turning it on

Switch on **Allow AI agents**. The server listens on `127.0.0.1` only, so nothing else on your network can reach it, at:

```text
http://127.0.0.1:47318/mcp
```

It speaks MCP over Streamable HTTP. **Port** changes 47318 if something else needs it. If the port is already taken, Oscine says so in Settings rather than quietly picking another one, so your agent's config never points at the wrong place.

Every request has to carry the token as an `Authorization: Bearer` header. Oscine creates the token the first time you turn agent access on and keeps it in your system's secure storage. If secure storage isn't available, the server doesn't start. In Settings you can show the token, copy it, or **Regenerate** it, which takes a second press to confirm and disconnects any agent that was using the old one. Requests from web pages are refused outright.

<!-- shot-pending: settings-agent-access (S-10: Settings → Agent access with the server listening, token masked, and the Claude Code tab showing) -->

## The three switches

Each switch controls a set of tools, and an agent only sees the tools you've allowed. All three are on once you allow agents, so turn off any you don't want.

| Switch | What an agent can do | What it can't |
|---|---|---|
| **Read the library** | Search tracks, albums, artists, and playlists. Read listening stats and recent plays. Look for tagging problems like missing album artists, duplicates, and artist names spelled two ways. Run read-only SQL against a set of library views. | Change anything. |
| **Organize playlists and tags** | Create, rename, and reorder playlists. Add, move, and remove entries. Keep smart playlists up to date. Add and remove your own tags. Changes apply at once, the same as your own edits. | Delete a playlist (it can empty one, and Revert brings the entries back), change your favorites, or put your own tags into files. |
| **Stage tag corrections** | Propose fixes to file tags. They're staged exactly like yours and show up in [Tag write-back](/learn/tools) with an **Agent** badge, and you can filter the review to just those. | Write a file or change cover art. Only your **Write** button does that. It also can't set ReplayGain, which Oscine only [measures](/learn/replaygain). |

No tool plays music, deletes tracks, or touches audio.

## The change log and Revert

**Recent agent changes**, under the switches, lists every batch of changes an agent has made, with the client's name, the time, and how many changes it made. **Revert** puts a batch back. It only restores a value that's still what the agent left, so if you've edited something since, your edit stays and Oscine tells you how many it skipped.

## Smart playlists

Right-click a playlist and choose **Make smart** to mark it as one your agent may keep up to date. There are no rules behind it, and Oscine never refreshes it on its own. You ask your agent to do that.

Open the **Smart** button in the playlist's header to write a **Brief** in your own words, like "Late-night instrumental hip-hop, no vocals, nothing over 95 BPM." After a refresh, your agent can leave **Agent notes** there. Tracks you remove go into **Kept out** so later refreshes leave them alone, and adding one back by hand lets it in again. **Make static** turns it back into an ordinary playlist. Clients that support MCP prompts also get `refresh_smart_playlists`, which asks the agent to refresh them all.

## Connecting Claude Code

Settings → Agent access has a tab for each kind of client, with a copy button that fills in your real token. For Claude Code, it's one command:

```sh
claude mcp add --scope user --transport http oscine http://127.0.0.1:47318/mcp --header "Authorization: Bearer YOUR_TOKEN"
```

`--scope user` makes Oscine available in every project. Leave it off to add it to the current project only. Oscine has to be running with agent access on whenever the agent uses it.

Claude Code on Linux is the tested path. Windows hasn't been through the same testing yet.

<!-- gate: W24-11. When agent access verification passes on Windows, drop "Windows hasn't been through the same testing yet" and the matching line under Claude Desktop. -->

## Claude Desktop and other clients

Claude Desktop starts local servers over stdio instead of HTTP, so Oscine ships a small bridge, `oscine-mcp-bridge.cjs`, that passes messages between the two. The **Claude Desktop** tab gives you a block with the right paths for your install already filled in. Paste it into `claude_desktop_config.json` (in Claude Desktop, Settings → Developer → Edit Config) and restart Claude Desktop. It looks like this:

```json
{
  "mcpServers": {
    "oscine": {
      "command": "/path/to/oscine",
      "args": ["/path/to/oscine-mcp-bridge.cjs"],
      "env": {
        "ELECTRON_RUN_AS_NODE": "1",
        "OSCINE_MCP_URL": "http://127.0.0.1:47318/mcp",
        "OSCINE_MCP_TOKEN": "YOUR_TOKEN"
      }
    }
  }
}
```

The bridge runs on Oscine's own binary, so there's nothing extra to install. It still needs Oscine running with agent access on, and it says so if it can't connect. Claude Desktop with the packaged app hasn't been through the same testing as Claude Code yet.

For Cursor and other clients that take an HTTP server in an `mcpServers` block, the **Other clients** tab gives you this:

```json
{
  "mcpServers": {
    "oscine": {
      "type": "http",
      "url": "http://127.0.0.1:47318/mcp",
      "headers": { "Authorization": "Bearer YOUR_TOKEN" }
    }
  }
}
```
