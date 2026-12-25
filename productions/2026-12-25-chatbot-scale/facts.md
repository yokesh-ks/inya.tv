# Facts: serving language models

Checked 2026-12-25. Standard serving techniques; no product or statistic is claimed. "A million people" is an illustration.

| Claim in the script | Note |
|---|---|
| Requests are batched on one accelerator | Continuous batching |
| Repeated prompt beginnings can be cached | Prefix / prompt caching |
| A router balances load and may pick a smaller model | Model routing |
| Output is streamed as it is generated | Token streaming |
