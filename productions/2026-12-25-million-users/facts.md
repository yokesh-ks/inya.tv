# Facts: scaling a web app

Checked 2026-12-25. All claims are standard system-design practice; no dated figures or statistics are used. The "million users" is the story's premise, not a measurement.

| Claim in the script | Note |
|---|---|
| A load balancer spreads requests across servers | Standard definition |
| A cache keeps popular answers close to cut database reads | Standard definition |
| A queue moves slow work such as email out of the request | Standard practice |
| Read replicas serve extra reads | Standard database feature |
| Sharding splits data across databases to spread writes | Standard definition |
| Each added part is another thing that can fail | Engineering judgement |
