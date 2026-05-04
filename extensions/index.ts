/**
 * Bash Default Timeout Extension
 *
 * Sets a default timeout of 300 seconds for all bash tool calls.
 * The timeout can still be overridden by explicitly specifying a timeout value.
 */

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { isToolCallEventType } from "@mariozechner/pi-coding-agent";

const DEFAULT_TIMEOUT = 300;

export default function bashDefaultTimeout(pi: ExtensionAPI) {
	pi.on("tool_call", async (event) => {
		if (isToolCallEventType("bash", event)) {
			if (event.input.timeout === undefined) {
				event.input.timeout = DEFAULT_TIMEOUT;
			}
		}
	});
}
