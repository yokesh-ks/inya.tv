# Facts: signing keys in CI

Checked 2026-12-25.

| Claim in the script | Source | Note |
|---|---|---|
| In December 2026 attackers used two Redis engineers' GitHub accounts to push workflows that dumped secrets and targeted the package signing key | [StepSecurity](https://www.stepsecurity.io/blog/redis-ci-account-compromise-timeline), [Aikido](https://www.aikido.dev/blog/redis-github-accounts-compromised), [Loginsoft](https://www.loginsoft.com/cybersecurity-news-advisories/redis-breach-github-actions-supply-chain-attack) | Worded as "this kind of thing" |
| Redis replaced the signing key and said no software was modified | [StepSecurity](https://www.stepsecurity.io/blog/redis-ci-account-compromise-timeline) | |
| A workflow that can reach a secret can use or print it | General CI behaviour | |
| Vault signing, required reviewers, branch rules, rotation | General practice; StepSecurity notes the environment had no branch rule or reviewers | |
