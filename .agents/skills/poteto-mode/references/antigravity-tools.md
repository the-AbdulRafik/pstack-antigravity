# Google Antigravity Tool Mapping for pstack

pstack skills originated with Cursor and Claude Code tool semantics (`AskUserQuestion`, the `Agent` tool, `TaskCreate`/`TaskUpdate`, `opus`/`sonnet` model names). 

In Google Antigravity, the skills and playbooks operate through Antigravity's native agentic runtime and Gemini model family. This document defines the exact platform mapping for tools, execution models, and workspace isolation.

---

## 1. Tool Action Mappings

| Upstream / Claude Action | Google Antigravity Native Equivalent | Architecture & Notes |
| :--- | :--- | :--- |
| **Ask the human a question** (`AskUserQuestion`) | `ask_question` | Renders an interactive modal in the UI with discrete selectable options and custom write-in fallback. |
| **Dispatch a subagent** (`Agent` / `Task`) | `invoke_subagent` | Dispatches specialized subagents with explicit `Role`, `Prompt`, and `Model`. |
| **Workspace Isolation** | `Workspace: "branch"` or `"share"` | Spawns workers inside an isolated git branch or worktree, preventing working copy clobbering. |
| **Background Execution** | Agent Manager & `swarm` | Reactive wakeups notify the orchestrator when subagents or commands complete without polling loops. |
| **Live Progress Tracking** | `update_steps` & `update_focus` | Streams live checklist steps and high-level phase summaries directly to the Antigravity UI. |
| **Plan & Step Checkpoint** (`todo.md`) | Antigravity Plan Artifact | Generated via `write_file` with `ArtifactMetadata: { RequestFeedback: true }` (interactive Proceed Gate). |
| **File Read** | `read_file` | Direct byte/line ranged read. |
| **File Create / Edit** | `write_file` / `edit_file` | Strict drop-in replacement with regex/exact target verification. |
| **Run Shell Command** | `run_command` | Executes in workspace shell (PowerShell/Bash) with background task fallback (`WaitMsBeforeAsync`). |
| **Web Search** | `search_web` | Native Grounded Google Search. |

---

## 2. Gemini Helium & Hydrogen Model Tier Configuration

In Google Antigravity, model tiers map directly to the **Gemini Helium** and **Gemini Hydrogen** providers across four thinking levels (`Low`, `Medium`, `High`, `XHigh`):

| pstack Role Tier | Upstream Slugs | Antigravity Model Mapping | Antigravity `Model` Slug |
| :--- | :--- | :--- | :--- |
| **Strongest Judgment** | `fable` / `gpt-6-astra` | Gemini Helium (Extra High Thinking) | `Model: "Gemini Helium (XHigh)"` |
| **Coordinator & Default** | `opus` / `gpt-6-sol` | Gemini Helium (High Thinking) | `Model: "inherit"` or `"Gemini Helium (High)"` |
| **Worker / Coding** | `sonnet` / `gpt-6-sol` | Gemini Helium (Medium Thinking) | `Model: "Gemini Helium (Medium)"` |
| **Linter / Sweeper** | `haiku` / `gpt-6-luna` | Gemini Helium (Low Thinking) | `Model: "Gemini Helium (Low)"` |
| **Diverse Review Panel** | Multi-vendor | Helium + Hydrogen across thinking levels | `["inherit", "Gemini Helium (High)", "Gemini Hydrogen (High)", "Gemini Helium (Low)"]` |

---

## 3. Subagent Governance & Directed Acyclic Graph (DAG)

To prevent infinite recursion, subagents are strictly leaf nodes:
1. `poteto-agent`: General code-writing worker. Executes in isolated `Workspace: "branch"` using `Model: "Gemini Helium (Medium)"`.
2. `comment-sicko`: Aggressive comment and suppression remover. Runs on `Model: "Gemini Helium (Low)"`.
3. `thermo-nuclear-review`: Read-only empirical audit gate. Cannot spawn subagents (`EnableSubagentTools: false`) and cannot mutate files (`EnableWriteTools: false`).
