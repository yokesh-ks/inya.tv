# Facts: passkeys

Checked 2026-12-25. How passkeys (FIDO2 / WebAuthn) are designed to work.

| Claim in the script | Note |
|---|---|
| The device creates a key pair; the website gets the public key | WebAuthn registration |
| Login signs a challenge from the site with the private key | WebAuthn authentication |
| Biometrics are checked on the device and are not sent to the website | FIDO Alliance design |
| A passkey is bound to the website's address, so a look-alike site gets nothing | Origin binding |
| Keep a second way in | Passkeys may sync across devices, but not in every setup |
