# Facts: the AWS thermal event of 7 May 2026

Checked 2026-12-25 against Network World's report of AWS's own status updates:
<https://www.networkworld.com/article/4168878/aws-hit-by-us-east-1-outage-after-data-center-thermal-event.html>

| Claim in the script | What the source says |
|---|---|
| One Amazon data center overheated in May 2026 | A thermal event inside a single data center in Northern Virginia, 7 May 2026 |
| Cooling failed and servers switched off to protect the hardware | "Servers automatically shut down when the temperatures exceeded the operating thresholds in order to protect the hardware" |
| Apps that lived only there went down | Instances and volumes in the zone were impaired; AWS advised launching in unaffected zones |
| Two zones, database copy, traffic director, drill | Standard practice |
