# TelecomResilience-Sim

Faisal Rahman · Synthetic telecom resilience experiment

How much traffic can a backup route preserve while a fiber connection is down? Open **index.html** in a browser. No installation, live network access or customer data is needed.

## Reproduce the default scenario

1. Select West uplink, 30 minutes to repair, 30 seconds to switch and 40 Gbps of backup capacity.
2. Compare primary routing with backup routing. Export CSV to save both rows.
3. Increase backup capacity to 100 Gbps. The east uplink already carries 45 Gbps, leaving only 55 Gbps to reroute.
4. Try a failure of both uplinks or the fiber serving site A. The cross-link cannot bypass either failure.

| Default west failure | Primary only | With backup |
|---|---:|---:|
| Initial throughput (Gbps) | 45 | 45 |
| Throughput after 30 seconds (Gbps) | 45 | 85 |
| Demand served during outage | 42.9% | 80.3% |
| Unserved traffic (decimal GB) | 13,500 | 4,650 |

## Model

Two 100 Gbps uplinks connect two hubs to a core. West carries 35 + 25 Gbps. East carries 30 + 15 Gbps. Demand stays fixed. A single uplink failure diverts traffic through the other hub after a configurable delay. Local demand has priority. The diverted rate is the minimum of failed demand, backup capacity and spare uplink capacity.

Avoided loss in decimal GB equals the diverted Gbps times the seconds remaining after switching, divided by eight. Served percentage measures delivered volume over the selected window. It does not measure annual uptime or subscriber availability. A blank post-switch CSV value means repair occurred before backup traffic could flow.

## Verification

Run `node test.cjs` with Node.js 20 or newer. The test reads the dashboard's actual simulation functions, checks known answers and exercises 300 combinations with a simulated page. No third-party packages are required.

## Limits and next steps

This deterministic capacity model excludes congestion dynamics, packet timing, signaling overhead and real repair distributions. All numbers are illustrative. Independent validation remains open. A useful next experiment would compare modeled throughput and failover delay against measurements from a controlled lab using the same traffic demands and failure schedule.
