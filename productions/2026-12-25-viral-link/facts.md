# Facts: traffic spikes and caching

Checked 2026-12-25. Standard web practice; no statistics are used.

| Claim in the script | Note |
|---|---|
| A dynamic site builds each page per request and queries its database | Standard behaviour without caching |
| Saving the finished page (page caching or static generation) removes that work | Standard practice |
| A content delivery network serves cached copies from locations near readers | Standard definition |
| Cached copies must be purged or expire after an edit | Standard practice |
| Rate limiting caps requests from one client | Standard definition |
