# Extension Packaging Guide

Detailed guide for packaging and distributing pi extensions.

## Package Manifest

A working pi package **must** have:

1. **`"type": "module"`** in `package.json` (required for ESM)
1. **Extensions in `extensions/` directory** (not `src/`)
1. **`pi` manifest** pointing to extensions with **directory path** (not glob)

### Complete Example

`````json
{
  "name": "@your-scope/pi-my-extension",
  "version": "1.0.0",
  "type": "module",
  "keywords": ["pi-package"],
  "description": "What your extension does",
  "repository": "github.com/you/pi-my-extension",
  "license": "MIT",
  "pi": {
    "extensions": ["./extensions"]
  },
  "peerDependencies": {
    "@mariozechner/pi-coding-agent": "*",
    "@sinclair/typebox": "*"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "vitest": "^1.0.0"
  },
  "scripts": {
    "check": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```bash

**Important:** Use `"./extensions"` (directory path), NOT `"./extensions/**/*.ts"` (glob pattern). Glob patterns do not work with git packages.

## Directory Structure

```

pi-my-extension/
├── extensions/
│ └── index.ts
├── package.json
├── README.md
├── tsconfig.json
└── test/
└── \*.test.ts

````bash

## Testing Locally

```bash
# Test extension locally
pi -e ./path/to/my-extension

# After install, verify with pi config
pi config
# Navigate to User → Extensions and enable your package
```

## Installing Packages

Users install via:

````bash
# npm registry
pi install npm:@your-scope/pi-my-extension

# git repository
pi install git:github.com/you/repo
pi install git:github.com/you/repo@branch-name
```bash

After install, packages must be **enabled** via `pi config` TUI.

## Publishing

### npm Registry

```bash
# Login to npm (first time)
npm login

# Publish public package
npm publish

# Publish scoped package (must be public or have paid org)
npm publish --access public

# Publish private package (requires npm Pro)
npm publish --access restricted
```

### Git Repository

````bash
# Create repository
gh repo create pi-my-extension --private --clone

# Push code
git add . && git commit -m "feat: initial release"
git push origin main

# Tag release
git tag v1.0.0
git push origin v1.0.0
```bash

## Common Mistakes

| Issue | Symptom | Fix |
|-------|---------|-----|
| Glob pattern | Extensions don't show in `pi config` | Use `"./extensions"` not `"extensions/**/*.ts"` |
| Wrong directory | Extensions not discovered | Use `extensions/` directory, not `src/` |
| Missing ESM | Package not loading | Add `"type": "module"` to package.json |
| Wrong import | `Cannot find module` errors | Use `@mariozechner/pi-coding-agent` not relative paths |
| Peer deps missing | Runtime errors | Include `pi-coding-agent` and `typebox` in peerDependencies |

## Versioning

Follow [semver](https://semver.org/):

- `patch`: Bug fixes
- `minor`: New features (backward compatible)
- `major`: Breaking changes

```bash
# Update version and publish
npm version patch  # 1.0.0 → 1.0.1
npm version minor  # 1.0.0 → 1.1.0
npm version major  # 1.0.0 → 2.0.0
npm publish
```
```
`````
