# Account access

Run node scripts/formpine.mjs followed by one command.

- doctor checks Node 22+, desktop launcher and credential tool availability locally. It does not read credentials or prove that a vault is unlocked.
- status checks an existing grant without opening login. capabilities contacts the service and may start login. Only call the actions it reports.
- login starts OAuth with PKCE. Confirm the browser is on https://formpine.com and the callback is local. Review permissions, then approve only requested access. Never relay callback parameters. Credentials stay in macOS Keychain or Linux Secret Service via secret-tool.
- logout revokes the grant and clears its local copy. Manage individual grants at https://formpine.com/connections. Removing files alone does not revoke access.

Do not request account passwords, browser storage or API keys. Each product needs its own grant. Declining authorization ends the task.
