import { test } from "node:test";
import assert from "node:assert/strict";
import { DISALLOWED_BUILTIN_TOOLS } from "../builtin-tools.js";

test("turns off the built-in Bash family so commands go to Hivemind's shell tool", () => {
  for (const name of ["Bash", "BashOutput", "KillShell"]) {
    assert.ok(DISALLOWED_BUILTIN_TOOLS.includes(name), `${name} should be disallowed`);
  }
});

test("still turns off the built-in Skill tool", () => {
  assert.ok(DISALLOWED_BUILTIN_TOOLS.includes("Skill"));
});
