# Package.json Reference

## Minimal Working package.json

`````json
{
  "name": "@wese/pi-my-extension",
  "version": "1.0.0",
  "type": "module",
  "pi": {
    "extensions": ["./extensions"]
  },
  "peerDependencies": {
    "@mariozechner/pi-coding-agent": "*",
    "@sinclair/typebox": "*"
  }
}
```bash

## Complete package.json

```json
{
  "name": "@wese/pi-my-extension",
  "version": "1.0.0",
  "type": "module",
  "description": "What the extension does",
  "keywords": ["pi-package", "pi-extension"],
  "license": "MIT",
  "repository": {
    "type": "git",
    "url": "https://github.com/rwese/pi-my-extension"
  },
  "pi": {
    "extensions": ["./extensions"]
  },
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest",
    "check": "tsc --noEmit",
    "lint": "eslint extensions/",
    "format": "prettier --write extensions/"
  },
  "peerDependencies": {
    "@mariozechner/pi-coding-agent": "*",
    "@sinclair/typebox": "*"
  },
  "devDependencies": {
    "@mariozechner/pi-coding-agent": "*",
    "@sinclair/typebox": "*",
    "typescript": "^5.0.0",
    "vitest": "^4.0.0",
    "eslint": "^9.0.0",
    "@typescript-eslint/eslint-plugin": "^8.0.0",
    "@typescript-eslint/parser": "^8.0.0",
    "prettier": "^3.0.0"
  }
}
```

## Required Fields

| Field              | Required | Notes                        |
| ------------------ | -------- | ---------------------------- |
| `type`             | **Yes**  | Must be `"module"` for ESM   |
| `pi`               | **Yes**  | Manifest for pi resources    |
| `pi.extensions`    | **Yes**  | Use directory path, not glob |
| `peerDependencies` | **Yes**  | Runtime dependencies         |

## Optional Fields

| Field             | Purpose                 |
| ----------------- | ----------------------- |
| `description`     | Package description     |
| `keywords`        | Searchable tags         |
| `license`         | SPDX license identifier |
| `repository`      | Git repository URL      |
| `scripts`         | npm run commands        |
| `devDependencies` | Build/test dependencies |
| `bin`             | CLI entry points        |

## Common Mistakes

| Issue                 | Fix                                   |
| --------------------- | ------------------------------------- |
| Extensions don't load | Use `"./extensions"` not glob pattern |
| ESM import errors     | Add `"type": "module"`                |
| Peer dep warnings     | Use exact versions in devDependencies |

## Version Pinning

Pin runtime dependencies:

````json
"peerDependencies": {
  "@mariozechner/pi-coding-agent": "0.66.1",
  "@sinclair/typebox": "^0.34.0"
}
```bash

Use `*` for flexible peer deps allowing any compatible version.
```
```
`````
