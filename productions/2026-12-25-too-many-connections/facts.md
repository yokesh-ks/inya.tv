# Facts: database connections

Checked 2026-12-25. Standard behaviour of client-server databases such as PostgreSQL; no statistic or incident is claimed.

| Claim in the script | Note |
|---|---|
| A server allows a limited number of connections and each uses memory | `max_connections` |
| A pooler shares a few connections between many clients | e.g. PgBouncer |
| Slow queries hold connections; read replicas take read traffic | Standard practice |
