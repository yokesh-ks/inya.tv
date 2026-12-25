# Facts: secret keys in front-end code

Checked 2026-12-25. This is how browsers work; no statistic or incident is claimed.

| Claim in the script | Note |
|---|---|
| Code sent to the browser, including a key in it, can be read by any visitor | Browser developer tools show it |
| Automated bots search public sites and code for exposed keys | Widely documented |
| Keep the key server-side and proxy the call; set caps and per-user limits; rotate a leaked key | Standard practice recommended by API providers |
