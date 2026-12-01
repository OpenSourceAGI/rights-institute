---
title: 🦾 Coding Agent Harness
---

The merged table has 12 tools, sorted by stars. I added Paperclip, CrewAI, Paradev and Semantica, which you mentioned earlier, and kept the 8 harnesses from before. Paradev was formerly called Superset, so its CLI command is still `superset`. [github](https://github.com/paradevai/paradev)

| # | | Tool | Type | Stars | Best fit | Standout features | Main tradeoff |
|---|---|---|---|---|---|---|
| 1 |  | [OpenCode](https://github.com/anomalyco/opencode) | Harness | 230.3k  | Interactive coding with specialized agents | Build and Plan modes, general subagent, desktop app (beta)  | Permission config needs review, and Plan mode is not a sandbox |
| 2 |  | [Codex CLI](https://github.com/openai/codex) | Harness | 137.0k  | OpenAI-centered local coding | Local terminal agent, ChatGPT sign-in or API key, Apache-2.0  | Model access and accounts are separate from the client |
| 3 |  | [Pi](https://github.com/earendil-works/pi) | Harness | 124.9k  | Building your own harness | Shareable extension packages, TypeScript SDK, RPC, print and JSON modes, MIT  | No built-in sub-agents, plan mode, or permission system |
| 4 |  | [Paperclip](https://github.com/paperclipai/paperclip) | Orchestrator | 118.3k  [github](https://github.com/paperclipai/paperclip) | Running a company of agents from one dashboard | Org charts, goals, budgets and cost hard-stops, governance and approvals, heartbeats, routines, plugins, MCP gateway, MIT  [github](https://github.com/paperclipai/paperclip) | It is not an agent framework. You bring your own agents (Claude Code, Codex, OpenClaw and others).  [github](https://github.com/paperclipai/paperclip) |
| 5 |  | [Gemini CLI](https://github.com/google-gemini/gemini-cli) | Harness | 109.5k  | Enterprise Gemini Code Assist | Multimodal input, MCP, headless JSON, GEMINI.md, VS Code companion  | Enterprise-only now. Free and AI Pro/Ultra access moved to Antigravity CLI.  |
| 6 |  | [OpenHands](https://github.com/OpenHands/OpenHands) | Orchestrator | 94.7k  | Self-hosted control center for many agents | Agent Canvas, ACP agents, Docker, VM and cloud backends, schedule and webhook automations  | No sandbox by default, so the agent gets full filesystem access  |
| 7 |  | [Cline](https://github.com/cline/cline) | Harness | 72.0k  | IDE, terminal and desktop coding with approvals | Plan and Act modes, checkpoints, multi-agent teams, cron schedules, headless CI, SDK  | Approval prompts slow it down unless you enable auto-approve |
| 8 |  | [CrewAI](https://github.com/crewAIInc/crewAI) | Framework | 61.4k  [github](https://github.com/crewAIInc/crewAI) | Role-based multi-agent workflows in Python | Role-playing autonomous agents, Crews and Flows, MIT  [github](https://github.com/crewAIInc/crewAI) | It is a library you code against, not a ready-to-run workspace |
| 9 |  | [Aider](https://github.com/Aider-AI/aider) | Harness | 50.3k  | Git-centered pair programming | Repo map, auto-commits, lint and test loop, voice input  | Not built for multi-agent orchestration |
| 10 |  | [DeepAgents Code](https://github.com/langchain-ai/deepagents) | Harness | 31.7k  | Memory-heavy, multi-step work | Persistent memory, sub-agents, sandbox backends, LangSmith tracing  | Opinionated stack on LangGraph |
| 11 |  | [Paradev](https://github.com/paradevai/paradev) | Orchestrator | 17.0k  [github](https://github.com/paradevai/paradev) | Running many coding agents in parallel | Each task gets its own Git worktree, branch and terminal. It supports Claude Code, Codex, OpenCode, Gemini, Cursor Agent and more, and has a diff viewer, in-app browser, CLI/SDK/MCP, mobile apps and automations. MIT.  [github](https://github.com/paradevai/paradev) | Windows isn't supported yet. Automations, remote access and cloud workspaces need paid plans. Worktrees don't sandbox processes.  [github](https://github.com/paradevai/paradev) |
| 12 |  | [Semantica](https://github.com/semantica-agi/semantica) | Context layer | 14.9k  | Auditable agent memory and decisions | Context and knowledge graphs, W3C PROV-O provenance, deterministic reasoning with no LLM required, Python  | Infrastructure under an agent stack, not an agent runner. Star count says little about production use. |
| 13 |  | [mini-swe-agent](https://github.com/SWE-agent/mini-swe-agent) | Harness | 10.2k  | Learning or modifying a minimal agent | Bash-only, linear history, about 100-line core, over 74% on SWE-bench Verified  | Deliberately minimal |


## Before installing

Run the installation commands in VS Code's integrated terminal, not in
Claude Code's chat input.

The shell examples below target macOS, Linux, or Windows through WSL.
Use the linked project documentation for native Windows installation.

- Install Node.js and npm for the npm-based commands.
- Pi requires Node.js 22.19 or newer.
- Install Python and pip for Aider and mini-swe-agent.
- Run each agent from the project directory where you want it to work.
- Configure model authentication separately for each agent.
- Review remote installer scripts before executing commands that pipe
  downloaded content directly into a shell.

Check the tools available in your terminal:

```bash
node --version
npm --version
python --version
python -m pip --version
```

If your system uses `python3` instead of `python`, substitute `python3`
in the Python commands below.

## DeepAgents Code

DeepAgents Code, launched with `dcode`, is a terminal coding agent built
on the Deep Agents SDK.

### CLI installation

Install using the official installer:

```bash
curl -LsSf [https://langch.in/dcode](https://langch.in/dcode) | bash
```

Start it from your project directory:

```bash
dcode
```

Configure credentials for your chosen model provider during setup.

Installing the `deepagents` Python library alone is not the same as
installing the `dcode` terminal application.

### Best features

- Persistent memory carries project conventions and learned patterns
  across conversations.
- Task-specific subagents support parallel delegation.
- Remote sandboxes can execute tools away from your local machine.
- Goals and rubrics provide explicit criteria for checking completion.
- Context compaction summarizes older messages and offloads originals
  to storage.
- LangSmith tracing helps inspect and debug agent operations.

## Pi

Pi is a minimal, extensible agent harness designed to adapt to your
workflow.

### CLI installation

Install globally with npm:

```bash
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
```

Start Pi from your project directory:

```bash
pi
```

Inside Pi, connect a supported subscription or API key:

```text
/login
```

Alternatively, use the official macOS/Linux installer, which can install
the required Node.js version if needed:

```bash
curl -fsSL [https://pi.dev/install.sh](https://pi.dev/install.sh) | sh
```

Choose either the npm method or the installer rather than running both.

### Best features

- Extensions, skills, prompt templates, and themes customize behavior
  and presentation.
- Pi packages bundle customizations for distribution through npm or Git.
- A TypeScript SDK lets you embed the agent in your own application.
- RPC supports external programmatic control.
- Print and JSON modes support automation outside an interactive terminal.
- The monorepo includes reusable model, agent-runtime, and terminal-UI
  libraries.

## OpenCode

OpenCode provides an interactive coding workflow with configurable
primary agents and subagents.

### CLI installation

Install the current OpenCode CLI package:

```bash
npm install -g @opencode/cli@latest
```

Verify the installation and launch it:

```bash
opencode --version
opencode
```

Alternatively, use the official OpenCode 2 installer:

```bash
curl -fsSL [https://opencode.ai/v2/install](https://opencode.ai/v2/install) | bash
```

Choose one installation method.

The older `opencode-ai` package and the current package both use the
`opencode` command. Avoid mixing installations that compete for the
same executable.

### Best features

- Build and Plan agents provide distinct implementation and analysis
  workflows.
- Specialized subagents support repository exploration and delegated work.
- Custom agents can use different models, prompts, and permissions.
- JSON and Markdown definitions make agent configuration easy to
  version with a project.
- Child-session navigation lets you inspect delegated work separately
  from the main conversation.
- Permission policies control which actions run automatically, require
  approval, or are denied.

## Codex CLI

Codex CLI is OpenAI’s open-source coding agent that runs locally on
your computer.

### CLI installation

Install globally with npm:

```bash
npm install -g @openai/codex
```

Start Codex from your project directory:

```bash
codex
```

Follow the sign-in flow to connect your ChatGPT account, or configure
API-key authentication using the official documentation.

Alternatively, use the official macOS/Linux standalone installer:

```bash
curl -fsSL [https://chatgpt.com/codex/install.sh](https://chatgpt.com/codex/install.sh) | sh
```

Choose one installation method.

### Best features

- A local terminal interface supports repository-based coding workflows.
- Sandbox and approval controls distinguish permitted execution from
  actions requiring additional authorization.
- Editor integration options support workflows in VS Code and related
  editors.
- The app-server interface provides a programmatic foundation for
  clients and integrations.

## Gemini CLI

Gemini CLI is an open-source terminal agent with code, multimodal,
and automation capabilities.

### CLI installation

Install the stable release globally with npm:

```bash
npm install -g @google/gemini-cli@latest
```

Start Gemini CLI from your project directory:

```bash
gemini
```

Alternatively, try it without a persistent global installation:

```bash
npx @google/gemini-cli
```

Follow the authentication instructions for your account.

The repository currently positions this CLI around enterprise Code Assist
and legacy paid API or Vertex access. It directs free individual and
Google AI Pro/Ultra users toward Antigravity CLI. Check current account
eligibility before configuring access.

### Best features

- Multimodal context can include images, PDFs, and sketches.
- MCP servers extend the agent with external tools.
- Non-interactive execution supports scripts and automated workflows.
- JSON and streaming JSON output support machine-readable integrations.
- `GEMINI.md` context files provide persistent project instructions.
- Documentation covers checkpointing, sandboxing, trusted folders,
  and a VS Code companion.

## Aider

Aider focuses on AI pair programming inside an existing Git repository.

### CLI installation

Install and run Aider's installation helper:

```bash
python -m pip install aider-install
aider-install
```

Start Aider from your project directory:

```bash
aider
```

Configure your selected model and provider credentials before making
model requests. Model-specific setup is documented in Aider's
[model connection guide](https://aider.chat/docs/llms.html).

### Best features

- A repository map supplies structural context about the codebase.
- Automatic Git commits make generated changes easier to inspect
  and undo.
- Automatic linting and testing can feed failures back into the
  editing workflow.
- Support for cloud and local models gives you deployment flexibility.
- Images and web pages can provide additional context.
- Voice input supports spoken coding requests.

## mini-swe-agent

mini-swe-agent is a deliberately small software-engineering agent
designed to be understandable and easy to modify.

### CLI installation

Create an isolated Python environment and install the package:

```bash
python -m venv ~/.venvs/mini-swe-agent
source ~/.venvs/mini-swe-agent/bin/activate
python -m pip install mini-swe-agent
```

Start the CLI from your project directory:

```bash
mini
```

In a new terminal, reactivate the environment before running it:

```bash
source ~/.venvs/mini-swe-agent/bin/activate
mini
```

Alternatively, try it in a temporary managed environment using `uv`:

```bash
python -m pip install uv
uvx mini-swe-agent
```

Configure the model and provider credentials using the project's
quickstart instructions.

### Best features

- The agent class is roughly 100 lines of Python; the complete project
  also includes model, environment, and execution support.
- Bash is the sole action interface, avoiding a large catalog of
  specialized tools.
- Linear message history makes execution trajectories easier to inspect.
- Independent command execution simplifies swapping execution backends.
- Local and containerized environments support different testing and
  isolation needs.
- A CLI, Python bindings, batch inference, and a trajectory browser
  support experimentation.

## Which should you try first?

These are workflow recommendations, not benchmark rankings.

| Your priority | Start with | Reason |
| --- | --- | --- |
| Interactive coding with specialized roles | OpenCode | Built-in primary agents, subagents, and configurable permissions |
| Persistent project learning and delegated work | DeepAgents Code | Memory, parallel subagents, and workflow-oriented capabilities |
| A harness you can embed and heavily customize | Pi | SDK, RPC, and packageable extensions |
| An OpenAI-centered terminal workflow | Codex CLI | Local coding agent with sandbox and approval controls |
| Enterprise Gemini integration | Gemini CLI | Code Assist-oriented terminal and automation features |
| Git-centered pair programming | Aider | Repository mapping, commits, and lint/test feedback |
| Minimal, inspectable agent experiments | mini-swe-agent | Small core, bash-only actions, and linear trajectories |

## Using these alongside Claude Code in VS Code

These tools are separate agents, not Claude Code plugins.

| Agent | Launch command |
| --- | --- |
| DeepAgents Code | `dcode` |
| Pi | `pi` |
| OpenCode | `opencode` |
| Codex CLI | `codex` |
| Gemini CLI | `gemini` |
| Aider | `aider` |
| mini-swe-agent | `mini` |

- Run interactive agents in separate VS Code terminal tabs.
- Test one agent at a time before introducing concurrent workflows.
- Use separate branches or worktrees when multiple agents may edit files.
- Configure authentication independently for each tool.
- Start with repository analysis before allowing edits or shell execution.
- Use external isolation when tool permissions alone do not provide
  the boundaries you need.

## How to compare them fairly

Use a fixed task set rather than GitHub stars as your quality measure.

1. Use the same repository revision and task description.
2. Keep the model and budget consistent where possible.
3. Record task completion, test results, elapsed time, and usage cost.
4. Track human interventions and permission approvals.
5. Inspect the resulting diff for unrelated changes.
6. Repeat tasks before drawing conclusions from a single run.

When tools require different models, label the result as a comparison
of complete agent systems rather than harnesses alone.