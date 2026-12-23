window.RPH_PRODUCTS = [
  {
    "id": "network-optimization",
    "name": "Network Optimization Toolbox",
    "module": "Network",
    "moduleId": "network",
    "phase": "Active",
    "url": "products/network-optimization.html?v=20261223e",
    "regions": [
      "br",
      "id",
      "th"
    ],
    "savings": true,
    "text": "Network Optimization Toolbox Network Active Heather Lu Product Owner · Network & Simulation How should parcels flow across the network — and which line-haul routes are worth opening? Network Optimization Toolbox chooses the sorting path for every OD (origin–destination) pair and the line-haul routes that should open, within SOC (sorting centre) capacity, fanout, service and cost guardrails. BR live · ID piloting · TH planned 2027 31 Dec 2026 · ID Ramadan network design Outcomes & progress $0.32M reported saving in Jawa Tengah Aug 2026 · not finance-confirmed ~30 ID line-haul route changes in rollout Target 18 Dec 2026 · In Progress in the 18 Dec snapshot Nov 2026 ID prototype validation closed ID Ops confirmed the prototype usable The $0.32M is a reported cumulative saving as of Aug 2026. The ~30 ID route changes were due 18 Dec 2026 and remain In Progress in the 18 Dec snapshot; SID's execution plan is the gate. Source: monthly metrics record, 24 Sep 2026 (saving cumulative to Aug 2026); rollout status from the 18 Dec plan snapshot. network design network planning sorting path sorting centre route planning lane route cost service level capacity fanout destination network optimization optimisation jawa tengah ramadan savings roi value results outcome outcomes impact evidence"
  },
  {
    "id": "lh-trips-optimizer",
    "name": "LH Trips Optimizer",
    "module": "Line Haul",
    "moduleId": "linehaul",
    "phase": "Active",
    "url": "products/lh-trips-optimizer.html?v=20261223e",
    "regions": [
      "br",
      "id",
      "th",
      "ph"
    ],
    "savings": false,
    "text": "LH Trips Optimizer Line Haul Active Chengcheng Huang Product Owner · Line Haul When should each line-haul trip run, at what frequency, and with which vehicle? Turns routes and demand into a weekly line-haul timetable: when trips run, how often, and with which vehicle profile. It fits service windows and vehicle capacity, then gives Ops a version they can review, run and compare. BR, ID, TH, PH live Q1 2027 · ID Inter-SOC Planner go-live (date TBD) Reported outcomes 44.5% ID strict trip adoption Sep 2026 · up from 28.95% in June 100 ID DCs and transit points on a model plan Sep 2026 · up from 20 in April 83% TH cost-loading rate Aug 2026 · SOC → Last Mile leg 89% TH plan coverage Sep 2026 · volume planned by the model, First Mile → SOC Reported figures, not finance-confirmed. Strict adoption = trips that followed the model exactly. September figures are month-to-date. Source: monthly metrics record, 24 Sep 2026 (September month-to-date). lh weekly timetable timetable schedule departure time frequency vehicle type route bundle weekly plan route set forecast trip trips line haul inter-soc results outcome outcomes impact evidence roi value"
  },
  {
    "id": "lh-fleet-optimizer",
    "name": "LH Fleet Optimizer",
    "module": "Line Haul",
    "moduleId": "linehaul",
    "phase": "Active",
    "url": "products/lh-fleet-optimizer.html?v=20261223e",
    "regions": [
      "br",
      "id",
      "th"
    ],
    "savings": true,
    "text": "LH Fleet Optimizer Line Haul Active Chengcheng Huang Product Owner · Line Haul Which truck and driver should run each trip — and how do we use the fleet we already pay for? Allocates trips to trucks and drivers so more of the fleet we already pay for is used, with fewer on-call trips. It plans across the week against utilisation, service and compliance rules. BR live · ID, TH planned 2027 Q1 2027 · TH own-fleet allocation trial gate Reported outcomes US$6.35M reported saving in BR Jan–Sep 2026 · own-fleet allocation · not finance-confirmed 31.2% own-fleet trip share Sep 2026 · up from 21.0% in January 83% allocation adoption Sep 2026 · first-round allocation 578 more trips a week on the same fleet Weeks 45–49 backtest · plan output, not executed trips The saving covers Jan–Sep 2026 and refers to BR own-fleet allocation; September is month-to-date. 578 is an offline backtest for weeks 45–49, plan output — not executed trips. Source: monthly metrics record, 24 Sep 2026 (September month-to-date). lh truck trucks not full own fleet driver allocation on-call vendor capacity parallel week utilization utilisation 578 savings roi value results outcome outcomes impact evidence"
  },
  {
    "id": "lh-copilot",
    "name": "LH Copilot",
    "module": "Line Haul",
    "moduleId": "linehaul",
    "phase": "Active",
    "url": "products/lh-copilot.html?v=20261223e",
    "regions": [
      "br",
      "id",
      "th",
      "my"
    ],
    "savings": false,
    "text": "LH Copilot Line Haul Active Chengcheng Huang Product Owner · Line Haul When actual load diverges from the plan, which trip should we add, cancel, advance or delay? Watches actual load against the plan and recommends the next dispatch action — add, cancel, advance or delay a trip — for Ops to approve. Ops stays in control; every approve or deny is captured for the next run. BR live · ID in build · TH, MY planned 2027 28 Feb 2027 · MY Copilot v1 Adoption & evidence 25 SOCs live in BR Four waves; live 29 Sep 2026 None yet savings claim Impact not yet conclusive 3 clean before/after SOCs Too few to confirm impact No savings claim yet. Measurement is in progress; the result will be published when the data supports it. Source: LH Copilot project record, 3 Nov 2026; scale only, no savings claim. lh late delivery late cut trip add trip cancel trip advance delay backlog real-time dispatch exception load rate capacity copilot 25 SOCs results outcome outcomes impact evidence"
  },
  {
    "id": "e2e-simulator",
    "name": "E2E Simulator",
    "module": "Cross-domain",
    "moduleId": "crossdomain",
    "phase": "Pilot",
    "url": "products/e2e-simulator.html?v=20261223e",
    "regions": [
      "th",
      "id",
      "br"
    ],
    "savings": false,
    "text": "E2E Simulator Cross-domain Pilot Heather Lu Product Owner · Network & Simulation What would happen downstream if we changed the plan? Tests a network or line-haul change end to end before it goes live, on a shared baseline and shared metrics. One engine for Network and Line Haul scenarios, so a what-if question does not need a new model each time. TH in build · ID, BR planned 2027 15 Jan 2027 · TH offline simulation logic Pilot progress TH first market In build · baseline and replay reported complete 15 Dec 2 domains in Phase 1 Network and Line Haul; First Mile, Last Mile and warehousing later 29 Jan 2027 TH go-live target After the offline logic check No savings or efficiency claim yet. Baseline and replay reproduction was reported complete 15 Dec 2026; live simulation must then hold stable output for three consecutive days. Source: 18 Dec plan snapshot; no outcome yet. what if what-if test change simulate simulation simulator scenario backtest replay baseline end to end e2e results outcome outcomes impact evidence"
  }
];
