---
name: pi-extension-development
description: Create and maintain pi coding agent extensions. Use when building extensions, adding tools/commands, debugging, or packaging extensions. Skill development and automation scripting included.
---

# Pi Extension Development

Create, test, and publish pi extensions with consistent structure.

## Quick Start

`````bash
# 1. Create structure
mkdir -p my-extension/extensions
cd my-extension

# 2. Create package.json
cat > package.json << 'EOF'
{
  "name": "@wese/pi-my-extension",
  "version": "1.0.0",
  "type": "module",
  "pi": { "extensions": ["./extensions"] },
  "peerDependencies": {
    "@mariozechner/pi-coding-agent": "*",
    "@sinclair/typebox": "*"
  }
}
EOF

# 3. Create extension
cat > extensions/index.ts << 'EOF'
import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";

export default function myExtension(pi: ExtensionAPI) {
  pi.registerTool({
    name: "my_tool",
    label: "My Tool",
    description: "Does something",
    parameters: Type.Object({ input: Type.String() }),
    async execute(_toolCallId, params) {
      return { content: [{ type: "text", text: `Result: ${params.input}` }] };
    },
  });
}
EOF
EOF

# 4. Test locally
pi -e ./my-extension -p "Use my_tool with input 'hello'"
```bash

## Critical Requirements

| Requirement | Value | Common Mistake |
|-------------|-------|----------------|
| `type` | `"module"` | Forgetting ESM |
| Extensions path | `"./extensions"` | Using glob `"./extensions/**/*.ts"` |
| Extension directory | `extensions/` | Using `src/` |

**Important:** Use `"./extensions"` (directory path), NOT glob patterns. Glob patterns do not work with git packages.

## Standard Structure

```

pi-extension-name/
├── extensions/ # Extension source (REQUIRED)
│ └── index.ts # Default export
├── package.json # ESM + pi manifest (REQUIRED)
├── tsconfig.json # TypeScript config
├── vitest.config.ts # Test config
├── README.md # User documentation
├── AGENTS.md # Developer notes
└── test/ # Test files
└── \*.test.ts

````bash

See [references/structure.md](references/structure.md) for full layout.

## Package.json Requirements

| Field | Required | Value |
|-------|----------|-------|
| `type` | **Yes** | `"module"` |
| `pi.extensions` | **Yes** | `["./extensions"]` |
| `peerDependencies` | **Yes** | `pi-coding-agent`, `typebox` |

**Critical:** Use `"./extensions"` (directory), NOT `"./extensions/**/*.ts"` (glob). Glob patterns fail with git packages.

See [references/package-json.md](references/package-json.md) for complete reference.

## Extension Patterns

See [references/patterns.md](references/patterns.md) for:

- **Minimal**: Basic extension setup
- **Tools**: `pi.registerTool()` with TypeBox schemas
- **Tool Call Context**: Progress updates, custom rendering, `_onUpdate` callbacks
- **Commands**: `pi.registerCommand()` with handlers
- **Events**: `pi.on('event', ...)` lifecycle hooks
- **UI**: Widgets, notifications, custom rendering
- **Stateful**: Session persistence

## Testing

```bash
# Run tests
npm test

# Watch mode
npm run test:watch

# Type check
npm run check

# Lint
npm run lint
```

## Clean Testing Workflow

Test your extension in isolation with a clean pi environment.

### Clean Start (No Other Extensions)

````bash
# Start pi with NO extensions loaded, only your extension
pi --no-extensions -e ./my-extension -p "Test my extension"

# Disable ALL discovery (extensions, skills, context files, themes, prompts)
pi --no-extensions --no-skills --no-context-files --no-themes \
   --no-prompt-templates -e ./my-extension -p "Test my extension"
```bash

### Offline Testing (No Network)

```bash
# Disable update checks and network operations
pi --offline -e ./my-extension -p "Test my extension"

# Or via environment variable
PI_OFFLINE=1 pi -e ./my-extension -p "Test my extension"
```

### UI Testing with TMUX

For visual verification of extension UI changes:

````bash
# 1. Start pi in tmux session
tmux new-session -d -s my-ext-test -n editor
tmux send-keys -t my-ext-test:editor "pi --offline -e ./my-extension" Enter

# 2. Wait for startup
tmux capture-pane -t my-ext-test:editor -p | grep -q "Extension loaded" && echo "Ready"

# 3. Capture screenshot for visual diff
tmux capture-pane -t my-ext-test:editor -p > before.txt
# ... make UI changes ...

# 4. Take screenshot after changes
tmux capture-pane -t my-ext-test:editor -p > after.txt
diff before.txt after.txt

# 5. Cleanup
tmux kill-session -t my-ext-test
```bash

Or use the TMUX skill scripts for more advanced workflows.

### Combined Clean Test Command

```bash
pi --offline --no-extensions --no-skills --no-context-files \
   --no-themes --no-prompt-templates \
   -e ./my-extension -p "Use my_tool with input 'hello'"
```

This starts pi with:

- No network (offline)
- No installed extensions
- No skills
- No context files (AGENTS.md)
- No themes
- No prompt templates
- Only your development extension loaded

## Packaging for Distribution

> See [references/packaging.md](references/packaging.md) for complete packaging guide including npm/git publishing, installation methods, and troubleshooting.

### Package Manifest

````json
{
  "name": "@your-scope/pi-my-extension",
  "version": "1.0.0",
  "type": "module",
  "keywords": ["pi-package"],
  "pi": { "extensions": ["./extensions"] },
  "peerDependencies": {
    "@mariozechner/pi-coding-agent": "*",
    "@sinclair/typebox": "*"
  }
}
```bash

### Publishing

```bash
# npm package
npm publish

# Git package
gh repo create pi-my-extension --private
git tag v1.0.0 && git push origin v1.0.0
```

### Installing Packages

Users install via:

````bash
pi install npm:@scope/pi-my-extension
pi install git:github.com/user/repo
```bash

After install, packages must be **enabled** via `pi config` TUI.

## Common Issues

| Problem | Cause | Fix |
|---------|-------|-----|
| Extensions not found | Wrong path | Use `"./extensions"` not glob |
| ESM errors | Missing `type: module` | Add to package.json |
| Import errors | Wrong imports | Use `@mariozechner/pi-coding-agent` |
| Package not discovered | Wrong directory | Use `extensions/` not `src/` |
| Package not loading | Missing ESM | Add `"type": "module"` |
```
```
`````
