# Facts: prompt injection through email

Checked 2026-12-25.

| Claim in the script | Source | Note |
|---|---|---|
| Text in an email can be read by an assistant as instructions ("prompt injection", here indirect) | [EchoLeak case study](https://arxiv.org/html/2509.10540v1) | |
| In 2025 researchers showed one crafted email could make Microsoft 365 Copilot leak company data with no click; Microsoft fixed it | [The Hacker News](https://thehackernews.com/2025/06/zero-click-ai-vulnerability-exposes.html), [SecurityWeek](https://www.securityweek.com/echoleak-ai-attack-enabled-theft-of-sensitive-data-via-microsoft-365-copilot/) | CVE-2025-32711, fixed server-side. The attack fired when the user later asked Copilot a related question |
| Filtering alone was not enough: the attack got past the injection classifier | [EchoLeak case study](https://arxiv.org/html/2509.10540v1) | Script says attackers word orders differently |
| Untrusted mail should not reach private data; limit access | Same | |
| Links and auto-loaded images can carry data out | Same | EchoLeak used links and images |
| Ask before sending; keep a log | General least-privilege practice | Our advice. Lowers damage, does not stop injection |
