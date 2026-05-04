# Extension Directory Structure

## Standard Layout

```bash
pi-extension-name/
├── extensions/              # Extension source (REQUIRED)
│   └── index.ts             # Default export function
├── package.json             # ESM + pi manifest (REQUIRED)
├── README.md                # User docs (REQUIRED)
├── AGENTS.md                # Dev/test docs (RECOMMENDED)
├── tsconfig.json            # TypeScript config (RECOMMENDED)
├── vitest.config.ts         # Test config (RECOMMENDED)
├── test/                    # Tests (RECOMMENDED)
│   └── *.test.ts
├── eslint.config.mjs        # Linting (OPTIONAL)
├── .prettierrc              # Formatting (OPTIONAL)
└── src/                     # CLI/binaries only (OPTIONAL)
    ├── cli/
    │   └── index.ts
    └── bin/
        └── cli-name.js
```

## Directory Purpose

### `extensions/` (REQUIRED)

- Contains all extension TypeScript source
- Single file: `extensions/index.ts`
- Multiple files: index re-exports from siblings

### `package.json` (REQUIRED)

- ESM with `"type": "module"`
- `pi.extensions` pointing to extensions dir
- Peer dependencies for pi SDK

### `test/` (RECOMMENDED)

- Vitest unit/integration tests
- Naming: `*.test.ts`
- Mock `@mariozechner/pi-coding-agent` for isolated tests

### `src/` (OPTIONAL)

- CLI binaries only
- Not loaded by pi
- Build separately if needed

## Multi-File Extension

```bash
extensions/
├── index.ts           # Re-exports
├── tools.ts          # Tool definitions
├── commands.ts       # Command handlers
├── events.ts         # Event handlers
└── utils.ts          # Helpers
```

````typescript
// extensions/index.ts
import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { registerTools } from "./tools";
import { registerCommands } from "./commands";
import { registerEvents } from "./events";

export default function myExtension(pi: ExtensionAPI) {
  registerTools(pi);
  registerCommands(pi);
  registerEvents(pi);
}
```bash

## File Naming Conventions

| File | Purpose |
|------|---------|
| `index.ts` | Extension entry point |
| `*.test.ts` | Test files |
| `types.ts` | TypeScript interfaces |
| `constants.ts` | Constants |
| `utils.ts` | Utility functions |
| `machine.ts` | State machines |
| `handlers.ts` | Event handlers |
| `prompts.ts` | Prompt templates |
```
```
````
