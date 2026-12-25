# Facts: the year 2038 problem

Checked 2026-12-26 by arithmetic and general knowledge.

| Claim in the script | Note |
|---|---|
| Unix time counts seconds since 1 January 1970 | Standard |
| A signed 32-bit counter overflows at 03:14:07 UTC on 19 January 2038 and wraps to 13 December 1901 | 2^31 - 1 seconds; many systems already use 64 bits |
| Calculations about future dates, such as long loans, can hit it early | Dates past 2038 are computed today |
| Some embedded devices cannot be updated | Standard |
