Yesterday I shared how I built inya.tv, my 3D explainer reels about AI and tech. A lot of you asked about the stack, so here's the breakdown.

The brain: Claude Code skills
Everything lives in one repo as Claude Code skills. The main one, build-up-shorts, runs a reel from idea to final file. A small weekly skill decides what to make next and routes each piece to the skill that makes it.

The agents
Five subagents share the work:
• Beat sheet planner: turns the script into timed beats
• Fact checker: checks every claim before anything gets built
• Scene builder: builds the 3D scene beat by beat
• Snapshot reviewer: looks at frames of each beat and sends back a punch list
• Article writer: drafts a web article for each reel

The video
Scenes are Three.js, rendered with HyperFrames at 1080 × 1920. One continuous toon world, one gliding camera, and a new graphic every few seconds. Before rendering, an automatic check catches empty frames, overflowing text and low contrast, then the reviewer agent judges the rest. It usually takes 3 to 4 rounds.

The voice and sound
Narration comes from Chatterbox, an open source TTS model running locally. Music and sound effects are pulled from free CC0 catalogs by script. ffmpeg cuts the silences and mixes the voice over the music.

The extras
Each reel also gets a linted Instagram caption, a YouTube package, and an article on the inya.tv site, built with Astro and hosted on Cloudflare Pages.

Two rules I set for the whole pipeline:
1. No paid APIs. Everything runs on free or open source tools.
2. Nothing posts by itself. Every reel ends as a finished folder, and I upload it myself.

Happy to go deeper on any part. Which one should I write about next?

#ClaudeCode #AIAgents #Threejs #OpenSource #BuildInPublic
