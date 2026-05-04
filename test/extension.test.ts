import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";

const mockOn = vi.fn();
const mockPi = {
	on: mockOn,
} as unknown as ExtensionAPI;

let toolHandler: (event: { input: { timeout?: number } }) => void;

describe("bash-default-timeout", () => {
	beforeEach(async () => {
		mockOn.mockClear();
		const events: unknown[] = [];
		mockOn.mockImplementation((_event: string, handler: (event: unknown) => void) => {
			events.push(handler);
		});
		const { default: handler } = await import("../extensions/index.ts");
		handler(mockPi);
		toolHandler = events[0] as (event: { input: { timeout?: number } }) => void;
	});

	it("registers tool_call event listener", async () => {
		expect(mockOn).toHaveBeenCalledWith("tool_call", expect.any(Function));
	});

	it("sets default timeout when undefined", async () => {
		const mockEvent = {
			type: "tool_call",
			tool: "bash",
			input: { command: "echo test", timeout: undefined },
		};

		toolHandler(mockEvent);

		expect(mockEvent.input.timeout).toBe(300);
	});

	it("preserves explicit timeout values", async () => {
		const mockEvent = {
			type: "tool_call",
			tool: "bash",
			input: { command: "echo test", timeout: 600 },
		};

		toolHandler(mockEvent);

		expect(mockEvent.input.timeout).toBe(600);
	});
});
