# Engineering tools

Read [AGENTS.md](../AGENTS.md) before changing code. Codex discovers the [UB Mode skill](../.agents/skills/ub-mode/SKILL.md) in this checkout. Other agents can read the same file. The [upstream project](https://github.com/unclebob/ub-mode/tree/3da62bf3fcfd2034de41f30d920d2739e566171f) ships one skill and names four companion tools. We kept its [MIT license](../.agents/skills/ub-mode/LICENSE), broadened the trigger to code reviews and replaced the instruction to push to the main branch with this project's release rules.

## Run the checks

Run `npm ci` once. Use [uv](https://docs.astral.sh/uv/guides/scripts/) for the isolated Python 3.11+ tools. The first run downloads the locked dependencies and TypeScript grammars. The site build needs neither Python nor Java.

```sh
uv run --locked .agents/quality.py
uv run --locked .agents/quality.py mutate
```

- [Crapper](https://github.com/unclebob/crapper) scores functions in `lib/` against fresh test coverage. If a score reaches 10, cover missing behavior or simplify the function.
- [Dryer](https://github.com/unclebob/dryer) compares functions across `app/` and `lib/`. The check fails for pairs with structural similarity of 0.8 or higher. Look for a decision the two functions should share.
- [Mutator](https://github.com/unclebob/mutator) runs `npm test` against changes to `lib/` in a temporary copy. Add a test for observable behavior a surviving change would break. A report with zero mutation sites means the tool found no operators to change.

Use the site's browser tests for routes and interactions. The coverage report measures `lib/` only.

## Inspect dependencies

After the checks, run `uv run --locked .agents/quality.py uml` with [Clojure CLI](https://clojure.org/guides/install_clojure) and Java 21+. The [UML Viewer](https://github.com/unclebob/uml-viewer) generator and metrics overlay run without the desktop companion agent. Open `.metrics/site.edn` as text. Follow `:edges` from each importer to its dependency. Find its `:file` in `:classes` for coverage, complexity and mutation results. The scanner resolves relative imports and can miss path aliases. Keep generated reports out of Git.

## Update the tools

Review upstream changes, licenses and the companion list. Keep the skill's local release rule. Update full Git revisions in [the skill](../.agents/skills/ub-mode/SKILL.md), [Python launcher](../.agents/quality.py) and [viewer dependencies](../.agents/uml.edn) as needed. Refresh Python dependencies with `uv lock --script .agents/quality.py --upgrade` and rerun all three commands.

The Python tools use `tree-sitter-language-pack` 1.29.0. [Version 2 removed the parser functions](https://github.com/xberg-io/tree-sitter-language-pack/releases/tag/v2.0.0) they import. Remove the compatibility limit when the tools support the new API.
