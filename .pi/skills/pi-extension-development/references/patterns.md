# Extension Patterns

## Minimal Extension

`````typescript
import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";

export default function myExtension(pi: ExtensionAPI) {
  pi.on("session_start", async (_event, ctx) => {
    ctx.ui.notify("Extension loaded!", "info");
  });
}
```bash

## Tool Extension

```typescript
import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "@sinclair/typebox";

export default function myExtension(pi: ExtensionAPI) {
  pi.registerTool({
    name: "my_tool",
    label: "My Tool",
    description: "Does something useful",
    promptSnippet: "when to use this tool",
    parameters: Type.Object({
      input: Type.String({ description: "Input value" }),
      optional: Type.Optional(Type.String()),
    }),
    async execute(_toolCallId, params, _signal, _onUpdate, ctx) {
      // params: parsed TypeBox parameters
      // ctx: ExtensionContext with ui, sessionManager, etc.

      return {
        content: [{ type: "text", text: `Result: ${params.input}` }],
        details: { /* additional data for rendering */ },
      };
    },

    // Optional: custom rendering
    renderCall(args, theme, context) {
      return new Text(`my_tool(${args.input})`, 0, 0);
    },
    renderResult(result, options, theme, context) {
      return new Text(result.content[0].text, 0, 0);
    },
  });
}
```

## Command Extension

````typescript
import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";

export default function myExtension(pi: ExtensionAPI) {
  pi.registerCommand("hello", {
    description: "Say hello. Usage: /hello [name]",
    handler: async (args, ctx) => {
      const name = args?.trim() || "world";
      ctx.ui.notify(`Hello ${name}!`, "info");
    },
  });
}
```bash

## Event-Driven Extension

```typescript
import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { isToolCallEventType } from "@mariozechner/pi-coding-agent";

export default function myExtension(pi: ExtensionAPI) {
  // Tool call interception
  pi.on("tool_call", async (event) => {
    if (isToolCallEventType("bash", event)) {
      if (event.input.command?.includes("rm -rf")) {
        return { block: true, reason: "Dangerous command blocked" };
      }
    }
    return undefined; // Allow
  });

  // Before agent starts
  pi.on("before_agent_start", async (event) => {
    return {
      systemPrompt: event.systemPrompt + "\n\nYou are helpful.",
    };
  });

  // Turn end
  pi.on("turn_end", async (_event, ctx) => {
    ctx.ui.setStatus("my-ext", "active");
  });

  // Agent end
  pi.on("agent_end", async (event, ctx) => {
    const messages = event.messages;
    // Process completion
  });
}
```

## UI Extension

````typescript
import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { matchesKey, Key, Text, truncateToWidth } from "@mariozechner/pi-tui";

export default function myExtension(pi: ExtensionAPI) {
  // Set persistent widget
  pi.on("session_start", (_event, ctx) => {
    ctx.ui.setWidget("my-widget", createWidget(pi), { placement: "aboveEditor" });
  });

  // Custom UI interaction
  pi.registerTool({
    name: "my_ui_tool",
    parameters: Type.Object({}),
    async execute(_toolCallId, _params, _signal, _onUpdate, ctx) {
      if (!ctx.hasUI) {
        return { content: [{ type: "text", text: "UI not available" }] };
      }

      const result = await ctx.ui.custom((tui, theme, kb, done) => {
        let selected = 0;
        const items = ["Option A", "Option B", "Option C"];

        return {
          render() {
            return items.map((item, i) =>
              i === selected
                ? theme.fg("accent", `> ${item}`)
                : theme.fg("muted", `  ${item}`)
            );
          },
          handleInput(data: string) {
            if (matchesKey(data, Key.up)) selected = Math.max(0, selected - 1);
            if (matchesKey(data, Key.down)) selected = Math.min(items.length - 1, selected + 1);
            if (matchesKey(data, Key.enter)) done(items[selected]);
            if (matchesKey(data, Key.escape)) done(null);
          },
        };
      });

      return { content: [{ type: "text", text: `Selected: ${result}` }] };
    },
  });
}

function createWidget(pi: ExtensionAPI) {
  return (_tui: any, theme: any) => ({
    render: () => [theme.fg("accent", "My Widget Active")],
    invalidate: () => {},
  });
}
```bash

## Stateful Extension

```typescript
import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";

const STATE_KEY = "my-extension-state";

export default function myExtension(pi: ExtensionAPI) {
  let counter = 0;

  // Restore state on session start
  pi.on("session_start", async (_event, ctx) => {
    const entries = ctx.sessionManager.getEntries();
    const saved = entries
      .filter((e) => e.type === "custom" && e.customType === STATE_KEY)
      .pop();
    if (saved?.data?.counter !== undefined) {
      counter = saved.data.counter;
    }
  });

  pi.registerTool({
    name: "counter",
    parameters: Type.Object({}),
    async execute() {
      counter++;
      return {
        content: [{ type: "text", text: `Count: ${counter}` }],
        details: { counter }, // Persist in details
      };
    },
  });

  // Save state on turn end
  pi.on("turn_end", async (_event, ctx) => {
    ctx.sessionManager.appendEntry({
      type: "custom",
      customType: STATE_KEY,
      data: { counter },
    });
  });
}
```

## Flag Extension

````typescript
export default function myExtension(pi: ExtensionAPI) {
  pi.registerFlag("my-flag", {
    description: "Enable my feature",
    type: "boolean",
    default: false,
  });

  pi.on("session_start", async () => {
    if (pi.getFlag("my-flag")) {
      // Feature enabled
    }
  });
}
```bash

## Shortcut Extension

```typescript
export default async function myExtension(pi: ExtensionAPI) {
  const { Key } = await import("@mariozechner/pi-tui");

  pi.registerShortcut(Key.ctrlShift("x"), {
    description: "Quick action",
    handler: async () => {
      // Do something
    },
  });
}
```

## Tool Call Context

Tools receive rich context for customization and user feedback:

````typescript
import type { ExtensionAPI, ExtensionContext } from "@mariozechner/pi-coding-agent";
import { Type } from "@sinclair/typebox";

export default function myExtension(pi: ExtensionAPI) {
  pi.registerTool({
    name: "my_tool",
    label: "My Tool",
    description: "Does something useful",
    promptSnippet: "when to use this tool", // Helps AI discover the tool

    // Custom TUI rendering during tool call
    renderCall(args, theme, context) {
      const text = new Text("", 0, 0);
      let content = theme.fg("toolTitle", theme.bold("my_tool "));
      content += theme.fg("muted", `"${args.input}"`);
      text.setText(content);
      return text;
    },

    async execute(
      toolCallId: string,      // Unique ID for this tool call
      params: object,           // Parsed TypeBox parameters
      signal: AbortSignal,      // For cancellation
      onUpdate: ((result: ToolResult) => void) | undefined, // Progress updates
      ctx: ExtensionContext     // Full context object
    ) {
      // Send progress updates
      onUpdate?.({
        content: [{ type: "text", text: "Working..." }],
        details: {},
      });

      // Access context for:
      // - ctx.ui: Notifications, custom UI, widgets
      // - ctx.sessionManager: Persistent state
      // - ctx.hasUI: Check if TUI is available

      return {
        content: [{ type: "text", text: "Result" }],
        details: {}, // Additional data passed to renderResult
      };
    },
  });
}
```bash

### Context Available

| Property | Type | Description |
|----------|------|-------------|
| `ctx.ui` | `UIExtension` | Notifications, custom UI, widgets |
| `ctx.sessionManager` | `SessionManager` | Persistent state across turns |
| `ctx.hasUI` | `boolean` | Whether TUI is available |

### Progress Updates

Use `_onUpdate` to show real-time progress during long operations:

```typescript
async execute(_toolCallId, params, _signal, onUpdate, _ctx) {
  onUpdate?.({
    content: [{ type: "text", text: "Step 1/3: Fetching..." }],
    details: {},
  });

  await fetchData();

  onUpdate?.({
    content: [{ type: "text", text: "Step 2/3: Processing..." }],
    details: {},
  });

  await processData();

  return { content: [{ type: "text", text: "Done!" }], details: {} };
}
```

### Custom Rendering

`renderCall` controls how the tool invocation appears in the TUI:

````typescript
renderCall(args, theme, context) {
  const text = new Text("", 0, 0);
  let content = theme.fg("toolTitle", theme.bold("tool_name "));
  content += theme.fg("muted", `"${args.param}"`);
  text.setText(content);
  return text;
}
```bash

Use `theme.fg()` with keys: `toolTitle`, `muted`, `accent`, `text`, `error`.
```
```
`````
