# Facts: Node.js 26 JSON.parse vulnerability

Checked 2026-12-25 against the Node.js Project notice:
<https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability>

| Claim in the script | What the notice says |
|---|---|
| Certain deeply nested, malformed documents are rejected with a SyntaxError but leave memory corrupted | Same (CVE-2026-143945, critical) |
| try/catch does not help | "Catching the error does not help." |
| The server can crash; in some setups an attacker could run code | Crash for any affected app; code execution needed specific conditions |
| Upgrade to 26.15.1 or later and restart every process, including containers from older images | Recommended action |
| Node.js 24 and 22 are not affected | Same |
| Limiting request size | General good practice, not in the notice and not a fix. The notice says upgrading is the only fix |
