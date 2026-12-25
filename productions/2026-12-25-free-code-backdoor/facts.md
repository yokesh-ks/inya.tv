# Facts: the XZ Utils backdoor (CVE-2024-3094)

Checked 2026-12-25.

| Claim in the script | Source | Note |
|---|---|---|
| The maintainer said in June 2022 that XZ was an unpaid hobby project and that long-term mental health issues had limited them | [xz-devel list](https://www.mail-archive.com/xz-devel@tukaani.org/msg00567.html) | Script says "struggling"; health detail is left out |
| Strangers pressed for faster progress and new maintainers | [Same thread](https://www.mail-archive.com/xz-devel@tukaani.org/msg00567.html), [Wikipedia](https://en.wikipedia.org/wiki/XZ_Utils_backdoor) | Wikipedia: suspected sock puppets |
| A helper worked for over two years from 2021 and was given maintainer permissions | [Wikipedia](https://en.wikipedia.org/wiki/XZ_Utils_backdoor) | Name not used |
| Versions 5.6.0 and 5.6.1 (2024) carried a backdoor giving remote access to whoever held a private key | [Wikipedia](https://en.wikipedia.org/wiki/XZ_Utils_backdoor) | Only certain Linux builds: "some Linux servers" |
| Part of the backdoor was only in the release downloads, not the source in the repository | [Discoverer's report](https://www.openwall.com/lists/oss-security/2024/03/29/4) | |
| An engineer noticed slow, CPU-heavy SSH logins (0.3 s to 0.8 s in their test) and reported it on 29 March 2024 | [Discoverer's report](https://www.openwall.com/lists/oss-security/2024/03/29/4) | |
| Caught before it was widely deployed | [Wikipedia](https://en.wikipedia.org/wiki/XZ_Utils_backdoor) | Reached mainly development versions |
| List what you use | [CISA blog](https://www.cisa.gov/news-events/news/lessons-xz-utils-achieving-more-sustainable-open-source-ecosystem) | It links CISA's software bill of materials guidance |
| Don't rush the newest version onto live servers | [Wikipedia](https://en.wikipedia.org/wiki/XZ_Utils_backdoor) | Our advice, drawn from stable versions not being hit; not a guarantee |
| Companies that use open source should give back money or developer time | [CISA blog](https://www.cisa.gov/news-events/news/lessons-xz-utils-achieving-more-sustainable-open-source-ecosystem) | |
