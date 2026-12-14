// Claude Code built-in tools the proxy turns off.
//
// Skill collides with Hivemind's load_skill MCP tool; the built-in one does
// not know about Hivemind skills.
//
// The Bash family would run commands inside this proxy container, which is
// Alpine with neither bash nor zsh, so every command failed with "No suitable
// shell found". Even with a shell it would be the wrong machine: the agent's
// files and Python live in the workspace container. With these off, the agent
// runs commands through Hivemind's shell tool, which executes there.
export const DISALLOWED_BUILTIN_TOOLS = Object.freeze([
  "Skill",
  "Bash",
  "BashOutput",
  "KillShell",
]);
