# Gemini Helium & Hydrogen Model Matrix

`pstack-antigravity` eliminates dependencies on expensive proprietary model tiers (`opus`, `fable`, `gpt-6-astra`), running natively on Google Antigravity's **Gemini Helium** and **Gemini Hydrogen** model providers.

| Role | Antigravity Model | Effort | Responsibility |
| :--- | :--- | :--- | :--- |
| **Coordinator** | `inherit` / `Gemini Helium (High)` | High | Matches playbooks, enforces invariants, writes plan artifacts |
| **Strongest Judgment** | `Gemini Helium (XHigh)` | XHigh | Complex architecture, race conditions, and deep synthesis |
| **Worker Delegate** | `Gemini Helium (Medium)` | Medium | Writes and edits code in isolated branch workspaces |
| **Comment Stripper** | `Gemini Helium (Low)` | Low | Ultra-fast AST comment deletion and corpse cleanup |
| **Security Auditor** | `inherit` / `Gemini Helium (High)` | High / XHigh | Read-only independent audit with empirical verification gate |
| **Code Quality** | `inherit` / `Gemini Hydrogen (High)` | High | Enforces 1,000-line limit and flags spaghetti branching |
