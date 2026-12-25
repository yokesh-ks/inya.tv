# Facts: gradual rollouts and the Cloudflare outage of 20 February 2026

Checked 2026-12-25 against Cloudflare's own post-mortem:
<https://blog.cloudflare.com/cloudflare-outage-february-20-2026>

| Claim in the script | What the source says |
|---|---|
| A cleanup sub-task sent an empty value which was read as "all" | An empty "pending_delete" was interpreted as a request for all BYOIP prefixes, which were then queued for deletion |
| About 1,100 customer address blocks were withdrawn | About 1,100 BYOIP prefixes withdrawn; some customers' services unreachable |
| Fixing it took about six hours | Total duration 6 hours 7 minutes |
| Check input, ship to one server, watch, roll back, widen slowly | General practice. The script does not claim Cloudflare shipped to every server at once; its change was applied iteratively and did not reach all customers |
