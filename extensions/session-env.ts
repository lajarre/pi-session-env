import type { ExtensionAPI, ExtensionContext } from "@mariozechner/pi-coding-agent";

const ENV_SESSION_ID = "PI_SESSION_ID";
const ENV_SESSION_FILE = "PI_SESSION_FILE";
const ENV_NOTIFY = "PI_SESSION_ENV_NOTIFY";

function shouldNotifyOnStart(): boolean {
	const value = process.env[ENV_NOTIFY]?.trim().toLowerCase();
	if (!value) return true;
	return value !== "0" && value !== "false" && value !== "off";
}

function exposeSessionEnv(ctx: ExtensionContext, source: "start" | "switch" | "fork"): void {
	const sessionId = ctx.sessionManager.getSessionId()?.trim();
	const sessionFile = ctx.sessionManager.getSessionFile();

	if (!sessionId) {
		delete process.env[ENV_SESSION_ID];
		delete process.env[ENV_SESSION_FILE];
		if (ctx.hasUI) ctx.ui.notify("session-env: no session id available", "warning");
		return;
	}

	process.env[ENV_SESSION_ID] = sessionId;
	if (sessionFile) process.env[ENV_SESSION_FILE] = sessionFile;
	else delete process.env[ENV_SESSION_FILE];

	if (source === "start" && ctx.hasUI && shouldNotifyOnStart()) {
		ctx.ui.notify(`Session ID: ${sessionId}`, "info");
	}
}

export default function sessionEnv(pi: ExtensionAPI) {
	const apply = (ctx: ExtensionContext, source: "start" | "switch" | "fork") => {
		try {
			exposeSessionEnv(ctx, source);
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);
			if (ctx.hasUI) ctx.ui.notify(`session-env failed: ${message}`, "error");
		}
	};

	pi.on("session_start", async (_event, ctx) => apply(ctx, "start"));
	pi.on("session_switch", async (_event, ctx) => apply(ctx, "switch"));
	pi.on("session_fork", async (_event, ctx) => apply(ctx, "fork"));
}
