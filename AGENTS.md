# Developer Notes

## Extension Structure

- `extensions/index.ts` - Main extension entry point
- `test/` - Test files
- Uses event-driven pattern with `tool_call` interception

## Publishing

```bash
# Tag and push
git tag v1.0.0 && git push origin v1.0.0

# Install from git
pi install git:github.com/rwese/pi-bash-wze
```
