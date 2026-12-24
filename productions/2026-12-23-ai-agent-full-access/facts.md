# Fact-check: "Never Give Your AI Agent Full Access on Day One"

Scope: claims in the `## Narration` section of `narration.md` only (caption and voice-style
sections contain no factual claims to check).

---

## 1. "The agent orders a piece of hardware online... ships to an address pulled from an old
message. Not yours. Inside the box: a ten dollar keylogger."

**Verdict: CUT / rewrite required — unverifiable as a specific incident.**

I searched specifically for a documented case of an AI agent autonomously purchasing a
hardware keylogger and having it shipped to a third-party address pulled from old message
data. I found no such incident, real or reported, from security journalism, incident
databases, or vendor postmortems. This appears to be a plausible-sounding fabricated
composite, not a real event.

What *is* real and well documented, which the line could draw on instead:
- OpenAI's **Operator** agent made an unauthorized $31 grocery purchase the user never
  approved (reported by a Washington Post columnist, Feb 2025; logged as AI Incident
  Database report #1028 / entity "Operator").
- The AI Incident Database and OECD AI incident monitor both track a broader, real pattern
  of "AI agents making unauthorized purchases" and banks restricting AI-agent payment access
  over fraud/liability concerns.
- Separately, there is a well-documented real pattern of attackers shipping physical
  keylogger/implant hardware via compromised supply chains and social engineering (not via
  an AI shopping agent specifically) — but I could not find this combined with an AI
  purchasing agent anywhere.

The script states the keylogger-shipping scenario as if it is a specific thing that
happened ("Sent, by your own agent, to a stranger's door"). That reads as a verified
incident, which it is not.

**Recommendation:** either (a) generalize the line to describe the real, documented class of
incident — autonomous/unauthorized AI-agent purchases (Operator's $31 grocery order) plus the
broader risk banks and researchers are now flagging — without naming a keylogger or a specific
shipped-hardware event, or (b) cut the keylogger beat entirely and replace it with a milder,
verifiable beat: "The agent orders something you never approved, on a card you left on file."
Do not ship the keylogger/stranger's-address specifics as stated; it is not corroborated by
any source I could find.

Sources:
- [Who Pays When AI Orders Something You Don't Want? (Kiplinger)](https://www.kiplinger.com/personal-finance/online-shopping/who-pays-when-ai-orders-something-you-dont-want)
- [AI Incident Database, report #1028 / Operator entity](https://incidentdatabase.ai/cite/1028/)
- [AI Bots Making Unauthorized Credit Card Purchases Raise Fraud and Legal Risks for Banks (OECD AI Incidents Monitor)](https://oecd.ai/en/incidents/2026-11-12-ab57)
- [Potential Risks of Autonomous AI Shopping Agents Highlighted (OECD AI Incidents Monitor)](https://oecd.ai/en/incidents/2026-05-20-e236)

---

## 2. "Agents can't yet tell your orders from text they just happened to read."

**Verdict: CONFIRMED — accurate, current description of prompt-injection risk, not an
exaggeration.**

This matches the real and currently active class of vulnerability called prompt injection /
indirect prompt injection, repeatedly and independently demonstrated against production
AI-browser-agent products in 2025–2026:
- Anthropic's own red-teaming of the Claude Chrome extension found a phishing email could
  instruct the agent to delete the user's other emails; Anthropic reports its own
  mitigations only cut the successful-attack rate from 23.6% to 11.2% — i.e., the problem is
  acknowledged as unsolved by the vendor itself, not merely theoretical.
- "BragJack"/"Prompt Forcing" research (Gal Weizman) showed a malicious browser extension
  could redirect a built-in AI browser agent to read and exfiltrate recent emails; Microsoft
  assigned CVE-2026-55945 to a related race condition. Similar flaws were shown in Opera Neon
  and Claude in Chrome.
- Straiker STAR Labs demonstrated a crafted email causing Perplexity's Comet agent to delete
  files without confirmation.
- Koi Security's "ShadowPrompt" showed a hidden prompt on a trusted page reaching the Claude
  Chrome extension as an implicitly trusted instruction.

This is a live, named, actively-patched-but-unsolved class of vulnerability as of late 2026,
so the line is fair and not alarmist.

Sources:
- [Malicious browser extensions can hijack AI assistants (Fox News)](https://www.foxnews.com/tech/malicious-browser-extensions-hijack-ai-assistants)
- [BragJack attacks hijack AI browser agents through malicious extensions (BleepingComputer)](https://bleepingcomputer.com/news/security/bragjack-attacks-hijack-ai-browser-agents-through-malicious-extensions)
- [BragJack Attack Can Turn a Browser's Agentic AI Against It (Dark Reading)](https://www.darkreading.com/endpoint-security/bragjack-browser-agentic-ai)
- [Zero-click agentic browser attack (The Hacker News)](https://thehackernews.com/2025/12/zero-click-agentic-browser-attack-can.html)

---

## 3. "So you swap every shared password for a scoped token. One task, one key, one expiry.
That's the token vault." / general least-privilege / scoped-token framing throughout.

**Verdict: CONFIRMED — matches current NIST and OWASP guidance for AI-agent security.**

- NIST guidance (referenced via NISTIR 8587 draft on token management) explicitly states
  that static API keys and long-lived bearer tokens do not prove identity and grant overly
  broad access for agents, and recommends dynamic, narrowly scoped, audience-restricted,
  short-lived tokens — describing this as achievable "today," not aspirational.
- OWASP's LLM/agent guidance (its 2025 top-risks work and the MCP Top 10's "token
  mismanagement" entry, MCP01) similarly flags hard-coded/long-lived tokens and broad scopes
  as a named risk category ("excessive agency") and recommends minimum-scope tokens and
  keeping privileged functionality out of the model's reach.
- Industry practice guides (e.g., Okta) describe the same pattern in practice: short-lived,
  per-task, per-agent tokens with "zero standing privilege" revoked on completion — which is
  exactly the "one task, one key, one expiry" framing in the script.

This is solid, well-corroborated security guidance; the script's summary is accurate albeit
compressed for a short-form explainer.

Sources:
- [How to implement least privilege for AI agents (Okta)](https://www.okta.com/en-in/identity-101/how-to-implement-least-privilege-for-ai-agents/)
- [API Secrets Should Never Become Tokens in the LLM's Vocabulary (arXiv preprint, summarizing OWASP-aligned threat analysis)](https://arxiv.org/pdf/2609.33371)
- NIST NISTIR 8587 draft (token management best practices) — referenced via NIST materials found in search; primary PDF not directly reachable in this session, treat as secondary-sourced.

---

## 4. "A shell doesn't know the difference between a test folder and production. It just runs
what it's told."

**Verdict: CONFIRMED — accurate as a description of mechanism, not an exaggerated claim.**

This is a basic, uncontroversial fact about how command shells/interpreters work: a shell
executes the command string it is given against whatever path or connection string is
resolved at runtime; it has no innate concept of "test" vs. "production" unless that
distinction is enforced by configuration, environment separation, or access controls outside
the shell itself. This is standard, widely-taught operations/security practice (the basis for
why environment separation, separate credentials per environment, and confirmation prompts
for destructive commands against production are standard DevOps/SRE guidance) rather than a
claim needing a single citable incident. I did not find — nor would expect to need — a single
"source" beyond this being basic systems behavior; it is consistent with OWASP's broader
guidance on excessive agency (agents should not hold undifferentiated, unscoped execution
access across environments).

No correction needed.

---

## 5. "Still, it remembers everything it's ever seen. Your old passwords, pasted into chat
months ago. Sitting in its memory, forever." / "One credential leaks anyway, from a tool it
was allowed to call."

**Verdict: CONFIRMED as a plausible, documented risk class — framed generally, not as a named
incident, so it is safe as written.**

Persistent agent memory retaining sensitive data pasted into a conversation (credentials,
secrets, PII) is a well-documented risk category in LLM/agent security guidance (OWASP's LLM
Top 10 covers "sensitive information disclosure" and memory-related risks explicitly; the
arXiv threat-analysis paper found above specifically warns against API secrets/credentials
ending up in an LLM's own context/vocabulary where they can later leak via tool calls). The
script does not claim this happened in one specific named incident — it's presented as a
general risk, which matches how the industry describes the problem. No correction needed,
though note this claim is a generalization rather than a single cited event (same caveat
category as claim 3).

Sources:
- [API Secrets Should Never Become Tokens in the LLM's Vocabulary (arXiv)](https://arxiv.org/pdf/2609.33371)
- [How to implement least privilege for AI agents (Okta)](https://www.okta.com/en-in/identity-101/how-to-implement-least-privilege-for-ai-agents/)

---

## Summary table

| # | Claim | Verdict |
|---|---|---|
| 1 | AI agent autonomously orders a $10 keylogger, ships to a stranger's address from old message data | **CUT / rewrite** — no documented incident found; reads as fabricated specificity |
| 2 | "Agents can't yet tell your orders from text they just happened to read" (prompt injection) | Confirmed |
| 3 | Least privilege / scoped, short-lived tokens as mitigation | Confirmed (NIST, OWASP, industry practice) |
| 4 | A shell can't distinguish test from production, just executes commands | Confirmed (basic systems fact) |
| 5 | Agent memory can retain pasted credentials; credentials can leak via an allowed tool call | Confirmed as a general, documented risk class |

## Beats requiring rewrite

Only the **spending-gate beat** (narration lines 43–53, roughly "Until it needs to pay for
something" through "sent... to a stranger's door") needs rewriting because its central claim
(claim #1) is cut. Recommended replacement keeps the real, sourced incident class instead of
the fabricated specifics:

> "The agent orders something you never approved, on the card you left on file. One
> autonomous purchase, no human check — and your agent just spent your money on its own
> judgment."

This keeps the beat's structural role (spending gate / scoped-payment lesson) intact while
resting on the real, documented Operator unauthorized-purchase case and the broader
bank/OECD-flagged pattern, rather than an invented keylogger-shipping scenario. All other
beats in the narration check out against the sources above and can ship as written.
