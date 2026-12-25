# Facts: malicious npm packages

Checked 2026-12-25 against Databricks, "What 5,400 Malicious npm Packages Reveal about Software Supply Chain Risk in 2026":
<https://www.databricks.com/blog/what-5400-malicious-npm-packages-reveal-about-software-supply-chain-risk-2026>

| Claim in the script | What the source says |
|---|---|
| A package can run a script while it installs | 54% of malicious packages declare a lifecycle script |
| Self-copying worm that spreads through a victim's own packages | Self-replicating worm campaign, August 2026, republished victims' packages from compromised build pipelines |
| Real, popular packages get hijacked | Compromised legitimate packages are 7% of the set and over 99% of downloads |
| Turning off install scripts is not enough | The remainder run on import or invocation |
| Lockfile, waiting period, scoped publish keys, keep secrets out of reach | Standard practice |
