# Facts: retry storms

Checked 2026-12-25. Standard reliability practice; the numbers are illustrative and no incident is claimed.

| Claim in the script | Note |
|---|---|
| Many clients retrying together can keep a recovering server down | Known as a retry storm or thundering herd |
| Exponential backoff, random delay (jitter), a retry limit, a circuit breaker | Standard remedies |
