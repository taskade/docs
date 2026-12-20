# Taskade documentation

Describe an app in one prompt, and Taskade Genesis builds it as a live app with its data in projects, its AI agents and its automations. You can share the app with a link, put it on your own domain (Starter and up), let visitors sign in, or start from a ready App Kit.

## Where to start

* Build an app from a prompt: [taskade.com/create](https://www.taskade.com/create)
* Start from a ready App Kit: [taskade.com/apps](https://www.taskade.com/apps)
* Read how Taskade Genesis works: [Taskade Genesis overview](https://docs.taskade.com/taskade-genesis/genesis)
* Connect your AI agent to Taskade: [Connect an AI Agent](https://docs.taskade.com/quick-start/ai-agents)

## About this repository

This repository is the source of [docs.taskade.com](https://docs.taskade.com), the documentation for Taskade, Taskade Genesis and Taskade EVE. GitBook syncs the `main` branch to the site, and GitHub shows this file only on the repository page.

## Developer links

| Resource | Link |
| --- | --- |
| Documentation site | [docs.taskade.com](https://docs.taskade.com) |
| REST API reference | [taskade.com/docs/rest](https://www.taskade.com/docs/rest) |
| OpenAPI spec, REST API v1 | [taskade.com/api/documentation/v1/json](https://www.taskade.com/api/documentation/v1/json) |
| OpenAPI spec, Action API v2 (beta) | [taskade.com/api/documentation/v2/json](https://www.taskade.com/api/documentation/v2/json) |
| Hosted MCP server (add it to your MCP client) | `https://www.taskade.com/mcp` |
| MCP guide | [taskade.com/docs/mcp](https://www.taskade.com/docs/mcp) |
| MCP server package and agent plugin (open source) | [github.com/taskade/mcp](https://github.com/taskade/mcp) |
| `llms.txt` | [taskade.com/llms.txt](https://www.taskade.com/llms.txt) |
| Personal access tokens | [taskade.com/settings/api](https://www.taskade.com/settings/api) |

## Contribute

`SUMMARY.md` is the navigation of the site. Each entry links a page title to its Markdown file. A file that is not in `SUMMARY.md` does not appear on the site. The root `README.md` is the home page of the site.

To change a page:

1. Read [contributing.md](https://github.com/taskade/docs/blob/main/contributing.md), [AGENTS.md](https://github.com/taskade/docs/blob/main/AGENTS.md) and [SECURITY.md](https://github.com/taskade/docs/blob/main/SECURITY.md).
2. Find the file of the page in [SUMMARY.md](https://github.com/taskade/docs/blob/main/SUMMARY.md).
3. Edit the file. Keep the GitBook blocks of the page as they are.
4. If you move or rename a file, add a redirect to [.gitbook.yaml](https://github.com/taskade/docs/blob/main/.gitbook.yaml).
5. Run `node .github/scripts/check-facts.mjs` and `node .github/scripts/check-twins.mjs --offline`.
6. Open a pull request against `main`.

## License

The content of this repository is under the [Creative Commons Attribution 4.0 International](https://github.com/taskade/docs/blob/main/LICENSE) license.
