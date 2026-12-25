# Facts: live database migration

Checked 2026-12-26. Standard expand-and-migrate practice; no incident is claimed. Real dual writes need care with failures and ordering, which the script does not cover.

| Claim in the script | Note |
|---|---|
| Writes made after a copy starts are missing from a plain copy | True of a one-off copy without change capture |
| Dual write, backfill, compare, move reads, keep a rollback path | Common migration sequence |
