# Facts and sources

Checked 2026-12-24.

- **[Epoch]** Epoch AI, *NVIDIA's B200 costs around $6,400 to produce* (10 Dec 2025): https://epoch.ai/data-insights/b200-cost-breakdown
- **[NV]** NVIDIA, *Financial Results for Third Quarter Fiscal 2027*: https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2027
- **[Custom]** Spheron, *Hyperscaler Custom AI Chips in 2026*: https://www.spheron.network/blog/hyperscaler-custom-ai-chips-2026-trainium-tpu-maia-mtia-vs-nvidia-gpu/
- **[Rent]** Silicon Data GPU rental index: https://www.silicondata.com/products/silicon-index
- **[CUDA]** CUDA launched 2006: https://nikhs.substack.com/p/silicon-software-scarcity-nvidias

| Claim in script | Support |
|---|---|
| The chip needs memory beside it to work on data | Epoch: HBM is what keeps the compute units busy |
| Memory about $2,900, silicon about $900 | Epoch estimate (range $2,800-3,100; $720-1,200). The B200 has two silicon dies; the script draws them as one square |
| Packaging joins silicon and memory on one base; few factories can do it | Epoch: TSMC CoWoS-L |
| A packaging failure loses the parts; adds about $1,000 per good unit | Epoch: yield loss $430-1,700, centred on $1,000 |
| B200 about $6,400 to make | Epoch estimate, $5,700-7,300 |
| Sells for $30,000-40,000 | Epoch: reported selling prices |
| About five times the build cost | 30,000-40,000 / 6,400 = 4.7-6.3 |
| About $7.5 billion research in three months | NV: R&D $7,454m, quarter to 25 Oct 2026 |
| CUDA is free software, about twenty years old | CUDA; free download from NVIDIA |
| Moving to another chip can mean rewriting and retesting code | General software fact about CUDA-specific code |
| Factories cannot pack them fast enough | NV: Q3 announcement of packaging capacity expansion to meet demand |
| About 75 cents left after making the products | NV: GAAP gross margin 74.8% |
| About 56 cents profit after research, running costs and tax | NV: net income $65.3bn / revenue $115.8bn = 56.4% (includes non-operating gains) |
| Many people rent by the hour | Rent: H100 rental index about $3 an hour |
| Google and Amazon design their own chips | Custom: Google TPU, AWS Trainium |

## Wording to keep
- "By one estimate" and "about" are deliberate: the cost figures are Epoch AI estimates, not Nvidia's.
- Never say the 75 cents is profit. It is gross margin.
- 75 and 56 cents are whole-company figures, not per chip.
- Cut from the idea list: "it is now rented, not sold". Nvidia still sells chips.
