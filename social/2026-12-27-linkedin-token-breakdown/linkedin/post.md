67 million tokens. 40 videos. About $16.

I made 40 3D explainer reels for inya.tv in one run with Claude Code, research and ideas included. It took about 3 hours 17 minutes.

Then I checked where the tokens went:

→ 65.29M cache reads: $6.53
→ 1.50M cache writes: $6.02
→ 0.37M output (scripts, 3D scenes, code): $3.72
→ Fresh input: less than $0.01

That is roughly 1.7M tokens and $0.41 per video.

What surprised me:

1. 97% of all tokens were cache reads. Most of an agent run is the model re-reading its own context.
2. Output was under 1% of the tokens but 23% of the cost.
3. Cache writes were only 2% of the tokens but 37% of the cost.
4. The voiceover used no tokens at all, because it ran on my laptop.

If you run long agent jobs, look at your cache numbers before anything else.

Fine print: costs are at Claude Sonnet 5.6 API list price, not necessarily what I paid. Search credits and laptop power are not included.

What does your agent spend most of its tokens on?

#ClaudeCode #AIAgents #BuildInPublic #LLM
