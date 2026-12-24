---
description: >-
  The Taskade CLI connects Claude Code, Codex, Grok Build (formerly Cursor) or VS Code to the hosted Taskade MCP server with one command, and its doctor command shows why a connection fails.
---

# Taskade CLI

The Taskade CLI is a connector: it connects an AI client to Taskade, checks the connection, and reads and writes no Taskade data.

It connects Claude Code, Codex, Grok Build (formerly Cursor) and VS Code, and it gives the link and the steps for Claude Desktop. The CLI has no command for tasks, projects or agents. After the connection, your AI client works in your workspace through the [hosted Taskade MCP server](genesis-app-mcp.md) at `https://www.taskade.com/mcp`.

{% hint style="info" %}
**TL;DR:** Run `npx @taskade/cli plug` to list the AI clients on your computer and the command that connects each one. Run `npx @taskade/cli doctor` when a connection fails. Neither command changes anything.
{% endhint %}

## Start with one command

```bash
npx @taskade/cli plug
```

The command lists the supported AI clients on your computer, then the ones that it did not find. Each line has the command that connects the client. The command changes nothing.

| Requirement | Details |
| --- | --- |
| Node.js | Version 18 or later. `npx` downloads the CLI and runs it, so you install nothing. The CLI has no dependencies |
| Taskade plan | Every plan, Free included. The plan sets a [daily limit on tool calls](genesis-app-mcp.md#before-you-start). On Free, you need a verified email |
| Sign-in | You sign in with your Taskade account in the browser (OAuth), so you need no API key |

The package is [`@taskade/cli`](https://www.npmjs.com/package/@taskade/cli) on npm, and the source is [taskade/cli](https://github.com/taskade/cli) on GitHub under the MIT license.

## See it run

The capture below shows version 0.3.5 on a computer that has Grok Build (formerly Cursor) and no Taskade server yet.

{% code overflow="wrap" %}
```text
$ npx @taskade/cli plug
MCP clients on this machine:
  Grok Build (formerly Cursor)  npx @taskade/cli plug cursor

Not found:
  Claude Code                   npx @taskade/cli plug claude-code
  Claude Desktop                npx @taskade/cli plug claude-desktop
  Codex                         npx @taskade/cli plug codex
  VS Code                       npx @taskade/cli plug vscode
To connect a client that the CLI did not find, run its command.

Each command shows the change first and asks before it changes anything.
Nothing changed.

$ npx @taskade/cli doctor
Taskade doctor (server: https://www.taskade.com/mcp)

ok    Node.js v22.22.1. This CLI needs Node.js 18 or later.

ok    The server answers.
      Without sign-in it returns 401 and names its sign-in metadata.
ok    Sign-in metadata: https://www.taskade.com/mcp/.well-known/oauth-protected-resource
ok    Authorization server: https://www.taskade.com/.well-known/oauth-authorization-server

--    TASKADE_TOKEN is not set, so the token check is skipped.
      Clients that sign in need no token.

Clients (read only):
--    Claude Code: not found on this machine.
--    Claude Desktop: not found on this machine.
--    Grok Build (formerly Cursor): installed, no taskade server found.
      Next: npx @taskade/cli plug cursor
--    Codex: not found on this machine.
--    VS Code: not found on this machine.

Every check passed.
```
{% endcode %}

## Connect a client

Run `plug` with the name of your client.

| Client | Command | What happens |
| --- | --- | --- |
| Claude Code | `npx @taskade/cli plug claude-code` | The CLI runs `claude mcp add --transport http --scope user taskade https://www.taskade.com/mcp`. Then start Claude Code, type `/mcp`, select `taskade`, and sign in |
| Codex | `npx @taskade/cli plug codex` | The CLI runs `codex mcp add taskade --url https://www.taskade.com/mcp`, then `codex mcp login taskade` if the add step did not sign you in. Your browser opens for the sign-in |
| Grok Build (formerly Cursor) | `npx @taskade/cli plug cursor` | The CLI adds one `taskade` entry to `~/.cursor/mcp.json` and keeps your other servers. Then open the MCP settings of the editor, find `taskade`, and sign in |
| VS Code | `npx @taskade/cli plug vscode` | The CLI runs `code --add-mcp` with the `taskade` entry. Then run `MCP: List Servers` in VS Code, start `taskade`, and sign in |
| Claude Desktop | `npx @taskade/cli plug claude-desktop` | The CLI prints a link that opens the connector form of Claude with the Taskade URL filled in, then the steps for the **Connectors** screen. You add the connector and sign in. In an organization, an owner adds the connector |

The client name of Grok Build is `cursor`. The name and the config paths did not change with the name of the editor. `claude` is an alias of `claude-code`, `grok-build` is an alias of `cursor`, `code` is an alias of `vscode`, and `connect` is an alias of `plug`. The case of the letters in a client name does not matter.

Except for Claude Desktop, each command shows the change first:

- In a terminal, the command asks for a "y" before it changes anything.
- With no terminal, for example on a pipe, the command only prints the change. Add `--yes` to apply it.
- For an AI agent that the CLI knows, the command only prints the change too, also in a terminal. See [An AI agent in a terminal](#an-ai-agent-in-a-terminal).
- When the command of a client (`claude`, `codex` or `code`) is not on your PATH, the CLI changes nothing. It prints the command of the client, the install step, and the command to run after that step.

On Windows, since version 0.3.6, you can copy the client command that `plug` prints into `cmd.exe`, Windows PowerShell 5.1 or PowerShell 7. In earlier versions, the printed `code --add-mcp` command for VS Code did not work in these shells.

After a change, the CLI prints the next step and one prompt to try in your agent:

{% code overflow="wrap" %}
```text
Show me what is in my Taskade workspace and what you can do for me.
```
{% endcode %}

## What changes on your computer

`plug` with a client name adds or replaces one `taskade` entry in the config of that client. `plug` with no client name, `plug --print` (or `--dry-run`) and `doctor` change nothing.

| Client | What changes | With `--project` |
| --- | --- | --- |
| Claude Code | Claude Code adds the server to `~/.claude.json`, for all of your projects | `.mcp.json` in the current folder |
| Codex | Codex adds the server to `~/.codex/config.toml` and keeps the sign-in | Not supported |
| Grok Build (formerly Cursor) | `~/.cursor/mcp.json` | `.cursor/mcp.json` in the current folder |
| VS Code | Your VS Code user profile | `.vscode/mcp.json` in the current folder |
| Claude Desktop | Only the clipboard. In a terminal or with `--yes`, the CLI copies the link. For an AI agent, it copies the link only with `--yes`. Claude keeps connectors in your Claude account, not in a file | Not supported |

When the CLI changes a JSON file, it does these things:

- It shows the file and the exact change as a diff.
- It keeps every other key and every other server, and the format of the rest of the file.
- When the file exists, it writes a backup copy beside the file first, with the name `<file>.bak-<timestamp>`. A new file gets no backup.
- It writes a temp file, then renames it over the file. The file keeps its mode.
- It reads only JSON with no comment and no trailing comma. It refuses each other file and leaves it unchanged.
- It says "Already connected" and changes nothing when an equal `taskade` entry exists. When a different entry exists, it shows both and asks.

The capture below shows `plug cursor --yes` on a computer with no `~/.cursor/mcp.json`:

```text
$ npx @taskade/cli plug cursor --yes
Grok Build (formerly Cursor) reads ~/.cursor/mcp.json.
The new file:
+ {
+   "mcpServers": {
+     "taskade": {
+       "url": "https://www.taskade.com/mcp"
+     }
+   }
+ }
Wrote ~/.cursor/mcp.json.
Next: open the settings of Grok Build (formerly Cursor), then MCP.
Find taskade and sign in when the editor asks.
Then try this prompt in your agent:
  Show me what is in my Taskade workspace and what you can do for me.
To add the Taskade skills too, run: npx skills add taskade/skills
```

### Undo the change

Remove the `taskade` server from the client. Your other servers stay.

| Client | How to remove the server |
| --- | --- |
| Claude Code | Run `claude mcp remove --scope user taskade` |
| Codex | Run `codex mcp remove taskade` |
| Grok Build (formerly Cursor) | Delete the `taskade` entry from `~/.cursor/mcp.json`. If the CLI changed a file that existed, you can restore the backup copy beside it |
| VS Code | Run `MCP: Open User Configuration`, then delete the `taskade` entry |
| Claude Desktop | Open **Customize**, then **Connectors**. In the menu of the Taskade connector, select **Remove** |

After a change with `--project`, delete the `taskade` entry from the project file.

The CLI has no command that removes the server. With `--json`, the result of a change holds the step for your client in `remove`, and `help --json` lists the step for each client.

## Check a connection

```bash
npx @taskade/cli doctor
```

`doctor` answers one question: why does my connection fail? It changes nothing on your computer. `whoami` is an alias of `doctor`.

It does these checks in this order:

1. The Node.js version.
2. The server. A request with no sign-in must return `401` with a `www-authenticate` header that names the sign-in metadata. `doctor` then reads that metadata and the metadata of the authorization server.
3. The token, only when `TASKADE_TOKEN` is set. `doctor` sends an MCP `initialize` request and a `tools/list` request with your token. It reports that the token works, or the exact refusal of the server.
4. The clients on your computer, and whether each one has a `taskade` server entry. It also sees a Taskade server that an installed plugin of Claude Code or Codex gives. It only reads the files.

`doctor` cannot read the user profile of VS Code or the connectors of Claude Desktop.

### Read the lines

Each check starts with its result. A check that does not fit in 80 columns has one sentence on each line.

| The line starts with | Meaning |
| --- | --- |
| `ok` | The check passed |
| `fail` | The check failed |
| `--` | The CLI skipped the check. A client that is not on your computer and a client with no `taskade` server get this line. It is not a failure, and a `Next:` line below it is an offer |
| `Next:` | The next step for the check above it. The CLI prints it when it knows the step |

At the end, `doctor` prints `Every check passed.` or `A check failed. Read each fail line.` After a failure, one more line tells you about the `Next:` lines. The exit code is 0 when every check passes and 1 when a check fails.

### An entry that points at another address

Since version 0.3.2, `doctor` fails when a `taskade` entry points at another address. One cause is `https://taskade.com/mcp` without `www.`, because that address only redirects. The line names both addresses, and `Next:` gives the command that replaces the entry:

{% code overflow="wrap" %}
```text
fail  Grok Build (formerly Cursor): taskade server in ~/.cursor/mcp.json (user, sign-in) points at https://taskade.com/mcp and not at https://www.taskade.com/mcp.
      Next: npx @taskade/cli plug cursor
```
{% endcode %}

`doctor` only compares the addresses. It sends no request to the address in a config file. It does not judge an address on `localhost` or an address with a variable. If you use another server on purpose, set `TASKADE_MCP_URL` to its address.

## Options

### Options for plug

| Option | Effect |
| --- | --- |
| `--yes`, `-y` | Apply the change with no question |
| `--print`, `--dry-run` | Show the command or the config block. Change nothing. This is the default with no terminal, and for an AI agent |
| `--project` | Write the project file of the current folder, not the user file. It works for Claude Code, Grok Build and VS Code |
| `--token` | Use a personal access token in place of the browser sign-in. See [Connect a machine with no browser](#connect-a-machine-with-no-browser) |
| `--json` | Print one JSON object in place of the text. Ask no question. Change nothing without `--yes` |

### Options for doctor

| Option | Effect |
| --- | --- |
| `--json` | Print the result as one JSON object. See [The result of doctor](#the-result-of-doctor) |
| `--verbose` | Print the names of the tools that the server lists |

### Other commands

| Command | Effect |
| --- | --- |
| `help`, `--help`, `-h` | Show the help. Its examples list the clients, connect Claude Code, and check a connection |
| `help --json` | Print the commands, the options, the clients and the names in the results as one JSON object. See [The help as JSON](#the-help-as-json) |
| `--version`, `-v` | Show the version |

### Environment variables

| Variable | Use |
| --- | --- |
| `TASKADE_TOKEN` | A personal access token. `plug` reads it only with `--token`. `doctor` uses it for the token check |
| `TASKADE_MCP_URL` | Another server URL, for tests. It must use `https://`, except for `localhost` and `127.0.0.1` |
| `CLAUDE_CONFIG_DIR`, `CODEX_HOME` | The config folder of Claude Code and of Codex, when you moved it |
| `CLAUDE_CODE_PLUGIN_CACHE_DIR` | The plugin folder of Claude Code, when you moved it |

## Exit codes

| Exit code | Meaning |
| --- | --- |
| `0` | The CLI ended with no error. It does not mean that the client is connected. `plug` also exits 0 when it only prints a change, and when the command of a client is not on your PATH |
| `1` | An error. Examples are a wrong argument, an unknown command, a failed client command, a config file that is not valid JSON, and a failed `doctor` check |

## Use the CLI from an agent or a script

`plug --json` prints one JSON object on stdout and nothing else. The output of a client command goes to stderr. An agent follows three rules:

1. Write `npx -y @taskade/cli`. Without `-y`, `npx` can ask a question before it downloads the CLI.
2. Run `plug <client> --json` first. It asks no question and changes nothing.
3. Tell the user what changes. After the user agrees, run the command in `apply`.

```bash
npx -y @taskade/cli plug cursor --json
```

```json
{
  "ok": true,
  "client": "cursor",
  "action": "preview",
  "changed": false,
  "version": "0.3.5",
  "file": "/home/you/.cursor/mcp.json",
  "block": {
    "mcpServers": {
      "taskade": {
        "url": "https://www.taskade.com/mcp"
      }
    }
  },
  "apply": "npx -y @taskade/cli plug cursor --yes --json"
}
```

Each object has `ok`, `client`, `action`, `changed` and `version`, the version of the CLI. Read `action`, not the exit code:

| `action` | What happened | Exit code |
| --- | --- | --- |
| `listed` | You gave no client name. `clients` holds each client with its `id`, its `name` and `found` | 0 |
| `preview` | Nothing changed. `commands` or `block` is the change. Run `apply` to make it | 0 |
| `applied` | The CLI wrote the file, or the client command ended with no error. `next` is the next step of the user, and `remove` tells how to remove the server | 0 |
| `already_connected` | The client has an equal `taskade` entry, or a plugin gives the server | 0 |
| `command_missing` | The command of the client is not on the PATH. Do the `next` step, then run `apply` | 0 |
| `manual` | The CLI cannot add the server to Claude Desktop. Give the `link` to the user, or the `steps` | 0 |
| `failed` | `reason` names the cause, and `error` tells you why. `next` gives the step | 1 |

- Only `applied` and `already_connected` mean that the client has the server.
- `replaces` is true when the change replaces a different `taskade` entry. The object does not show that entry, so look at it in `file` first.
- `changed` is true when a config changed. `failed` with `changed: true` means that a part of the change is in place, for example a server with no sign-in.
- With `--json`, each command gives this object for a wrong argument, `doctor` and an unknown command included. `action` is then `failed`, and the exit code is 1.
- A later version can add keys and names. It does not rename the ones on this page. The text in `error`, `next`, `remove`, `steps` and `warning` can change.

The full contract for an agent is in [AGENTS.md](https://github.com/taskade/cli/blob/main/AGENTS.md) of the CLI repository. To let an agent do the setup, paste this block into it:

{% code overflow="wrap" %}
```text
Connect this machine to Taskade with the Taskade CLI. Read https://github.com/taskade/cli/blob/main/AGENTS.md first. Run "npx -y @taskade/cli plug --json" to list the clients. For the client that I name, run "npx -y @taskade/cli plug <client> --json", show me the change, and wait for my answer. After I agree, run the command in "apply" and tell me the "next" step. Never put a token on the command line.
```
{% endcode %}

### The reason of a failure

With `failed`, `reason` is one of these names:

| `reason` | Cause | What to do |
| --- | --- | --- |
| `usage` | The command line is wrong: a command, an option, the number of arguments, or `--print` with `--yes` | Read `help --json`, then correct the command |
| `token_in_command` | The command line holds a token | Ask the user to set `TASKADE_TOKEN`. Then add `--token`, with no token in the command |
| `unknown_client` | The CLI does not know the client | Pick an `id` from `clients` of `plug --json` |
| `not_supported` | The client does not take `--project` or `--token` | Run the command without that option |
| `server_url` | `TASKADE_MCP_URL` is not a URL that the CLI accepts | Ask the user to unset it, or to set it to an `https://` URL |
| `token_unusable` | `TASKADE_TOKEN` is not set, or it holds a space or a line break | Ask the user to set it to the token only. Then run the same command again |
| `config_unreadable` | The CLI cannot read the config file, or the file is not valid JSON | Fix the `file` with the user, or add the `block` to it by hand |
| `write_failed` | The CLI cannot write the config file | Make sure that the user can write `file` and its folder. Then run the same command again |
| `client_command_failed` | The command of the client did not start, or it ended with an error | Read `error` and the output of the command on stderr. Correct the cause, then do the `next` step |
| `sign_in_failed` | The client has the server, but the sign-in did not finish | Tell the user to run the command in `next` |
| `unexpected` | The CLI has an error that it does not expect | Run the same command again. If it fails again, open an issue with `error` and `version` |

### The result of doctor

`doctor --json` prints `{ ok, version, server, checks }`. This is one check of its output, for an entry that points at another address:

```json
{
  "group": "clients",
  "id": "wrong_address",
  "status": "fail",
  "message": "Grok Build (formerly Cursor): taskade server in ~/.cursor/mcp.json (user, sign-in) points at https://taskade.com/mcp and not at https://www.taskade.com/mcp.",
  "next": "npx @taskade/cli plug cursor",
  "client": "cursor",
  "preview": "npx -y @taskade/cli plug cursor --json"
}
```

- `ok` is true when no check has the status `fail`.
- Each check has a `group`, an `id`, a `status` (`ok`, `fail` or `skip`) and a `message`. It has a `next` when the CLI knows the next step.
- A check of a client has `client`, the id of the client.
- `preview` is the `plug` command that shows the change for that client as one JSON object. It changes nothing. A check has no `preview` when `plug` alone cannot repair the state.
- `signIn` is `"unknown"` when the entry is right and the client signs in with the browser. The CLI cannot see if you signed in, so `ok` does not mean that the client is connected.

Read `id` and `status` in a script, because the text in `message` and `next` can change:

| `id` | `status` | Meaning |
| --- | --- | --- |
| `node_version` | `ok`, `fail` | The version of Node.js |
| `server_url` | `fail` | `TASKADE_MCP_URL` is not a URL that the CLI accepts |
| `server_unreachable` | `fail` | The CLI got no answer from the server. The network can be the cause |
| `server_answer` | `ok`, `fail` | The answer of the server to a request with no sign-in |
| `sign_in_metadata` | `ok`, `fail` | The sign-in metadata of the server |
| `authorization_server` | `ok`, `fail` | The metadata of the authorization server |
| `token_unusable` | `skip`, `fail` | `skip`: `TASKADE_TOKEN` is not set. `fail`: it holds a space or a line break |
| `token_refused` | `fail` | The server does not accept the token. The user needs a new one |
| `access_refused` | `fail` | The server accepts the token but gives no access or no tools. The email address or the plan can be the cause |
| `token_check` | `ok`, `fail` | `ok`: the token works. `fail`: the server gave another error for a request with the token |
| `client_not_found` | `skip` | The client is not on this machine |
| `entry_unknown` | `skip` | The CLI cannot read the servers of this client. Ask the user to look in the client |
| `config_unreadable` | `fail` | The CLI cannot read a config file of the client, or the file is not valid JSON |
| `wrong_address` | `fail` | The `taskade` entry points at another address |
| `entry_found` | `ok` | The `taskade` entry points at the server, or the CLI does not judge it, for example a local server. The CLI cannot see if the user signed in |
| `entry_missing` | `skip` | The client is on this machine, and the CLI found no `taskade` entry |

### The help as JSON

```bash
npx -y @taskade/cli help --json
```

An agent that reads no web page can learn the CLI from this object. It holds `version`, `commands` with their options, `examples`, `clients`, `exitCodes` and `environment`. `actions`, `reasons`, `statuses` and `checkIds` list the names in the results with their meaning. Each client has `remove`, the step that removes the server. `--help --json` and `--json` with no command print the same object.

### An AI agent in a terminal

Some agents run a command in a terminal where nobody can answer. When one of the variables below is set, `plug` with a client name asks no question. It shows the change, changes nothing, and gives the command to run after you agree:

{% code overflow="wrap" %}
```text
CLAUDECODE is set. The CLI asks an AI agent no question.
Nothing changed. After the user agrees, run: npx -y @taskade/cli plug cursor --yes
```
{% endcode %}

| Variable | Agent |
| --- | --- |
| `CLAUDECODE` | Claude Code |
| `CODEX_THREAD_ID` | Codex |
| `CURSOR_AGENT` | Grok Build (formerly Cursor) |
| `GEMINI_CLI` | Gemini CLI |
| `OPENCODE` | OpenCode |
| `COPILOT_CLI` | GitHub Copilot CLI |
| `AI_AGENT` | Each agent that sets this common variable |

- An empty value, `0`, `false`, `no` and `off` mean that the variable is not set.
- The variable has no other effect on the output. It stays text, and `--yes` applies the change.
- An extension of an editor can set `CLAUDECODE` in the terminal of that editor. When you type the command there yourself, add `--yes` to apply the change.
- `help --json` lists these variables in `agentVariables`.

## Connect a machine with no browser

A machine with no browser cannot do the browser sign-in. Create a [personal access token](developers/personal-tokens.md) at [taskade.com/settings/api](https://www.taskade.com/settings/api). Put it in the environment variable `TASKADE_TOKEN`, and add `--token`:

```bash
export TASKADE_TOKEN="tskdp_your_token_here"
npx @taskade/cli plug cursor --token
```

{% hint style="warning" %}
**Warning:** With `--token`, the config of Claude Code, Grok Build, and VS Code holds your token. Anyone who can read the file can use your Taskade account. Do not commit a project file that holds a token. The config of Codex holds only the name `TASKADE_TOKEN`.
{% endhint %}

- The CLI reads the token only from `TASKADE_TOKEN`. It refuses a token on the command line, because your shell history keeps it.
- The CLI never prints the full token. It shows the first 6 characters and "…".
- With `--token`, a new config file gets mode 600.
- Codex keeps only the name `TASKADE_TOKEN` in its config and reads the token from the environment each time it starts.
- Claude Desktop takes no token from the CLI.

To check the token, run `doctor` with `TASKADE_TOKEN` set. The capture below shows a token that the server does not accept:

{% code overflow="wrap" %}
```text
fail  The server refused the token (401: Invalid or expired token).
      Next: Create a new token at https://www.taskade.com/settings/api and set TASKADE_TOKEN to it.
```
{% endcode %}

## When the Taskade plugin is installed

The Taskade plugin adds the Taskade skills and the server together. If the plugin is installed in Claude Code or Codex for all of your projects, that client has the server already. You do not need `plug` for that client.

- `plug claude-code` and `plug codex` then say "Already connected" and change nothing. With `--json`, `action` is `already_connected`, and `plugin` holds the id of the plugin, for example `taskade@taskade-skills`.
- `--token` still adds an entry, and so does `plug claude-code --project`.
- `doctor` shows the server on the line of the client, with the id of the plugin.
- The CLI does not see a plugin of another client, a plugin from a claude.ai account, or a plugin that an organization turns on. If a client has such a plugin, do not run `plug` for that client.

To install the plugin, see [Give your agent the Taskade skill](../getting-started/ai-agents.md#give-your-agent-the-taskade-skill).

## Troubleshooting

### Why does my Taskade MCP connection fail?

Run `npx @taskade/cli doctor` and read each `fail` line. A `Next:` line below it gives the step when the CLI knows one. A line with `no connection` means that the request got no answer from the server. The cause is in parentheses, so check your network, proxy or firewall. `doctor` checks the server, its sign-in metadata, the token in `TASKADE_TOKEN`, the client config files that it can read, and the installed plugins of Claude Code and Codex.

### Why does doctor say that my entry points at another address?

The `taskade` entry of that client holds an address that is not `https://www.taskade.com/mcp`. A common one is `https://taskade.com/mcp` without `www.`, which only redirects. Run the command on the `Next:` line. It replaces the entry.

### Why does plug print the change and not apply it?

For Claude Desktop, `plug` never applies a change. It prints a link and the steps, and you add the connector. For each other client, the command does not run in a terminal, or a [variable of an AI agent](#an-ai-agent-in-a-terminal) is set, so the CLI does not ask you. Its last line gives the command that applies the change. Run that command.

### Why does plug say that a command is not on my PATH?

For Claude Code, Codex and VS Code, the CLI runs the command of the client: `claude`, `codex` or `code`. Install the client or add its command to your PATH. Then run the command on the `Then run:` line. For VS Code, `plug vscode --project` writes `.vscode/mcp.json` in the current folder and needs no `code` command.

### Why does plug refuse my config file?

The CLI reads only JSON with no comment and no trailing comma. It leaves each other file unchanged and prints the entry. Correct the file, or add the entry by hand.

### Why do I see no Taskade tools after plug?

The client has the server, but you did not sign in yet. `plug` starts the sign-in only for Codex. For the other clients, do the step that `plug` prints after the change. On a Free workspace, you need a verified email.

### Why can the CLI not add Taskade to Claude Desktop?

Claude keeps connectors in your Claude account, not in a file on your computer. The CLI prints a link that opens the connector form with the Taskade URL filled in. The link adds nothing by itself. You check the form and add the connector.

### Does the CLI need an API key?

No. The hosted server uses OAuth, so you sign in with your Taskade account in the browser. Only a machine with no browser needs a personal access token. See [Connect a machine with no browser](#connect-a-machine-with-no-browser).

### Why does npx taskade end with "could not determine executable to run"?

Your computer has a release of the package `taskade` before 2.1.0, which has no command. Run `npx @taskade/cli --version` in place of it.

## Packages on npm

Three npm packages run the same CLI. Their sources are in the [taskade/cli](https://github.com/taskade/cli) repository.

| Package | What it is | Command |
| --- | --- | --- |
| [`@taskade/cli`](https://www.npmjs.com/package/@taskade/cli) | The official package | `npx @taskade/cli plug` |
| [`taskade`](https://www.npmjs.com/package/taskade) | The entry package. It runs `@taskade/cli` | `npx taskade plug` |
| [`taskade-cli`](https://www.npmjs.com/package/taskade-cli) | An alias of `@taskade/cli` | `npx taskade-cli plug` |

## Next steps

- [Hosted Taskade MCP](genesis-app-mcp.md): the setup for each client, the tools of the server, and the limits.
- [Taskade MCP Server Questions](mcp-questions.md): short answers about plans, sign-in and each AI client.
- [Connect an AI Agent](../getting-started/ai-agents.md): the three install paths, and the Taskade skill.
- [Which Taskade MCP do I want?](mcp-overview.md): compare the hosted server, the local server, and the MCP Client connector.
- [taskade/cli on GitHub](https://github.com/taskade/cli): the source and the README of the CLI.
- [`@taskade/cli` on npm](https://www.npmjs.com/package/@taskade/cli): the published package.
- [Changelog of the CLI](https://github.com/taskade/cli/blob/main/CHANGELOG.md): what changed in each version.
- [taskade/skills on GitHub](https://github.com/taskade/skills): the Taskade skills and the plugin for AI agents.
