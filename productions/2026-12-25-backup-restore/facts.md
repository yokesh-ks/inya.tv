# Facts: backups

Checked 2026-12-25. This is standard practice; the story is illustrative and no incident or statistic is claimed.

| Claim in the script | Note |
|---|---|
| A scheduled job can report success while producing an empty or useless file | A known failure mode, shown as an example |
| Check existence and size, keep copies elsewhere, keep one offline or immutable | Standard backup practice (the "3-2-1" rule and immutable copies) |
| A copy on the same server is lost with the server | Follows from the setup |
| Practise restoring and time it | Standard practice |
