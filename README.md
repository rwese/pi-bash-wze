# pi-bash-default-timeout

Sets a default timeout of 300 seconds for all bash tool calls in pi.

## Installation

```bash
pi install git:github.com/rwese/pi-bash-wze
```

Then enable via `pi config` TUI.

## Usage

After installation, all bash tool calls will automatically have a 300-second timeout applied unless explicitly overridden:

```typescript
// This will use the default 300s timeout
pi.tools.bash({ command: "sleep 60" });

// Override with custom timeout
pi.tools.bash({ command: "sleep 60", timeout: 600 });
```

## Development

```bash
# Install dependencies
pnpm install

# Run tests
pnpm test

# Type check
pnpm run check

# Lint
pnpm run lint
```

## Clean Testing

```bash
pi --offline --no-extensions --no-skills --no-context-files \
   --no-themes --no-prompt-templates \
   -e ./extensions/index.ts -p "Run a bash command"
```
