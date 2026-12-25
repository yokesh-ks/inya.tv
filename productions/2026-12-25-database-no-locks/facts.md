# Facts: missing row-level security

Checked 2026-12-25.

| Claim in the script | Source | Note |
|---|---|---|
| Apps on services like Supabase ship a public key in the page; that is by design | [TechRadar quoting Wiz](https://www.techradar.com/pro/security/ai-agent-social-media-network-moltbook-is-a-security-disaster-millions-of-credentials-and-other-details-left-unsecured) | |
| Without row-level security the public key can read and write everything | [Wiz](https://wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys) | |
| In 2026 researchers found an AI-agent social network with it off and reached over a million tokens | [Wiz](https://wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys) | 1.5 million API tokens; fixed after disclosure; app not named on screen |
| Secret (service) keys belong on the server | Same, general Supabase practice | |
| Hiding a button does not protect data; test with a second account | General security practice | Our advice |
