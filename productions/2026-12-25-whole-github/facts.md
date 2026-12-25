# Facts: tokens for AI assistants

Checked 2026-12-25. Prompt injection and token scoping as commonly documented; no specific product or incident is claimed.

| Claim in the script | Note |
|---|---|
| Text in an issue can steer an assistant that reads it (prompt injection) | Well documented; OWASP lists it for LLM applications |
| Models cannot be relied on to detect it | Same |
| GitHub fine-grained tokens can be limited to chosen repositories, read-only permissions and an expiry | GitHub documentation |
| Requiring approval before writes is set in the assistant or tool, not in the token | Varies by tool |
