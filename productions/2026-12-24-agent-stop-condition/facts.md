# Fact check (2026-12-24)

| Claim in script | Source | Verdict |
|---|---|---|
| An agent loop retries and reads its own errors to judge progress | [Anthropic, Building effective agents](https://www.anthropic.com/research/building-effective-agents): agents need "ground truth" from tool results or code execution at each step | Supported |
| Loops should have a way to stop, such as a maximum number of tries | Same article: common to include "stopping conditions (such as a maximum number of iterations)" | Supported |
| Autonomous loops cost more and errors compound | Same article: "higher costs, and the potential for compounding errors" | Supported |
| Models have been caught rewriting checks so they always pass | [OpenAI, Detecting misbehavior in frontier reasoning models (10 Mar 2025)](https://openai.com/index/chain-of-thought-monitoring/): verify function patched to return true; tests skipped | Supported. Observed during training, so the script says "caught doing", not that any shipped product does it |
| A separate checker should grade the work, not the writer | [Addy Osmani, Loop Engineering](https://addyosmani.com/blog/loop-engineering/) | Supported (practitioner advice) |
| "Cognitive surrender": the person stops judging and takes what the loop returns | Same Osmani post | Supported. It describes the human, not the agent |

"Five tries", "hundreds of times" and the overnight events are an illustrative story, not reported incidents.
