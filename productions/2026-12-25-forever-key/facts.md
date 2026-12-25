# Facts: pipeline credentials

Checked 2026-12-25. Standard practice (for example OpenID Connect federation from CI to a cloud provider); no incident is claimed.

| Claim in the script | Note |
|---|---|
| Long-lived access keys keep working until revoked | Standard |
| Pipelines can request short-lived, narrowly scoped credentials per run | Offered by the major CI and cloud providers |
| A leaked short-lived credential stops working when it expires | It can still be misused before then |
