# Facts: serverless

Checked 2026-12-25. The general design of function-as-a-service platforms; details differ between providers and some use lighter isolation than a small virtual machine.

| Claim in the script | Note |
|---|---|
| Functions run on shared physical servers in isolated sandboxes | General design |
| A new instance takes time to start (cold start) | Widely documented |
| Keeping instances warm costs money; smaller packages start faster | Common guidance |
