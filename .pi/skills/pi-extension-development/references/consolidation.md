# Extension Consolidation Plan

## Current State vs Target

| Extension                      | Current Pattern       | Target              | Status             |
| ------------------------------ | --------------------- | ------------------- | ------------------ |
| pi-minimax-image-generation    | `extensions/`         | `extensions/`       | ✅ Done            |
| pi-minimax-image-understanding | `extensions/`         | `extensions/`       | ✅ Done            |
| pi-minimax-speech              | `extensions/`         | `extensions/`       | ✅ Done            |
| pi-minimax-web-search          | `extensions/`         | `extensions/`       | ✅ Done            |
| pi-questionnaire               | `extensions/` + tests | `extensions/`       | ✅ Done            |
| pi-webfetch                    | `extensions/` + tests | `extensions/`       | ✅ Done            |
| pi-audit                       | `extensions/` + CLI   | `extensions/` + CLI | ✅ Done            |
| pi-plan-mode                   | `./index.ts` direct   | `extensions/`       | ⚠️ Migrate         |
| pi-tmux-agents                 | No manifest           | `extensions/`       | ❌ Missing         |
| pi-tools                       | `dist/` compiled      | `extensions/`       | ⚠️ Over-engineered |

## Migration Tasks

### 1. pi-tmux-agents (HIGH PRIORITY)

**Problem:** No `package.json` manifest

**Fix:**

```bash
pi-tmux-agents/
├── extensions/
│   └── index.ts         # Move current index.ts here
├── package.json         # Create with pi manifest
└── README.md             # Already exists
```

`````json
{
  "name": "@wese/pi-tmux-agents",
  "version": "1.0.0",
  "type": "module",
  "description": "Multi-agent orchestration via RPC",
  "pi": { "extensions": ["./extensions"] },
  "peerDependencies": {
    "@mariozechner/pi-coding-agent": "*"
  }
}
```bash

### 2. pi-plan-mode (MEDIUM PRIORITY)

**Problem:** Uses direct file `./index.ts` pattern, inconsistent with others

**Fix:** Move to `extensions/` directory:
```

pi-plan-mode/
├── extensions/
│ └── index.ts # Re-exports from src/
├── src/
│ ├── index.ts # Current main logic
│ ├── machine.ts
│ ├── types.ts
│ ├── utils.ts
│ └── constants.ts
├── package.json # Update pi.extensions
└── README.md

```bash

### 3. pi-tools (LOW PRIORITY)

**Problem:** Unnecessarily compiled to `dist/`

**Fix:** Simplify to `extensions/` pattern, remove build step

### 4. pi-minimax-* (MAINTENANCE)

**Consider:** Consolidate 4 separate repos into monorepo:
```

pi-minimax/
├── extensions/
│ ├── image-generation.ts
│ ├── image-understanding.ts
│ ├── speech.ts
│ └── web-search.ts
└── package.json

````bash

## Implementation Order

1. **pi-tmux-agents**: Add missing manifest (5 min)
2. **pi-plan-mode**: Restructure to `extensions/` (30 min)
3. **pi-tools**: Simplify structure (15 min)
4. **Consider pi-minimax consolidation**: Future decision

## Validation Script

```bash
#!/bin/bash
# validate-extension.sh

check_package_json() {
  if [ ! -f "package.json" ]; then
    echo "❌ Missing package.json"
    exit 1
  fi

  if ! grep -q '"type": "module"' package.json; then
    echo "❌ Missing 'type: module'"
    exit 1
  fi

  if ! grep -q '"pi"' package.json; then
    echo "❌ Missing pi manifest"
    exit 1
  fi
}

check_extensions_dir() {
  if [ ! -d "extensions" ]; then
    echo "❌ Missing extensions/ directory"
    exit 1
  fi

  if [ ! -f "extensions/index.ts" ]; then
    echo "❌ Missing extensions/index.ts"
    exit 1
  fi
}

echo "Validating $(basename $(pwd))..."
check_package_json
check_extensions_dir
echo "✅ Extension structure valid"
```

## Testing Checklist

After migration, verify:

- [ ] `pi -e ./extension -p "test"` works
- [ ] Tools/commands register correctly
- [ ] No console errors
- [ ] Package installs via `pi install`
```
`````
