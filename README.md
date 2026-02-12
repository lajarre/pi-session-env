# pi-session-env

Expose Pi session metadata as environment variables.

This extension sets:

- `PI_SESSION_ID` → current session UUID
- `PI_SESSION_FILE` → current session file path (when available)

It updates values on:

- `session_start`
- `session_switch` (`/new`, `/resume`)
- `session_fork` (`/fork`)

## Why

Useful for workflows that need stable session identity in shell commands, logs, handoff files, and automation scripts.

## Install

### From git (recommended first)

```bash
pi install git:github.com/<you>/pi-session-env
```

### From npm

```bash
pi install npm:pi-session-env
```

### Project-local install

```bash
pi install -l git:github.com/<you>/pi-session-env
```

## Usage

After Pi starts:

```bash
echo "$PI_SESSION_ID"
echo "$PI_SESSION_FILE"
```

To disable startup notification banner:

```bash
export PI_SESSION_ENV_NOTIFY=0
```

Accepted "off" values: `0`, `false`, `off`.

## Local development

Run Pi with extension directly:

```bash
pi -e /absolute/path/to/pi-session-env/extensions/session-env.ts
```

## Behavior notes

- If session ID is unavailable, the extension clears both env vars and warns.
- If session file is unavailable (ephemeral session), `PI_SESSION_FILE` is cleared.
- Env vars are process-local to the running Pi process and inherited by subprocesses spawned from it.

## Security

Session IDs are not secrets, but they can be correlation identifiers. Treat logs accordingly.
