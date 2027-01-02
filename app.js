/* ═══════════════════════════════════════════════════════════════
   BLACKLINE // HQ DASHBOARD + 03 PREPARE → 04 MONITOR → 05 DEBRIEF
   interaction & simulation layer
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── helpers ─────────────────────────────────────────────── */
  const $  = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pad2 = n => String(n).padStart(2, '0');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmtM = n => '$ ' + Math.round(n).toLocaleString('en-US');
  const fmtC = n => '$' + Math.round(n).toLocaleString('en-US');
  const fmtDelta = n => (n >= 0 ? '+' : '-') + '$' + Math.abs(Math.round(n)).toLocaleString('en-US');

  const toastEl = $('#toast');
  let toastT = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2400);
  }
  function nowStamp() {
    const d = new Date();
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
  }

  /* ══════════════════════════════════════════════════════════
     STATIC DATA
     ══════════════════════════════════════════════════════════ */
  /* ══════════════════════════════════════════════════════════
     02 CONTRACT BOARD — factions & contract listings
     ══════════════════════════════════════════════════════════ */
  const FACTIONS = {
    kta:      { id: 'kta', name: 'KTA', full: 'Karsk Transitional Authority', role: 'Interim administration · customs · policing', icon: 'i-f-kta',
                note: 'Customs authority over every crate on the Karsk quay. Pays by the book.' },
    sml:      { id: 'sml', name: 'SML', full: 'Sable Meridian Logistics', role: 'Multinational logistics', icon: 'i-f-sml',
                note: 'Owns port and rail logistics. Pushes recovery claims through any carrier.' },
    oram:     { id: 'oram', name: 'ORAM', full: 'Orison Relief & Monitoring Mission', role: 'International relief · medical · observation', icon: 'i-f-oram',
                note: 'Unarmed aid mission. Highest trust, thinnest budget — donor-funded.' },
    vsg:      { id: 'vsg', name: 'VSG', full: 'Vesper Security Group', role: 'Rival private military contractor', icon: 'i-f-vsg',
                note: 'Largest rival PMC. Bids against BLACKLINE on the same contracts.' },
    greyhook: { id: 'greyhook', name: 'GREYHOOK', full: 'Greyhook Network', role: 'Informal recovery · smuggling · intel market', icon: 'i-f-gh',
                note: 'Smuggling and intel brokerage. Controls toll routes, sells secrets.' },
    kcdl:     { id: 'kcdl', name: 'KCDL', full: 'Karsk Civic Defense League', role: 'Local militia coalition', icon: 'i-f-kcdl',
                note: 'Local militia. Controls Low District and Iron Mile — logs KTA seizures.' }
  };

  const CONTRACTS_DEF = [
    /* ── default active contract (01 HQ baseline / 03→04→05 regression) ── */
    {
      id: 'CT-0924-K', opId: 'OP-114', title: 'Port Karsk', type: 'Container Retrieval', cat: 'RECOVERY',
      region: 'Port Karsk', regionKey: 'pk', location: 'Port Karsk · Shed 4-B', siteShort: 'shed 4-B',
      objectiveItem: 'sealed container C-7', objectiveLoot: 'SEALED CONTAINER C-7', objectiveShort: 'C-7',
      exfilName: 'Helipad North', qrf: 'KTA QRF',
      basePay: 54800, baseRisk: 58, deployFee: 900, limitSec: 4324, lootBase: 9200,
      thumb: 'assets/port_karsk_thumb.webp', issuer: 'kta',
      brief: 'Sealed container C-7, shed 4-B. Three owners claim it. KTA wants it gone before the morning shift.',
      handler: 'Quay is quiet. Patrol rotates 02:00 — dock mouth blind 3 min.',
      requirements: ['2+ OPERATIVES', 'BREACH CHARGE ADVISED', 'EXFIL BEFORE 04:00'],
      risks: ['Harbor patrol sweep every 11 min', 'CCTV blind on shed 4-B · 3 min window', 'Armed KTA QRF · ETA 6 min'],
      objectives: ['Retrieve sealed container (0/1)', 'Extract to helipad', 'Minimize casualties'],
      stages: [
        { key: 'INFIL', name: 'INFILTRATION', short: 'KARK-3 WATER ENTRY', node: 'KARK-3 WATER ENTRY · DOCK SECTOR 4', loc: 'Kark-3 water entry', riskMod: 0, nodeTag: '01 · INFIL',
          passText: 'Dock Sector 4 clear — squad ashore undetected. Perimeter quiet.',
          contactText: 'Harbor patrol sweeps the dock mouth — squad pinned for 40 seconds.' },
        { key: 'RETRIEVE', name: 'RETRIEVAL', short: 'SHED 4-B · CONTAINER C-7', node: 'SHED 4-B · SEALED CONTAINER C-7', loc: 'Shed 4-B, container yard', riskMod: 8, nodeTag: '02 · C-7 RETRIEVAL',
          intro: 'Dock shed 4-B. Guard patrol passes every 9 minutes.',
          passText: 'Sealed container C-7 secured from shed 4-B. Objective in hand.',
          contactText: 'Guard patrol interrupts the breach — firefight in shed 4-B.',
          breachText: 'Breach charge blows the container seal — C-7 secured under fire.',
          failText: 'Container seal holds — KTA QRF alerted (+8 risk on next stage).',
          failReason: 'firefight in shed 4-B' },
        { key: 'EXFIL', name: 'EXFIL', short: 'HELIPAD NORTH · LZ', node: 'HELIPAD NORTH · EXTRACTION LZ', loc: 'Helipad North', riskMod: 4, nodeTag: '03 · EXFIL LZ',
          intro: 'Moving to Helipad North. Helicopter window opens T-00:10.',
          passText: 'Helipad North — squad wheels up. Extraction clean.',
          contactText: 'QRF intercepts at the LZ — squad extracts under fire.' }
      ],
      routes: {
        water:    ['KARK-3 WATER ENTRY', 'SUB INSERTION', 'Bay insertion — zero surface signature.', 'Rebreathers on — KARK-3 water entry from the bay.'],
        corridor: ['DOCK CORRIDOR', 'GROUND APPROACH', 'Container stacks and gantry cover.', 'Squad moves up under the container gantry along Dock Corridor.'],
        tunnel:   ['SERVICE TUNNEL', 'HIGH SPEED', 'Under-quay line — fast, camera-dense.', 'Squad drops into the service tunnel beneath the quay.']
      },
      geo: {
        pin: [356, 420], boardRoute: 'M 110 520 L 200 470 L 290 440 L 356 420',
        m0: [700, 732], m1: [432, 558], m2: [1008, 468],
        route0: 'M 700 748 L 690 610 L 648 512 L 560 478 L 470 512 L 432 558',
        route1: 'M 432 558 L 470 630 L 590 655 L 760 640 L 905 555 L 1008 470',
        threats: [{ x: 742, y: 330, label: 'HARBOR PATROL' }, { x: 330, y: 250, label: 'KTA PICKET' }]
      }
    },
    /* ── CT-0926-I · Iron Mile ── */
    {
      id: 'CT-0926-I', opId: 'OP-115', title: 'Iron Mile', type: 'Cargo Recovery', cat: 'RECOVERY',
      region: 'Iron Mile', regionKey: 'im', location: 'Wagon Graveyard · Siding 3', siteShort: 'siding 3',
      objectiveItem: 'SML priority crate', objectiveLoot: 'SML PRIORITY CRATE', objectiveShort: 'CRATE',
      exfilName: 'East Viaduct', qrf: 'KCDL QRF',
      basePay: 46000, baseRisk: 49, deployFee: 800, limitSec: 3480, lootBase: 7800,
      thumb: 'assets/thumb_iron_mile.webp', issuer: 'sml',
      brief: 'SML priority crate, dead wagon at Siding 3. Move it before KCDL impounds the line.',
      handler: 'Yard lights on a timer. KCDL toll post on the west fence — sidings unwatched after midnight.',
      requirements: ['2+ OPERATIVES', 'CARRY GEAR ADVISED', 'AVOID KCDL TOLL POST'],
      risks: ['KCDL toll post at the west fence', 'Signal house still powered · cameras live', 'Rusted couplers slow the load-out'],
      objectives: ['Recover SML priority crate (0/1)', 'Extract via East Viaduct', 'Minimize casualties'],
      stages: [
        { key: 'INFIL', name: 'INFILTRATION', short: 'WEST EMBANKMENT · FENCE CUT', node: 'WEST EMBANKMENT · FENCE CUT', loc: 'West embankment', riskMod: 0, nodeTag: '01 · INFIL',
          passText: 'West embankment clear — squad through the fence cut, no alarm raised.',
          contactText: 'KCDL toll post spots movement — a patrol sweeps the embankment.' },
        { key: 'RETRIEVE', name: 'RETRIEVAL', short: 'SIDING 3 · PRIORITY CRATE', node: 'WAGON GRAVEYARD · SIDING 3', loc: 'Wagon Graveyard, siding 3', riskMod: 7, nodeTag: '02 · CRATE',
          intro: 'Wagon Graveyard, siding 3. The crate is welded shut inside a dead freight wagon.',
          passText: 'SML priority crate pulled from the wagon. Objective in hand.',
          contactText: 'Yard security interrupts the load-out — firefight between the wagons.',
          breachText: 'Breach charge cracks the wagon door — crate secured under fire.',
          failText: 'Wagon door holds — KCDL QRF alerted (+8 risk on next stage).',
          failReason: 'firefight between the wagons' },
        { key: 'EXFIL', name: 'EXFIL', short: 'EAST VIADUCT · EXTRO', node: 'EAST VIADUCT · EXTRACTION POINT', loc: 'East Viaduct', riskMod: 4, nodeTag: '03 · EXFIL LZ',
          intro: 'Moving to East Viaduct. The line is patrolled until the 03:10 handover.',
          passText: 'East Viaduct reached — squad loaded out clean.',
          contactText: 'QRF intercepts at the viaduct — squad extracts under fire.' }
      ],
      routes: {
        water:    ['RAIL DITCH APPROACH', 'LOW COVER', 'Drainage culvert along the west embankment — slow but quiet.', 'Squad moves down the drainage culvert along the west embankment.'],
        corridor: ['WEST EMBANKMENT', 'GROUND APPROACH', 'Rail fence cut and yard cover.', 'Squad cuts the west fence and moves along the embankment.'],
        tunnel:   ['MAINTENANCE TUNNEL', 'HIGH SPEED', 'Old service tunnel under the sidings — fast, patrolled.', 'Squad slips into the maintenance tunnel beneath the sidings.']
      },
      geo: {
        pin: [500, 250], boardRoute: 'M 200 70 L 300 130 L 410 200 L 500 250',
        m0: [180, 690], m1: [520, 560], m2: [860, 600],
        route0: 'M 180 705 L 230 660 L 330 620 L 440 590 L 520 560',
        route1: 'M 520 560 L 600 590 L 690 620 L 780 630 L 860 600',
        threats: [{ x: 640, y: 420, label: 'RAIL PATROL' }, { x: 360, y: 500, label: 'KCDL TOLL POST' }]
      }
    },
    /* ── CT-0928-L · Low District ── */
    {
      id: 'CT-0928-L', opId: 'OP-116', title: 'Low District', type: 'Medical Extraction', cat: 'EXTRACTION',
      region: 'Low District', regionKey: 'ld', location: 'Clinic Nine · Flood Street', siteShort: 'Clinic Nine',
      objectiveItem: 'field triage log', objectiveLoot: 'CLINIC NINE TRIAGE LOG', objectiveShort: 'TRIAGE LOG',
      exfilName: 'South Canal', qrf: 'KCDL QRF',
      basePay: 39500, baseRisk: 41, deployFee: 700, limitSec: 3900, lootBase: 6400,
      thumb: 'assets/thumb_low_district.webp', issuer: 'oram',
      brief: 'ORAM medics silent in Clinic Nine for four days. Recover the triage log and bring them out via South Canal.',
      handler: 'Flood Street is thigh-deep. KCDL holds the dry corners — they know the ORAM medics by name.',
      requirements: ['2+ OPERATIVES', 'MEDICAL GEAR ADVISED', 'SOFT CONTACT PREFERRED'],
      risks: ['Flooded streets slow movement', 'KCDL checkpoints on dry corners', 'Clinic structure unstable · partial collapse'],
      objectives: ['Reach Clinic Nine and recover log (0/1)', 'Extract via South Canal', 'Minimize casualties'],
      stages: [
        { key: 'INFIL', name: 'INFILTRATION', short: 'FLOOD STREET · WADING ROUTE', node: 'FLOOD STREET · WADING ROUTE', loc: 'Flood Street', riskMod: 0, nodeTag: '01 · INFIL',
          passText: 'Flood Street crossed unseen — squad on the clinic walkway.',
          contactText: 'A KCDL patrol challenges the squad from a dry rooftop — shots over the water.' },
        { key: 'RETRIEVE', name: 'RETRIEVAL', short: 'CLINIC NINE · TRIAGE LOG', node: 'CLINIC NINE · FIELD TRIAGE LOG', loc: 'Clinic Nine', riskMod: 8, nodeTag: '02 · TRIAGE LOG',
          intro: 'Clinic Nine. The triage log sits in the ground-floor dispensary.',
          passText: 'Clinic Nine triage log secured — survivors accounted for. Objective in hand.',
          contactText: 'Looters are inside the clinic — scuffle in the dispensary.',
          breachText: 'Breach charge opens the dispensary shutter — log recovered under threat.',
          failText: 'Dispensary door holds — KCDL QRF alerted (+8 risk on next stage).',
          failReason: 'scuffle in the dispensary' },
        { key: 'EXFIL', name: 'EXFIL', short: 'SOUTH CANAL · BOAT PICKUP', node: 'SOUTH CANAL · BOAT PICKUP', loc: 'South Canal', riskMod: 4, nodeTag: '03 · EXFIL LZ',
          intro: 'Moving to South Canal. Boat pickup window is ten minutes.',
          passText: 'South Canal — boat away. Extraction clean.',
          contactText: 'QRF fires from the canal bank — boat pulls out under fire.' }
      ],
      routes: {
        water:    ['CHANNEL BOAT INSERTION', 'WATER APPROACH', 'Silent skiff down the flooded street — no wake, no lights.', 'Squad takes a silent skiff down the flooded channel.'],
        corridor: ['FLOOD STREET', 'GROUND APPROACH', 'Wading route between rooftops and walkways.', 'Squad wades Flood Street between rooftops and walkways.'],
        tunnel:   ['PUMP HOUSE LINE', 'HIGH SPEED', 'Pump tunnels under the district — fast, dark and narrow.', 'Squad drops into the pump tunnels beneath the district.']
      },
      geo: {
        pin: [742, 545], boardRoute: 'M 620 600 L 680 590 L 715 570 L 742 545',
        m0: [260, 720], m1: [560, 470], m2: [850, 700],
        route0: 'M 260 740 L 300 660 L 400 590 L 490 510 L 560 470',
        route1: 'M 560 470 L 610 560 L 690 660 L 760 710 L 850 700',
        threats: [{ x: 700, y: 360, label: 'PATROL SKIFF' }, { x: 420, y: 300, label: 'KTA CHECKPOINT' }]
      }
    },
    /* ── CT-0931-N · North Relay ── */
    {
      id: 'CT-0931-N', opId: 'OP-117', title: 'North Relay', type: 'Signal Intercept', cat: 'RECON',
      region: 'North Relay', regionKey: 'nr', location: 'Relay Spine · Repeater Alpha', siteShort: 'Repeater Alpha',
      objectiveItem: 'unauthorised signal log', objectiveLoot: 'SIGNAL INTERCEPT LOG', objectiveShort: 'SIGNAL LOG',
      exfilName: 'Ridge Extraction', qrf: 'VSG QRF',
      basePay: 63200, baseRisk: 67, deployFee: 1100, limitSec: 3180, lootBase: 10500,
      thumb: 'assets/thumb_north_relay.webp', issuer: 'greyhook',
      brief: 'A second signal route ran through North Relay during the outage. The log is on Repeater Alpha — Greyhook pays in advance.',
      handler: 'Relay bunker watches the service road. Watcher changes shift when the tower light cycles twice.',
      requirements: ['3 OPERATIVES ADVISED', 'TECH / RECON GEAR', 'ZERO SKYLINE EXPOSURE'],
      risks: ['VSG overwatch on the ridge', 'Tripwire sensors on the service road', 'Blizzard cuts visibility to 30 m'],
      objectives: ['Tap Repeater Alpha and pull log (0/1)', 'Extract via Ridge LZ', 'Minimize casualties'],
      stages: [
        { key: 'INFIL', name: 'INFILTRATION', short: 'MOUNTAIN GATE · RIDGE TRAIL', node: 'MOUNTAIN GATE · RIDGE TRAIL', loc: 'Mountain gate', riskMod: 0, nodeTag: '01 · INFIL',
          passText: 'Mountain gate passed — squad under the tree line, no contact.',
          contactText: 'A VSG sweep team crosses the trail — squad pinned behind the rocks.' },
        { key: 'RETRIEVE', name: 'RETRIEVAL', short: 'REPEATER ALPHA · SIGNAL TAP', node: 'REPEATER ALPHA · SIGNAL TAP', loc: 'Repeater Alpha', riskMod: 9, nodeTag: '02 · SIGNAL TAP',
          intro: 'Repeater Alpha. The buffer still holds the outage window.',
          passText: 'Signal log pulled from Repeater Alpha. Objective in hand.',
          contactText: 'Relay security is on the ladder — fight at the tower base.',
          breachText: 'Breach charge opens the junction box — log extracted under fire.',
          failText: 'Junction box stays locked — VSG QRF alerted (+8 risk on next stage).',
          failReason: 'firefight at the tower base' },
        { key: 'EXFIL', name: 'EXFIL', short: 'RIDGE EXTRACTION · LZ', node: 'RIDGE EXTRACTION · LZ', loc: 'Ridge Extraction', riskMod: 5, nodeTag: '03 · EXFIL LZ',
          intro: 'Moving to Ridge Extraction. Wind is picking up on the LZ.',
          passText: 'Ridge LZ — squad aboard. Extraction clean.',
          contactText: 'VSG QRF reaches the LZ — squad extracts under fire.' }
      ],
      routes: {
        water:    ['CABLE CULVERT', 'SUB INSERTION', 'Cable duct up the ridge — zero skyline exposure.', 'Squad crawls the cable culvert up the ridge.'],
        corridor: ['SERVICE ROAD', 'GROUND APPROACH', 'Switchback road under tree cover.', 'Squad climbs the service road under tree cover.'],
        tunnel:   ['BUNKER TUNNEL', 'HIGH SPEED', 'Old military tunnel through the ridge — fast, tripwired.', 'Squad enters the old bunker tunnel through the ridge.']
      },
      geo: {
        pin: [905, 130], boardRoute: 'M 1045 230 L 985 195 L 940 162 L 905 130',
        m0: [150, 120], m1: [770, 210], m2: [1180, 120],
        route0: 'M 150 136 L 260 130 L 420 150 L 560 190 L 690 210 L 770 210',
        route1: 'M 770 210 L 880 190 L 1000 160 L 1100 130 L 1180 120',
        threats: [{ x: 620, y: 90, label: 'VSG OVERWATCH' }, { x: 980, y: 240, label: 'RELAY SECURITY' }]
      }
    },
    /* ── CT-0934-R · Red Basin ── */
    {
      id: 'CT-0934-R', opId: 'OP-118', title: 'Red Basin', type: 'Corporate Vault Hit', cat: 'RECOVERY',
      region: 'Red Basin', regionKey: 'rb', location: 'Corporate Vault · Refinery Line B', siteShort: 'Vault B',
      objectiveItem: 'sealed document case', objectiveLoot: 'SEALED DOCUMENT CASE', objectiveShort: 'DOC CASE',
      exfilName: 'West Service Gate', qrf: 'VSG QRF',
      basePay: 88400, baseRisk: 81, deployFee: 1500, limitSec: 4200, lootBase: 14800,
      thumb: 'assets/thumb_red_basin.webp', issuer: 'vsg',
      brief: 'Sealed document case in the Red Basin Corporate Vault. VSG can’t be seen entering — BLACKLINE can.',
      handler: 'Vault B has no camera blind angle. Guard loop 7 min; the flare test blacks out monitors.',
      requirements: ['3+ OPERATIVES', 'JAMMER / DRONE ADVISED', 'ARMOR ADVISED · EXTREME RISK'],
      risks: ['Refinery guard loop every 7 min', 'Camera coverage · no blind angle', 'Chemical leak sirens randomise patrols'],
      objectives: ['Breach Corporate Vault and pull case (0/1)', 'Extract via West Service', 'Minimize casualties'],
      stages: [
        { key: 'INFIL', name: 'INFILTRATION', short: 'WORKER GATE · PLANT PERIMETER', node: 'WORKER GATE · PLANT PERIMETER', loc: 'Worker gate', riskMod: 0, nodeTag: '01 · INFIL',
          passText: 'Worker gate bypassed — squad inside the pipe racks unseen.',
          contactText: 'Plant security spots the squad at the tank farm — firefight among the pipes.' },
        { key: 'RETRIEVE', name: 'RETRIEVAL', short: 'VAULT B · DOCUMENT SAFE', node: 'CORPORATE VAULT B · DOCUMENT SAFE', loc: 'Corporate Vault B', riskMod: 10, nodeTag: '02 · DOC CASE',
          intro: 'Corporate Vault B. The document case is in a digital-locked safe.',
          passText: 'Document case pulled from the Vault B safe. Objective in hand.',
          contactText: 'Vault guards arrive mid-breach — firefight inside the vault.',
          breachText: 'Breach charge blows the safe door — document case secured under fire.',
          failText: 'Safe door holds — VSG QRF alerted (+8 risk on next stage).',
          failReason: 'firefight inside the vault' },
        { key: 'EXFIL', name: 'EXFIL', short: 'WEST SERVICE · GATE', node: 'WEST SERVICE · EXTRACTION GATE', loc: 'West Service Gate', riskMod: 6, nodeTag: '03 · EXFIL LZ',
          intro: 'Moving to West Service Gate. The flare test runs in four minutes.',
          passText: 'West Service Gate — squad out clean.',
          contactText: 'VSG QRF blocks the gate — squad breaks out under fire.' }
      ],
      routes: {
        water:    ['WASTE CHANNEL', 'LOW PROFILE', 'Effluent channel into the plant — foul but blind.', 'Squad wades the waste channel into the plant.'],
        corridor: ['PIPE RACK ROUTE', 'GROUND APPROACH', 'Pipe corridors and tank farm cover.', 'Squad moves under the pipe racks and tank farm cover.'],
        tunnel:   ['UTILITY CULVERT', 'HIGH SPEED', 'Steam culvert through the powerhouse — fast and hot.', 'Squad pushes through the steam culvert under the powerhouse.']
      },
      geo: {
        pin: [1110, 342], boardRoute: 'M 1255 430 L 1190 392 L 1140 362 L 1110 342',
        m0: [1220, 680], m1: [1080, 470], m2: [1240, 280],
        route0: 'M 1210 700 L 1200 620 L 1160 540 L 1100 490 L 1080 470',
        route1: 'M 1080 470 L 1140 420 L 1200 350 L 1240 300 L 1240 280',
        threats: [{ x: 960, y: 560, label: 'REFINERY GUARD' }, { x: 1000, y: 330, label: 'SECURITY DRONE' }]
      }
    },
    /* ── CT-0936-K · Bonded Warehouse ── */
    {
      id: 'CT-0936-K', opId: 'OP-119', title: 'Bonded Warehouse', type: 'Customs Ledger Snatch', cat: 'RECON',
      region: 'Port Karsk', regionKey: 'pk', location: 'Bonded Warehouse · Archive Floor', siteShort: 'archive floor',
      objectiveItem: 'customs ledger copy', objectiveLoot: 'CUSTOMS LEDGER COPY', objectiveShort: 'LEDGER',
      exfilName: 'Breakwater', qrf: 'KTA QRF',
      basePay: 35800, baseRisk: 26, deployFee: 600, limitSec: 2700, lootBase: 5200,
      thumb: 'assets/thumb_bonded_warehouse.webp', issuer: 'kcdl',
      brief: 'KTA is rewriting seizure records in the Bonded Warehouse archive. Lift one ledger copy to prove it.',
      handler: 'One night clerk, one camera on the wrong door. Walk out with the ledger — no shots, no sirens.',
      requirements: ['1+ OPERATIVE', 'STEALTH GEAR ADVISED', 'LOW PROFILE · QUIET EXFIL'],
      risks: ['Customs watch on the gate', 'Archive camera covers the stairwell', 'Port patrol passes Breakwater hourly'],
      objectives: ['Lift the customs ledger copy (0/1)', 'Extract via Breakwater', 'Minimize casualties'],
      stages: [
        { key: 'INFIL', name: 'INFILTRATION', short: 'CUSTOMS GATE · STAFF ENTRY', node: 'CUSTOMS GATE · STAFF ENTRY', loc: 'Customs staff gate', riskMod: 0, nodeTag: '01 · INFIL',
          passText: 'Staff gate eased — squad inside the customs yard, no badge alarm.',
          contactText: 'Customs watch stops the squad at the gate — brief scuffle in the rain.' },
        { key: 'RETRIEVE', name: 'RETRIEVAL', short: 'ARCHIVE FLOOR · LEDGER', node: 'BONDED WAREHOUSE · ARCHIVE FLOOR', loc: 'Archive floor', riskMod: 6, nodeTag: '02 · LEDGER',
          intro: 'The archive floor. The ledger copy is in the second filing cage.',
          passText: 'Customs ledger copy lifted from the archive floor. Objective in hand.',
          contactText: 'The night clerk raises the alarm — scramble on the archive floor.',
          breachText: 'Breach charge cracks the filing cage — ledger copy secured under alarm.',
          failText: 'Filing cage holds — KTA QRF alerted (+8 risk on next stage).',
          failReason: 'scramble on the archive floor' },
        { key: 'EXFIL', name: 'EXFIL', short: 'BREAKWATER · EXTRACTION', node: 'BREAKWATER · EXTRACTION POINT', loc: 'Breakwater', riskMod: 3, nodeTag: '03 · EXFIL LZ',
          intro: 'Moving to Breakwater. Port patrol passes the pier on the hour.',
          passText: 'Breakwater reached — squad melts away clean.',
          contactText: 'Port patrol cuts off the pier — squad extracts under fire.' }
      ],
      routes: {
        water:    ['BREAKWATER SWIM-IN', 'SUB INSERTION', 'Approach along the sea wall — cold, quiet, unseen.', 'Squad swims in along the breakwater sea wall.'],
        corridor: ['CUSTOMS GATE', 'GROUND APPROACH', 'Staff gate and loading dock cover.', 'Squad walks in through the staff gate and loading dock cover.'],
        tunnel:   ['STORM DRAIN', 'HIGH SPEED', 'Drain under the bonded floor — fast, alarmed.', 'Squad drops into the storm drain beneath the bonded floor.']
      },
      geo: {
        pin: [300, 330], boardRoute: 'M 180 470 L 230 410 L 270 360 L 300 330',
        m0: [140, 380], m1: [420, 300], m2: [660, 180],
        route0: 'M 120 396 L 200 370 L 300 340 L 370 310 L 420 300',
        route1: 'M 420 300 L 480 260 L 560 220 L 660 180',
        threats: [{ x: 300, y: 230, label: 'CUSTOMS WATCH' }, { x: 540, y: 380, label: 'PORT PATROL' }]
      }
    }
  ];

  /* active contract — reassigned by acceptContract() */
  let CONTRACT = CONTRACTS_DEF[0];

  /* M3 — per-contract map art + coordinate readout. Every contract shows its own region's
     reconnaissance image (Port Karsk keeps the corridor map; the other regions use their own
     site art) instead of the Port Karsk harbour map everywhere. */
  const CONTRACT_MAP_ART = {
    'CT-0924-K': { src: 'assets/active_ops_map.webp', alt: 'Port Karsk aerial night reconnaissance', coords: '54.32°N · 18.65°E' },
    'CT-0926-I': { src: 'assets/thumb_iron_mile.webp', alt: 'Iron Mile wagon graveyard night reconnaissance', coords: '53.94°N · 18.42°E' },
    'CT-0928-L': { src: 'assets/thumb_low_district.webp', alt: 'Low District flooded street night reconnaissance', coords: '54.10°N · 18.55°E' },
    'CT-0931-N': { src: 'assets/thumb_north_relay.webp', alt: 'North Relay ridge repeater station night reconnaissance', coords: '54.48°N · 18.83°E' },
    'CT-0934-R': { src: 'assets/thumb_red_basin.webp', alt: 'Red Basin refinery line night reconnaissance', coords: '54.21°N · 19.02°E' },
    'CT-0936-K': { src: 'assets/thumb_bonded_warehouse.webp', alt: 'Bonded Warehouse customs yard night reconnaissance', coords: '54.29°N · 18.61°E' }
  };
  function contractMapArt(C) {
    C = C || CONTRACT;
    return CONTRACT_MAP_ART[C.id] || CONTRACT_MAP_ART['CT-0924-K'];
  }

  /* route archetypes; names / descriptions come from the active contract */
  const ROUTE_DEFS = {
    water:    { id: 'water', riskMod: -5, stealth: 2, lootBonus: 0 },
    corridor: { id: 'corridor', riskMod: 0, stealth: 0, lootBonus: 0 },
    tunnel:   { id: 'tunnel', riskMod: 4, stealth: -1, lootBonus: 0 }
  };
  function routeDefs(C) {
    C = C || CONTRACT;
    return Object.keys(ROUTE_DEFS).map(k => {
      const r = (C.routes && C.routes[k]) || ['APPROACH', 'INSERTION', '', ''];
      return Object.assign({}, ROUTE_DEFS[k], { name: r[0], tag: r[1], desc: r[2], intro: r[3] });
    });
  }
  function routeById(id, C) {
    const list = routeDefs(C);
    return list.find(r => r.id === id) || list[0];
  }
  function contractById(id) { return CONTRACTS_DEF.find(c => c.id === id) || null; }
  function riskTier(score) {
    if (score < 30) return { key: 'LOW', label: 'Low', short: 'LOW', cls: 'rt-low' };
    if (score < 60) return { key: 'MEDIUM', label: 'Medium', short: 'MED', cls: 'rt-med' };
    if (score < 75) return { key: 'HIGH', label: 'High', short: 'HIGH', cls: 'rt-high' };
    return { key: 'EXTREME', label: 'Extreme', short: 'EXT', cls: 'rt-ext' };
  }
  function fmtPay(n) { return '$' + Math.round(n).toLocaleString('en-US'); }

  const POSTURES = {
    stealth:    { id: 'stealth', name: 'STEALTH', tag: 'LOW PROFILE', riskMod: -6, stealth: 3, injuryMod: -0.2, lootMod: 0, desc: 'Avoid contact.' },
    balanced:   { id: 'balanced', name: 'BALANCED', tag: 'STANDARD', riskMod: 0, stealth: 0, injuryMod: 0, lootMod: 0, desc: 'Standard rules.' },
    aggressive: { id: 'aggressive', name: 'AGGRESSIVE', tag: 'PRESSURE', riskMod: 7, stealth: -1, injuryMod: 0.25, lootMod: 0.2, desc: 'Push hard.' }
  };
  const CONTACTS = {
    evade:     { id: 'evade', name: 'EVADE', hint: '-3', riskMod: -3, desc: 'Break contact and disengage — slip away before they fix your position.' },
    suppress:  { id: 'suppress', name: 'SUPPRESS', hint: '±0', riskMod: 0, desc: 'Return fire and hold ground — standard fire discipline.' },
    eliminate: { id: 'eliminate', name: 'ELIMINATE', hint: '+4', riskMod: 4, desc: 'Finish the fight — loud, but removes the threat.' }
  };
  const PRIORITIES = {
    objective: { id: 'objective', name: 'OBJECTIVE', hint: '-2', riskMod: -2, lootMod: 0, desc: 'Container C-7 first. Clean, focused, less exposure.' },
    loot:      { id: 'loot', name: 'LOOT', hint: '+2', riskMod: 2, lootMod: 0.25, desc: 'Sweep secondary caches — +25% loot value, more time in the yard.' },
    speed:     { id: 'speed', name: 'SPEED', hint: '+2', riskMod: 2, lootMod: -0.1, desc: 'In and out fast — stage clock 25% shorter.' }
  };
  const WOUNDED = {
    evacuate:  { id: 'evacuate', name: 'EVACUATE', hint: '-1', riskMod: -1, injuryMod: 0, lootMod: 0, desc: 'Bug out early on a downed operative. Less exfil exposure.' },
    stabilize: { id: 'stabilize', name: 'STABILIZE', hint: '±0', riskMod: 0, injuryMod: -0.15, lootMod: 0, desc: 'Patch up and press the objective. Injury severity −15%.' },
    leave:     { id: 'leave', name: 'LEAVE', hint: '+3', riskMod: 3, injuryMod: 0.1, lootMod: 0.15, desc: 'Objective over people. More risk, +15% loot.' }
  };
  const PRESETS = {
    ghost:    { posture: 'stealth', contact: 'evade', priority: 'objective', wounded: 'evacuate', threshold: 30, route: 'water' },
    balanced: { posture: 'balanced', contact: 'suppress', priority: 'objective', wounded: 'evacuate', threshold: 50, route: 'water' },
    iron:     { posture: 'aggressive', contact: 'eliminate', priority: 'loot', wounded: 'stabilize', threshold: 70, route: 'corridor' }
  };

  const GEAR = {
    weapons: [
      { id: 'carbine', name: 'MK-18 CARBINE', cls: 'ASSAULT RIFLE', img: 'assets/gear_weapon_carbine.webp', weight: 3.2, power: 2, stealth: 0, cost: 0, skill: { combat: 6, carry: -2 }, desc: 'Balanced 5.56 carbine. Reliable in every breach.' },
      { id: 'smg', name: 'VECTOR-9 SMG', cls: 'SUPPRESSED SMG', img: 'assets/gear_weapon_smg.webp', weight: 2.3, power: 1, stealth: 2, cost: 0, skill: { combat: 3, stealth: 2, carry: -1 }, desc: 'Quiet, compact. Favours stealth insertion.' },
      { id: 'dmr', name: 'LONGSHOT DMR', cls: 'MARKSMAN RIFLE', img: 'assets/gear_weapon_dmr.webp', weight: 4.4, power: 4, stealth: -1, cost: 450, skill: { combat: 10, stealth: -1, recon: 2, carry: -4 }, desc: 'Long-range overwatch. Heavy and loud.' }
    ],
    armors: [
      { id: 'liner', name: 'GHOST LINER', cls: 'LIGHT ARMOR', img: 'assets/gear_armor_light.webp', weight: 1.8, protection: 2, stealth: 2, cost: 0, skill: { stealth: 2, carry: 2 }, desc: 'Low-profile liner. Movement stays silent.' },
      { id: 'plate', name: 'SENTINEL PLATE', cls: 'MEDIUM ARMOR', img: 'assets/gear_armor_plate.webp', weight: 3.6, protection: 5, stealth: 0, cost: 600, skill: { carry: -1 }, desc: 'Standard plate carrier. Solid protection.' },
      { id: 'bulwark', name: 'BULWARK RIG', cls: 'HEAVY ARMOR', img: 'assets/gear_armor_heavy.webp', weight: 6.1, protection: 8, stealth: -2, cost: 1100, skill: { stealth: -2, carry: -4 }, desc: 'Full exo-rig. Heavy, absorbs hits.' }
    ],
    utilities: [
      { id: 'medkit', name: 'TRAUMA MEDKIT', cls: 'UTILITY', img: 'assets/gear_util_medkit.webp', weight: 0.8, cost: 250, skill: { medical: 2 }, desc: '+40 HP · 1 charge · unlocks USE MEDKIT in the field.' },
      { id: 'breach', name: 'BREACH CHARGE', cls: 'UTILITY', img: 'assets/gear_util_breach.webp', weight: 0.6, cost: 300, skill: { tech: 1, combat: 2 }, desc: 'Forces container C-7 even if retrieval is contested.' },
      { id: 'jammer', name: 'SIGNAL JAMMER', cls: 'UTILITY', img: 'assets/gear_util_jammer.webp', weight: 0.9, cost: 350, skill: { stealth: 3, tech: 1 }, desc: 'Blocks CCTV and radios. +3 stealth · −3 risk.' },
      { id: 'drone', name: 'RECON DRONE', cls: 'UTILITY', img: 'assets/gear_util_drone.webp', weight: 1.1, cost: 400, skill: { recon: 4, tech: 1 }, desc: 'Pre-marks contacts. −5 risk · extra loot chance.' }
    ],
    sidearms: [
      { id: 'p9', name: 'P-9 SIDEARM', cls: '9MM PISTOL', img: 'assets/gear_sidearm_p9.webp', weight: 0.9, cost: 0, skill: { combat: 2 }, desc: 'Suppressed 9mm sidearm — quiet backup.' },
      { id: 'raptor', name: 'RAPTOR .44', cls: 'HEAVY REVOLVER', img: 'assets/gear_sidearm_raptor.webp', weight: 1.4, cost: 300, skill: { combat: 4, stealth: -1 }, desc: 'Heavy stopping power at close range.' }
    ],
    rigs: [
      { id: 'assault', name: 'ASSAULT RIG', cls: 'MAG CARRIER', img: 'assets/gear_rig_assault.webp', weight: 1.1, prot: 1, cost: 0, skill: { carry: 4, combat: 1 }, desc: 'Six-mag chest rig with radio pouch.' },
      { id: 'med', name: 'MED RIG', cls: 'TRAUMA RIG', img: 'assets/gear_rig_med.webp', weight: 1.0, prot: 0, cost: 350, skill: { medical: 5, carry: 2 }, desc: 'Trauma kit and tourniquets on the chest line.' }
    ],
    optics: [
      { id: 'nvg', name: 'NVG-7 OPTICS', cls: 'NIGHT VISION', img: 'assets/gear_optics_nvg.webp', weight: 0.5, cost: 0, skill: { recon: 4, stealth: 1 }, desc: 'Dual-tube night vision for dark lanes.' },
      { id: 'mono', name: 'RECON MONOCLE', cls: 'THERMAL SCOPE', img: 'assets/gear_optics_mono.webp', weight: 0.4, cost: 250, skill: { recon: 3, combat: 2 }, desc: 'Thermal monocular for spotting contacts.' }
    ],
    insurance: { id: 'insurance', name: 'EXTRACTION INSURANCE', cls: 'COVER', img: 'assets/gear_insurance.webp', cost: 1200, desc: 'Covers 65% medical costs · $10k if exfil fails.' }
  };

  const EQUIP_SLOTS = [
    { id: 'primary', label: 'PRIMARY', catalog: 'weapons' },
    { id: 'sidearm', label: 'SIDEARM', catalog: 'sidearms' },
    { id: 'armor', label: 'ARMOR', catalog: 'armors' },
    { id: 'rig', label: 'RIG', catalog: 'rigs' },
    { id: 'optics', label: 'OPTICS', catalog: 'optics' },
    { id: 'utility', label: 'UTILITY', catalog: 'utilities' }
  ];

  const SKILL_DEFS = [
    { key: 'stealth', label: 'STEALTH', icon: 'i-intel' },
    { key: 'recon', label: 'RECON', icon: 'i-radar' },
    { key: 'combat', label: 'COMBAT', icon: 'i-reticle' },
    { key: 'carry', label: 'CARRY', icon: 'i-crate' },
    { key: 'tech', label: 'TECH', icon: 'i-bolt' },
    { key: 'medical', label: 'MEDICAL', icon: 'i-medic' }
  ];

  const ROLE_FIT = {
    assault: { combat: .34, carry: .22, stealth: .08, recon: .08, tech: .10, medical: .18 },
    recon:   { combat: .12, carry: .10, stealth: .28, recon: .34, tech: .10, medical: .06 },
    heavy:   { combat: .28, carry: .28, stealth: .04, recon: .04, tech: .22, medical: .14 },
    medic:   { combat: .10, carry: .12, stealth: .10, recon: .12, tech: .28, medical: .28 },
    tech:    { combat: .08, carry: .10, stealth: .18, recon: .24, tech: .34, medical: .06 }
  };

  const TRAINING_PROGRAMS = [
    { id: 'cqb', name: 'CQB DRILL', skill: 'combat', gain: 8, fatigue: 12, cost: 1200, desc: 'CQB breaching reps with live sims.' },
    { id: 'recon', name: 'RECON COURSE', skill: 'recon', gain: 8, fatigue: 14, cost: 1100, desc: 'Route reading, spotting, silent movement.' },
    { id: 'med', name: 'MED REFRESH', skill: 'medical', gain: 8, fatigue: 10, cost: 900, desc: 'Tourniquets to field surgery — refresher.' },
    { id: 'tech', name: 'TECH LAB', skill: 'tech', gain: 8, fatigue: 10, cost: 1000, desc: 'Signal intercept, drone control, locks.' }
  ];

  function seedRecord(day, opId, title, outcome, hpFrom, hpTo, note) {
    return { day: day, time: '', opId: opId, title: title, outcome: outcome, hp: hpFrom + '→' + hpTo, delta: hpTo - hpFrom, note: note };
  }

  const OPERATIVES_INIT = [
    { id: 'latch', name: 'V. LATCH', callsign: 'LATCH', realName: 'Viktor "Latch" Dane', code: 'SIG-001', role: 'Team Lead · Assault', roleKey: 'assault', tag: 'BREACH',
      img: 'assets/op_latch.webp', power: 3, stealth: 0, hp: 100, maxHp: 100, fatigue: 22, morale: 88, status: 'In Operation', stCls: 'st-green',
      tier: 'TIER II · VETERAN', tierNum: 2, rank: 'RANK III', wage: 800, fee: 0, hired: true, preferred: 'AGGRESSIVE · BREACH LEAD', training: null,
      trait: 'Commands the line · −2 risk when attached',
      skills: { stealth: 38, recon: 44, combat: 84, carry: 76, tech: 34, medical: 28 },
      gear: { primary: 'carbine', sidearm: 'p9', armor: 'plate', rig: 'assault', optics: 'nvg', utility: 'medkit' },
      traits: [
        { name: 'LINE COMMANDER', eff: '−2 OP RISK', icon: 'i-flag', desc: 'Attached squad −2 op risk.' },
        { name: 'BREACHER', eff: '+6 COMBAT', icon: 'i-bolt', desc: 'Door charges and CQB bonus.' },
        { name: 'STEADY', eff: '+10 MORALE', icon: 'i-shield', desc: 'Keeps the squad steady under fire.' }
      ],
      record: [
        seedRecord('DAY 21', 'OP-110', 'PORT KARSK · CONTAINER RETRIEVAL', 'SUCCESS', 100, 100, 'Led the shed 4-B breach'),
        seedRecord('DAY 19', 'OP-108', 'IRON MILE · CARGO RECOVERY', 'PARTIAL', 100, 86, 'Covered withdrawal under fire')
      ] },
    { id: 'silen', name: 'N. SOLEN', callsign: 'SOLEN', realName: 'Nika "Thread" Solen', code: 'SIG-002', role: 'Recon · Marksman', roleKey: 'recon', tag: 'MARKSMAN',
      img: 'assets/op_silen.webp', power: 2, stealth: 2, hp: 64, maxHp: 100, fatigue: 48, morale: 66, status: 'Resting', stCls: 'st-cyan',
      tier: 'TIER II · SCOUT', tierNum: 2, rank: 'RANK II', wage: 700, fee: 0, hired: true, preferred: 'STEALTH · OVERWATCH', training: null,
      trait: 'Recon optics · +2 stealth, −2 risk',
      skills: { stealth: 82, recon: 88, combat: 54, carry: 46, tech: 50, medical: 26 },
      gear: { primary: 'smg', sidearm: 'p9', armor: 'liner', rig: 'assault', optics: 'nvg', utility: 'jammer' },
      traits: [
        { name: 'RECON OPTICS', eff: '+2 STEALTH · −2 RISK', icon: 'i-radar', desc: 'Attached squad −2 op risk.' },
        { name: 'SPOTTER', eff: '+3 SYNERGY', icon: 'i-intel', desc: 'Pairs with LATCH for spotter cover.' },
        { name: 'LIGHT FOOT', eff: '−20% FATIGUE', icon: 'i-route', desc: 'Faster fatigue recovery.' }
      ],
      record: [
        seedRecord('DAY 22', 'OP-112', 'NORTH RELAY · SIGNAL RECOVERY', 'SUCCESS', 100, 64, 'Wounded on exfil'),
        seedRecord('DAY 18', 'OP-105', 'PORT KARSK · ROUTE RECON', 'SUCCESS', 100, 100, 'Mapped the dock blind spot')
      ] },
    { id: 'rami', name: 'O. RAMI', callsign: 'RAMI', realName: 'Omar "Patch" Rami', code: 'SIG-003', role: 'Heavy · Demolitions', roleKey: 'heavy', tag: 'BREACH',
      img: 'assets/op_rami.webp', power: 3, stealth: -1, hp: 38, maxHp: 100, fatigue: 71, morale: 52, status: 'Injured', stCls: 'st-red',
      tier: 'TIER II · DEMOLITIONS', tierNum: 2, rank: 'RANK III', wage: 750, fee: 0, hired: true, preferred: 'BALANCED · BREACH SUPPORT', training: null,
      trait: 'Wounded · +10 risk until recovered',
      skills: { stealth: 24, recon: 32, combat: 78, carry: 88, tech: 66, medical: 24 },
      gear: { primary: 'carbine', sidearm: 'raptor', armor: 'bulwark', rig: 'assault', optics: 'mono', utility: 'breach' },
      traits: [
        { name: 'DEMOLITIONIST', eff: '+8 TECH', icon: 'i-bolt', desc: 'Breach and charges · +8 TECH.' },
        { name: 'HEAVY LIFTER', eff: '+8 CARRY', icon: 'i-crate', desc: 'Heavy rig carry, no slowdown.' }
      ],
      record: [
        seedRecord('DAY 22', 'OP-113', 'PORT KARSK · BREACH SUPPORT', 'PARTIAL', 100, 38, 'Wounded in the yard firefight')
      ] },
    { id: 'min', name: 'H. MIN', callsign: 'MIN', realName: 'Hana "Gauge" Min', code: 'SIG-004', role: 'Medic · Technical', roleKey: 'medic', tag: 'TRIAGE',
      img: 'assets/op_min.webp', power: 1, stealth: 0, hp: 100, maxHp: 100, fatigue: 12, morale: 92, status: 'Healthy', stCls: 'st-green',
      tier: 'TIER II · FIELD MEDIC', tierNum: 2, rank: 'RANK II', wage: 700, fee: 0, hired: true, preferred: 'BALANCED · MEDICAL', training: null,
      trait: 'Field medic · −2 risk, injuries −20%',
      skills: { stealth: 38, recon: 50, combat: 48, carry: 44, tech: 76, medical: 84 },
      gear: { primary: 'carbine', sidearm: 'p9', armor: 'plate', rig: 'med', optics: 'nvg', utility: 'medkit' },
      traits: [
        { name: 'FIELD MEDIC', eff: '−2 RISK · −20% INJURY', icon: 'i-medic', desc: 'Attached · −2 risk · −20% injury.' },
        { name: 'TECHNICIAN', eff: '+8 TECH', icon: 'i-gear', desc: 'Jammers, drones, locks · +8 TECH.' },
        { name: 'CALM', eff: '+8 MORALE', icon: 'i-shield', desc: 'Keeps a cool head under fire.' }
      ],
      record: [
        seedRecord('DAY 21', 'OP-110', 'PORT KARSK · CONTAINER RETRIEVAL', 'SUCCESS', 100, 100, 'Patched the squad on exfil'),
        seedRecord('DAY 17', 'OP-103', 'LOW DISTRICT · CLINIC ESCORT', 'SUCCESS', 100, 100, 'No casualties')
      ] },
    { id: 'anvil', name: 'D. OKAFOR', callsign: 'ANVIL', realName: 'Dax "Anvil" Okafor', code: 'CND-001', role: 'Heavy Breacher · Assault', roleKey: 'heavy', tag: 'BREACH',
      img: 'assets/op_anvil.webp', power: 3, stealth: -1, hp: 100, maxHp: 100, fatigue: 14, morale: 80, status: 'Recruitable', stCls: 'st-cyan',
      tier: 'TIER I · BREACHER', tierNum: 1, rank: 'RANK II', wage: 750, fee: 22000, hired: false, preferred: 'AGGRESSIVE · BREACH', training: null,
      trait: 'Heavy breacher · +8 combat on breach',
      skills: { stealth: 22, recon: 30, combat: 82, carry: 90, tech: 34, medical: 22 },
      gear: { primary: 'carbine', sidearm: 'raptor', armor: 'bulwark', rig: 'assault', optics: 'mono', utility: 'breach' },
      traits: [
        { name: 'HEAVY BREACHER', eff: '+8 COMBAT', icon: 'i-bolt', desc: 'Front-door breacher.' },
        { name: 'PORT HAULER', eff: '+6 CARRY', icon: 'i-crate', desc: 'Dock hauler · +6 CARRY.' }
      ],
      record: [] },
    { id: 'loom', name: 'P. VARGA', callsign: 'LOOM', realName: 'Priya "Loom" Varga', code: 'CND-002', role: 'Tech Scout · Recon', roleKey: 'tech', tag: 'JAMMER',
      img: 'assets/op_loom.webp', power: 1, stealth: 3, hp: 100, maxHp: 100, fatigue: 10, morale: 84, status: 'Recruitable', stCls: 'st-cyan',
      tier: 'TIER I · TECH SCOUT', tierNum: 1, rank: 'RANK II', wage: 800, fee: 26000, hired: false, preferred: 'STEALTH · SIGNALS', training: null,
      trait: 'Signal scout · +2 stealth with jammer',
      skills: { stealth: 78, recon: 74, combat: 36, carry: 38, tech: 86, medical: 28 },
      gear: { primary: 'smg', sidearm: 'p9', armor: 'liner', rig: 'med', optics: 'nvg', utility: 'jammer' },
      traits: [
        { name: 'SIGNAL SCOUT', eff: '+8 TECH', icon: 'i-radar', desc: 'Intercepts radios and loops CCTV feeds.' },
        { name: 'GHOST', eff: '+6 STEALTH', icon: 'i-intel', desc: 'Moves through container yards unseen.' }
      ],
      record: [] },
    { id: 'cinder', name: 'T. REYES', callsign: 'CINDER', realName: 'Tomas "Cinder" Reyes', code: 'CND-003', role: 'Field Medic · Support', roleKey: 'medic', tag: 'TRIAGE',
      img: 'assets/op_cinder.webp', power: 1, stealth: 0, hp: 100, maxHp: 100, fatigue: 12, morale: 82, status: 'Recruitable', stCls: 'st-cyan',
      tier: 'TIER I · FIELD MEDIC', tierNum: 1, rank: 'RANK I', wage: 780, fee: 24000, hired: false, preferred: 'BALANCED · MEDICAL', training: null,
      trait: 'Trauma medic · injuries −15%',
      skills: { stealth: 34, recon: 38, combat: 52, carry: 60, tech: 44, medical: 86 },
      gear: { primary: 'carbine', sidearm: 'p9', armor: 'plate', rig: 'med', optics: 'mono', utility: 'medkit' },
      traits: [
        { name: 'TRAUMA MEDIC', eff: '+8 MEDICAL', icon: 'i-medic', desc: 'Keeps wounded operatives on their feet.' },
        { name: 'LOW DISTRICT DOCTOR', eff: '−15% INJURY', icon: 'i-shield', desc: 'Improvised medicine under fire.' }
      ],
      record: [] },
    { id: 'kestrel', name: 'A. VOSS', callsign: 'KESTREL', realName: 'Ansel "Kestrel" Voss', code: 'CND-004', role: 'Recon Sniper · Overwatch', roleKey: 'recon', tag: 'MARKSMAN',
      img: 'assets/op_kestrel.webp', power: 2, stealth: 3, hp: 100, maxHp: 100, fatigue: 6, morale: 86, status: 'Recruitable', stCls: 'st-cyan',
      tier: 'TIER II · SNIPER', tierNum: 2, rank: 'RANK II', wage: 880, fee: 30000, hired: false, preferred: 'STEALTH · OVERWATCH', training: null,
      trait: 'Marksman · boss contact +4%, boss loot +15%',
      skills: { stealth: 84, recon: 92, combat: 64, carry: 42, tech: 40, medical: 24 },
      gear: { primary: 'dmr', sidearm: 'p9', armor: 'liner', rig: 'assault', optics: 'nvg', utility: 'medkit' },
      traits: [
        { name: 'MARKSMAN', eff: '+8 RECON', icon: 'i-radar', desc: 'Overwatch · boss contact +4% · boss loot +15%.' },
        { name: 'COLD BORE', eff: '+6 STEALTH', icon: 'i-intel', desc: 'Single-shot discipline.' }
      ],
      record: [] },
    { id: 'maul', name: 'G. SHIMADA', callsign: 'MAUL', realName: 'Goro "Maul" Shimada', code: 'CND-005', role: 'Heavy Breacher · Assault', roleKey: 'heavy', tag: 'BREACH',
      img: 'assets/op_maul.webp', power: 3, stealth: -1, hp: 100, maxHp: 100, fatigue: 8, morale: 82, status: 'Recruitable', stCls: 'st-cyan',
      tier: 'TIER II · BREACHER', tierNum: 2, rank: 'RANK III', wage: 950, fee: 34000, hired: false, preferred: 'AGGRESSIVE · BREACH', training: null,
      trait: 'Breach · damage taken −10%',
      skills: { stealth: 20, recon: 28, combat: 88, carry: 94, tech: 38, medical: 20 },
      gear: { primary: 'carbine', sidearm: 'raptor', armor: 'bulwark', rig: 'assault', optics: 'mono', utility: 'breach' },
      traits: [
        { name: 'BREACH', eff: '−10% DMG TAKEN', icon: 'i-bolt', desc: 'Front-door breacher · absorbs hits.' },
        { name: 'JUGGERNAUT', eff: '+8 CARRY', icon: 'i-crate', desc: 'Heavy plate · carries the line.' }
      ],
      record: [] },
    { id: 'suture', name: 'E. HALDEN', callsign: 'SUTURE', realName: 'Elin "Suture" Halden', code: 'CND-006', role: 'Combat Medic · Support', roleKey: 'medic', tag: 'TRIAGE',
      img: 'assets/op_suture.webp', power: 1, stealth: 0, hp: 100, maxHp: 100, fatigue: 8, morale: 88, status: 'Recruitable', stCls: 'st-cyan',
      tier: 'TIER II · COMBAT MEDIC', tierNum: 2, rank: 'RANK II', wage: 860, fee: 28000, hired: false, preferred: 'BALANCED · MEDICAL', training: null,
      trait: 'Triage · bleed drain −50%, medkit +10 HP',
      skills: { stealth: 46, recon: 44, combat: 62, carry: 56, tech: 52, medical: 92 },
      gear: { primary: 'carbine', sidearm: 'p9', armor: 'plate', rig: 'med', optics: 'mono', utility: 'medkit' },
      traits: [
        { name: 'TRIAGE', eff: 'BLEED −50%', icon: 'i-medic', desc: 'Bleed drain halved · medkit +10 HP.' },
        { name: 'COMBAT MEDIC', eff: '+8 MEDICAL', icon: 'i-shield', desc: 'Fights and patches under fire.' }
      ],
      record: [] },
    { id: 'static', name: 'K. RHO', callsign: 'STATIC', realName: 'Kian "Static" Rho', code: 'CND-007', role: 'EW Specialist · Signals', roleKey: 'tech', tag: 'JAMMER',
      img: 'assets/op_static.webp', power: 1, stealth: 2, hp: 100, maxHp: 100, fatigue: 8, morale: 84, status: 'Recruitable', stCls: 'st-cyan',
      tier: 'TIER II · EW SPECIALIST', tierNum: 2, rank: 'RANK II', wage: 900, fee: 32000, hired: false, preferred: 'STEALTH · SIGNALS', training: null,
      trait: 'Jammer · loot +8%, contact −6%',
      skills: { stealth: 66, recon: 72, combat: 44, carry: 42, tech: 94, medical: 30 },
      gear: { primary: 'smg', sidearm: 'p9', armor: 'liner', rig: 'med', optics: 'nvg', utility: 'drone' },
      traits: [
        { name: 'JAMMER', eff: 'ALERT SUPPRESS', icon: 'i-bolt', desc: 'Alarms suppressed · loot +8% · fewer firefights.' },
        { name: 'GHOST SIGNAL', eff: '+6 STEALTH', icon: 'i-radar', desc: 'Spoofs CCTV loops.' }
      ],
      record: [] }
  ];

  const LOOT_TABLE = {
    infil: [
      { name: 'ENCRYPTED DRIVE', value: 1100 }, { name: 'MANIFEST FRAGMENT', value: 700 },
      { name: 'KTA RADIO CIPHER', value: 1300 }, { name: 'PORT ACCESS KEYCARD', value: 900 }
    ],
    retrieve: [
      { name: 'SIGNAL DECODER', value: 2600 }, { name: 'KTA KEYCARD', value: 1400 },
      { name: 'CRYPTO WALLET', value: 3200 }, { name: 'SECURITY LEDGER', value: 1200 }
    ],
    exfil: [
      { name: 'PROTOTYPE OPTICS', value: 2200 }, { name: 'ORAM DATA CORE', value: 2800 },
      { name: 'MED SUPPLY CRATE', value: 1500 }, { name: 'SUPPRESSOR CACHE', value: 1900 }
    ]
  };

  /* ══════════════════════════════════════════════════════════
     07 INVENTORY / 08 MARKET — shared catalog index & constants
     ══════════════════════════════════════════════════════════ */
  const GEAR_INDEX = (function () {
    const out = {};
    const add = function (cat, slot, catalog, list) {
      list.forEach(function (it) { out[it.id] = { id: it.id, cat: cat, slot: slot, catalog: catalog, item: it }; });
    };
    add('WEAPONS', 'primary', 'weapons', GEAR.weapons);
    add('SIDEARMS', 'sidearm', 'sidearms', GEAR.sidearms);
    add('ARMOR', 'armor', 'armors', GEAR.armors);
    add('RIGS', 'rig', 'rigs', GEAR.rigs);
    add('OPTICS', 'optics', 'optics', GEAR.optics);
    add('UTILITY', 'utility', 'utilities', GEAR.utilities);
    return out;
  })();
  const GEAR_CAT_ORDER = ['WEAPONS', 'ARMOR', 'SIDEARMS', 'RIGS', 'OPTICS', 'UTILITY'];
  const INV_CATS = [
    { id: 'ALL', label: 'ALL', icon: 'i-inventory' },
    { id: 'WEAPONS', label: 'WEAPONS', icon: 'i-reticle' },
    { id: 'ARMOR', label: 'ARMOR', icon: 'i-shield' },
    { id: 'SIDEARMS', label: 'SIDEARMS', icon: 'i-target' },
    { id: 'RIGS', label: 'RIGS', icon: 'i-crate' },
    { id: 'OPTICS', label: 'OPTICS', icon: 'i-intel' },
    { id: 'UTILITY', label: 'UTILITY', icon: 'i-bolt' },
    { id: 'SALVAGE', label: 'SALVAGE', icon: 'i-bag' }
  ];
  const ITEM_BASE = { carbine: 900, smg: 780, dmr: 1450, p9: 350, raptor: 520, liner: 420, plate: 760, bulwark: 1650, assault: 380, med: 440, nvg: 620, mono: 480, medkit: 300, breach: 340, jammer: 420, drone: 520 };
  const INV_SPARE = 2;
  const INV_CAPACITY = 72;
  const PARTS_INIT = 36;
  const UPG_MAX = 2;
  const MOD_DEFS = {
    tune:  { id: 'tune',  name: 'PRECISION TUNE', eff: 'PRIMARY SKILL +2', desc: 'Recalibrated components sharpen the item\u2019s core function.' },
    ghost: { id: 'ghost', name: 'GHOST KIT',      eff: 'STEALTH +1 · CARRY +1', desc: 'Matte coating, stripped fittings and balanced straps.' }
  };
  const CRAFT_RECIPES = [
    { id: 'medkit', name: 'TRAUMA MEDKIT', parts: 8, funds: 120 },
    { id: 'breach', name: 'BREACH CHARGE', parts: 6, funds: 150 },
    { id: 'jammer', name: 'SIGNAL JAMMER', parts: 10, funds: 220 },
    { id: 'drone',  name: 'RECON DRONE',   parts: 12, funds: 300 },
    { id: 'nvg',    name: 'NVG-7 OPTICS',  parts: 14, funds: 340 }
  ];
  const GEAR_SET_PRESETS = [
    { id: 'assault', name: 'BREACH ASSAULT', tag: 'CARBINE · PLATE · BREACH + MEDKIT', weapon: 'carbine', armor: 'plate', utilities: ['breach', 'medkit'] },
    { id: 'ghost',   name: 'GHOST RECON',    tag: 'SMG · LINER · JAMMER',               weapon: 'smg',     armor: 'liner', utilities: ['jammer'] },
    { id: 'siege',   name: 'SIEGE HEAVY',    tag: 'DMR · BULWARK · MEDKIT',             weapon: 'dmr',     armor: 'bulwark', utilities: ['medkit'] }
  ];
  const MARKET_DEF = [
    { id: 'kta-plate',    item: 'plate',   supplier: 'kta',      mod:  4, stock: 6,  change:  3 },
    { id: 'kta-p9',       item: 'p9',      supplier: 'kta',      mod:  0, stock: 9,  change:  0 },
    { id: 'kta-medkit',   item: 'medkit',  supplier: 'kta',      mod: 12, stock: 8,  change:  5 },
    { id: 'sml-carbine',  item: 'carbine', supplier: 'sml',      mod: -6, stock: 5,  change: -4 },
    { id: 'sml-drone',    item: 'drone',   supplier: 'sml',      mod:  5, stock: 4,  change:  7 },
    { id: 'sml-assault',  item: 'assault', supplier: 'sml',      mod: -4, stock: 7,  change: -2 },
    { id: 'oram-liner',   item: 'liner',   supplier: 'oram',     mod: -8, stock: 6,  change: -6 },
    { id: 'oram-med',     item: 'med',     supplier: 'oram',     mod: -5, stock: 5,  change:  2 },
    { id: 'oram-medkit',  item: 'medkit',  supplier: 'oram',     mod: -10, stock: 10, change: -9 },
    { id: 'vsg-bulwark',  item: 'bulwark', supplier: 'vsg',      mod:  8, stock: 3,  change:  6 },
    { id: 'vsg-dmr',      item: 'dmr',     supplier: 'vsg',      mod:  6, stock: 4,  change:  4 },
    { id: 'vsg-raptor',   item: 'raptor',  supplier: 'vsg',      mod:  3, stock: 6,  change: -3 },
    { id: 'ghk-smg',      item: 'smg',     supplier: 'greyhook', mod: -5, stock: 6,  change: -5 },
    { id: 'ghk-jammer',   item: 'jammer',  supplier: 'greyhook', mod:  2, stock: 5,  change:  8 },
    { id: 'ghk-mono',     item: 'mono',    supplier: 'greyhook', mod: -2, stock: 5,  change:  1 },
    { id: 'kcdl-nvg',     item: 'nvg',     supplier: 'kcdl',     mod:  4, stock: 5,  change:  2 },
    { id: 'kcdl-breach',  item: 'breach',  supplier: 'kcdl',     mod: -3, stock: 8,  change: -4 },
    { id: 'kcdl-liner',   item: 'liner',   supplier: 'kcdl',     mod:  6, stock: 4,  change:  5 }
  ];
  const REP_INIT = { kta: 62, sml: 54, oram: 71, vsg: 38, greyhook: 46, kcdl: 57 };
  function buildInitialInventory() {
    const inv = {};
    Object.keys(GEAR_INDEX).forEach(function (id) { inv[id] = INV_SPARE; });
    OPERATIVES_INIT.forEach(function (o) {
      if (o.hired === false || !o.gear) return;
      Object.keys(o.gear).forEach(function (slot) { const id = o.gear[slot]; if (id && inv[id] != null) inv[id] += 1; });
    });
    return inv;
  }

  /* ══════════════════════════════════════════════════════════
     09 INTEL / REGIONS — regions, threat readouts & reports
     ══════════════════════════════════════════════════════════ */
  const INTEL_REGIONS = [
    { key: 'pk', code: 'PK', name: 'Port Karsk', sub: 'Container terminal · customs gate',
      pin: [356, 420], thumb: 'assets/port_karsk_thumb.webp', clearance: 0,
      desc: 'Container terminal and bonded warehouse district — the corridor’s customs gate. KTA holds the quay, SML owns the cargo.',
      sites: 'SHED 4-B · BONDED WAREHOUSE · PIER 7',
      factions: { kta: 34, sml: 28, greyhook: 20, vsg: 18 },
      readout: ['Harbor patrol sweeps every 11 min · dock mouth blind for 3 min at 02:00', 'KTA QRF standby · ETA 6 min', 'CCTV docks 1–3 · shed 4-B blind'],
      reports: [
        { id: 'IR-PK-1', kind: 'SIGINT', title: 'Harbor patrol cycle', src: 'SATELLITE · SIGNALS',
          text: 'KTA harbor patrols pass the dock mouth every 11 minutes. The 02:00 handover leaves a 3-minute blind window before the next boat clears Pier 7.' },
        { id: 'IR-PK-2', kind: 'FIELD', title: 'Shed 4-B blind spot', src: 'N. SOLEN · FIELD RECON',
          text: 'Cameras cover docks 1–3 only. Shed 4-B has no live feed; night security walks the container yard on a 9-minute loop.' },
        { id: 'IR-PK-3', kind: 'ANALYST', title: 'Ownership dispute forecast', src: 'INTEL DESK · FORECAST', req: 'forecast',
          text: 'Three parties are filing claims on the same containers. KTA will move first to seize the ledger — expect the QRF window to tighten after any seizure.' }
      ] },
    { key: 'im', code: 'IM', name: 'Iron Mile', sub: 'Dead rail yard · freight corridor',
      pin: [500, 250], thumb: 'assets/thumb_iron_mile.webp', clearance: 0,
      desc: 'Dead rail yard where freight stopped when the LATTICE grid fell. KCDL and SML still fight over toll rights.',
      sites: 'WAGON GRAVEYARD · SIDING 3 · SIGNAL HOUSE',
      factions: { kcdl: 30, sml: 26, vsg: 22, greyhook: 22 },
      readout: ['KCDL toll post logs every truck at the west fence', 'Signal house still powered · cameras live on siding 3', 'Rusted couplers slow any load-out from the wagons'],
      reports: [
        { id: 'IR-IM-1', kind: 'SIGINT', title: 'Toll post log cycle', src: 'SATELLITE · SIGNALS',
          text: 'KCDL toll post logs every truck at the west fence but nobody walks the sidings after midnight. The 03:10 shift change leaves the line unwatched for 20 minutes.' },
        { id: 'IR-IM-2', kind: 'FIELD', title: 'Signal house power', src: 'N. SOLEN · FIELD RECON',
          text: 'The signal house is still on a yard timer. Cameras run on siding 3 until 04:00; the east viaduct approach stays dark.' },
        { id: 'IR-IM-3', kind: 'ANALYST', title: 'Freight claim forecast', src: 'INTEL DESK · FORECAST', req: 'forecast',
          text: 'Both claim holders will converge on siding 3 by morning. Move the crate before the first inspection train rolls through at 05:30.' }
      ] },
    { key: 'ld', code: 'LD', name: 'Low District', sub: 'Half-drowned housing · levee breach',
      pin: [742, 545], thumb: 'assets/thumb_low_district.webp', clearance: 0,
      desc: 'Half-drowned housing district behind the broken levee. ORAM and KCDL hold the remaining residents together.',
      sites: 'CLINIC NINE · FLOOD STREET · SCHOOL SHELTER',
      factions: { kcdl: 32, oram: 28, greyhook: 18, kta: 12, sml: 10 },
      readout: ['Flood Street waist-deep · Rooftop Walk is the fast route', 'KCDL checkpoints at Arman Checkpoint and the Pump House', 'Civilians move at first light · dawn draws a crowd'],
      reports: [
        { id: 'IR-LD-1', kind: 'FIELD', title: 'Flood street supply lines', src: 'ORAM RELIEF · FIELD',
          text: 'Dry Market to Clinic Nine is passable on foot; Flood Street is waist-deep. Rooftop Walk is the only fast route for a stretcher team.' },
        { id: 'IR-LD-2', kind: 'SIGINT', title: 'Clinic Nine radio traffic', src: 'SIGNALS · RELAY',
          text: 'KCDL checkpoints around School Shelter sit at Arman Checkpoint and the Pump House. Radio checks go out every 15 minutes.' },
        { id: 'IR-LD-3', kind: 'ANALYST', title: 'Resident movement forecast', src: 'INTEL DESK · FORECAST', req: 'forecast',
          text: 'Water recedes after 04:00 and civilians move at first light. Any extraction that starts after dawn will draw a crowd and a KCDL response.' }
      ] },
    { key: 'nr', code: 'NR', name: 'North Relay', sub: 'Mountain relay station · military bunker',
      pin: [905, 130], thumb: 'assets/thumb_north_relay.webp', clearance: 0,
      desc: 'Mountain relay station every corridor signal passes through — and where the outage transmissions were caught.',
      sites: 'RELAY SPINE · ARCHIVE ROOM · BUNKER ACCESS',
      factions: { kta: 30, vsg: 28, sml: 16, greyhook: 14, kcdl: 12 },
      readout: ['Relay spine carries every Karsk signal · 24h monitoring', 'Bunker Access is single file under a VSG camera', 'Dead antenna field gives a blind approach from the ridge'],
      reports: [
        { id: 'IR-NR-1', kind: 'SIGINT', title: 'Relay traffic anomaly', src: 'SIGNALS · RELAY SPINE',
          text: 'Unauthorized bursts were logged on the relay spine at 23:47 during the outage. The route heads north, out of the corridor, before it dies.' },
        { id: 'IR-NR-2', kind: 'FIELD', title: 'Bunker access cover', src: 'N. SOLEN · FIELD RECON',
          text: 'Bunker Access is single file and watched by a VSG camera. The dead antenna field gives a blind approach from the ridge.' },
        { id: 'IR-NR-3', kind: 'ANALYST', title: 'Signal source forecast', src: 'INTEL DESK · FORECAST', req: 'forecast',
          text: 'The burst pattern matches VSG encrypted handsets. A second transmission is likely within 24 hours — intercept before the archive is wiped.' }
      ] },
    { key: 'rb', code: 'RB', name: 'Red Basin', sub: 'Refinery · chemical · power complex',
      pin: [1110, 342], thumb: 'assets/thumb_red_basin.webp', clearance: 14000,
      desc: 'Refinery, chemical and power complex. SML and VSG split security; smoke covers the sky every night.',
      sites: 'CORPORATE VAULT · REFINERY LINE · TANK FARM',
      factions: { sml: 34, vsg: 26, kta: 16, greyhook: 14, kcdl: 10 },
      readout: ['Vault cameras cover every corridor · no dead zone', 'VSG patrols tank farm in pairs on a 12-minute loop', 'Waste channel maintenance window opens 6 min each hour at :40'],
      reports: [
        { id: 'IR-RB-1', kind: 'SIGINT', title: 'Corporate vault security net', src: 'SATELLITE · SIGNALS',
          text: 'Vault cameras cover every corridor without a gap. The waste channel maintenance window opens for 6 minutes each hour at :40.' },
        { id: 'IR-RB-2', kind: 'FIELD', title: 'Tank farm night patrol', src: 'FIELD RECON · GREYHOOK',
          text: 'VSG patrols the tank farm in pairs on a 12-minute loop; SML security stays inside the refinery line and does not cross the substation.' },
        { id: 'IR-RB-3', kind: 'ANALYST', title: 'Power substation forecast', src: 'INTEL DESK · FORECAST', req: 'forecast',
          text: 'Substation load spikes when the refinery line restarts, cutting vault alarms for 90 seconds. Time any entry to the restart cycle.' }
      ] }
  ];
  const INTEL_SCAN_BASE = 8000;
  const INTEL_RISK_BASE = 2;
  const INTEL_RISK_CAP = 4;

  /* ══════════════════════════════════════════════════════════
     10 COMPANY — facilities, research, milestones & finances
     ══════════════════════════════════════════════════════════ */
  const HQ_FIXED_UPKEEP = 45350;   /* lease, power, water, comms — 45,350 + 2,950 wages = 48,300 baseline */
  const FACILITY_DEFS = [
    { id: 'armory', name: 'ARMORY', tag: 'STORAGE · GEAR', icon: 'i-inventory', maxLv: 3,
      costs: [6000, 12000, 20000], upkeep: 400,
      desc: '+8 storage capacity per level.',
      eff: lv => '+8 storage units per level · now +' + (8 * lv) + ' (' + (INV_CAPACITY + 8 * lv) + ' total)',
      next: lv => '+8 storage units → ' + (INV_CAPACITY + 8 * (lv + 1)) + ' total',
      short: lv => 'CAP ' + (INV_CAPACITY + 8 * lv) },
    { id: 'medbay', name: 'MEDBAY', tag: 'MEDICAL · RECOVERY', icon: 'i-medic', maxLv: 3,
      costs: [9000, 18000, 30000], upkeep: 350,
      desc: 'Treatment −15% · recovery +10 fatigue.',
      eff: lv => 'Treatment −' + (15 * lv) + '% · recovery +' + (10 * lv) + ' fatigue',
      next: lv => 'Treatment −15% · recovery +10 fatigue',
      short: lv => '−' + (15 * lv) + '% COST' },
    { id: 'inteldesk', name: 'INTEL DESK', tag: 'SIGINT · ANALYSIS', icon: 'i-radar', maxLv: 3,
      costs: [8000, 16000, 26000], upkeep: 450,
      desc: 'Regional INTEL SCANS cost −20%/level.',
      eff: lv => 'Scan cost −' + (20 * lv) + '% · risk cut +' + lv,
      next: lv => 'Scan cost −20% · risk cut +1',
      short: lv => '−' + (20 * lv) + '% SCAN' },
    { id: 'comms', name: 'COMMS ARRAY', tag: 'NETWORK · RELATIONS', icon: 'i-chat', maxLv: 3,
      costs: [7000, 14000, 22000], upkeep: -600,
      desc: 'Cuts daily upkeep · +1 trade standing.',
      eff: lv => 'Daily upkeep −' + fmtC(600 * lv) + ' · trade standing +' + lv,
      next: lv => 'Daily upkeep −$600 · trade standing +1',
      short: lv => '−$' + (600 * lv) + '/D' }
  ];
  const RESEARCH_DEFS = [
    { id: 'r_forecast', tier: 1, name: 'TACTICAL FORECASTING', short: 'FORECASTING', icon: 'i-radar', cost: { funds: 12000, parts: 5 }, req: null,
      desc: 'Each scan cuts contract risk 1 point deeper; unlocks analyst forecast.',
      fx: 'SCAN RISK +1 · ANALYST REPORT' },
    { id: 'r_fieldmed', tier: 1, name: 'FIELD MEDICINE PROTOCOL', icon: 'i-medic', cost: { funds: 10000, parts: 4 }, req: null,
      desc: 'Treatment −10% · recovery +10 fatigue.',
      fx: 'TREATMENT −10% · RECOVERY +10 FAT' },
    { id: 'r_logistics', tier: 1, name: 'BALLISTIC LOGISTICS', icon: 'i-crate', cost: { funds: 12000, parts: 6 }, req: null,
      desc: 'Buy −5% · craft −20%.',
      fx: 'MARKET −5% BUY · CRAFT −20%' },
    { id: 'r_sigint', tier: 2, name: 'SIGNAL DECRYPTION', icon: 'i-bolt', cost: { funds: 18000, parts: 8 }, req: 'r_forecast',
      desc: 'Market trades give +2 standing instead of +1.',
      fx: 'TRADE STANDING +2 / TRADE' }
  ];
  const MILESTONES = [
    { id: 'ms_contract', name: 'FIRST LIGHT', desc: 'Complete a contract on the 02 board', cur: () => contractCompletedCount(), goal: 1, unit: 'CONTRACT' },
    { id: 'ms_fac', name: 'FORWARD BASE', desc: 'Reach total HQ facility level 4', cur: () => totalFacilityLv(), goal: 4, unit: 'LV' },
    { id: 'ms_survey', name: 'CORRIDOR WATCH', desc: 'Survey all five Karsk Corridor regions', cur: () => surveyedCount(), goal: 5, unit: 'REGIONS' },
    { id: 'ms_research', name: 'RESEARCH DIVISION', desc: 'Unlock two research projects', cur: () => researchCount(), goal: 2, unit: 'PROJECTS' },
    { id: 'ms_reserve', name: 'WAR CHEST', desc: 'Hold $2,500,000 in company funds', cur: () => Math.round(state.funds), goal: 2500000, unit: 'USD' },
    { id: 'ms_rep', name: 'ALLIED STANDING', desc: 'Reach 80 standing with any faction', cur: () => Math.max.apply(null, Object.keys(state.rep).map(k => state.rep[k])), goal: 80, unit: 'REP' }
  ];
  const FINANCE_SEED = [
    { id: 'fin-6', day: 'DAY 23', t: '09:15', kind: 'INCOME', cat: 'CONTRACTS', label: 'OP-109 · Signal Intercept', amount: 94200 },
    { id: 'fin-5', day: 'DAY 23', t: '06:40', kind: 'EXPENSE', cat: 'UPKEEP', label: 'Daily upkeep · Day 23', amount: 48300 },
    { id: 'fin-4', day: 'DAY 22', t: '19:30', kind: 'EXPENSE', cat: 'TRAINING', label: 'CQB drill · V. LATCH', amount: 1200 },
    { id: 'fin-3', day: 'DAY 22', t: '16:45', kind: 'EXPENSE', cat: 'MARKET', label: 'Resupply order · KTA', amount: 5860 },
    { id: 'fin-2', day: 'DAY 22', t: '11:20', kind: 'INCOME', cat: 'SALES', label: 'Surplus salvage · Greyhook', amount: 12400 },
    { id: 'fin-1', day: 'DAY 22', t: '06:40', kind: 'EXPENSE', cat: 'UPKEEP', label: 'Daily upkeep · Day 22', amount: 48300 }
  ];

  /* ══════════════════════════════════════════════════════════
     11 ARCHIVE — seed history (oldest last)
     ══════════════════════════════════════════════════════════ */
  const ARCHIVE_SEED = [
    {
      id: 'AR-01', opId: 'OP-109', contractId: 'CT-0918-N', title: 'Signal Intercept', type: 'Signal Intercept',
      region: 'North Relay', regionKey: 'nr', thumb: 'assets/thumb_north_relay.webp',
      outcome: 'SUCCESS', day: 'DAY 23', date: '09:15',
      reward: 94200, net: 79400, basePay: 72000, loot: 15200, bonus: 7000, costs: 14800,
      objDone: 3, objTotal: 3, contacts: 0, injured: 0, critical: 0,
      objectives: { retrieve: true, extract: true, casualties: true },
      squad: [
        { id: 'latch', name: 'V. LATCH', role: 'Team Lead · Assault', img: 'assets/op_latch.webp', hp: '100→100', delta: 0, status: 'Healthy', stCls: 'st-green' },
        { id: 'silen', name: 'N. SOLEN', role: 'Recon · Marksman', img: 'assets/op_silen.webp', hp: '88→88', delta: 0, status: 'Healthy', stCls: 'st-green' }
      ],
      summary: 'OP-109 inserted via Service Road and completed the intercept at North Relay. RELAY SPINE BURST LOG recovered from Repeater Alpha and the squad extracted clean through Ridge Extraction.',
      aar: 'Squad of 2 (V. LATCH, N. SOLEN) deployed via Service Road at 62% estimated risk. The relay burst log was secured from Repeater Alpha. Extraction via Ridge Extraction was clean. No hostile contacts. No casualties — all operatives fit for duty.',
      log: [
        { t: '09:02', kind: 'OK', text: 'STAGE 01 — INFILTRATION · Service Road clear — squad on the ridge undetected.' },
        { t: '09:07', kind: 'OK', text: 'STAGE 02 — RETRIEVAL · Repeater Alpha patched — burst log copied.' },
        { t: '09:12', kind: 'OK', text: 'STAGE 03 — EXFIL · Ridge Extraction — squad wheels out clean.' },
        { t: '09:15', kind: 'OK', text: 'OP-109 closed at SUCCESS — net +$79,400.' }
      ]
    },
    {
      id: 'AR-02', opId: 'OP-106', contractId: 'CT-0907-L', title: 'Clinic Nine Evac', type: 'Medical Extraction',
      region: 'Low District', regionKey: 'ld', thumb: 'assets/thumb_low_district.webp',
      outcome: 'PARTIAL', day: 'DAY 22', date: '21:40',
      reward: 28600, net: 11450, basePay: 21000, loot: 7600, bonus: 0, costs: 17150,
      objDone: 2, objTotal: 3, contacts: 1, injured: 1, critical: 0,
      objectives: { retrieve: true, extract: true, casualties: false },
      squad: [
        { id: 'rami', name: 'O. RAMI', role: 'Heavy · Demolitions', img: 'assets/op_rami.webp', hp: '100→52', delta: -48, status: 'Injured', stCls: 'st-red' },
        { id: 'min', name: 'H. MIN', role: 'Medic · Technical', img: 'assets/op_min.webp', hp: '100→100', delta: 0, status: 'Healthy', stCls: 'st-green' }
      ],
      summary: 'OP-106 inserted via Rooftop Walk and extracted the Clinic Nine patients from Low District, but the operation closed short of a clean result. Contract paid at the 35% retainer rate; medical and gear costs applied.',
      aar: 'Squad of 2 (O. RAMI, H. MIN) deployed via Rooftop Walk at 44% estimated risk. Clinic Nine patients were secured and moved above the flood line. Extraction via South Canal was contested. 1 hostile contact logged. Casualties: O. RAMI (100→52).',
      log: [
        { t: '21:12', kind: 'OK', text: 'STAGE 01 — INFILTRATION · Rooftop Walk route clear — squad above the flood line.' },
        { t: '21:26', kind: 'CONTACT', text: 'STAGE 02 — RETRIEVAL · Clinic Nine patients secured under KCDL checkpoint fire.' },
        { t: '21:38', kind: 'WARN', text: 'STAGE 03 — EXFIL · South Canal exfil — O. RAMI wounded on the stretcher run.' },
        { t: '21:40', kind: 'WARN', text: 'OP-106 closed at PARTIAL — retainer paid, net +$11,450.' }
      ]
    },
    {
      id: 'AR-03', opId: 'OP-101', contractId: 'CT-0899-I', title: 'Siding 3 Haul', type: 'Cargo Recovery',
      region: 'Iron Mile', regionKey: 'im', thumb: 'assets/thumb_iron_mile.webp',
      outcome: 'SUCCESS', day: 'DAY 22', date: '13:10',
      reward: 58300, net: 46700, basePay: 48200, loot: 10100, bonus: 0, costs: 11600,
      objDone: 3, objTotal: 3, contacts: 1, injured: 0, critical: 0,
      objectives: { retrieve: true, extract: true, casualties: true },
      squad: [
        { id: 'latch', name: 'V. LATCH', role: 'Team Lead · Assault', img: 'assets/op_latch.webp', hp: '100→100', delta: 0, status: 'Healthy', stCls: 'st-green' },
        { id: 'loom', name: 'P. VARGA', role: 'Tech Scout · Recon', img: 'assets/op_loom.webp', hp: '100→100', delta: 0, status: 'Healthy', stCls: 'st-green' }
      ],
      summary: 'OP-101 inserted via West Embankment and recovered the SML priority crate from Siding 3. The squad extracted clean through East Viaduct.',
      aar: 'Squad of 2 (V. LATCH, P. VARGA) deployed via West Embankment at 47% estimated risk. The SML priority crate was pulled from the dead freight wagon. Extraction via East Viaduct was clean. 1 hostile contact logged. No casualties — all operatives fit for duty.',
      log: [
        { t: '12:48', kind: 'OK', text: 'STAGE 01 — INFILTRATION · West embankment fence cut — no alarm raised.' },
        { t: '12:55', kind: 'CONTACT', text: 'STAGE 02 — RETRIEVAL · Siding 3 load-out interrupted — firefight between the wagons.' },
        { t: '13:02', kind: 'OK', text: 'STAGE 03 — EXFIL · East Viaduct — squad wheels out clean.' },
        { t: '13:10', kind: 'OK', text: 'OP-101 closed at SUCCESS — net +$46,700.' }
      ]
    },
    {
      id: 'AR-04', opId: 'OP-094', contractId: 'CT-0884-R', title: 'Vault B Run', type: 'Corporate Vault Hit',
      region: 'Red Basin', regionKey: 'rb', thumb: 'assets/thumb_red_basin.webp',
      outcome: 'FAILED', day: 'DAY 21', date: '23:30',
      reward: 0, net: -12400, basePay: 0, loot: 0, bonus: 0, costs: 12400,
      objDone: 0, objTotal: 3, contacts: 2, injured: 2, critical: 0,
      objectives: { retrieve: false, extract: false, casualties: false },
      squad: [
        { id: 'silen', name: 'N. SOLEN', role: 'Recon · Marksman', img: 'assets/op_silen.webp', hp: '100→61', delta: -39, status: 'Injured', stCls: 'st-red' },
        { id: 'cinder', name: 'T. REYES', role: 'Field Medic · Support', img: 'assets/op_cinder.webp', hp: '100→42', delta: -58, status: 'Injured', stCls: 'st-red' }
      ],
      summary: 'OP-094 failed to secure the corporate vault ledger and extracted without contract payment. Fees were spent; the squad came back empty-handed.',
      aar: 'Squad of 2 (N. SOLEN, T. REYES) deployed via Waste Channel at 81% estimated risk. The vault ledger was not secured — the vault door was lost. Extraction via West Service was contested. 2 hostile contacts logged. Casualties: N. SOLEN (100→61), T. REYES (100→42).',
      log: [
        { t: '23:04', kind: 'OK', text: 'STAGE 01 — INFILTRATION · Waste channel maintenance window entered.' },
        { t: '23:17', kind: 'CONTACT', text: 'STAGE 02 — RETRIEVAL · Vault cameras reset early — VSG patrol cuts the corridor.' },
        { t: '23:24', kind: 'WARN', text: 'STAGE 03 — EXFIL · Contested extraction under VSG fire — no objective recovered.' },
        { t: '23:30', kind: 'DECISION', text: 'OP-094 closed at FAILED — no contract payment, net −$12,400.' }
      ]
    }
  ];

  /* ══════════════════════════════════════════════════════════
     12 MULTIPLAYER SYSTEMS — deterministic local simulation data
     ══════════════════════════════════════════════════════════ */
  const MP_COMPANIES = [
    { id: 'vsg', name: 'VSG', full: 'Vesper Security Group', icon: 'i-f-vsg', base: 4820, ops: 31, wr: 71 },
    { id: 'greyhook', name: 'GREYHOOK', full: 'Greyhook Salvage Network', icon: 'i-f-gh', base: 3940, ops: 27, wr: 63 },
    { id: 'smlsec', name: 'SML SEC', full: 'Sable Meridian Security', icon: 'i-f-sml', base: 3610, ops: 24, wr: 58 },
    { id: 'kcdl', name: 'KCDL', full: 'Karsk Civic Defense League', icon: 'i-f-kcdl', base: 2975, ops: 21, wr: 52 },
    { id: 'oram', name: 'ORAM', full: 'Orison Relief Field Ops', icon: 'i-f-oram', base: 1880, ops: 15, wr: 47 },
    { id: 'blackline', name: 'BLACKLINE', full: 'BLACKLINE PMC · YOU', icon: 'i-company', base: 1120, ops: 4, wr: 50, player: true }
  ];
  const MP_MARKET = [
    { id: 'SM-01', name: 'BULWARK RIG', item: 'bulwark', icon: 'i-shield', seller: 'VSG SURPLUS', sellerKey: 'vsg', region: 'North Relay', price: 990, qty: 2, tag: 'SURPLUS', cond: 'SERVICEABLE',
      note: 'Decommissioned VSG breaching rigs. Plates refinished, harness straps replaced; one scuff on the left shoulder.' },
    { id: 'SM-02', name: 'LONGSHOT DMR', item: 'dmr', icon: 'i-reticle', seller: 'GREYHOOK', sellerKey: 'greyhook', region: 'Iron Mile', price: 920, qty: 3, tag: 'BROKERED', cond: 'WELL USED',
      note: 'Recovered from a dead freight wagon on Siding 3. Zeroed before listing; barrel wear within tolerance.' },
    { id: 'SM-03', name: 'RECON DRONE', item: 'drone', icon: 'i-radar', seller: 'ORAM FIELD OPS', sellerKey: 'oram', region: 'Low District', price: 330, qty: 4, tag: 'RELIEF LOT', cond: 'NEW',
      note: 'Donor-funded reconnaissance drones shipped with the ORAM relief mission. Surplus units offered at cost.' },
    { id: 'SM-04', name: 'SIGNAL JAMMER', item: 'jammer', icon: 'i-bolt', seller: 'SML SEC', sellerKey: 'sml', region: 'Port Karsk', price: 300, qty: 2, tag: 'CORPORATE', cond: 'CERTIFIED',
      note: 'SML security inventory release from the bonded warehouse annex. Locks out CCTV and patrol radios.' },
    { id: 'SM-05', name: 'TRAUMA MEDKIT', item: 'medkit', icon: 'i-medic', seller: 'ORAM FIELD OPS', sellerKey: 'oram', region: 'Low District', price: 210, qty: 5, tag: 'RELIEF LOT', cond: 'NEW',
      note: 'Sealed trauma kits from the Clinic Nine resupply. Each carries one field charge (+40 HP).' },
    { id: 'SM-06', name: 'RAPTOR .44', item: 'raptor', icon: 'i-reticle', seller: 'KCDL ARMORY', sellerKey: 'kcdl', region: 'Low District', price: 330, qty: 2, tag: 'MILITIA', cond: 'SERVICEABLE',
      note: 'Militia armory trade-in. Heavy stopping power at close range; kicks like a mule.' }
  ];
  /* M1 — no Shared Market → 08 MARKET arbitrage: every Shared listing price sits above the highest
     possible 08 resale for that item (ITEM_BASE × 0.55 × 1.05 at rep 100), so reselling a Shared
     purchase can never turn a profit. mpResaleCeiling() is the per-item resale ceiling used below. */
  function mpResaleCeiling(item) { return Math.round((ITEM_BASE[item] || 0) * 0.55 * 1.05); }
  const MP_JOINT_ORDERS = [
    { id: 'JO-01', name: '5.56 BULK LOT · 24 CRATES', seller: 'SML LOGISTICS', have: 4, need: 6, unit: 1240, disc: 980,
      note: 'Joint resupply order. The unit price drops from $1,240 to $980 once all six companies commit to the lot.' },
    { id: 'JO-02', name: 'MEDICAL SUPPLY · ORAM LIFELINE', seller: 'ORAM FIELD OPS', have: 4, need: 5, unit: 780, disc: 610,
      note: 'Shared clinic resupply for Low District. Five commitments close the order and unlock the relief price.' },
    { id: 'JO-03', name: 'ARMOR PLATING · VSG SURPLUS', seller: 'VSG SURPLUS', have: 5, need: 8, unit: 540, disc: 420,
      note: 'Salvaged plate stock offered across the corridor. Eight buyers fill the lot at the surplus rate.' }
  ];
  const MP_COOP = [
    { id: 'CP-01', contractId: 'CT-0934-R', title: 'Red Basin · Joint Vault Hit', region: 'Red Basin', regionKey: 'rb', payout: 112000, slots: 4, filled: 2, bonus: '+15%', risk: 81,
      partners: ['GREYHOOK', 'KCDL'], need: ['2+ OPERATIVES', 'BREACH CHARGE ADVISED', 'EXFIL BEFORE 04:00'],
      note: 'Greyhook holds the waste channel window; KCDL watches the worker gate. Two slots remain for the vault breach.' },
    { id: 'CP-02', contractId: 'CT-0931-N', title: 'North Relay · Relay Spine Raid', region: 'North Relay', regionKey: 'nr', payout: 84000, slots: 3, filled: 1, bonus: '+12%', risk: 67,
      partners: ['SML SEC'], need: ['2+ OPERATIVES', 'JAMMER ADVISED', 'RIDGE EXTRACTION'],
      note: 'SML SEC is covering the cable station. Two slots remain to sweep the relay spine.' },
    { id: 'CP-03', contractId: 'CT-0928-L', title: 'Low District · Clinic Nine Evac', region: 'Low District', regionKey: 'ld', payout: 52000, slots: 4, filled: 3, bonus: '+10%', risk: 41,
      partners: ['ORAM', 'KCDL', 'GREYHOOK'], need: ['2+ OPERATIVES', 'MEDIC ADVISED', 'ROOFTOP WALK ROUTE'],
      note: 'ORAM leads the Clinic Nine evacuation with KCDL and Greyhook on the stretcher teams. One slot remains.' },
    { id: 'CP-04', contractId: 'CT-0926-I', title: 'Iron Mile · Siding 3 Haul', region: 'Iron Mile', regionKey: 'im', payout: 46000, slots: 2, filled: 1, bonus: '+8%', risk: 49,
      partners: ['KCDL'], need: ['2+ OPERATIVES', 'CARRY GEAR ADVISED', 'EAST VIADUCT EXFIL'],
      note: 'KCDL toll post is looking the other way for one hour. One partner slot remains for the crate load-out.' }
  ];
  const MP_LOTS = [
    { id: 'LOT-01', contractId: 'CT-0931-N', name: 'North Relay · Signal Intercept', region: 'North Relay', value: 63200, leadBid: 60400, closes: '06:40',
      bids: [{ co: 'VSG', amt: 60400 }, { co: 'GREYHOOK', amt: 58900 }, { co: 'SML SEC', amt: 57100 }] },
    { id: 'LOT-02', contractId: 'CT-0934-R', name: 'Red Basin · Corporate Vault Hit', region: 'Red Basin', value: 88400, leadBid: 90200, closes: '11:20',
      bids: [{ co: 'VSG', amt: 90200 }, { co: 'GREYHOOK', amt: 87400 }, { co: 'KCDL', amt: 85100 }, { co: 'SML SEC', amt: 83600 }] },
    { id: 'LOT-03', contractId: 'CT-0936-K', name: 'Bonded Warehouse · Ledger Snatch', region: 'Port Karsk', value: 35800, leadBid: 31900, closes: '02:15',
      bids: [{ co: 'KCDL', amt: 31900 }, { co: 'GREYHOOK', amt: 30500 }] }
  ];
  const MP_SYNDICATES = [
    { id: 'vsg', name: 'VSG', full: 'Vesper Security Group', icon: 'i-f-vsg', kind: 'RIVAL PMC', repKey: 'vsg', channel: 'CH-11', contact: 'Silas Kade · Karsk Operations Manager',
      note: 'Largest rival PMC in the corridor. Keeps standing teams in Karsk and bids against BLACKLINE on every open lot.' },
    { id: 'greyhook', name: 'GREYHOOK', full: 'Greyhook Network', icon: 'i-f-gh', kind: 'BROKER', repKey: 'greyhook', channel: 'CH-27', contact: 'Emil Saric · Salvage Broker',
      note: 'Informal recovery, smuggling and intelligence brokerage. Controls toll routes and knows the price of every secret.' },
    { id: 'sml', name: 'SML', full: 'Sable Meridian Logistics', icon: 'i-f-sml', kind: 'LOGISTICS', repKey: 'sml', channel: 'CH-08', contact: 'Jonas Krell · Claims & Asset Recovery',
      note: 'Real owner of the port and rail logistics. Pushes insurance claims and ownership recoveries through anyone who will carry them.' },
    { id: 'kcdl', name: 'KCDL', full: 'Karsk Civic Defense League', icon: 'i-f-kcdl', kind: 'MILITIA', repKey: 'kcdl', channel: 'CH-33', contact: 'Arman Velez · Low District',
      note: 'Local militia. Controls Low District and Iron Mile — logs KTA seizures.' },
    { id: 'oram', name: 'ORAM', full: 'Orison Relief & Monitoring Mission', icon: 'i-f-oram', kind: 'RELIEF', repKey: 'oram', channel: 'CH-04', contact: 'Celia Moret · Field Coordinator',
      note: 'Unarmed aid mission. Highest trust, thinnest budget — donor-funded.' },
    { id: 'kta', name: 'KTA', full: 'Karsk Transitional Authority', icon: 'i-f-kta', kind: 'ADMINISTRATION', repKey: 'kta', channel: 'CH-01', contact: 'Nadja Varek · Senior Contracting Officer',
      note: 'Customs authority over every crate on the Karsk quay. Pays by the book.' }
  ];
  const MP_EVENTS = [
    { id: 'EV-01', code: 'EV-01', name: 'LATTICE BLACKOUT · +14 DAYS', region: 'Karsk Corridor', phase: 'ACTIVE', pct: 68, window: '14D 06:20',
      effect: 'Corridor-wide ownership audit · KTA clearance checks run 1 day longer.',
      note: 'Two weeks since the 43-minute LATTICE outage. Every faction is still contesting the ownership records it left behind.' },
    { id: 'EV-02', code: 'EV-02', name: 'KTA CUSTOMS CRACKDOWN', region: 'Port Karsk', phase: 'IMMINENT', pct: 42, window: '06H 15M',
      effect: 'Customs gate spot-checks tighten · Port Karsk contract risk +4.',
      note: 'KTA inspectors are pulling every third container at the customs gate. Quay crews expect the window to close for six hours.' },
    { id: 'EV-03', code: 'EV-03', name: 'SML RAIL AUCTION', region: 'Iron Mile', phase: 'OPEN', pct: 77, window: '2D 04:00',
      effect: 'Iron Mile toll rights go to sealed bid · VSG leads the book.',
      note: 'Sable Meridian is auctioning the Iron Mile line tolls. VSG holds the top sealed bid; KCDL has filed a protest.' },
    { id: 'EV-04', code: 'EV-04', name: 'RED BASIN STORM FRONT', region: 'Red Basin', phase: 'TRACKING', pct: 25, window: '18H 40M',
      effect: 'Smoke cover thickens over Refinery Line B · exfil visibility reduced.',
      note: 'A refinery burn-off and incoming front are layering smoke across Red Basin. Night exfils will be harder to spot — and easier to hide.' }
  ];
  const MP_FEED_SEED = [
    { id: 'fd-14', t: '09:40', actor: 'VSG', kind: 'RIVAL', text: 'filed a bid on the North Relay lot — $60,400.' },
    { id: 'fd-13', t: '09:12', actor: 'GREYHOOK', kind: 'RIVAL', text: 'opened a co-op slot on Red Basin · Joint Vault Hit.' },
    { id: 'fd-12', t: '08:55', actor: 'SML SEC', kind: 'RIVAL', text: 'listed a Signal Jammer on the Shared Market at $300.' },
    { id: 'fd-11', t: '08:30', actor: 'WORLD', kind: 'WORLD', text: 'KTA Customs Crackdown entered the IMMINENT window.' },
    { id: 'fd-10', t: '08:05', actor: 'ORAM', kind: 'RIVAL', text: 'committed to the ORAM Lifeline joint medical order.' },
    { id: 'fd-09', t: '07:48', actor: 'KCDL', kind: 'RIVAL', text: 'took the lead on the Bonded Warehouse lot at $31,900.' },
    { id: 'fd-08', t: '07:20', actor: 'BLACKLINE', kind: 'PLAY', text: 'OP-109 closed at SUCCESS — net +$79,400.' }
  ];

  /* ══════════════════════════════════════════════════════════
     STATE
     ══════════════════════════════════════════════════════════ */
  const state = {
    screen: 'hq',
    day: 23,
    funds: 2145700,
    upDelta: 12580,
    downDelta: -48300,
    opsActive: 3,
    opsMax: 3,
    opsCompleted: 0,
    readiness: 87,
    operatives: OPERATIVES_INIT.map(o => JSON.parse(JSON.stringify(o))),
    personnelSel: 'latch',
    equipSlot: null,
    trainingSel: 'cqb',
    traitSel: 0,
    notifications: [
      { icon: 'i-doc', text: 'New contract available', time: '3m ago' },
      { icon: 'i-personnel', text: 'Mercenary status update', time: '14m ago' },
      { icon: 'i-medic', text: 'Medical team back', time: '42m ago' },
      { icon: 'i-shield', text: 'Insurance claim available', time: '1h ago' }
    ],
    prep: {
      squad: ['latch', 'min'],
      weapon: 'carbine',
      armor: 'plate',
      utilities: ['medkit'],
      insurance: true,
      tactics: { posture: 'balanced', contact: 'suppress', priority: 'objective', wounded: 'evacuate', threshold: 50, route: 'water' }
    },
    lastMission: null,
    /* 02 CONTRACT BOARD runtime */
    activeContractId: 'CT-0924-K',
    selectedContractId: 'CT-0924-K',
    contractStatus: { 'CT-0924-K': 'ACTIVE' },
    contractResult: {},
    /* M2 — replay counter per contract: a completed contract re-accepted for replay keeps its
       COMPLETED history (contractResult stays) and records how many replays were started */
    contractReplays: {},
    cbFilter: { type: 'ALL', region: 'ALL', risk: 'ALL', sort: 'recommended' },
    cbChecklist: {},
    /* 07 INVENTORY & WORKSHOP + 08 MARKET & PROCUREMENT runtime */
    inventory: buildInitialInventory(),
    parts: PARTS_INIT,
    invCapacity: INV_CAPACITY,
    upgrades: {},
    mods: {},
    salvage: {},
    gearSets: { custom: null },
    invCat: 'ALL',
    invSel: 'carbine',
    rep: Object.assign({}, REP_INIT),
    mktFilter: { faction: 'ALL', type: 'ALL' },
    mktSel: 'kta-plate',
    mktQty: 1,
    marketLog: [],
    marketSpent: 0,
    marketEarned: 0,
    /* 09 INTEL / REGIONS + 10 COMPANY runtime */
    intelSel: 'pk',
    intelReportSel: null,
    regionIntel: {
      pk: { unlocked: true, scanned: false, scannedAt: null, riskCut: 0 },
      im: { unlocked: true, scanned: false, scannedAt: null, riskCut: 0 },
      ld: { unlocked: true, scanned: false, scannedAt: null, riskCut: 0 },
      nr: { unlocked: true, scanned: false, scannedAt: null, riskCut: 0 },
      rb: { unlocked: false, scanned: false, scannedAt: null, riskCut: 0 }
    },
    intelMod: {},
    intelRead: {},
    facilities: { armory: 0, medbay: 0, inteldesk: 0, comms: 0 },
    research: {},
    companyTab: 'overview',
    finance: { opening: 2142760, seq: 6, log: FINANCE_SEED.map(e => Object.assign({}, e)) },
    archive: {
      section: 'operations', sel: 'AR-01', reportSel: 'AR-01', loreSel: 'region:pk',
      filter: 'ALL', sort: 'newest', search: '',
      ops: ARCHIVE_SEED.map(function (o) { return JSON.parse(JSON.stringify(o)); }),
      seq: 5
    },
    mp: {
      section: 'market', marketSel: 'SM-01', coopSel: 'CP-03', lotSel: 'LOT-01', syndSel: 'vsg', eventSel: 'EV-01',
      feedFilter: 'ALL', bought: {}, orders: {}, coop: {}, bids: {}, pings: {}, msgs: {}, tracked: {},
      feed: MP_FEED_SEED.map(function (x) { return Object.assign({}, x); }), seq: 20
    }
  };
  let mission = null;
  let prepTab = 'team';

  /* ══════════════════════════════════════════════════════════
     TOP BAR + HQ (existing behaviour preserved)
     ══════════════════════════════════════════════════════════ */
  const clockEl = $('#clock');
  function paintClock() {
    const d = new Date();
    clockEl.textContent = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  paintClock();

  /* MOBILE (<=1023px) — slide-in navigation drawer: hamburger toggles the rail */
  function navOpen() { return document.body.classList.contains('nav-open'); }
  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    const btn = $('#btnNav');
    if (btn) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      const use = btn.querySelector('use');
      if (use) use.setAttribute('href', open ? '#i-close' : '#i-menu');
    }
  }
  function closeNav() { if (navOpen()) setNav(false); }
  function toggleNav() { setNav(!navOpen()); }

  const timers = $$('[data-seconds]').map(el => ({ el, left: parseInt(el.dataset.seconds, 10), stopped: false }));
  function fmtTimer(sec) {
    sec = Math.max(0, sec);
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return pad2(h) + ':' + pad2(m) + ':' + pad2(s);
  }
  function paintTimers() {
    timers.forEach(t => {
      if (t.stopped) return;
      t.el.textContent = fmtTimer(t.left);
      if (t.el.classList.contains('ops-timer')) t.el.classList.toggle('warn', t.left < 1800);
    });
  }
  paintTimers();
  setInterval(() => {
    paintClock();
    timers.forEach(t => { if (!t.stopped && t.left > 0) t.left -= 1; });
    paintTimers();
  }, 1000);

  /* H5 — top bar reads live state only (no blueprint placeholders):
     OPERATIONS = ACTIVE contracts / ops cap · LAST OP = net of the latest
     archived operation · daily upkeep = wages + facility rates. */
  function lastOpNet() {
    const ops = (state.archive && state.archive.ops) || [];
    if (ops.length && typeof ops[0].net === 'number') return ops[0].net;
    return (state.lastMission && typeof state.lastMission.netProfit === 'number') ? state.lastMission.netProfit : 0;
  }
  function paintTopbar() {
    $('#dayVal').textContent = String(state.day);
    $('#fundsVal').textContent = state.funds.toLocaleString('en-US');
    const upEl = $('#fundsUp');
    state.upDelta = lastOpNet();
    upEl.textContent = (state.upDelta >= 0 ? '+' : '-') + Math.abs(Math.round(state.upDelta)).toLocaleString('en-US');
    upEl.style.color = state.upDelta >= 0 ? '' : '#f26a55';
    state.downDelta = -dailyUpkeep();
    const downEl = $('#fundsDown');
    if (downEl) downEl.innerHTML = '<svg class="ic"><use href="#i-arrow-down"/></svg>-' + Math.abs(Math.round(state.downDelta)).toLocaleString('en-US') + ' <i>/ day</i>';
    $('#opsCount').textContent = activeOpsCount() + '/' + state.opsMax;
  }
  paintTopbar();

  function setRail(sec) {
    $$('.rail-item').forEach(b => b.classList.toggle('is-active', b.dataset.section === sec));
  }

  function setTab(name) {
    $$('.ctx-set-hq .ctx-tab').forEach(b => b.classList.toggle('is-active', b.dataset.tab === name));
    $$('.ctx-set-hq .ctx-pane').forEach(p => p.classList.toggle('is-active', p.dataset.pane === name));
  }
  function setMonTab(name) {
    $$('.ctx-set-monitor .ctx-tab').forEach(b => b.classList.toggle('is-active', b.dataset.mtab === name));
    $$('.ctx-set-monitor .ctx-pane').forEach(p => p.classList.toggle('is-active', p.dataset.mpane === name));
  }

  /* ── company stats chart (existing) ──────────────────────── */
  const chartHost = $('#fundsChart');
  const MAIN = [0.44, 0.37, 0.32, 0.27, 0.30, 0.36, 0.33, 0.42, 0.46, 0.93, 0.60, 0.42, 0.39, 0.48, 0.57, 0.64, 0.72];
  const SUB  = [0.12, 0.16, 0.19, 0.11, 0.14, 0.21, 0.12, 0.17, 0.08, 0.13, 0.16, 0.21, 0.13, 0.18, 0.11, 0.17, 0.10];
  function buildChart() {
    const W = Math.max(220, chartHost.clientWidth);
    const H = Math.max(110, chartHost.clientHeight);
    const padL = 34, padR = 14, padT = 12, padB = 16;
    const iw = W - padL - padR, ih = H - padT - padB;
    const X = i => padL + (i / (MAIN.length - 1)) * iw;
    const Y = v => padT + (1 - v) * ih;
    const line = arr => arr.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join(' ');
    const mainD = line(MAIN), subD = line(SUB);
    const areaD = mainD + ' L' + X(MAIN.length - 1).toFixed(1) + ' ' + (padT + ih) + ' L' + padL + ' ' + (padT + ih) + ' Z';
    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const y = padT + (ih / 4) * i;
      grid += '<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '" stroke="rgba(120,190,205,' + (i === 4 ? .28 : .1) + ')" stroke-width="1" ' + (i < 4 ? 'stroke-dasharray="3 4"' : '') + '/>';
    }
    for (let i = 0; i <= 8; i++) {
      const x = padL + (iw / 8) * i;
      grid += '<line x1="' + x + '" y1="' + padT + '" x2="' + x + '" y2="' + (padT + ih) + '" stroke="rgba(120,190,205,.07)" stroke-width="1"/>';
    }
    const labels = ['3.1M', '2.8M', '2.5M', '2.2M', '1.9M'];
    let yl = '';
    labels.forEach((t, i) => {
      const y = padT + (ih / 4) * i + 3;
      yl += '<text x="' + (padL - 5) + '" y="' + y + '" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#55696f">' + t + '</text>';
    });
    let dots = '';
    MAIN.forEach((v, i) => {
      if (i % 2 === 0 || i === MAIN.length - 1) dots += '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="1.8" fill="#a9e6f7"/>';
    });
    const lx = X(MAIN.length - 1), ly = Y(MAIN[MAIN.length - 1]);
    chartHost.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    chartHost.innerHTML =
      '<defs>' +
        '<linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#49c6e8" stop-opacity=".34"/><stop offset="100%" stop-color="#49c6e8" stop-opacity="0"/></linearGradient>' +
        '<filter id="glowLine" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
        '<radialGradient id="endGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#9be4f8" stop-opacity=".8"/><stop offset="100%" stop-color="#49c6e8" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      grid + yl +
      '<path d="' + areaD + '" fill="url(#areaFill)"/>' +
      '<path d="' + subD + '" fill="none" stroke="#3d9fbe" stroke-opacity=".55" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<path d="' + mainD + '" fill="none" stroke="#5ecdea" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" filter="url(#glowLine)"/>' +
      dots +
      '<circle cx="' + lx + '" cy="' + ly + '" r="9" fill="url(#endGlow)"/><circle cx="' + lx + '" cy="' + ly + '" r="2.8" fill="#eaf9ff"/>' +
      '<text x="' + (W - padR) + '" y="' + (padT + 9) + '" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#5f7a81">FUNDS · 30D</text>';
  }
  buildChart();
  if (window.ResizeObserver) new ResizeObserver(() => buildChart()).observe(chartHost);
  else window.addEventListener('resize', buildChart);

  /* ── HQ map pin tooltips (existing) ──────────────────────── */
  const mapWrap = $('#opsMap');
  const mapTip = $('#mapTip');
  $$('.map-svg .pin').forEach(pin => {
    pin.addEventListener('mouseenter', () => {
      const wrapR = mapWrap.getBoundingClientRect();
      const pinR = pin.getBoundingClientRect();
      const cx = pinR.left + pinR.width / 2 - wrapR.left;
      const cy = pinR.top - wrapR.top;
      mapTip.innerHTML = '<b>' + pin.dataset.tipTitle + '</b><span>' + pin.dataset.tip + '</span>';
      mapTip.style.left = Math.max(110, Math.min(wrapR.width - 110, cx)) + 'px';
      mapTip.style.top = Math.max(70, cy - 6) + 'px';
      mapTip.classList.add('is-on');
    });
    pin.addEventListener('mouseleave', () => mapTip.classList.remove('is-on'));
  });

  /* ══════════════════════════════════════════════════════════
     PREP ENGINE
     ══════════════════════════════════════════════════════════ */
  function byId(list, id) { return list.find(x => x.id === id); }
  function hpPenalty(hp) { return hp >= 70 ? 0 : hp >= 40 ? 4 : 10; }
  function statusFromHp(hp) {
    if (hp >= 75) return { label: 'Healthy', cls: 'st-green' };
    if (hp >= 45) return { label: 'Injured', cls: 'st-red' };
    return { label: 'Resting', cls: 'st-cyan' };
  }
  function riskClass(r) { return r < 24 ? 'risk-low' : r < 44 ? 'risk-mod' : r < 66 ? 'risk-high' : 'risk-severe'; }
  function riskLabel(r) { return r < 24 ? 'LOW THREAT' : r < 44 ? 'MODERATE · MANAGEABLE' : r < 66 ? 'ELEVATED · EXPECT CONTACT' : 'SEVERE · HIGH LOSS RISK'; }

  function computePrep() {
    const P = state.prep, T = P.tactics;
    const ops = P.squad.map(id => state.operatives.find(o => o.id === id)).filter(Boolean);
    const weapon = byId(GEAR.weapons, P.weapon) ? effectiveItem(P.weapon) : null;
    const armor = byId(GEAR.armors, P.armor) ? effectiveItem(P.armor) : null;
    const utils = P.utilities.map(id => byId(GEAR.utilities, id) ? effectiveItem(id) : null).filter(Boolean);
    const route = routeById(T.route), posture = POSTURES[T.posture], contact = CONTACTS[T.contact];
    const priority = PRIORITIES[T.priority], wounded = WOUNDED[T.wounded];

    const weight = +((weapon ? weapon.weight : 0) + (armor ? armor.weight : 0) + utils.reduce((s, u) => s + u.weight, 0)).toFixed(1);
    const protection = armor ? armor.protection : 0;
    const stealth = Math.max(-5,
      (weapon ? weapon.stealth || 0 : 0) + (armor ? armor.stealth || 0 : 0) +
      utils.reduce((s, u) => s + (u.id === 'jammer' ? (u.jamStealth || 3) : 0), 0) +
      ops.reduce((s, o) => s + (o.stealth || 0), 0) +
      (posture.stealth || 0) + (route.stealth || 0));
    const firepower = (weapon ? weapon.power : 0) + ops.reduce((s, o) => s + (o.power || 0), 0);

    let risk = contractRisk(CONTRACT);
    risk -= 5 * (ops.length - 1);
    risk += ops.reduce((s, o) => s + hpPenalty(o.hp), 0);
    if (ops.some(o => o.id === 'latch')) risk -= 2;
    if (ops.some(o => o.id === 'min')) risk -= 2;
    if (ops.some(o => o.id === 'silen')) risk -= 2;
    risk -= Math.round(protection * 0.8);
    risk -= Math.round(stealth * 1.1);
    if (weight > 9) risk += Math.round((weight - 9) * 2);
    risk += route.riskMod + posture.riskMod + contact.riskMod + priority.riskMod + (wounded.riskMod || 0);
    if (utils.some(u => u.id === 'jammer')) risk -= 3;
    if (utils.some(u => u.id === 'drone')) risk -= 5;

    let synergy = 0; const perks = [];
    if (ops.length >= 3) { synergy += 5; perks.push(['3+ operative coverage', '+5']); }
    if (ops.length === 4) { synergy += 3; perks.push(['Full squad · overlapping fire', '+3']); }
    if (ops.some(o => o.id === 'latch') && ops.some(o => o.id === 'silen')) { synergy += 3; perks.push(['LATCH + SOLEN spotter pair', '+3']); }
    if (ops.some(o => o.id === 'latch') && ops.some(o => o.id === 'rami')) { synergy += 2; perks.push(['LATCH + RAMI breach team', '+2']); }
    if (ops.some(o => o.id === 'min') && ops.length >= 2) { synergy += 4; perks.push(['Field medic attached', '+4']); }
    if (ops.some(o => o.id === 'silen')) { synergy += 2; perks.push(['Recon overwatch', '+2']); }
    if (ops.length === 1) { synergy = 0; perks.push(['Lone operative · no covering fire', '−0']); }
    risk -= Math.round(synergy * 0.35);
    risk = clamp(Math.round(risk), 8, 92);

    const gearCost = (weapon ? weapon.cost : 0) + (armor ? armor.cost : 0) + utils.reduce((s, u) => s + u.cost, 0);
    const insuranceCost = P.insurance ? GEAR.insurance.cost : 0;
    const deployFee = CONTRACT.deployFee;
    const totalCost = deployFee + gearCost + insuranceCost;

    const lootMod = (posture.lootMod || 0) + (priority.lootMod || 0) + (wounded.lootMod || 0) + (route.lootBonus ? 0.15 : 0) + (utils.some(u => u.id === 'drone') ? 0.15 : 0);
    const estLoot = Math.round((CONTRACT.lootBase || 9200) * (1 + lootMod) / 100) * 100;
    const estPayout = CONTRACT.basePay + estLoot;
    const avgHp = ops.length ? Math.round(ops.reduce((s, o) => s + o.hp, 0) / ops.length) : 0;

    return { ops, weapon, armor, utils, route, posture, contact, priority, wounded, tactics: T, weight, protection, stealth, firepower, risk, synergy, perks, gearCost, insuranceCost, deployFee, totalCost, lootMod, estLoot, estPayout, avgHp };
  }

  /* ══════════════════════════════════════════════════════════
     PREP PAINTERS
     ══════════════════════════════════════════════════════════ */
  function paintPrepare() {
    const prep = computePrep();
    paintPrepHeader();
    paintTeam(prep);
    paintLoadout(prep);
    paintTactics(prep);
    paintReview(prep);
    if (state.screen === 'prepare') paintPrepDock(prep);
  }
  function paintPrepHeader() {
    const C = CONTRACT;
    const cr = $('#prepCrumb');
    if (cr) cr.innerHTML = C.opId + ' <i>/</i> ' + C.id + ' <i>/</i> ' + esc(C.title.toUpperCase());
    const rm = $('#revContractMeta');
    if (rm) rm.textContent = C.id;
  }

  function hiredOps() { return state.operatives.filter(o => o.hired !== false); }
  function recalcReadiness() {
    const h = hiredOps();
    state.readiness = h.length ? Math.round(h.reduce((s, o) => s + o.hp, 0) / h.length) : 0;
  }

  function paintTeam(prep) {
    const P = state.prep;
    const roster = hiredOps();
    $('#teamCount').textContent = P.squad.length + ' / 4 SELECTED';
    const rosterHost = $('#rosterList');
    rosterHost.classList.toggle('is-many', roster.length > 4);
    rosterHost.innerHTML = roster.map(o => {
      const sel = P.squad.includes(o.id);
      return '<li class="roster-row ' + (sel ? 'is-sel' : '') + '" data-op="' + o.id + '" role="button" tabindex="0" aria-pressed="' + sel + '">' +
        '<span class="roster-port"><img src="' + o.img + '" alt="' + o.name + '"></span>' +
        '<div class="roster-main">' +
          '<div class="roster-top"><b>' + o.name + '</b><span class="roster-st ' + o.stCls + '">' + o.status + '</span></div>' +
          '<div class="roster-role">' + o.role + '</div>' +
          '<div class="roster-bars">' +
            '<div class="rb"><span>HP</span><div class="rmeter"><i style="width:' + o.hp + '%' + '"' + (o.hp < 45 ? ' class="red"' : '') + '></i></div><em class="mono">' + o.hp + '</em></div>' +
            '<div class="rb"><span>FATIGUE</span><div class="rmeter fatigue"><i style="width:' + o.fatigue + '%"></i></div><em class="mono">' + o.fatigue + '</em></div>' +
            '<div class="rb"><span>MORALE</span><div class="rmeter"><i style="width:' + o.morale + '%"></i></div><em class="mono">' + o.morale + '</em></div>' +
          '</div>' +
          '<div class="roster-trait">' + o.trait + '</div>' +
        '</div>' +
        '<div class="roster-pick"><span class="pick-box"><svg class="ic"><use href="#i-check"/></svg></span><small>' + (sel ? 'DEPLOYING' : 'SELECT') + '</small></div>' +
      '</li>';
    }).join('');

    // synergy
    $('#synergyScore').textContent = '+' + prep.synergy;
    const perksHtml = prep.perks.length
      ? prep.perks.map(p => '<li class="syn-perk' + (p[1].charAt(0) === '−' ? ' is-neg' : '') + '"><span>' + p[0] + '</span><b>' + p[1] + '</b></li>').join('')
      : '<li class="syn-empty">No squad pairings — add operatives to build synergy.</li>';
    $('#synergyBody').innerHTML =
      '<div class="syn-top">' +
        '<div class="syn-score"><b>+' + prep.synergy + '</b><span>SQUAD SYNERGY</span></div>' +
        '<div class="syn-ops">' + prep.ops.map(o => '<span class="syn-chip"><img src="' + o.img + '" alt=""><b>' + o.name + '</b></span>').join('') + '</div>' +
      '</div>' +
      '<ul class="syn-perks">' + perksHtml + '</ul>' +
      '<div class="syn-note">Synergy lowers operation risk by ' + Math.round(prep.synergy * 0.35) + '%. Injured or resting operatives add risk (' + (prep.ops.reduce((s, o) => s + hpPenalty(o.hp), 0)) + '%).</div>';

    // preview
    const rc = riskClass(prep.risk);
    $('#previewBody').innerHTML =
      '<div class="pv-risk ' + rc + '">' +
        '<div class="pv-risk-top"><span>ESTIMATED RISK</span><b>' + prep.risk + '%</b></div>' +
        '<div class="risk-bar"><i style="width:' + prep.risk + '%"></i></div>' +
        '<div class="pv-risk-lbl">' + riskLabel(prep.risk) + '</div>' +
      '</div>' +
      '<dl class="pv-rows">' +
        '<div><dt>OPERATIVES</dt><dd>' + prep.ops.length + ' / 4</dd></div>' +
        '<div><dt>AVG CONDITION</dt><dd>' + prep.avgHp + '%</dd></div>' +
        '<div><dt>SYNERGY</dt><dd>+' + prep.synergy + '</dd></div>' +
        '<div><dt>KIT FIELD FEES</dt><dd class="mono">' + fmtM(prep.gearCost) + '</dd></div>' +
        '<div><dt>INSURANCE</dt><dd class="mono">' + (prep.insuranceCost ? fmtM(prep.insuranceCost) : '—') + '</dd></div>' +
        '<div class="pv-total"><dt>DUE AT DEPLOY</dt><dd class="mono">' + fmtM(prep.totalCost) + '</dd></div>' +
        '<div><dt>EST. PAYOUT</dt><dd class="mono v-amber">' + fmtM(prep.estPayout) + '</dd></div>' +
      '</dl>';
  }

  function paintLoadout(prep) {
    const P = state.prep;
    $('#utilCount').textContent = P.utilities.length + ' / 2 UTILITY';
    const leadOp = state.operatives.find(o => o.id === P.squad[0]);
    const wm = $('#weaponHeadMeta');
    if (wm) wm.textContent = 'LEAD · ' + (leadOp ? leadOp.name : '—');

    $('#weaponList').innerHTML = GEAR.weapons.map(raw => {
      const w = effectiveItem(raw.id);
      const sel = P.weapon === w.id;
      return '<button class="gear-card w-card' + (sel ? ' is-sel' : '') + '" data-gear="weapon:' + w.id + '" aria-pressed="' + sel + '">' +
        '<span class="gc-art"><img src="' + w.img + '" alt="' + w.name + '"></span>' +
        '<span class="gc-body">' +
          '<span class="gc-cls">' + w.cls + '</span>' +
          '<span class="gc-name">' + w.name + '</span>' +
          '<span class="gc-chips"><i>PWR +' + w.power + '</i>' + (w.stealth ? '<i>STL ' + (w.stealth > 0 ? '+' : '') + w.stealth + '</i>' : '') + '<i>' + w.weight.toFixed(1) + ' KG</i>' + (w.lv ? '<i class="gc-mk">MK ' + invRoman(w.lv) + '</i>' : '') + '</span>' +
          '<span class="gc-desc">' + w.desc + '</span>' +
          '<span class="gc-foot"><span class="gc-cost">' + (w.cost ? 'FIELD FEE ' + fmtM(w.cost) : 'ISSUED · NO FEE') + '</span><span class="gc-sel"><svg class="ic"><use href="#i-check"/></svg></span></span>' +
        '</span>' +
      '</button>';
    }).join('');

    $('#armorList').innerHTML = GEAR.armors.map(raw => {
      const a = effectiveItem(raw.id);
      const sel = P.armor === a.id;
      return '<button class="gear-card a-card' + (sel ? ' is-sel' : '') + '" data-gear="armor:' + a.id + '" aria-pressed="' + sel + '">' +
        '<span class="gc-art"><img src="' + a.img + '" alt="' + a.name + '"></span>' +
        '<span class="gc-body">' +
          '<span class="gc-cls">' + a.cls + '</span>' +
          '<span class="gc-name">' + a.name + '</span>' +
          '<span class="gc-chips"><i>PROT ' + a.protection + '</i>' + (a.stealth ? '<i>STL ' + (a.stealth > 0 ? '+' : '') + a.stealth + '</i>' : '') + '<i>' + a.weight.toFixed(1) + ' KG</i>' + (a.lv ? '<i class="gc-mk">MK ' + invRoman(a.lv) + '</i>' : '') + '</span>' +
          '<span class="gc-desc">' + a.desc + '</span>' +
          '<span class="gc-foot"><span class="gc-cost">' + (a.cost ? 'FIELD FEE ' + fmtM(a.cost) : 'ISSUED · NO FEE') + '</span><span class="gc-sel"><svg class="ic"><use href="#i-check"/></svg></span></span>' +
        '</span>' +
      '</button>';
    }).join('');

    const utilHtml = GEAR.utilities.map(raw => {
      const u = effectiveItem(raw.id);
      const sel = P.utilities.includes(u.id);
      return '<button class="gear-card u-card' + (sel ? ' is-sel' : '') + '" data-gear="util:' + u.id + '" aria-pressed="' + sel + '">' +
        '<span class="u-fee-tag" title="Field fee — per-deployment use &amp; maintenance; 07 stock is not consumed">FIELD FEE</span>' +
        '<span class="gc-art"><img src="' + u.img + '" alt="' + u.name + '"></span>' +
        '<span class="gc-body">' +
          '<span class="gc-cls">' + u.cls + '</span>' +
          '<span class="gc-name">' + u.name + '</span>' +
          '<span class="gc-desc">' + u.desc + '</span>' +
          '<span class="gc-foot"><span class="gc-cost">' + fmtM(u.cost) + '</span><span class="gc-chips">' + (u.lv ? '<i class="gc-mk">MK ' + invRoman(u.lv) + '</i>' : '') + '<i>' + u.weight.toFixed(1) + ' KG</i></span><span class="gc-sel"><svg class="ic"><use href="#i-check"/></svg></span></span>' +
        '</span>' +
      '</button>';
    }).join('');
    const ins = GEAR.insurance, insSel = P.insurance;
    const insHtml = '<button class="gear-card u-card ins-card' + (insSel ? ' is-sel' : '') + '" data-gear="ins:insurance" aria-pressed="' + insSel + '">' +
      '<span class="gc-art"><img src="' + ins.img + '" alt="' + ins.name + '"></span>' +
      '<span class="gc-body">' +
        '<span class="gc-cls">' + ins.cls + '</span>' +
        '<span class="gc-name">' + ins.name + '</span>' +
        '<span class="gc-desc">' + ins.desc + '</span>' +
        '<span class="gc-foot"><span class="gc-cost">' + fmtM(ins.cost) + '</span><span class="gc-sel"><svg class="ic"><use href="#i-check"/></svg></span></span>' +
      '</span>' +
    '</button>';
    $('#utilityList').innerHTML = utilHtml + insHtml;

    const rc = riskClass(prep.risk);
    $('#loadoutSummary').innerHTML =
      '<div class="ps-item"><span>SQUAD</span><b>' + prep.ops.length + ' / 4</b></div>' +
      '<div class="ps-item"><span>TOTAL WEIGHT</span><b>' + prep.weight.toFixed(1) + '<small>KG</small></b></div>' +
      '<div class="ps-item"><span>PROTECTION</span><b>' + prep.protection + '</b></div>' +
      '<div class="ps-item"><span>STEALTH</span><b>' + (prep.stealth > 0 ? '+' : '') + prep.stealth + '</b></div>' +
      '<div class="ps-item"><span>FIREPOWER</span><b>' + prep.firepower + '</b></div>' +
      '<div class="ps-item"><span>FIELD FEES</span><b class="mono v-amber">' + fmtM(prep.totalCost) + '</b></div>' +
      '<div class="ps-item is-risk"><span>EST. RISK</span><b class="' + rc + '">' + prep.risk + '%</b></div>';
  }

  function paintTactics(prep) {
    const T = state.prep.tactics;
    $('#postureTag').textContent = prep.posture.name;
    $('#postureList').innerHTML = Object.values(POSTURES).map(p =>
      '<button class="opt-card' + (T.posture === p.id ? ' is-sel' : '') + '" data-posture="' + p.id + '" aria-pressed="' + (T.posture === p.id) + '">' +
        '<span class="oc-ico"><svg class="ic"><use href="#' + (p.id === 'stealth' ? 'i-intel' : p.id === 'aggressive' ? 'i-bolt' : 'i-shield') + '"/></svg></span>' +
        '<span class="oc-txt"><b>' + p.name + '</b><small>' + p.tag + ' · ' + p.desc + '</small></span>' +
        '<span class="oc-radio"></span>' +
      '</button>').join('');

    const seg = (list, cur, attr) => list.map(o =>
      '<button class="seg-btn' + (cur === o.id ? ' is-sel' : '') + '" ' + attr + '="' + o.id + '" title="' + o.desc + '">' + o.name + '<i>' + o.hint + '</i></button>').join('');
    $('#contactList').innerHTML = seg(Object.values(CONTACTS), T.contact, 'data-contact');
    $('#contactDesc').textContent = CONTACTS[T.contact].desc;
    $('#priorityList').innerHTML = seg(Object.values(PRIORITIES), T.priority, 'data-priority');
    $('#priorityDesc').textContent = PRIORITIES[T.priority].desc;
    $('#woundedList').innerHTML = seg(Object.values(WOUNDED), T.wounded, 'data-wounded');
    $('#woundedDesc').textContent = WOUNDED[T.wounded].desc;

    $('#threshVal').textContent = T.threshold + '%';
    $('#thresholdList').innerHTML = [30, 50, 70].map(v =>
      '<button class="seg-btn' + (T.threshold === v ? ' is-sel' : '') + '" data-threshold="' + v + '">' + v + '%</button>').join('');
    $('#thresholdDesc').textContent = 'If average squad HP drops below ' + T.threshold + '%, command auto-extracts the squad.';

    $('#routeList').innerHTML = routeDefs().map(r =>
      '<button class="route-card' + (T.route === r.id ? ' is-sel' : '') + '" data-route="' + r.id + '" aria-pressed="' + (T.route === r.id) + '" title="' + r.desc + '">' +
        '<span class="rc-dot"></span>' +
        '<span class="rc-txt"><b>' + r.name + '</b><small>' + r.tag + '</small></span>' +
        '<span class="rc-mod ' + (r.riskMod < 0 ? 'good' : r.riskMod > 0 ? 'bad' : '') + '">' + (r.riskMod === 0 ? '±0 RISK' : (r.riskMod > 0 ? '+' : '') + r.riskMod + ' RISK') + '</span>' +
      '</button>').join('');

    $('#stagePlan').innerHTML = CONTRACT.stages.map((st, i) =>
      '<div class="sp-row"><span class="sp-n">0' + (i + 1) + '</span><div><b>' + st.name + '</b><small>' + st.short + '</small></div><span class="sp-mod">' + (st.riskMod === 0 ? '±0' : '+' + st.riskMod) + '</span></div>').join('');

    const rc = riskClass(prep.risk);
    $('#tacticsSummary').innerHTML =
      '<div class="ps-item is-risk"><span>EST. RISK</span><b class="' + rc + '">' + prep.risk + '%</b></div>' +
      '<div class="ps-item"><span>STEALTH</span><b>' + (prep.stealth > 0 ? '+' : '') + prep.stealth + '</b></div>' +
      '<div class="ps-item"><span>POSTURE</span><b>' + prep.posture.name + '</b></div>' +
      '<div class="ps-item"><span>LOOT MOD</span><b>' + (prep.lootMod >= 0 ? '+' : '') + Math.round(prep.lootMod * 100) + '%</b></div>' +
      '<div class="ps-item"><span>AUTO-EXTRACT</span><b>&lt; ' + T.threshold + '%<small>HP</small></b></div>' +
      '<div class="ps-item"><span>ROUTE</span><b>' + prep.route.name.split(' ')[0] + '</b></div>';
  }

  function paintReview(prep) {
    const T = state.prep.tactics;
    const row = (k, v, cls) => '<div class="rv-row"><span>' + k + '</span><span class="' + (cls || '') + '">' + v + '</span></div>';
    $('#revContract').innerHTML =
      row('OPERATION', CONTRACT.opId) + row('CONTRACT', CONTRACT.id) +
      row('TARGET', CONTRACT.title + ' · ' + CONTRACT.type) + row('REGION', CONTRACT.region) +
      row('BASE PAY', fmtM(CONTRACT.basePay), 'mono v-amber') + row('THREAT INDEX', contractRisk(CONTRACT) + ' / 100') +
      '<div class="rv-objs-head">OBJECTIVES</div>' +
      CONTRACT.objectives.map((o, i) => '<div class="rv-obj"><span>0' + (i + 1) + '</span><span>' + esc(o) + '</span></div>').join('');

    $('#revNodes').innerHTML = CONTRACT.stages.map((st, i) =>
      '<li class="rev-node rn-' + i + '"><span class="rn-n">0' + (i + 1) + '</span>' +
        '<div class="rn-txt"><b>' + st.name + '</b><small>' + st.short + '</small></div>' +
        '<span class="rn-mod">' + (st.riskMod === 0 ? '±0' : '+' + st.riskMod) + '</span></li>').join('');

    $('#revSquadCount').textContent = prep.ops.length + (prep.ops.length === 1 ? ' OPERATIVE' : ' OPERATIVES');
    $('#revSquad').innerHTML = prep.ops.map(o =>
      '<div class="rev-op"><span class="rev-op-port"><img src="' + o.img + '" alt=""></span>' +
        '<div class="rev-op-info"><b>' + o.name + '</b><small>' + o.role + '</small></div>' +
        '<span class="rev-op-hp' + (o.hp < 45 ? ' low' : '') + '">HP ' + o.hp + '</span></div>').join('');
    $('#revLoadout').innerHTML =
      row('PRIMARY', prep.weapon ? prep.weapon.name + ' · PWR +' + prep.weapon.power : 'UNASSIGNED') +
      row('ARMOR', prep.armor ? prep.armor.name + ' · PROT ' + prep.armor.protection : 'UNASSIGNED') +
      row('UTILITY', prep.utils.length ? prep.utils.map(u => u.name).join(' + ') : '—') +
      row('INSURANCE', state.prep.insurance ? 'ACTIVE · 65% COVER' : 'NONE', state.prep.insurance ? '' : 'mono') +
      row('TOTAL WEIGHT', prep.weight.toFixed(1) + ' KG', 'mono');
    $('#revTactics').innerHTML =
      row('POSTURE', prep.posture.name) + row('CONTACT RULES', prep.contact.name) +
      row('PRIORITY', prep.priority.name) + row('WOUNDED', prep.wounded.name) +
      row('EXTRACT AT', '&lt; ' + T.threshold + '% HP') + row('ROUTE', prep.route.name);

    const rc = riskClass(prep.risk);
    $('#revDeploy').innerHTML =
      '<div class="rd-risk ' + rc + '">' +
        '<div class="rd-risk-num"><b>' + prep.risk + '<small>%</small></b><span>ESTIMATED RISK</span></div>' +
        '<div class="risk-bar"><i style="width:' + prep.risk + '%"></i></div>' +
        '<div class="rd-risk-lbl">' + riskLabel(prep.risk) + ' · base ' + contractRisk(CONTRACT) + ' adjusted for squad, gear &amp; orders</div>' +
      '</div>' +
      '<dl class="rd-rows">' +
        '<div><dt>CONTRACT BASE</dt><dd class="mono">' + fmtM(CONTRACT.basePay) + '</dd></div>' +
        '<div><dt>EST. STAGE LOOT</dt><dd class="mono">' + fmtM(prep.estLoot) + '</dd></div>' +
        '<div><dt>EXPECTED PAYOUT</dt><dd class="mono v-amber">' + fmtM(prep.estPayout) + '</dd></div>' +
      '</dl>' +
      '<div class="rd-rule"></div>' +
      '<dl class="rd-rows">' +
        '<div><dt>DEPLOY FEE</dt><dd class="mono">' + fmtM(prep.deployFee) + '</dd></div>' +
        '<div><dt>FIELD FEES</dt><dd class="mono">' + fmtM(prep.gearCost) + '</dd></div>' +
        '<div><dt>INSURANCE</dt><dd class="mono">' + (prep.insuranceCost ? fmtM(prep.insuranceCost) : '—') + '</dd></div>' +
        '<div class="rd-total"><dt>DUE NOW</dt><dd class="mono">' + fmtM(prep.totalCost) + '</dd></div>' +
      '</dl>' +
      '<button class="deploy-big" id="btnDeployReview"><span>DEPLOY OPERATION</span></button>' +
      '<p class="rd-note">Fees are charged on deployment. Field fees are per-sortie kit use — stock is not consumed. Abort any time from the monitor.</p>';
  }

  function setPrepTab(name) {
    prepTab = name;
    $$('.prep-tab').forEach(b => b.classList.toggle('is-active', b.dataset.ptab === name));
    $$('.prep-pane').forEach(p => p.classList.toggle('is-active', p.dataset.ppane === name));
  }

  function toggleOperative(id) {
    const sq = state.prep.squad;
    const op = state.operatives.find(o => o.id === id);
    if (op && op.hired === false) { toast('HIRE OPERATIVE FIRST'); return; }
    const i = sq.indexOf(id);
    if (i >= 0) {
      if (sq.length === 1) { toast('AT LEAST ONE OPERATIVE REQUIRED'); return; }
      sq.splice(i, 1);
    } else {
      if (sq.length >= 4) { toast('MAX 4 OPERATIVES PER SQUAD'); return; }
      sq.push(id);
    }
    paintPrepare();
  }

  function onGearClick(key) {
    const parts = key.split(':');
    const kind = parts[0], id = parts[1];
    const P = state.prep;
    if (kind === 'weapon') P.weapon = id;
    else if (kind === 'armor') P.armor = id;
    else if (kind === 'util') {
      const idx = P.utilities.indexOf(id);
      if (idx >= 0) P.utilities.splice(idx, 1);
      else {
        if (P.utilities.length >= 2) { toast('MAX 2 UTILITY ITEMS — REMOVE ONE FIRST'); return; }
        P.utilities.push(id);
      }
    } else if (kind === 'ins') P.insurance = !P.insurance;
    syncPrepToLeadGear();
    paintPrepare();
  }

  function syncPrepToLeadGear() {
    const lead = state.operatives.find(o => o.id === state.prep.squad[0]);
    if (!lead || !lead.gear) return;
    lead.gear.primary = state.prep.weapon || null;
    lead.gear.armor = state.prep.armor || null;
    lead.gear.utility = state.prep.utilities[0] || null;
  }

  function applyPreset(name) {
    const p = PRESETS[name];
    if (!p) return;
    Object.assign(state.prep.tactics, p);
    paintPrepare();
    toast(name.toUpperCase() + ' TACTIC PRESET APPLIED');
  }

  function resetPrep() {
    state.prep = {
      squad: ['latch', 'min'], weapon: 'carbine', armor: 'plate', utilities: ['medkit'], insurance: true,
      tactics: { posture: 'balanced', contact: 'suppress', priority: 'objective', wounded: 'evacuate', threshold: 50, route: 'water' }
    };
    syncPrepToLeadGear();
    paintPrepare();
  }

  /* ══════════════════════════════════════════════════════════
     SCREEN / DOCK ROUTING
     ══════════════════════════════════════════════════════════ */
  function resetHQHead() {
    const t = $('#pageTitle'); if (t) t.textContent = 'HQ DASHBOARD';
    const c = $('#pageCrumb'); if (c) c.innerHTML = 'HUB <i>/</i> OVERVIEW';
  }
  /* L6 — per-screen document title (the tab reflects the current section) */
  const SCREEN_TITLES = {
    hq: 'HQ DASHBOARD', contracts: 'CONTRACT BOARD', prepare: 'PREPARE OPERATION', monitor: 'OPERATION MONITOR',
    debrief: 'DEBRIEF', personnel: 'PERSONNEL', inventory: 'INVENTORY & WORKSHOP', market: 'MARKET & PROCUREMENT',
    intel: 'INTEL / REGIONS', company: 'COMPANY', archive: 'ARCHIVE', multiplayer: 'MULTIPLAYER SYSTEMS · SIMULATED'
  };
  function showScreen(name) {
    state.screen = name;
    closeNav();
    if (window.matchMedia('(max-width: 1023.98px)').matches) { try { window.scrollTo(0, 0); } catch (_) {} }
    if (name === 'hq') resetHQHead();
    document.title = 'BLACKLINE // ' + (SCREEN_TITLES[name] || String(name).toUpperCase());
    $$('.screen').forEach(s => s.classList.toggle('is-active', s.dataset.screen === name));
    const ctxName = ({ monitor: 'monitor', debrief: 'debrief', personnel: 'personnel', contracts: 'contracts', inventory: 'inventory', market: 'market', intel: 'intel', company: 'company', archive: 'archive', multiplayer: 'multiplayer' })[name] || 'hq';
    $$('.ctx-set').forEach(s => s.classList.toggle('is-active', s.classList.contains('ctx-set-' + ctxName)));
    const railName = ({ hq: 'HQ', personnel: 'PERSONNEL', contracts: 'CONTRACTS', inventory: 'INVENTORY', market: 'MARKET', intel: 'INTEL', company: 'COMPANY', archive: 'ARCHIVE', multiplayer: 'MULTIPLAYER' })[name] || 'OPERATIONS';
    setRail(railName);
    updateDock();
  }

  function updateDock() {
    let key = 'hq';
    if (state.screen === 'prepare') key = 'prepare';
    else if (state.screen === 'monitor') key = (mission && mission.phase === 'checkpoint') ? 'mon-cp' : 'mon-transit';
    else if (state.screen === 'debrief') key = 'debrief';
    else if (state.screen === 'personnel') key = 'personnel';
    else if (state.screen === 'contracts') key = 'contracts';
    else if (state.screen === 'inventory') key = 'inventory';
    else if (state.screen === 'market') key = 'market';
    else if (state.screen === 'intel') key = 'intel';
    else if (state.screen === 'company') key = 'company';
    else if (state.screen === 'archive') key = 'archive';
    else if (state.screen === 'multiplayer') key = 'multiplayer';
    $$('.dock-set').forEach(s => s.classList.toggle('is-active', s.dataset.dockset === key));
    $('#dockSub').textContent = ({ hq: 'Contextual actions', prepare: 'Prepare operation', 'mon-transit': 'Mission control', 'mon-cp': 'Decision point', debrief: 'Post-operation', personnel: 'Operative management', contracts: 'Contract board', inventory: 'Inventory & workshop', market: 'Market & procurement', intel: 'Intel & regions', company: 'Company & facilities', archive: 'History & records', multiplayer: 'Shared world · simulated' })[key] || 'Contextual actions';
    if (key === 'prepare') paintPrepDock();
    if (key === 'mon-cp') paintCheckpointDock();
    if (key === 'debrief') paintDebriefDock();
    if (key === 'personnel') paintPersonnelDock();
    if (key === 'contracts') paintContractDock();
    if (key === 'inventory') paintInventoryDock();
    if (key === 'market') paintMarketDock();
    if (key === 'intel') paintIntelDock();
    if (key === 'company') paintCompanyDock();
    if (key === 'archive') paintArchiveDock();
    if (key === 'multiplayer') paintMpDock();
  }

  function paintPrepDock(prep) {
    prep = prep || computePrep();
    $('#prepDockInfo').textContent = prep.ops.length + ' OP · ' + fmtM(prep.totalCost) + ' · RISK ' + prep.risk + '%';
  }
  function paintDebriefDock() {
    const res = state.lastMission;
    if (!res) return;
    $('#debriefDockInfo').textContent = res.outcome + ' · NET ' + fmtDelta(res.netProfit);
  }
  function paintCheckpointDock() {
    if (!mission) return;
    const m = mission, si = m.stageIndex;
    const btnHold = $('#btnHold'), btnMed = $('#btnMedkit'), btnExt = $('#btnExtract'), btnGD = $('#btnGoDeeper');
    btnHold.classList.toggle('is-done', !!m.holds[si]);
    btnHold.textContent = m.holds[si] ? 'REGROUPED' : 'HOLD / REGROUP';
    const canMed = m.medkitCharges > 0 && m.roster.some(o => o.hp < o.maxHp);
    btnMed.classList.toggle('is-hidden', !canMed);
    btnMed.textContent = 'USE MEDKIT (' + m.medkitCharges + ')';
    btnExt.classList.remove('is-done');
    if (si === 2) {
      btnGD.classList.add('is-hidden');
      btnExt.classList.add('deploy');
      $('#btnExtractLbl').textContent = 'EXTRACT — CLOSE MISSION';
      btnExt.querySelector('span').textContent = 'EXTRACT — CLOSE MISSION';
    } else {
      btnGD.classList.remove('is-hidden');
      btnExt.classList.remove('deploy');
      btnExt.querySelector('span').textContent = 'EXTRACT NOW';
      $('#btnGoDeeperLbl').textContent = si === 1 ? 'GO DEEPER · EXFIL' : 'GO DEEPER';
    }
    btnExt.style.order = si === 2 ? '9' : '';
    btnGD.style.order = si === 2 ? '' : '9';
  }

  function openPrepare(tab) {
    showScreen('prepare');
    setPrepTab(tab || 'team');
    paintPrepare();
  }

  /* ══════════════════════════════════════════════════════════
     MISSION SIMULATION
     ══════════════════════════════════════════════════════════ */
  function getSeed() {
    try {
      const p = new URLSearchParams(location.search).get('seed');
      if (p !== null && p !== '' && !isNaN(+p)) return (+p) >>> 0;
    } catch (e) {}
    return ((Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0);
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function stageIntroLine(si) {
    const m = mission, C = m.contract || CONTRACT, st = C.stages[si];
    if (si === 0) return 'STAGE 01 — ' + st.name + ' · ' + m.prep.route.intro;
    return 'STAGE 0' + (si + 1) + ' — ' + st.name + ' · ' + st.intro;
  }
  function stageStartHandlerLine(si) {
    const C = mission.contract || CONTRACT;
    if (si === 0) return C.opId + ' is live. ' + mission.prep.route.desc + ' Next checkpoint in ' + mission.stageDuration + ' seconds.';
    if (si === 1) return 'You are clear to push. ' + C.objectiveShort + ' is in ' + C.siteShort + ' — the window is three minutes.';
    return 'Get to ' + C.exfilName + '. Rotors are inbound — do not miss the window.';
  }
  function checkpointHandlerLine(si) {
    if (si === 0) return 'Checkpoint 1. Squad callsigns are clear. Push to the objective or pull out now — your call.';
    if (si === 1) return 'Checkpoint 2. That was the hard part. Exfil is still a live leg — decide.';
    return 'Checkpoint 3. Squad is at the LZ. Confirm extraction and close the operation.';
  }
  function contactLine(contactId, base) {
    if (contactId === 'evade') return base + ' Squad breaks contact and slips into cover.';
    if (contactId === 'eliminate') return base + ' Squad returns disciplined fire and suppresses the threat.';
    return base + ' Squad returns suppressive fire and holds ground.';
  }
  function stageFlashText(si, idx) {
    const m = mission, prep = m.prep, T = prep.tactics, C = m.contract || CONTRACT;
    const hasDrone = prep.utils.some(u => u.id === 'drone');
    const hasJammer = prep.utils.some(u => u.id === 'jammer');
    const objCap = C.objectiveItem.charAt(0).toUpperCase() + C.objectiveItem.slice(1);
    if (si === 0) {
      if (idx === 0) return hasDrone ? 'Recon drone sweeps ahead — guard patrol pattern mapped.' : 'Radio chatter on ' + C.region + ' net — patrol cycle nominal.';
      if (idx === 1) return hasJammer ? 'Signal jammer masks squad tags on CCTV net — cameras looping.' : 'CCTV blind spot at ' + C.siteShort + ' confirmed — 3 minute window.';
      return T.priority === 'loot' ? 'Squad pings a secondary cache near the perimeter.' : T.priority === 'speed' ? 'Route is clear — squad double-times to the objective.' : objCap + ' beacon confirmed at ' + C.siteShort + '.';
    }
    if (si === 1) {
      if (idx === 0) return 'Guard patrol passes the perimeter — squad holds in the blind spot.';
      if (idx === 1) return C.objectiveShort + ' located — seal mechanism exposed.';
      return T.priority === 'objective' ? 'Squad stacks on ' + C.siteShort + ' entry — ready to breach.' : 'Squad sweeps the perimeter for secondary caches.';
    }
    if (idx === 0) return 'Squad crosses the perimeter under the floodlights.';
    if (idx === 1) return C.exfilName + ' beacon acquired — rotors inbound.';
    return 'Squad reaches the LZ — awaiting pickup.';
  }
  const FLASH_THRESH = [0.30, 0.60, 0.86];
  const FLASH_KIND = ['SIGINT', 'SIGINT', 'INFO'];

  function stageRiskNow() {
    return clamp(mission.stageRisks[mission.stageIndex] + mission.qrfAlert, 5, 95);
  }
  function avgHpNow() {
    const r = mission.roster;
    return Math.round(r.reduce((s, o) => s + o.hp, 0) / r.length);
  }

  function addEvent(kind, text) {
    if (!mission) return;
    const t = nowStamp();
    mission.events.push({ t, kind, text });
    const list = $('#feedList');
    if (list) {
      const li = document.createElement('li');
      li.className = 'feed-item k-' + kind + ' is-new';
      li.innerHTML = '<span class="fi-t">' + t + '</span><span class="fi-k">' + kind + '</span><span class="fi-x">' + esc(text) + '</span>';
      list.appendChild(li);
      while (list.children.length > 80) list.removeChild(list.firstChild);
      list.scrollTop = list.scrollHeight;
      $('#feedCount').textContent = mission.events.length + (mission.events.length === 1 ? ' ENTRY' : ' ENTRIES');
    }
  }
  function addComms(who, text) {
    if (!mission) return;
    mission.comms.push({ t: nowStamp(), who, text });
    paintComms();
  }
  function paintComms() {
    const host = $('#monComms');
    if (!host || !mission) return;
    host.innerHTML = mission.comms.map(c =>
      '<li class="comms-row"><b>' + esc(c.who) + '<i>' + c.t + '</i></b><span>' + esc(c.text) + '</span></li>').join('');
    host.scrollTop = host.scrollHeight;
  }

  function addLoot(item) {
    mission.loot.push(item);
    mission.lootTotal += item.value || 0;
    addEvent('LOOT', 'Recovered ' + item.name + (item.value ? ' (' + fmtM(item.value) + ')' : ' — objective item') + '.');
  }

  function rollLoot(kind, prep) {
    const table = LOOT_TABLE[kind].slice();
    const rng = mission.rng;
    let n = 1 + (rng() < 0.55 ? 1 : 0);
    if (kind === 'infil' && prep.utils.some(u => u.id === 'drone')) n += 1;
    const scale = 1 + prep.lootMod;
    const out = [];
    for (let i = 0; i < n && table.length; i++) {
      const idx = Math.floor(rng() * table.length) % table.length;
      const it = table.splice(idx, 1)[0];
      out.push({ key: kind + '_' + it.name.toLowerCase().replace(/[^a-z0-9]+/g, ''), name: it.name, value: Math.round(it.value * scale / 10) * 10, tag: 'LOOT' });
    }
    return out;
  }

  function injureRandom(reason, dmin, dmax) {
    const m = mission, prep = m.prep;
    const alive = m.roster.filter(o => o.hp > 0);
    if (!alive.length) return;
    const target = alive[Math.floor(m.rng() * alive.length) % alive.length];
    let dmg = dmin + m.rng() * (dmax - dmin);
    dmg -= (prep.armor ? prep.armor.protection : 0) * 1.3;
    dmg *= (1 + (prep.posture.injuryMod || 0));
    if (prep.wounded.injuryMod) dmg *= (1 + prep.wounded.injuryMod);
    if (prep.ops.some(o => o.id === 'min')) dmg *= 0.8;
    dmg = Math.max(4, Math.round(dmg));
    target.hp = Math.max(0, target.hp - dmg);
    target.hurt = true;
    if (target.hp <= 0) target.critical = true;
    addEvent('INJURY', target.name + ' hit during ' + reason + ' — −' + dmg + ' HP (' + target.hp + '/' + target.maxHp + (target.hp <= 0 ? ' · CRITICAL' : '') + ').');
  }

  function deployOperation() {
    if (mission && mission.phase !== 'resolved') return;
    const prep = computePrep();
    if (prep.ops.length < 1) { toast('AT LEAST ONE OPERATIVE REQUIRED'); return; }
    if (state.funds < prep.totalCost) { toast('INSUFFICIENT FUNDS FOR DEPLOYMENT'); return; }

    const seed = getSeed();
    const rng = mulberry32(seed);
    const fundsBefore = state.funds;
    state.funds -= prep.totalCost;
    finLog('EXPENSE', 'DEPLOY', 'DEPLOY · ' + CONTRACT.opId + ' · ' + CONTRACT.id, prep.totalCost);
    paintTopbar();

    const stageDuration = prep.tactics.priority === 'speed' ? 9 : 12;
    const roster = prep.ops.map(o => ({
      id: o.id, name: o.name, role: o.role, img: o.img,
      hp: o.hp, maxHp: o.maxHp || 100, startHp: o.hp, hurt: false, critical: false
    }));

    const C = CONTRACT;
    mission = {
      seed, rng, prep, stageDuration, speed: 1,
      contract: C,
      stageIndex: 0, progress: 0, phase: 'transit',
      risk: prep.risk,
      stageRisks: C.stages.map(st => clamp(prep.risk + st.riskMod, 5, 95)),
      roster,
      retrieved: false, objectiveFailed: false, extractionClean: false, aborted: false, thresholdTriggered: false,
      loot: [], lootTotal: 0,
      events: [], comms: [],
      fired: {}, holds: {}, checkpoints: 0, medkitCharges: prep.utils.some(u => u.id === 'medkit') ? 1 : 0,
      qrfAlert: 0,
      fundsBefore,
      deployCost: prep.totalCost, gearCost: prep.gearCost, insuranceCost: prep.insuranceCost, deployFee: prep.deployFee,
      startedAt: Date.now(), lastTs: 0, resolved: null
    };
    /* H3 — remember the in-flight sortie so an accidental reload can be refunded */
    setMonitorFlag(mission);

    /* reset monitor DOM */
    $('#feedList').innerHTML = '';
    $('#feedCount').textContent = '0 ENTRIES';
    $('#monComms').innerHTML = '';
    const svg = $('#monSvg');
    svg.classList.remove('hide-route', 'hide-threat', 'hide-nodes');
    $$('.mt-btn').forEach(b => b.classList.toggle('is-on', b.dataset.tool === 'markers' || b.dataset.tool === 'route' || b.dataset.tool === 'threat'));
    $$('#speedSeg button').forEach(b => b.classList.toggle('is-active', b.dataset.speed === '1'));
    setMonTab('objectives');

    applyMonitorContract(C);

    addEvent('INFO', stageIntroLine(0));
    addComms('HANDLER', stageStartHandlerLine(0));

    showScreen('monitor');
    paintMonitorAll();
  }

  /* bind 04 OPERATION MONITOR chrome, map routes and nodes to a contract */
  function applyMonitorContract(C) {
    const g = C.geo;
    const cr = $('#monCrumb');
    if (cr) cr.innerHTML = C.opId + ' <i>/</i> ' + C.id + ' <i>/</i> ' + esc(C.title.toUpperCase());
    const oid = $('#monOpId'); if (oid) oid.textContent = C.opId + ' LIVE';
    const otg = $('#monOpTgt'); if (otg) otg.textContent = (C.title + ' · ' + C.siteShort).toUpperCase();
    const cam = $('#monCamCode'); if (cam) cam.textContent = C.opId + ' / CAM 04';
    /* M3 — monitor map art + coordinates follow the contract's region */
    const mart = contractMapArt(C);
    const mimg = document.querySelector('.mon-map .map-img');
    if (mimg) { if (mimg.getAttribute('src') !== mart.src) mimg.setAttribute('src', mart.src); mimg.alt = mart.alt.replace('reconnaissance', 'tactical live map'); }
    const mcoords = document.querySelector('.mon-map .map-hud.tr');
    if (mcoords) mcoords.textContent = mart.coords;
    $$('#monStages .ms-pill').forEach((el, i) => {
      const sp = el.querySelector('span');
      if (sp && C.stages[i]) sp.textContent = C.stages[i].name;
    });
    const hn = $('#monHandlerNote'); if (hn) hn.textContent = C.handler;
    $$('#monObjList .obj-item').forEach((li, i) => {
      const t = li.querySelector('.obj-txt');
      if (t && C.objectives[i]) t.textContent = C.objectives[i];
    });
    const r0 = $('#routeP0'), r1 = $('#routeP1'), d0 = $('#routeDone0'), d1 = $('#routeDone1');
    if (r0 && r1 && d0 && d1) {
      r0.setAttribute('d', g.route0); d0.setAttribute('d', g.route0);
      r1.setAttribute('d', g.route1); d1.setAttribute('d', g.route1);
    }
    $('#monThreatLayer').innerHTML = g.threats.map(t => threatNodeMarkup(t.x, t.y, t.label)).join('');
    $('#monNodes').innerHTML =
      stageNodeMarkup(g.m0[0], g.m0[1], C.stages[0].nodeTag, 0) +
      stageNodeMarkup(g.m1[0], g.m1[1], C.stages[1].nodeTag, 1) +
      stageNodeMarkup(g.m2[0], g.m2[1], C.stages[2].nodeTag, 2);
    const mk = $('#squadMarker');
    if (mk) mk.setAttribute('transform', 'translate(' + g.m0[0] + ',' + g.m0[1] + ')');
  }

  function stageNodeMarkup(x, y, label, idx) {
    return '<g class="mnode state-idle" data-node="' + idx + '" transform="translate(' + x + ',' + y + ')">' +
      '<circle class="mn-halo" r="66"/><circle class="mn-pulse" r="38"/><circle class="mn-ring" r="25"/><circle class="mn-core" r="8"/>' +
      '<path class="mn-cross" d="M-38 0H-17M17 0H38M0 -38V-17M0 17V38"/>' +
      '<text class="mn-lbl" y="-48" text-anchor="middle">' + label + '</text></g>';
  }
  function threatNodeMarkup(x, y, label) {
    return '<g class="tnode" transform="translate(' + x + ',' + y + ')">' +
      '<circle class="mn-halo" r="52"/><circle class="mn-pulse" r="30"/><circle class="mn-ring" r="18"/><circle class="mn-core" r="6"/>' +
      '<text class="mn-lbl" y="-30" text-anchor="middle">' + label + '</text></g>';
  }

  function fireStageFlashes(all) {
    const m = mission, si = m.stageIndex;
    for (let i = 0; i < FLASH_THRESH.length; i++) {
      const key = 's' + si + '_' + i;
      if (!m.fired[key] && (all || m.progress >= FLASH_THRESH[i])) {
        m.fired[key] = true;
        addEvent(FLASH_KIND[i], stageFlashText(si, i));
      }
    }
  }

  function nodeStates() {
    const m = mission;
    const done = (m.phase === 'checkpoint' || m.phase === 'resolved');
    const n0 = (m.stageIndex > 0 || (m.stageIndex === 0 && done)) ? 'clear' : 'active';
    let n1;
    if (m.stageIndex < 1) n1 = 'idle';
    else if (m.stageIndex === 1 && m.phase === 'transit') n1 = 'active';
    else n1 = m.retrieved ? 'clear' : 'bad';
    let n2;
    if (m.stageIndex < 2) n2 = 'idle';
    else if (m.stageIndex === 2 && m.phase === 'transit') n2 = 'active';
    else if (m.stageIndex === 2 && done) n2 = m.extractionClean ? 'clear' : 'bad';
    else n2 = 'idle';
    return [n0, n1, n2];
  }

  function paintNodes() {
    if (!mission) return;
    const st = nodeStates();
    $$('#monNodes .mnode').forEach((el, i) => el.setAttribute('class', 'mnode state-' + (st[i] || 'idle')));
  }

  function updateMapMarker(p) {
    const m = mission;
    const r0 = $('#routeP0'), r1 = $('#routeP1');
    const done0 = $('#routeDone0'), done1 = $('#routeDone1');
    const mk = $('#squadMarker');
    if (!r0 || !r1) return;
    const l0 = r0.getTotalLength(), l1 = r1.getTotalLength();
    let d0 = 0, d1 = 0, pt;
    if (m.stageIndex === 0) {
      d0 = l0 * p; pt = r0.getPointAtLength(d0);
    } else if (m.stageIndex === 1) {
      d0 = l0; pt = { x: m.contract.geo.m1[0], y: m.contract.geo.m1[1] };
    } else {
      d0 = l0; d1 = l1 * p; pt = r1.getPointAtLength(d1);
    }
    done0.setAttribute('stroke-dasharray', d0.toFixed(1) + ' ' + (l0 + 20));
    done1.setAttribute('stroke-dasharray', d1.toFixed(1) + ' ' + (l1 + 20));
    mk.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ')');
  }

  let hudLastKey = '';
  function paintMonitorProgress() {
    if (!mission) return;
    const m = mission;
    const p = m.phase === 'transit' ? clamp(m.progress, 0, 1) : 1;
    const pct = Math.round(p * 100);
    $('#feedBar').style.width = pct + '%';
    $('#feedPct').textContent = pct + '%';
    const C = m.contract || CONTRACT;
    $('#feedStageLbl').textContent = 'STAGE ' + (m.stageIndex + 1) + ' · ' + C.stages[m.stageIndex].name;
    if (m.phase === 'transit') {
      const remain = Math.max(0, Math.ceil((1 - m.progress) * m.stageDuration / m.speed));
      $('#monMapTimer').textContent = 'STAGE ' + (m.stageIndex + 1) + '/3 · T-' + pad2(remain) + 's';
      $('#feedNext').textContent = 'NEXT: CHECKPOINT ' + (m.stageIndex + 1) + ' / 3';
    } else if (m.phase === 'checkpoint') {
      $('#monMapTimer').textContent = 'STAGE ' + (m.stageIndex + 1) + '/3 · HOLDING';
      $('#feedNext').textContent = 'AWAITING COMMAND — CHECKPOINT ' + (m.stageIndex + 1) + ' / 3';
    } else {
      $('#monMapTimer').textContent = C.opId + ' · COMPLETE';
      $('#feedNext').textContent = 'OPERATION CLOSED';
    }
    updateMapMarker(p);
  }

  function paintSubbar() {
    if (!mission) return;
    const m = mission;
    $$('#monStages .ms-pill').forEach((el, i) => {
      el.classList.remove('is-active', 'is-clear', 'is-bad');
      if (i < m.stageIndex || (i === m.stageIndex && (m.phase === 'checkpoint' || m.phase === 'resolved'))) {
        if (i === 1 && !m.retrieved) el.classList.add('is-bad');
        else if (i === 2 && !m.extractionClean && m.phase !== 'transit') el.classList.add('is-bad');
        else el.classList.add('is-clear');
      } else if (i === m.stageIndex && m.phase === 'transit') el.classList.add('is-active');
    });
    $$('#speedSeg button').forEach(b => b.classList.toggle('is-active', +b.dataset.speed === m.speed));
    const ff = $('#btnFastForward'), ff2 = $('#btnFastForward2');
    if (ff) ff.disabled = m.phase !== 'transit';
    if (ff2) ff2.disabled = m.phase !== 'transit';
  }

  function conditionOf(o) {
    if (o.hp <= 0) return { txt: 'CRITICAL', cls: 'bad' };
    if (o.hp < 45) return { txt: 'WOUNDED', cls: 'bad' };
    if (o.hp < o.startHp) return { txt: 'HIT', cls: 'warn' };
    return { txt: 'COMBAT FIT', cls: '' };
  }

  function paintMonitorHud() {
    if (!mission) return;
    const m = mission;
    $('#hudSquad').innerHTML = m.roster.map(o => {
      const low = o.hp < 45;
      return '<div class="hs-chip' + (low ? ' is-low' : '') + '" data-op="' + o.id + '">' +
        '<span class="hs-port"><img src="' + o.img + '" alt=""></span>' +
        '<div class="hs-info"><b>' + o.name + '</b><div class="hs-bar"><i style="width:' + clamp(o.hp, 0, 100) + '%' + '"' + (low ? ' class="red"' : '') + '></i></div></div>' +
        '<span class="hs-hp">' + o.hp + '</span>' +
      '</div>';
    }).join('');
    $('#lootVal').textContent = fmtM(m.lootTotal);
    $('#lootCount').textContent = m.loot.length + (m.loot.length === 1 ? ' ITEM' : ' ITEMS');

    const objState = [
      { label: (m.contract || CONTRACT).objectiveShort + ' OBJECTIVE', on: m.retrieved, fail: m.objectiveFailed && !m.retrieved },
      { label: 'EXFIL CLEAN', on: m.extractionClean && m.phase !== 'transit' ? true : false, fail: m.phase !== 'transit' && !m.extractionClean && (m.phase === 'checkpoint' || m.phase === 'resolved') && m.stageIndex === 2 },
      { label: 'NO CASUALTY', on: m.roster.every(o => o.hp > 0), fail: m.roster.some(o => o.hp <= 0) }
    ];
    $('#hudObj').innerHTML = objState.map(o =>
      '<div class="ho-item' + (o.on ? ' on' : '') + (o.fail ? ' fail' : '') + '"><i></i>' + o.label + '</div>').join('');
  }

  function paintMonitorCtx() {
    if (!mission) return;
    const m = mission;
    const objDefs = [
      { key: 'retrieve', on: m.retrieved, fail: m.objectiveFailed && !m.retrieved },
      { key: 'extract', on: m.extractionClean && (m.phase === 'checkpoint' || m.phase === 'resolved'), fail: (m.phase === 'checkpoint' || m.phase === 'resolved') && !m.extractionClean && m.stageIndex === 2 },
      { key: 'casualties', on: m.roster.every(o => o.hp > 0), fail: m.roster.some(o => o.hp <= 0) }
    ];
    let doneCount = 0;
    $$('#monObjList .obj-item').forEach(li => {
      const d = objDefs.find(x => x.key === li.dataset.mobj);
      li.classList.toggle('is-done', !!d.on);
      li.classList.toggle('is-fail', !!d.fail);
      if (d.on) doneCount++;
    });
    $('#monObjCount').textContent = doneCount + ' / 3';

    $('#monStageList').innerHTML = (m.contract || CONTRACT).stages.map((st, i) => {
      let cls = '', tag = 'PENDING';
      if (i < m.stageIndex) {
        if (i === 1 && !m.retrieved) { cls = 'is-bad'; tag = m.objectiveFailed ? 'FAILED' : 'COMPROMISED'; }
        else { cls = 'is-clear'; tag = 'CLEARED'; }
      } else if (i === m.stageIndex) {
        if (m.phase === 'transit') { cls = 'is-active'; tag = 'IN PROGRESS'; }
        else if (i === 1 && !m.retrieved) { cls = 'is-bad'; tag = m.objectiveFailed ? 'FAILED' : 'COMPROMISED'; }
        else if (i === 2 && !m.extractionClean) { cls = 'is-bad'; tag = 'CONTESTED'; }
        else { cls = 'is-clear'; tag = 'CLEARED'; }
      }
      return '<li class="msl-row ' + cls + '"><b>0' + (i + 1) + '</b><span>' + st.name + '</span><em>' + tag + '</em></li>';
    }).join('');

    $('#monSquadCount').textContent = m.roster.length + ' DEPLOYED';
    $('#monSquadPane').innerHTML = m.roster.map(o => {
      const c = conditionOf(o), low = o.hp < 45;
      return '<li class="msq-row' + (low ? ' is-low' : '') + '"><span class="msq-port"><img src="' + o.img + '" alt=""></span>' +
        '<div class="msq-main"><div class="msq-top"><b>' + o.name + '</b><span>' + o.hp + ' / ' + o.maxHp + '</span></div>' +
        '<div class="msq-bar"><i class="' + (low ? 'red' : '') + '" style="width:' + clamp(o.hp, 0, 100) + '%"></i></div>' +
        '<div class="msq-cond ' + c.cls + '">' + c.txt + '</div></div></li>';
    }).join('');

    const bag = $('#monBagPane');
    bag.innerHTML = m.loot.length
      ? m.loot.map(it => '<div class="mbag-row' + (it.obj ? ' is-obj' : '') + '"><span>' + it.name + '</span><b>' + (it.obj ? 'OBJECTIVE' : fmtM(it.value)) + '</b></div>').join('') +
        '<div class="mbag-row"><span>TOTAL VALUE</span><b>' + fmtM(m.lootTotal) + '</b></div>'
      : '<div class="mbag-empty">Bag empty — recover intel on each stage.</div>';
  }

  function paintCpBanner() {
    if (!mission) return;
    const m = mission;
    const on = m.phase === 'checkpoint';
    const el = $('#cpBanner');
    el.classList.toggle('is-on', on);
    if (on) {
      const st = (m.contract || CONTRACT).stages[m.stageIndex];
      $('#cpTitle').textContent = 'DECISION POINT ' + (m.stageIndex + 1) + ' / 3';
      $('#cpSub').textContent = 'STAGE ' + (m.stageIndex + 1) + ' ' + st.name + ' COMPLETE — AWAITING COMMAND';
    }
  }

  function paintMonitorAll() {
    if (!mission) return;
    paintNodes();
    paintMonitorProgress();
    paintSubbar();
    paintMonitorHud();
    paintMonitorCtx();
    paintComms();
    paintCpBanner();
    updateDock();
  }

  /* ── stage resolution ───────────────────────────────────── */
  function resolveStage() {
    const m = mission, si = m.stageIndex, prep = m.prep;
    const C = m.contract || CONTRACT, st = C.stages;
    const risk = stageRiskNow();
    const pass = m.rng() * 100 >= risk;

    if (si === 0) {
      if (pass) {
        addEvent('OK', st[0].passText);
        rollLoot('infil', prep).forEach(addLoot);
      } else {
        addEvent('CONTACT', contactLine(prep.contact.id, st[0].contactText));
        if (m.rng() < 0.62) injureRandom('patrol contact', 10, 24);
        else addEvent('WARN', 'Near miss — rounds spark off the cover. No casualties.');
        addComms('HANDLER', 'Patrol is turning back. You have a narrow window — keep moving.');
      }
    } else if (si === 1) {
      if (pass) {
        m.retrieved = true;
        addEvent('OK', st[1].passText);
        addLoot({ key: 'objective', name: C.objectiveLoot, value: 0, tag: 'OBJECTIVE', obj: true });
        rollLoot('retrieve', prep).forEach(addLoot);
      } else {
        addEvent('CONTACT', contactLine(prep.contact.id, st[1].contactText));
        if (prep.utils.some(u => u.id === 'breach')) {
          m.retrieved = true;
          addEvent('WARN', st[1].breachText);
          addLoot({ key: 'objective', name: C.objectiveLoot, value: 0, tag: 'OBJECTIVE', obj: true });
          injureRandom('breach firefight', 16, 34);
        } else {
          m.objectiveFailed = true;
          m.qrfAlert += 8;
          addEvent('WARN', st[1].failText);
          injureRandom(st[1].failReason || 'firefight at the objective', 18, 38);
          if (m.rng() < 0.4) injureRandom('crossfire at the perimeter', 8, 18);
        }
        addComms('HANDLER', 'They know you are inside. Decide fast — extract or push.');
      }
    } else {
      if (pass) {
        m.extractionClean = true;
        addEvent('OK', st[2].passText);
        rollLoot('exfil', prep).forEach(addLoot);
      } else {
        m.extractionClean = false;
        addEvent('CONTACT', contactLine(prep.contact.id, st[2].contactText));
        injureRandom('extraction contact', 14, 32);
        if (m.rng() < 0.35) injureRandom('extraction contact', 10, 22);
        addComms('HANDLER', 'Rotors are hot — get them on board. Medics standing by at HQ.');
      }
    }

    const avg = avgHpNow();
    if (si < 2 && avg < prep.tactics.threshold) {
      addEvent('WARN', 'Squad condition ' + avg + '% below extraction threshold ' + prep.tactics.threshold + '% — auto-extracting.');
      triggerAutoExtract();
      return;
    }

    m.phase = 'checkpoint';
    m.checkpoints++;
    addEvent('DECISION', 'CHECKPOINT ' + (si + 1) + '/3 — awaiting command.');
    addComms('HANDLER', checkpointHandlerLine(si));
    paintMonitorAll();
  }

  function triggerAutoExtract() {
    const m = mission;
    const risk = clamp(stageRiskNow() - 5, 5, 95);
    const clean = m.rng() * 100 >= risk;
    m.extractionClean = clean;
    m.thresholdTriggered = true;
    addEvent('DECISION', 'Extraction threshold breached — command auto-extracts the squad.');
    if (clean) addEvent('OK', 'Auto-extraction clean — squad pulled out.');
    else { addEvent('CONTACT', 'Auto-extraction under fire.'); injureRandom('auto-extraction', 8, 20); }
    addComms('HANDLER', 'Threshold breach logged. Squad is coming home.');
    finalizeMission('threshold');
  }

  function doGoDeeper() {
    const m = mission;
    if (!m || m.phase !== 'checkpoint' || m.stageIndex >= 2) return;
    m.stageIndex++;
    m.progress = 0;
    m.phase = 'transit';
    m.lastTs = 0;
    const st = (m.contract || CONTRACT).stages[m.stageIndex];
    addEvent('DECISION', 'Command: GO DEEPER — pushing to STAGE ' + (m.stageIndex + 1) + ': ' + st.name + '.');
    addEvent('INFO', stageIntroLine(m.stageIndex));
    addComms('HANDLER', stageStartHandlerLine(m.stageIndex));
    paintMonitorAll();
  }

  function doHold() {
    const m = mission;
    if (!m || m.phase !== 'checkpoint') return;
    const si = m.stageIndex;
    if (m.holds[si]) return;
    m.holds[si] = true;
    let healed = 0;
    m.roster.forEach(o => { const b = o.hp; o.hp = Math.min(o.maxHp, o.hp + 8); healed += o.hp - b; });
    addEvent('DECISION', 'Command: HOLD / REGROUP — squad patches up (+' + healed + ' HP total).');
    addComms('HANDLER', 'Take the minute. Patrol cycle gives you the window.');
    paintMonitorAll();
  }

  function doMedkit() {
    const m = mission;
    if (!m || m.phase !== 'checkpoint') return;
    if (m.medkitCharges <= 0) { toast('NO MEDKIT CHARGE LEFT'); return; }
    const hurt = m.roster.filter(o => o.hp < o.maxHp).sort((a, b) => a.hp - b.hp);
    if (!hurt.length) { toast('NO INJURED OPERATIVE'); return; }
    const t = hurt[0];
    const b = t.hp;
    const mk = (m.prep.utils || []).find(u => u.id === 'medkit');
    const heal = (mk && mk.heal) || 40;
    t.hp = Math.min(t.maxHp, t.hp + heal);
    m.medkitCharges--;
    addEvent('OK', 'Trauma medkit applied to ' + t.name + ' — +' + (t.hp - b) + ' HP (' + t.hp + '/' + t.maxHp + ').');
    addComms('HANDLER', t.name + ' is patched up. Medkit charge used.');
    paintMonitorAll();
  }

  function doExtractNow() {
    const m = mission;
    if (!m || m.phase !== 'checkpoint') return;
    if (m.stageIndex === 2) {
      addEvent('DECISION', 'Command: EXTRACT — closing the operation.');
      finalizeMission('extract');
      return;
    }
    const risk = clamp(stageRiskNow() - 12, 5, 95);
    const clean = m.rng() * 100 >= risk;
    m.extractionClean = clean;
    const C = m.contract || CONTRACT;
    addEvent('DECISION', 'Command: EXTRACT NOW — heli extraction called from ' + C.stages[Math.min(m.stageIndex, 1)].loc + '.');
    if (clean) addEvent('OK', 'Helicopter pickup clean — squad pulled out ahead of patrol.');
    else { addEvent('CONTACT', 'Extraction contested — QRF fires on the pickup zone.'); injureRandom('early extraction', 10, 26); }
    addComms('HANDLER', clean ? 'Pickup confirmed. Medics on standby at HQ.' : 'Pickup is hot — get them aboard!');
    finalizeMission('early-extract');
  }

  function doAbort() {
    const m = mission;
    if (!m || m.phase === 'resolved') return;
    m.aborted = true;
    addEvent('DECISION', 'Command: ABORT MISSION — emergency retreat ordered.');
    addComms('HANDLER', 'Abort acknowledged. Fall back to the exfil corridor — we will cover you.');
    const risk = clamp(stageRiskNow() - 5, 5, 95);
    const clean = m.rng() * 100 >= risk;
    m.extractionClean = clean;
    if (clean) addEvent('WARN', 'Emergency exfil clean — squad pulls out.');
    else { addEvent('CONTACT', 'Emergency exfil under fire — squad pulls out.'); injureRandom('emergency retreat', 8, 20); }
    finalizeMission('abort');
  }

  function doFastForward() {
    const m = mission;
    if (!m || m.phase !== 'transit') return;
    m.progress = 1;
    fireStageFlashes(true);
    resolveStage();
  }

  function setSpeed(v) {
    if (!mission) return;
    mission.speed = v;
    paintSubbar();
    paintMonitorProgress();
  }

  /* ── finalize & debrief ─────────────────────────────────── */
  function finalizeMission(reason) {
    const m = mission, prep = m.prep, C = m.contract || CONTRACT;
    const anyCritical = m.roster.some(o => o.hp <= 0);
    let outcome;
    if (m.retrieved && m.extractionClean && !anyCritical) outcome = 'SUCCESS';
    else if (m.retrieved) outcome = 'PARTIAL';
    else if (m.extractionClean && m.lootTotal > 0) outcome = 'PARTIAL';
    else outcome = 'FAILED';

    const basePay = outcome === 'SUCCESS' ? C.basePay : outcome === 'PARTIAL' ? Math.round(C.basePay * 0.35) : 0;
    const cleanBonus = (outcome === 'SUCCESS' && m.extractionClean && m.roster.every(o => o.hp >= 75)) ? Math.round(C.basePay * 0.10) : 0;
    const lootTotal = m.lootTotal;

    let medicalGross = 0;
    const squadOutcome = m.roster.map(o => {
      let med = 0;
      const dmg = o.startHp - o.hp;
      if (o.hp <= 0) med = 9000;
      else if (o.hp < 45) med = 7500;
      else if (o.hp < 75) med = 3500;
      else if (dmg > 0) med = 800;
      medicalGross += med;
      const st = statusFromHp(o.hp);
      return Object.assign({}, o, { med, status: st.label, stCls: st.cls, delta: o.hp - o.startHp });
    });
    const insured = m.insuranceCost > 0;
    const medicalCover = insured ? Math.min(medicalGross, Math.round(medicalGross * 0.65)) : 0;
    const medicalUncovered = medicalGross - medicalCover;
    /* H1 — Insurance loss cover is a real-cost ceiling, never a cash machine:
       - a voluntary ABORT (or any abort) forfeits the loss cover entirely (0).
       - on any other FAILED sortie, cover is capped at the actual spend
         (deployment + uncovered medical − any loot banked) and never above
         $10,000, so a FAILED/ABORT can never close in net profit. */
    let lossCover = 0;
    if (insured && outcome === 'FAILED' && !m.aborted) {
      const realCostCeiling = Math.max(0, m.deployCost + medicalUncovered - lootTotal);
      lossCover = Math.min(10000, realCostCeiling);
    }
    const lossCoverFullRate = lossCover >= 10000;

    const gross = basePay + cleanBonus + lootTotal + lossCover;
    const costs = m.deployCost + medicalUncovered;
    const netProfit = gross - costs;
    const payoutDelta = gross - medicalUncovered;

    state.funds += payoutDelta;
    state.upDelta = netProfit;
    state.opsCompleted++;
    finLog('INCOME', 'CONTRACTS', C.opId + ' · ' + C.title.toUpperCase() + ' · ' + outcome, gross);
    if (medicalUncovered > 0) finLog('EXPENSE', 'MEDICAL', 'MEDICAL · ' + C.opId + ' (uncovered)', medicalUncovered);
    paintTopbar();

    const injuredCount = squadOutcome.filter(o => o.hp < o.startHp).length;
    const criticalCount = squadOutcome.filter(o => o.hp <= 0).length;
    const contacts = m.events.filter(e => e.kind === 'CONTACT').length;
    const objDone = (m.retrieved ? 1 : 0) + (m.extractionClean ? 1 : 0) + (criticalCount === 0 ? 1 : 0);
    const elapsed = Math.max(1, Math.round((Date.now() - m.startedAt) / 1000));

    const res = {
      reason, outcome, opId: C.opId, contractId: C.id, contract: C,
      retrieved: m.retrieved, extractionClean: m.extractionClean, aborted: m.aborted, thresholdTriggered: m.thresholdTriggered,
      objectFailed: m.objectiveFailed,
      objectives: { retrieve: m.retrieved, extract: m.extractionClean, casualties: criticalCount === 0 },
      objDone, contacts,
      basePay, cleanBonus, lootTotal, lossCover, lossCoverFullRate, lossCoverForfeited: (insured && outcome === 'FAILED' && m.aborted), gross,
      deployFee: m.deployFee, gearCost: m.gearCost, insuranceCost: m.insuranceCost, deployCost: m.deployCost,
      medicalGross, medicalCover, medicalUncovered, insured,
      costs, netProfit, payoutDelta,
      fundsBefore: m.fundsBefore, fundsAfter: state.funds,
      loot: m.loot.slice(), roster: squadOutcome, events: m.events.slice(), comms: m.comms.slice(),
      injuredCount, criticalCount, checkpoints: m.checkpoints,
      elapsed, seed: m.seed, risk: m.risk, prep, stageIndex: m.stageIndex,
      returnedToHq: false
    };
    m.resolved = res;
    m.phase = 'resolved';
    clearMonitorFlag();
    state.lastMission = res;

    paintMonitorAll();
    paintDebrief(res);
    showScreen('debrief');
  }

  function buildSummary(res) {
    const C = res.contract || CONTRACT, route = res.prep.route;
    if (res.outcome === 'SUCCESS') {
      return C.opId + ' inserted via ' + route.name + ' and completed the contract at ' + C.title + '. ' + C.objectiveLoot + ' recovered from ' + C.siteShort +
        (res.extractionClean ? ' and the squad extracted clean through ' + C.exfilName + '.' : '; the squad extracted under fire via ' + C.exfilName + '.');
    }
    if (res.outcome === 'PARTIAL') {
      if (res.retrieved) return C.opId + ' recovered the ' + C.objectiveItem + ', but the operation closed short of a clean result. Contract paid at the 35% retainer rate; medical and gear costs applied.';
      return C.opId + ' did not secure the ' + C.objectiveItem + '. The squad extracted with recovered intel and banked stage loot. Contract paid at the 35% retainer rate.';
    }
    if (res.aborted) {
      return C.opId + ' was aborted by command before the ' + C.objectiveItem + ' was secured. No contract payment; a voluntary ABORT forfeits the insurance loss cover. Deployment fees and medical costs stay charged — net profit is negative.';
    }
    let failTxt = C.opId + ' failed to secure the ' + C.objectiveItem + ' and extracted without contract payment. Fees were spent; check squad status below.';
    if (res.lossCover > 0) failTxt += ' Insurance paid a real-cost loss cover of ' + fmtM(res.lossCover) + ' against deployment costs — it never exceeds what was spent, so the operation closes at or below zero net profit.';
    else failTxt += ' No insurance loss cover applies — the operation closes at a net loss.';
    return failTxt;
  }
  function buildAar(res) {
    const C = res.contract || CONTRACT, route = res.prep.route;
    const injured = res.roster.filter(o => o.hp < o.startHp);
    const parts = [];
    parts.push('Squad of ' + res.roster.length + ' (' + res.roster.map(o => o.name).join(', ') + ') deployed via ' + route.name + ' at ' + res.risk + '% estimated risk.');
    if (res.retrieved) parts.push(C.objectiveLoot + ' was secured from ' + C.siteShort + '.');
    else if (res.objectFailed) parts.push('The objective was not secured — ' + C.objectiveShort + ' was lost.');
    else parts.push('The squad pulled out before reaching ' + C.objectiveShort + '.');
    parts.push(res.aborted ? 'Command ordered ABORT MISSION; emergency exfil executed.'
      : res.thresholdTriggered ? 'Squad condition crossed the extraction threshold — command auto-extracted.'
      : res.extractionClean ? 'Extraction via ' + C.exfilName + ' was clean.'
      : 'Extraction was contested — the squad lifted out under fire.');
    if (res.contacts) parts.push(res.contacts + ' hostile contact' + (res.contacts > 1 ? 's' : '') + ' logged.');
    if (injured.length) parts.push('Casualties: ' + injured.map(o => o.name + ' (' + o.startHp + '→' + o.hp + ')').join(', ') + '.');
    else parts.push('No casualties — all operatives fit for duty.');
    return parts.join(' ');
  }

  function paintDebrief(res) {
    const C = res.contract || CONTRACT;
    const banner = $('#debBanner');
    banner.className = 'deb-banner out-' + res.outcome.toLowerCase();
    $('#debOutcome').textContent = res.outcome;
    $('#debOutcomeSub').textContent = (C.title + ' · ' + C.type + ' · ' + res.reason).toUpperCase();
    const dcr = $('#debCrumb'); if (dcr) dcr.innerHTML = res.opId + ' <i>/</i> ' + res.contractId + ' <i>/</i> AFTER ACTION';
    const dhm = $('#debHeadMeta'); if (dhm) dhm.textContent = res.opId + ' · ' + res.contractId;
    const dam = $('#debAarMeta'); if (dam) dam.textContent = 'AAR · ' + res.opId;

    const mm = Math.floor(res.elapsed / 60), ss = res.elapsed % 60;
    $('#debMetaRow').innerHTML =
      '<div><span>OPERATION</span><b>' + res.opId + '</b></div>' +
      '<div><span>DURATION</span><b>' + pad2(mm) + ':' + pad2(ss) + '</b></div>' +
      '<div><span>OBJ DONE</span><b>' + res.objDone + ' / 3</b></div>' +
      '<div><span>EST. RISK</span><b>' + res.risk + '%</b></div>';

    $('#debSummary').textContent = buildSummary(res);
    $('#debAar').textContent = buildAar(res);

    $('#debAarStats').innerHTML =
      '<div class="aar-stat ' + (res.objDone === 3 ? 'is-green' : 'is-amber') + '"><span>OBJECTIVES</span><b>' + res.objDone + ' / 3</b></div>' +
      '<div class="aar-stat ' + (res.contacts ? 'is-red' : 'is-green') + '"><span>CONTACTS</span><b>' + res.contacts + '</b></div>' +
      '<div class="aar-stat ' + (res.injuredCount ? 'is-amber' : 'is-green') + '"><span>INJURED</span><b>' + res.injuredCount + ' / ' + res.roster.length + '</b></div>' +
      '<div class="aar-stat is-amber"><span>LOOT VALUE</span><b>' + fmtM(res.lootTotal) + '</b></div>';

    $('#debSquadOutcome').innerHTML = res.roster.map(o =>
      '<li class="so-row"><span class="so-port"><img src="' + o.img + '" alt=""></span>' +
        '<div class="so-main"><div class="so-top"><b>' + o.name + '</b><small>' + o.role + '</small></div>' +
        '<div class="so-hp"><div class="rmeter"><i class="' + (o.hp < 45 ? 'red' : '') + '" style="width:' + clamp(o.hp, 0, 100) + '%"></i></div>' +
        '<span class="mono">' + o.startHp + ' → ' + o.hp + ' (' + (o.delta >= 0 ? '+' : '') + o.delta + ')</span></div></div>' +
        '<span class="so-st ' + o.stCls + '">' + o.status + '</span></li>').join('');

    // loot
    $('#debLootMeta').textContent = res.loot.length + (res.loot.length === 1 ? ' ITEM · ' : ' ITEMS · ') + fmtM(res.lootTotal);
    $('#debLoot').innerHTML = res.loot.length
      ? res.loot.map(it => '<li class="loot-row' + (it.obj ? ' is-obj' : '') + '"><span class="loot-ico"><svg class="ic"><use href="#' + (it.obj ? 'i-crate' : 'i-bag') + '"/></svg></span><span class="loot-name">' + it.name + '</span><span class="loot-val">' + (it.obj ? 'OBJECTIVE' : fmtM(it.value)) + '</span></li>').join('')
      : '<li class="loot-empty">No items recovered.</li>';

    // log
    $('#debLog').innerHTML = res.events.map(e =>
      '<li class="k-' + e.kind + '"><span class="dl-t">' + e.t + '</span><span class="dl-k">' + e.kind + '</span><span>' + esc(e.text) + '</span></li>').join('');

    // payout table
    let rows = '';
    const add = (label, val, cls) => { rows += '<div class="pt-row ' + cls + '"><dt>' + label + '</dt><dd>' + val + '</dd></div>'; };
    add('CONTRACT BASE', '+' + fmtC(res.basePay), res.basePay ? 'pos' : '');
    add('STAGE LOOT', '+' + fmtC(res.lootTotal), res.lootTotal ? 'pos' : '');
    if (res.cleanBonus > 0) add('EXFIL BONUS · 10%', '+' + fmtC(res.cleanBonus), 'pos');
    if (res.lossCover > 0) add(res.lossCoverFullRate ? 'INSURANCE PAYOUT' : 'INSURANCE PAYOUT · REAL-COST CAP', '+' + fmtC(res.lossCover), 'pos');
    add('DEPLOY FEE', '−' + fmtC(res.deployFee), 'neg');
    add('FIELD FEES', '−' + fmtC(res.gearCost), 'neg');
    if (res.insuranceCost > 0) add('INSURANCE', '−' + fmtC(res.insuranceCost), 'neg');
    add('MEDICAL' + (res.medicalCover > 0 ? ' · AFTER 65% COVER' : ''), '−' + fmtC(res.medicalUncovered), res.medicalUncovered ? 'neg' : '');
    rows += '<div class="pt-row sub"><dt>MEDICAL GROSS / COVERED</dt><dd>' + fmtC(res.medicalGross) + ' / ' + fmtC(res.medicalCover) + '</dd></div>';
    rows += '<div class="pt-row total ' + (res.netProfit >= 0 ? 'pos' : 'neg') + '"><dt>NET PROFIT</dt><dd>' + (res.netProfit >= 0 ? '+' : '−') + fmtC(Math.abs(res.netProfit)) + '</dd></div>';
    $('#debPayTable').innerHTML = rows;

    // debrief context
    const readinessAfter = Math.round(res.roster.reduce((s, o) => s + o.hp, 0) / res.roster.length);
    $('#debDelta').innerHTML =
      '<dl class="db-row"><dt>FUNDS BEFORE</dt><dd class="mono">' + fmtM(res.fundsBefore) + '</dd></dl>' +
      '<dl class="db-row"><dt>DEPLOYMENT FEES</dt><dd class="mono">−' + fmtM(res.deployCost) + '</dd></dl>' +
      '<dl class="db-row"><dt>PAYOUT RECEIVED</dt><dd class="mono">' + fmtDelta(res.payoutDelta) + '</dd></dl>' +
      '<dl class="db-row db-big"><dt>FUNDS AFTER</dt><dd class="' + (res.netProfit >= 0 ? 'pos' : 'neg') + '">' + fmtM(res.fundsAfter) + '</dd></dl>' +
      '<dl class="db-row"><dt>NET PROFIT</dt><dd class="mono ' + (res.netProfit >= 0 ? '' : 'v-red') + '">' + fmtDelta(res.netProfit) + '</dd></dl>' +
      '<dl class="db-row"><dt>ACTIVE OPERATIONS</dt><dd class="mono">' + activeOpsCount() + ' → ' + Math.max(0, activeOpsCount() - 1) + ' / ' + state.opsMax + '</dd></dl>';

    // predicted squad status (deployed from outcome, standby unchanged)
    const merged = hiredOps().map(o => {
      const r = res.roster.find(x => x.id === o.id);
      return r ? { id: o.id, name: o.name, role: o.role, img: o.img, status: r.status, stCls: r.stCls, deployed: true } : { id: o.id, name: o.name, role: o.role, img: o.img, status: o.status, stCls: o.stCls, deployed: false };
    });
    $('#debCtxSquad').innerHTML = merged.map(o =>
      '<li class="team-row" data-sq="' + o.id + '"><span class="team-port"><img src="' + o.img + '" alt=""></span>' +
        '<div class="team-info"><b>' + o.name + '</b><small>' + (o.deployed ? res.opId + ' · redeployed' : 'Standby · no change') + '</small></div>' +
        '<span class="team-st ' + o.stCls + '">' + o.status + '</span></li>').join('');

    paintDebriefDock();
  }

  /* ── return to HQ (persist mission state) ───────────────── */
  function applyReturnState() {
    const res = state.lastMission;
    if (!res || res.returnedToHq) return false;
    res.returnedToHq = true;
    const resC = res.contract || CONTRACT;

    res.roster.forEach(r => {
      const o = state.operatives.find(x => x.id === r.id);
      if (o) {
        o.hp = r.hp; o.status = r.status; o.stCls = r.stCls; o.training = null;
        o.record = o.record || [];
        o.record.unshift({
          day: 'DAY ' + state.day, time: nowStamp().slice(0, 5), opId: res.opId,
          title: resC.title.toUpperCase() + ' · ' + resC.type.toUpperCase(),
          outcome: res.outcome, hp: r.startHp + '→' + r.hp, delta: r.hp - r.startHp,
          note: (r.hp < r.startHp ? '−' + Math.abs(r.hp - r.startHp) + ' HP · wounded' : 'No damage') + ' · ' + res.reason.toUpperCase()
        });
      }
    });
    state.opsActive = Math.max(0, state.opsActive - 1);
    recalcReadiness();
    /* 02 CONTRACT BOARD: the completed contract is marked COMPLETED + outcome */
    state.contractStatus[resC.id] = 'COMPLETED';
    state.contractResult[resC.id] = { outcome: res.outcome, day: state.day, opId: res.opId, net: res.netProfit };
    paintContractsBadge();
    /* 11 ARCHIVE: file the completed operation record (05 DEBRIEF → archive) */
    const rec = archiveRecordFromResult(res);
    state.archive.ops.unshift(rec);
    state.archive.sel = rec.id;
    state.archive.reportSel = rec.id;
    /* 12 MULTIPLAYER: shared-world feed + competition index react to the new record */
    mpFeed('PLAY', 'BLACKLINE', res.opId + ' ' + res.outcome + ' · ' + resC.title + ' · net ' + fmtDelta(res.netProfit) + '.');

    const newNotifs = [];
    newNotifs.push({ icon: 'i-doc', text: res.opId + ' ' + res.outcome + ' — net ' + fmtDelta(res.netProfit), time: 'just now' });
    const hurt = res.roster.filter(o => o.hp < o.startHp);
    if (hurt.length) newNotifs.push({ icon: 'i-personnel', text: 'Squad return — ' + hurt.map(o => o.name + ' ' + (o.hp >= 75 ? 'treated' : o.status.toLowerCase())).join(', '), time: 'just now' });
    else newNotifs.push({ icon: 'i-personnel', text: 'Squad return — all operatives fit for duty', time: 'just now' });
    let salvN = 0;
    (res.loot || []).forEach(function (it) {
      if (it.obj) return;
      const key = it.key || ('salv_' + String(it.name).toLowerCase().replace(/[^a-z0-9]+/g, ''));
      const rec = state.salvage[key] || (state.salvage[key] = { key: key, name: it.name, value: it.value || 500, qty: 0 });
      rec.qty += 1; salvN++;
    });
    if (salvN) newNotifs.push({ icon: 'i-bag', text: 'Salvage logged — ' + salvN + (salvN === 1 ? ' item' : ' items') + ' to INVENTORY', time: 'just now' });
    if (res.insured && res.medicalCover > 0) newNotifs.push({ icon: 'i-shield', text: 'Insurance — 65% medical cover', time: 'just now' });
    newNotifs.push({ icon: 'i-operations', text: 'Operation slot freed — ' + activeOpsCount() + '/' + state.opsMax + ' active ops', time: 'just now' });
    state.notifications = newNotifs.concat(state.notifications).slice(0, 5);

    // chart: append the realized funds point
    const lastV = MAIN[MAIN.length - 1];
    MAIN.push(clamp(lastV + (res.netProfit / 1000000) * 0.35, 0.2, 0.97));
    buildChart();

    paintHQ();
    return true;
  }

  function paintHQ() {
    // squad status panel — rendered from the actual contracted roster (H5)
    const squadHost = $('.panel-squad .squad-list');
    const hired = hiredOps();
    if (squadHost) {
      const sig = hired.map(o => o.id + ':' + o.status + ':' + o.stCls).join('|');
      if (squadHost.dataset.sig !== sig) {
        squadHost.innerHTML = hired.map(o =>
          '<li class="squad-row" data-sq="' + o.id + '">' +
            '<span class="squad-portrait"><img src="' + o.img + '" alt="' + esc(o.name) + '"></span>' +
            '<span class="squad-name">' + esc(o.name) + '</span>' +
            '<span class="squad-state ' + o.stCls + '">' + esc(o.status) + '<i></i></span>' +
          '</li>').join('');
        squadHost.dataset.sig = sig;
      }
    }
    const squadHead = $('#squadHead');
    if (squadHead) squadHead.textContent = hired.length + ' / ' + state.operatives.length;
    // context team pane
    $$('.ctx-set-hq .ctx-pane[data-pane="team"] .team-row').forEach(row => {
      const o = state.operatives.find(x => x.id === row.dataset.sq);
      if (!o) return;
      const st = row.querySelector('.team-st');
      st.className = 'team-st ' + o.stCls;
      st.textContent = o.status;
    });
    // KPIs — Operatives mirrors 06 PERSONNEL / 10 COMPANY (contracted / on file)
    $('#kpiFunds').textContent = '$ ' + state.funds.toLocaleString('en-US');
    const kpiOp = $('#kpiOperatives');
    if (kpiOp) kpiOp.innerHTML = hired.length + ' <em>/</em> ' + state.operatives.length;
    $('#kpiReadiness').innerHTML = state.readiness + '<small>%</small>';
    // notifications
    $('#noteList').innerHTML = state.notifications.map(n =>
      '<li class="note-item"><span class="note-ico"><svg class="ic"><use href="#' + n.icon + '"/></svg></span>' +
      '<span class="note-txt">' + esc(n.text) + '</span><span class="note-time">' + esc(n.time) + '</span></li>').join('');
    $('#noteBadge').textContent = String(state.notifications.length);
    const noteUnread = $('#noteUnread');
    if (noteUnread) noteUnread.textContent = state.notifications.length + ' UNREAD';
    // active operations panel + contract context tab follow the active contract
    paintHQActiveContract();
    paintTopbar();
  }

  function returnToHQ() {
    const res = state.lastMission;
    if (res && !res.returnedToHq) {
      applyReturnState();
      toast('RETURNED TO HQ — ' + res.opId + ' ' + res.outcome);
    }
    showScreen('hq');
  }

  /* ══════════════════════════════════════════════════════════
     01 HQ ↔ 02 CONTRACT BOARD — active contract sync
     ══════════════════════════════════════════════════════════ */
  let hqContractKey = '';
  function paintHQActiveContract() {
    const C = CONTRACT;
    const rt = riskTier(contractRisk(C));
    const status = contractStatusOf(C.id);
    const result = contractResultOf(C.id);
    const completed = status === 'COMPLETED';
    const changed = hqContractKey !== (C.id + ':' + status);
    const opTimer = $('#opTimer');
    const tOp = timers.find(x => x.el === opTimer);
    const tl = timers.find(x => x.el.id === 'limitTimer');
    const limitEl = $('#limitTimer');
    if (changed) {
      if (tOp) { tOp.left = C.limitSec; tOp.stopped = false; }
      if (tl) { tl.left = C.limitSec; tl.stopped = false; }
      hqContractKey = C.id + ':' + status;
    }
    const tv = $('#opTargetVal'); if (tv) tv.textContent = C.title.toUpperCase();
    const th = $('#opThreatVal'); if (th) th.textContent = 'RISK: ' + rt.short;
    const head = $('#opsHeadMeta'); if (head) head.textContent = C.opId + (completed ? ' · DONE' : '');
    const lead = state.prep.squad[0] ? state.prep.squad[0].toUpperCase() : 'LATCH';
    /* H5 — live squad latch footer + map camera code tied to the selected contract */
    const readyCount = hiredOps().filter(o => conditionKey(o) === 'READY').length;
    const latchFoot = hiredOps().length + ' OP · ' + readyCount + ' READY';
    const mapCam = $('#hqMapCam');
    if (mapCam) mapCam.textContent = C.regionKey.toUpperCase() + '-' + C.opId.replace(/^OP-/, '') + ' / CAM 04';
    paintHQMap(C);
    if (completed) {
      opTimer.textContent = 'COMPLETE';
      opTimer.classList.remove('warn');
      if (tOp) tOp.stopped = true;
      $('#opStageLbl').textContent = C.opId + ' COMPLETE — ' + C.stages[2].name;
      $('#opPct').textContent = '100%';
      $('#opBar').style.width = '100%';
      $('#opFootL').textContent = 'SQUAD ' + lead;
      $('#opFootR').textContent = C.opId + ' ' + (result ? result.outcome : 'COMPLETE');
      if (tl) tl.stopped = true;
      if (limitEl) limitEl.textContent = 'CLOSED';
    } else {
      if (tOp) tOp.stopped = false;
      $('#opStageLbl').textContent = 'STAGE 1 / 3 — ' + C.stages[0].name;
      $('#opPct').textContent = '33%';
      $('#opBar').style.width = '33%';
      $('#opFootL').textContent = 'SQUAD ' + lead;
      $('#opFootR').textContent = latchFoot;
      if (tl) tl.stopped = false;
      if (limitEl) limitEl.textContent = fmtTimer(tl ? tl.left : C.limitSec);
    }
    const loc = $('#opsMapLoc'); if (loc) loc.textContent = C.location.toUpperCase();
    /* HQ context panel — CONTRACT tab */
    const img = $('#hqCtxThumb'); if (img) { img.src = C.thumb; img.alt = C.title; }
    const code = $('#hqCtxCode'); if (code) code.textContent = C.id;
    const tt = $('#hqCtxTitle'); if (tt) tt.textContent = C.title;
    const sub = $('#hqCtxSub'); if (sub) sub.textContent = C.type;
    const locEl = $('#hqCtxLoc'); if (locEl) locEl.textContent = C.location;
    const regEl = $('#hqCtxRegion'); if (regEl) regEl.textContent = C.region;
    const rEl = $('#hqCtxRisk'); if (rEl) { rEl.textContent = rt.label; rEl.className = rt.key === 'LOW' ? 'v-green' : rt.key === 'MEDIUM' ? 'v-amber' : 'v-red'; }
    const payEl = $('#hqCtxPay'); if (payEl) payEl.textContent = fmtM(C.basePay);
    const objs = $('#hqCtxObjs');
    if (objs) {
      const chk = state.cbChecklist[C.id] || [false, false, false];
      objs.innerHTML = C.objectives.map((o, i) =>
        '<li class="obj-item' + (chk[i] ? ' is-done' : '') + '" data-obj="' + i + '"><span class="chk"></span><span class="obj-txt">' + esc(o) + '</span></li>').join('');
    }
    const htxt = $('#hqCtxHandlerTxt'); if (htxt) htxt.textContent = C.handler;
    const sn = $('#hqCtxStageNum'); if (sn) sn.textContent = completed ? '3 / 3' : '1 / 3';
    const foot = $('#hqCtxStageFoot'); if (foot) foot.innerHTML = C.stages.map(s => esc(s.name)).join(' <i>→</i> ');
    const seg = $('#hqCtxSeg'); if (seg) $$('i', seg).forEach((i, idx) => i.classList.toggle('on', completed || idx === 0));
    paintTimers();
  }

  /* M3 — bind the 01 HQ map to the active contract: region art, coordinates, pin positions,
     routes and tooltips all come from the contract definition (no fixed Port Karsk labels) */
  function paintHQMap(C) {
    C = C || CONTRACT;
    const art = contractMapArt(C);
    const img = $('#opsMapImg');
    if (img) { if (img.getAttribute('src') !== art.src) img.setAttribute('src', art.src); img.alt = art.alt; }
    const coords = $('#hqMapCoords'); if (coords) coords.textContent = art.coords;
    const svg = document.querySelector('#opsMap .map-svg');
    if (!svg) return;
    const g = C.geo;
    /* positions the static SVG was drawn at (Port Karsk · CT-0924-K) — pins move by the delta */
    const BASE = { infil: [700, 732], target: [432, 558], patrol: [742, 330], exfil: [1008, 468] };
    const pos = { infil: g.m0, target: g.m1, patrol: [g.threats[0].x, g.threats[0].y], exfil: g.m2 };
    ['infil', 'target', 'patrol', 'exfil'].forEach(function (k) {
      const el = svg.querySelector('.pin[data-pin="' + k + '"]');
      if (el) el.setAttribute('transform', 'translate(' + (pos[k][0] - BASE[k][0]) + ',' + (pos[k][1] - BASE[k][1]) + ')');
    });
    const zones = svg.querySelectorAll('ellipse');
    if (zones.length >= 2) {
      zones[0].setAttribute('transform', 'translate(' + (g.m1[0] - BASE.target[0]) + ',' + (g.m1[1] - BASE.target[1]) + ')');
      zones[1].setAttribute('transform', 'translate(' + (g.m2[0] - BASE.exfil[0]) + ',' + (g.m2[1] - BASE.exfil[1]) + ')');
    }
    const rc = svg.querySelector('.route-cyan'); if (rc) rc.setAttribute('d', g.route0);
    const ra = svg.querySelector('.route-amber'); if (ra) ra.setAttribute('d', g.route1);
    const rp = svg.querySelector('.route-pulse'); if (rp) rp.setAttribute('d', g.route0 + ' ' + g.route1.replace(/^M/, 'L'));
    const rt = routeDefs(C).find(function (r) { return r.id === state.prep.tactics.route; }) || routeDefs(C)[0];
    const setTip = function (k, title, tip) {
      const el = svg.querySelector('.pin[data-pin="' + k + '"]'); if (!el) return;
      el.setAttribute('data-tip-title', title); el.setAttribute('data-tip', tip);
    };
    setTip('infil', 'INFIL — ' + C.stages[0].short, 'Insertion point · ' + C.stages[0].loc + '. ' + (rt ? rt.desc : ''));
    setTip('target', C.objectiveLoot, 'Retrieval objective. ' + C.stages[1].loc + '. ' + C.risks[0] + '.');
    setTip('patrol', 'PATROL CONTACT — ' + g.threats[0].label, C.risks[0] + '.');
    setTip('exfil', 'EXFIL — ' + C.exfilName.toUpperCase(), 'Extraction LZ. ' + C.stages[2].intro);
  }

  /* ══════════════════════════════════════════════════════════
     02 CONTRACT BOARD — find & select missions
     ══════════════════════════════════════════════════════════ */
  const CB_REGIONS = [
    ['pk', 'PORT KARSK'], ['im', 'IRON MILE'], ['ld', 'LOW DISTRICT'], ['nr', 'NORTH RELAY'], ['rb', 'RED BASIN']
  ];
  const CB_RISK_COLOR = { LOW: '#5be08a', MEDIUM: '#ffb04a', HIGH: '#ff7a52', EXTREME: '#ff4d63' };
  const CB_RISK_GRAD = { LOW: 'url(#cbPinGreen)', MEDIUM: 'url(#cbPinAmber)', HIGH: 'url(#cbPinRed)', EXTREME: 'url(#cbPinExt)' };

  function contractStatusOf(id) { return state.contractStatus[id] || 'OPEN'; }
  function contractResultOf(id) { return state.contractResult[id] || null; }
  function contractReplayCount(id) { return state.contractReplays[id] || 0; }
  function contractOpenCount() { return CONTRACTS_DEF.filter(c => contractStatusOf(c.id) === 'OPEN').length; }
  function contractActiveCount() { return CONTRACTS_DEF.filter(c => contractStatusOf(c.id) === 'ACTIVE').length; }
  function activeOpsCount() { return Math.min(state.opsMax, contractActiveCount()); }
  /* M2 — COMPLETED counts contracts cleared at least once: a contract re-accepted for replay is
     ACTIVE again on the board, but it stays in the COMPLETED count and keeps its last result. */
  function contractCompletedCount() { return CONTRACTS_DEF.filter(c => contractStatusOf(c.id) === 'COMPLETED' || !!contractResultOf(c.id)).length; }
  function contractListingCount() { return CONTRACTS_DEF.filter(c => contractStatusOf(c.id) !== 'COMPLETED').length; }
  function catIcon(cat) { return cat === 'RECOVERY' ? 'i-crate' : cat === 'EXTRACTION' ? 'i-flag' : 'i-radar'; }

  function paintContractsBadge() {
    const el = $('#railContractCount'); if (!el) return;
    el.textContent = String(contractListingCount());
  }

  function acceptContract(id, silent) {
    const c = contractById(id); if (!c) return false;
    const prev = state.activeContractId;
    const prevStatus = contractStatusOf(id);
    if (prev && prev !== id && contractStatusOf(prev) === 'ACTIVE') state.contractStatus[prev] = 'OPEN';
    /* M2 — re-accepting a completed contract starts a REPLAY: the previous result stays on record
       (contractResult) and the replay counter moves up, so COMPLETED never drops back to 0 */
    if (prevStatus === 'COMPLETED') state.contractReplays[id] = (state.contractReplays[id] || 0) + 1;
    state.contractStatus[id] = 'ACTIVE';
    state.activeContractId = id;
    state.selectedContractId = id;
    CONTRACT = c;
    if (prevStatus !== 'ACTIVE') state.opsActive = Math.min(state.opsMax, state.opsActive + 1);
    hqContractKey = '';
    paintTopbar();
    paintHQ();
    paintContractsBadge();
    if (state.screen === 'contracts') paintContracts();
    if (!silent) toast(prevStatus === 'COMPLETED' ? ('CONTRACT RE-ACCEPTED — ' + c.id + ' · ' + c.opId + ' REPLAY ' + contractReplayCount(id)) : ('CONTRACT ACCEPTED — ' + c.id + ' · ' + c.opId + ' ASSIGNED'));
    return true;
  }

  function selectContract(id) {
    if (!contractById(id)) return;
    state.selectedContractId = id;
    if (state.screen === 'contracts') paintContracts();
  }

  function resetCbFilter() {
    state.cbFilter = { type: 'ALL', region: 'ALL', risk: 'ALL', sort: 'recommended' };
    paintContractList();
  }

  function cbFilteredContracts() {
    const F = state.cbFilter;
    const list = CONTRACTS_DEF.filter(c => {
      if (F.type !== 'ALL' && c.cat !== F.type) return false;
      if (F.region !== 'ALL' && c.regionKey !== F.region) return false;
      if (F.risk !== 'ALL' && riskTier(contractRisk(c)).key !== F.risk) return false;
      return true;
    });
    const rec = c => c.basePay / Math.max(10, contractRisk(c)) - (contractStatusOf(c.id) === 'COMPLETED' ? 5 : 0);
    if (F.sort === 'recommended') list.sort((a, b) => {
      const aa = contractStatusOf(a.id) === 'ACTIVE' ? 1 : 0, bb = contractStatusOf(b.id) === 'ACTIVE' ? 1 : 0;
      if (aa !== bb) return bb - aa;
      return rec(b) - rec(a);
    });
    else if (F.sort === 'payout') list.sort((a, b) => b.basePay - a.basePay);
    else if (F.sort === 'risk') list.sort((a, b) => contractRisk(a) - contractRisk(b));
    else if (F.sort === 'time') list.sort((a, b) => a.limitSec - b.limitSec);
    return list;
  }

  function cbCardMarkup(c, isRec) {
    const rt = riskTier(contractRisk(c));
    const status = contractStatusOf(c.id);
    const result = contractResultOf(c.id);
    const sel = c.id === state.selectedContractId;
    const replay = status === 'ACTIVE' && !!result;
    const statusLbl = status === 'COMPLETED' ? 'COMPLETED' : replay ? 'REPLAY · ACTIVE' : status === 'ACTIVE' ? 'ACTIVE' : 'OPEN';
    const statusCls = status === 'COMPLETED' ? ('st-complete out-' + (result ? result.outcome.toLowerCase() : 'success')) : replay ? 'st-active' : status === 'ACTIVE' ? 'st-active' : 'st-open';
    return '<button class="cb-card ' + rt.cls + (sel ? ' is-sel' : '') + (status === 'ACTIVE' ? ' is-active' : '') + (status === 'COMPLETED' ? ' is-complete' : '') + '" data-contract="' + c.id + '" aria-pressed="' + sel + '">' +
      '<span class="cb-card-ico"><svg class="ic"><use href="#' + catIcon(c.cat) + '"/></svg></span>' +
      '<span class="cb-card-main">' +
        '<span class="cb-card-r1"><b class="cb-code">' + c.id + '</b>' + (isRec ? '<em class="cb-rec">RECOMMENDED</em>' : '') + '<span class="cb-risk ' + rt.cls + '">' + rt.key + '</span></span>' +
        '<span class="cb-card-name">' + esc(c.title) + '</span>' +
        '<span class="cb-card-r2"><span class="cb-cat">' + c.cat + ' · ' + esc(c.region) + '</span></span>' +
        '<span class="cb-card-r3"><span class="cb-pay mono">' + fmtPay(c.basePay) + '</span><span class="cb-time mono"><svg class="ic"><use href="#i-clock"/></svg>' + fmtTimer(c.limitSec) + '</span><span class="cb-status ' + statusCls + '">' + statusLbl + '</span></span>' +
      '</span>' +
    '</button>';
  }

  function paintContractList() {
    const F = state.cbFilter;
    const list = cbFilteredContracts();
    $$('#cbTypeChips .cb-chip').forEach(b => b.classList.toggle('is-active', b.dataset.cbType === F.type));
    const reg = $('#cbRegion'); if (reg) reg.value = F.region;
    const rk = $('#cbRisk'); if (rk) rk.value = F.risk;
    const so = $('#cbSort'); if (so) so.value = F.sort;
    const filtered = !(F.type === 'ALL' && F.region === 'ALL' && F.risk === 'ALL');
    $('#cbListCount').textContent = filtered ? (list.length + ' / ' + CONTRACTS_DEF.length + ' LISTED') : (list.length + ' LISTED');
    const crumbCount = $('#cbCrumbCount');
    if (crumbCount) crumbCount.textContent = CONTRACTS_DEF.length + ' LISTINGS · ' + contractActiveCount() + ' ACTIVE · ' + contractOpenCount() + ' OPEN · ' + contractCompletedCount() + ' COMPLETED';
    const fbar = $('#cbFbarMeta');
    if (fbar) fbar.textContent = 'KARSK CORRIDOR · ' + CONTRACTS_DEF.length + ' LISTINGS · ' + contractCompletedCount() + ' COMPLETED';
    const recId = (F.sort === 'recommended' && list.length) ? ((list.find(c => contractStatusOf(c.id) !== 'ACTIVE') || list[0]).id) : '';
    const host = $('#cbCards');
    host.innerHTML = list.length
      ? list.map(c => cbCardMarkup(c, c.id === recId)).join('')
      : '<div class="cb-empty"><b>NO CONTRACTS MATCH</b><span>Adjust the filters to see listings.</span><button class="cb-empty-btn" data-action="cb-clear">RESET FILTERS</button></div>';
  }

  function paintContractMap() {
    const C = contractById(state.selectedContractId) || CONTRACT;
    const pins = CONTRACTS_DEF.map(c => {
      const rt = riskTier(contractRisk(c));
      const x = c.geo.pin[0], y = c.geo.pin[1];
      const sel = c.id === C.id;
      const st = contractStatusOf(c.id);
      const col = CB_RISK_COLOR[rt.key];
      return '<g class="cb-pin ' + rt.cls + (sel ? ' is-sel' : '') + (st === 'COMPLETED' ? ' is-complete' : '') + '" data-contract="' + c.id + '" transform="translate(' + x + ',' + y + ')">' +
        '<circle class="cbp-halo" r="' + (sel ? 64 : 42) + '" fill="' + CB_RISK_GRAD[rt.key] + '"/>' +
        '<circle class="cbp-ring" r="' + (sel ? 23 : 16) + '" fill="rgba(4,10,13,.6)" stroke="' + col + '"/>' +
        '<circle class="cbp-core" r="' + (sel ? 6.5 : 4.5) + '" fill="' + col + '"/>' +
        (sel ? '<path class="cbp-cross" d="M0 -42V-31M0 31V42M-42 0H-31M31 0H42" stroke="' + col + '"/>' : '') +
        (st === 'COMPLETED' && !sel ? '<path class="cbp-tick" d="M-4.5 0 l3.2 3.4 l5.8 -6.4" stroke="#04150a"/>' : '') +
        (sel ? '<text class="cbp-lbl" y="64" text-anchor="middle">' + c.id + ' · ' + esc(c.title.toUpperCase()) + '</text>' : '') +
      '</g>';
    }).join('');
    $('#cbMapPins').innerHTML = pins;
    const route = C.geo.boardRoute || '';
    $('#cbMapRoutes').innerHTML =
      '<path class="cb-route-glow" d="' + route + '"/>' +
      '<path class="cb-route" d="' + route + '"/>' +
      '<path class="cb-route-pulse" d="' + route + '"/>';
    const hud = $('#cbMapHud');
    if (hud) hud.textContent = C.region.toUpperCase() + ' · ' + C.location.split(' · ').pop().toUpperCase();
    const selBox = $('#cbMapSel');
    if (selBox) {
      const rt = riskTier(contractRisk(C));
      selBox.innerHTML = '<span class="cb-ms-code">' + C.id + ' · ' + C.opId + '</span>' +
        '<b>' + esc(C.title) + '</b>' +
        '<span class="cb-ms-sub">' + esc(C.type) + ' · ' + esc(C.region) + ' · <em class="' + rt.cls + '">' + rt.key + '</em></span>';
    }
    const stages = $('#cbMapStages');
    if (stages) stages.innerHTML = C.stages.map((st, i) =>
      '<div class="cb-ms-row"><i>0' + (i + 1) + '</i><b>' + esc(st.name) + '</b><span>' + esc(st.short) + '</span><em>' + (st.riskMod === 0 ? '±0' : '+' + st.riskMod) + '</em></div>').join('');
    const risks = $('#cbMapRisks');
    if (risks) {
      const rt2 = riskTier(contractRisk(C));
      risks.innerHTML = '<div class="cb-mi-head"><span>EXPECTED RISKS</span><em>' + rt2.key + ' · ' + contractRisk(C) + ' / 100</em></div>' +
        '<ul>' + C.risks.map((r, i) => '<li><i>0' + (i + 1) + '</i><span>' + esc(r) + '</span></li>').join('') + '</ul>';
    }
    const handler = $('#cbMapHandler');
    if (handler) handler.innerHTML = '<b>HANDLER NOTE</b>' + esc(C.handler);
  }

  function paintContractDetail() {
    const C = contractById(state.selectedContractId) || CONTRACT;
    const rt = riskTier(contractRisk(C));
    const status = contractStatusOf(C.id);
    const result = contractResultOf(C.id);
    const fac = FACTIONS[C.issuer] || FACTIONS.kta;
    const chk = state.cbChecklist[C.id] || [false, false, false];
    const isActive = C.id === state.activeContractId && status === 'ACTIVE';
    const statusLbl = status === 'COMPLETED' ? 'COMPLETED' + (result ? ' · ' + result.outcome : '') : status === 'ACTIVE' ? (result ? 'ACTIVE CONTRACT · REPLAY ' + contractReplayCount(C.id) : 'ACTIVE CONTRACT') : 'OPEN · AVAILABLE';
    const statusCls = status === 'COMPLETED' ? 'st-complete out-' + (result ? result.outcome.toLowerCase() : 'success') : status === 'ACTIVE' ? 'st-active' : 'st-open';
    const doneCount = chk.filter(Boolean).length;
    const estNet = Math.max(0, C.basePay - C.deployFee);
    const kvRow = (k, v, cls) => '<div class="cb-kv-row"><dt>' + k + '</dt><dd class="' + (cls || '') + '">' + v + '</dd></div>';
    const host = $('#cbDetail');
    if (!host) return;
    host.innerHTML =
      '<div class="cb-d-head">' +
        '<div class="cb-dh-l"><span class="cb-dh-ico"><svg class="ic"><use href="#i-contracts"/></svg></span><b>CONTRACT DETAILS</b></div>' +
        '<span class="cb-dh-code">' + C.id + '</span>' +
      '</div>' +
      '<div class="cb-d-scroll">' +
        '<div class="cb-thumb">' +
          '<img src="' + C.thumb + '" alt="' + esc(C.title) + ' site preview">' +
          '<div class="cb-thumb-grad"></div>' +
          '<span class="cb-thumb-tag">' + C.id + '</span>' +
          '<span class="cb-thumb-risk ' + rt.cls + '">' + rt.key + ' RISK</span>' +
        '</div>' +
        '<div class="cb-d-title-row">' +
          '<div class="cb-d-title">' + esc(C.title) + '</div>' +
          '<span class="cb-status ' + statusCls + '">' + statusLbl + '</span>' +
        '</div>' +
        '<div class="cb-d-sub">' + esc(C.type) + ' · <b class="cb-fac-name">' + esc(fac.name) + '</b> ' + esc(fac.full) + '</div>' +
        '<p class="cb-d-brief">' + esc(C.brief) + '</p>' +
        '<dl class="cb-kv">' +
          kvRow('LOCATION', esc(C.location)) +
          kvRow('REGION', esc(C.region)) +
          '<div class="cb-kv-row"><dt>RISK LEVEL</dt><dd class="' + rt.cls + '">' + rt.label + ' · ' + contractRisk(C) + ' / 100</dd></div>' +
          kvRow('PAYMENT', fmtM(C.basePay), 'mono v-amber') +
          kvRow('TIME LIMIT', fmtTimer(C.limitSec), 'mono') +
        '</dl>' +
        '<div class="cb-req"><span class="cb-req-l">REQUIREMENTS</span>' + C.requirements.map(r => '<i class="cb-req-chip">' + esc(r) + '</i>').join('') + '</div>' +
        '<div class="cb-sec-head"><span>CHECKLIST / OBJECTIVES</span><em>' + doneCount + ' / ' + C.objectives.length + ' READY</em></div>' +
        '<ul class="cb-objs">' + C.objectives.map((o, i) =>
          '<li class="cb-obj' + (chk[i] ? ' is-on' : '') + '" data-cb-obj="' + i + '" role="checkbox" aria-checked="' + !!chk[i] + '" tabindex="0"><span class="chk"></span><span class="cb-obj-txt">' + esc(o) + '</span></li>').join('') + '</ul>' +
        '<div class="cb-sum">' +
          '<div class="cb-sum-cell"><span>PAYOUT</span><b class="mono v-amber">' + fmtM(C.basePay) + '</b></div>' +
          '<div class="cb-sum-cell"><span>DEPLOY FEE</span><b class="mono">' + fmtM(C.deployFee) + '</b></div>' +
          '<div class="cb-sum-cell"><span>EST. NET</span><b class="mono">+' + fmtCash(estNet) + '</b></div>' +
          '<div class="cb-sum-risk"><div class="cb-sr-top"><span>THREAT INDEX</span><b class="' + rt.cls + '">' + contractRisk(C) + ' / 100</b></div><div class="risk-bar"><i class="' + rt.cls + '" style="width:' + contractRisk(C) + '%"></i></div></div>' +
        '</div>' +
        /* L7 — spell out what EST. NET covers (base pay − deploy fee only) */
        '<div class="cb-sum-note">NET = payout − deploy fee. Kit, insurance and loot excluded.</div>' +
      '</div>' +
      '<div class="cb-actions">' +
        '<button class="cb-btn' + (isActive ? ' is-active' : '') + '" id="cbAcceptBtn" data-action="cb-accept"' + (isActive ? ' disabled' : '') + '>' + (isActive ? (result ? 'REPLAY ACTIVE' : 'CONTRACT ACTIVE') : (status === 'COMPLETED' ? 'REACCEPT CONTRACT' : 'ACCEPT CONTRACT')) + '</button>' +
        '<button class="cb-btn cb-btn-primary" id="cbPrepareBtn" data-action="cb-prepare"><span>PREPARE OPERATION</span></button>' +
      '</div>';
  }
  function fmtCash(n) { return Math.round(n).toLocaleString('en-US'); }

  function paintContractCtx() {
    const C = contractById(state.selectedContractId) || CONTRACT;
    const rt = riskTier(contractRisk(C));
    const fac = FACTIONS[C.issuer] || FACTIONS.kta;
    const status = contractStatusOf(C.id);
    const result = contractResultOf(C.id);
    const active = contractById(state.activeContractId) || CONTRACT;
    const aStatus = contractStatusOf(active.id);
    const aResult = contractResultOf(active.id);
    const chk = state.cbChecklist[C.id] || [false, false, false];
    const ov = $('#cbCtxOverview');
    if (ov) ov.innerHTML =
      '<div class="ctx-sec-head" style="margin-top:2px">SELECTED CONTRACT <span class="sec-count">' + C.id + '</span></div>' +
      '<div class="cbctx-title"><span class="cbctx-ico ' + rt.cls + '"><svg class="ic"><use href="#' + catIcon(C.cat) + '"/></svg></span>' +
        '<div><b>' + esc(C.title) + '</b><small>' + esc(C.type) + ' · ' + esc(C.region) + '</small></div></div>' +
      '<dl class="kv">' +
        '<div class="kv-row"><dt>ISSUER</dt><dd>' + esc(fac.name) + '</dd></div>' +
        '<div class="kv-row"><dt>PAYMENT</dt><dd class="mono v-amber">' + fmtM(C.basePay) + '</dd></div>' +
        '<div class="kv-row"><dt>TIME LIMIT</dt><dd class="mono">' + fmtTimer(C.limitSec) + '</dd></div>' +
        '<div class="kv-row"><dt>RISK LEVEL</dt><dd class="' + rt.cls + '">' + rt.key + ' · ' + contractRisk(C) + '</dd></div>' +
      '</dl>' +
      '<div class="ctx-rule"></div>' +
      '<div class="ctx-sec-head">ACTIVE OPERATION <span class="sec-count">' + (aStatus === 'COMPLETED' ? 'COMPLETED' : (aResult ? 'REPLAY ' + contractReplayCount(active.id) : 'LIVE')) + '</span></div>' +
      '<dl class="kv">' +
        '<div class="kv-row"><dt>OPERATION</dt><dd class="mono">' + active.opId + ' · ' + active.id + '</dd></div>' +
        '<div class="kv-row"><dt>TARGET</dt><dd>' + esc(active.title) + '</dd></div>' +
        '<div class="kv-row"><dt>STATUS</dt><dd class="' + (aStatus === 'COMPLETED' ? 'v-green' : 'v-amber') + '">' + (aStatus === 'COMPLETED' ? 'COMPLETED' + (aResult ? ' · ' + aResult.outcome : '') : 'ACCEPTED') + '</dd></div>' +
      '</dl>' +
      '<div class="ctx-spacer"></div>' +
      '<div class="ctx-stage"><div class="ctx-stage-head"><span>BOARD RULES</span><span class="mono">02 → 03</span></div>' +
      '<p class="ctx-note">ACCEPT sets it active. PREPARE opens 03 with this contract.</p></div>';

    const isr = $('#cbCtxIssuer');
    if (isr) isr.innerHTML =
      '<div class="ctx-sec-head" style="margin-top:2px">ISSUING FACTION</div>' +
      '<div class="cbctx-fac"><span class="cbctx-fac-ico"><svg class="ic"><use href="#' + fac.icon + '"/></svg></span>' +
        '<div><b>' + esc(fac.name) + '</b><small>' + esc(fac.full) + '</small></div></div>' +
      '<dl class="kv">' +
        '<div class="kv-row"><dt>ROLE</dt><dd class="cbctx-wrap">' + esc(fac.role) + '</dd></div>' +
        '<div class="kv-row"><dt>LISTINGS</dt><dd class="mono">' + CONTRACTS_DEF.filter(c => c.issuer === fac.id).length + '</dd></div>' +
        '<div class="kv-row"><dt>PAYS</dt><dd class="mono">' + fmtM(C.basePay) + '</dd></div>' +
      '</dl>' +
      '<div class="ctx-rule"></div>' +
      '<p class="ctx-note">' + esc(fac.note) + '</p>' +
      '<div class="ctx-spacer"></div>' +
      '<div class="ctx-handler"><b>HANDLER NOTE</b>' + esc(C.handler) + '</div>';

    const intel = $('#cbCtxIntel');
    if (intel) intel.innerHTML =
      '<div class="ctx-sec-head" style="margin-top:2px">EXPECTED RISKS <span class="sec-count">THREAT ' + contractRisk(C) + ' / 100</span></div>' +
      '<ul class="cbctx-risks">' + C.risks.map((r, i) => '<li><span class="cbctx-rk">0' + (i + 1) + '</span><span>' + esc(r) + '</span></li>').join('') + '</ul>' +
      '<div class="ctx-rule"></div>' +
      '<div class="ctx-sec-head">CHECKLIST / OBJECTIVES</div>' +
      '<ul class="obj-list cbctx-objs">' + C.objectives.map((o, i) => '<li class="obj-item' + (chk[i] ? ' is-done' : '') + '"><span class="chk"></span><span class="obj-txt">' + esc(o) + '</span></li>').join('') + '</ul>' +
      '<div class="ctx-spacer"></div>' +
      '<div class="ctx-stage"><div class="ctx-stage-head"><span>LISTING STATUS</span><span class="mono">' + (status === 'COMPLETED' ? 'COMPLETED' : status === 'ACTIVE' ? (result ? 'ACTIVE · REPLAY' : 'ACTIVE') : 'OPEN') + '</span></div>' +
      '<p class="ctx-note">' + (result ? 'Last outcome: ' + result.outcome + ' · DAY ' + result.day + ' · ' + result.opId : 'No operation logged on this contract yet.') + '</p></div>';
  }

  function paintContractDock() {
    const C = contractById(state.selectedContractId) || CONTRACT;
    const active = contractById(state.activeContractId) || CONTRACT;
    const el = $('#cbDockInfo');
    if (el) el.textContent = 'ACTIVE ' + active.opId + ' · ' + active.id;
    const acc = $('#cbDockAccept');
    if (acc) {
      const isActive = C.id === state.activeContractId && contractStatusOf(C.id) === 'ACTIVE';
      const hadResult = !!contractResultOf(C.id);
      acc.textContent = isActive ? (hadResult ? 'REPLAY ACTIVE' : 'CONTRACT ACTIVE') : (contractStatusOf(C.id) === 'COMPLETED' ? 'REACCEPT CONTRACT' : 'ACCEPT CONTRACT');
      acc.classList.toggle('is-done', isActive);
    }
  }

  function paintContracts() {
    paintContractList();
    paintContractMap();
    paintContractDetail();
    paintContractCtx();
    paintContractDock();
    paintContractsBadge();
  }

  function openContracts(id) {
    if (state.screen === 'debrief' && state.lastMission && !state.lastMission.returnedToHq) applyReturnState();
    if (id && contractById(id)) state.selectedContractId = id;
    showScreen('contracts');
    paintContracts();
  }

  function setContractCtxTab(name) {
    $$('.ctx-set-contracts .ctx-tab').forEach(b => b.classList.toggle('is-active', b.dataset.btab === name));
    $$('.ctx-set-contracts .ctx-pane').forEach(p => p.classList.toggle('is-active', p.dataset.bpane === name));
  }

  function doAcceptSelected() {
    const c = contractById(state.selectedContractId); if (!c) return;
    if (state.activeContractId === c.id && contractStatusOf(c.id) === 'ACTIVE') { toast('CONTRACT ALREADY ACTIVE — ' + c.id); return; }
    acceptContract(c.id);
  }
  function doPrepareSelected() {
    const c = contractById(state.selectedContractId); if (!c) return;
    if (!(state.activeContractId === c.id && contractStatusOf(c.id) === 'ACTIVE')) acceptContract(c.id, true);
    openPrepare('team');
    toast('PREPARING ' + c.opId + ' — ' + c.id + ' · ' + c.title.toUpperCase());
  }
  function toggleCbObj(idx) {
    const C = contractById(state.selectedContractId); if (!C) return;
    const arr = state.cbChecklist[C.id] || (state.cbChecklist[C.id] = C.objectives.map(() => false));
    arr[idx] = !arr[idx];
    paintContractDetail();
    paintContractCtx();
  }

  function bindContractMapTip() {
    const svg = $('#cbMapSvg'), tip = $('#cbMapTip'), wrap = $('.cb-map');
    if (!svg || !tip || !wrap) return;
    svg.addEventListener('mouseover', (e) => {
      const pin = e.target.closest ? e.target.closest('.cb-pin[data-contract]') : null;
      if (!pin) return;
      const c = contractById(pin.dataset.contract); if (!c) return;
      const r = pin.getBoundingClientRect(), wr = wrap.getBoundingClientRect();
      tip.innerHTML = '<b>' + c.id + ' · ' + esc(c.title).toUpperCase() + '</b><span>' + esc(c.type) + ' — ' + fmtPay(c.basePay) + ' · ' + riskTier(contractRisk(c)).key + ' RISK</span>';
      tip.style.left = clamp(r.left + r.width / 2 - wr.left, 112, Math.max(112, wr.width - 112)) + 'px';
      tip.style.top = Math.max(58, r.top - wr.top - 4) + 'px';
      tip.classList.add('is-on');
    });
    svg.addEventListener('mouseout', (e) => {
      if (!e.relatedTarget || !(e.relatedTarget.closest && e.relatedTarget.closest('.cb-pin'))) tip.classList.remove('is-on');
    });
  }

  function initContractBoard() {
    const reg = $('#cbRegion'), rk = $('#cbRisk'), so = $('#cbSort');
    if (reg) {
      reg.innerHTML = '<option value="ALL">ALL REGIONS</option>' + CB_REGIONS.map(r => '<option value="' + r[0] + '">' + r[1] + '</option>').join('');
      reg.addEventListener('change', () => { state.cbFilter.region = reg.value; paintContractList(); });
    }
    if (rk) {
      rk.innerHTML = '<option value="ALL">ALL RISK</option><option value="LOW">LOW</option><option value="MEDIUM">MEDIUM</option><option value="HIGH">HIGH</option><option value="EXTREME">EXTREME</option>';
      rk.addEventListener('change', () => { state.cbFilter.risk = rk.value; paintContractList(); });
    }
    if (so) {
      so.innerHTML = '<option value="recommended">RECOMMENDED</option><option value="payout">PAYOUT · HIGH→LOW</option><option value="risk">RISK · LOW→HIGH</option><option value="time">TIME · SHORT→LONG</option>';
      so.addEventListener('change', () => { state.cbFilter.sort = so.value; paintContractList(); });
    }
    bindContractMapTip();
  }

  /* ══════════════════════════════════════════════════════════
     06 PERSONNEL — operatives & management
     ══════════════════════════════════════════════════════════ */
  function slotDef(slotId) { return EQUIP_SLOTS.find(s => s.id === slotId); }
  function slotCatalog(slotId) { const s = slotDef(slotId); return s ? GEAR[s.catalog] : []; }
  function itemBySlot(slotId, itemId) { return slotCatalog(slotId).find(i => i.id === itemId) || null; }
  function opGearItem(op, slotId) { const id = op.gear ? op.gear[slotId] : null; return id ? itemBySlot(slotId, id) : null; }

  function gearMods(op) {
    const mods = { stealth: 0, recon: 0, combat: 0, carry: 0, tech: 0, medical: 0, prot: 0, weight: 0 };
    EQUIP_SLOTS.forEach(s => {
      const it = effItemBySlot(s.id, op.gear ? op.gear[s.id] : null);
      if (!it) return;
      mods.weight += it.weight || 0;
      mods.prot += it.protection || it.prot || 0;
      if (it.skill) Object.keys(it.skill).forEach(k => { mods[k] += it.skill[k]; });
    });
    mods.weight = +mods.weight.toFixed(1);
    return mods;
  }
  function effectiveSkills(op) {
    const m = gearMods(op);
    const out = {};
    SKILL_DEFS.forEach(sk => { out[sk.key] = clamp(Math.round((op.skills[sk.key] || 0) + (m[sk.key] || 0)), 0, 100); });
    return out;
  }
  function fitScoreWith(op, skills) {
    const w = ROLE_FIT[op.roleKey] || ROLE_FIT.assault;
    let raw = 0;
    Object.keys(w).forEach(k => { raw += (skills[k] || 0) * w[k]; });
    const cond = (0.55 + 0.45 * (op.hp / (op.maxHp || 100))) * (1 - clamp(op.fatigue - 50, 0, 50) * 0.004) * (0.92 + 0.08 * (op.morale / 100));
    return clamp(Math.round(raw * 1.38 * cond), 0, 100);
  }
  function fitScore(op) { return fitScoreWith(op, effectiveSkills(op)); }
  function baseFitScore(op) { return fitScoreWith(op, op.skills); }

  function conditionKey(op) {
    if (op.hired === false) return 'RECRUITABLE';
    if (op.training) return 'TRAINING';
    if (op.hp < 45) return 'INJURED';
    if (op.status === 'Injured') return 'INJURED';
    if (op.fatigue >= 65 || op.status === 'Resting') return 'RESERVE';
    return 'READY';
  }
  const COND_CLS = { READY: 'st-green', INJURED: 'st-red', TRAINING: 'st-cyan', RESERVE: 'st-amber', RECRUITABLE: 'st-gray' };
  function activeTraits(op) {
    const list = (op.traits || []).slice();
    if (op.hired !== false && op.hp < 45 && !list.some(t => t.name === 'WOUNDED')) {
      list.unshift({ name: 'WOUNDED', eff: '+10 OP RISK', icon: 'i-warn', desc: 'Active injury adds +10 operation risk until fully treated.' });
    }
    return list;
  }
  function currentPerOp() {
    return state.operatives.find(o => o.id === state.personnelSel) || state.operatives[0];
  }
  function isLeadOp(op) {
    const firstId = state.prep.squad.find(id => { const o = state.operatives.find(x => x.id === id); return o && o.hired !== false; });
    return firstId === op.id;
  }

  function paintPersonnelDock() {
    const el = $('#perDockInfo'); if (!el) return;
    const hired = hiredOps();
    const wages = hired.reduce((s, o) => s + (o.wage || 0), 0);
    el.textContent = hired.length + ' ACTIVE · ' + (state.operatives.length - hired.length) + ' AVAILABLE · ' + fmtC(wages) + '/DAY';
  }

  function paintPersonnel() {
    const op = currentPerOp();
    const hired = hiredOps();
    $('#perHeadMeta').textContent = hired.length + ' ACTIVE · ' + (state.operatives.length - hired.length) + ' RECRUITABLE';
    $('#perRosterMeta').textContent = state.operatives.length + ' OPERATIVES · ' + hired.length + ' CONTRACTED';
    paintPerRoster();
    paintPerHero(op);
    paintPerSkills(op);
    paintPerCondition(op);
    paintPerEquip(op);
    paintPerLower(op);
    paintPersonnelCtx(op);
    paintPersonnelDock();
  }

  function paintPerRoster() {
    const rosterEl = $('#perRoster');
    if (rosterEl) rosterEl.classList.toggle('is-many', state.operatives.length > 8);
    $('#perRoster').innerHTML = state.operatives.map(o => {
      const ck = conditionKey(o), cls = COND_CLS[ck];
      const sel = o.id === state.personnelSel;
      return '<button class="pr-item' + (sel ? ' is-sel' : '') + (o.hired === false ? ' is-recruit' : '') + '" data-per-op="' + o.id + '" data-state="' + ck + '" aria-pressed="' + sel + '" aria-label="' + esc(o.name + ' · ' + ck) + '" title="' + esc(o.name + ' · ' + ck) + '">' +
        '<img src="' + o.img + '" alt="' + esc(o.name) + '">' +
        '<span class="pr-dot ' + cls + '" aria-hidden="true"></span>' +
        (o.hired === false ? '<span class="pr-plus" aria-hidden="true">+</span>' : '') +
      '</button>';
    }).join('');
  }

  function paintPerHero(op) {
    const ck = conditionKey(op), ccls = COND_CLS[ck];
    const fit = fitScore(op);
    const isRecruit = op.hired === false;
    const kv = [
      ['CALLSIGN', op.callsign || '', ''],
      ['TIER', op.tier, 'amber'],
      ['RANK', op.rank, ''],
      ['CONTRACT', isRecruit ? 'OFFER · UNSIGNED' : 'ACTIVE · SIGNED', isRecruit ? 'amber' : 'green'],
      ['CONTRACT FIT', fit + '%', fit >= 80 ? 'green' : fit >= 60 ? 'amber' : 'red'],
      ['RETAINER', fmtC(op.wage) + ' / DAY', isRecruit ? 'amber' : '']
    ].map(r => '<div class="hkv"><dt>' + r[0] + '</dt><dd class="' + r[2] + '">' + esc(r[1]) + '</dd></div>').join('');

    const gauges =
      '<div class="hg-row"><span>HP</span><div class="hg-bar' + (op.hp < 45 ? ' bad' : '') + '"><i style="width:' + clamp(op.hp, 0, 100) + '%"></i></div><em>' + op.hp + '</em></div>' +
      '<div class="hg-row"><span>FATIGUE</span><div class="hg-bar fat' + (op.fatigue >= 65 ? ' warn' : '') + '"><i style="width:' + clamp(op.fatigue, 0, 100) + '%"></i></div><em>' + op.fatigue + '</em></div>' +
      '<div class="hg-row"><span>MORALE</span><div class="hg-bar mor"><i style="width:' + clamp(op.morale, 0, 100) + '%"></i></div><em>' + op.morale + '</em></div>';

    const hireBox = '<div class="hero-hire">' +
      '<div class="hh-row"><div class="hh-fee"><span>SIGNING FEE</span><b>' + fmtM(op.fee) + '</b></div>' +
      '<div class="hh-fee"><span>RETAINER</span><b>' + fmtC(op.wage) + '/DAY</b></div></div>' +
      '<button class="hire-btn" id="perHireBtn" data-hire="' + op.id + '">HIRE OPERATIVE</button>' +
      '<span class="hh-note">FRESH RECRUIT · HP ' + op.hp + ' · FAT ' + op.fatigue + ' · MORALE ' + op.morale + '</span>' +
      '</div>';

    $('#perHero').innerHTML =
      '<div class="hero-portrait"><img src="' + op.img + '" alt="' + esc(op.realName) + '"></div>' +
      '<div class="hero-grad"></div>' +
      '<div class="hero-top">' +
        '<span class="hero-code">' + op.code + ' · TIER ' + op.tierNum + '</span>' +
        '<h2 class="hero-name">' + esc(op.name) + '</h2>' +
        '<div class="hero-real">' + esc(op.realName) + '</div>' +
        '<div class="hero-role">' + esc(op.role) + '</div>' +
      '</div>' +
      '<div class="hero-info"><dl class="hero-kv">' + kv + '</dl></div>' +
      (isRecruit ? hireBox : '') +
      '<div class="hero-foot' + (isRecruit ? ' has-hire' : '') + '">' +
        '<div class="hero-state"><span class="per-state ' + ccls + '"><i></i>' + ck + '</span>' +
        '<span class="hero-loadmet">' + (isLeadOp(op) ? 'LEAD KIT → 03 LOADOUT' : (isRecruit ? 'CANDIDATE' : 'PERSONAL KIT')) + '</span></div>' +
        gauges +
      '</div>';
  }

  function paintPerSkills(op) {
    const eff = effectiveSkills(op), base = op.skills;
    $('#perSkillMeta').textContent = 'EFFECTIVE · GEAR' + (isLeadOp(op) ? ' · LEAD' : '');
    $('#perSkillList').innerHTML = SKILL_DEFS.map(sk => {
      const d = eff[sk.key] - (base[sk.key] || 0);
      return '<li class="sk-row" data-skill="' + sk.key + '">' +
        '<span class="sk-ico"><svg class="ic"><use href="#' + sk.icon + '"/></svg></span>' +
        '<span class="sk-lbl">' + sk.label + '</span>' +
        '<div class="sk-bar"><i style="width:' + eff[sk.key] + '%"></i></div>' +
        '<b class="sk-val">' + eff[sk.key] + '</b>' +
        '<em class="sk-d ' + (d > 0 ? 'pos' : d < 0 ? 'neg' : '') + '">' + (d === 0 ? '—' : (d > 0 ? '+' : '') + d) + '</em>' +
      '</li>';
    }).join('');
  }

  function paintPerCondition(op) {
    const traits = activeTraits(op);
    const tSel = Math.min(state.traitSel || 0, Math.max(0, traits.length - 1));
    const t = traits[tSel] || traits[0];
    const ck = conditionKey(op), ccls = COND_CLS[ck];
    $('#perCondMeta').textContent = ck + (facLv('medbay') ? ' · MEDBAY ' + facRoman(facLv('medbay')) : '');
    const medCost = medicalCostOf(op);
    const canMed = op.hired !== false && op.hp < op.maxHp && state.funds >= medCost;
    const canRest = op.hired !== false && (op.fatigue > 5 || !!op.training);
    const injTxt = op.hp >= 75 ? 'NONE' : op.hp >= 45 ? 'WOUNDED' : 'CRITICAL';
    const injCls = op.hp >= 75 ? 'green' : op.hp >= 45 ? 'amber' : 'red';
    $('#perCondBody').innerHTML =
      '<div class="trait-list">' + traits.map((tr, i) =>
        '<button class="trait-chip' + (i === tSel ? ' is-on' : '') + '" data-trait="' + i + '" title="' + esc(tr.desc) + '">' +
          '<svg class="ic"><use href="#' + tr.icon + '"/></svg>' + esc(tr.name) + '</button>').join('') +
      '</div>' +
      '<div class="trait-detail" id="perTraitDetail">' + (t ? '<b>' + esc(t.name) + ' · ' + esc(t.eff) + '</b> ' + esc(t.desc) : '') + '</div>' +
      '<div class="cond-rows">' +
        '<div class="cond-row"><span>HEALTH</span><div class="cond-bar' + (op.hp < 45 ? ' bad' : '') + '"><i style="width:' + clamp(op.hp, 0, 100) + '%"></i></div><span class="cond-val">' + op.hp + ' / ' + op.maxHp + '</span></div>' +
        '<div class="cond-row"><span>INJURY</span><div class="cond-bar inj"><i class="' + injCls + '" style="width:' + clamp(100 - op.hp, 0, 100) + '%"></i></div><span class="cond-val ' + injCls + '">' + injTxt + '</span></div>' +
        '<div class="cond-row"><span>FATIGUE</span><div class="cond-bar fat' + (op.fatigue >= 65 ? ' warn' : '') + '"><i style="width:' + clamp(op.fatigue, 0, 100) + '%"></i></div><span class="cond-val">' + op.fatigue + ' / 100</span></div>' +
      '</div>' +
      '<div class="cond-actions">' +
        '<button class="cond-btn med" data-per-act="medical"' + (canMed ? '' : ' disabled') + '>' + (op.hp >= op.maxHp ? 'FIT FOR DUTY' : 'MEDICAL · ' + fmtC(medCost)) + '</button>' +
        '<button class="cond-btn rest" data-per-act="rest"' + (canRest ? '' : ' disabled') + '>' + (op.training ? 'REST · CLEAR TRAINING' : 'REST · −40 FAT') + '</button>' +
      '</div>';
  }

  function paintPerEquip(op) {
    const isRecruit = op.hired === false;
    let assigned = 0;
    $('#perEquipGrid').innerHTML = EQUIP_SLOTS.map(slot => {
      const it = opGearItem(op, slot.id);
      if (it) assigned++;
      return '<button class="eq-card' + (it ? ' has-item' : ' is-empty') + (state.equipSlot === slot.id ? ' is-open' : '') + '" data-eq-slot="' + slot.id + '" aria-label="' + slot.label + ' — ' + (it ? esc(it.name) : 'EMPTY') + '">' +
        '<span class="eq-slot">' + slot.label + '</span>' +
        '<span class="eq-art">' + (it ? '<img src="' + it.img + '" alt="' + esc(it.name) + '">' : '<svg class="ic"><use href="#i-inventory"/></svg>') + '</span>' +
        '<span class="eq-name">' + (it ? esc(it.name) : 'EMPTY SLOT') + '</span>' +
        '<span class="eq-sub">' + (it ? esc(it.cls || 'GEAR') : 'CLICK TO ASSIGN') + '</span>' +
      '</button>';
    }).join('');
    $('#perEquipMeta').textContent = assigned + ' / 6 · ' + (isLeadOp(op) ? 'LEAD KIT' : (isRecruit ? 'OFFER KIT' : 'PERSONAL KIT'));

    const eff = effectiveSkills(op), base = op.skills, gm = gearMods(op);
    const rows = SKILL_DEFS.map(sk => {
      const d = eff[sk.key] - (base[sk.key] || 0);
      return '<div class="edr" data-delta="' + sk.key + '"><span class="edr-l">' + sk.label + '</span><span class="edr-v ' + (d > 0 ? 'pos' : d < 0 ? 'neg' : 'zero') + '">' + (d === 0 ? '±0' : (d > 0 ? '+' : '') + d) + '</span></div>';
    });
    rows.push('<div class="edr" data-delta="prot"><span class="edr-l">PROT</span><span class="edr-v ' + (gm.prot > 0 ? 'pos' : 'zero') + '">+' + gm.prot + '</span></div>');
    rows.push('<div class="edr" data-delta="weight"><span class="edr-l">WEIGHT</span><span class="edr-v ' + (gm.weight > 10 ? 'neg' : 'warn') + '">' + gm.weight.toFixed(1) + 'kg</span></div>');
    const dfit = fitScore(op) - baseFitScore(op);
    rows.push('<div class="edr" data-delta="fit"><span class="edr-l">FIT</span><span class="edr-v ' + (dfit > 0 ? 'pos' : dfit < 0 ? 'neg' : 'zero') + '">' + (dfit === 0 ? '±0' : (dfit > 0 ? '+' : '') + dfit) + '%</span></div>');
    $('#perEquipDelta').innerHTML = '<div class="edr-h">GEAR EFFECT</div>' + rows.join('');

    const drawer = $('#equipDrawer');
    if (!state.equipSlot || isRecruit) {
      drawer.className = 'equip-drawer';
      drawer.innerHTML = '';
      return;
    }
    const slot = slotDef(state.equipSlot);
    if (!slot) { drawer.className = 'equip-drawer'; drawer.innerHTML = ''; return; }
    const cur = op.gear ? op.gear[slot.id] : null;
    const items = slotCatalog(slot.id);
    drawer.className = 'equip-drawer is-open';
    drawer.innerHTML =
      '<div class="ed-head"><b>' + slot.label + ' — SELECT</b><button class="ed-close" data-eq-close aria-label="Close">×</button></div>' +
      '<div class="ed-list">' +
        items.map(raw => {
          const it = effectiveItem(raw.id);
          const on = cur === it.id;
          const effTxt = Object.keys(it.skill || {}).map(k => k.toUpperCase() + ' ' + (it.skill[k] > 0 ? '+' : '') + it.skill[k]).join(' · ') + ' · ' + (it.weight || 0).toFixed(1) + ' KG' + ((it.protection || it.prot) ? ' · PROT +' + (it.protection || it.prot) : '') + (it.lv ? ' · MK ' + invRoman(it.lv) : '');
          return '<button class="ed-opt' + (on ? ' is-on' : '') + '" data-eq-pick="' + it.id + '" data-eq-slot="' + slot.id + '">' +
            '<span class="ed-art"><img src="' + it.img + '" alt=""></span>' +
            '<span class="ed-body"><b>' + esc(it.name) + '</b><small>' + esc(it.cls || '') + '</small><span class="ed-eff">' + esc(effTxt) + '</span></span>' +
            (on ? '<span class="ed-mark">ON</span>' : '') +
          '</button>';
        }).join('') +
        '<button class="ed-opt ed-none" data-eq-pick="__none" data-eq-slot="' + slot.id + '">' + (cur ? 'UNEQUIP SLOT' : 'LEAVE EMPTY') + '</button>' +
      '</div>';
  }

  function recordClass(out) {
    if (out === 'SUCCESS') return 'out-success';
    if (out === 'PARTIAL') return 'out-partial';
    if (out === 'FAILED') return 'out-failed';
    return 'out-info';
  }

  function paintPerLower(op) {
    const isRecruit = op.hired === false;
    const sel = TRAINING_PROGRAMS.find(p => p.id === state.trainingSel) || TRAINING_PROGRAMS[0];
    $('#perTrainMeta').textContent = op.training ? ('IN TRAINING · ' + op.training) : '4 PROGRAMS';
    const canTrain = !isRecruit && !op.training && state.funds >= sel.cost;
    $('#perTrainBody').innerHTML =
      '<div class="tp-grid">' + TRAINING_PROGRAMS.map(p =>
        '<button class="tp-card' + (p.id === sel.id ? ' is-sel' : '') + '" data-program="' + p.id + '" aria-pressed="' + (p.id === sel.id) + '">' +
          '<span class="tp-name">' + p.name + '</span>' +
          '<span class="tp-meta"><span class="tp-gain">+' + p.gain + ' ' + p.skill.toUpperCase() + '</span><span class="tp-cost">' + fmtC(p.cost) + ' · FAT+' + p.fatigue + '</span></span>' +
        '</button>').join('') + '</div>' +
      '<div class="train-foot">' +
        '<span class="train-info">' + (op.training ? ('TRAINING: ' + op.training + ' — REST TO RESET') : (sel.name + ' · +' + sel.gain + ' ' + sel.skill.toUpperCase() + ' · FAT+' + sel.fatigue)) + '</span>' +
        '<button class="train-btn" id="perTrainBtn"' + (canTrain ? '' : ' disabled') + '>' + (isRecruit ? 'HIRE TO TRAIN' : op.training ? 'IN TRAINING' : 'START · ' + fmtC(sel.cost)) + '</button>' +
      '</div>';

    const recs = op.record || [];
    $('#perRecordMeta').textContent = recs.length + (recs.length === 1 ? ' ENTRY' : ' ENTRIES');
    $('#perRecordList').innerHTML = recs.length
      ? recs.map(r =>
        '<li class="sr-row ' + recordClass(r.outcome) + '">' +
          '<div class="sr-main">' +
            '<div class="sr-top"><b>' + esc(r.opId) + '</b><span class="sr-title">' + esc(r.title) + '</span><em class="sr-out">' + esc(r.outcome) + '</em></div>' +
            '<div class="sr-sub"><span>' + esc(r.day) + (r.time ? ' ' + esc(r.time) : '') + '</span><span>' + esc(r.hp) + '</span><span class="sr-note">' + esc(r.note) + '</span></div>' +
          '</div>' +
        '</li>').join('')
      : '<li class="sr-empty">NO SERVICE RECORD — NOT UNDER CONTRACT</li>';
  }

  function paintPersonnelCtx(op) {
    if (!op) return;
    const ck = conditionKey(op), ccls = COND_CLS[ck];
    const eff = effectiveSkills(op);
    const isRecruit = op.hired === false;
    const fit = fitScore(op);
    const w = ROLE_FIT[op.roleKey] || ROLE_FIT.assault;
    const top3 = SKILL_DEFS.map(s => ({ label: s.label, eff: eff[s.key], score: Math.round(eff[s.key] * w[s.key] * 100) })).sort((a, b) => b.score - a.score).slice(0, 3);

    $('#perCtxDossier').innerHTML =
      '<div class="pd-head">' +
        '<span class="pd-port"><img src="' + op.img + '" alt="' + esc(op.name) + '"></span>' +
        '<div class="pd-id"><b>' + esc(op.name) + '</b><small>' + esc(op.realName) + '</small>' +
        '<span class="per-state ' + ccls + '"><i></i>' + ck + '</span></div>' +
      '</div>' +
      '<div class="ctx-rule"></div>' +
      '<dl class="kv">' +
        '<div class="kv-row"><dt>ROLE</dt><dd>' + esc(op.role) + '</dd></div>' +
        '<div class="kv-row"><dt>TIER</dt><dd>' + esc(op.tier) + '</dd></div>' +
        '<div class="kv-row"><dt>RANK</dt><dd>' + esc(op.rank) + '</dd></div>' +
        '<div class="kv-row"><dt>CONTRACT</dt><dd class="' + (isRecruit ? 'v-amber' : '') + '">' + (isRecruit ? 'UNSIGNED' : 'ACTIVE') + '</dd></div>' +
        '<div class="kv-row"><dt>RETAINER</dt><dd class="mono">' + fmtC(op.wage) + ' / day</dd></div>' +
        '<div class="kv-row"><dt>' + (isRecruit ? 'SIGNING FEE' : 'HIRED') + '</dt><dd class="mono ' + (isRecruit ? 'v-amber' : '') + '">' + (isRecruit ? fmtC(op.fee) : 'DAY ' + (op.hiredDay || 12)) + '</dd></div>' +
        '<div class="kv-row"><dt>PREFERRED</dt><dd>' + esc(op.preferred) + '</dd></div>' +
      '</dl>' +
      '<div class="ctx-rule"></div>' +
      '<div class="ctx-sec-head">CONTRACT FIT <span class="sec-count">' + fit + '%</span></div>' +
      '<div class="pd-fit"><div class="risk-bar"><i style="width:' + fit + '%;background:' + (fit >= 80 ? '#4fd27a' : fit >= 60 ? '#ffb14c' : '#f2614b') + '"></i></div>' +
      '<p class="ctx-note">' + (fit >= 80 ? 'Fully mission-ready for Karsk corridor contracts.' : fit >= 60 ? 'Conditionally fit — treatment or rest raises fit.' : 'Not deployable until condition improves.') + '</p></div>' +
      '<div class="ctx-sec-head" style="margin-top:10px">ROLE PROFILE</div>' +
      '<ul class="pd-prof">' + top3.map(s => '<li><span>' + s.label + '</span><div class="rmeter"><i style="width:' + clamp(s.eff, 0, 100) + '%"></i></div><b class="mono">' + s.eff + '</b></li>').join('') + '</ul>' +
      '<div class="ctx-spacer"></div>' +
      '<div class="ctx-stage"><div class="ctx-stage-head"><span>ASSIGNMENT</span><span class="mono">' + (isLeadOp(op) ? 'LEAD' : (isRecruit ? 'CANDIDATE' : 'PERSONAL')) + '</span></div>' +
      '<p class="ctx-note">' + (isRecruit ? 'Sign the contract to add ' + esc(op.name) + ' to the active roster.' : isLeadOp(op) ? 'Lead kit syncs live to 03 LOADOUT.' : 'Personal kit stays with the operative. Only the squad lead kit syncs to 03 LOADOUT.') + '</p>' +
      '<p class="ctx-note" id="perMedbayNote">' + (facLv('medbay') ? 'MEDBAY LV ' + facLv('medbay') + ' · treatment −' + (15 * facLv('medbay')) + '% · recovery +' + (10 * facLv('medbay')) + ' fatigue' : 'MEDBAY LV 0 · treatment at base rate') + (state.research.r_fieldmed ? ' · PROTOCOL +10%' : '') + '</p></div>';

    const hired = hiredOps();
    const fitCount = hired.filter(o => o.hp >= 75 && !o.training).length;
    const hurtCount = hired.filter(o => o.hp < 45).length;
    const avgFat = hired.length ? Math.round(hired.reduce((s, o) => s + o.fatigue, 0) / hired.length) : 0;
    $('#perCtxSquadPane').innerHTML =
      '<div class="ctx-sec-head" style="margin-top:2px">OPERATIVE ROSTER <span class="sec-count">' + state.operatives.length + ' ON FILE</span></div>' +
      '<div class="pctx-list">' + state.operatives.map(o => {
        const ck2 = conditionKey(o), cc2 = COND_CLS[ck2];
        return '<button class="per-ctx-op' + (o.id === op.id ? ' is-sel' : '') + '" data-per-op="' + o.id + '">' +
          '<span class="pco-port"><img src="' + o.img + '" alt=""></span>' +
          '<span class="pco-main"><b>' + esc(o.name) + '</b><small>' + esc(o.role) + '</small></span>' +
          '<span class="pco-st ' + cc2 + '">' + ck2 + '</span></button>';
      }).join('') + '</div>' +
      '<div class="ctx-rule"></div>' +
      '<div class="ctx-sec-head">COMPANY READINESS <span class="sec-count">' + state.readiness + '%</span></div>' +
      '<div class="readiness">' +
        '<div class="read-row"><span>COMBAT FIT</span><div class="rmeter"><i style="width:' + (hired.length ? Math.round(fitCount / hired.length * 100) : 0) + '%"></i></div><span class="mono">' + fitCount + '/' + hired.length + '</span></div>' +
        '<div class="read-row"><span>WOUNDED</span><div class="rmeter"><i class="' + (hurtCount ? 'red' : '') + '" style="width:' + (hired.length ? Math.round(hurtCount / hired.length * 100) : 0) + '%"></i></div><span class="mono">' + hurtCount + '/' + hired.length + '</span></div>' +
        '<div class="read-row"><span>AVG FATIGUE</span><div class="rmeter"><i style="width:' + avgFat + '%" class="' + (avgFat > 60 ? 'red' : '') + '"></i></div><span class="mono">' + avgFat + '%</span></div>' +
      '</div>';

    const cands = state.operatives.filter(o => o.hired === false);
    $('#perCtxRecruit').innerHTML =
      '<div class="ctx-sec-head" style="margin-top:2px">RECRUITMENT POOL <span class="sec-count">' + cands.length + ' AVAILABLE</span></div>' +
      (cands.length ? '<div class="rc-list">' + cands.map(c =>
        '<div class="rc-card">' +
          '<span class="rc-port"><img src="' + c.img + '" alt=""></span>' +
          '<div class="rc-main"><b>' + esc(c.name) + '</b><small>' + esc(c.role) + '</small>' +
            '<div class="rc-meta"><span>FEE ' + fmtC(c.fee) + '</span><span>' + fmtC(c.wage) + '/DAY</span></div></div>' +
          '<button class="ctx-hire-btn" data-hire="' + c.id + '"' + (state.funds < c.fee ? ' disabled' : '') + '>HIRE</button>' +
        '</div>').join('') + '</div>' : '<p class="ctx-note">All candidates are under contract.</p>') +
      '<div class="ctx-rule"></div>' +
      '<div class="ctx-sec-head">SIGNING POLICY</div>' +
      '<p class="ctx-note">Signing fees are paid once. New hires join the roster and can deploy in 03 PREPARE.</p>';
  }

  function setPerCtxTab(name) {
    $$('.ctx-set-personnel .ctx-tab').forEach(b => b.classList.toggle('is-active', b.dataset.ctab === name));
    $$('.ctx-set-personnel .ctx-pane').forEach(p => p.classList.toggle('is-active', p.dataset.cpane === name));
  }
  function showTraitDetail(idx) {
    const op = currentPerOp();
    const tr = activeTraits(op)[idx];
    const host = $('#perTraitDetail');
    if (tr && host) host.innerHTML = '<b>' + esc(tr.name) + ' · ' + esc(tr.eff) + '</b> ' + esc(tr.desc);
  }

  function selectOperative(id) {
    if (!state.operatives.some(o => o.id === id)) return;
    state.personnelSel = id;
    state.equipSlot = null;
    state.traitSel = 0;
    paintPersonnel();
  }
  function openEquipDrawer(slotId) {
    const op = currentPerOp();
    if (op.hired === false) { toast('HIRE OPERATIVE TO ASSIGN EQUIPMENT'); return; }
    state.equipSlot = state.equipSlot === slotId ? null : slotId;
    paintPersonnel();
  }
  function pickEquip(slotId, itemId) {
    const op = currentPerOp();
    if (op.hired === false) { toast('HIRE OPERATIVE TO ASSIGN EQUIPMENT'); return; }
    const val = (itemId === '__none' || !itemId) ? null : (itemBySlot(slotId, itemId) ? itemId : null);
    op.gear[slotId] = val;
    const lead = isLeadOp(op);
    if (lead) {
      if (slotId === 'primary') state.prep.weapon = val;
      else if (slotId === 'armor') state.prep.armor = val;
      else if (slotId === 'utility') state.prep.utilities = val ? [val] : [];
    }
    state.equipSlot = null;
    paintPersonnel();
    paintPrepare();
    const it = val ? itemBySlot(slotId, val) : null;
    const label = slotDef(slotId) ? slotDef(slotId).label : slotId;
    toast(it ? ('EQUIPPED — ' + it.name + (lead ? ' · SYNCED TO 03 LOADOUT' : '')) : ('SLOT CLEARED — ' + label));
  }

  function doMedical() {
    const op = currentPerOp();
    if (op.hired === false) { toast('HIRE OPERATIVE FIRST'); return; }
    if (op.hp >= op.maxHp) { toast('ALREADY FIT FOR DUTY'); return; }
    const cost = medicalCostOf(op);
    if (state.funds < cost) { toast('INSUFFICIENT FUNDS FOR MEDICAL'); return; }
    const from = op.hp;
    const medLv = facLv('medbay');
    const rec = medbayRecovery();
    state.funds -= cost;
    op.hp = op.maxHp;
    op.fatigue = Math.max(0, op.fatigue - rec);
    op.training = null;
    op.status = 'Healthy'; op.stCls = 'st-green';
    op.record = op.record || [];
    op.record.unshift({ day: 'DAY ' + state.day, time: nowStamp().slice(0, 5), opId: 'MED', title: 'FIELD HOSPITAL · MEDICAL', outcome: 'CLEARED', hp: from + '→' + op.hp, delta: op.hp - from, note: 'Full treatment · −' + fmtM(cost) + (medLv ? ' · MEDBAY ' + facRoman(medLv) + ' −' + (15 * medLv) + '%' : '') + (state.research.r_fieldmed ? ' · PROTOCOL' : '') });
    finLog('EXPENSE', 'MEDICAL', 'TREATMENT · ' + op.name, cost);
    recalcReadiness();
    paintTopbar(); paintHQ(); paintPrepare(); paintPersonnel();
    toast('MEDICAL COMPLETE — ' + op.name + ' HP ' + from + '→' + op.hp + ' · ' + fmtM(cost) + (medLv ? ' · MEDBAY ' + facRoman(medLv) : ''));
  }

  function doRest() {
    const op = currentPerOp();
    if (op.hired === false) { toast('HIRE OPERATIVE FIRST'); return; }
    if (op.fatigue <= 5 && !op.training) { toast('ALREADY RESTED'); return; }
    const from = op.fatigue;
    op.fatigue = Math.max(0, op.fatigue - 40);
    const hadTraining = op.training;
    if (op.training) {
      op.training = null;
      if (op.status === 'Training') { op.status = op.hp >= 75 ? 'Healthy' : 'Resting'; op.stCls = op.hp >= 75 ? 'st-green' : 'st-cyan'; }
    }
    op.record = op.record || [];
    op.record.unshift({ day: 'DAY ' + state.day, time: nowStamp().slice(0, 5), opId: 'RST', title: hadTraining ? 'REST · CLEARED TRAINING' : 'REST & RECOVERY', outcome: 'READY', hp: op.hp + '→' + op.hp, delta: 0, note: 'Fatigue ' + from + '→' + op.fatigue + (hadTraining ? ' · training cleared' : '') });
    paintHQ(); paintPrepare(); paintPersonnel();
    toast('REST COMPLETE — ' + op.name + ' FATIGUE ' + from + '→' + op.fatigue);
  }

  function doTraining() {
    const op = currentPerOp();
    if (op.hired === false) { toast('HIRE OPERATIVE FIRST'); return; }
    if (op.training) { toast('ALREADY IN TRAINING — REST FIRST'); return; }
    const prog = TRAINING_PROGRAMS.find(p => p.id === state.trainingSel) || TRAINING_PROGRAMS[0];
    if (state.funds < prog.cost) { toast('INSUFFICIENT FUNDS FOR TRAINING'); return; }
    state.funds -= prog.cost;
    finLog('EXPENSE', 'TRAINING', 'TRAINING · ' + prog.name + ' · ' + op.name, prog.cost);
    const before = op.skills[prog.skill] || 0;
    op.skills[prog.skill] = Math.min(100, before + prog.gain);
    const gained = op.skills[prog.skill] - before;
    op.fatigue = Math.min(100, op.fatigue + prog.fatigue);
    op.training = prog.name;
    op.status = 'Training'; op.stCls = 'st-cyan';
    op.record = op.record || [];
    op.record.unshift({ day: 'DAY ' + state.day, time: nowStamp().slice(0, 5), opId: 'TRN', title: 'TRAINING · ' + prog.name, outcome: 'TRAINING', hp: op.hp + '→' + op.hp, delta: 0, note: '+' + gained + ' ' + prog.skill.toUpperCase() + ' · FAT +' + prog.fatigue });
    recalcReadiness();
    paintTopbar(); paintHQ(); paintPrepare(); paintPersonnel();
    toast('TRAINING STARTED — ' + op.name + ' · ' + prog.name + ' · ' + prog.skill.toUpperCase() + ' +' + gained);
  }

  function hireOperative(id, feeOverride) {
    const op = state.operatives.find(o => o.id === id);
    if (!op || op.hired !== false) return;
    /* 13th pass — optional signing-fee override (PANOPTYCA RECRUIT CMD LV discount); default = op.fee */
    const signingFee = (typeof feeOverride === 'number' && isFinite(feeOverride) && feeOverride >= 0) ? feeOverride : op.fee;
    if (state.funds < signingFee) { toast('INSUFFICIENT FUNDS FOR SIGNING FEE'); return; }
    state.funds -= signingFee;
    finLog('EXPENSE', 'HIRING', 'SIGNING FEE · ' + op.name, signingFee);
    op.hired = true;
    op.hiredDay = state.day;
    op.status = 'Healthy'; op.stCls = 'st-green';
    op.training = null;
    op.record = op.record || [];
    op.record.unshift({ day: 'DAY ' + state.day, time: nowStamp().slice(0, 5), opId: 'SIGN', title: 'CONTRACT SIGNED · BLACKLINE', outcome: 'SIGNED', hp: op.hp + '→' + op.hp, delta: 0, note: 'Signing fee −' + fmtM(signingFee) });
    state.notifications = [{ icon: 'i-personnel', text: 'New hire — ' + op.name, time: 'now' }].concat(state.notifications).slice(0, 5);
    recalcReadiness();
    state.equipSlot = null;
    paintTopbar(); paintHQ(); paintPrepare(); paintPersonnel();
    toast('HIRED — ' + op.name + ' · ' + fmtM(signingFee) + ' SIGNING FEE');
  }

  function openPersonnel(opId) {
    if (state.screen === 'debrief' && state.lastMission && !state.lastMission.returnedToHq) applyReturnState();
    if (opId) state.personnelSel = opId;
    state.equipSlot = null;
    state.traitSel = 0;
    showScreen('personnel');
    paintPersonnel();
  }

  /* ══════════════════════════════════════════════════════════
     07 INVENTORY & WORKSHOP · 08 MARKET & PROCUREMENT
     shared inventory / upgrade / mod / craft / gear-set / market model
     ══════════════════════════════════════════════════════════ */
  function itemRecord(id) { return GEAR_INDEX[id] || null; }
  function invRoman(lv) { return ['I', 'II', 'III'][lv] || 'I'; }
  function invCatIcon(cat) {
    return ({ WEAPONS: 'i-reticle', ARMOR: 'i-shield', SIDEARMS: 'i-target', RIGS: 'i-crate', OPTICS: 'i-intel', UTILITY: 'i-bolt', SALVAGE: 'i-bag' })[cat] || 'i-inventory';
  }
  function primarySkillOf(item) {
    let best = 'carry', bv = -Infinity;
    Object.keys(item.skill || {}).forEach(function (k) { if (item.skill[k] > bv) { bv = item.skill[k]; best = k; } });
    return best;
  }
  function upgradeCost(key, curLv) {
    const base = ITEM_BASE[key] || 500;
    return { parts: curLv === 0 ? 6 : 12, funds: Math.round(base * (curLv === 0 ? 0.20 : 0.35) / 5) * 5 };
  }
  function modCost(key) {
    return { parts: 4, funds: Math.round(ITEM_BASE[key] * 0.08 / 5) * 5 };
  }
  function effectiveItem(id) {
    const rec = GEAR_INDEX[id]; if (!rec) return null;
    const it = rec.item, lv = state.upgrades[id] || 0, mod = state.mods[id] || null;
    const skill = Object.assign({}, it.skill || {});
    const prim = primarySkillOf(it);
    if (lv) skill[prim] = (skill[prim] || 0) + 2 * lv;
    if (mod === 'tune') skill[prim] = (skill[prim] || 0) + 2;
    else if (mod === 'ghost') { skill.stealth = (skill.stealth || 0) + 1; skill.carry = (skill.carry || 0) + 1; }
    const out = Object.assign({}, it, { skill: skill, lv: lv, mod: mod, prim: prim });
    if (it.power != null) out.power = it.power + lv;
    if (it.protection != null) out.protection = it.protection + lv;
    if (it.prot != null) out.prot = it.prot + lv;
    if (id === 'medkit') out.heal = 40 + 10 * lv;
    if (id === 'jammer') out.jamStealth = 3 + lv;
    return out;
  }
  function effItemBySlot(slotId, itemId) {
    if (!itemId) return null;
    const it = itemBySlot(slotId, itemId);
    return it ? effectiveItem(it.id) : null;
  }
  function invQty(key) { return state.inventory[key] || 0; }
  function equippedOps(key) {
    return hiredOps().filter(function (o) { return o.gear && Object.keys(o.gear).some(function (s) { return o.gear[s] === key; }); });
  }
  function equippedCount(key) { return equippedOps(key).length; }
  function availableQty(key) { return Math.max(0, invQty(key) - equippedCount(key)); }
  function salvageQty() { return Object.keys(state.salvage).reduce(function (s, k) { return s + state.salvage[k].qty; }, 0); }
  function storageUsed() { return Object.keys(state.inventory).reduce(function (s, k) { return s + state.inventory[k]; }, 0) + salvageQty(); }
  function storageFree() { return Math.max(0, state.invCapacity - storageUsed()); }
  function partsYield(s) { return 3 + Math.floor((s.value || 500) / 800); }
  function upgFxText(id) {
    const it = GEAR_INDEX[id].item, prim = primarySkillOf(it);
    const out = [];
    if (it.power != null) out.push('+1 POWER');
    if (it.protection != null) out.push('+1 PROTECTION');
    if (it.prot != null) out.push('+1 PROT');
    out.push(prim.toUpperCase() + ' +2');
    if (id === 'medkit') out.push('HEAL +10 HP');
    if (id === 'jammer') out.push('STEALTH +1');
    return out.join(' · ');
  }

  function doUpgrade(key) {
    const rec = GEAR_INDEX[key]; if (!rec) return false;
    const lv = state.upgrades[key] || 0;
    if (lv >= UPG_MAX) { toast('ALREADY AT MAX TIER — ' + rec.item.name); return false; }
    const c = upgradeCost(key, lv);
    if (state.parts < c.parts) { toast('NOT ENOUGH PARTS — NEED ' + c.parts); return false; }
    if (state.funds < c.funds) { toast('INSUFFICIENT FUNDS — NEED ' + fmtM(c.funds)); return false; }
    state.parts -= c.parts; state.funds -= c.funds;
    finLog('EXPENSE', 'GEAR', 'GEAR UPGRADE · ' + rec.item.name + ' MK ' + invRoman(lv + 1), c.funds);
    state.upgrades[key] = lv + 1;
    finishGearChange();
    toast('UPGRADED — ' + rec.item.name + ' · MK ' + invRoman(lv + 1) + ' · −' + c.parts + ' PARTS · −' + fmtM(c.funds));
    return true;
  }
  function doInstallMod(key, modId) {
    const rec = GEAR_INDEX[key]; if (!rec || !MOD_DEFS[modId]) return false;
    if ((state.mods[key] || null) === modId) { toast('MOD ALREADY INSTALLED'); return false; }
    const c = modCost(key);
    if (state.parts < c.parts) { toast('NOT ENOUGH PARTS — NEED ' + c.parts); return false; }
    if (state.funds < c.funds) { toast('INSUFFICIENT FUNDS — NEED ' + fmtM(c.funds)); return false; }
    state.parts -= c.parts; state.funds -= c.funds;
    finLog('EXPENSE', 'GEAR', 'WEAPON MOD · ' + rec.item.name + ' · ' + MOD_DEFS[modId].name, c.funds);
    state.mods[key] = modId;
    finishGearChange();
    toast('MOD INSTALLED — ' + rec.item.name + ' · ' + MOD_DEFS[modId].name);
    return true;
  }
  function doCraft(recipeId) {
    const r = CRAFT_RECIPES.find(function (x) { return x.id === recipeId; }); if (!r) return false;
    if (storageFree() < 1) { toast('STORAGE FULL — ' + state.invCapacity + ' / ' + state.invCapacity); return false; }
    const cFunds = craftFunds(r);
    if (state.parts < r.parts) { toast('NOT ENOUGH PARTS — NEED ' + r.parts); return false; }
    if (state.funds < cFunds) { toast('INSUFFICIENT FUNDS — NEED ' + fmtM(cFunds)); return false; }
    state.parts -= r.parts; state.funds -= cFunds;
    finLog('EXPENSE', 'GEAR', 'CRAFT · ' + r.name, cFunds);
    state.inventory[r.id] = (state.inventory[r.id] || 0) + 1;
    finishGearChange();
    toast('CRAFTED — ' + r.name + ' · −' + r.parts + ' PARTS · −' + fmtM(cFunds));
    return true;
  }
  function doDismantle(salvKey) {
    const s = state.salvage[salvKey]; if (!s || s.qty <= 0) return false;
    const p = partsYield(s);
    s.qty -= 1; const emptied = s.qty <= 0;
    if (emptied) delete state.salvage[salvKey];
    state.parts += p;
    if (emptied && state.invSel === 'salv:' + salvKey) state.invSel = 'carbine';
    finishGearChange();
    toast('DISMANTLED — ' + s.name + ' · +' + p + ' PARTS');
    return true;
  }
  function finishGearChange() {
    paintTopbar();
    paintHQ();
    paintPrepare();
    if (state.screen === 'inventory') paintInventory();
    if (state.screen === 'market') paintMarket();
  }

  /* ── gear sets ───────────────────────────────────────────── */
  function currentKitMatches(s) {
    const P = state.prep;
    if (P.weapon !== s.weapon || P.armor !== s.armor) return false;
    if (P.utilities.length !== s.utilities.length) return false;
    return s.utilities.every(function (u) { return P.utilities.indexOf(u) >= 0; });
  }
  function allGearSets() {
    const list = GEAR_SET_PRESETS.map(function (s) {
      return { id: s.id, name: s.name, tag: s.tag, weapon: s.weapon, armor: s.armor, utilities: s.utilities.slice(), custom: false };
    });
    if (state.gearSets.custom) list.push({ id: 'custom', name: 'CUSTOM KIT', tag: state.gearSets.custom.tag, weapon: state.gearSets.custom.weapon, armor: state.gearSets.custom.armor, utilities: state.gearSets.custom.utilities.slice(), custom: true });
    return list;
  }
  function applyGearSet(id) {
    let s = GEAR_SET_PRESETS.find(function (x) { return x.id === id; });
    if (id === 'custom' && state.gearSets.custom) s = Object.assign({ id: 'custom', name: 'CUSTOM KIT' }, state.gearSets.custom);
    if (!s) return false;
    const P = state.prep;
    P.weapon = s.weapon; P.armor = s.armor; P.utilities = s.utilities.slice();
    syncPrepToLeadGear();
    finishGearChange();
    toast('GEAR SET APPLIED — ' + s.name + ' → LEAD KIT');
    return true;
  }
  function saveGearSet() {
    const P = state.prep;
    const nm = function (id) { return GEAR_INDEX[id] ? GEAR_INDEX[id].item.name.split(' ')[0] : String(id).toUpperCase(); };
    state.gearSets.custom = {
      weapon: P.weapon, armor: P.armor, utilities: P.utilities.slice(),
      tag: [P.weapon ? nm(P.weapon) : 'NONE', P.armor ? nm(P.armor) : 'NONE'].concat(P.utilities.map(nm)).join(' · ')
    };
    if (state.screen === 'inventory') paintInventory();
    toast('GEAR SET SAVED — CUSTOM KIT');
    return true;
  }

  /* ── 07 INVENTORY painters ───────────────────────────────── */
  function invListKeys() {
    const cat = state.invCat;
    let keys = [];
    if (cat === 'SALVAGE') {
      keys = Object.keys(state.salvage).filter(function (k) { return state.salvage[k].qty > 0; }).map(function (k) { return 'salv:' + k; });
    } else if (cat === 'ALL') {
      keys = GEAR_CAT_ORDER.reduce(function (acc, c) { return acc.concat(Object.keys(GEAR_INDEX).filter(function (k) { return GEAR_INDEX[k].cat === c; })); }, []);
      Object.keys(state.salvage).forEach(function (k) { if (state.salvage[k].qty > 0) keys.push('salv:' + k); });
    } else {
      keys = Object.keys(GEAR_INDEX).filter(function (k) { return GEAR_INDEX[k].cat === cat; });
    }
    return keys;
  }
  function ensureInvSelection(force) {
    const list = invListKeys();
    if (!list.length) { state.invSel = null; return; }
    if (force || list.indexOf(state.invSel) < 0) state.invSel = list[0];
  }
  function invSelIsSalvage() { return typeof state.invSel === 'string' && state.invSel.indexOf('salv:') === 0; }
  function invSelSalvageKey() { return invSelIsSalvage() ? state.invSel.slice(5) : null; }

  function paintInvCats() {
    const host = $('#invCats'); if (!host) return;
    const all = invListKeys;
    const counts = {};
    counts.ALL = GEAR_CAT_ORDER.reduce(function (s, c) { return s + Object.keys(GEAR_INDEX).filter(function (k) { return GEAR_INDEX[k].cat === c; }).length; }, 0) + Object.keys(state.salvage).filter(function (k) { return state.salvage[k].qty > 0; }).length;
    GEAR_CAT_ORDER.forEach(function (c) { counts[c] = Object.keys(GEAR_INDEX).filter(function (k) { return GEAR_INDEX[k].cat === c; }).length; });
    counts.SALVAGE = Object.keys(state.salvage).filter(function (k) { return state.salvage[k].qty > 0; }).length;
    host.innerHTML = INV_CATS.map(function (c) {
      const on = state.invCat === c.id;
      return '<button class="inv-cat' + (on ? ' is-active' : '') + '" role="tab" aria-selected="' + on + '" data-inv-cat="' + c.id + '">' +
        '<svg class="ic"><use href="#' + c.icon + '"/></svg><span>' + c.label + '</span><em>' + counts[c.id] + '</em></button>';
    }).join('');
    void all;
  }

  function paintInvList() {
    const host = $('#invItems'); if (!host) return;
    const keys = invListKeys();
    $('#invListCount').textContent = keys.length + (keys.length === 1 ? ' ITEM' : ' ITEMS');
    if (!keys.length) {
      host.innerHTML = '<div class="inv-empty"><b>NO SALVAGE IN STOCK</b><span>Complete an operation and return to HQ — recovered items are logged here as salvage.</span></div>';
      return;
    }
    host.innerHTML = keys.map(function (key) {
      const sel = key === state.invSel;
      if (key.indexOf('salv:') === 0) {
        const s = state.salvage[key.slice(5)];
        return '<button class="inv-item inv-item-salv' + (sel ? ' is-sel' : '') + '" data-inv-item="' + key + '" aria-pressed="' + sel + '">' +
          '<span class="iv-art iv-art-salv"><svg class="ic"><use href="#i-bag"/></svg></span>' +
          '<span class="iv-main">' +
            '<span class="iv-top"><span class="iv-cls">SALVAGE · SCRAP</span></span>' +
            '<span class="iv-name">' + esc(s.name) + '</span>' +
            '<span class="iv-meta"><span class="iv-qty">×' + s.qty + '</span><span class="iv-eq">' + fmtC(s.value) + ' EA</span></span>' +
          '</span>' +
        '</button>';
      }
      const rec = GEAR_INDEX[key], it = effectiveItem(key);
      const qty = invQty(key), eq = equippedCount(key);
      return '<button class="inv-item' + (sel ? ' is-sel' : '') + '" data-inv-item="' + key + '" aria-pressed="' + sel + '">' +
        '<span class="iv-art"><img src="' + rec.item.img + '" alt=""></span>' +
        '<span class="iv-main">' +
          '<span class="iv-top"><span class="iv-cls">' + esc(rec.item.cls || rec.cat) + '</span><span class="iv-mk' + (it.lv ? ' is-up' : '') + '">MK ' + invRoman(it.lv) + '</span></span>' +
          '<span class="iv-name">' + esc(rec.item.name) + '</span>' +
          '<span class="iv-meta"><span class="iv-qty">×' + qty + '</span><span class="iv-eq' + (eq ? ' is-on' : '') + '">' + eq + ' EQUIPPED</span></span>' +
        '</span>' +
      '</button>';
    }).join('');
  }

  function paintInvDetail() {
    const host = $('#invDetail'); if (!host) return;
    if (!state.invSel) {
      host.innerHTML = '<div class="inv-d-empty"><b>NO ITEM SELECTED</b><span>Pick an item from the inventory list.</span></div>';
      return;
    }
    if (invSelIsSalvage()) { paintInvSalvageDetail(host); return; }
    const id = state.invSel, rec = GEAR_INDEX[id]; if (!rec) { host.innerHTML = ''; return; }
    const it = effectiveItem(id), base = rec.item, lv = it.lv;
    const owned = invQty(id), eq = equippedCount(id), free = availableQty(id);
    const eqOps = equippedOps(id);
    const next = lv < UPG_MAX ? upgradeCost(id, lv) : null;
    const canUpg = next && state.parts >= next.parts && state.funds >= next.funds;
    const mCost = modCost(id), canMod = state.parts >= mCost.parts && state.funds >= mCost.funds;

    const cells = [];
    if (base.power != null) cells.push(['POWER', '+' + it.power, lv ? '+' + lv : '']);
    if (base.protection != null) cells.push(['PROTECTION', String(it.protection), lv ? '+' + lv : '']);
    if (base.prot != null) cells.push(['PROT', '+' + it.prot, lv ? '+' + lv : '']);
    if (base.stealth != null) cells.push(['STEALTH', (it.stealth > 0 ? '+' : '') + it.stealth, '']);
    cells.push(['WEIGHT', it.weight.toFixed(1) + ' KG', '']);
    SKILL_DEFS.forEach(function (sk) {
      if (it.skill && it.skill[sk.key] != null) {
        const b = base.skill[sk.key] || 0, d = it.skill[sk.key] - b;
        cells.push([sk.label, (it.skill[sk.key] > 0 ? '+' : '') + it.skill[sk.key], d ? (d > 0 ? '+' + d : String(d)) : '']);
      }
    });
    const statsHtml = cells.map(function (c) {
      return '<div class="inv-stat"><span class="is-l">' + c[0] + '</span><b class="is-v">' + c[1] + '</b>' + (c[2] ? '<em>' + c[2] + '</em>' : '') + '</div>';
    }).join('');

    const tiersHtml = [0, 1, 2].map(function (i) {
      return '<span class="inv-tier' + (i <= lv ? ' is-on' : '') + (i === lv ? ' is-cur' : '') + '">MK ' + invRoman(i) + '</span>';
    }).join('<i class="inv-tier-arrow"></i>');

    const modsHtml = Object.keys(MOD_DEFS).map(function (mid) {
      const md = MOD_DEFS[mid], installed = (state.mods[id] || null) === mid;
      return '<div class="inv-mod' + (installed ? ' is-on' : '') + '">' +
        '<div class="im-main"><b>' + md.name + '</b><small>' + md.eff + '</small></div>' +
        (installed
          ? '<span class="inv-mod-on">INSTALLED</span>'
          : '<button class="inv-btn inv-mod-btn" data-inv-mod="' + mid + '"' + (canMod ? '' : ' disabled') + '>' + mCost.parts + ' PARTS · ' + fmtC(mCost.funds) + '</button>') +
      '</div>';
    }).join('');

    const leadId = state.prep.squad[0];
    const eqHtml = eqOps.length
      ? '<ul class="inv-eq-list">' + eqOps.map(function (o) {
          const slot = Object.keys(o.gear).find(function (s) { return o.gear[s] === id; });
          const sd = slotDef(slot);
          return '<li class="inv-eq-row"><span class="inv-eq-port"><img src="' + o.img + '" alt=""></span>' +
            '<div class="inv-eq-main"><b>' + esc(o.name) + (o.id === leadId ? ' <i>LEAD</i>' : '') + '</b><small>' + esc(sd ? sd.label : 'GEAR') + ' · ' + esc(o.role) + '</small></div></li>';
        }).join('') + '</ul>'
      : '<div class="inv-empty-line">NOT EQUIPPED — ' + free + ' IN STORAGE</div>';

    host.innerHTML =
      '<div class="inv-d-head"><div class="cb-dh-l"><span class="cb-dh-ico"><svg class="ic"><use href="#' + invCatIcon(rec.cat) + '"/></svg></span><b>ITEM DETAILS</b></div><span class="cb-dh-code">' + esc(rec.cat) + ' · MK ' + invRoman(lv) + '</span></div>' +
      '<div class="inv-d-scroll">' +
        '<div class="inv-hero">' +
          '<div class="inv-hero-art"><img src="' + base.img + '" alt="' + esc(base.name) + '"></div>' +
          '<div class="inv-hero-info">' +
            '<span class="inv-hero-cls">' + esc(base.cls || rec.cat) + ' · ' + esc(rec.cat) + '</span>' +
            '<div class="inv-hero-name">' + esc(base.name) + '</div>' +
            '<div class="inv-hero-chips"><span class="inv-chip amber">MK ' + invRoman(lv) + '</span><span class="inv-chip">×' + owned + ' OWNED</span><span class="inv-chip' + (eq ? ' green' : '') + '">' + eq + ' EQUIPPED</span><span class="inv-chip">' + free + ' FREE</span></div>' +
            '<p class="inv-desc">' + esc(base.desc) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="inv-sec"><div class="inv-sec-head"><span>STATS</span><em>EFFECTIVE · UPGRADES &amp; MODS APPLIED</em></div><div class="inv-stats">' + statsHtml + '</div></div>' +
        '<div class="inv-sec">' +
          '<div class="inv-sec-head"><span>MODIFICATIONS &amp; UPGRADES</span><em>TIER ' + invRoman(lv) + ' / III</em></div>' +
          '<div class="inv-tiers">' + tiersHtml + '</div>' +
          (lv >= UPG_MAX
            ? '<div class="inv-max">MAX TIER — ' + esc(base.name) + ' FULLY UPGRADED</div>'
            : '<div class="inv-upg-row"><div class="inv-upg-fx"><b>MK ' + invRoman(lv + 1) + '</b><span>' + esc(upgFxText(id)) + '</span></div>' +
              '<button class="inv-btn inv-upg-btn" id="invUpgradeBtn" data-inv-act="upgrade"' + (canUpg ? '' : ' disabled') + '>UPGRADE · ' + next.parts + ' PARTS + ' + fmtC(next.funds) + '</button></div>') +
          '<div class="inv-mods">' + modsHtml + '</div>' +
        '</div>' +
        '<div class="inv-sec"><div class="inv-sec-head"><span>EQUIPPED BY</span><em>' + eqOps.length + ' UNIT' + (eqOps.length === 1 ? '' : 'S') + ' · ' + (base.cost ? 'FIELD FEE ' + fmtM(base.cost) + ' / DEPLOY' : 'NO FIELD FEE') + '</em></div>' + eqHtml + '</div>' +
      '</div>' +
      '<div class="inv-actions"><button class="inv-btn inv-link-btn" data-inv-act="market">VIEW ON MARKET →</button><span class="inv-act-note">' + (eq ? 'SERVING IN ' + eq + ' KIT' + (eq > 1 ? 'S' : '') : free + ' READY IN STORAGE') + '</span></div>';
  }

  function paintInvSalvageDetail(host) {
    const key = invSelSalvageKey(), s = state.salvage[key];
    if (!s) { host.innerHTML = ''; return; }
    const p = partsYield(s);
    host.innerHTML =
      '<div class="inv-d-head"><div class="cb-dh-l"><span class="cb-dh-ico"><svg class="ic"><use href="#i-bag"/></svg></span><b>SALVAGE DETAILS</b></div><span class="cb-dh-code">SALVAGE · SCRAP</span></div>' +
      '<div class="inv-d-scroll">' +
        '<div class="inv-hero">' +
          '<div class="inv-hero-art inv-art-salv"><svg class="ic"><use href="#i-bag"/></svg></div>' +
          '<div class="inv-hero-info">' +
            '<span class="inv-hero-cls">RECOVERED SALVAGE · FIELD LOOT</span>' +
            '<div class="inv-hero-name">' + esc(s.name) + '</div>' +
            '<div class="inv-hero-chips"><span class="inv-chip">×' + s.qty + ' OWNED</span><span class="inv-chip amber">' + fmtC(s.value) + ' SCRAP VALUE</span><span class="inv-chip green">+' + p + ' PARTS</span></div>' +
            '<p class="inv-desc">Recovered on a BLACKLINE operation and logged as salvage. Sell it to a buyer on the market for scrap value, or dismantle it in the workshop for parts.</p>' +
          '</div>' +
        '</div>' +
        '<div class="inv-sec"><div class="inv-sec-head"><span>SALVAGE OPTIONS</span><em>1 UNIT CONSUMED PER ACTION</em></div>' +
          '<div class="inv-salv-actions">' +
            '<button class="inv-btn inv-dism-btn" data-inv-dismantle="' + key + '">DISMANTLE → +' + p + ' PARTS</button>' +
            '<button class="inv-btn inv-link-btn" data-inv-act="market">SELL ON MARKET →</button>' +
          '</div>' +
          '<p class="inv-desc inv-note">Dismantling feeds WORKSHOP crafting and upgrades. Selling is handled by the Greyhook salvage buyer in 08 MARKET.</p>' +
        '</div>' +
      '</div>' +
      '<div class="inv-actions"><span class="inv-act-note">SALVAGE · NO UPGRADE PATH</span></div>';
  }

  function paintInvStorage() {
    const host = $('#invStorage'); if (!host) return;
    const used = storageUsed(), cap = state.invCapacity, pct = clamp(Math.round(used / cap * 100), 0, 100);
    host.innerHTML =
      '<div class="inv-st-head"><span>STORAGE</span><em>' + used + ' / ' + cap + ' UNITS</em></div>' +
      '<div class="inv-st-bar"><i class="' + (pct > 85 ? 'warn' : '') + '" style="width:' + pct + '%"></i></div>' +
      '<div class="inv-st-foot"><span>PARTS <b class="amber">' + state.parts + '</b></span><span>SALVAGE <b>' + salvageQty() + '</b></span><span>FUNDS <b class="mono">' + fmtC(state.funds) + '</b></span></div>';
  }
  function paintInvRecipes() {
    const host = $('#invRecipes'); if (!host) return;
    $('#invRecipeCount').textContent = CRAFT_RECIPES.length + ' RECIPES';
    host.innerHTML = CRAFT_RECIPES.map(function (r) {
      const rec = GEAR_INDEX[r.id];
      const cf = craftFunds(r);
      const okParts = state.parts >= r.parts, okFunds = state.funds >= cf, okCap = storageFree() >= 1;
      const can = okParts && okFunds && okCap;
      return '<div class="inv-recipe' + (can ? '' : ' is-off') + '">' +
        '<span class="ir-art"><img src="' + rec.item.img + '" alt=""></span>' +
        '<div class="ir-main"><b>' + r.name + '</b><small><i class="' + (okParts ? 'p' : 'p bad') + '">' + r.parts + ' PARTS</i> · ' + fmtC(cf) + '</small></div>' +
        '<button class="inv-btn inv-craft-btn" data-inv-craft="' + r.id + '"' + (can ? '' : ' disabled') + '>CRAFT</button>' +
      '</div>';
    }).join('');
  }
  function paintInvSets() {
    const host = $('#invSets'); if (!host) return;
    const sets = allGearSets();
    $('#invSetsMeta').textContent = GEAR_SET_PRESETS.length + ' PRESETS' + (state.gearSets.custom ? ' + CUSTOM' : '');
    let html = sets.map(function (s) {
      const active = currentKitMatches(s);
      return '<div class="inv-set' + (active ? ' is-active' : '') + (s.custom ? ' is-custom' : '') + '">' +
        '<div class="is-main"><b>' + esc(s.name) + '</b><small>' + esc(s.tag) + '</small></div>' +
        (active ? '<span class="inv-set-on">ACTIVE</span>' : '<button class="inv-btn inv-set-btn" data-inv-set="' + s.id + '">APPLY</button>') +
      '</div>';
    }).join('');
    if (!state.gearSets.custom) {
      html += '<div class="inv-set is-empty-set"><div class="is-main"><b>CUSTOM KIT</b><small>NO SAVED PRESET</small></div><button class="inv-btn inv-set-btn" data-inv-save="1">SAVE CURRENT</button></div>';
    } else {
      html += '<div class="inv-set-foot"><button class="inv-btn inv-set-save-btn" data-inv-save="1">OVERWRITE CUSTOM · SAVE CURRENT KIT</button></div>';
    }
    host.innerHTML = html;
  }
  function paintInventoryDock() {
    const el = $('#invDockInfo'); if (!el) return;
    el.textContent = 'STOCK ' + storageUsed() + '/' + state.invCapacity + ' · PARTS ' + state.parts;
  }
  function paintInvCtx() {
    const itemHost = $('#invCtxItem'); if (!itemHost) return;
    if (!state.invSel) { itemHost.innerHTML = '<p class="ctx-note" style="margin-top:4px">No item selected.</p>'; }
    else if (invSelIsSalvage()) {
      const s = state.salvage[invSelSalvageKey()];
      if (s) itemHost.innerHTML =
        '<div class="ctx-sec-head" style="margin-top:2px">SELECTED SALVAGE <span class="sec-count">SALVAGE</span></div>' +
        '<div class="icx-hero"><span class="icx-ico"><svg class="ic"><use href="#i-bag"/></svg></span><div><b>' + esc(s.name) + '</b><small>RECOVERED · FIELD LOOT</small></div></div>' +
        '<dl class="kv">' +
          '<div class="kv-row"><dt>QUANTITY</dt><dd class="mono">×' + s.qty + '</dd></div>' +
          '<div class="kv-row"><dt>SCRAP VALUE</dt><dd class="mono v-amber">' + fmtC(s.value) + '</dd></div>' +
          '<div class="kv-row"><dt>PARTS YIELD</dt><dd class="mono">+' + partsYield(s) + '</dd></div>' +
          '<div class="kv-row"><dt>BUYER</dt><dd>GREYHOOK</dd></div>' +
        '</dl>' +
        '<div class="ctx-rule"></div>' +
        '<p class="ctx-note">Dismantle for parts in the workshop, or open 08 MARKET to sell to the Greyhook salvage buyer.</p>' +
        '<div class="ctx-spacer"></div>' +
        '<div class="ctx-stage"><div class="ctx-stage-head"><span>SALVAGE SOURCE</span><span class="mono">05 → 07</span></div><p class="ctx-note">Loot recovered in 05 DEBRIEF is paid out and logged here when you return to HQ.</p></div>';
    } else {
      const id = state.invSel, rec = GEAR_INDEX[id], it = effectiveItem(id);
      const eqOps = equippedOps(id);
      itemHost.innerHTML =
        '<div class="ctx-sec-head" style="margin-top:2px">SELECTED ITEM <span class="sec-count">' + esc(rec.cat) + '</span></div>' +
        '<div class="icx-thumb"><img src="' + rec.item.img + '" alt="' + esc(rec.item.name) + '"><span class="icx-tag">MK ' + invRoman(it.lv) + '</span></div>' +
        '<div class="icx-title">' + esc(rec.item.name) + '</div>' +
        '<div class="icx-sub">' + esc(rec.item.cls || rec.cat) + '</div>' +
        '<div class="ctx-rule"></div>' +
        '<dl class="kv">' +
          '<div class="kv-row"><dt>OWNED</dt><dd class="mono">×' + invQty(id) + '</dd></div>' +
          '<div class="kv-row"><dt>EQUIPPED</dt><dd class="mono">' + eqOps.length + '</dd></div>' +
          '<div class="kv-row"><dt>FREE</dt><dd class="mono v-amber">' + availableQty(id) + '</dd></div>' +
          '<div class="kv-row"><dt>MARKET BASE</dt><dd class="mono">' + fmtC(ITEM_BASE[id]) + '</dd></div>' +
          '<div class="kv-row"><dt>MOD</dt><dd>' + (state.mods[id] ? esc(MOD_DEFS[state.mods[id]].name) : '—') + '</dd></div>' +
        '</dl>' +
        '<div class="ctx-rule"></div>' +
        '<div class="ctx-sec-head">UPGRADE PATH <span class="sec-count">' + (it.lv >= UPG_MAX ? 'MAX TIER' : 'MK ' + invRoman(it.lv) + ' → MK ' + invRoman(it.lv + 1)) + '</span></div>' +
        (it.lv >= UPG_MAX ? '<p class="ctx-note">Fully upgraded to MK III.</p>' : '<p class="ctx-note">Next: ' + esc(upgFxText(id)) + ' (' + upgradeCost(id, it.lv).parts + ' parts + ' + fmtC(upgradeCost(id, it.lv).funds) + ').</p>') +
        '<div class="ctx-spacer"></div>' +
        '<div class="ctx-stage"><div class="ctx-stage-head"><span>SHARED STATE</span><span class="mono">07 ↔ 03 ↔ 06</span></div><p class="ctx-note">Upgrades and mods apply live in 03 LOADOUT and 06.</p></div>';
    }

    const st = $('#invCtxStorage');
    if (st) {
      const cats = GEAR_CAT_ORDER.map(function (c) {
        const ids = Object.keys(GEAR_INDEX).filter(function (k) { return GEAR_INDEX[k].cat === c; });
        const q = ids.reduce(function (s, k) { return s + invQty(k); }, 0);
        const eq = ids.reduce(function (s, k) { return s + equippedCount(k); }, 0);
        return { label: c, q: q, eq: eq };
      });
      const shortList = Object.keys(GEAR_INDEX).filter(function (k) { return availableQty(k) === 0; });
      st.innerHTML =
        '<div class="ctx-sec-head" style="margin-top:2px">WAREHOUSE <span class="sec-count">' + storageUsed() + ' / ' + state.invCapacity + ' UNITS</span></div>' +
        '<div class="risk-bar icx-cap"><i style="width:' + clamp(Math.round(storageUsed() / state.invCapacity * 100), 0, 100) + '%"></i></div>' +
        '<ul class="icx-cats">' + cats.map(function (c) {
          return '<li><span>' + c.label + '</span><em class="mono">' + c.q + '</em><i class="mono">' + c.eq + ' EQ</i></li>';
        }).join('') +
          '<li class="is-salv"><span>SALVAGE</span><em class="mono">' + salvageQty() + '</em><i class="mono">SELLABLE</i></li>' +
        '</ul>' +
        '<div class="ctx-rule"></div>' +
        '<div class="ctx-sec-head">WORKSHOP STOCK</div>' +
        '<dl class="kv">' +
          '<div class="kv-row"><dt>PARTS</dt><dd class="mono v-amber">' + state.parts + '</dd></div>' +
          '<div class="kv-row"><dt>FREE SLOTS</dt><dd class="mono">' + storageFree() + '</dd></div>' +
          '<div class="kv-row"><dt>UPGRADED</dt><dd class="mono">' + Object.keys(state.upgrades).filter(function (k) { return state.upgrades[k] > 0; }).length + ' ITEMS</dd></div>' +
        '</dl>' +
        '<div class="ctx-rule"></div>' +
        '<div class="ctx-sec-head">OUT OF FREE STOCK <span class="sec-count">' + shortList.length + '</span></div>' +
        '<p class="ctx-note">' + (shortList.length ? shortList.slice(0, 5).map(function (k) { return GEAR_INDEX[k].item.name; }).join(', ') + (shortList.length > 5 ? ' …' : '') + ' — every owned copy is assigned. Buy more in 08 MARKET.' : 'Every item has at least one free copy in storage.') + '</p>' +
        '<div class="ctx-spacer"></div>' +
        '<div class="ctx-stage"><div class="ctx-stage-head"><span>CAPACITY RULE</span><span class="mono">' + state.invCapacity + ' MAX</span></div><p class="ctx-note">Craft or buy to add units; dismantle or sell to free space.</p></div>';
    }

    const se = $('#invCtxSets');
    if (se) {
      const P = state.prep;
      const nm = function (id) { return id && GEAR_INDEX[id] ? GEAR_INDEX[id].item.name : '—'; };
      se.innerHTML =
        '<div class="ctx-sec-head" style="margin-top:2px">CURRENT LEAD KIT <span class="sec-count">03 LOADOUT</span></div>' +
        '<dl class="kv">' +
          '<div class="kv-row"><dt>PRIMARY</dt><dd>' + esc(nm(P.weapon)) + '</dd></div>' +
          '<div class="kv-row"><dt>ARMOR</dt><dd>' + esc(nm(P.armor)) + '</dd></div>' +
          '<div class="kv-row"><dt>UTILITY</dt><dd>' + (P.utilities.length ? esc(P.utilities.map(nm).join(' + ')) : '—') + '</dd></div>' +
        '</dl>' +
        '<div class="ctx-rule"></div>' +
        '<div class="ctx-sec-head">GEAR SET PRESETS <span class="sec-count">' + GEAR_SET_PRESETS.length + ' PRESETS</span></div>' +
        '<ul class="icx-sets">' + GEAR_SET_PRESETS.map(function (s) {
          const active = currentKitMatches(s);
          return '<li class="' + (active ? 'is-on' : '') + '"><div><b>' + esc(s.name) + '</b><small>' + esc(s.tag) + '</small></div>' +
            (active ? '<em>ACTIVE</em>' : '<button class="ctx-mini-btn" data-inv-set="' + s.id + '">APPLY</button>') + '</li>';
        }).join('') + '</ul>' +
        '<p class="ctx-note">A full set replaces the lead’s PRIMARY, ARMOR, UTILITY — synced to 03 and 06.</p>' +
        '<div class="ctx-spacer"></div>' +
        '<div class="ctx-stage"><div class="ctx-stage-head"><span>CUSTOM KIT</span><span class="mono">' + (state.gearSets.custom ? 'SAVED' : 'EMPTY') + '</span></div><p class="ctx-note">' + (state.gearSets.custom ? 'Saved: ' + esc(state.gearSets.custom.tag) : 'Build a kit or apply a preset, then SAVE CURRENT KIT.') + '</p></div>';
    }
  }
  function setInvCtxTab(name) {
    $$('.ctx-set-inventory .ctx-tab').forEach(function (b) { b.classList.toggle('is-active', b.dataset.itab === name); });
    $$('.ctx-set-inventory .ctx-pane').forEach(function (p) { p.classList.toggle('is-active', p.dataset.ipane === name); });
  }

  function paintInventory() {
    ensureInvSelection();
    paintInvCats(); paintInvList(); paintInvDetail();
    paintInvStorage(); paintInvRecipes(); paintInvSets();
    paintInvCtx(); paintInventoryDock();
    const cc = $('#invCrumbCount');
    if (cc) {
      const gearItems = Object.keys(GEAR_INDEX).length;
      const eqUnits = Object.keys(GEAR_INDEX).reduce(function (s, k) { return s + equippedCount(k); }, 0);
      cc.textContent = gearItems + ' ITEMS · ' + salvageQty() + ' SALVAGE · ' + eqUnits + ' EQUIPPED';
    }
    const fm = $('#invFbarMeta');
    if (fm) fm.textContent = 'KARSK CORRIDOR · STOCK ' + storageUsed() + ' / ' + state.invCapacity + ' · PARTS ' + state.parts;
  }
  function openInventory(sel) {
    if (state.screen === 'debrief' && state.lastMission && !state.lastMission.returnedToHq) applyReturnState();
    if (sel) {
      if (sel.indexOf('salv:') === 0) state.invCat = 'SALVAGE';
      else if (GEAR_INDEX[sel]) state.invCat = GEAR_INDEX[sel].cat;
      state.invSel = sel;
    }
    showScreen('inventory');
    paintInventory();
  }

  /* ── 08 MARKET & PROCUREMENT ─────────────────────────────── */
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function repDiscount(sup) {
    const r = state.rep[sup] == null ? 50 : state.rep[sup];
    return clamp((r - 50) * 0.002, -0.06, 0.10);
  }
  function repLabel(r) { return r >= 80 ? 'ALLIED' : r >= 65 ? 'TRUSTED' : r >= 50 ? 'NEUTRAL' : r >= 35 ? 'WARY' : 'HOSTILE'; }
  function listingById(id) {
    if (!id) return null;
    if (id.indexOf('salv:') === 0) {
      const s = state.salvage[id.slice(5)];
      return (s && s.qty > 0) ? { id: id, salvage: id.slice(5), supplier: 'greyhook', mod: 0, stock: s.qty, change: 0 } : null;
    }
    return MARKET_DEF.find(function (l) { return l.id === id; }) || null;
  }
  function listingType(l) { return l.salvage ? 'SALVAGE' : GEAR_INDEX[l.item].cat; }
  function listingLabel(l) { return l.salvage ? state.salvage[l.salvage].name : GEAR_INDEX[l.item].item.name; }
  function listingPrice(l) {
    if (l.salvage) return sellPriceFor(l);
    return Math.max(5, Math.round(ITEM_BASE[l.item] * (1 + l.mod / 100) * (1 - repDiscount(l.supplier)) * (state.research.r_logistics ? 0.95 : 1)));
  }
  function sellPriceFor(l) {
    if (l.salvage) {
      const s = state.salvage[l.salvage];
      return Math.max(1, Math.round((s ? s.value : 500) * 0.6));
    }
    const r = state.rep[l.supplier] == null ? 50 : state.rep[l.supplier];
    return Math.max(1, Math.round(ITEM_BASE[l.item] * 0.55 * (1 + clamp((r - 50) * 0.001, -0.05, 0.05))));
  }
  function listingDeltaPct(l) {
    if (l.salvage) return 0;
    return Math.round((listingPrice(l) / ITEM_BASE[l.item] - 1) * 100);
  }
  function trendSeries(l) {
    const price = listingPrice(l), N = 14, ch = l.change || 0;
    const rnd = mulberry32(hashStr(l.id));
    const out = [];
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1);
      let v = price * (1 - (ch / 100) * (1 - t));
      if (i > 0 && i < N - 1) v = v * (1 + (rnd() - 0.5) * 0.014);
      out.push(i === N - 1 ? price : Math.max(1, Math.round(v)));
    }
    return out;
  }
  function trendChangePct(l) {
    if (l.salvage) return 0;
    const s = trendSeries(l);
    return Math.round((s[s.length - 1] / s[0] - 1) * 100);
  }
  function trendColor(l) {
    if (l.salvage) return '#7f9ba1';
    const c = trendChangePct(l);
    return c >= 1 ? '#5be08a' : c <= -1 ? '#f2614b' : '#ffb04a';
  }
  function sparklineSvg(l, w, h) {
    if (l.salvage) return '<svg class="mk-spark" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" aria-hidden="true"><line x1="2" y1="' + (h / 2) + '" x2="' + (w - 2) + '" y2="' + (h / 2) + '" stroke="rgba(120,190,205,.35)" stroke-dasharray="2 3"/></svg>';
    const s = trendSeries(l), mn = Math.min.apply(null, s), mx = Math.max.apply(null, s), rg = (mx - mn) || 1;
    const X = function (i) { return 2 + (i / (s.length - 1)) * (w - 4); };
    const Y = function (v) { return (h - 3) - ((v - mn) / rg) * (h - 6); };
    const d = s.map(function (v, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); }).join(' ');
    const col = trendColor(l);
    return '<svg class="mk-spark" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" aria-hidden="true"><path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="' + X(s.length - 1).toFixed(1) + '" cy="' + Y(s[s.length - 1]).toFixed(1) + '" r="1.9" fill="' + col + '"/></svg>';
  }
  function trendChartSvg(l, W, H) {
    const s = trendSeries(l), mn = Math.min.apply(null, s), mx = Math.max.apply(null, s);
    const lo = Math.floor(mn * 0.985), hi = Math.ceil(mx * 1.015), rg = (hi - lo) || 1;
    const padL = 34, padR = 8, padT = 8, padB = 13;
    const iw = W - padL - padR, ih = H - padT - padB;
    const X = function (i) { return padL + (i / (s.length - 1)) * iw; };
    const Y = function (v) { return padT + (1 - (v - lo) / rg) * ih; };
    const d = s.map(function (v, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); }).join(' ');
    const area = d + ' L' + X(s.length - 1).toFixed(1) + ' ' + (padT + ih) + ' L' + padL + ' ' + (padT + ih) + ' Z';
    const col = trendColor(l);
    let grid = '';
    for (let i = 0; i <= 3; i++) {
      const y = padT + (ih / 3) * i;
      grid += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="rgba(120,190,205,' + (i === 3 ? '.32' : '.12') + ')" stroke-width="1" ' + (i < 3 ? 'stroke-dasharray="3 4"' : '') + '/>';
    }
    for (let i = 0; i <= 6; i++) {
      const x = padL + (iw / 6) * i;
      grid += '<line x1="' + x.toFixed(1) + '" y1="' + padT + '" x2="' + x.toFixed(1) + '" y2="' + (padT + ih) + '" stroke="rgba(120,190,205,.07)" stroke-width="1"/>';
    }
    const lbl = function (v, y) { return '<text x="' + (padL - 4) + '" y="' + (y + 2.5) + '" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#6d8288">' + fmtC(v) + '</text>'; };
    const lastX = X(s.length - 1), lastY = Y(s[s.length - 1]);
    return '<svg class="mkt-chart-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><linearGradient id="mktAreaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + col + '" stop-opacity=".30"/><stop offset="100%" stop-color="' + col + '" stop-opacity="0"/></linearGradient></defs>' +
      grid + lbl(hi, padT) + lbl(Math.round((hi + lo) / 2), padT + ih / 2) + lbl(lo, padT + ih) +
      '<path d="' + area + '" fill="url(#mktAreaGrad)"/>' +
      '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<line x1="' + padL + '" y1="' + lastY.toFixed(1) + '" x2="' + lastX.toFixed(1) + '" y2="' + lastY.toFixed(1) + '" stroke="' + col + '" stroke-opacity=".45" stroke-dasharray="2 3"/>' +
      '<circle cx="' + lastX.toFixed(1) + '" cy="' + lastY.toFixed(1) + '" r="4.6" fill="' + col + '" fill-opacity=".25"/>' +
      '<circle cx="' + lastX.toFixed(1) + '" cy="' + lastY.toFixed(1) + '" r="2.4" fill="#eafaff"/>' +
      '<text x="' + (W - padR) + '" y="' + (H - 2) + '" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="7" fill="#55696f">14D TREND · NOW</text>' +
    '</svg>';
  }
  function marketListings() {
    const out = MARKET_DEF.slice();
    Object.keys(state.salvage).forEach(function (k) { if (state.salvage[k].qty > 0) out.push({ id: 'salv:' + k, salvage: k, supplier: 'greyhook', mod: 0, stock: state.salvage[k].qty, change: 0 }); });
    return out;
  }
  function mktFiltered() {
    const F = state.mktFilter;
    return marketListings().filter(function (l) {
      if (F.faction !== 'ALL' && l.supplier !== F.faction) return false;
      if (F.type !== 'ALL' && listingType(l) !== F.type) return false;
      return true;
    });
  }
  function ensureMktSelection() {
    const list = mktFiltered();
    if (!list.length) { state.mktSel = null; return; }
    if (!list.some(function (l) { return l.id === state.mktSel; })) { state.mktSel = list[0].id; state.mktQty = 1; }
  }

  function doBuy() {
    const l = listingById(state.mktSel); if (!l) return false;
    if (l.salvage) { toast('SALVAGE IS SELL-ONLY'); return false; }
    const item = GEAR_INDEX[l.item].item;
    if (l.stock <= 0) { toast('OUT OF STOCK — ' + item.name); return false; }
    const qty = Math.min(state.mktQty, l.stock);
    const unit = listingPrice(l), total = unit * qty;
    if (state.funds < total) { toast('INSUFFICIENT FUNDS — NEED ' + fmtM(total)); return false; }
    if (storageFree() < qty) { toast('STORAGE FULL — ONLY ' + storageFree() + ' FREE'); return false; }
    state.funds -= total;
    l.stock -= qty;
    state.inventory[l.item] = (state.inventory[l.item] || 0) + qty;
    state.rep[l.supplier] = Math.min(100, state.rep[l.supplier] + tradeRepGain());
    finLog('EXPENSE', 'MARKET', 'BUY ×' + qty + ' · ' + item.name, total);
    state.marketSpent += total;
    state.marketLog.unshift({ t: nowStamp().slice(0, 8), side: 'BUY', qty: qty, name: item.name, unit: unit, total: total, supplier: l.supplier });
    state.marketLog = state.marketLog.slice(0, 12);
    mpFeed('SHARED', 'BLACKLINE', 'bought ' + qty + ' × ' + item.name + ' on 08 MARKET · −' + fmtM(total) + '.');
    if (state.mktQty > Math.max(1, l.stock)) state.mktQty = Math.max(1, l.stock);
    paintTopbar(); paintHQ();
    paintMarket();
    toast('PURCHASED ' + qty + ' × ' + item.name + ' · −' + fmtM(total));
    return true;
  }
  function doSell() {
    const l = listingById(state.mktSel); if (!l) return false;
    const free = l.salvage ? state.salvage[l.salvage].qty : availableQty(l.item);
    if (free <= 0) { toast(l.salvage ? 'NO SALVAGE TO SELL' : 'NOTHING FREE TO SELL — EQUIPPED COPIES STAY IN SERVICE'); return false; }
    const qty = Math.min(state.mktQty, free);
    const unit = sellPriceFor(l), total = unit * qty;
    const name = listingLabel(l);
    if (l.salvage) {
      state.salvage[l.salvage].qty -= qty;
      if (state.salvage[l.salvage].qty <= 0) delete state.salvage[l.salvage];
    } else {
      state.inventory[l.item] -= qty;
    }
    state.funds += total;
    state.rep[l.supplier] = Math.min(100, state.rep[l.supplier] + tradeRepGain());
    finLog('INCOME', 'SALES', 'SELL ×' + qty + ' · ' + name, total);
    state.marketEarned += total;
    state.marketLog.unshift({ t: nowStamp().slice(0, 8), side: 'SELL', qty: qty, name: name, unit: unit, total: total, supplier: l.supplier });
    state.marketLog = state.marketLog.slice(0, 12);
    ensureMktSelection();
    state.mktQty = 1;
    paintTopbar(); paintHQ();
    paintMarket();
    toast('SOLD ' + qty + ' × ' + name + ' · +' + fmtM(total));
    return true;
  }
  function resetMarketFilter() {
    state.mktFilter = { faction: 'ALL', type: 'ALL' };
    state.mktQty = 1;
    paintMarket();
  }
  function marketListingFor(sel) {
    if (!sel) return null;
    if (sel.indexOf('salv:') === 0) return sel;
    const l = MARKET_DEF.find(function (x) { return x.item === sel; });
    return l ? l.id : null;
  }

  function paintMktFilters() {
    const facHost = $('#mktFactions'), typeHost = $('#mktTypes');
    if (facHost) {
      const f = state.mktFilter.faction;
      facHost.innerHTML = '<button class="mkt-fac' + (f === 'ALL' ? ' is-active' : '') + '" data-mkt-fac="ALL">ALL</button>' +
        Object.keys(FACTIONS).map(function (k) {
          const fc = FACTIONS[k];
          return '<button class="mkt-fac' + (f === k ? ' is-active' : '') + '" data-mkt-fac="' + k + '"><svg class="ic"><use href="#' + fc.icon + '"/></svg>' + fc.name + '</button>';
        }).join('');
    }
    if (typeHost) {
      const t = state.mktFilter.type;
      const types = ['ALL'].concat(GEAR_CAT_ORDER).concat(['SALVAGE']);
      typeHost.innerHTML = types.map(function (ty) {
        return '<button class="mkt-type' + (t === ty ? ' is-active' : '') + '" data-mkt-type="' + ty + '">' + ty + '</button>';
      }).join('');
    }
  }
  function mktRowMarkup(l, sel) {
    const salv = !!l.salvage;
    const rec = salv ? null : GEAR_INDEX[l.item];
    const name = listingLabel(l);
    const cls = salv ? 'SALVAGE · FIELD LOOT' : (rec.item.cls || rec.cat);
    const price = listingPrice(l);
    const dPct = listingDeltaPct(l);
    const stock = salv ? state.salvage[l.salvage].qty : l.stock;
    const fac = FACTIONS[l.supplier];
    const stockCls = stock <= 0 ? 'is-out' : stock <= 2 ? 'is-low' : 'is-ok';
    const stockLbl = salv ? (stock <= 2 ? 'LOW' : 'QTY') : (stock <= 0 ? 'OUT' : stock <= 2 ? 'LOW' : 'IN STOCK');
    let tag;
    if (salv) tag = '<small class="mr-tag dl">SELL OFFER</small>';
    else if (dPct < 0) tag = '<small class="mr-tag dl">' + dPct + '% DEAL</small>';
    else if (dPct > 0) tag = '<small class="mr-tag pr">+' + dPct + '% MKT</small>';
    else tag = '<small class="mr-tag base">BASE</small>';
    return '<button class="mkt-row' + (sel ? ' is-sel' : '') + (stock <= 0 ? ' is-out' : '') + '" data-mkt-id="' + l.id + '" aria-pressed="' + sel + '">' +
      '<span class="mr-item"><span class="mr-art' + (salv ? ' is-salv' : '') + '">' + (salv ? '<svg class="ic"><use href="#i-bag"/></svg>' : '<img src="' + rec.item.img + '" alt="">') + '</span>' +
        '<span class="mr-nm"><b>' + esc(name) + '</b><small>' + esc(cls) + '</small></span></span>' +
      '<span class="mr-sup"><span class="mr-sup-ico"><svg class="ic"><use href="#' + fac.icon + '"/></svg></span><span>' + fac.name + '</span></span>' +
      '<span class="mr-price"><b class="mono">' + fmtC(price) + '</b>' + tag + '</span>' +
      '<span class="mr-stock ' + stockCls + '"><b class="mono">' + stock + '</b><small>' + stockLbl + '</small></span>' +
      '<span class="mr-trend">' + sparklineSvg(l, 70, 24) + '</span>' +
    '</button>';
  }
  function paintMktRows() {
    const host = $('#mktRows'); if (!host) return;
    const list = mktFiltered();
    const all = marketListings().length;
    const filtered = !(state.mktFilter.faction === 'ALL' && state.mktFilter.type === 'ALL');
    const cr = $('#mktRowCount');
    if (cr) cr.textContent = filtered ? (list.length + ' / ' + all + ' LISTED') : (all + ' LISTED');
    if (!list.length) {
      host.innerHTML = '<div class="mkt-empty"><b>NO LISTINGS MATCH</b><span>' + (state.mktFilter.type === 'SALVAGE' && !salvageQty() ? 'No salvage in stock — complete an operation and return to HQ to recover loot.' : 'Adjust the supplier or type filter to see market listings.') + '</span>' +
        '<button class="cb-empty-btn" data-action="mkt-reset">RESET FILTERS</button></div>';
      return;
    }
    host.innerHTML = list.map(function (l) { return mktRowMarkup(l, l.id === state.mktSel); }).join('');
  }

  function paintMktDetail() {
    const host = $('#mktDetail'); if (!host) return;
    const l = listingById(state.mktSel);
    if (!l) {
      host.innerHTML = '<div class="mkt-empty"><b>NO LISTING SELECTED</b><span>Select a market listing to view price trends and trade.</span></div>';
      return;
    }
    const fac = FACTIONS[l.supplier];
    const rep = state.rep[l.supplier] == null ? 50 : state.rep[l.supplier];
    const repPct = Math.abs(Math.round(repDiscount(l.supplier) * 1000) / 10);
    const repNote = repDiscount(l.supplier) >= 0 ? 'Standing discount −' + repPct + '% applied to buy price.' : 'Negative standing adds +' + repPct + '% to buy price.';
    const repBar = '<div class="mkt-rep"><div class="mkt-rep-top"><span>' + fac.name + ' RELATIONSHIP</span><b>' + rep + ' / 100 · ' + repLabel(rep) + '</b></div>' +
      '<div class="mkt-rep-bar"><i style="width:' + rep + '%"></i></div><small class="mkt-rep-note">' + repNote + '</small></div>';

    if (l.salvage) {
      const s = state.salvage[l.salvage];
      const unit = sellPriceFor(l), qty = Math.min(state.mktQty, Math.max(0, s.qty));
      host.innerHTML =
        '<div class="mkt-d-head"><div class="cb-dh-l"><span class="cb-dh-ico"><svg class="ic"><use href="#i-bag"/></svg></span><b>SALVAGE BUYER</b></div><span class="cb-dh-code">SELL ONLY</span></div>' +
        '<div class="mkt-d-scroll">' +
          '<div class="mkt-hero mkt-hero-salv"><div class="mkt-hero-art"><svg class="ic"><use href="#i-bag"/></svg></div><div class="mkt-hero-grad"></div>' +
            '<span class="mkt-hero-fac"><svg class="ic"><use href="#' + fac.icon + '"/></svg>' + fac.name + '</span><span class="mkt-hero-type">SALVAGE</span></div>' +
          '<div class="mkt-d-title-row"><div class="mkt-d-title">' + esc(s.name) + '</div><span class="cb-status st-open">SELL ONLY</span></div>' +
          '<div class="mkt-d-sub">Recovered salvage · <b>' + fac.name + '</b> scrap buyer' + '</div>' +
          '<div class="mkt-price-row"><div class="mkt-price-big"><small>SCRAP OFFER · UNIT</small><b class="mono">' + fmtC(unit) + '</b></div>' +
            '<div class="mkt-price-side"><b class="v-amber">×' + s.qty + '</b><small>IN STOCK</small></div></div>' +
          '<div class="mkt-nochart"><b>NO PUBLIC QUOTE</b><span>Firm buyer offer ' + fmtC(unit) + ' per unit · ' + fmtC(s.value) + ' logged value · +' + partsYield(s) + ' parts if dismantled</span></div>' +
          '<div class="mkt-stats">' +
            '<div><span>OWNED</span><b class="mono">×' + s.qty + '</b></div>' +
            '<div><span>UNIT OFFER</span><b class="mono v-amber">' + fmtC(unit) + '</b></div>' +
            '<div><span>SELL ' + qty + '</span><b class="mono">' + fmtC(unit * qty) + '</b></div>' +
            '<div><span>PARTS / UNIT</span><b class="mono">+' + partsYield(s) + '</b></div>' +
          '</div>' +
          '<div class="mkt-trade">' +
            '<div class="mkt-qty-row"><span class="mkt-qty-lbl">QUANTITY</span>' +
              '<div class="mkt-stepper"><button data-mkt-qty="-1" aria-label="Less">−</button><b class="mono" id="mktQtyVal">' + state.mktQty + '</b><button data-mkt-qty="1" aria-label="More">+</button></div>' +
              '<span class="mkt-hold" id="mktHold">SELLABLE ' + s.qty + ' · EQUIPPED 0</span></div>' +
            '<div class="mkt-total-row"><span>SELL TOTAL <b class="mono">' + fmtC(unit * qty) + '</b></span><span>BUY <b class="mono">—</b></span></div>' +
            '<div class="mkt-actions">' +
              '<button class="mkt-btn mkt-sell" id="mktSellBtn">SELL ' + qty + ' · ' + fmtC(unit * qty) + '</button>' +
              '<button class="mkt-btn mkt-buy" id="mktBuyBtn" disabled><span>SELL ONLY</span></button>' +
            '</div>' +
          '</div>' +
          repBar +
        '</div>';
      return;
    }

    const rec = GEAR_INDEX[l.item], base = rec.item;
    const price = listingPrice(l), basePrice = ITEM_BASE[l.item];
    const dPct = listingDeltaPct(l);
    const series = trendSeries(l);
    const mn = Math.min.apply(null, series), mx = Math.max.apply(null, series);
    const avg = Math.round(series.reduce(function (s, v) { return s + v; }, 0) / series.length);
    const change = trendChangePct(l);
    const sellUnit = sellPriceFor(l);
    const owned = invQty(l.item), eq = equippedCount(l.item), free = availableQty(l.item);
    const bq = Math.min(state.mktQty, Math.max(0, l.stock));
    const sq = Math.min(state.mktQty, Math.max(0, free));
    const it = effectiveItem(l.item);
    const badge = dPct < 0 ? '<span class="mkt-delta dl">' + dPct + '% DEAL vs BASE</span>' : dPct > 0 ? '<span class="mkt-delta pr">+' + dPct + '% PREMIUM vs BASE</span>' : '<span class="mkt-delta base">AT BASE PRICE</span>';
    const buyLbl = l.stock <= 0 ? 'OUT OF STOCK' : 'BUY ' + bq + ' · ' + fmtC(price * bq);
    const sellLbl = free <= 0 ? 'NO FREE STOCK' : 'SELL ' + sq + ' · ' + fmtC(sellUnit * sq);
    const tcol = trendColor(l);
    host.innerHTML =
      '<div class="mkt-d-head"><div class="cb-dh-l"><span class="cb-dh-ico"><svg class="ic"><use href="#i-market"/></svg></span><b>PRICE &amp; TRADE</b></div><span class="cb-dh-code">' + esc(l.id.toUpperCase()) + '</span></div>' +
      '<div class="mkt-d-scroll">' +
        '<div class="mkt-hero"><div class="mkt-hero-art"><img src="' + base.img + '" alt="' + esc(base.name) + '"></div><div class="mkt-hero-grad"></div>' +
          '<span class="mkt-hero-fac"><svg class="ic"><use href="#' + fac.icon + '"/></svg>' + fac.name + '</span><span class="mkt-hero-type">' + esc(rec.cat) + '</span></div>' +
        '<div class="mkt-d-title-row"><div class="mkt-d-title">' + esc(base.name) + '</div>' + badge + '</div>' +
        '<div class="mkt-d-sub">' + esc(base.cls || rec.cat) + ' · <b>' + fac.name + '</b> ' + esc(fac.full) + (it.lv ? ' · OWNED MK ' + invRoman(it.lv) : '') + '</div>' +
        '<div class="mkt-price-row"><div class="mkt-price-big"><small>UNIT PRICE</small><b class="mono">' + fmtC(price) + '</b></div>' +
          '<div class="mkt-price-side"><b style="color:' + tcol + '">' + (change > 0 ? '+' : '') + change + '%</b><small>14D CHANGE</small></div></div>' +
        '<div class="mkt-chart-head"><span>PRICE TRENDS</span><em>14D · LOW ' + fmtC(mn) + ' · HIGH ' + fmtC(mx) + '</em></div>' +
        '<div class="mkt-chart">' + trendChartSvg(l, 300, 76) + '</div>' +
        '<div class="mkt-stats">' +
          '<div><span>AVG</span><b class="mono">' + fmtC(avg) + '</b></div>' +
          '<div><span>LOW</span><b class="mono">' + fmtC(mn) + '</b></div>' +
          '<div><span>HIGH</span><b class="mono">' + fmtC(mx) + '</b></div>' +
          '<div><span>STOCK</span><b class="mono ' + (l.stock <= 2 ? 'red' : '') + '">' + l.stock + '</b></div>' +
        '</div>' +
        '<div class="mkt-trade">' +
          '<div class="mkt-qty-row"><span class="mkt-qty-lbl">QUANTITY</span>' +
            '<div class="mkt-stepper"><button data-mkt-qty="-1" aria-label="Less">−</button><b class="mono" id="mktQtyVal">' + state.mktQty + '</b><button data-mkt-qty="1" aria-label="More">+</button></div>' +
            '<span class="mkt-hold" id="mktHold">' + owned + ' OWN · ' + eq + ' EQ · ' + free + ' FREE</span></div>' +
          '<div class="mkt-total-row"><span>BUY <b class="mono">' + fmtC(price) + ' × ' + bq + ' = ' + fmtC(price * bq) + '</b></span><span>SELL <b class="mono">' + fmtC(sellUnit) + ' × ' + sq + '</b></span></div>' +
          '<div class="mkt-actions">' +
            '<button class="mkt-btn mkt-sell" id="mktSellBtn"' + (free <= 0 ? ' disabled' : '') + '>' + sellLbl + '</button>' +
            '<button class="mkt-btn mkt-buy" id="mktBuyBtn"' + (l.stock <= 0 ? ' disabled' : '') + '><span>' + buyLbl + '</span></button>' +
          '</div>' +
        '</div>' +
        repBar +
      '</div>';
  }

  function paintMarketDock() {
    const el = $('#mktDockInfo'); if (!el) return;
    el.textContent = 'FUNDS ' + fmtM(state.funds) + ' · ' + state.marketLog.length + ' TRADE' + (state.marketLog.length === 1 ? '' : 'S');
  }
  function paintMktCtx() {
    const lHost = $('#mktCtxListing'); if (!lHost) return;
    const l = listingById(state.mktSel);
    if (!l) { lHost.innerHTML = '<p class="ctx-note" style="margin-top:4px">No listing selected.</p>'; }
    else {
      const fac = FACTIONS[l.supplier];
      const salv = !!l.salvage;
      const price = listingPrice(l), dPct = listingDeltaPct(l);
      lHost.innerHTML =
        '<div class="ctx-sec-head" style="margin-top:2px">SELECTED LISTING <span class="sec-count">' + esc(l.id.toUpperCase()) + '</span></div>' +
        '<div class="icx-hero"><span class="icx-ico"><svg class="ic"><use href="#' + fac.icon + '"/></svg></span><div><b>' + esc(listingLabel(l)) + '</b><small>' + (salv ? 'SALVAGE BUYER' : esc(GEAR_INDEX[l.item].cat)) + ' · ' + fac.name + '</small></div></div>' +
        '<dl class="kv">' +
          '<div class="kv-row"><dt>SUPPLIER</dt><dd>' + fac.name + '</dd></div>' +
          '<div class="kv-row"><dt>' + (salv ? 'SCRAP OFFER' : 'UNIT PRICE') + '</dt><dd class="mono v-amber">' + fmtC(price) + '</dd></div>' +
          (salv ? '' : '<div class="kv-row"><dt>VS BASE</dt><dd class="mono ' + (dPct < 0 ? 'v-green' : dPct > 0 ? 'v-red' : '') + '">' + (dPct > 0 ? '+' : '') + dPct + '%</dd></div>') +
          '<div class="kv-row"><dt>' + (salv ? 'OWNED' : 'STOCK') + '</dt><dd class="mono">' + (salv ? '×' + state.salvage[l.salvage].qty : l.stock) + '</dd></div>' +
          (salv ? '' : '<div class="kv-row"><dt>OWNED / FREE</dt><dd class="mono">×' + invQty(l.item) + ' / ' + availableQty(l.item) + '</dd></div>') +
          '<div class="kv-row"><dt>SELL PRICE</dt><dd class="mono">' + fmtC(sellPriceFor(l)) + '</dd></div>' +
        '</dl>' +
        '<div class="ctx-rule"></div>' +
        '<div class="ctx-sec-head">' + fac.name + ' RELATIONSHIP <span class="sec-count">' + state.rep[l.supplier] + ' / 100</span></div>' +
        '<div class="risk-bar icx-cap"><i style="width:' + state.rep[l.supplier] + '%"></i></div>' +
        '<p class="ctx-note">' + fac.role + '.</p>' +
        '<div class="ctx-spacer"></div>' +
        '<div class="ctx-stage"><div class="ctx-stage-head"><span>TRADE RULES</span><span class="mono">08 → 07</span></div><p class="ctx-note">BUY adds to 07 INVENTORY, SELL moves free copies only — equipped kit stays. Each trade +1 supplier standing.</p></div>';
    }

    const sHost = $('#mktCtxSuppliers');
    if (sHost) {
      sHost.innerHTML =
        '<div class="ctx-sec-head" style="margin-top:2px">SUPPLY NETWORK <span class="sec-count">6 FACTIONS</span></div>' +
        '<ul class="icx-reps">' + Object.keys(FACTIONS).map(function (k) {
          const f = FACTIONS[k], r = state.rep[k];
          const dd = repDiscount(k);
          return '<li><div class="icx-rep-top"><span class="icx-rep-n"><svg class="ic"><use href="#' + f.icon + '"/></svg>' + f.name + '</span><b class="mono">' + r + ' · ' + repLabel(r) + '</b></div>' +
            '<div class="mkt-rep-bar"><i style="width:' + r + '%"></i></div>' +
            '<small>' + f.role + ' · ' + (dd >= 0 ? '−' : '+') + Math.abs(Math.round(dd * 1000) / 10) + '% buy</small></li>';
        }).join('') + '</ul>' +
        '<p class="ctx-note">Standing +1 per trade — better prices. ORAM trusts you most; VSG is hostile.</p>';
    }

    const wHost = $('#mktCtxWallet');
    if (wHost) {
      wHost.innerHTML =
        '<div class="ctx-sec-head" style="margin-top:2px">COMPANY FUNDS</div>' +
        '<div class="icx-wallet"><b class="mono">' + fmtM(state.funds) + '</b><small>' + state.marketLog.length + ' MARKET TRADES THIS SESSION</small></div>' +
        '<dl class="kv">' +
          '<div class="kv-row"><dt>SPENT</dt><dd class="mono v-red">−' + fmtC(state.marketSpent) + '</dd></div>' +
          '<div class="kv-row"><dt>EARNED</dt><dd class="mono v-green">+' + fmtC(state.marketEarned) + '</dd></div>' +
          '<div class="kv-row"><dt>NET</dt><dd class="mono">' + (state.marketEarned - state.marketSpent >= 0 ? '+' : '−') + fmtC(Math.abs(state.marketEarned - state.marketSpent)) + '</dd></div>' +
        '</dl>' +
        '<div class="ctx-rule"></div>' +
        '<div class="ctx-sec-head">TRADE LOG <span class="sec-count">' + state.marketLog.length + ' ENTRIES</span></div>' +
        (state.marketLog.length
          ? '<ul class="icx-log">' + state.marketLog.slice(0, 8).map(function (e) {
              return '<li class="' + (e.side === 'BUY' ? 'is-buy' : 'is-sell') + '"><b>' + e.side + '</b><span>' + e.qty + ' × ' + esc(e.name) + '</span><em class="mono">' + (e.side === 'BUY' ? '−' : '+') + fmtC(e.total) + '</em></li>';
            }).join('') + '</ul>'
          : '<p class="ctx-note">No trades yet. Buy from a supplier or sell free stock and salvage.</p>');
    }
  }
  function setMktCtxTab(name) {
    $$('.ctx-set-market .ctx-tab').forEach(function (b) { b.classList.toggle('is-active', b.dataset.ktab === name); });
    $$('.ctx-set-market .ctx-pane').forEach(function (p) { p.classList.toggle('is-active', p.dataset.kpane === name); });
  }

  function paintMarket() {
    ensureMktSelection();
    paintMktFilters(); paintMktRows(); paintMktDetail(); paintMktCtx(); paintMarketDock();
    const cc = $('#mktCrumbCount');
    if (cc) cc.textContent = marketListings().length + ' LISTINGS · 6 SUPPLIERS';
    const fm = $('#mktFbarMeta');
    if (fm) fm.textContent = 'SUPPLY NETWORK · 6 FACTIONS · FUNDS ' + fmtM(state.funds);
  }
  function openMarket(listingId) {
    if (state.screen === 'debrief' && state.lastMission && !state.lastMission.returnedToHq) applyReturnState();
    if (listingId) {
      state.mktFilter = { faction: 'ALL', type: 'ALL' };
      state.mktSel = listingId; state.mktQty = 1;
    }
    showScreen('market');
    paintMarket();
  }

  /* ══════════════════════════════════════════════════════════
     09 INTEL / REGIONS + 10 COMPANY — shared model helpers
     ══════════════════════════════════════════════════════════ */
  function intelRegion(key) { return INTEL_REGIONS.find(r => r.key === key) || INTEL_REGIONS[0]; }
  function contractRisk(c) { return clamp(c.baseRisk + (state.intelMod[c.regionKey] || 0), 0, 100); }
  function intelDeskLv() { return state.facilities.inteldesk || 0; }
  function intelScanCost(key) { void key; return Math.round(INTEL_SCAN_BASE * (1 - 0.20 * intelDeskLv()) / 100) * 100; }
  function intelRiskCut() { return Math.min(INTEL_RISK_CAP, INTEL_RISK_BASE + intelDeskLv() + (state.research.r_forecast ? 1 : 0)); }
  function recalcIntelMods() {
    INTEL_REGIONS.forEach(r => {
      const ri = state.regionIntel[r.key];
      if (!ri) return;
      if (ri.scanned) { ri.riskCut = intelRiskCut(); state.intelMod[r.key] = -ri.riskCut; }
      else { ri.riskCut = 0; delete state.intelMod[r.key]; }
    });
  }
  function regionContractsOf(key) { return CONTRACTS_DEF.filter(c => c.regionKey === key); }
  function regionThreat(key) { const cs = regionContractsOf(key); if (!cs.length) return 0; return Math.max.apply(null, cs.map(contractRisk)); }
  function surveyedCount() { return INTEL_REGIONS.filter(r => state.regionIntel[r.key].scanned).length; }
  function reportsOf(reg) { return reg.reports || []; }
  function reportUnlocked(regKey, rep) {
    const ri = state.regionIntel[regKey];
    if (!ri || !ri.scanned) return false;
    return rep.req !== 'forecast' || !!state.research.r_forecast;
  }
  function regionUnlockedReportCount(regKey) { const reg = intelRegion(regKey); return reportsOf(reg).filter(rep => reportUnlocked(regKey, rep)).length; }

  function facLv(id) { return state.facilities[id] || 0; }
  function facRoman(lv) { return ['', 'I', 'II', 'III'][lv] || String(lv); }
  function facilityDef(id) { return FACILITY_DEFS.find(f => f.id === id) || null; }
  function totalFacilityLv() { return FACILITY_DEFS.reduce((s, f) => s + facLv(f.id), 0); }
  function researchCount() { return Object.keys(state.research).filter(k => state.research[k]).length; }
  function wagesTotal() { return hiredOps().reduce((s, o) => s + (o.wage || 0), 0); }
  function dailyUpkeep() {
    let up = HQ_FIXED_UPKEEP + wagesTotal();
    FACILITY_DEFS.forEach(f => { up += f.upkeep * facLv(f.id); });
    return up;
  }
  function recalcCapacity() { state.invCapacity = INV_CAPACITY + 8 * facLv('armory'); }
  function medbayCostMul() { return Math.max(0.3, 1 - 0.15 * facLv('medbay') - (state.research.r_fieldmed ? 0.10 : 0)); }
  function medbayRecovery() { return 20 + 10 * facLv('medbay') + (state.research.r_fieldmed ? 10 : 0); }
  function medicalCostOf(op) {
    const base = Math.max(600, Math.round((op.maxHp - op.hp) * 40 / 10) * 10);
    return Math.max(600, Math.round(base * medbayCostMul() / 10) * 10);
  }
  function tradeRepGain() { return (state.research.r_sigint ? 2 : 1) + facLv('comms'); }
  function craftFunds(r) { return Math.round(r.funds * (state.research.r_logistics ? 0.80 : 1)); }
  function completedMilestones() { return MILESTONES.filter(m => m.cur() >= m.goal).length; }
  function finSigned(e) { return e.kind === 'INCOME' ? e.amount : -e.amount; }
  function finLog(kind, cat, label, amount) {
    if (!amount) return;
    state.finance.seq += 1;
    state.finance.log.unshift({ id: 'fin-' + state.finance.seq, day: 'DAY ' + state.day, t: nowStamp().slice(0, 5), kind: kind, cat: cat, label: label, amount: Math.round(amount) });
    if (state.finance.log.length > 40) state.finance.log.length = 40;
    if (state.screen === 'company' && state.companyTab === 'finances') paintCompanyMain();
    if (state.screen === 'company') paintCompanyCtx();
  }
  function financeSummary() {
    let income = 0, expense = 0;
    const cats = {};
    state.finance.log.forEach(e => {
      if (e.kind === 'INCOME') income += e.amount; else expense += e.amount;
      const k = e.kind + '|' + e.cat;
      cats[k] = (cats[k] || 0) + e.amount;
    });
    return { income: income, expense: expense, net: income - expense, cats: cats, opening: state.finance.opening, closing: state.finance.opening + income - expense };
  }

  /* ── 09 INTEL / REGIONS — actions ─────────────────────────── */
  function openIntel(regionKey) {
    if (state.screen === 'debrief' && state.lastMission && !state.lastMission.returnedToHq) applyReturnState();
    if (regionKey && state.regionIntel[regionKey]) { state.intelSel = regionKey; state.intelReportSel = null; }
    showScreen('intel');
    paintIntel();
  }
  function selectRegion(key) {
    if (!state.regionIntel[key]) return;
    if (state.intelSel !== key) state.intelReportSel = null;
    state.intelSel = key;
    paintIntel();
    return true;
  }
  function selectIntelReport(id) {
    const reg = intelRegion(state.intelSel);
    const rep = reportsOf(reg).find(x => x.id === id);
    if (!rep || !reportUnlocked(reg.key, rep)) return false;
    state.intelReportSel = id;
    state.intelRead[id] = true;
    paintIntelReports();
    paintIntelCtx();
    return true;
  }
  function scanRegion(key) {
    const reg = intelRegion(key), ri = state.regionIntel[reg.key];
    if (!ri) return false;
    if (!ri.unlocked) { toast('REGION RESTRICTED — UNLOCK CLEARANCE FIRST'); return false; }
    if (ri.scanned) { toast('REGION ALREADY SURVEYED — INTEL IS CURRENT'); return false; }
    const cost = intelScanCost(reg.key);
    if (state.funds < cost) { toast('INSUFFICIENT FUNDS FOR INTEL SCAN — NEED ' + fmtM(cost)); return false; }
    state.funds -= cost;
    ri.scanned = true;
    ri.scannedAt = nowStamp().slice(0, 5);
    recalcIntelMods();
    finLog('EXPENSE', 'INTEL', 'INTEL SCAN · ' + reg.name.toUpperCase(), cost);
    const openRep = reportsOf(reg).find(rep => reportUnlocked(reg.key, rep));
    state.intelReportSel = openRep ? openRep.id : null;
    mpFeed('INTEL', 'BLACKLINE', 'scanned ' + reg.name + ' intel · contract risk −' + ri.riskCut + '.');
    const unlocked = regionUnlockedReportCount(reg.key);
    state.notifications = [{ icon: 'i-radar', text: 'Intel scan — ' + reg.name + ' · contract risk −' + ri.riskCut, time: 'now' }].concat(state.notifications).slice(0, 5);
    paintTopbar(); paintHQ(); paintContractsBadge();
    if (state.screen === 'intel') paintIntel();
    if (state.screen === 'contracts') paintContracts();
    if (state.screen === 'company') paintCompany();
    toast('INTEL SCAN COMPLETE — ' + reg.name.toUpperCase() + ' · −' + fmtM(cost) + ' · CONTRACT RISK −' + ri.riskCut + ' · ' + unlocked + ' REPORTS');
    return true;
  }
  function unlockRegion(key) {
    const reg = intelRegion(key), ri = state.regionIntel[reg.key];
    if (!ri || ri.unlocked) return false;
    const cost = reg.clearance || 0;
    if (state.funds < cost) { toast('INSUFFICIENT FUNDS FOR CLEARANCE — NEED ' + fmtM(cost)); return false; }
    state.funds -= cost;
    ri.unlocked = true;
    finLog('EXPENSE', 'INTEL', 'CORRIDOR CLEARANCE · ' + reg.name.toUpperCase(), cost);
    state.notifications = [{ icon: 'i-radar', text: 'Clearance granted — ' + reg.name + ' intel access', time: 'now' }].concat(state.notifications).slice(0, 5);
    paintTopbar(); paintHQ();
    if (state.screen === 'intel') paintIntel();
    if (state.screen === 'company') paintCompany();
    toast('CLEARANCE GRANTED — ' + reg.name.toUpperCase() + ' INTEL UNLOCKED · −' + fmtM(cost));
    return true;
  }
  function intelPrimaryAction() {
    const key = state.intelSel, ri = state.regionIntel[key];
    if (!ri) return false;
    if (!ri.unlocked) return unlockRegion(key);
    if (!ri.scanned) return scanRegion(key);
    toast('REGION SURVEYED — INTEL IS CURRENT');
    return false;
  }
  function openIntelContracts(regionKey, contractId) {
    const key = regionKey && state.regionIntel[regionKey] ? regionKey : state.intelSel;
    state.cbFilter = { type: 'ALL', region: key, risk: 'ALL', sort: 'recommended' };
    if (contractId && contractById(contractId)) state.selectedContractId = contractId;
    else { const first = regionContractsOf(key)[0]; if (first) state.selectedContractId = first.id; }
    showScreen('contracts');
    paintContracts();
    return true;
  }

  /* ── 09 INTEL / REGIONS — painters ────────────────────────── */
  function intelTierGrad(rt) { return rt.key === 'LOW' ? 'url(#ipGreen)' : rt.key === 'MEDIUM' ? 'url(#ipAmber)' : rt.key === 'HIGH' ? 'url(#ipRed)' : 'url(#ipExt)'; }
  function intelStatusLabel(ri) { return !ri.unlocked ? 'LOCKED' : ri.scanned ? 'SURVEYED' : 'UNSURVEYED'; }

  function paintIntelRegions() {
    const host = $('#intelRegions'); if (!host) return;
    host.innerHTML = INTEL_REGIONS.map(r => {
      const ri = state.regionIntel[r.key];
      const cs = regionContractsOf(r.key);
      const open = cs.filter(c => contractStatusOf(c.id) !== 'COMPLETED').length;
      const threat = regionThreat(r.key);
      const sel = r.key === state.intelSel;
      const st = intelStatusLabel(ri);
      const stCls = !ri.unlocked ? 'is-locked' : ri.scanned ? 'is-scanned' : 'is-unscanned';
      const subTxt = ri.unlocked ? ('THREAT ' + threat + ' · ' + open + ' CONTRACTS') : 'LOCKED';
      return '<button class="intel-region' + (sel ? ' is-sel' : '') + (ri.scanned ? ' is-done' : '') + (!ri.unlocked ? ' is-locked' : '') + '" data-intel-region="' + r.key + '" aria-pressed="' + sel + '" title="' + esc(r.name + ' · ' + subTxt) + '">' +
        '<span class="ir-code">' + r.code + '</span>' +
        '<span class="ir-main"><b>' + esc(r.name.toUpperCase()) + '</b><small>' + (ri.unlocked ? 'THREAT ' + threat + ' · ' + open : 'LOCKED') + '</small></span>' +
        '<span class="ir-state ' + stCls + '">' + st + '</span>' +
      '</button>';
    }).join('');
    const foot = $('#intelLeftFoot');
    if (foot) {
      foot.innerHTML = '<div class="ilf-row"><span>INTEL DESK</span><b>LV ' + intelDeskLv() + '</b></div>' +
        '<div class="ilf-row"><span>SCAN COST</span><b>' + fmtC(intelScanCost(state.intelSel)) + '</b></div>' +
        '<div class="ilf-row"><span>RISK CUT</span><b>−' + intelRiskCut() + '</b></div>';
    }
    const rc = $('#intelRegionCount'); if (rc) rc.textContent = INTEL_REGIONS.length + ' SECTORS';
  }

  function paintIntelMap() {
    const zones = [], pins = [];
    INTEL_REGIONS.forEach(r => {
      const ri = state.regionIntel[r.key];
      const threat = regionThreat(r.key);
      const rt = riskTier(threat);
      const col = CB_RISK_COLOR[rt.key];
      const sel = r.key === state.intelSel;
      const x = r.pin[0], y = r.pin[1];
      const locked = !ri.unlocked;
      const rx = 74 + Math.round(threat * 0.55), ry = 46 + Math.round(threat * 0.32);
      zones.push('<ellipse class="intel-zone' + (sel ? ' is-sel' : '') + (ri.scanned ? ' is-scanned' : '') + '" cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + col + '" fill-opacity="' + (sel ? .10 : .05) + '" stroke="' + col + '" stroke-opacity="' + (locked ? .25 : .45) + '" stroke-width="' + (sel ? 2.6 : 1.6) + '" stroke-dasharray="9 8" vector-effect="non-scaling-stroke"/>');
      const ringR = sel ? 22 : 15;
      pins.push('<g class="intel-pin ' + rt.cls + (sel ? ' is-sel' : '') + (ri.scanned ? ' is-scanned' : '') + (locked ? ' is-locked' : '') + '" data-intel-region="' + r.key + '" transform="translate(' + x + ',' + y + ')" role="button" aria-label="' + esc(r.name) + ' · ' + rt.key + ' threat">' +
        '<circle class="ip-halo" r="' + (sel ? 62 : 42) + '" fill="' + intelTierGrad(rt) + '"/>' +
        (ri.scanned ? '<circle class="ip-scan" r="' + (sel ? 36 : 28) + '" fill="none" stroke="' + col + '" stroke-width="1.2" stroke-dasharray="4 5" vector-effect="non-scaling-stroke"/>' : '') +
        '<circle class="ip-ring" r="' + ringR + '" fill="rgba(4,10,13,.72)" stroke="' + (locked ? '#7b8b90' : col) + '"/>' +
        '<circle class="ip-core" r="' + (sel ? 6 : 4.2) + '" fill="' + (locked ? '#7b8b90' : col) + '"/>' +
        (sel ? '<path class="ip-cross" d="M0 -34V-25M0 25V34M-34 0H-25M25 0H34" stroke="' + (locked ? '#7b8b90' : col) + '"/>' : '') +
        (locked ? '<path class="ip-lock" d="M-4.5 -1 v-3 a4.5 4.5 0 0 1 9 0 v3 M-6.5 -1 h13 v8 h-13 z" fill="none" stroke="#9fb0b4" stroke-width="1.8"/>' : '') +
        '<text class="ip-lbl' + (sel ? ' is-sel' : '') + (locked ? ' is-locked' : '') + '" y="' + (sel ? 54 : 44) + '" text-anchor="middle">' + r.code + ' · ' + esc(r.name.toUpperCase()) + '</text>' +
      '</g>');
    });
    const z = $('#intelZones'), p = $('#intelPins');
    if (z) z.innerHTML = zones.join('');
    if (p) p.innerHTML = pins.join('');
    const reg = intelRegion(state.intelSel);
    const hud = $('#intelMapHud'); if (hud) hud.textContent = reg.code + ' · ' + reg.name.toUpperCase() + ' · THREAT ' + regionThreat(reg.key);
    const meta = $('#intelMapMeta'); if (meta) meta.textContent = 'TACTICAL MAP · ' + surveyedCount() + ' / 5 SURVEYED';
  }

  function paintIntelDetail() {
    const host = $('#intelDetail'); if (!host) return;
    const reg = intelRegion(state.intelSel);
    const ri = state.regionIntel[reg.key];
    const threat = regionThreat(reg.key);
    const rt = riskTier(threat);
    const locked = !ri.unlocked;
    const cs = regionContractsOf(reg.key);
    const facRows = Object.keys(reg.factions).sort((a, b) => reg.factions[b] - reg.factions[a]).slice(0, 3).map(k => {
      const f = FACTIONS[k], rep = state.rep[k] == null ? 50 : state.rep[k];
      return '<li class="intel-fac" data-intel-fac="' + k + '"><span class="if-name"><svg class="ic"><use href="#' + f.icon + '"/></svg>' + f.name + '</span>' +
        '<div class="if-bar"><i style="width:' + rep + '%"></i></div><span class="if-rep mono">' + rep + '</span></li>';
    }).join('');
    const extraFacs = Object.keys(reg.factions).length - 3;
    let readout;
    if (locked) readout = '<div class="intel-locked"><svg class="ic"><use href="#i-warn"/></svg><span>RESTRICTED REGION — unlock corridor clearance to access readouts and contracts.</span></div>';
    else if (!ri.scanned) readout = '<div class="intel-locked"><svg class="ic"><use href="#i-radar"/></svg><span>NO SIGNAL — run an INTEL SCAN to unlock ' + reportsOf(reg).length + ' reports and cut contract risk −' + intelRiskCut() + '.</span></div>';
    else readout = '<ul class="intel-readout">' + reg.readout.map((t, i) => '<li><i>0' + (i + 1) + '</i><span>' + esc(t) + '</span></li>').join('') + '</ul>';
    let contractsHtml;
    if (locked) contractsHtml = '<div class="intel-locked"><svg class="ic"><use href="#i-contracts"/></svg><span>CLEARANCE REQUIRED — contract list locked.</span></div>';
    else if (!cs.length) contractsHtml = '<div class="intel-locked"><span>NO LISTED CONTRACTS IN THIS REGION</span></div>';
    else contractsHtml = '<div class="intel-contracts">' + cs.map(c => {
      const st = contractStatusOf(c.id);
      const res = contractResultOf(c.id);
      const crt = riskTier(contractRisk(c));
      const stLbl = st === 'COMPLETED' ? 'DONE' : st === 'ACTIVE' ? 'ACTIVE' : 'OPEN';
      return '<button class="intel-contract" data-intel-contract="' + c.id + '" data-intel-contract-region="' + reg.key + '" title="Open in 02 CONTRACT BOARD">' +
        '<span class="ic-code">' + c.id + '</span>' +
        '<span class="ic-main" title="' + esc(c.type) + '"><b>' + esc(c.title) + '</b><small>' + fmtPay(c.basePay) + ' · <em class="' + crt.cls + '">' + crt.key + ' ' + contractRisk(c) + '</em></small></span>' +
        '<span class="ic-st ' + (st === 'COMPLETED' ? 'is-done out-' + (res ? res.outcome.toLowerCase() : 'success') : st === 'ACTIVE' ? 'is-active' : 'is-open') + '">' + stLbl + '</span></button>';
    }).join('') + '</div>';
    let actionHtml;
    if (locked) actionHtml = '<button class="intel-btn primary" data-intel-unlock="' + reg.key + '"' + (state.funds < (reg.clearance || 0) ? ' disabled' : '') + '>UNLOCK CLEARANCE · ' + fmtC(reg.clearance || 0) + '</button>';
    else if (!ri.scanned) actionHtml = '<button class="intel-btn primary" data-intel-scan="' + reg.key + '"' + (state.funds < intelScanCost(reg.key) ? ' disabled' : '') + '>INTEL SCAN · ' + fmtM(intelScanCost(reg.key)) + '</button><button class="intel-btn" data-intel-open-contracts="1">VIEW IN 02</button>';
    else actionHtml = '<span class="intel-done-tag"><svg class="ic"><use href="#i-check"/></svg><span>SURVEYED · RISK −' + ri.riskCut + '</span></span><button class="intel-btn" data-intel-open-contracts="1">VIEW IN 02</button>';
    host.innerHTML =
      '<div class="intel-d-head"><div class="idh-l"><svg class="ic"><use href="#i-pin"/></svg><b>REGION DETAIL</b></div><span class="intel-d-code">' + reg.code + '</span></div>' +
      '<div class="intel-d-scroll">' +
        '<div class="intel-thumb"><img src="' + reg.thumb + '" alt="' + esc(reg.name) + ' sector view"><div class="intel-thumb-grad"></div><span class="intel-thumb-tag">' + reg.code + ' · ' + esc(reg.name.toUpperCase()) + '</span><span class="intel-thumb-st ' + (!locked ? (ri.scanned ? 'is-scanned' : 'is-unscanned') : 'is-locked') + '">' + intelStatusLabel(ri) + '</span></div>' +
        '<div class="intel-d-title">' + esc(reg.name) + '</div>' +
        '<div class="intel-d-sub">' + esc(reg.sub) + '</div>' +
        '<p class="intel-d-desc">' + esc(reg.desc) + '</p>' +
        '<div class="intel-block">' +
          '<div class="intel-block-head"><span>THREAT LEVEL</span><b class="' + rt.cls + '">' + rt.key + ' · ' + threat + ' / 100</b></div>' +
          '<div class="risk-bar"><i class="' + rt.cls + '" style="width:' + (locked ? 100 : threat) + '%"></i></div>' +
          '<div class="intel-threat-foot">' + (locked ? 'RESTRICTED · CLEARANCE REQUIRED' : ri.scanned ? 'SURVEYED · CONTRACT RISK −' + ri.riskCut + ' APPLIED' : 'UNSURVEYED · BASE CONTRACT RISK') + '</div>' +
        '</div>' +
        '<div class="intel-block">' +
          '<div class="intel-block-head"><span>ACTIVE FACTIONS</span><em>' + (locked ? 'RESTRICTED' : 'REP SHARED WITH 08') + '</em></div>' +
          '<ul class="intel-facs">' + (locked ? '<li class="intel-locked sm"><span>FACTION LEDGER LOCKED</span></li>' : facRows) + '</ul>' +
          (extraFacs > 0 && !locked ? '<div class="intel-facs-more">+' + extraFacs + ' MORE IN FACTIONS TAB</div>' : '') +
        '</div>' +
        '<div class="intel-block">' +
          '<div class="intel-block-head"><span>TACTICAL READOUT</span><em>' + (ri.scanned ? '3 SOURCES' : 'LOCKED') + '</em></div>' + readout +
        '</div>' +
        '<div class="intel-block">' +
          '<div class="intel-block-head"><span>AVAILABLE CONTRACTS</span><em>' + (locked ? 'LOCKED' : cs.length + ' LISTED') + '</em></div>' + contractsHtml +
        '</div>' +
        '<div class="intel-actions">' + actionHtml + '</div>' +
      '</div>';
  }

  function paintIntelReports() {
    const reg = intelRegion(state.intelSel);
    const ri = state.regionIntel[reg.key];
    const reps = reportsOf(reg);
    const unlockedN = reps.filter(rep => reportUnlocked(reg.key, rep)).length;
    const meta = $('#intelReportsMeta');
    if (meta) meta.textContent = unlockedN + ' / ' + reps.length + ' UNLOCKED · ' + reg.code + ' ' + reg.name.toUpperCase();
    if (!state.intelReportSel || !reps.some(x => x.id === state.intelReportSel)) {
      const firstOpen = reps.find(x => reportUnlocked(reg.key, x));
      state.intelReportSel = firstOpen ? firstOpen.id : null;
    }
    const list = $('#intelReportList');
    if (list) list.innerHTML = reps.map(rep => {
      const open = reportUnlocked(reg.key, rep);
      const sel = rep.id === state.intelReportSel;
      const read = !!state.intelRead[rep.id];
      const ico = rep.kind === 'SIGINT' ? 'i-radar' : rep.kind === 'FIELD' ? 'i-pin' : 'i-intel';
      return '<button class="irp-row' + (open ? '' : ' is-locked') + (sel ? ' is-sel' : '') + '" data-intel-report="' + rep.id + '"' + (open ? '' : ' disabled') + '>' +
        '<span class="irp-ico"><svg class="ic"><use href="#' + ico + '"/></svg></span>' +
        '<span class="irp-main"><b>' + esc(rep.title) + '</b><small>' + rep.kind + ' · ' + esc(rep.src) + '</small></span>' +
        '<span class="irp-tag' + (open ? (read ? ' is-read' : ' is-new') : '') + '">' + (open ? (read ? 'READ' : 'NEW') : 'LOCKED') + '</span>' +
      '</button>';
    }).join('');
    const det = $('#intelReportDetail');
    if (det) {
      const selRep = reps.find(x => x.id === state.intelReportSel);
      if (!selRep || !reportUnlocked(reg.key, selRep)) {
        const msg = !ri.unlocked ? 'REGION RESTRICTED — UNLOCK CLEARANCE TO ACCESS REPORTS' : (!ri.scanned ? 'NO SIGNAL — RUN INTEL SCAN TO UNLOCK ' + reps.length + ' REPORTS' : 'LOCKED — TACTICAL FORECASTING RESEARCH REQUIRED');
        det.innerHTML = '<span class="irp-d-empty">' + msg + '</span>';
      } else {
        det.innerHTML = '<div class="irp-d-head"><b>' + esc(selRep.title.toUpperCase()) + '</b><span>' + selRep.kind + ' · ' + esc(selRep.src) + '</span></div><p>' + esc(selRep.text) + '</p>';
      }
    }
  }

  function setIntelCtxTab(name) {
    $$('.ctx-set-intel .ctx-tab').forEach(b => b.classList.toggle('is-active', b.dataset.ntab === name));
    $$('.ctx-set-intel .ctx-pane').forEach(p => p.classList.toggle('is-active', p.dataset.npane === name));
  }

  function paintIntelCtx() {
    const reg = intelRegion(state.intelSel);
    const ri = state.regionIntel[reg.key];
    const threat = regionThreat(reg.key);
    const rt = riskTier(threat);
    const locked = !ri.unlocked;
    const cs = regionContractsOf(reg.key);
    const openN = cs.filter(c => contractStatusOf(c.id) === 'OPEN').length;
    const host = $('#intelCtxRegion');
    if (host) host.innerHTML =
      '<div class="ctx-sec-head" style="margin-top:2px">SELECTED REGION <span class="sec-count">' + reg.code + ' · ' + esc(reg.name.toUpperCase()) + '</span></div>' +
      '<div class="icx-thumb"><img src="' + reg.thumb + '" alt="' + esc(reg.name) + '"><span class="icx-tag">' + reg.code + ' · ' + esc(reg.name.toUpperCase()) + '</span></div>' +
      '<div class="icx-title">' + esc(reg.name) + '</div><div class="icx-sub">' + esc(reg.sub) + '</div>' +
      '<dl class="kv" style="margin-top:8px">' +
        '<div class="kv-row"><dt>THREAT</dt><dd class="' + rt.cls + '">' + rt.key + ' · ' + threat + ' / 100</dd></div>' +
        '<div class="kv-row"><dt>INTEL STATUS</dt><dd class="' + (ri.scanned ? 'v-green' : locked ? 'v-red' : 'v-amber') + '">' + intelStatusLabel(ri) + (ri.scanned && ri.scannedAt ? ' · ' + ri.scannedAt : '') + '</dd></div>' +
        '<div class="kv-row"><dt>RISK CUT</dt><dd class="mono">' + (ri.scanned ? '−' + ri.riskCut + ' ON CONTRACTS' : 'NONE') + '</dd></div>' +
        '<div class="kv-row"><dt>CONTRACTS</dt><dd>' + (locked ? 'LOCKED' : cs.length + ' LISTED · ' + openN + ' OPEN') + '</dd></div>' +
        '<div class="kv-row"><dt>SCAN COST</dt><dd class="mono v-amber">' + fmtM(intelScanCost(reg.key)) + '</dd></div>' +
      '</dl>' +
      '<div class="ctx-rule"></div>' +
      '<div class="ctx-sec-head">SITES</div><p class="ctx-note">' + esc(reg.sites) + '</p>' +
      '<div class="ctx-handler"><b>ANALYST NOTE</b><span>' + (locked ? 'Red Basin is a closed corporate sector. Purchase corridor clearance before any scan or contract planning.' : ri.scanned ? 'Intel is current. The risk cut is folded into the 02 CONTRACT BOARD threat index for every ' + reg.name + ' contract.' : 'Run an INTEL SCAN to unlock tactical readouts and reports for ' + reg.name + ', and cut its contract risk by −' + intelRiskCut() + '.') + '</span></div>' +
      '<div class="ctx-spacer"></div>' +
      '<div class="ctx-stage"><div class="ctx-stage-head"><span>INTEL DESK SUPPORT</span><span class="mono">LV ' + intelDeskLv() + '</span></div><p class="ctx-note">Facility upgrades in 10 COMPANY lower scan cost (−20% per level) and deepen the risk cut.</p></div>';

    const repHost = $('#intelCtxReports');
    if (repHost) repHost.innerHTML =
      '<div class="ctx-sec-head" style="margin-top:2px">FIELD REPORTS <span class="sec-count">' + regionUnlockedReportCount(reg.key) + ' / ' + reportsOf(reg).length + ' UNLOCKED</span></div>' +
      reportsOf(reg).map(rep => {
        const open = reportUnlocked(reg.key, rep);
        return '<div class="ctr-item' + (open ? '' : ' is-locked') + '"><div class="ctr-top"><b>' + esc(rep.title) + '</b><em>' + rep.kind + '</em></div>' +
          '<small>' + esc(rep.src) + '</small>' +
          '<p>' + (open ? esc(rep.text) : (locked ? 'LOCKED — CORRIDOR CLEARANCE REQUIRED' : !ri.scanned ? 'LOCKED — INTEL SCAN REQUIRED' : 'LOCKED — INTERNAL FORECASTING RESEARCH REQUIRED')) + '</p></div>';
      }).join('');

    const facHost = $('#intelCtxFactions');
    if (facHost) facHost.innerHTML =
      '<div class="ctx-sec-head" style="margin-top:2px">REGIONAL FACTIONS <span class="sec-count">SHARED WITH 08 MARKET</span></div>' +
      (locked ? '<p class="ctx-note">Faction ledger locked — unlock corridor clearance.</p>' :
        '<ul class="icx-reps">' + Object.keys(reg.factions).sort((a, b) => reg.factions[b] - reg.factions[a]).map(k => {
          const f = FACTIONS[k], rep = state.rep[k] == null ? 50 : state.rep[k];
          return '<li><div class="icx-rep-top"><span class="icx-rep-n"><svg class="ic"><use href="#' + f.icon + '"/></svg>' + f.name + ' · ' + reg.factions[k] + '%</span><b>' + rep + ' / 100 · ' + repLabel(rep) + '</b></div>' +
            '<div class="risk-bar icx-cap"><i style="width:' + rep + '%"></i></div><small>' + esc(f.full) + '</small></li>';
        }).join('') + '</ul>' +
        '<div class="ctx-rule"></div><p class="ctx-note">Standing rises with trades in 08 MARKET (+' + tradeRepGain() + ' per trade) and mirrors the company REPUTATION tab in 10 COMPANY.</p>');
  }

  function paintIntelDock() {
    const reg = intelRegion(state.intelSel);
    const ri = state.regionIntel[reg.key];
    const info = $('#intelDockInfo');
    if (info) info.textContent = reg.code + ' · THREAT ' + regionThreat(reg.key) + ' · ' + intelStatusLabel(ri);
    const prim = $('#intelPrimaryBtn'), lbl = $('#intelDockPrimaryLbl');
    if (!prim || !lbl) return;
    prim.classList.remove('deploy');
    if (!ri.unlocked) {
      prim.disabled = state.funds < (reg.clearance || 0);
      lbl.textContent = 'UNLOCK CLEARANCE · ' + fmtC(reg.clearance || 0);
    } else if (ri.scanned) {
      prim.disabled = true;
      lbl.textContent = 'SURVEYED · RISK −' + ri.riskCut;
    } else {
      const cost = intelScanCost(reg.key);
      prim.disabled = state.funds < cost;
      prim.classList.add('deploy');
      lbl.textContent = 'INTEL SCAN · ' + fmtM(cost);
    }
  }

  function paintIntel() {
    const surveyed = surveyedCount();
    const cc = $('#intelCrumbCount'); if (cc) cc.textContent = INTEL_REGIONS.length + ' REGIONS · ' + surveyed + ' SURVEYED · ' + CONTRACTS_DEF.length + ' CONTRACTS';
    const fm = $('#intelFbarMeta'); if (fm) fm.textContent = 'KARSK CORRIDOR · 5 REGIONS · ' + surveyed + '/5 SURVEYED · FUNDS ' + fmtM(state.funds);
    paintIntelRegions();
    paintIntelMap();
    paintIntelDetail();
    paintIntelReports();
    paintIntelCtx();
    paintIntelDock();
  }

  function bindIntelTip() {
    const wrap = $('#intelMapWrap'), tip = $('#intelTip');
    if (!wrap || !tip) return;
    wrap.addEventListener('mouseover', (e) => {
      const pin = e.target.closest ? e.target.closest('.intel-pin[data-intel-region]') : null;
      if (!pin) return;
      const reg = intelRegion(pin.dataset.intelRegion);
      const ri = state.regionIntel[reg.key];
      const rt = riskTier(regionThreat(reg.key));
      const cs = regionContractsOf(reg.key);
      tip.innerHTML = '<b>' + reg.code + ' · ' + esc(reg.name).toUpperCase() + '</b><span>' + rt.key + ' THREAT ' + regionThreat(reg.key) + ' · ' + (ri.unlocked ? cs.length + ' CONTRACT' + (cs.length === 1 ? '' : 'S') + ' · ' + intelStatusLabel(ri) : 'CLEARANCE REQUIRED') + '</span>';
      const pr = pin.getBoundingClientRect(), wr = wrap.getBoundingClientRect();
      tip.style.left = clamp(pr.left + pr.width / 2 - wr.left, 100, Math.max(100, wr.width - 100)) + 'px';
      tip.style.top = Math.max(46, pr.top - wr.top + 18) + 'px';
      tip.classList.add('is-on');
    });
    wrap.addEventListener('mouseout', (e) => {
      if (!e.relatedTarget || !(e.relatedTarget.closest && e.relatedTarget.closest('.intel-pin'))) tip.classList.remove('is-on');
    });
  }

  /* ══════════════════════════════════════════════════════════
     10 COMPANY — facilities, research, reputation, finances
     ══════════════════════════════════════════════════════════ */
  function openCompany(tab) {
    if (state.screen === 'debrief' && state.lastMission && !state.lastMission.returnedToHq) applyReturnState();
    if (tab) state.companyTab = tab;
    showScreen('company');
    paintCompany();
  }
  function setCompanyTab(tab) {
    if (['overview', 'facilities', 'research', 'reputation', 'finances', 'milestones'].indexOf(tab) < 0) return;
    state.companyTab = tab;
    if (state.screen !== 'company') { openCompany(tab); return; }
    paintCompany();
  }
  function companyNavItems() {
    return [
      ['overview', '01', 'OVERVIEW', 'i-hq'],
      ['facilities', '02', 'FACILITIES', 'i-company'],
      ['research', '03', 'RESEARCH', 'i-bolt'],
      ['reputation', '04', 'REPUTATION', 'i-shield'],
      ['finances', '05', 'FINANCES', 'i-inventory'],
      ['milestones', '06', 'MILESTONES', 'i-target']
    ];
  }
  function upgradeFacility(id) {
    const f = facilityDef(id); if (!f) return false;
    const lv = facLv(id);
    if (lv >= f.maxLv) { toast('FACILITY AT MAX LEVEL — ' + f.name); return false; }
    const cost = f.costs[lv];
    if (state.funds < cost) { toast('INSUFFICIENT FUNDS — NEED ' + fmtM(cost)); return false; }
    state.funds -= cost;
    state.facilities[id] = lv + 1;
    finLog('EXPENSE', 'FACILITY', 'FACILITY UPGRADE · ' + f.name + ' LV ' + (lv + 1), cost);
    if (id === 'armory') recalcCapacity();
    recalcIntelMods();
    state.notifications = [{ icon: 'i-company', text: 'Facility upgraded — ' + f.name + ' LV ' + (lv + 1), time: 'now' }].concat(state.notifications).slice(0, 5);
    paintTopbar(); paintHQ(); paintPrepare();
    if (state.screen === 'inventory') paintInventory();
    if (state.screen === 'personnel') paintPersonnel();
    if (state.screen === 'intel') paintIntel();
    if (state.screen === 'contracts') paintContracts();
    if (state.screen === 'company') paintCompany();
    toast('FACILITY UPGRADED — ' + f.name + ' LV ' + (lv + 1) + ' · −' + fmtM(cost));
    return true;
  }
  function unlockResearch(id) {
    const r = RESEARCH_DEFS.find(x => x.id === id); if (!r) return false;
    if (state.research[id]) { toast('RESEARCH ALREADY UNLOCKED — ' + r.name); return false; }
    if (r.req && !state.research[r.req]) { toast('PREREQUISITE LOCKED — REQUIRES ' + (RESEARCH_DEFS.find(x => x.id === r.req) || {}).name); return false; }
    if (state.funds < r.cost.funds) { toast('INSUFFICIENT FUNDS — NEED ' + fmtM(r.cost.funds)); return false; }
    if (state.parts < r.cost.parts) { toast('NOT ENOUGH PARTS — NEED ' + r.cost.parts); return false; }
    state.funds -= r.cost.funds; state.parts -= r.cost.parts;
    state.research[id] = true;
    finLog('EXPENSE', 'RESEARCH', 'RESEARCH · ' + r.name, r.cost.funds);
    recalcIntelMods();
    state.notifications = [{ icon: 'i-bolt', text: 'Research unlocked — ' + r.name, time: 'now' }].concat(state.notifications).slice(0, 5);
    paintTopbar(); paintHQ(); paintPrepare();
    if (state.screen === 'inventory') paintInventory();
    if (state.screen === 'market') paintMarket();
    if (state.screen === 'intel') paintIntel();
    if (state.screen === 'contracts') paintContracts();
    if (state.screen === 'company') paintCompany();
    toast('RESEARCH UNLOCKED — ' + r.name + ' · −' + fmtM(r.cost.funds) + ' · −' + r.cost.parts + ' PARTS');
    return true;
  }

  function ledgerRow(e) {
    return '<li class="co-led-row ' + (e.kind === 'INCOME' ? 'is-in' : 'is-out') + '">' +
      '<span class="co-led-ic"><svg class="ic"><use href="#' + (e.kind === 'INCOME' ? 'i-bag' : 'i-arrow-down') + '"/></svg></span>' +
      '<span class="co-led-main"><b>' + esc(e.label) + '</b><small>' + esc(e.day) + ' ' + esc(e.t) + ' · ' + e.cat + '</small></span>' +
      '<span class="co-led-amt mono">' + (e.kind === 'INCOME' ? '+' : '−') + fmtC(e.amount) + '</span></li>';
  }
  function fmtShortK(n) {
    const a = Math.abs(n);
    if (a >= 1000000) return (n / 1000000).toFixed(2) + 'M';
    if (a >= 1000) return (n / 1000).toFixed(a >= 10000 ? 0 : 1) + 'K';
    return String(Math.round(n));
  }

  function markupCompanyOverview() {
    const s = financeSummary();
    const nextMs = MILESTONES.find(m => m.cur() < m.goal);
    const msPct = nextMs ? clamp(Math.round(nextMs.cur() / nextMs.goal * 100), 0, 100) : 100;
    const kpi = (label, value, sub, cls) => '<div class="co-kpi"><span>' + label + '</span><b class="' + (cls || '') + '">' + value + '</b><small>' + sub + '</small></div>';
    const effRows = FACILITY_DEFS.map(f => '<li class="co-eff-row"><span class="co-eff-ic"><svg class="ic"><use href="#' + f.icon + '"/></svg></span><b>' + f.name + '</b><em>LV ' + facLv(f.id) + '</em><span>' + (facLv(f.id) ? f.eff(facLv(f.id)) : 'BASE — not upgraded') + '</span></li>').join('');
    const recent = state.finance.log.slice(0, 4).map(ledgerRow).join('');
    /* L5 — fill the two overview panels with live detail instead of blank space: what each
       facility upgrade buys next, and what the ledger adds up to */
    const nextRows = FACILITY_DEFS.map(f => {
      const lv = facLv(f.id), maxed = lv >= f.maxLv;
      return '<li class="co-up-row' + (maxed ? ' is-max' : '') + '"><div class="co-up-top"><b>' + f.name + '</b><em>' + (maxed ? 'MAX' : 'LV ' + lv + ' → ' + (lv + 1)) + '</em><i class="mono co-up-cost">' + (maxed ? '—' : fmtM(f.costs[lv])) + '</i></div>' +
        '<div class="co-up-tx">' + (maxed ? 'Max level reached' : f.next(lv)) + '</div></li>';
    }).join('');
    const nextSpend = FACILITY_DEFS.reduce((acc, f) => acc + (facLv(f.id) >= f.maxLv ? 0 : f.costs[facLv(f.id)]), 0);
    const totalsHtml =
      '<div class="co-tot-row"><span>TOTAL INCOME</span><b class="mono v-green">+' + fmtC(s.income) + '</b></div>' +
      '<div class="co-tot-row"><span>TOTAL EXPENSES</span><b class="mono v-red">−' + fmtC(s.expense) + '</b></div>' +
      '<div class="co-tot-row is-net"><span>NET LEDGER</span><b class="mono ' + (s.net >= 0 ? 'v-green' : 'v-red') + '">' + fmtDelta(s.net) + '</b></div>';
    return '<div class="co-overview">' +
      '<div class="co-hero">' +
        '<div class="co-hero-art"><img src="assets/thumb_bonded_warehouse.webp" alt="BLACKLINE forward operating base"><div class="co-hero-grad"></div><span class="co-hero-tag">FOB KARSK · DAY ' + state.day + '</span></div>' +
        '<div class="co-hero-info">' +
          '<span class="co-hero-k">BLACKLINE PRIVATE MILITARY COMPANY</span>' +
          '<h2>FORWARD OPERATING BASE · KARSK CORRIDOR</h2>' +
          '<p>Every upgrade feeds live into 02–09.</p>' +
          '<div class="co-hero-next"><div class="co-hn-top"><span>NEXT MILESTONE</span><b>' + (nextMs ? nextMs.name : 'ALL COMPLETE') + '</b><em>' + (nextMs ? (nextMs.id === 'ms_reserve' ? fmtM(nextMs.cur()) + ' / ' + fmtM(nextMs.goal) : nextMs.cur() + ' / ' + nextMs.goal + ' ' + nextMs.unit) : '6 / 6') + '</em></div><div class="risk-bar"><i style="width:' + msPct + '%"></i></div></div>' +
        '</div>' +
      '</div>' +
      '<div class="co-kpis">' +
        kpi('COMPANY FUNDS', fmtM(state.funds), 'operating cash', 'v-amber') +
        kpi('DAILY UPKEEP', fmtC(dailyUpkeep()), '−' + fmtC(dailyUpkeep()) + ' / day', 'v-red') +
        kpi('OPERATIVES', hiredOps().length + ' / ' + state.operatives.length, 'contracted', '') +
        kpi('READINESS', state.readiness + '%', 'company average', 'v-green') +
        kpi('FACILITY LV', totalFacilityLv() + ' / 12', '4 facilities', '') +
        kpi('RESEARCH', researchCount() + ' / ' + RESEARCH_DEFS.length, 'projects unlocked', '') +
      '</div>' +
      '<div class="co-low">' +
        '<section class="co-sub"><div class="co-sub-head"><span>ACTIVE FACILITY EFFECTS</span><em data-co-tab="facilities">FACILITIES TAB →</em></div><ul class="co-eff-list">' + effRows + '</ul>' +
          '<div class="co-sub-foot"><div class="co-sub-head"><span>NEXT UPGRADE</span><em>' + fmtM(nextSpend) + ' TO MAX</em></div><ul class="co-up-list">' + nextRows + '</ul></div></section>' +
        '<section class="co-sub"><div class="co-sub-head"><span>RECENT LEDGER</span><em data-co-tab="finances">NET ' + fmtDelta(s.net) + ' →</em></div><ul class="co-ledger">' + recent + '</ul>' +
          '<div class="co-sub-foot"><div class="co-sub-head"><span>LEDGER TOTALS</span><em>' + state.finance.log.length + ' ENTRIES</em></div><div class="co-tot-list">' + totalsHtml + '</div></div></section>' +
      '</div>' +
    '</div>';
  }

  function markupCompanyFacilities() {
    return '<div class="co-sec-head"><div><b>FACILITIES MANAGEMENT</b><span>HQ FACILITY UPGRADES — LIVE EFFECTS ACROSS 02–09</span></div><em>' + totalFacilityLv() + ' / 12 LEVELS · UPKEEP ' + fmtC(dailyUpkeep()) + '/DAY</em></div>' +
      '<div class="co-fac-grid">' + FACILITY_DEFS.map(f => {
        const lv = facLv(f.id), maxed = lv >= f.maxLv;
        const cost = maxed ? 0 : f.costs[lv];
        const can = !maxed && state.funds >= cost;
        const upTxt = lv === 0 ? 'BASE UPKEEP ±$0' : (f.upkeep < 0 ? 'REBATE −' + fmtC(-f.upkeep * lv) + '/DAY' : 'UPKEEP +' + fmtC(f.upkeep * lv) + '/DAY');
        return '<section class="co-card co-fac' + (maxed ? ' is-max' : '') + '" data-fac="' + f.id + '">' +
          '<div class="co-card-head"><span class="co-card-ic"><svg class="ic"><use href="#' + f.icon + '"/></svg></span>' +
            '<div class="co-card-nm"><b>' + f.name + '</b><small>' + f.tag + '</small></div>' +
            '<div class="co-pips" aria-label="Level ' + lv + ' / ' + f.maxLv + '">' + [1, 2, 3].map(i => '<i class="' + (i <= lv ? 'on' : '') + '"></i>').join('') + '<em>LV ' + lv + ' / ' + f.maxLv + '</em></div></div>' +
          '<p class="co-card-desc">' + f.desc + '</p>' +
          '<div class="co-fac-ladder">' + [1, 2, 3].map(l => '<div class="cfl-step ' + (l <= lv ? 'is-done' : l === lv + 1 ? 'is-next' : '') + '"><i>LV ' + l + '</i><b>' + f.short(l) + '</b></div>').join('') + '</div>' +
          '<div class="co-fac-eff"><span>EFFECT</span><b>' + (lv ? f.eff(lv) : 'BASE — no upgrade yet') + '</b></div>' +
          '<div class="co-fac-next"><span>' + (maxed ? 'MAX LEVEL REACHED' : 'NEXT · ' + f.next(lv)) + '</span><em>' + (maxed ? '—' : fmtM(cost)) + '</em></div>' +
          '<div class="co-fac-foot"><span class="co-fac-up">' + upTxt + '</span>' +
          (maxed ? '<span class="co-max">MAX LEVEL</span>' : '<button class="co-btn co-btn-amber" data-fac-upgrade="' + f.id + '"' + (can ? '' : ' disabled') + '>' + (state.funds < cost ? 'INSUFFICIENT FUNDS' : 'UPGRADE · ' + fmtM(cost) + ' → LV ' + (lv + 1)) + '</button>') + '</div>' +
        '</section>';
      }).join('') + '</div>';
  }

  function markupCompanyResearch() {
    return '<div class="co-sec-head"><div><b>RESEARCH &amp; UPGRADES</b><span>ONE-TIME STUDIES · PERMANENT EFFECTS</span></div><em>' + researchCount() + ' / ' + RESEARCH_DEFS.length + ' UNLOCKED · PARTS ' + state.parts + '</em></div>' +
      '<div class="co-res-grid">' + RESEARCH_DEFS.map(r => {
        const done = !!state.research[r.id];
        const reqOk = !r.req || !!state.research[r.req];
        const reqDef = r.req ? (RESEARCH_DEFS.find(x => x.id === r.req) || {}) : null;
        const reqName = reqDef ? (reqDef.short || reqDef.name) : '';
        const can = !done && reqOk && state.funds >= r.cost.funds && state.parts >= r.cost.parts;
        return '<section class="co-card co-res' + (done ? ' is-done' : '') + (reqOk ? '' : ' is-locked') + '" data-res="' + r.id + '">' +
          '<span class="co-card-ic"><svg class="ic"><use href="#' + r.icon + '"/></svg></span>' +
          '<div class="co-res-main">' +
            '<div class="co-res-top"><b>' + r.name + '</b><span class="co-res-st ' + (done ? 'is-done' : reqOk ? 'is-open' : 'is-locked') + '">' + (done ? 'UNLOCKED' : reqOk ? 'AVAILABLE' : 'LOCKED') + '</span><small>TIER ' + r.tier + ' · RESEARCH</small></div>' +
            '<p class="co-card-desc">' + r.desc + '</p>' +
            '<div class="co-res-fx"><span>EFFECT</span><b>' + r.fx + '</b></div>' +
          '</div>' +
          '<div class="co-res-side">' +
            '<span class="co-res-req">' + (done ? 'ACTIVE · COMPANY-WIDE' : reqOk ? 'PREREQUISITE CLEAR' : 'NEEDS · ' + reqName) + '</span>' +
            '<span class="co-res-cost"><b>' + fmtM(r.cost.funds) + '</b> <em>' + r.cost.parts + ' PARTS</em></span>' +
            (done ? '<span class="co-max">UNLOCKED</span>' : '<button class="co-btn co-btn-amber" data-res-unlock="' + r.id + '"' + (can ? '' : ' disabled') + '>' + (!reqOk ? 'LOCKED' : state.funds < r.cost.funds ? 'INSUFFICIENT FUNDS' : state.parts < r.cost.parts ? 'NEED ' + r.cost.parts + ' PARTS' : 'UNLOCK · ' + fmtM(r.cost.funds)) + '</button>') +
          '</div>' +
        '</section>';
      }).join('') + '</div>';
  }

  function markupCompanyReputation() {
    const keys = Object.keys(FACTIONS);
    const maxRep = Math.max.apply(null, keys.map(k => state.rep[k] == null ? 50 : state.rep[k]));
    return '<div class="co-sec-head"><div><b>REPUTATION &amp; RELATIONS</b><span>STANDING SHARED WITH 08 MARKET</span></div><em>6 FACTIONS · BEST ' + repLabel(maxRep) + ' ' + maxRep + '</em></div>' +
      '<div class="co-reps">' + keys.map(k => {
        const f = FACTIONS[k], r = state.rep[k] == null ? 50 : state.rep[k];
        const dd = Math.round(repDiscount(k) * 1000) / 10;
        return '<div class="co-rep-row" data-co-rep="' + k + '">' +
          '<span class="co-rep-ic"><svg class="ic"><use href="#' + f.icon + '"/></svg></span>' +
          '<div class="co-rep-id"><b>' + f.name + ' <em>' + esc(f.full) + '</em></b><small>' + esc(f.role) + '</small></div>' +
          '<div class="co-rep-bar"><div class="co-rep-top"><span>' + repLabel(r) + '</span><b class="mono">' + r + ' / 100</b></div><div class="risk-bar"><i style="width:' + r + '%"></i></div></div>' +
          '<div class="co-rep-fx"><span>BUY PRICE</span><b class="mono">' + (dd >= 0 ? '−' + dd + '%' : '+' + Math.abs(dd) + '%') + '</b><small>trade standing +' + tradeRepGain() + '</small></div>' +
        '</div>';
      }).join('') + '</div>';
  }

  function markupCompanyFinances() {
    const s = financeSummary();
    return '<div class="co-fin">' +
      '<div class="co-fin-top">' +
        '<div class="co-fin-kpi"><span>TOTAL INCOME</span><b class="v-green">+' + fmtC(s.income) + '</b></div>' +
        '<div class="co-fin-kpi"><span>TOTAL EXPENSES</span><b class="v-red">−' + fmtC(s.expense) + '</b></div>' +
        '<div class="co-fin-kpi"><span>NET RESULT</span><b class="' + (s.net >= 0 ? 'v-green' : 'v-red') + '">' + fmtDelta(s.net) + '</b></div>' +
        '<div class="co-fin-kpi"><span>CURRENT FUNDS</span><b class="v-amber">' + fmtM(state.funds) + '</b></div>' +
      '</div>' +
      '<div class="co-fin-charts">' +
        '<section class="co-sub co-fin-bar"><div class="co-sub-head"><span>INCOME VS EXPENSE · BY CATEGORY</span><em>LEDGER TOTALS</em></div><div class="co-chart" id="coFinBars"></div></section>' +
        '<section class="co-sub co-fin-line"><div class="co-sub-head"><span>CASH TREND · RUNNING BALANCE</span><em>OPEN ' + fmtM(s.opening) + '</em></div><div class="co-chart" id="coFinLine"></div></section>' +
      '</div>' +
      '<section class="co-sub co-fin-led"><div class="co-sub-head"><span>FINANCE LEDGER</span><em>' + state.finance.log.length + ' ENTRIES · NEWEST FIRST</em></div><ul class="co-ledger co-ledger-full">' + state.finance.log.slice(0, 5).map(ledgerRow).join('') + '</ul></section>' +
    '</div>';
  }

  function markupCompanyMilestones() {
    return '<div class="co-sec-head"><div><b>PROGRESSION MILESTONES</b><span>MILESTONES · LIVE ACROSS ALL SCREENS</span></div><em>' + completedMilestones() + ' / ' + MILESTONES.length + ' COMPLETE</em></div>' +
      '<div class="co-ms-list">' + MILESTONES.map(m => {
        const cur = m.cur(), done = cur >= m.goal, pct = clamp(Math.round(cur / m.goal * 100), 0, 100);
        const curTxt = m.id === 'ms_reserve' ? fmtM(cur) + ' / ' + fmtM(m.goal) : cur + ' / ' + m.goal + ' ' + m.unit;
        return '<div class="co-ms-row' + (done ? ' is-done' : '') + '" data-ms="' + m.id + '">' +
          '<span class="co-ms-mark"><svg class="ic"><use href="#' + (done ? 'i-check' : 'i-target') + '"/></svg></span>' +
          '<div class="co-ms-main"><div class="co-ms-top"><b>' + m.name + '</b><em>' + (done ? 'COMPLETE' : curTxt) + '</em></div><small>' + m.desc + '</small><div class="risk-bar"><i style="width:' + pct + '%"></i></div></div>' +
        '</div>';
      }).join('') + '</div>';
  }

  function paintCompanyFinanceCharts() {
    const barHost = $('#coFinBars'), lineHost = $('#coFinLine');
    if (!barHost || !lineHost) return;
    const s = financeSummary();
    /* bar chart — category totals */
    const entries = Object.keys(s.cats).map(k => { const p = k.split('|'); return { kind: p[0], cat: p[1], v: s.cats[k] }; })
      .sort((a, b) => (a.kind === b.kind ? b.v - a.v : (a.kind === 'INCOME' ? -1 : 1)));
    const W = Math.max(200, barHost.clientWidth), H = Math.max(90, barHost.clientHeight);
    const padL = 8, padR = 8, padT = 12, padB = 20;
    const iw = W - padL - padR, ih = H - padT - padB;
    const maxV = Math.max.apply(null, entries.map(e => e.v).concat([1]));
    const slot = iw / Math.max(1, entries.length);
    const bw = Math.max(8, Math.min(34, Math.floor(slot * 0.56)));
    let bars = '';
    entries.forEach((e, i) => {
      const cx = padL + slot * (i + 0.5);
      const h = Math.max(2, Math.round(e.v / maxV * ih));
      const y = padT + ih - h;
      const col = e.kind === 'INCOME' ? '#5be08a' : '#f29a2e';
      bars += '<rect class="co-bar" data-cat="' + e.kind + '-' + e.cat + '" x="' + (cx - bw / 2).toFixed(1) + '" y="' + y + '" width="' + bw + '" height="' + h + '" fill="' + col + '" fill-opacity="' + (e.kind === 'INCOME' ? '.82' : '.72') + '" rx="1"/>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (y - 3) + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="' + (e.kind === 'INCOME' ? '#8fe3ad' : '#ffc98a') + '">' + fmtShortK(e.v) + '</text>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" font-family="Rajdhani, sans-serif" font-weight="600" font-size="8" letter-spacing=".04em" fill="#8fa3a8">' + e.cat + '</text>';
    });
    let bGrid = '';
    for (let i = 0; i <= 2; i++) { const y = padT + ih / 2 * i; bGrid += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="rgba(120,190,205,' + (i === 2 ? .26 : .1) + ')" stroke-width="1" ' + (i < 2 ? 'stroke-dasharray="3 4"' : '') + '/>'; }
    barHost.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" height="100%" aria-hidden="true">' + bGrid + bars + '</svg>';
    /* line chart — running cash balance from ledger */
    const W2 = Math.max(200, lineHost.clientWidth), H2 = Math.max(90, lineHost.clientHeight);
    const pL = 40, pR = 10, pT = 10, pB = 14;
    const iw2 = W2 - pL - pR, ih2 = H2 - pT - pB;
    const chron = state.finance.log.slice().reverse();
    const pts = [s.opening];
    chron.forEach(e => pts.push(pts[pts.length - 1] + finSigned(e)));
    const minV = Math.min.apply(null, pts), maxV2 = Math.max.apply(null, pts);
    const padV = Math.max(2000, (maxV2 - minV) * 0.18);
    const lo = minV - padV, hi = maxV2 + padV;
    const X = i => pL + (pts.length <= 1 ? 0.5 : i / (pts.length - 1)) * iw2;
    const Y = v => pT + (1 - (v - lo) / (hi - lo)) * ih2;
    const lineD = pts.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join(' ');
    const areaD = lineD + ' L' + X(pts.length - 1).toFixed(1) + ' ' + (pT + ih2) + ' L' + X(0).toFixed(1) + ' ' + (pT + ih2) + ' Z';
    let lGrid = '', lYl = '';
    for (let i = 0; i <= 2; i++) {
      const y = pT + ih2 / 2 * i;
      lGrid += '<line x1="' + pL + '" y1="' + y.toFixed(1) + '" x2="' + (W2 - pR) + '" y2="' + y.toFixed(1) + '" stroke="rgba(120,190,205,' + (i === 2 ? .26 : .1) + ')" stroke-width="1" ' + (i < 2 ? 'stroke-dasharray="3 4"' : '') + '/>';
      const v = hi - (hi - lo) / 2 * i;
      lYl += '<text x="' + (pL - 5) + '" y="' + (y + 3).toFixed(1) + '" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="7" fill="#55696f">' + fmtShortK(v) + '</text>';
    }
    const lx = X(pts.length - 1), ly = Y(pts[pts.length - 1]);
    lineHost.innerHTML = '<svg viewBox="0 0 ' + W2 + ' ' + H2 + '" width="100%" height="100%" aria-hidden="true">' +
      '<defs><linearGradient id="coAreaFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#49c6e8" stop-opacity=".34"/><stop offset="100%" stop-color="#49c6e8" stop-opacity="0"/></linearGradient></defs>' +
      lGrid + lYl +
      '<path d="' + areaD + '" fill="url(#coAreaFill)"/>' +
      '<path class="co-line" d="' + lineD + '" fill="none" stroke="#5ecdea" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' +
      pts.map((v, i) => '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="1.7" fill="#a9e6f7"/>').join('') +
      '<circle cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" r="3.2" fill="#eaf9ff"/>' +
    '</svg>';
  }

  function paintCompanyMain() {
    const host = $('#coMain'); if (!host) return;
    const tab = state.companyTab;
    host.innerHTML = tab === 'facilities' ? markupCompanyFacilities()
      : tab === 'research' ? markupCompanyResearch()
      : tab === 'reputation' ? markupCompanyReputation()
      : tab === 'finances' ? markupCompanyFinances()
      : tab === 'milestones' ? markupCompanyMilestones()
      : markupCompanyOverview();
    host.dataset.tab = tab;
    if (tab === 'finances') paintCompanyFinanceCharts();
  }

  function paintCompanyNav() {
    const host = $('#coNav'); if (!host) return;
    host.innerHTML = '<div class="co-nav-head"><svg class="ic"><use href="#i-company"/></svg><b>COMPANY</b></div>' +
      '<div class="co-nav-list" role="tablist">' + companyNavItems().map(it =>
        '<button class="co-nav-item' + (state.companyTab === it[0] ? ' is-active' : '') + '" role="tab" aria-selected="' + (state.companyTab === it[0]) + '" data-co-tab="' + it[0] + '">' +
          '<span class="co-n">' + it[1] + '</span><span class="co-ic"><svg class="ic"><use href="#' + it[3] + '"/></svg></span><b>' + it[2] + '</b>' +
        '</button>').join('') + '</div>' +
      '<div class="co-nav-foot">' +
        '<div class="cnf-row"><span>FUNDS</span><b>' + fmtM(state.funds) + '</b></div>' +
        '<div class="cnf-row"><span>UPKEEP</span><b>' + fmtC(dailyUpkeep()) + '/DAY</b></div>' +
        '<div class="cnf-row"><span>FACILITY LV</span><b>' + totalFacilityLv() + ' / 12</b></div>' +
      '</div>';
  }

  function setCompanyCtxTab(name) {
    $$('.ctx-set-company .ctx-tab').forEach(b => b.classList.toggle('is-active', b.dataset.xtab === name));
    $$('.ctx-set-company .ctx-pane').forEach(p => p.classList.toggle('is-active', p.dataset.xpane === name));
  }

  function paintCompanyCtx() {
    const s = financeSummary();
    const nextMs = MILESTONES.find(m => m.cur() < m.goal);
    const msPct = nextMs ? clamp(Math.round(nextMs.cur() / nextMs.goal * 100), 0, 100) : 100;
    const sum = $('#coCtxSummary');
    if (sum) sum.innerHTML =
      '<div class="ctx-sec-head" style="margin-top:2px">COMPANY PROFILE <span class="sec-count">BLACKLINE PMC</span></div>' +
      '<div class="icx-thumb"><img src="assets/thumb_bonded_warehouse.webp" alt="BLACKLINE forward operating base"><span class="icx-tag">FOB KARSK · DAY ' + state.day + '</span></div>' +
      '<div class="icx-title">BLACKLINE</div><div class="icx-sub">Private military company · Karsk Corridor</div>' +
      '<dl class="kv" style="margin-top:8px">' +
        '<div class="kv-row"><dt>FUNDS</dt><dd class="mono v-amber">' + fmtM(state.funds) + '</dd></div>' +
        '<div class="kv-row"><dt>DAILY UPKEEP</dt><dd class="mono v-red">−' + fmtC(dailyUpkeep()) + ' / day</dd></div>' +
        '<div class="kv-row"><dt>OPERATIVES</dt><dd>' + hiredOps().length + ' contracted · ' + state.operatives.length + ' on file</dd></div>' +
        '<div class="kv-row"><dt>READINESS</dt><dd class="v-green">' + state.readiness + '%</dd></div>' +
        '<div class="kv-row"><dt>FACILITIES</dt><dd>LV ' + totalFacilityLv() + ' / 12</dd></div>' +
        '<div class="kv-row"><dt>RESEARCH</dt><dd>' + researchCount() + ' / ' + RESEARCH_DEFS.length + ' UNLOCKED</dd></div>' +
      '</dl>' +
      '<div class="ctx-rule"></div>' +
      '<div class="ctx-sec-head">NEXT MILESTONE <span class="sec-count">' + (nextMs ? nextMs.name : 'ALL COMPLETE') + '</span></div>' +
      '<div class="risk-bar icx-cap"><i style="width:' + msPct + '%"></i></div>' +
      '<p class="ctx-note">' + (nextMs ? esc(nextMs.desc) + ' — ' + (nextMs.id === 'ms_reserve' ? fmtM(nextMs.cur()) + ' / ' + fmtM(nextMs.goal) : nextMs.cur() + ' / ' + nextMs.goal + ' ' + nextMs.unit) : 'All company milestones complete.') + '</p>' +
      '<div class="ctx-spacer"></div>' +
      '<div class="ctx-handler"><b>SHARED STATE</b><span>Facility and research effects publish live across 02 CONTRACTS, 06 PERSONNEL, 07 INVENTORY, 08 MARKET and 09 INTEL. Faction standing is the same source as 08 MARKET.</span></div>';

    const eff = $('#coCtxEffects');
    if (eff) eff.innerHTML =
      '<div class="ctx-sec-head" style="margin-top:2px">FACILITY EFFECTS <span class="sec-count">' + totalFacilityLv() + ' / 12 LV</span></div>' +
      '<ul class="co-ctx-eff">' + FACILITY_DEFS.map(f => '<li class="' + (facLv(f.id) ? 'is-on' : '') + '"><div><b>' + f.name + ' · LV ' + facLv(f.id) + '</b><em>' + (facLv(f.id) ? 'ACTIVE' : 'BASE') + '</em></div><small>' + (facLv(f.id) ? f.eff(facLv(f.id)) : 'Not upgraded — base values apply') + '</small></li>').join('') + '</ul>' +
      '<div class="ctx-rule"></div>' +
      '<div class="ctx-sec-head">RESEARCH <span class="sec-count">' + researchCount() + ' / ' + RESEARCH_DEFS.length + '</span></div>' +
      '<ul class="co-ctx-eff">' + RESEARCH_DEFS.map(r => '<li class="' + (state.research[r.id] ? 'is-on' : '') + '"><div><b>' + r.name + '</b><em>' + (state.research[r.id] ? 'ACTIVE' : 'LOCKED') + '</em></div><small>' + r.fx + '</small></li>').join('') + '</ul>' +
      '<div class="ctx-rule"></div>' +
      '<p class="ctx-note">Scan cost now ' + fmtM(intelScanCost(state.intelSel)) + ' · risk cut −' + intelRiskCut() + ' · treatment ×' + medbayCostMul().toFixed(2) + ' · trade standing +' + tradeRepGain() + '.</p>';

    const bud = $('#coCtxBudget');
    if (bud) {
      const facRows = FACILITY_DEFS.filter(f => facLv(f.id)).map(f => '<div class="kv-row"><dt>' + f.name + ' LV ' + facLv(f.id) + '</dt><dd class="mono ' + (f.upkeep < 0 ? 'v-green' : 'v-red') + '">' + (f.upkeep < 0 ? '−' : '+') + fmtC(Math.abs(f.upkeep) * facLv(f.id)) + '</dd></div>').join('');
      bud.innerHTML =
        '<div class="ctx-sec-head" style="margin-top:2px">DAILY UPKEEP <span class="sec-count">−' + fmtC(dailyUpkeep()) + ' / DAY</span></div>' +
        '<dl class="kv">' +
          '<div class="kv-row"><dt>HQ LEASE &amp; GROUNDS</dt><dd class="mono">' + fmtC(18000) + '</dd></div>' +
          '<div class="kv-row"><dt>POWER · WATER · COMMS</dt><dd class="mono">' + fmtC(9350) + '</dd></div>' +
          '<div class="kv-row"><dt>LEGAL · INSURANCE · LICENSES</dt><dd class="mono">' + fmtC(18000) + '</dd></div>' +
          '<div class="kv-row"><dt>OPERATIVE RETAINERS</dt><dd class="mono">' + fmtC(wagesTotal()) + '</dd></div>' +
          facRows +
          '<div class="kv-row"><dt>TOTAL / DAY</dt><dd class="mono v-amber">−' + fmtC(dailyUpkeep()) + '</dd></div>' +
        '</dl>' +
        '<div class="ctx-rule"></div>' +
        '<div class="ctx-sec-head">LEDGER SNAPSHOT</div>' +
        '<dl class="kv">' +
          '<div class="kv-row"><dt>TOTAL INCOME</dt><dd class="mono v-green">+' + fmtC(s.income) + '</dd></div>' +
          '<div class="kv-row"><dt>TOTAL EXPENSES</dt><dd class="mono v-red">−' + fmtC(s.expense) + '</dd></div>' +
          '<div class="kv-row"><dt>NET RESULT</dt><dd class="mono">' + fmtDelta(s.net) + '</dd></div>' +
        '</dl>' +
        '<div class="ctx-spacer"></div>' +
        '<div class="ctx-stage"><div class="ctx-stage-head"><span>TOP BAR SYNC</span><span class="mono">LIVE</span></div><p class="ctx-note">Same funds and daily upkeep as the top bar.</p></div>';
    }
  }

  function paintCompanyDock() {
    const info = $('#coDockInfo');
    if (info) info.textContent = 'FUNDS ' + fmtM(state.funds) + ' · UPKEEP ' + fmtC(dailyUpkeep()) + '/DAY';
  }

  function paintCompany() {
    const crumb = $('#coCrumbMeta');
    if (crumb) crumb.textContent = '4 FACILITIES · ' + researchCount() + ' RESEARCH · ' + completedMilestones() + '/' + MILESTONES.length + ' MILESTONES';
    const fm = $('#coFbarMeta');
    if (fm) fm.textContent = 'BLACKLINE PMC · KARSK CORRIDOR · FUNDS ' + fmtM(state.funds) + ' · UPKEEP ' + fmtC(dailyUpkeep()) + '/DAY';
    paintCompanyNav();
    paintCompanyMain();
    paintCompanyCtx();
    paintCompanyDock();
  }

  /* ══════════════════════════════════════════════════════════
     11 ARCHIVE — completed operations, reports, stats, lore
     ══════════════════════════════════════════════════════════ */
  function archiveOutcomeCls(o) { return o === 'SUCCESS' ? 'is-success' : o === 'PARTIAL' ? 'is-partial' : 'is-failed'; }
  function archiveOutcomeIcon(o) { return o === 'SUCCESS' ? 'i-check' : o === 'PARTIAL' ? 'i-clock' : 'i-warn'; }

  function archiveStats() {
    const ops = state.archive.ops;
    const total = ops.length;
    const success = ops.filter(o => o.outcome === 'SUCCESS').length;
    const partial = ops.filter(o => o.outcome === 'PARTIAL').length;
    const failed = ops.filter(o => o.outcome === 'FAILED').length;
    const net = ops.reduce((s, o) => s + (o.net || 0), 0);
    const reward = ops.reduce((s, o) => s + (o.reward || 0), 0);
    const objDone = ops.reduce((s, o) => s + (o.objDone || 0), 0);
    const objTotal = ops.reduce((s, o) => s + (o.objTotal || 3), 0);
    const rate = total ? Math.round(success / total * 100) : 0;
    const best = ops.reduce((b, o) => (!b || (o.net || 0) > (b.net || 0)) ? o : b, null);
    const regions = INTEL_REGIONS.map(r => ({ key: r.key, code: r.code, name: r.name, count: ops.filter(o => o.regionKey === r.key).length }));
    const chrono = ops.slice().reverse();
    let acc = 0;
    const cum = chrono.map(o => (acc += (o.net || 0)));
    return { total, success, partial, failed, net, reward, objDone, objTotal, rate, best, regions, chrono, cum };
  }

  function archiveSections() {
    return [
      ['operations', '01', 'OPERATIONS', 'i-operations'],
      ['reports', '02', 'REPORTS', 'i-doc'],
      ['stats', '03', 'STATS', 'i-target'],
      ['reputation', '04', 'REPUTATION', 'i-shield'],
      ['lore', '05', 'LORE', 'i-layers']
    ];
  }
  function archiveSelected() {
    return state.archive.ops.find(o => o.id === state.archive.sel) || state.archive.ops[0] || null;
  }
  function archiveFiltered() {
    const a = state.archive;
    const q = (a.search || '').trim().toLowerCase();
    let list = a.ops.filter(o => {
      if (a.filter !== 'ALL' && o.outcome !== a.filter) return false;
      if (!q) return true;
      return (o.opId + ' ' + o.title + ' ' + o.region + ' ' + (o.type || '') + ' ' + (o.contractId || '')).toLowerCase().indexOf(q) >= 0;
    });
    const idx = id => state.archive.ops.findIndex(o => o.id === id);
    if (a.sort === 'oldest') list = list.slice().sort((x, y) => idx(y.id) - idx(x.id));
    else if (a.sort === 'net') list = list.slice().sort((x, y) => (y.net || 0) - (x.net || 0));
    else if (a.sort === 'reward') list = list.slice().sort((x, y) => (y.reward || 0) - (x.reward || 0));
    return list;
  }

  /* ── archive lore entries ─────────────────────────────────── */
  function loreDocs() {
    return [
      { id: 'doc:lattice', group: 'WORLD', code: 'DOC-01', title: 'The LATTICE Blackout', tag: '2038-05 · 43 MINUTES',
        body: [
          'In May 2038 the shared cargo tracking network — LATTICE — went dark for forty-three minutes. Port, rail, insurance and customs records all went down together.',
          'When it came back, thousands of containers, vehicles, security rigs and server racks listed different owners on different systems. No mastermind stood behind it: several factions simply took advantage of the gap, and elements inside KTA tidied the accident log afterwards.',
          'Two weeks later BLACKLINE entered the Karsk Corridor. Season 1 begins here — with ownership, and with records.'
        ],
        facts: ['DURATION · 43 MIN', 'SECTOR · KARSK CORRIDOR', 'STATUS · UNRESOLVED'] },
      { id: 'doc:corridor', group: 'WORLD', code: 'DOC-02', title: 'The Karsk Corridor', tag: 'GREY ZONE · 5 REGIONS',
        body: [
          'A semi-autonomous grey corridor between jurisdictions, tied together by the 2033 Karsk Joint Corridor Treaty. Five districts share one customs gate, one dead rail line and one relay spine.',
          'Port Karsk holds the quay and the bonded warehouses. Iron Mile is the rail yard that stopped when the grid fell. Low District sits half-drowned behind a broken levee. North Relay carries every signal in the corridor. Red Basin refines, burns and generates.',
          'Nobody owns the corridor outright — not since the Contractization era handed risk work to private contract markets.'
        ],
        facts: ['PORT KARSK · IRON MILE', 'LOW DISTRICT · NORTH RELAY', 'RED BASIN'] },
      { id: 'doc:contracts', group: 'WORLD', code: 'DOC-03', title: 'The Grey Contract Era', tag: '2030s · CONTRACTIZATION',
        body: [
          'States stepped back from risk work — recovery, escort, extraction, evidence — and let private companies bid for it on open contract boards. Warrants, contract rights, local passage and salvage claims became the corridor\'s currencies of authority.',
          'BLACKLINE is one of those companies: a small PMC that arrived after the blackout and bids against VSG, Greyhook, SML Security, KCDL and ORAM field teams on the same boards.',
          'Every operation is logged, every log can be disputed — and the archive is the only record BLACKLINE can call its own.'
        ],
        facts: ['WARRANT · CONTRACT RIGHT', 'LOCAL PASSAGE · SALVAGE CLAIM', 'NEUTRAL MARK'] }
    ];
  }
  const LORE_FAC_CODE = { kta: 'KTA', sml: 'SML', oram: 'ORM', vsg: 'VSG', greyhook: 'GHK', kcdl: 'KCDL' };
  function loreEntries() {
    const out = [];
    INTEL_REGIONS.forEach(r => {
      out.push({ id: 'region:' + r.key, group: 'REGIONS', code: r.code, title: r.name, tag: r.sub.toUpperCase(),
        body: [r.desc, r.readout.join(' · ')],
        facts: ['SITES · ' + r.sites, 'THREAT · ' + regionThreat(r.key) + ' / 100'] });
    });
    Object.keys(FACTIONS).forEach(k => {
      const f = FACTIONS[k];
      out.push({ id: 'faction:' + k, group: 'FACTIONS', code: (LORE_FAC_CODE[k] || k.toUpperCase().slice(0, 3)), title: f.name, tag: f.full.toUpperCase(),
        body: [f.role + '.', f.note],
        facts: ['STANDING · ' + state.rep[k] + ' / 100'] });
    });
    loreDocs().forEach(d => out.push(d));
    return out;
  }

  /* ── archive open / section switch ────────────────────────── */
  function openArchive(section) {
    if (state.screen === 'debrief' && state.lastMission && !state.lastMission.returnedToHq) applyReturnState();
    if (section) state.archive.section = section;
    showScreen('archive');
    paintArchive();
  }
  function setArchiveSection(section) {
    if (['operations', 'reports', 'stats', 'reputation', 'lore'].indexOf(section) < 0) return;
    state.archive.section = section;
    if (state.screen !== 'archive') { openArchive(section); return; }
    paintArchive();
  }
  function setArchiveCtxTab(name) {
    $$('.ctx-set-archive .ctx-tab').forEach(b => b.classList.toggle('is-active', b.dataset.artab === name));
    $$('.ctx-set-archive .ctx-pane').forEach(p => p.classList.toggle('is-active', p.dataset.arpane === name));
  }

  function archiveRecordFromResult(res) {
    const C = res.contract || CONTRACT;
    const id = 'AR-' + String(state.archive.seq++).padStart(2, '0');
    const sq = res.roster.map(r => ({ id: r.id, name: r.name, role: r.role, img: r.img, hp: r.startHp + '→' + r.hp, delta: r.hp - r.startHp, status: r.status, stCls: r.stCls }));
    const log = res.events.map(e => ({ t: e.t, kind: e.kind, text: e.text }));
    return {
      id: id, opId: res.opId, contractId: res.contractId, title: C.title, type: C.type,
      region: C.region, regionKey: C.regionKey, thumb: C.thumb,
      outcome: res.outcome, day: 'DAY ' + state.day, date: nowStamp().slice(0, 5),
      reward: res.gross, net: res.netProfit, basePay: res.basePay, loot: res.lootTotal, bonus: res.cleanBonus + res.lossCover, costs: res.costs,
      objDone: res.objDone, objTotal: 3, contacts: res.contacts, injured: res.injuredCount, critical: res.criticalCount,
      objectives: res.objectives,
      squad: sq, summary: buildSummary(res), aar: buildAar(res), log: log, lootItems: res.loot.slice(), live: true
    };
  }

  /* ── archive nav ──────────────────────────────────────────── */
  function paintArchiveNav() {
    const host = $('#arNav'); if (!host) return;
    const st = archiveStats();
    host.innerHTML = '<div class="co-nav-head"><svg class="ic"><use href="#i-archive"/></svg><b>ARCHIVE</b></div>' +
      '<div class="co-nav-list" role="tablist">' + archiveSections().map(it =>
        '<button class="co-nav-item' + (state.archive.section === it[0] ? ' is-active' : '') + '" role="tab" aria-selected="' + (state.archive.section === it[0]) + '" data-ar-section="' + it[0] + '">' +
          '<span class="co-n">' + it[1] + '</span><span class="co-ic"><svg class="ic"><use href="#' + it[3] + '"/></svg></span><b>' + it[2] + '</b>' +
        '</button>').join('') + '</div>' +
      '<div class="co-nav-foot">' +
        '<div class="cnf-row"><span>RECORDS</span><b>' + st.total + '</b></div>' +
        '<div class="cnf-row"><span>SUCCESS</span><b>' + st.rate + '%</b></div>' +
        '<div class="cnf-row"><span>NET TOTAL</span><b>' + fmtDelta(st.net) + '</b></div>' +
      '</div>';
  }

  /* ── 11 · OPERATIONS ──────────────────────────────────────── */
  function archiveRowsHtml(list, sel) {
    if (!list.length) return '<div class="ar-empty">NO RECORDS MATCH THIS QUERY — CLEAR SEARCH OR FILTER</div>';
    return list.map(o =>
      '<button class="ar-row' + (sel && o.id === sel.id ? ' is-sel' : '') + '" data-ar-op="' + o.id + '" aria-pressed="' + (sel && o.id === sel.id) + '">' +
        '<span class="ar-row-ico ' + archiveOutcomeCls(o.outcome) + '"><svg class="ic"><use href="#' + archiveOutcomeIcon(o.outcome) + '"/></svg></span>' +
        '<span class="ar-row-main"><b>' + esc(o.opId + ' · ' + o.title) + '</b><small>' + esc((o.type || '').toUpperCase() + ' · ' + String(o.day || '').replace(/^DAY\s+/, 'D') + ' · ' + o.date + ' · ' + (o.regionKey || '').toUpperCase()) + '</small></span>' +
        '<span class="ar-row-out ' + archiveOutcomeCls(o.outcome) + '">' + o.outcome + '</span>' +
        '<span class="ar-row-net mono ' + (o.net >= 0 ? 'pos' : 'neg') + '">' + fmtDelta(o.net) + '</span>' +
      '</button>').join('');
  }
  function markupArchiveDetail(o) {
    const objs = o.objectives || { retrieve: (o.objDone || 0) >= 1, extract: (o.objDone || 0) >= 2, casualties: (o.objDone || 0) >= 3 };
    const objChip = (label, v) => '<span class="ar-det-obj ' + (v ? 'is-done' : 'is-miss') + '"><svg class="ic"><use href="#' + (v ? 'i-check' : 'i-warn') + '"/></svg>' + label + '</span>';
    const squad = (o.squad || []).map(s => '<span class="ar-sq-chip"><img src="' + s.img + '" alt=""><span><b>' + esc(s.name) + '</b><small>' + esc(s.hp) + '</small></span></span>').join('');
    const logs = (o.log || []).map(e => '<div class="ar-log-row k-' + e.kind + '"><span class="lt">' + esc(e.t) + '</span><span class="lk">' + e.kind + '</span><span class="lx">' + esc(e.text) + '</span></div>').join('');
    return '<div class="ar-det-head">' +
        '<span class="ar-det-thumb"><img src="' + o.thumb + '" alt=""></span>' +
        '<div class="ar-det-title"><b>' + esc(o.opId + ' · ' + o.title) + '</b><small>' + esc((o.contractId || 'ARCHIVE') + ' · ' + (o.type || '').toUpperCase()) + '</small></div>' +
        '<span class="ar-row-out ' + archiveOutcomeCls(o.outcome) + '">' + o.outcome + '</span>' +
      '</div>' +
      '<p class="ar-det-sum">' + esc(o.summary) + '</p>' +
      '<div class="ar-det-objs">' + objChip('RETRIEVE', !!objs.retrieve) + objChip('EXTRACT', !!objs.extract) + objChip('CASUALTIES', !!objs.casualties) + '</div>' +
      '<div class="ar-det-fin">' +
        '<div class="ar-fin-b"><span>REWARD</span><b>' + fmtC(o.reward || 0) + '</b></div>' +
        '<div class="ar-fin-b"><span>NET PROFIT</span><b class="' + (o.net >= 0 ? 'pos' : 'neg') + '">' + fmtDelta(o.net) + '</b></div>' +
        '<div class="ar-fin-b"><span>COSTS</span><b>' + fmtC(o.costs || 0) + '</b></div>' +
        '<div class="ar-fin-b"><span>OBJECTIVES</span><b>' + (o.objDone || 0) + ' / ' + (o.objTotal || 3) + '</b></div>' +
      '</div>' +
      '<div class="ar-det-squad">' + (squad || '<span class="ar-sq-chip"><span><b>NO SQUAD ON FILE</b></span></span>') + '</div>' +
      '<div class="ar-det-loghead">AAR LOG <span>' + (o.log || []).length + ' EVENTS · ' + esc(o.day + ' ' + o.date) + '</span></div>' +
      '<div class="ar-det-log">' + (logs || '<div class="ar-empty">NO LOG ENTRIES</div>') + '</div>';
  }
  function markupArchiveOps() {
    const a = state.archive;
    const list = archiveFiltered();
    if (list.length && !list.some(o => o.id === a.sel)) { a.sel = list[0].id; a.reportSel = a.sel; }
    const sel = list.find(o => o.id === a.sel) || null;
    const chips = ['ALL', 'SUCCESS', 'PARTIAL', 'FAILED'].map(c =>
      '<button class="ar-chip' + (a.filter === c ? ' is-active' : '') + '" data-ar-filter="' + c + '">' + c + '</button>').join('');
    const sortOpts = [['newest', 'NEWEST'], ['oldest', 'OLDEST'], ['net', 'NET HIGH'], ['reward', 'REWARD HIGH']].map(s =>
      '<option value="' + s[0] + '"' + (a.sort === s[0] ? ' selected' : '') + '>' + s[1] + '</option>').join('');
    return '<div class="ar-ops">' +
      '<div class="ar-ops-bar">' +
        '<label class="ar-search"><svg class="ic"><use href="#i-intel"/></svg><input id="arSearch" type="search" placeholder="SEARCH OP ID · REGION · TITLE" aria-label="Search archive" value="' + esc(a.search || '') + '"></label>' +
        '<div class="ar-chips" role="tablist">' + chips + '</div>' +
        '<select class="ar-sort" id="arSort" aria-label="Sort archive">' + sortOpts + '</select>' +
        '<span class="ar-count" id="arCount">' + list.length + ' / ' + a.ops.length + '</span>' +
      '</div>' +
      '<div class="ar-ops-grid">' +
        '<div class="ar-list" id="arList">' + archiveRowsHtml(list, sel) + '</div>' +
        '<aside class="ar-detail" id="arDetail">' + (sel ? markupArchiveDetail(sel) : '<div class="ar-empty">NO RECORD SELECTED</div>') + '</aside>' +
      '</div>' +
    '</div>';
  }
  function paintArchiveOpsBody() {
    if (state.screen !== 'archive' || state.archive.section !== 'operations') return;
    const a = state.archive, list = archiveFiltered();
    if (list.length && !list.some(o => o.id === a.sel)) { a.sel = list[0].id; a.reportSel = a.sel; }
    const sel = list.find(o => o.id === a.sel) || null;
    const host = $('#arList'); if (host) host.innerHTML = archiveRowsHtml(list, sel);
    const cnt = $('#arCount'); if (cnt) cnt.textContent = list.length + ' / ' + a.ops.length;
    const det = $('#arDetail'); if (det) det.innerHTML = sel ? markupArchiveDetail(sel) : '<div class="ar-empty">NO RECORD SELECTED</div>';
    paintArchiveCtx();
  }

  /* ── 11 · REPORTS ─────────────────────────────────────────── */
  function markupArchiveReports() {
    const a = state.archive;
    const list = a.ops;
    if (!list.length) return '<div class="ar-empty">NO MISSION REPORTS ON FILE</div>';
    if (!a.reportSel || !list.some(o => o.id === a.reportSel)) a.reportSel = (archiveSelected() || list[0]).id;
    const sel = list.find(o => o.id === a.reportSel) || list[0];
    const rows = list.map(o =>
      '<button class="ar-rep-row' + (o.id === sel.id ? ' is-sel' : '') + '" data-ar-report="' + o.id + '">' +
        '<span class="ar-rep-top"><b>' + esc(o.opId) + '</b><span class="ar-row-out ' + archiveOutcomeCls(o.outcome) + '">' + o.outcome + '</span></span>' +
        '<small>' + esc(o.title + ' · ' + o.day + ' ' + o.date) + '</small>' +
      '</button>').join('');
    const stats = '<div class="ar-doc-stats">' +
      '<div class="ar-fin-b"><span>OBJECTIVES</span><b>' + (sel.objDone || 0) + ' / ' + (sel.objTotal || 3) + '</b></div>' +
      '<div class="ar-fin-b"><span>CONTACTS</span><b>' + (sel.contacts || 0) + '</b></div>' +
      '<div class="ar-fin-b"><span>INJURED</span><b>' + (sel.injured || 0) + ' / ' + (sel.squad || []).length + '</b></div>' +
      '<div class="ar-fin-b"><span>NET PROFIT</span><b class="' + (sel.net >= 0 ? 'pos' : 'neg') + '">' + fmtDelta(sel.net) + '</b></div>' +
    '</div>';
    const logRows = (sel.log || []).map(e => '<div class="ar-log-row k-' + e.kind + '"><span class="lt">' + esc(e.t) + '</span><span class="lk">' + e.kind + '</span><span class="lx">' + esc(e.text) + '</span></div>').join('');
    return '<div class="ar-reports">' +
      '<div class="ar-rep-list">' + rows + '</div>' +
      '<div class="ar-doc">' +
        '<div class="ar-doc-head"><div><span class="ar-doc-k">AFTER ACTION REPORT · ' + esc(sel.opId) + '</span><b>' + esc(sel.title + ' · ' + (sel.type || '')) + '</b><span class="ar-doc-sub">' + esc(sel.day + ' ' + sel.date + ' · ' + sel.region + ' · ' + (sel.contractId || '—')) + '</span></div>' +
        '<span class="ar-row-out ' + archiveOutcomeCls(sel.outcome) + '">' + sel.outcome + '</span></div>' +
        '<div class="ar-doc-scroll">' +
          stats +
          '<div class="ar-doc-h">MISSION SUMMARY</div><p class="ar-doc-p">' + esc(sel.summary) + '</p>' +
          '<div class="ar-doc-h">AFTER ACTION REVIEW</div><p class="ar-doc-p">' + esc(sel.aar) + '</p>' +
          '<div class="ar-doc-h">AAR EVENT LOG · ' + (sel.log || []).length + ' ENTRIES</div>' + logRows +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ── 11 · STATISTICS & ANALYTICS ──────────────────────────── */
  function markupArchiveStats() {
    const st = archiveStats();
    const kpi = (label, value, sub, cls) => '<div class="ar-kpi"><span>' + label + '</span><b class="' + (cls || '') + '">' + value + '</b><small>' + sub + '</small></div>';
    return '<div class="ar-stats" id="arStats">' +
      '<div class="ar-kpis">' +
        kpi('TOTAL OPERATIONS', st.total, st.success + 'S · ' + st.partial + 'P · ' + st.failed + 'F') +
        kpi('SUCCESS RATE', st.rate + '%', 'CLEAN RESULTS', st.rate >= 50 ? 'v-green' : 'v-amber') +
        kpi('CUMULATIVE NET', fmtDelta(st.net), 'ALL RECORDS', st.net >= 0 ? 'v-green' : 'v-red') +
        kpi('TOTAL REWARDS', fmtC(st.reward), 'GROSS PAYOUTS') +
        kpi('AVG NET / OP', fmtDelta(st.total ? Math.round(st.net / st.total) : 0), 'PER RECORD') +
        kpi('OBJECTIVES', st.objDone + ' / ' + st.objTotal, Math.round(st.objTotal ? st.objDone / st.objTotal * 100 : 0) + '% COMPLETE') +
      '</div>' +
      '<div class="ar-charts">' +
        '<div class="ar-chart"><div class="ar-chart-head"><b>SUCCESS RATE</b><em>' + st.rate + '% · ' + st.success + ' / ' + st.total + '</em></div><div class="ar-chart-body" id="arChartRate"></div></div>' +
        '<div class="ar-chart"><div class="ar-chart-head"><b>CUMULATIVE NET PROFIT</b><em>' + fmtDelta(st.net) + '</em></div><div class="ar-chart-body" id="arChartProfit"></div></div>' +
        '<div class="ar-chart"><div class="ar-chart-head"><b>OPERATIONS BY REGION</b><em>5 SECTORS</em></div><div class="ar-chart-body" id="arChartRegion"></div></div>' +
        '<div class="ar-chart"><div class="ar-chart-head"><b>OUTCOME MIX</b><em>' + st.total + ' RECORDS</em></div><div class="ar-chart-body" id="arChartOutcome"></div></div>' +
      '</div>' +
    '</div>';
  }
  function arDonutSvg(st) {
    const R = 34, C = 2 * Math.PI * R;
    const segs = [['#4fd27a', st.success], ['#f29a2e', st.partial], ['#f2614b', st.failed]];
    let off = 0, arcs = '';
    segs.forEach(s => {
      const len = C * (st.total ? s[1] / st.total : 0);
      if (len > 0) {
        arcs += '<circle cx="54" cy="56" r="' + R + '" fill="none" stroke="' + s[0] + '" stroke-width="9" stroke-dasharray="' + len.toFixed(1) + ' ' + (C - len).toFixed(1) + '" stroke-dashoffset="' + (-off).toFixed(1) + '" transform="rotate(-90 54 56)"/>';
        off += len;
      }
    });
    return '<svg viewBox="0 0 190 112" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
      '<circle cx="54" cy="56" r="' + R + '" fill="none" stroke="rgba(94,205,234,.12)" stroke-width="9"/>' + arcs +
      '<text x="54" y="58" text-anchor="middle" font-family="Rajdhani, sans-serif" font-weight="700" font-size="17" fill="#eef3f2">' + st.rate + '%</text>' +
      '<text x="54" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6" fill="#7f959b">SUCCESS</text>' +
      '<circle cx="112" cy="30" r="4" fill="#4fd27a"/><text x="121" y="33" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#b9c9cc">SUCCESS ' + st.success + '</text>' +
      '<circle cx="112" cy="50" r="4" fill="#f29a2e"/><text x="121" y="53" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#b9c9cc">PARTIAL ' + st.partial + '</text>' +
      '<circle cx="112" cy="70" r="4" fill="#f2614b"/><text x="121" y="73" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#b9c9cc">FAILED ' + st.failed + '</text>' +
      '<text x="112" y="94" font-family="JetBrains Mono, monospace" font-size="7" fill="#7f959b">TOTAL ' + st.total + ' OPS</text>' +
    '</svg>';
  }
  function arProfitSvg(st) {
    const W = 320, H = 130, pL = 36, pR = 10, pT = 12, pB = 20;
    const iw = W - pL - pR, ih = H - pT - pB;
    const pts = st.cum, n = pts.length;
    if (!n) return '<svg viewBox="0 0 320 130" aria-hidden="true"></svg>';
    const max = Math.max(10, Math.max.apply(null, pts));
    const min = Math.min(0, Math.min.apply(null, pts));
    const span = Math.max(1, max - min);
    const X = i => pL + (n <= 1 ? iw / 2 : (i / (n - 1)) * iw);
    const Y = v => pT + (1 - (v - min) / span) * ih;
    const lineD = pts.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join(' ');
    const areaD = lineD + ' L' + X(n - 1).toFixed(1) + ' ' + (pT + ih) + ' L' + pL + ' ' + (pT + ih) + ' Z';
    let grid = '';
    [0, .5, 1].forEach(f => {
      const y = pT + ih * f;
      grid += '<line x1="' + pL + '" y1="' + y.toFixed(1) + '" x2="' + (W - pR) + '" y2="' + y.toFixed(1) + '" stroke="rgba(120,190,205,.14)" stroke-width="1"' + (f === 1 ? '' : ' stroke-dasharray="3 4"') + '/>';
    });
    const yl = '<text x="' + (pL - 4) + '" y="' + (pT + 3) + '" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#55696f">' + fmtShortK(max) + '</text>' +
      '<text x="' + (pL - 4) + '" y="' + (pT + ih / 2 + 3).toFixed(1) + '" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#55696f">' + fmtShortK((max + min) / 2) + '</text>' +
      '<text x="' + (pL - 4) + '" y="' + (pT + ih + 3).toFixed(1) + '" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#55696f">' + fmtShortK(min) + '</text>';
    let xl = '';
    const step = Math.max(1, Math.ceil((n - 1) / 3));
    st.chrono.forEach((o, i) => {
      if (i % step === 0 || i === n - 1) xl += '<text x="' + X(i).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#55696f">' + esc(String(o.opId).replace('OP-', '')) + '</text>';
    });
    const dots = pts.map((v, i) => '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="2" fill="#a9e6f7"/>').join('');
    return '<svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
      '<defs><linearGradient id="arAreaFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#49c6e8" stop-opacity=".34"/><stop offset="100%" stop-color="#49c6e8" stop-opacity="0"/></linearGradient></defs>' +
      grid + yl + xl +
      '<path d="' + areaD + '" fill="url(#arAreaFill)"/>' +
      '<path d="' + lineD + '" fill="none" stroke="#5ecdea" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' + dots +
    '</svg>';
  }
  function arRegionSvg(st) {
    const W = 300, H = 130, pL = 88, pR = 26, pT = 10, pB = 8;
    const n = st.regions.length;
    const rowH = (H - pT - pB) / n;
    const maxC = Math.max(1, Math.max.apply(null, st.regions.map(r => r.count)));
    let rows = '';
    st.regions.forEach((r, i) => {
      const y = pT + i * rowH;
      const cy = y + rowH / 2;
      const bw = (W - pL - pR) * (r.count / maxC);
      rows += '<text x="' + (pL - 6) + '" y="' + (cy + 2.5).toFixed(1) + '" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#9fb2b6">' + r.code + ' · ' + esc(r.name.toUpperCase()) + '</text>' +
        '<rect x="' + pL + '" y="' + (cy - 4).toFixed(1) + '" width="' + (W - pL - pR) + '" height="8" fill="rgba(94,205,234,.08)" stroke="rgba(120,190,205,.18)" stroke-width="0.6"/>' +
        '<rect x="' + pL + '" y="' + (cy - 4).toFixed(1) + '" width="' + Math.max(r.count ? 3 : 0, bw).toFixed(1) + '" height="8" fill="' + (r.count ? '#f29a2e' : 'none') + '"/>' +
        '<text x="' + (W - pR + 6) + '" y="' + (cy + 2.5).toFixed(1) + '" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#eef3f2">' + r.count + '</text>';
    });
    return '<svg viewBox="0 0 300 130" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + rows + '</svg>';
  }
  function arOutcomeSvg(st) {
    const W = 300, H = 130, pL = 62, pR = 26, pT = 14, pB = 8;
    const segs = [['SUCCESS', st.success, '#4fd27a'], ['PARTIAL', st.partial, '#f29a2e'], ['FAILED', st.failed, '#f2614b']];
    const maxV = Math.max(1, st.total);
    const rowH = (H - pT - pB) / 3;
    let out = '';
    segs.forEach((s, i) => {
      const cy = pT + i * rowH + rowH / 2;
      const bw = (W - pL - pR) * (s[1] / maxV);
      out += '<text x="' + (pL - 6) + '" y="' + (cy + 2.5).toFixed(1) + '" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#9fb2b6">' + s[0] + '</text>' +
        '<rect x="' + pL + '" y="' + (cy - 5).toFixed(1) + '" width="' + (W - pL - pR) + '" height="10" fill="rgba(94,205,234,.08)" stroke="rgba(120,190,205,.18)" stroke-width="0.6"/>' +
        '<rect x="' + pL + '" y="' + (cy - 5).toFixed(1) + '" width="' + Math.max(s[1] ? 3 : 0, bw).toFixed(1) + '" height="10" fill="' + s[2] + '"/>' +
        '<text x="' + (W - pR + 6) + '" y="' + (cy + 2.5).toFixed(1) + '" font-family="JetBrains Mono, monospace" font-size="8" fill="#eef3f2">' + s[1] + '</text>';
    });
    return '<svg viewBox="0 0 300 130" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + out + '</svg>';
  }
  function paintArchiveCharts() {
    const st = archiveStats();
    const a = $('#arChartRate'); if (a) a.innerHTML = arDonutSvg(st);
    const b = $('#arChartProfit'); if (b) b.innerHTML = arProfitSvg(st);
    const c = $('#arChartRegion'); if (c) c.innerHTML = arRegionSvg(st);
    const d = $('#arChartOutcome'); if (d) d.innerHTML = arOutcomeSvg(st);
  }

  /* ── 11 · REPUTATION ──────────────────────────────────────── */
  function archiveRepLabel(v) {
    return v >= 70 ? ['ALLIED', 'is-allied'] : v >= 55 ? ['FRIENDLY', 'is-friendly'] : v >= 40 ? ['NEUTRAL', ''] : v >= 25 ? ['WARY', 'is-wary'] : ['HOSTILE', 'is-hostile'];
  }
  function markupArchiveReputation() {
    const st = archiveStats();
    const facRows = Object.keys(FACTIONS).map(k => {
      const f = FACTIONS[k], v = state.rep[k];
      return '<div class="ar-fac-row">' +
        '<span class="ar-fac-ic"><svg class="ic"><use href="#' + f.icon + '"/></svg></span>' +
        '<span class="ar-fac-main"><b>' + esc(f.name + ' · ' + f.full.toUpperCase()) + '</b><small>' + esc(f.role) + '</small></span>' +
        '<span class="ar-fac-bar"><i style="width:' + clamp(v, 0, 100) + '%"></i></span>' +
        '<span class="ar-fac-rep mono">' + v + '</span>' +
      '</div>';
    }).join('');
    const ops = state.archive.ops;
    const rec = state.operatives.map(o => {
      let n = 0, ok = 0;
      ops.forEach(a => { (a.squad || []).forEach(s => { if (s.id === o.id) { n += 1; if (a.outcome === 'SUCCESS') ok += 1; } }); });
      return { o: o, n: n, ok: ok };
    }).filter(r => r.n > 0).sort((a, b) => b.n - a.n);
    const recRows = rec.map(r =>
      '<div class="ar-srv-row">' +
        '<span class="ar-srv-port"><img src="' + r.o.img + '" alt=""></span>' +
        '<span class="ar-fac-main"><b>' + esc(r.o.name) + '</b><small>' + esc(r.o.role) + '</small></span>' +
        '<span class="ar-srv-n"><em>' + r.n + '</em> OPS</span>' +
        '<span class="ar-srv-n"><em>' + (r.n ? Math.round(r.ok / r.n * 100) : 0) + '%</em> WIN</span>' +
      '</div>').join('');
    return '<div class="ar-rep">' +
      '<div class="ar-panel">' +
        '<div class="mp-bhead"><b>FACTION STANDING</b><span>SHARED WITH 08 MARKET · <em>' + Object.keys(FACTIONS).length + ' FACTIONS</em></span></div>' +
        facRows +
        '<p class="ar-note">Shared standing ledger — 08 MARKET, 09 INTEL and 12 SYNDICATE write the same six values.</p>' +
      '</div>' +
      '<div class="ar-panel">' +
        '<div class="mp-bhead"><b>SERVICE RECORDS</b><span>ARCHIVE SQUAD HISTORY · <em>' + st.total + ' OPS</em></span></div>' +
        '<div class="ar-srv-list">' + (recRows || '<div class="ar-empty">NO OPERATIVE RECORDS YET</div>') + '</div>' +
        '<div class="ar-rep-foot">' +
          '<div class="ar-rep-stat"><span>MOST DEPLOYED</span><b>' + (rec[0] ? esc(rec[0].o.name) : '—') + '</b></div>' +
          '<div class="ar-rep-stat"><span>BEST SINGLE OP</span><b>' + (st.best ? esc(st.best.opId + ' · ' + fmtDelta(st.best.net || 0)) : '—') + '</b></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ── 11 · LORE & WORLD ENTRIES ────────────────────────────── */
  function markupArchiveLore() {
    const entries = loreEntries();
    if (!entries.some(e => e.id === state.archive.loreSel)) state.archive.loreSel = entries[0].id;
    const sel = entries.find(e => e.id === state.archive.loreSel) || entries[0];
    const groups = ['REGIONS', 'FACTIONS', 'WORLD'];
    const listHtml = groups.map(g => {
      const items = entries.filter(e => e.group === g);
      return '<div class="ar-lore-grp">' + g + ' · ' + items.length + '</div>' + items.map(e =>
        '<button class="ar-lore-item' + (e.id === sel.id ? ' is-sel' : '') + '" data-ar-lore="' + e.id + '">' +
        '<span class="lc">' + esc(e.code) + '</span><b>' + esc(e.title.toUpperCase()) + '</b></button>').join('');
    }).join('');
    const paras = sel.body.map(p => '<p class="ar-doc-p">' + esc(p) + '</p>').join('');
    const facts = (sel.facts || []).map(f => '<span class="mp-tag">' + esc(f) + '</span>').join('');
    return '<div class="ar-lore">' +
      '<div class="ar-lore-list">' + listHtml + '</div>' +
      '<div class="ar-doc ar-article">' +
        '<div class="ar-doc-head"><div><span class="ar-doc-k">' + esc(sel.group + ' · ' + sel.code) + '</span><b>' + esc(sel.title) + '</b><span class="ar-doc-sub">' + esc(sel.tag || '') + '</span></div>' +
        '<span class="mp-tag is-cyan">LORE ENTRY</span></div>' +
        '<div class="ar-doc-scroll">' + paras + '<div class="mp-tags">' + facts + '</div></div>' +
      '</div>' +
    '</div>';
  }

  /* ── archive main / ctx / dock ────────────────────────────── */
  function paintArchiveMain() {
    const host = $('#arMain'); if (!host) return;
    const sec = state.archive.section;
    host.innerHTML = sec === 'reports' ? markupArchiveReports()
      : sec === 'stats' ? markupArchiveStats()
      : sec === 'reputation' ? markupArchiveReputation()
      : sec === 'lore' ? markupArchiveLore()
      : markupArchiveOps();
    host.dataset.tab = sec;
    if (sec === 'stats') paintArchiveCharts();
  }
  function paintArchiveCtx() {
    const st = archiveStats(), sel = archiveSelected();
    const rec = $('#arCtxRecord');
    if (rec && sel) {
      const shortSum = String(sel.summary || '').split('. ')[0] + '.';
      rec.innerHTML =
        '<div class="icx-thumb"><img src="' + sel.thumb + '" alt="' + esc(sel.title) + ' operation record"><span class="icx-tag">' + esc(sel.opId + ' · ' + sel.day) + '</span></div>' +
        '<div class="icx-title">' + esc(sel.title) + '</div><div class="icx-sub">' + esc((sel.type || '') + ' · ' + sel.region) + '</div>' +
        '<dl class="kv" style="margin-top:8px">' +
          '<div class="kv-row"><dt>OUTCOME</dt><dd class="' + (sel.outcome === 'SUCCESS' ? 'v-green' : sel.outcome === 'PARTIAL' ? 'v-amber' : 'v-red') + '">' + sel.outcome + '</dd></div>' +
          '<div class="kv-row"><dt>DATE</dt><dd class="mono">' + esc(sel.day + ' · ' + sel.date) + '</dd></div>' +
          '<div class="kv-row"><dt>REWARD</dt><dd class="mono">' + fmtC(sel.reward || 0) + '</dd></div>' +
          '<div class="kv-row"><dt>NET PROFIT</dt><dd class="mono ' + (sel.net >= 0 ? 'v-green' : 'v-red') + '">' + fmtDelta(sel.net) + '</dd></div>' +
          '<div class="kv-row"><dt>OBJECTIVES</dt><dd class="mono">' + (sel.objDone || 0) + ' / ' + (sel.objTotal || 3) + '</dd></div>' +
          '<div class="kv-row"><dt>SQUAD</dt><dd>' + esc((sel.squad || []).map(s => s.name).join(' · ')) + '</dd></div>' +
        '</dl>' +
        '<div class="ctx-rule"></div>' +
        '<div class="ctx-sec-head">RECORD NOTE <span class="sec-count">' + esc(sel.contractId || 'ARCHIVE') + '</span></div>' +
        '<p class="ctx-note">' + esc(shortSum) + '</p>' +
        '<div class="ctx-spacer"></div>' +
        '<div class="ctx-handler"><b>ARCHIVE LINK</b><span>Filed from 05 DEBRIEF on return to HQ. Charts update with every record.</span></div>';
    }
    const stats = $('#arCtxStats');
    if (stats) stats.innerHTML =
      '<div class="ctx-sec-head" style="margin-top:2px">ARCHIVE ANALYTICS <span class="sec-count">' + st.total + ' RECORDS</span></div>' +
      '<dl class="kv">' +
        '<div class="kv-row"><dt>TOTAL OPS</dt><dd class="mono">' + st.total + '</dd></div>' +
        '<div class="kv-row"><dt>SUCCESS RATE</dt><dd class="mono ' + (st.rate >= 50 ? 'v-green' : 'v-amber') + '">' + st.rate + '%</dd></div>' +
        '<div class="kv-row"><dt>CUMULATIVE NET</dt><dd class="mono ' + (st.net >= 0 ? 'v-green' : 'v-red') + '">' + fmtDelta(st.net) + '</dd></div>' +
        '<div class="kv-row"><dt>TOTAL REWARDS</dt><dd class="mono">' + fmtC(st.reward) + '</dd></div>' +
        '<div class="kv-row"><dt>AVG NET / OP</dt><dd class="mono">' + fmtDelta(st.total ? Math.round(st.net / st.total) : 0) + '</dd></div>' +
        '<div class="kv-row"><dt>OBJECTIVES</dt><dd class="mono">' + st.objDone + ' / ' + st.objTotal + '</dd></div>' +
      '</dl>' +
      '<div class="ctx-rule"></div>' +
      '<div class="ctx-sec-head">OUTCOME MIX</div>' +
      '<div class="ar-ctx-mix">' +
        '<div class="ar-ctx-row"><span>SUCCESS</span><b class="v-green">' + st.success + '</b></div>' +
        '<div class="ar-ctx-row"><span>PARTIAL</span><b class="v-amber">' + st.partial + '</b></div>' +
        '<div class="ar-ctx-row"><span>FAILED</span><b class="v-red">' + st.failed + '</b></div>' +
      '</div>' +
      '<div class="ctx-spacer"></div>' +
      '<div class="ctx-handler"><b>SYNCED</b><span>Charts recompute from the archive list on every return to HQ.</span></div>';
    const world = $('#arCtxWorld');
    if (world) {
      const docs = loreDocs();
      world.innerHTML =
        '<div class="ctx-sec-head" style="margin-top:2px">LORE &amp; WORLD ENTRIES <span class="sec-count">' + (INTEL_REGIONS.length + Object.keys(FACTIONS).length + docs.length) + ' ENTRIES</span></div>' +
        '<div class="icx-thumb"><img src="assets/karsk_corridor_map.webp" alt="Karsk Corridor world map"><span class="icx-tag">KARSK CORRIDOR</span></div>' +
        '<div class="icx-title">Karsk Corridor</div><div class="icx-sub">5 regions · 6 factions · ' + docs.length + ' world documents</div>' +
        '<dl class="kv" style="margin-top:8px">' +
          '<div class="kv-row"><dt>REGIONS</dt><dd class="mono">' + INTEL_REGIONS.length + '</dd></div>' +
          '<div class="kv-row"><dt>FACTIONS</dt><dd class="mono">' + Object.keys(FACTIONS).length + '</dd></div>' +
          '<div class="kv-row"><dt>WORLD DOCS</dt><dd class="mono">' + docs.length + '</dd></div>' +
        '</dl>' +
        '<div class="ctx-rule"></div>' +
        '<ul class="ar-ctx-docs">' + docs.map(d => '<li><b>' + esc(d.title.toUpperCase()) + '</b><small>' + esc(d.tag) + '</small></li>').join('') + '</ul>' +
        '<div class="ctx-spacer"></div>' +
        '<button class="mp-btn is-cyan ar-ctx-open" data-ar-lore-open="' + docs[0].id + '">OPEN LORE ARCHIVE</button>';
    }
  }
  function paintArchiveDock() {
    const st = archiveStats();
    const info = $('#arDockInfo'); if (info) info.textContent = st.total + ' RECORDS · ' + st.rate + '% SUCCESS · NET ' + fmtDelta(st.net);
  }
  function paintArchive() {
    const st = archiveStats();
    const crumb = $('#arCrumbMeta'); if (crumb) crumb.textContent = st.total + ' RECORDS · ' + st.success + ' SUCCESS · NET ' + fmtDelta(st.net);
    const fb = $('#arFbarMeta'); if (fb) fb.textContent = 'BLACKLINE PMC · KARSK CORRIDOR · ' + st.total + ' RECORDS ON FILE · ' + st.rate + '% SUCCESS';
    paintArchiveNav();
    paintArchiveMain();
    paintArchiveCtx();
    paintArchiveDock();
  }

  /* ══════════════════════════════════════════════════════════
     12 MULTIPLAYER SYSTEMS — local deterministic simulation
     ══════════════════════════════════════════════════════════ */
  function mpLeaderboard() {
    const st = archiveStats();
    const rows = MP_COMPANIES.map(c => {
      if (c.player) {
        const pts = c.base + st.success * 240 + st.partial * 90 + st.failed * 20;
        return { id: c.id, name: c.name, full: c.full, icon: c.icon, pts: pts, ops: st.total, wr: st.rate, player: true };
      }
      return { id: c.id, name: c.name, full: c.full, icon: c.icon, pts: c.base, ops: c.ops, wr: c.wr, player: false };
    }).sort((a, b) => b.pts - a.pts);
    rows.forEach((r, i) => { r.rank = i + 1; });
    return rows;
  }
  function mpOurRank() { const lb = mpLeaderboard(); const me = lb.find(r => r.player); return me ? me.rank : lb.length; }
  function mpCoopStatus(cp) {
    const joined = !!state.mp.coop[cp.id];
    const filledNow = cp.filled + (joined ? 1 : 0);
    return { joined: joined, filledNow: filledNow, full: filledNow >= cp.slots, slotsLeft: Math.max(0, cp.slots - filledNow) };
  }
  function mpOrderStatus(o) {
    const joined = !!state.mp.orders[o.id];
    const haveNow = o.have + (joined ? 1 : 0);
    return { joined: joined, haveNow: haveNow, full: haveNow >= o.need };
  }
  function mpFeed(kind, actor, text) {
    state.mp.seq += 1;
    state.mp.feed.unshift({ id: 'fd-' + state.mp.seq, t: nowStamp().slice(0, 5), actor: actor, kind: kind, text: text });
    if (state.mp.feed.length > 40) state.mp.feed.length = 40;
  }

  function mpSections() {
    return [
      ['market', '01', 'SHARED MARKET', 'i-market'],
      ['coop', '02', 'CO-OP CONTRACTS', 'i-operations'],
      ['competition', '03', 'COMPETITION', 'i-target'],
      ['syndicates', '04', 'SYNDICATES', 'i-shield'],
      ['events', '05', 'GLOBAL EVENTS', 'i-bolt'],
      ['activity', '06', 'ACTIVITY FEED', 'i-radar']
    ];
  }
  function openMultiplayer(section) {
    if (state.screen === 'debrief' && state.lastMission && !state.lastMission.returnedToHq) applyReturnState();
    if (section) state.mp.section = section;
    showScreen('multiplayer');
    paintMultiplayer();
  }
  function setMpSection(section) {
    if (['market', 'coop', 'competition', 'syndicates', 'events', 'activity'].indexOf(section) < 0) return;
    state.mp.section = section;
    if (state.screen !== 'multiplayer') { openMultiplayer(section); return; }
    paintMultiplayer();
  }
  function setMpCtxTab(name) {
    $$('.ctx-set-multiplayer .ctx-tab').forEach(b => b.classList.toggle('is-active', b.dataset.mptab === name));
    $$('.ctx-set-multiplayer .ctx-pane').forEach(p => p.classList.toggle('is-active', p.dataset.mppane === name));
  }

  /* ── 12 · actions (all local & deterministic) ─────────────── */
  function mpBuyShared(id) {
    const it = MP_MARKET.find(x => x.id === id) || MP_MARKET.find(x => x.id === state.mp.marketSel);
    if (!it) return false;
    const sold = state.mp.bought[it.id] || 0;
    if (sold >= it.qty) { toast('SHARED LISTING SOLD OUT — ' + it.name); return false; }
    if (state.funds < it.price) { toast('INSUFFICIENT FUNDS — NEED ' + fmtM(it.price)); return false; }
    if (storageFree() < 1) { toast('STORAGE FULL — FREE A SLOT IN 07 INVENTORY'); return false; }
    state.funds -= it.price;
    state.mp.bought[it.id] = sold + 1;
    state.inventory[it.item] = (state.inventory[it.item] || 0) + 1;
    state.rep[it.sellerKey] = Math.min(100, state.rep[it.sellerKey] + 1);
    finLog('EXPENSE', 'SHARED', 'SHARED MARKET · ' + it.name, it.price);
    mpFeed('SHARED', 'BLACKLINE', 'bought ' + it.name + ' from ' + it.seller + ' on the Shared Market · −' + fmtM(it.price) + '.');
    paintTopbar(); paintHQ();
    if (state.screen === 'inventory') paintInventory();
    if (state.screen === 'market') paintMarket();
    if (state.screen === 'multiplayer') paintMultiplayer();
    toast('SHARED MARKET — ' + it.name + ' ACQUIRED · −' + fmtM(it.price));
    return true;
  }
  function mpJoinOrder(id) {
    const o = MP_JOINT_ORDERS.find(x => x.id === id) || MP_JOINT_ORDERS.find(x => x.id === state.mp.marketSel);
    if (!o) return false;
    const stt = mpOrderStatus(o);
    if (stt.joined) { toast('JOINT ORDER ALREADY JOINED — ' + o.name); return false; }
    if (stt.full) { toast('JOINT ORDER ALREADY FILLED — ' + o.name); return false; }
    state.mp.orders[o.id] = true;
    const st2 = mpOrderStatus(o);
    mpFeed('SHARED', 'BLACKLINE', 'committed to the joint order ' + o.name + ' · ' + st2.haveNow + '/' + o.need + '.');
    if (state.screen === 'multiplayer') paintMultiplayer();
    toast('JOINT ORDER JOINED — ' + st2.haveNow + '/' + o.need + (st2.full ? ' · SURPLUS PRICE LOCKED' : ''));
    return true;
  }
  function mpJoinCoop(id) {
    const cp = MP_COOP.find(x => x.id === id) || MP_COOP.find(x => x.id === state.mp.coopSel);
    if (!cp) return false;
    const stt = mpCoopStatus(cp);
    if (stt.joined) { toast('CO-OP CONTRACT ALREADY JOINED — ' + cp.title); return false; }
    if (stt.full) { toast('CO-OP CONTRACT FULL — NO PARTNER SLOTS LEFT'); return false; }
    state.mp.coop[cp.id] = true;
    const st2 = mpCoopStatus(cp);
    mpFeed('COOP', 'BLACKLINE', 'joined co-op contract ' + cp.title + ' · slot ' + st2.filledNow + '/' + cp.slots + (st2.full ? ' · slot bonus ' + cp.bonus + ' unlocked.' : '.'));
    if (state.screen === 'multiplayer') paintMultiplayer();
    toast('CO-OP CONTRACT JOINED — ' + cp.title.toUpperCase() + ' · SLOT ' + st2.filledNow + '/' + cp.slots + (st2.full ? ' · BONUS ' + cp.bonus + ' UNLOCKED' : ''));
    return true;
  }
  function mpLotBids(lot) {
    const rows = lot.bids.map(b => ({ co: b.co, amt: b.amt, me: false }));
    const mine = state.mp.bids[lot.id];
    if (mine) rows.push({ co: 'BLACKLINE', amt: mine.amount, me: true });
    rows.sort((a, b) => a.amt - b.amt);
    return rows.map((r, i) => { r.rank = i + 1; return r; });
  }
  function mpPlaceBid(id) {
    const lot = MP_LOTS.find(x => x.id === id) || MP_LOTS.find(x => x.id === state.mp.lotSel);
    if (!lot) return false;
    if (state.mp.bids[lot.id]) { toast('BID ALREADY FILED — ' + lot.name.toUpperCase()); return false; }
    const low = Math.min.apply(null, lot.bids.map(b => b.amt));
    const amount = Math.round((low - 900) / 100) * 100;
    state.mp.bids[lot.id] = { amount: amount, rank: 1 };
    mpFeed('BID', 'BLACKLINE', 'filed a sealed bid on ' + lot.name + ' · ' + fmtC(amount) + '.');
    if (state.screen === 'multiplayer') paintMultiplayer();
    toast('SEALED BID FILED — ' + fmtC(amount) + ' · NOW LEADING ' + lot.name.toUpperCase());
    return true;
  }
  function mpRelLabel(v) {
    return v >= 70 ? ['ALLIED', 'is-allied'] : v >= 55 ? ['FRIENDLY', 'is-friendly'] : v >= 40 ? ['NEUTRAL', ''] : v >= 25 ? ['WARY', 'is-wary'] : ['HOSTILE', 'is-hostile'];
  }
  function mpPing(id) {
    const s = MP_SYNDICATES.find(x => x.id === id) || MP_SYNDICATES.find(x => x.id === state.mp.syndSel);
    if (!s) return false;
    /* M5 — one ping per faction per cycle: a repeat click can never farm standing (and market discounts) */
    if ((state.mp.pings[s.id] || 0) >= 1) { toast('PING COOLDOWN — ' + s.name + ' ALREADY CONTACTED · 1 PING PER FACTION'); return false; }
    state.mp.pings[s.id] = 1;
    state.rep[s.repKey] = Math.min(100, state.rep[s.repKey] + 1);
    mpFeed('DIPLOMACY', 'BLACKLINE', 'pinged ' + s.name + ' on ' + s.channel + ' · standing ' + state.rep[s.repKey] + '.');
    paintTopbar();
    if (state.screen === 'multiplayer') paintMultiplayer();
    toast('PING SENT — ' + s.name + ' · STANDING ' + state.rep[s.repKey] + ' / 100');
    return true;
  }
  function mpMessage(id) {
    const s = MP_SYNDICATES.find(x => x.id === id) || MP_SYNDICATES.find(x => x.id === state.mp.syndSel);
    if (!s) return false;
    const threads = state.mp.msgs[s.id] || (state.mp.msgs[s.id] = []);
    if (threads.length >= 2) { toast('CHANNEL OPEN — ' + s.name + ' · ' + s.contact); return false; }
    threads.push({ from: 'BLACKLINE', text: (s.kind === 'RIVAL PMC' ? 'We are bidding the same lots. Stay off our objectives and we stay off yours.' : 'Opening a channel on the corridor — we have work to trade in the Karsk Corridor.') });
    threads.push({ from: s.name, text: (s.kind === 'RIVAL PMC' ? 'Understood. Professional courtesy — the lowest bid wins the lot. — Silas Kade' : 'Channel received. Route the next request through ' + s.channel + '. — ' + s.contact) });
    mpFeed('DIPLOMACY', 'BLACKLINE', 'opened a channel with ' + s.name + ' · ' + s.channel + '.');
    if (state.screen === 'multiplayer') paintMultiplayer();
    toast('CHANNEL OPENED — ' + s.name + ' · ' + s.channel);
    return true;
  }
  function mpTrackEvent(id) {
    const ev = MP_EVENTS.find(x => x.id === id) || MP_EVENTS.find(x => x.id === state.mp.eventSel);
    if (!ev) return false;
    const on = !state.mp.tracked[ev.id];
    state.mp.tracked[ev.id] = on;
    if (on) mpFeed('WORLD', 'BLACKLINE', 'is tracking the global event ' + ev.name + '.');
    if (state.screen === 'multiplayer') paintMultiplayer();
    toast((on ? 'EVENT TRACKED — ' : 'EVENT UNTRACKED — ') + ev.name);
    return on;
  }
  function mpOpenContract(id) {
    const C = contractById(id);
    if (!C) return false;
    openContracts();
    selectContract(id);
    return true;
  }

  /* ── 12 · SHARED MARKET ───────────────────────────────────── */
  function markupMpSharedDetail() {
    const mp = state.mp;
    if (mp.marketSel.indexOf('JO-') === 0) {
      const o = MP_JOINT_ORDERS.find(x => x.id === mp.marketSel) || MP_JOINT_ORDERS[0];
      const stt = mpOrderStatus(o);
      const pct = Math.round(stt.haveNow / o.need * 100);
      const pips = Array.from({ length: o.need }).map((_, i) => '<span class="mp-slot' + (i < stt.haveNow ? (stt.joined && i === o.have ? ' is-you' : ' is-on') : '') + '"></span>').join('');
      return '<span class="mp-kicker">JOINT ORDER · ' + esc(o.id) + ' · ' + esc(o.seller) + '</span>' +
        '<div class="mp-title">' + esc(o.name) + '</div>' +
        '<p class="mp-desc">' + esc(o.note) + '</p>' +
        '<div class="mp-slots">' + pips + '<span class="mp-slot-txt">' + stt.haveNow + ' / ' + o.need + ' COMMITTED</span></div>' +
        '<div class="mp-stats">' +
          '<div class="mp-kv"><span>UNIT PRICE</span><b>' + fmtC(o.unit) + '</b></div>' +
          '<div class="mp-kv"><span>SURPLUS PRICE</span><b class="' + (stt.full ? 'is-green' : 'is-amber') + '">' + fmtC(o.disc) + (stt.full ? ' · LOCKED' : ' · AT FULL') + '</b></div>' +
          '<div class="mp-kv"><span>FILL</span><b>' + pct + '%</b></div>' +
          '<div class="mp-kv"><span>STATUS</span><b class="' + (stt.full ? 'is-green' : 'is-amber') + '">' + (stt.full ? 'FILLED' : stt.joined ? 'JOINED' : 'OPEN') + '</b></div>' +
        '</div>' +
        '<div class="mp-btn-row">' +
          '<button class="mp-btn' + (stt.joined || stt.full ? ' is-done' : '') + '" data-mp-joinorder="' + o.id + '"' + (stt.joined ? ' disabled' : '') + '>' + (stt.joined ? (stt.full ? 'JOINED · LOT FILLED' : 'JOINED · AWAITING OTHERS') : stt.full ? 'LOT ALREADY FILLED' : 'JOIN JOINT ORDER') + '</button>' +
        '</div>' +
        '<div class="mp-pane-scroll">' +
          '<div class="mp-bhead"><b>ORDER DESK</b><span>SIMULATED · ' + esc(o.seller) + '</span></div>' +
          '<p class="mp-desc">Joint orders pool buyers across the corridor. Commitments are local and simulated — no funds move until a lot fills.</p>' +
        '</div>';
    }
    const it = MP_MARKET.find(x => x.id === mp.marketSel) || MP_MARKET[0];
    const sold = mp.bought[it.id] || 0, left = it.qty - sold;
    const g = GEAR_INDEX[it.item] ? GEAR_INDEX[it.item].item : null;
    return '<span class="mp-kicker">SHARED LISTING · ' + esc(it.id) + ' · ' + esc(it.tag) + '</span>' +
      '<div class="mp-title">' + esc(it.name) + '</div>' +
      '<div class="mp-sub">' + esc(it.seller + ' · ' + it.region + ' · ' + it.cond) + '</div>' +
      '<p class="mp-desc">' + esc(it.note) + '</p>' +
      '<div class="mp-stats">' +
        '<div class="mp-kv"><span>UNIT PRICE</span><b class="is-amber">' + fmtC(it.price) + '</b></div>' +
        '<div class="mp-kv"><span>STOCK LEFT</span><b>' + (left > 0 ? left + ' / ' + it.qty : 'SOLD OUT') + '</b></div>' +
        '<div class="mp-kv"><span>CATALOG ITEM</span><b>' + esc(g ? g.name : it.item) + '</b></div>' +
        '<div class="mp-kv"><span>SUPPLIER STANDING</span><b>' + state.rep[it.sellerKey] + ' / 100</b></div>' +
      '</div>' +
      '<div class="mp-btn-row">' +
        '<button class="mp-btn' + (left <= 0 ? ' is-done' : '') + '" data-mp-buy-shared="' + it.id + '"' + (left <= 0 ? ' disabled' : '') + '>' + (left <= 0 ? 'SOLD OUT' : 'ACQUIRE · ' + fmtC(it.price)) + '</button>' +
      '</div>' +
      '<div class="mp-pane-scroll">' +
        '<div class="mp-bhead"><b>SHARED MARKET</b><span>' + esc(it.seller) + ' · SIMULATED</span></div>' +
        '<p class="mp-desc">Buying adds the item to 07 INVENTORY and raises ' + esc(it.seller) + ' standing by +1. Listings are a local deterministic simulation of other mercenary companies. 08 MARKET resale for this item caps at ' + fmtC(mpResaleCeiling(it.item)) + ' — Shared prices sit above it, so resale never profits.</p>' +
      '</div>';
  }
  function markupMpMarket() {
    const mp = state.mp;
    const isOrder = mp.marketSel.indexOf('JO-') === 0;
    const rows = MP_MARKET.map(it => {
      const sold = mp.bought[it.id] || 0, left = it.qty - sold;
      const sel = !isOrder && it.id === mp.marketSel;
      return '<button class="mp-row' + (sel ? ' is-sel' : '') + '" data-mp-shared="' + it.id + '" aria-pressed="' + sel + '">' +
        '<span class="mp-row-ic"><svg class="ic"><use href="#' + it.icon + '"/></svg></span>' +
        '<span class="mp-row-main"><b>' + esc(it.name) + '</b><small>' + esc(it.seller + ' · ' + it.region.toUpperCase()) + '</small></span>' +
        '<span class="mp-row-price">' + fmtC(it.price) + '</span>' +
        '<span class="mp-row-qty">' + (left > 0 ? left : 'OUT') + '</span>' +
      '</button>';
    }).join('');
    const jrows = MP_JOINT_ORDERS.map(o => {
      const stt = mpOrderStatus(o);
      const sel = mp.marketSel === o.id;
      const tag = stt.full ? 'FILLED' : stt.joined ? 'JOINED' : 'OPEN';
      return '<button class="mp-jrow' + (sel ? ' is-sel' : '') + '" data-mp-order="' + o.id + '" aria-pressed="' + sel + '">' +
        '<span class="mj-main"><b>' + esc(o.name) + '</b><small>' + esc(o.seller) + '</small></span>' +
        '<span class="mj-fill">' + stt.haveNow + ' / ' + o.need + '</span>' +
        '<span class="mj-st ' + (stt.full ? 'is-filled' : stt.joined ? 'is-joined' : 'is-open') + '">' + tag + '</span>' +
      '</button>';
    }).join('');
    const live = MP_MARKET.filter(it => (it.qty - (mp.bought[it.id] || 0)) > 0).length;
    return '<div class="mp-shared">' +
      '<div class="mp-left">' +
        '<div class="mp-bhead"><b>SHARED LISTINGS</b><span>OTHER COMPANIES · <em>' + live + ' / ' + MP_MARKET.length + ' IN STOCK</em></span></div>' +
        '<div class="mp-rows" id="mpSharedRows">' + rows + '</div>' +
        '<div class="mp-bhead" style="margin-top:2px"><b>JOINT ORDERS</b><span>GROUP BUY · <em>' + MP_JOINT_ORDERS.length + ' LOTS OPEN</em></span></div>' +
        '<div class="mp-rows" id="mpJointRows">' + jrows + '</div>' +
      '</div>' +
      '<aside class="mp-pane" id="mpSharedDetail">' + markupMpSharedDetail() + '</aside>' +
    '</div>';
  }

  /* ── 12 · CO-OP CONTRACTS ─────────────────────────────────── */
  function markupMpCoopDetail() {
    const mp = state.mp;
    const cp = MP_COOP.find(x => x.id === mp.coopSel) || MP_COOP[0];
    const stt = mpCoopStatus(cp);
    const pips = Array.from({ length: cp.slots }).map((_, i) => '<span class="mp-slot' + (i < stt.filledNow ? (stt.joined && i === cp.filled ? ' is-you' : ' is-on') : '') + '"></span>').join('');
    const partners = cp.partners.concat(stt.joined ? ['BLACKLINE'] : []);
    const partnerTags = partners.map(p => '<span class="mp-tag ' + (p === 'BLACKLINE' ? 'is-amber' : 'is-cyan') + '">' + esc(p) + '</span>').join('');
    const needs = cp.need.map(n => '<span class="mp-tag">' + esc(n) + '</span>').join('');
    return '<span class="mp-kicker">CO-OP CONTRACT · ' + esc(cp.contractId) + ' · RISK ' + cp.risk + '</span>' +
      '<div class="mp-title">' + esc(cp.title) + '</div>' +
      '<div class="mp-sub">' + esc(cp.region + ' · shared payout ' + fmtC(cp.payout)) + '</div>' +
      '<p class="mp-desc">' + esc(cp.note) + '</p>' +
      '<div class="mp-slots">' + pips + '<span class="mp-slot-txt">' + stt.filledNow + ' / ' + cp.slots + ' SLOTS FILLED</span></div>' +
      '<div class="mp-stats">' +
        '<div class="mp-kv"><span>SHARED PAYOUT</span><b class="is-amber">' + fmtC(cp.payout) + '</b></div>' +
        '<div class="mp-kv"><span>SLOT BONUS</span><b class="' + (stt.full ? 'is-green' : 'is-cyan') + '">' + cp.bonus + (stt.full ? ' · UNLOCKED' : '') + '</b></div>' +
        '<div class="mp-kv"><span>SLOTS LEFT</span><b>' + stt.slotsLeft + ' OF ' + cp.slots + '</b></div>' +
        '<div class="mp-kv"><span>STATUS</span><b class="' + (stt.full ? 'is-green' : stt.joined ? 'is-cyan' : 'is-amber') + '">' + (stt.full ? 'FULL' : stt.joined ? 'JOINED' : 'OPEN') + '</b></div>' +
      '</div>' +
      '<div class="mp-kv"><span>PARTNERS ON THE BOARD</span><div class="mp-tags" style="margin-top:2px">' + partnerTags + '</div></div>' +
      '<div class="mp-btn-row">' +
        '<button class="mp-btn' + (stt.joined || stt.full ? ' is-done' : '') + '" data-mp-joincoop="' + cp.id + '"' + (stt.joined ? ' disabled' : '') + '>' + (stt.joined ? (stt.full ? 'JOINED · BONUS ' + cp.bonus + ' UNLOCKED' : 'JOINED · PARTNER SLOT') : stt.full ? 'CONTRACT FULL' : 'JOIN CO-OP CONTRACT') + '</button>' +
      '</div>' +
      '<div class="mp-pane-scroll">' +
        '<div class="mp-bhead"><b>REQUIREMENTS</b><span>' + esc(cp.contractId) + '</span></div>' +
        '<div class="mp-tags">' + needs + '</div>' +
        '<div class="mp-bhead"><b>COMPANY INTERACTION</b><span>02 CONTRACTS LINK</span></div>' +
        '<div class="mp-btn-row"><button class="mp-btn is-cyan" data-mp-open-contract="' + cp.contractId + '">OPEN IN 02 CONTRACTS</button></div>' +
      '</div>';
  }
  function markupMpCoop() {
    const mp = state.mp;
    if (!MP_COOP.some(c => c.id === mp.coopSel)) mp.coopSel = MP_COOP[0].id;
    const rows = MP_COOP.map(cp => {
      const stt = mpCoopStatus(cp), sel = cp.id === mp.coopSel;
      const pips = Array.from({ length: cp.slots }).map((_, i) => '<span class="mp-slot' + (i < stt.filledNow ? (stt.joined && i === cp.filled ? ' is-you' : ' is-on') : '') + '"></span>').join('');
      return '<button class="mp-coop-row' + (sel ? ' is-sel' : '') + '" data-mp-coop="' + cp.id + '" aria-pressed="' + sel + '">' +
        '<span class="mc-top"><b>' + esc(cp.title) + '</b><span class="mp-tag ' + (stt.full ? 'is-green' : stt.joined ? 'is-cyan' : 'is-amber') + '">' + (stt.full ? 'FULL · ' + cp.bonus : stt.joined ? 'JOINED' : 'OPEN') + '</span></span>' +
        '<span class="mc-sub">' + esc(cp.contractId + ' · ' + cp.region.toUpperCase() + ' · ' + fmtC(cp.payout) + ' · RISK ' + cp.risk) + '</span>' +
        '<span class="mc-foot"><span class="mp-slots">' + pips + '</span><em>' + stt.filledNow + ' / ' + cp.slots + ' SLOTS</em></span>' +
      '</button>';
    }).join('');
    return '<div class="mp-coop">' +
      '<div class="mp-left"><div class="mp-bhead"><b>COOPERATIVE CONTRACTS</b><span>PARTNER BOARD · <em>' + MP_COOP.length + ' OPEN</em></span></div><div class="mp-rows" id="mpCoopRows">' + rows + '</div></div>' +
      '<aside class="mp-pane" id="mpCoopDetail">' + markupMpCoopDetail() + '</aside>' +
    '</div>';
  }

  /* ── 12 · CONTRACT COMPETITION ────────────────────────────── */
  function markupMpLotDetail() {
    const mp = state.mp;
    const l = MP_LOTS.find(x => x.id === mp.lotSel) || MP_LOTS[0];
    const bids = mpLotBids(l);
    const mine = bids.find(b => b.me);
    const rows = bids.map(b =>
      '<div class="mp-bid-row' + (b.me ? ' is-me' : '') + '">' +
        '<span>#' + b.rank + '</span><span>' + esc(b.co) + '</span><span class="mb-amt">' + fmtC(b.amt) + '</span>' +
      '</div>').join('');
    return '<div class="mp-bhead"><b>BID BOOK · ' + esc(l.id) + '</b><span>' + esc(l.contractId) + ' · CLOSES ' + l.closes + '</span></div>' +
      '<div class="mp-bids-list">' + rows + '</div>' +
      '<div class="mp-btn-row">' +
        '<button class="mp-btn' + (mine ? ' is-done' : '') + '" data-mp-bid="' + l.id + '"' + (mine ? ' disabled' : '') + '>' + (mine ? 'BID FILED · RANK #' + mine.rank : 'SUBMIT SEALED BID') + '</button>' +
        '<button class="mp-btn is-cyan" data-mp-open-contract="' + l.contractId + '">VIEW CONTRACT</button>' +
      '</div>';
  }
  function markupMpCompetition() {
    const mp = state.mp;
    if (!MP_LOTS.some(l => l.id === mp.lotSel)) mp.lotSel = MP_LOTS[0].id;
    const lb = mpLeaderboard();
    const lbRows = lb.map(r =>
      '<div class="mp-lb-row' + (r.player ? ' is-me' : '') + '">' +
        '<span class="mp-lb-rank">#' + r.rank + '</span>' +
        '<span class="mp-lb-main"><b>' + esc(r.name) + (r.player ? ' · YOU' : '') + '</b><small>' + esc(r.ops + ' OPS · ' + r.wr + '% SUCCESS') + '</small></span>' +
        '<span class="mp-lb-pts">' + r.pts.toLocaleString('en-US') + ' PTS</span>' +
      '</div>').join('');
    const lotRows = MP_LOTS.map(l => {
      const bids = mpLotBids(l), sel = l.id === mp.lotSel;
      const lead = bids[0];
      const mine = bids.find(b => b.me);
      return '<button class="mp-lot-row' + (sel ? ' is-sel' : '') + '" data-mp-lot="' + l.id + '" aria-pressed="' + sel + '">' +
        '<span class="mp-lot-main"><b>' + esc(l.name) + '</b><small>' + esc(l.contractId + ' · ' + l.region.toUpperCase() + ' · VALUE ' + fmtC(l.value)) + '</small></span>' +
        '<span class="mp-lot-side"><em class="' + (lead.me ? 'is-me' : '') + '">' + esc(lead.co) + ' · ' + fmtC(lead.amt) + '</em><small>' + (mine ? 'YOUR BID RANK #' + mine.rank : l.bids.length + ' BIDDERS · CLOSES ' + l.closes) + '</small></span>' +
      '</button>';
    }).join('');
    return '<div class="mp-comp">' +
      '<div class="mp-col">' +
        '<div class="mp-bhead"><b>CONTRACT COMPETITION</b><span>SEASON INDEX · <em>' + MP_COMPANIES.length + ' COMPANIES</em></span></div>' +
        '<div class="mp-lb">' + lbRows + '</div>' +
        '<p class="mp-desc">SUCCESS +240 · PARTIAL +90 · FAILED +20 per archived op. Rivals simulated.</p>' +
      '</div>' +
      '<div class="mp-col">' +
        '<div class="mp-bhead"><b>CONTESTED LOTS · SEALED BID</b><span>LOWEST BID LEADS · <em>' + Object.keys(mp.bids).length + ' / ' + MP_LOTS.length + ' FILED</em></span></div>' +
        '<div class="mp-lots" id="mpLots">' + lotRows + '</div>' +
        '<div class="mp-pane" id="mpLotDetail">' + markupMpLotDetail() + '</div>' +
      '</div>' +
    '</div>';
  }

  /* ── 12 · SYNDICATES / COMPANY INTERACTION ────────────────── */
  function markupMpSyndDetail() {
    const mp = state.mp;
    const s = MP_SYNDICATES.find(x => x.id === mp.syndSel) || MP_SYNDICATES[0];
    const v = state.rep[s.repKey], rl = mpRelLabel(v);
    const pinged = mp.pings[s.id] || 0;
    const threads = mp.msgs[s.id] || [];
    const msgs = threads.length ? threads.map(m => '<div class="mp-msg' + (m.from === 'BLACKLINE' ? '' : ' is-in') + '"><b>' + esc(m.from) + '</b><span>' + esc(m.text) + '</span></div>').join('')
      : '<p class="mp-desc">No traffic yet. Ping to raise standing or open a channel — all local and simulated.</p>';
    return '<span class="mp-kicker">' + esc(s.kind + ' · ' + s.channel + ' · ' + s.contact) + '</span>' +
      '<div class="mp-title">' + esc(s.name + ' · ' + s.full) + '</div>' +
      '<p class="mp-desc">' + esc(s.note) + '</p>' +
      '<div class="mp-stats">' +
        '<div class="mp-kv"><span>RELATION</span><b class="' + (rl[0] === 'ALLIED' || rl[0] === 'FRIENDLY' ? 'is-green' : rl[0] === 'WARY' || rl[0] === 'HOSTILE' ? 'is-red' : 'is-cyan') + '">' + rl[0] + '</b></div>' +
        '<div class="mp-kv"><span>STANDING</span><b>' + v + ' / 100</b></div>' +
        '<div class="mp-kv"><span>PINGS SENT</span><b>' + pinged + '</b></div>' +
        '<div class="mp-kv"><span>CHANNEL</span><b class="' + (threads.length ? 'is-green' : '') + '">' + (threads.length ? 'OPEN' : 'CLOSED') + '</b></div>' +
      '</div>' +
      '<div class="mp-btn-row">' +
        '<button class="mp-btn' + (pinged >= 1 ? ' is-done' : '') + '" data-mp-ping="' + s.id + '"' + (pinged >= 1 ? ' disabled' : '') + '>' + (pinged >= 1 ? 'PING SENT · COOLDOWN' : 'SEND PING · +1') + '</button>' +
        '<button class="mp-btn is-cyan' + (threads.length ? ' is-done' : '') + '" data-mp-message="' + s.id + '"' + (threads.length ? ' disabled' : '') + '>' + (threads.length ? 'CHANNEL OPEN' : 'SEND MESSAGE') + '</button>' +
      '</div>' +
      '<div class="mp-pane-scroll"><div class="mp-thread">' + msgs + '</div></div>';
  }
  function markupMpSyndicates() {
    const mp = state.mp;
    if (!MP_SYNDICATES.some(x => x.id === mp.syndSel)) mp.syndSel = MP_SYNDICATES[0].id;
    const rows = MP_SYNDICATES.map(s => {
      const v = state.rep[s.repKey], rl = mpRelLabel(v), sel = s.id === mp.syndSel;
      return '<button class="mp-syn-row' + (sel ? ' is-sel' : '') + '" data-mp-synd="' + s.id + '" aria-pressed="' + sel + '">' +
        '<span class="mp-syn-ic"><svg class="ic"><use href="#' + s.icon + '"/></svg></span>' +
        '<span class="mp-row-main"><b>' + esc(s.name + ' · ' + s.kind) + '</b><small>' + esc(s.full.toUpperCase() + ' · ' + s.channel) + '</small></span>' +
        '<span class="mp-syn-rel ' + rl[1] + '">' + rl[0] + ' ' + v + '</span>' +
      '</button>';
    }).join('');
    return '<div class="mp-synd">' +
      '<div class="mp-left"><div class="mp-bhead"><b>SYNDICATES &amp; COMPANIES</b><span>CONTACTS · <em>' + MP_SYNDICATES.length + ' CHANNELS</em></span></div><div class="mp-rows" id="mpSyndRows">' + rows + '</div></div>' +
      '<aside class="mp-pane" id="mpSyndDetail">' + markupMpSyndDetail() + '</aside>' +
    '</div>';
  }

  /* ── 12 · GLOBAL EVENTS ───────────────────────────────────── */
  function markupMpEventDetail() {
    const mp = state.mp;
    const ev = MP_EVENTS.find(x => x.id === mp.eventSel) || MP_EVENTS[0];
    const tr = !!mp.tracked[ev.id];
    return '<span class="mp-kicker">GLOBAL EVENT · ' + esc(ev.code) + ' · ' + esc(ev.region.toUpperCase()) + '</span>' +
      '<div class="mp-title">' + esc(ev.name) + '</div>' +
      '<div class="mp-sub">' + esc(ev.phase + ' · WINDOW ' + ev.window + ' · ' + ev.pct + '% ELAPSED') + '</div>' +
      '<div class="mp-prog"><i style="width:' + ev.pct + '%"></i></div>' +
      '<p class="mp-desc">' + esc(ev.note) + '</p>' +
      '<div class="mp-effect"><span>EFFECT ON CONTRACTS</span><b>' + esc(ev.effect) + '</b></div>' +
      '<div class="mp-btn-row">' +
        '<button class="mp-btn' + (tr ? ' is-done' : '') + '" data-mp-track="' + ev.id + '">' + (tr ? 'TRACKING · CLICK TO UNTRACK' : 'TRACK EVENT') + '</button>' +
      '</div>' +
      '<div class="mp-pane-scroll"><div class="mp-bhead"><b>SHARED WORLD FEED</b><span>EVENTS ARE SIMULATED · LOCAL ONLY</span></div>' +
      '<p class="mp-desc">Corridor-wide conditions shared by every company. Tracking pins it to your local feed only.</p></div>';
  }
  function markupMpEvents() {
    const mp = state.mp;
    if (!MP_EVENTS.some(e => e.id === mp.eventSel)) mp.eventSel = MP_EVENTS[0].id;
    const rows = MP_EVENTS.map(ev => {
      const sel = ev.id === mp.eventSel, tr = !!mp.tracked[ev.id];
      return '<button class="mp-ev-row' + (sel ? ' is-sel' : '') + '" data-mp-event="' + ev.id + '" aria-pressed="' + sel + '">' +
        '<span class="mp-ev-top"><b>' + esc(ev.name) + '</b><em>' + esc(tr ? 'TRACKING' : ev.phase) + '</em></span>' +
        '<span class="mp-ev-sub">' + esc(ev.region.toUpperCase() + ' · ' + ev.window) + '</span>' +
        '<span class="mp-prog"><i style="width:' + ev.pct + '%"></i></span>' +
      '</button>';
    }).join('');
    return '<div class="mp-events">' +
      '<div class="mp-left"><div class="mp-bhead"><b>GLOBAL EVENTS</b><span>WORLD STATE · <em>' + MP_EVENTS.length + ' LIVE</em></span></div><div class="mp-rows" id="mpEventRows">' + rows + '</div></div>' +
      '<aside class="mp-pane" id="mpEventDetail">' + markupMpEventDetail() + '</aside>' +
    '</div>';
  }

  /* ── 12 · RECENT ACTIVITY FEED ────────────────────────────── */
  function mpFeedClass(kind) { return kind === 'PLAY' ? 'k-PLAY' : kind === 'WORLD' ? 'k-WORLD' : kind === 'RIVAL' ? 'k-RIVAL' : 'k-' + kind; }
  function mpFeedMatches(f) {
    const flt = state.mp.feedFilter;
    if (flt === 'ALL') return true;
    if (flt === 'BLACKLINE') return f.actor === 'BLACKLINE';
    if (flt === 'WORLD') return f.kind === 'WORLD';
    return f.actor !== 'BLACKLINE' && f.kind !== 'WORLD';
  }
  function markupMpActivity() {
    const mp = state.mp;
    const list = mp.feed.filter(mpFeedMatches);
    const chips = [['ALL', 'ALL'], ['BLACKLINE', 'BLACKLINE'], ['RIVALS', 'RIVALS'], ['WORLD', 'WORLD']].map(c =>
      '<button class="ar-chip' + (mp.feedFilter === c[0] ? ' is-active' : '') + '" data-mp-feed="' + c[0] + '">' + c[1] + '</button>').join('');
    const rows = list.length ? list.map(f =>
      '<div class="mp-feed-row' + (f.actor === 'BLACKLINE' ? ' is-me' : '') + '">' +
        '<span class="ft">' + esc(f.t) + '</span>' +
        '<span class="fa">' + esc(f.actor) + '</span>' +
        '<span class="fk ' + mpFeedClass(f.kind) + '">' + esc(f.kind) + '</span>' +
        '<span class="fx">' + esc(f.text) + '</span>' +
      '</div>').join('') : '<div class="ar-empty">NO ACTIVITY MATCHES THIS FILTER</div>';
    return '<div class="mp-feed">' +
      '<div class="mp-feed-bar"><div class="ar-chips" role="tablist">' + chips + '</div>' +
      '<span class="ar-count" id="mpFeedCount">' + list.length + ' / ' + mp.feed.length + ' EVENTS · LOCAL SIMULATION</span></div>' +
      '<div class="mp-feed-list" id="mpFeedList">' + rows + '</div>' +
    '</div>';
  }

  /* ── 12 · nav / main / ctx / dock ─────────────────────────── */
  function paintMpNav() {
    const host = $('#mpNav'); if (!host) return;
    const coopSigned = MP_COOP.filter(c => state.mp.coop[c.id]).length;
    const bidsFiled = Object.keys(state.mp.bids).length;
    host.innerHTML = '<div class="co-nav-head"><svg class="ic"><use href="#i-multiplayer"/></svg><b>SHARED WORLD</b></div>' +
      '<div class="co-nav-list" role="tablist">' + mpSections().map(it =>
        '<button class="co-nav-item' + (state.mp.section === it[0] ? ' is-active' : '') + '" role="tab" aria-selected="' + (state.mp.section === it[0]) + '" data-mp-section="' + it[0] + '">' +
          '<span class="co-n">' + it[1] + '</span><span class="co-ic"><svg class="ic"><use href="#' + it[3] + '"/></svg></span><b>' + it[2] + '</b>' +
        '</button>').join('') + '</div>' +
      '<div class="co-nav-foot">' +
        '<div class="cnf-row"><span>MODE</span><b>SIMULATED</b></div>' +
        '<div class="cnf-row"><span>CO-OP SIGNED</span><b>' + coopSigned + ' / ' + MP_COOP.length + '</b></div>' +
        '<div class="cnf-row"><span>BIDS FILED</span><b>' + bidsFiled + ' / ' + MP_LOTS.length + '</b></div>' +
      '</div>';
  }
  function paintMpMain() {
    const host = $('#mpMain'); if (!host) return;
    const sec = state.mp.section;
    host.innerHTML = sec === 'coop' ? markupMpCoop()
      : sec === 'competition' ? markupMpCompetition()
      : sec === 'syndicates' ? markupMpSyndicates()
      : sec === 'events' ? markupMpEvents()
      : sec === 'activity' ? markupMpActivity()
      : markupMpMarket();
    host.dataset.tab = sec;
  }
  function paintMpCtx() {
    const mp = state.mp, lb = mpLeaderboard(), me = lb.find(r => r.player);
    const coopSigned = MP_COOP.filter(c => mp.coop[c.id]).length;
    const bidsFiled = Object.keys(mp.bids).length;
    const tracked = Object.keys(mp.tracked).filter(k => mp.tracked[k]).length;
    const w = $('#mpCtxWorld');
    if (w) w.innerHTML =
      '<div class="ar-ctx-sim"><b>SHARED WORLD · SIMULATED</b><span>Local simulation. No server, no sync — everything here is generated in this browser.</span></div>' +
      '<dl class="kv">' +
        '<div class="kv-row"><dt>OUR RANK</dt><dd class="mono v-amber">#' + (me ? me.rank : '-') + ' OF ' + lb.length + '</dd></div>' +
        '<div class="kv-row"><dt>SEASON POINTS</dt><dd class="mono">' + (me ? me.pts.toLocaleString('en-US') : '0') + '</dd></div>' +
        '<div class="kv-row"><dt>CO-OP SIGNED</dt><dd class="mono">' + coopSigned + ' / ' + MP_COOP.length + '</dd></div>' +
        '<div class="kv-row"><dt>BIDS FILED</dt><dd class="mono">' + bidsFiled + ' / ' + MP_LOTS.length + '</dd></div>' +
        '<div class="kv-row"><dt>JOINT ORDERS</dt><dd class="mono">' + Object.keys(mp.orders).length + ' / ' + MP_JOINT_ORDERS.length + '</dd></div>' +
        '<div class="kv-row"><dt>EVENTS TRACKED</dt><dd class="mono">' + tracked + ' / ' + MP_EVENTS.length + '</dd></div>' +
      '</dl>' +
      '<div class="ctx-rule"></div>' +
      '<div class="ctx-sec-head">TOP RIVAL <span class="sec-count">' + esc(lb[0].name) + ' · ' + lb[0].pts.toLocaleString('en-US') + ' PTS</span></div>' +
      '<div class="ar-ctx-mix">' + lb.slice(0, 3).map(r => '<div class="ar-ctx-row' + (r.player ? ' is-me' : '') + '"><span>#' + r.rank + ' · ' + esc(r.name) + (r.player ? ' · YOU' : '') + '</span><b>' + r.pts.toLocaleString('en-US') + '</b></div>').join('') + '</div>' +
      /* L5 — the right panel no longer leaves a blank gap: latest Shared World moves sit above the handler note */
      '<div class="ctx-rule"></div>' +
      '<div class="ctx-sec-head">LATEST MOVES <span class="sec-count">' + mp.feed.length + ' LOGGED</span></div>' +
      '<div class="mp-ctx-sub">' + mp.feed.slice(0, 2).map(f => '<div class="mp-ctx-act"><span>' + esc(f.t) + '</span><b>' + esc(f.actor) + '</b><em>' + esc(f.text.length > 62 ? f.text.slice(0, 60) + '…' : f.text) + '</em></div>').join('') + '</div>' +
      '<div class="ctx-spacer"></div>' +
      '<div class="ctx-handler"><b>LOCAL SIMULATION</b><span>Saved in this browser — buys, pings and standings persist across refreshes. Rival companies re-seed identically.</span></div>';
    const r = $('#mpCtxRivals');
    if (r) r.innerHTML =
      '<div class="ctx-sec-head" style="margin-top:2px">RIVAL COMPANIES <span class="sec-count">' + MP_COMPANIES.length + ' ON INDEX</span></div>' +
      '<div class="ar-ctx-mix">' + lb.map(x =>
        '<div class="ar-ctx-row' + (x.player ? ' is-me' : '') + '"><span>#' + x.rank + ' · ' + esc(x.name + (x.player ? ' · YOU' : '')) + '</span><b>' + x.pts.toLocaleString('en-US') + '</b></div>').join('') + '</div>' +
      '<div class="ctx-rule"></div>' +
      '<div class="ctx-sec-head">STANDING SNAPSHOT</div>' +
      '<div class="ar-ctx-mix">' + Object.keys(FACTIONS).map(k => '<div class="ar-ctx-row"><span>' + esc(FACTIONS[k].name) + '</span><b>' + state.rep[k] + '</b></div>').join('') + '</div>';
    const l = $('#mpCtxLink');
    if (l) l.innerHTML =
      '<div class="ctx-sec-head" style="margin-top:2px">SIMULATION LINK <span class="sec-count">LOCAL ONLY</span></div>' +
      '<dl class="kv">' +
        '<div class="kv-row"><dt>MODE</dt><dd class="mono v-green">SIMULATED</dd></div>' +
        '<div class="kv-row"><dt>NETWORK I/O</dt><dd class="mono">NONE</dd></div>' +
        '<div class="kv-row"><dt>SEED</dt><dd class="mono">DETERMINISTIC</dd></div>' +
        '<div class="kv-row"><dt>FEED EVENTS</dt><dd class="mono">' + mp.feed.length + '</dd></div>' +
      '</dl>' +
      '<div class="ctx-rule"></div>' +
      '<div class="ctx-sec-head">LATEST ACTIVITY</div>' +
      '<div class="ar-ctx-mix">' + mp.feed.slice(0, 5).map(f => '<div class="ar-ctx-feed"><b>' + esc(f.actor) + ' · ' + esc(f.t) + '</b><span>' + esc(f.text) + '</span></div>').join('') + '</div>';
  }
  function paintMpDock() {
    const info = $('#mpDockInfo'); if (!info) return;
    const lb = mpLeaderboard(), me = lb.find(r => r.player);
    info.textContent = 'SIMULATED · ' + MP_COMPANIES.length + ' COMPANIES · RANK #' + (me ? me.rank : '-');
  }
  function paintMultiplayer() {
    const lb = mpLeaderboard(), me = lb.find(r => r.player);
    const coopSigned = MP_COOP.filter(c => state.mp.coop[c.id]).length;
    const crumb = $('#mpCrumbMeta'); if (crumb) crumb.textContent = 'SIMULATED · ' + MP_COMPANIES.length + ' COMPANIES · RANK #' + (me ? me.rank : '-');
    const fm = $('#mpFbarMeta'); if (fm) fm.textContent = 'LOCAL DETERMINISTIC SIMULATION · NO NETWORK · ' + MP_COMPANIES.length + ' COMPANIES · CO-OP ' + coopSigned + '/' + MP_COOP.length;
    paintMpNav();
    paintMpMain();
    paintMpCtx();
    paintMpDock();
  }

  /* fit company charts when the viewport changes */
  let coResizeT = null;
  window.addEventListener('resize', () => {
    clearTimeout(coResizeT);
    coResizeT = setTimeout(() => {
      if (state.screen === 'company' && state.companyTab === 'finances') paintCompanyFinanceCharts();
    }, 120);
  });
  bindIntelTip();

  /* ══════════════════════════════════════════════════════════
     SIMULATION LOOP
     ══════════════════════════════════════════════════════════ */
  function tick(now) {
    requestAnimationFrame(tick);
    if (!mission || mission.phase !== 'transit' || state.screen !== 'monitor') { mission && (mission.lastTs = 0); return; }
    if (!mission.lastTs) mission.lastTs = now;
    const dt = Math.min(0.12, (now - mission.lastTs) / 1000);
    mission.lastTs = now;
    mission.progress += (dt * mission.speed) / mission.stageDuration;
    fireStageFlashes(false);
    if (mission.progress >= 1) {
      mission.progress = 1;
      paintMonitorProgress();
      resolveStage();
      return;
    }
    paintMonitorProgress();
  }
  requestAnimationFrame(tick);

  /* ══════════════════════════════════════════════════════════
     EVENTS / ACTIONS
     ══════════════════════════════════════════════════════════ */
  /* L1 — top-bar tools and HQ quick actions now open the screen they name (no STANDBY / QUEUED stubs) */
  function inFlightOperation() {
    return state.screen === 'monitor' && mission && mission.phase !== 'resolved';
  }
  function onToolAction(kind) {
    if (inFlightOperation()) { toast('OPERATION IN PROGRESS — RESOLVE OR ABORT FROM THE DOCK'); return; }
    if (kind === 'intel') { openIntel(CONTRACT.regionKey); toast('SURVEILLANCE FEED — 09 INTEL / REGIONS · ' + CONTRACT.region.toUpperCase()); return; }
    if (kind === 'inbox') {
      if (state.screen === 'debrief' && state.lastMission && !state.lastMission.returnedToHq) applyReturnState();
      showScreen('hq'); setTab('intel'); paintHQ();
      toast('MESSAGE INBOX — ' + state.notifications.length + ' HQ NOTIFICATIONS');
      return;
    }
    if (kind === 'objectives') { openContracts(state.activeContractId); toast('ACTIVE OBJECTIVES — ' + CONTRACT.opId + ' · ' + CONTRACT.id); return; }
    if (kind === 'squad') { openPersonnel(state.prep.squad[0] || undefined); toast('SQUAD COMMS — 06 PERSONNEL'); return; }
  }
  function onQuickAction(kind) {
    if (inFlightOperation()) { toast('OPERATION IN PROGRESS — RESOLVE OR ABORT FROM THE DOCK'); return; }
    if (kind === 'scan') { openIntel(CONTRACT.regionKey); toast('SCAN SECTOR — INTEL SCAN ' + CONTRACT.region.toUpperCase() + ' IN 09'); return; }
    if (kind === 'objectives') { openContracts(state.activeContractId); toast('ACTIVE OBJECTIVES — ' + CONTRACT.opId + ' · ' + CONTRACT.id); return; }
  }

  function onRail(rail) {
    const sec = rail.dataset.section;
    if (state.screen === 'monitor' && mission && mission.phase !== 'resolved') {
      toast('OPERATION IN PROGRESS — RESOLVE OR ABORT FROM THE DOCK');
      return;
    }
    if (sec === 'HQ') {
      if (state.screen === 'debrief') { returnToHQ(); return; }
      showScreen('hq'); setRail('HQ'); toast('HQ DASHBOARD');
      return;
    }
    if (sec === 'PERSONNEL') {
      openPersonnel(); toast('PERSONNEL — OPERATIVE MANAGEMENT');
      return;
    }
    if (sec === 'CONTRACTS') {
      openContracts(); toast('CONTRACT BOARD — FIND & SELECT MISSIONS');
      return;
    }
    if (sec === 'OPERATIONS') {
      openPrepare('team'); toast('OPERATIONS — PREPARE OPERATION');
      return;
    }
    if (sec === 'INVENTORY') {
      openInventory(); toast('INVENTORY & WORKSHOP — GEAR & EQUIPMENT');
      return;
    }
    if (sec === 'MARKET') {
      openMarket(); toast('MARKET & PROCUREMENT — BUY · SELL · TRADE');
      return;
    }
    if (sec === 'INTEL') {
      openIntel(); toast('INTEL & REGIONS — SURVEY THE KARSK CORRIDOR');
      return;
    }
    if (sec === 'COMPANY') {
      openCompany(); toast('COMPANY — FACILITIES & PROGRESSION');
      return;
    }
    if (sec === 'ARCHIVE') {
      openArchive(); toast('ARCHIVE — HISTORY & RECORDS');
      return;
    }
    if (sec === 'MULTIPLAYER') {
      openMultiplayer(); toast('MULTIPLAYER SYSTEMS — SHARED WORLD · SIMULATED');
      return;
    }
    showScreen('hq'); setRail(sec);
    const SECTIONS = {
      CONTRACTS: ['CONTRACT BOARD', 'CONTRACTS <i>/</i> FIND &amp; SELECT'],
      PERSONNEL: ['PERSONNEL', 'OPERATIVES <i>/</i> MANAGEMENT'],
      INVENTORY: ['INVENTORY &amp; WORKSHOP', 'GEAR <i>/</i> EQUIPMENT'],
      MARKET: ['MARKET &amp; PROCUREMENT', 'TRADE <i>/</i> SUPPLY'],
      INTEL: ['INTEL / REGIONS', 'WORLD <i>/</i> INFORMATION'],
      COMPANY: ['COMPANY', 'FACILITIES <i>/</i> PROGRESSION'],
      ARCHIVE: ['ARCHIVE', 'HISTORY <i>/</i> RECORDS'],
      MULTIPLAYER: ['MULTIPLAYER SYSTEMS', 'SHARED WORLD <i>/</i> INTERACTIONS']
    };
    const meta = SECTIONS[sec] || [sec, 'SECTION'];
    $('#pageTitle').textContent = meta[0];
    $('#pageCrumb').innerHTML = meta[1] + ' <span style="color:#f29a2e">· PREVIEW</span>';
    toast(sec + ' — SECTION VIEW NOT BUILT YET · SHOWING HQ PROTOTYPE');
  }

  function onAction(act) {
    if (act === 'intel') { showScreen('hq'); setTab('intel'); toast('INTEL FEED OPENED'); }
    else if (act === 'team') { showScreen('hq'); setTab('team'); toast('SQUAD ROSTER OPENED'); }
    else if (act === 'open-personnel') { openPersonnel(); }
    else if (act === 'open-loadout') { openPrepare('loadout'); }
    else if (act === 'manage-team') { openPrepare('team'); }
    else if (act === 'prepare') { openPrepare('team'); }
    else if (act === 'deploy') { openPrepare('review'); toast('REVIEW MANIFEST — CONFIRM DEPLOY'); }
    else if (act === 'back-hq') { showScreen('hq'); toast('HQ DASHBOARD'); }
    else if (act === 'prep-reset') { resetPrep(); toast('PLAN RESET TO DEFAULT'); }
    else if (act === 'deploy-op') { deployOperation(); }
    else if (act === 'abort') { doAbort(); }
    else if (act === 'cb-accept') { doAcceptSelected(); }
    else if (act === 'cb-prepare') { doPrepareSelected(); }
    else if (act === 'cb-clear') { resetCbFilter(); }
    else if (act === 'open-contracts') { openContracts(); }
    else if (act === 'prepare-next') {
      const res = state.lastMission;
      if (res && !res.returnedToHq) applyReturnState();
      openPrepare('team');
    }
    else if (act === 'open-market') { openMarket(); }
    else if (act === 'open-inventory') { openInventory(); }
    else if (act === 'mkt-reset') { resetMarketFilter(); toast('MARKET FILTERS RESET'); }
    else if (act === 'intel-contracts') { openIntelContracts(state.intelSel); }
    else if (act === 'intel-scan') { scanRegion(state.intelSel); }
    else if (act === 'intel-primary') { intelPrimaryAction(); }
    else if (act === 'company-tab') { setCompanyTab('overview'); }
    else if (act === 'company-scan') { scanRegion(state.intelSel); }
    else if (act === 'co-market') { openMarket(); }
    else if (act === 'co-finances') { setCompanyTab('finances'); }
    else if (act === 'co-facilities') { setCompanyTab('facilities'); }
    else if (act === 'ar-contracts') { openContracts(); }
    else if (act === 'ar-lore') { setArchiveSection('lore'); }
    else if (act === 'ar-stats') { setArchiveSection('stats'); }
    else if (act === 'mp-market') { openMarket(); }
    else if (act === 'mp-activity') { setMpSection('activity'); }
    else if (act === 'mp-coop') { setMpSection('coop'); }
  }

  function onTool(btn) {
    const tool = btn.dataset.tool;
    const svg = $('#monSvg');
    if (tool === 'markers') { btn.classList.toggle('is-on'); svg.classList.toggle('hide-nodes', !btn.classList.contains('is-on')); }
    else if (tool === 'route') { btn.classList.toggle('is-on'); svg.classList.toggle('hide-route', !btn.classList.contains('is-on')); }
    else if (tool === 'threat') { btn.classList.toggle('is-on'); svg.classList.toggle('hide-threat', !btn.classList.contains('is-on')); }
    else if (tool === 'vitals') { btn.classList.add('is-on'); setMonTab('squad'); }
    else if (tool === 'comms') { btn.classList.add('is-on'); setMonTab('comms'); }
  }

  document.addEventListener('click', (e) => {
    /* mobile navigation drawer */
    if (e.target.closest('#btnNav')) { toggleNav(); return; }
    if (e.target.closest('#navBackdrop')) { closeNav(); return; }
    /* system settings · save data popover */
    if (e.target.closest('#btnSettings')) { toggleSaveMenu(); return; }
    if (e.target.closest('#btnResetSave')) { onResetSaveClick(); return; }
    if (e.target.closest('#btnResetCancel')) { closeSaveMenu(); return; }
    if (e.target.closest('#saveMenu')) return;
    if (saveMenuIsOpen()) closeSaveMenu();
    const hqTab = e.target.closest('.ctx-set-hq .ctx-tab[data-tab]');
    if (hqTab) { setTab(hqTab.dataset.tab); return; }
    const mTab = e.target.closest('.ctx-set-monitor .ctx-tab[data-mtab]');
    if (mTab) { setMonTab(mTab.dataset.mtab); return; }
    const cTab = e.target.closest('.ctx-set-personnel .ctx-tab[data-ctab]');
    if (cTab) { setPerCtxTab(cTab.dataset.ctab); return; }
    const bTab = e.target.closest('.ctx-set-contracts .ctx-tab[data-btab]');
    if (bTab) { setContractCtxTab(bTab.dataset.btab); return; }
    const iTab = e.target.closest('.ctx-set-inventory .ctx-tab[data-itab]');
    if (iTab) { setInvCtxTab(iTab.dataset.itab); return; }
    const kTab = e.target.closest('.ctx-set-market .ctx-tab[data-ktab]');
    if (kTab) { setMktCtxTab(kTab.dataset.ktab); return; }
    const nTab = e.target.closest('.ctx-set-intel .ctx-tab[data-ntab]');
    if (nTab) { setIntelCtxTab(nTab.dataset.ntab); return; }
    const xTab = e.target.closest('.ctx-set-company .ctx-tab[data-xtab]');
    if (xTab) { setCompanyCtxTab(xTab.dataset.xtab); return; }
    const arTab = e.target.closest('.ctx-set-archive .ctx-tab[data-artab]');
    if (arTab) { setArchiveCtxTab(arTab.dataset.artab); return; }
    const mpTab = e.target.closest('.ctx-set-multiplayer .ctx-tab[data-mptab]');
    if (mpTab) { setMpCtxTab(mpTab.dataset.mptab); return; }
    const arSecBtn = e.target.closest('[data-ar-section]');
    if (arSecBtn) { setArchiveSection(arSecBtn.dataset.arSection); return; }
    const arOpBtn = e.target.closest('[data-ar-op]');
    if (arOpBtn) { state.archive.sel = arOpBtn.dataset.arOp; state.archive.reportSel = state.archive.sel; paintArchiveMain(); paintArchiveCtx(); return; }
    const arFilterBtn = e.target.closest('[data-ar-filter]');
    if (arFilterBtn) { state.archive.filter = arFilterBtn.dataset.arFilter; paintArchiveMain(); return; }
    const arReportBtn = e.target.closest('[data-ar-report]');
    if (arReportBtn) { state.archive.reportSel = arReportBtn.dataset.arReport; state.archive.sel = arReportBtn.dataset.arReport; paintArchiveMain(); paintArchiveCtx(); return; }
    const arLoreBtn = e.target.closest('[data-ar-lore]');
    if (arLoreBtn) { state.archive.loreSel = arLoreBtn.dataset.arLore; paintArchiveMain(); paintArchiveCtx(); return; }
    const arLoreOpenBtn = e.target.closest('[data-ar-lore-open]');
    if (arLoreOpenBtn) { state.archive.loreSel = arLoreOpenBtn.dataset.arLoreOpen; setArchiveSection('lore'); return; }
    const mpSecBtn = e.target.closest('[data-mp-section]');
    if (mpSecBtn) { setMpSection(mpSecBtn.dataset.mpSection); return; }
    const mpSharedBtn = e.target.closest('[data-mp-shared]');
    if (mpSharedBtn) { state.mp.marketSel = mpSharedBtn.dataset.mpShared; paintMpMain(); return; }
    const mpOrderBtn = e.target.closest('[data-mp-order]');
    if (mpOrderBtn) { state.mp.marketSel = mpOrderBtn.dataset.mpOrder; paintMpMain(); return; }
    const mpBuyBtn = e.target.closest('[data-mp-buy-shared]');
    if (mpBuyBtn) { mpBuyShared(mpBuyBtn.dataset.mpBuyShared); return; }
    const mpJoinOrderBtn = e.target.closest('[data-mp-joinorder]');
    if (mpJoinOrderBtn) { mpJoinOrder(mpJoinOrderBtn.dataset.mpJoinorder); return; }
    const mpCoopBtn = e.target.closest('[data-mp-coop]');
    if (mpCoopBtn) { state.mp.coopSel = mpCoopBtn.dataset.mpCoop; paintMpMain(); return; }
    const mpJoinCoopBtn = e.target.closest('[data-mp-joincoop]');
    if (mpJoinCoopBtn) { mpJoinCoop(mpJoinCoopBtn.dataset.mpJoincoop); return; }
    const mpOpenCBtn = e.target.closest('[data-mp-open-contract]');
    if (mpOpenCBtn) { mpOpenContract(mpOpenCBtn.dataset.mpOpenContract); return; }
    const mpLotBtn = e.target.closest('[data-mp-lot]');
    if (mpLotBtn) { state.mp.lotSel = mpLotBtn.dataset.mpLot; paintMpMain(); return; }
    const mpBidBtn = e.target.closest('[data-mp-bid]');
    if (mpBidBtn) { mpPlaceBid(mpBidBtn.dataset.mpBid); return; }
    const mpSyndBtn = e.target.closest('[data-mp-synd]');
    if (mpSyndBtn) { state.mp.syndSel = mpSyndBtn.dataset.mpSynd; paintMpMain(); return; }
    const mpPingBtn = e.target.closest('[data-mp-ping]');
    if (mpPingBtn) { mpPing(mpPingBtn.dataset.mpPing); return; }
    const mpMsgBtn = e.target.closest('[data-mp-message]');
    if (mpMsgBtn) { mpMessage(mpMsgBtn.dataset.mpMessage); return; }
    const mpEvBtn = e.target.closest('[data-mp-event]');
    if (mpEvBtn) { state.mp.eventSel = mpEvBtn.dataset.mpEvent; paintMpMain(); return; }
    const mpTrackBtn = e.target.closest('[data-mp-track]');
    if (mpTrackBtn) { mpTrackEvent(mpTrackBtn.dataset.mpTrack); return; }
    const mpFeedBtn = e.target.closest('[data-mp-feed]');
    if (mpFeedBtn) { state.mp.feedFilter = mpFeedBtn.dataset.mpFeed; paintMpMain(); return; }
    const intelRegBtn = e.target.closest('[data-intel-region]');
    if (intelRegBtn) { selectRegion(intelRegBtn.dataset.intelRegion); return; }
    const intelContractBtn = e.target.closest('[data-intel-contract]');
    if (intelContractBtn) { openIntelContracts(intelContractBtn.dataset.intelContractRegion || state.intelSel, intelContractBtn.dataset.intelContract); return; }
    const intelReportBtn = e.target.closest('[data-intel-report]');
    if (intelReportBtn) { selectIntelReport(intelReportBtn.dataset.intelReport); return; }
    const intelScanBtn = e.target.closest('[data-intel-scan]');
    if (intelScanBtn) { scanRegion(state.intelSel); return; }
    const intelUnlockBtn = e.target.closest('[data-intel-unlock]');
    if (intelUnlockBtn) { unlockRegion(state.intelSel); return; }
    const intelOpenBtn = e.target.closest('[data-intel-open-contracts]');
    if (intelOpenBtn) { openIntelContracts(state.intelSel); return; }
    const coTabBtn = e.target.closest('[data-co-tab]');
    if (coTabBtn) { setCompanyTab(coTabBtn.dataset.coTab); return; }
    const facUpBtn = e.target.closest('[data-fac-upgrade]');
    if (facUpBtn) { upgradeFacility(facUpBtn.dataset.facUpgrade); return; }
    const resUpBtn = e.target.closest('[data-res-unlock]');
    if (resUpBtn) { unlockResearch(resUpBtn.dataset.resUnlock); return; }
    const invCatBtn = e.target.closest('.inv-cat[data-inv-cat]');
    if (invCatBtn) { state.invCat = invCatBtn.dataset.invCat; ensureInvSelection(true); paintInventory(); return; }
    const invItemBtn = e.target.closest('.inv-item[data-inv-item]');
    if (invItemBtn) { state.invSel = invItemBtn.dataset.invItem; paintInventory(); return; }
    const invActBtn = e.target.closest('[data-inv-act]');
    if (invActBtn) {
      if (invActBtn.dataset.invAct === 'upgrade') doUpgrade(state.invSel);
      else if (invActBtn.dataset.invAct === 'market') { const lid = marketListingFor(state.invSel); if (lid) openMarket(lid); }
      return;
    }
    const invModBtn = e.target.closest('[data-inv-mod]');
    if (invModBtn) { doInstallMod(state.invSel, invModBtn.dataset.invMod); return; }
    const invCraftBtn = e.target.closest('[data-inv-craft]');
    if (invCraftBtn) { doCraft(invCraftBtn.dataset.invCraft); return; }
    const invSetBtn = e.target.closest('[data-inv-set]');
    if (invSetBtn) { applyGearSet(invSetBtn.dataset.invSet); return; }
    const invSaveBtn = e.target.closest('[data-inv-save]');
    if (invSaveBtn) { saveGearSet(); return; }
    const invDismBtn = e.target.closest('[data-inv-dismantle]');
    if (invDismBtn) { doDismantle(invDismBtn.dataset.invDismantle); return; }
    const mktFacBtn = e.target.closest('.mkt-fac[data-mkt-fac]');
    if (mktFacBtn) { state.mktFilter.faction = mktFacBtn.dataset.mktFac; state.mktQty = 1; paintMarket(); return; }
    const mktTypeBtn = e.target.closest('.mkt-type[data-mkt-type]');
    if (mktTypeBtn) { state.mktFilter.type = mktTypeBtn.dataset.mktType; state.mktQty = 1; paintMarket(); return; }
    const mktRowBtn = e.target.closest('.mkt-row[data-mkt-id]');
    if (mktRowBtn) { state.mktSel = mktRowBtn.dataset.mktId; state.mktQty = 1; paintMarket(); return; }
    const mktQtyBtn = e.target.closest('[data-mkt-qty]');
    if (mktQtyBtn) { state.mktQty = clamp(state.mktQty + (+mktQtyBtn.dataset.mktQty), 1, 99); paintMktDetail(); return; }
    if (e.target.closest('#mktBuyBtn')) { doBuy(); return; }
    if (e.target.closest('#mktSellBtn')) { doSell(); return; }
    const cbCard = e.target.closest('.cb-card[data-contract]');
    if (cbCard) { selectContract(cbCard.dataset.contract); return; }
    const cbPin = e.target.closest('.cb-pin[data-contract]');
    if (cbPin) { selectContract(cbPin.dataset.contract); return; }
    const cbChip = e.target.closest('.cb-chip[data-cb-type]');
    if (cbChip) { state.cbFilter.type = cbChip.dataset.cbType; paintContractList(); return; }
    const cbObj = e.target.closest('.cb-obj[data-cb-obj]');
    if (cbObj) { toggleCbObj(+cbObj.dataset.cbObj); return; }
    const perOp = e.target.closest('.pr-item[data-per-op], .per-ctx-op[data-per-op]');
    if (perOp) { selectOperative(perOp.dataset.perOp); return; }
    const eqCard = e.target.closest('.eq-card[data-eq-slot]');
    if (eqCard) { openEquipDrawer(eqCard.dataset.eqSlot); return; }
    const eqPick = e.target.closest('.ed-opt[data-eq-pick]');
    if (eqPick) { pickEquip(eqPick.dataset.eqSlot, eqPick.dataset.eqPick); return; }
    const eqClose = e.target.closest('[data-eq-close]');
    if (eqClose) { state.equipSlot = null; paintPersonnel(); return; }
    const traitChip = e.target.closest('.trait-chip[data-trait]');
    if (traitChip) { state.traitSel = +traitChip.dataset.trait; paintPerCondition(currentPerOp()); return; }
    const perAct = e.target.closest('[data-per-act]');
    if (perAct) {
      if (perAct.dataset.perAct === 'medical') doMedical();
      else if (perAct.dataset.perAct === 'rest') doRest();
      return;
    }
    const prog = e.target.closest('.tp-card[data-program]');
    if (prog) { state.trainingSel = prog.dataset.program; paintPerLower(currentPerOp()); return; }
    if (e.target.closest('#perTrainBtn')) { doTraining(); return; }
    const hireBtn = e.target.closest('[data-hire]');
    if (hireBtn) { hireOperative(hireBtn.dataset.hire); return; }
    const sqRow = e.target.closest('.panel-squad .squad-row[data-sq]');
    if (sqRow) { openPersonnel(sqRow.dataset.sq); return; }
    const ctxTeam = e.target.closest('.ctx-set-hq .team-row[data-sq], .ctx-set-debrief .team-row[data-sq]');
    if (ctxTeam) { openPersonnel(ctxTeam.dataset.sq); return; }
    const rail = e.target.closest('.rail-item[data-section]');
    if (rail) { onRail(rail); closeNav(); return; }
    const ptab = e.target.closest('.prep-tab[data-ptab]');
    if (ptab) { setPrepTab(ptab.dataset.ptab); return; }
    const rr = e.target.closest('#rosterList .roster-row');
    if (rr) { toggleOperative(rr.dataset.op); return; }
    const gc = e.target.closest('.gear-card[data-gear]');
    if (gc) { onGearClick(gc.dataset.gear); return; }
    const post = e.target.closest('.opt-card[data-posture]');
    if (post) { state.prep.tactics.posture = post.dataset.posture; paintPrepare(); return; }
    const seg = e.target.closest('.seg-btn');
    if (seg) {
      if (seg.dataset.contact) state.prep.tactics.contact = seg.dataset.contact;
      else if (seg.dataset.priority) state.prep.tactics.priority = seg.dataset.priority;
      else if (seg.dataset.wounded) state.prep.tactics.wounded = seg.dataset.wounded;
      else if (seg.dataset.threshold) state.prep.tactics.threshold = +seg.dataset.threshold;
      paintPrepare(); return;
    }
    const rc = e.target.closest('.route-card[data-route]');
    if (rc) { state.prep.tactics.route = rc.dataset.route; paintPrepare(); return; }
    const pb = e.target.closest('.preset-btn[data-preset]');
    if (pb) { applyPreset(pb.dataset.preset); return; }
    if (e.target.closest('#btnDeployReview')) { deployOperation(); return; }
    const sp = e.target.closest('#speedSeg button[data-speed]');
    if (sp) { setSpeed(+sp.dataset.speed); return; }
    const mt = e.target.closest('.mt-btn[data-tool]');
    if (mt) { onTool(mt); return; }
    const obj = e.target.closest('.ctx-set-hq [data-obj]');
    if (obj) {
      obj.classList.toggle('is-done');
      const idx = +obj.dataset.obj;
      const arr = state.cbChecklist[CONTRACT.id] || (state.cbChecklist[CONTRACT.id] = CONTRACT.objectives.map(() => false));
      if (!isNaN(idx)) arr[idx] = obj.classList.contains('is-done');
      const done = $$('.ctx-set-hq [data-obj].is-done').length;
      toast('OBJECTIVES ' + done + ' / 3 COMPLETE');
      return;
    }
    const actBtn = e.target.closest('[data-action]');
    if (actBtn) { onAction(actBtn.dataset.action); return; }
    const qb = e.target.closest('.dq-btn');
    if (qb) { onQuickAction(qb.dataset.quick); return; }
    const tb = e.target.closest('.tool-btn');
    if (tb) { onToolAction(tb.dataset.tool); return; }
    const ni = e.target.closest('.note-item');
    if (ni) { const t = ni.querySelector('.note-txt'); toast('NOTIFICATION — ' + (t ? t.textContent.toUpperCase() : '')); return; }
  });

  document.addEventListener('mouseover', (e) => {
    const chip = e.target.closest('.trait-chip[data-trait]');
    if (chip) showTraitDetail(+chip.dataset.trait);
  });

  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'arSearch') { state.archive.search = e.target.value; paintArchiveOpsBody(); }
  });
  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'arSort') { state.archive.sort = e.target.value; paintArchiveMain(); }
  });

  $('#btnFastForward').addEventListener('click', doFastForward);
  $('#btnFastForward2').addEventListener('click', doFastForward);
  $('#btnAbort').addEventListener('click', doAbort);
  $('#btnHold').addEventListener('click', doHold);
  $('#btnMedkit').addEventListener('click', doMedkit);
  $('#btnExtract').addEventListener('click', doExtractNow);
  $('#btnGoDeeper').addEventListener('click', doGoDeeper);
  $('#btnReturnHQ').addEventListener('click', returnToHQ);

  /* ══════════════════════════════════════════════════════════
     PROGRESS PERSISTENCE — localStorage auto-save (v1)
     ══════════════════════════════════════════════════════════ */
  const SAVE_KEY = 'blackline.web.save.v1';
  const MONITOR_FLAG_KEY = 'blackline.web.monitor.v1';
  const SAVE_VERSION = 1;
  const PERSIST_SCREENS = ['hq', 'contracts', 'prepare', 'personnel', 'inventory', 'market', 'intel', 'company', 'archive', 'multiplayer', 'debrief'];
  const PREP_TABS = ['team', 'loadout', 'tactics', 'review'];
  /* pristine copy of the initial state (captured before any restore / interaction) */
  const INITIAL_STATE_JSON = JSON.stringify(state);
  const INITIAL_MAIN = MAIN.slice();
  let saveTimer = null;
  let lastSavedCore = '';
  let lastSavedAt = null;
  let persistReady = false;
  let resetArmed = false;
  let saveIssue = null;   /* L4 — 'corrupt' | 'version' when the stored save could not be loaded */

  function isPlainObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function cloneJson(v) { return JSON.parse(JSON.stringify(v)); }

  /* deep-merge a saved state over the default state: default schema wins on
     type mismatch, saved-only map keys (upgrades, salvage, contractStatus …) survive */
  function mergeSaved(def, sav) {
    if (Array.isArray(def)) return Array.isArray(sav) ? cloneJson(sav) : cloneJson(def);
    if (isPlainObj(def)) {
      if (!isPlainObj(sav)) return cloneJson(def);
      const out = {};
      Object.keys(def).forEach(function (k) {
        out[k] = Object.prototype.hasOwnProperty.call(sav, k) ? mergeSaved(def[k], sav[k]) : cloneJson(def[k] === undefined ? null : def[k]);
      });
      Object.keys(sav).forEach(function (k) { if (!(k in out)) out[k] = cloneJson(sav[k]); });
      return out;
    }
    if (def === null) return sav === undefined ? null : cloneJson(sav);
    if (typeof def === 'number') return (typeof sav === 'number' && isFinite(sav)) ? sav : def;
    if (typeof def === 'string') return typeof sav === 'string' ? sav : def;
    if (typeof def === 'boolean') return typeof sav === 'boolean' ? sav : def;
    return def;
  }

  /* an in-flight 04 OPERATION MONITOR sortie owns live rng/timers/DOM and is not
     serialisable — the save stores screen 'hq' so a reload lands safely on 01 HQ */
  function normScreenName() {
    const s = state.screen;
    if (s === 'monitor') return 'hq';
    return PERSIST_SCREENS.indexOf(s) >= 0 ? s : 'hq';
  }

  function buildSnapshot() {
    const scr = normScreenName();
    const st = cloneJson(state);
    st.screen = scr;
    return { v: SAVE_VERSION, screen: scr, prepTab: prepTab, state: st };
  }

  function checkAndSave() {
    saveTimer = null;
    if (!persistReady) return false;
    try {
      const snap = buildSnapshot();
      const core = JSON.stringify(snap);
      if (core === lastSavedCore) return false;
      const full = JSON.stringify({ v: snap.v, savedAt: new Date().toISOString(), screen: snap.screen, prepTab: snap.prepTab, state: snap.state });
      window.localStorage.setItem(SAVE_KEY, full);
      lastSavedCore = core;
      lastSavedAt = new Date();
      if (saveIssue) saveIssue = null;
      if (saveMenuIsOpen()) paintSaveMenu();
      return true;
    } catch (err) { return false; }
  }

  function scheduleSave(ms) {
    if (!persistReady || saveTimer !== null) return;
    saveTimer = setTimeout(checkAndSave, ms == null ? 180 : ms);
  }

  function loadSave() {
    let raw = null;
    try { raw = window.localStorage.getItem(SAVE_KEY); } catch (err) { return null; }
    if (!raw) return null;
    let data = null;
    try { data = JSON.parse(raw); } catch (err) { return { issue: 'corrupt' }; }
    if (!isPlainObj(data) || data.v !== SAVE_VERSION || !isPlainObj(data.state)) return { issue: 'version' };
    try {
      const merged = mergeSaved(JSON.parse(INITIAL_STATE_JSON), data.state);
      Object.keys(state).forEach(function (k) { delete state[k]; });
      Object.assign(state, merged);
      /* 4th pass — an older save carries its own roster array; append any new default candidates */
      try {
        JSON.parse(INITIAL_STATE_JSON).operatives.forEach(function (d) {
          if (!state.operatives.some(function (o) { return o.id === d.id; })) state.operatives.push(cloneJson(d));
        });
      } catch (err) {}
      /* re-link runtime pointers */
      if (!contractById(state.activeContractId)) state.activeContractId = CONTRACTS_DEF[0].id;
      CONTRACT = contractById(state.activeContractId) || CONTRACTS_DEF[0];
      if (state.lastMission) {
        if (!isPlainObj(state.lastMission) || !state.lastMission.outcome || !Array.isArray(state.lastMission.roster)) state.lastMission = null;
        else if (state.lastMission.contractId && contractById(state.lastMission.contractId)) state.lastMission.contract = contractById(state.lastMission.contractId);
      }
      recalcIntelMods();
      recalcCapacity();
      const screen = PERSIST_SCREENS.indexOf(data.screen) >= 0 ? data.screen : 'hq';
      const tab = PREP_TABS.indexOf(data.prepTab) >= 0 ? data.prepTab : 'team';
      state.screen = screen;
      if (data.savedAt) { const d = new Date(data.savedAt); if (!isNaN(d.getTime())) lastSavedAt = d; }
      return { screen: screen, prepTab: tab, issue: null };
    } catch (err) { return { issue: 'corrupt' }; }
  }

  function applyBootScreen(screen, tab) {
    if (screen === 'contracts') { openContracts(); return; }
    if (screen === 'prepare') { openPrepare(tab); return; }
    if (screen === 'personnel') { openPersonnel(); return; }
    if (screen === 'inventory') { openInventory(); return; }
    if (screen === 'market') { openMarket(); return; }
    if (screen === 'intel') { openIntel(); return; }
    if (screen === 'company') { openCompany(); return; }
    if (screen === 'archive') { openArchive(); return; }
    if (screen === 'multiplayer') { openMultiplayer(); return; }
    if (screen === 'debrief' && state.lastMission && !state.lastMission.returnedToHq) {
      paintDebrief(state.lastMission);
      showScreen('debrief');
      return;
    }
    state.screen = 'hq';
    showScreen('hq');
    paintHQ();
  }

  function resetSave() {
    try { window.localStorage.removeItem(SAVE_KEY); } catch (err) {}
    clearMonitorFlag();
    saveIssue = null;
    Object.keys(state).forEach(function (k) { delete state[k]; });
    Object.assign(state, JSON.parse(INITIAL_STATE_JSON));
    state.screen = 'hq';
    CONTRACT = CONTRACTS_DEF[0];
    mission = null;
    prepTab = 'team';
    hqContractKey = '';
    MAIN.length = 0;
    Array.prototype.push.apply(MAIN, INITIAL_MAIN);
    lastSavedAt = null;
    recalcIntelMods();
    recalcCapacity();
    buildChart();
    showScreen('hq');
    paintTopbar();
    paintHQ();
    paintContractsBadge();
    /* a clean state has nothing new to persist until the player acts again */
    lastSavedCore = JSON.stringify(buildSnapshot());
    paintSaveMenu();
    return true;
  }

  /* ── system settings · save data popover ─────────────────── */
  function saveMenuEl() { return $('#saveMenu'); }
  function saveMenuIsOpen() { const m = saveMenuEl(); return !!(m && m.classList.contains('is-open')); }
  function setSaveIssue(issue) { saveIssue = issue || null; paintSaveMenu(); }
  function paintSaveMenu() {
    const el = $('#saveLast');
    if (el) {
      if (lastSavedAt && !saveIssue) {
        const d = lastSavedAt;
        /* L4 — LAST SAVE carries the date as well as the time */
        el.textContent = pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
      } else if (saveIssue) {
        el.textContent = saveIssue === 'version' ? 'MISMATCH · NOT LOADED' : 'CORRUPT · NOT LOADED';
      } else {
        let stored = null;
        try { stored = window.localStorage.getItem(SAVE_KEY); } catch (err) { stored = null; }
        el.textContent = stored ? 'SAVED' : 'NO SAVE YET';
      }
    }
    const dot = $('#saveDot'); if (dot) dot.classList.toggle('is-off', !lastSavedAt && !saveHasData());
  }
  function saveHasData() {
    try { return !!window.localStorage.getItem(SAVE_KEY); } catch (err) { return false; }
  }
  function resetResetButton() {
    resetArmed = false;
    const b = $('#btnResetSave');
    if (b) { b.classList.remove('is-confirm'); b.textContent = 'RESET SAVE'; }
    const c = $('#btnResetCancel'); if (c) c.hidden = true;
  }
  function openSaveMenu() {
    const m = saveMenuEl(); if (!m) return;
    resetResetButton();
    paintSaveMenu();
    m.classList.add('is-open');
    const g = $('#btnSettings'); if (g) { g.setAttribute('aria-expanded', 'true'); g.classList.add('is-on'); }
  }
  function closeSaveMenu() {
    const m = saveMenuEl(); if (!m) return;
    m.classList.remove('is-open');
    resetResetButton();
    const g = $('#btnSettings'); if (g) { g.setAttribute('aria-expanded', 'false'); g.classList.remove('is-on'); }
  }
  function toggleSaveMenu() { saveMenuIsOpen() ? closeSaveMenu() : openSaveMenu(); }
  function onResetSaveClick() {
    if (!resetArmed) {
      resetArmed = true;
      const b = $('#btnResetSave');
      if (b) { b.classList.add('is-confirm'); b.textContent = 'CONFIRM RESET SAVE — ERASE PROGRESS'; }
      const c = $('#btnResetCancel'); if (c) c.hidden = false;
      return;
    }
    resetSave();
    closeSaveMenu();
    toast('SAVE DATA CLEARED — PROGRESS RESET');
  }

  /* ── H3 · 04 OPERATION MONITOR reload guard ────────────────────
     deployOperation drops a small flag before entering 04; a reload
     mid-sortie is detected on the next boot, the deployment charge is
     refunded (ledger correction entry included) and the contract stays
     ACTIVE, so a refresh can never burn a deployment fee. */
  function setMonitorFlag(m) {
    try {
      const topLog = state.finance.log[0] || null;
      window.localStorage.setItem(MONITOR_FLAG_KEY, JSON.stringify({
        contractId: m.contract.id, opId: m.contract.opId, title: m.contract.title,
        cost: m.deployCost, deployFee: m.deployFee, gearCost: m.gearCost, insuranceCost: m.insuranceCost,
        finId: topLog ? topLog.id : null, startedAt: m.startedAt
      }));
    } catch (err) {}
  }
  function clearMonitorFlag() {
    try { window.localStorage.removeItem(MONITOR_FLAG_KEY); } catch (err) {}
  }
  function readMonitorFlag() {
    try {
      const raw = window.localStorage.getItem(MONITOR_FLAG_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      return isPlainObj(data) ? data : null;
    } catch (err) { return null; }
  }
  function recoverInterruptedMonitor() {
    const flag = readMonitorFlag();
    if (!flag) return null;
    clearMonitorFlag();
    const log = (state.finance && state.finance.log) || [];
    const charged = flag.finId ? log.some(e => e.id === flag.finId && e.kind === 'EXPENSE' && e.cat === 'DEPLOY') : false;
    const c = contractById(flag.contractId);
    const cost = Math.round(flag.cost || 0);
    if (!charged || !c || contractStatusOf(flag.contractId) !== 'ACTIVE' || !(cost > 0)) {
      return { refunded: 0, flag: flag };
    }
    /* ① refund the deployment + gear + premium charge and book the correction */
    state.funds += cost;
    finLog('INCOME', 'REFUND', 'REFUND · ' + flag.opId + ' · reload during 04 MONITOR', cost);
    /* ② the contract returns to (stays) ACTIVE and becomes the active contract again */
    state.activeContractId = flag.contractId;
    CONTRACT = c;
    hqContractKey = '';
    state.notifications = [{ icon: 'i-operations', text: 'Operation cancelled — ' + flag.opId + ' reloaded in 04 MONITOR · ' + fmtM(cost) + ' deployment cost refunded', time: 'just now' }].concat(state.notifications).slice(0, 5);
    return { refunded: cost, flag: flag };
  }

  document.addEventListener('click', function () { scheduleSave(160); });
  document.addEventListener('input', function () { scheduleSave(160); });
  document.addEventListener('change', function () { scheduleSave(160); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (saveMenuIsOpen()) closeSaveMenu(); closeNav(); } });
  window.addEventListener('pagehide', checkAndSave);
  window.addEventListener('beforeunload', checkAndSave);
  window.addEventListener('beforeunload', function (e) {
    if (state.screen === 'monitor' && mission && mission.phase !== 'resolved') {
      e.preventDefault();
      e.returnValue = '';
      return '';
    }
  });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') checkAndSave(); });

  /* initial paint + restore */
  initContractBoard();
  const restoredSave = loadSave();
  const monitorRecovery = recoverInterruptedMonitor();
  if (restoredSave && !restoredSave.issue) { applyBootScreen(restoredSave.screen, restoredSave.prepTab); paintTopbar(); paintHQ(); paintContractsBadge(); }
  else { paintTopbar(); paintHQ(); paintContractsBadge(); }
  lastSavedCore = JSON.stringify(buildSnapshot());
  persistReady = true;
  paintSaveMenu();
  /* L4 — a corrupt or version-mismatched save falls back to defaults, but never silently */
  if (restoredSave && restoredSave.issue) {
    setSaveIssue(restoredSave.issue);
    toast(restoredSave.issue === 'version'
      ? 'SAVE VERSION MISMATCH — STARTED FROM DEFAULT PROGRESS · OLD SAVE NOT LOADED'
      : 'SAVE DATA CORRUPT — STARTED FROM DEFAULT PROGRESS · RESET SAVE TO CLEAR IT');
  }
  if (monitorRecovery && monitorRecovery.refunded > 0) {
    toast('OPERATION CANCELLED — reload during 04 MONITOR · ' + fmtM(monitorRecovery.refunded) + ' REFUNDED');
    checkAndSave();
  }
  /* heartbeat catches state changes that do not come from a DOM event */
  setInterval(function () { if (persistReady && saveTimer === null) checkAndSave(); }, 600);

  /* debug / test hook */
  window.BLACKLINE = {
    get state() { return state; },
    get mission() { return mission; },
    computePrep, deployOperation, doFastForward, doGoDeeper, doExtractNow, doHold, doMedkit, doAbort,
    returnToHQ, showScreen, openPrepare, setPrepTab, setSpeed, resetPrep,
    openPersonnel, selectOperative, openEquipDrawer, pickEquip, doMedical, doRest, doTraining, hireOperative,
    setPerCtxTab, paintPersonnel, effectiveSkills, gearMods, fitScore, conditionKey, activeTraits, paintPrepare, paintHQ,
    openContracts, selectContract, acceptContract, doAcceptSelected, doPrepareSelected, paintContracts, paintHQActiveContract,
    contractStatusOf, contractResultOf, riskTier, contractById, CONTRACTS_DEF,
    openInventory, paintInventory, openMarket, paintMarket, paintMktDetail, paintMktRows, effectiveItem, doUpgrade, doInstallMod, doCraft, doDismantle,
    applyGearSet, saveGearSet, doBuy, doSell, listingPrice, sellPriceFor, listingById, mktFiltered, marketListings,
    trendSeries, repDiscount, upgradeCost, modCost, partsYield, storageUsed, storageFree, availableQty, equippedOps,
    equippedCount, invQty, setInvCtxTab, setMktCtxTab, ensureMktSelection, ensureInvSelection, resetMarketFilter,
    INV_CATS, GEAR_INDEX, GEAR_SET_PRESETS, CRAFT_RECIPES, MARKET_DEF, ITEM_BASE, MOD_DEFS,
    openIntel, paintIntel, selectRegion, selectIntelReport, scanRegion, unlockRegion, intelPrimaryAction, openIntelContracts,
    setIntelCtxTab, contractRisk, intelScanCost, intelRiskCut, regionThreat, surveyedCount, reportUnlocked, regionUnlockedReportCount,
    openCompany, paintCompany, setCompanyTab, setCompanyCtxTab, upgradeFacility, unlockResearch, dailyUpkeep, medicalCostOf,
    medbayCostMul, medbayRecovery, tradeRepGain, craftFunds, financeSummary, finLog, totalFacilityLv, researchCount,
    recalcReadiness, paintTopbar,
    completedMilestones, recalcCapacity, recalcIntelMods,
    INTEL_REGIONS, FACILITY_DEFS, RESEARCH_DEFS, MILESTONES,
    openArchive, paintArchive, setArchiveSection, setArchiveCtxTab, archiveStats, archiveFiltered, archiveSelected, loreEntries, archiveRecordFromResult, ARCHIVE_SEED,
    openMultiplayer, paintMultiplayer, setMpSection, setMpCtxTab, mpLeaderboard, mpOurRank, mpCoopStatus, mpOrderStatus, mpBuyShared, mpJoinOrder, mpJoinCoop, mpPlaceBid, mpPing, mpMessage, mpTrackEvent, mpLotBids, mpOpenContract,
    MP_COMPANIES, MP_MARKET, MP_JOINT_ORDERS, MP_COOP, MP_LOTS, MP_SYNDICATES, MP_EVENTS, MP_FEED_SEED,
    SAVE_KEY, MONITOR_FLAG_KEY, saveNow: checkAndSave, resetSave, toggleSaveMenu, closeSaveMenu, readMonitorFlag,
    lastOpNet, activeOpsCount,
    /* C bundle (M1–M5, L1–L7) helpers exposed for verification */
    mpResaleCeiling, contractReplayCount, contractCompletedCount, contractMapArt, CONTRACT_MAP_ART,
    SCREEN_TITLES, inFlightOperation, onToolAction, onQuickAction, paintHQMap
  };
})();
