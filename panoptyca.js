/* ═══════════════════════════════════════════════════════════════
   BLACKLINE // PANOPTYCA layer — 4-VIEW COMMAND
   · 4-slot autonomous idle raid loop (independent dispatch per zone)
   · Command Reserve (CR), 4 field orders, ADJT CMD (instant 1h settle)
   · CMD LV / XP, daily BOUNTY board, CLAIM ALL loot boxes (F4)
   · Tactical status badges: HP · ARMR · AMMO (FMJ/BP/AP) · KG · INS · EXFIL
   · 2nd pass: per-slot ammo grade switch/resupply (FMJ/BP/AP · PEN · rounds) ·
     field medicine TQ/PAIN/SURG · box grades COMMON/RARE/EPIC · DUO STRIKE night boss raid
   · 3rd pass: plate carriers Lv.3~6 + helmets Lv.1~4 (buy/repair/durability) ·
     real penetration model (ammo pen vs enemy plate condition: PEN / PARTIAL / BLUNT) ·
     DEAD DROP timed contracts + WEEKLY OP (DUO STRIKE) · OPS pane · EPIC crate reveal
   · 4th pass: 4 recruitable operatives + tactical trait tags (MARKSMAN / BREACH / TRIAGE / JAMMER) ·
     OPTICS (NONE/NVG/THERMAL) + RIG (STANDARD/LIGHT/HEAVY) · real KG weight + overweight penalty ·
     RECRUIT overlay (hire / release / assign) · night boss optics multipliers + log
   · 5th pass: weapon classes (CARBINE / SMG / DMR / SHOTGUN) + MUZZLE (SUPP) per slot ·
     HP hollow-point ammo (PEN 10, ×1.30 kill speed vs weak/broken plate) · RELOAD 1.8s cooldown +
     magazine counter · WORKBENCH (BENCH tab) parts crafting · stripped plates stay stripped
   · 6th pass: INSURANCE RECOVERY queue (DOWN drops kit → pf.insQueue → 25~45s → RECOVERED/LOST → CLAIM) ·
     DUO STRIKE weapon class + suppressor effects · FIRE mode AUTO/SINGLE per slot · SPARE MAG fast reload
   · 7th pass: insurance tiers STD/PREM + INS HISTORY (pf.insTier · pf.insHist) · AIM STREAK (SINGLE stacking pen/taken) ·
     DUO STRIKE fire mode in duoMods/duoSim · boss armour class (WARDEN CL.4 · COLOSSUS CL.5 → PEN/PART/BLUNT) · text compression
   · 8th pass: weapon-specific AIM STREAK caps (CARBINE 4 · DMR 5 · SMG 2 · SHOTGUN 3) · DRUM MAG (30→45 rds · +0.6 KG ·
     BENCH 18P craft / ARMOR $2,800) · BENCH SALVAGE (upgraded modules → parts) · OPS HISTORY tier filter (ALL/STD/PREM) · text compression
   · 9th pass: DRUM × SPARE MAG reload times (base 1.8s / 0.8s · DRUM 2.2s / 1.1s · dynamic AMMO/DRUM/SPARE tooltips) ·
     INC incendiary ammo (PEN 14 · PEN ×0.95 · plate burn ×1.20 · combat speed ×1.12 · $1,100 / BENCH 10P) ·
     RECRUIT trait filter (ALL/BREACH/MARKSMAN/TRIAGE/JAMMER) + sort (COST/NAME) · NO MATCH · text compression
   · 10th pass: INC burn DoT (3 ticks × 1.0s · plate wear · burn damage · engagement push · BURN badge · L BURN · reset/snapshot) ·
     DUO STRIKE INC burn bonus (duoMods burnMul + boss armour wear · BURN badge · tooltip) ·
     BLACK MARKET daily date-seeded ticker (SALE −20% · SURGE +15% · real buyAmmo/buyMed price · constants untouched) · text compression
   · 11th pass: STIM combat stimulant (pf.med.STIM · $900 · BENCH 7P · 25s · firefight rate ×1.18 · move ×1.12 · taken ×1.08 ·
     STIM badge + 5th field-med button · own-seed BLACK MARKET STIM quote) ·
     DUO STRIKE boss plate break gauge (WARDEN 120 · COLOSSUS 180 · wear by armour/burn multipliers · BROKEN → boss dmg ×1.18 · +4P/+6P · #duoPlate) ·
     text compression
   · 12th pass: DUO STRIKE boss PHASE 2 (plate break → BOSS_P2_ATK 1.12 attack cadence · .duo-p2 badge · D P2 log) ·
     DUO STRIKE STIM administration button (#duoStimBtn · pf.med.STIM −1 · d.stimT 12s · party dmg ×1.18 · taken ×1.08 · D STIM) ·
     BENCH stock cap label STOCK MAX vs ammo AMMO MAX · text compression
   · 13th pass: DUO STRIKE PHASE 2 boss SURGE PULSE (every BOSS_SURGE_EVERY 3rd attack ×1.35 · d.p2Cnt · #duoSurge badge → SURGE · D SURGE log) ·
     RECRUIT CMD LV hire discount (LV 1 0% · −2% per level above · cap −20% · CMD −n% badge · real fee via hireOperative override) · text compression
   · 14th pass: DUO STRIKE PHASE 2 boss REGEN (every BOSS_REGEN_IV 6s heals BOSS_REGEN_PCT 4% max HP · d.regT · INC anti-regen 1 = −50% · 2 = blocked · #duoRegen badge) ·
     KIT SET BONUS (RECON / JUGG / GHOST — slotSets() derived from optics/rig/arm.cl/muzzle · simSlot · eventAt · overKg · .bd-set badge · ARMOR tab kit-sets) · text compression
   · 15th pass: PKIT field plate repair kit (pf.med.PKIT · $1,200 · BENCH 12P · +PKIT_REPAIR 35 carrier armor · RAID only · ARMOR FULL / OUT OF STOCK · L PKIT · 6th .ps-meds button) ·
     KIT SET BONUS 4th set BREACHER (SHOTGUN + carrier CL.4+ · enemy plate wear ×1.15 · NEAR damage taken ×0.92) ·
     DUO STRIKE set wiring (duoSets() reads both party slots → RECON boss dmg +4% · JUGG taken −4% · GHOST boss atk interval +4% · BREACHER boss plate wear +8% per member · #duoSets chips) · text compression
   · 16th pass: KIT SET BONUS 5th set DEADEYE (DMR + NVG/THERMAL optics · pen +2 · boss dmg ×1.08 · SINGLE aim +1 PEN per stack · derived, no save fields) ·
     DUO STRIKE DEADEYE wiring (duoSets() → boss dmg ×1.05 per member · #duoSets chip) · DUO PHASE 2 REGEN rebalance (BOSS_REGEN_PCT 0.04 → 0.03 · WARDEN +13 · COLOSSUS +14) · text compression
   · 17th pass: KIT SET BONUS 6th set SKIRMISHER (SMG + LIGHT rig · move ×1.05 · combat cadence ×1.06 · derived, no save fields) ·
     DUO SKIRMISHER wiring (duoSets() → boss dmg ×1.03 per member · #duoSets chip) · DUO PHASE 2 REGEN per zone (zone.regenPct · WARDEN 0.03 · COLOSSUS 0.035) ·
     DUO INC ×2 burn synergy (DUO_INC2_BURN 0.13 → burnMul 1.23) · text compression
   storage: blackline.web.pano.v1 (deep-merged on boot)
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var W = window;
  function BL() { return W.BLACKLINE; }
  function ST() { return W.BLACKLINE.state; }
  function I18N() { return W.BLACKLINE_I18N; }

  var PF_VER = 1;
  var CR_MAX = 600, CR_START = 180, CR_PER_HOUR = 30;
  var ORDER_COST = 20, ADJT_COST = 60, BOOST_COST = 15, MEDKIT_CD = 12;
  var BOX_CAP = 60;
  var SLOT_N = 4;
  var ORDER_KEYS = ['SUPPLY', 'PLUNDER', 'SEARCH', 'DRILL'];

  var REGIONS = [
    { k: 'pk', name: 'PORT KARSK', threat: 1, loot: 1.00, risk: 'LOW' },
    { k: 'im', name: 'IRON MILE', threat: 2, loot: 1.22, risk: 'MOD' },
    { k: 'ld', name: 'LOW DISTRICT', threat: 3, loot: 1.45, risk: 'ELEV' },
    { k: 'nr', name: 'NORTH RELAY', threat: 4, loot: 1.75, risk: 'HIGH' },
    { k: 'rb', name: 'RED BASIN', threat: 5, loot: 2.20, risk: 'SEVERE' }
  ];
  function regionOf(k) { for (var i = 0; i < REGIONS.length; i++) if (REGIONS[i].k === k) return REGIONS[i]; return REGIONS[0]; }

  var AMMO = ['FMJ', 'HP', 'INC', 'BP', 'AP'];
  var AMMO_MUL = { FMJ: 1.0, HP: 1.0, INC: 1.0, BP: 0.9, AP: 0.8 };      /* legacy incoming damage multiplier */
  var AMMO_PEN = { FMJ: '1.00', HP: '0.90', INC: '0.95', BP: '1.11', AP: '1.25' }; /* armour penetration (badge) */
  var AMMO_COST = { FMJ: 0, HP: 600, INC: 1100, BP: 800, AP: 1800 };
  var AMMO_PACK = 30, AMMO_CAP = 120;
  /* 9th pass — INC incendiary: plate burn ×1.20 per hit · combat speed ×1.12 (boss / long fights) */
  var INC_WEAR = 1.20, INC_SPEED = 1.12;

  /* 3rd pass — armour pieces + penetration model */
  var CAR_LV = [3, 4, 5, 6], HELM_LV = [1, 2, 3, 4];
  var CAR_COST = { 3: 0, 4: 2400, 5: 4600, 6: 7600 };
  var HELM_COST = { 1: 0, 2: 1200, 3: 2600, 4: 4600 };
  var CAR_MIT = { 3: 0.45, 4: 0.53, 5: 0.61, 6: 0.68 };   /* body damage cut while carrier durability > 0 */
  var HELM_MIT = { 1: 0.30, 2: 0.40, 3: 0.50, 4: 0.60 };  /* head damage cut while helmet durability > 0 */
  var ARMOR_PEN_VAL = { FMJ: 18, HP: 10, INC: 14, BP: 26, AP: 36 }; /* penetration power vs enemy plate condition */
  var PLATE_U = 8;              /* enemy plate condition per threat class (T1 8 … T5 40) */
  var PEN_MUL = { PEN: 0.70, PART: 0.86, BLUNT: 1.0 };    /* incoming damage by penetration result */
  var PEN_WEAR = { PEN: 0.55, PART: 0.40, BLUNT: 0.25 };  /* enemy plate condition removed per round */
  var HEAD_CH = 0.28;           /* share of hits met by the helmet */
  var DUR_WEAR = 0.5;           /* own armour durability lost per point of incoming damage */

  /* 4th pass — tactical traits · optics · rigs · weight */
  var TAG_ROLE = { assault: 'BREACH', recon: 'MARKSMAN', heavy: 'BREACH', medic: 'TRIAGE', tech: 'JAMMER' };
  var TAGS = {
    MARKSMAN: { k: 'MARKSMAN', bossCh: 0.04, bossLoot: 1.15, duoDps: 1.10 },
    BREACH:   { k: 'BREACH', dmgTaken: 0.90, duoDef: 0.90 },
    TRIAGE:   { k: 'TRIAGE', bleedMul: 0.5, medBonus: 10, regen: 0.8 },
    JAMMER:   { k: 'JAMMER', loot: 1.08, firefight: 0.36, duoJam: 0.10 }
  };
  var OPT_KEYS = ['NONE', 'NVG', 'THERMAL'];
  var OPT_DEF = {
    NONE:    { k: 'NONE', cost: 0, kg: 0, bossCh: 0, bossLoot: 1.00, nightDmg: 1.00, taken: 1.00 },
    NVG:     { k: 'NVG', cost: 2200, kg: 0.6, bossCh: 0.025, bossLoot: 1.06, nightDmg: 1.08, taken: 0.95 },
    THERMAL: { k: 'THERMAL', cost: 4800, kg: 1.2, bossCh: 0.04, bossLoot: 1.12, nightDmg: 1.16, taken: 0.90 }
  };
  var RIG_KEYS = ['STANDARD', 'LIGHT', 'HEAVY'];
  var RIG_DEF = {
    STANDARD: { k: 'STANDARD', cost: 0, kg: 0, move: 1.00, exfil: 1.00, ammoCap: 0, medMax: 0 },
    LIGHT:    { k: 'LIGHT', cost: 1800, kg: -1.5, move: 1.05, exfil: 1.15, ammoCap: 0, medMax: 0 },
    HEAVY:    { k: 'HEAVY', cost: 3600, kg: 2.8, move: 0.97, exfil: 0.90, ammoCap: 30, medMax: 1 }
  };
  var CAR_KG = { 3: 7.5, 4: 8.6, 5: 9.8, 6: 11.2 };
  var HELM_KG = { 1: 1.1, 2: 1.4, 3: 1.8, 4: 2.3 };
  var KG_SOFT = 22;              /* soft weight cap — above this: slower exfil, weaker evasion */
  var KG_SLOW_MAX = 0.12, KG_HIT_MAX = 0.10;

  /* 5th pass — weapon classes · muzzle module · reload / magazine · WORKBENCH */
  var WEAPON_KEYS = ['CARBINE', 'SMG', 'DMR', 'SHOTGUN'];
  var WEAPON_DEF = {
    /* 8th pass — aimMax: per-weapon AIM STREAK cap (CARBINE 4 · DMR 5 · SMG 2 · SHOTGUN 3) */
    CARBINE: { k: 'CARBINE', cost: 0,    kg: 0.0,  pen: 0,  rate: 1.00, ff: 1.00, near: 1.00, boss: 1.00, wear: 1.00, rounds: 1, aimMax: 4 },
    SMG:     { k: 'SMG',     cost: 1900, kg: -0.9, pen: -4, rate: 1.30, ff: 1.10, near: 0.90, boss: 1.00, wear: 1.00, rounds: 2, aimMax: 2 },
    DMR:     { k: 'DMR',     cost: 3400, kg: 1.8,  pen: 8,  rate: 0.92, ff: 0.88, near: 1.06, boss: 0.86, wear: 1.05, rounds: 1, aimMax: 5 },
    SHOTGUN: { k: 'SHOTGUN', cost: 2600, kg: 0.4,  pen: -6, rate: 1.00, ff: 1.00, near: 0.82, boss: 0.92, wear: 1.35, rounds: 1, aimMax: 3 }
  };
  var MUZZLE_KEYS = ['NONE', 'SUPP'];
  var MUZZLE_DEF = {
    NONE: { k: 'NONE', cost: 0,    kg: 0.0, ff: 1.00, taken: 1.00, bossCh: 0,      pen: 0 },
    SUPP: { k: 'SUPP', cost: 2100, kg: 0.5, ff: 0.78, taken: 0.92, bossCh: -0.012, pen: -2 }
  };
  var RELOAD_T = 1.8, MAG_BASE = 30, MAG_DRUM = 45, MAG_SIZE = MAG_BASE, HP_BONUS = 1.30;
  var DRUM_COST = 2800, DRUM_KG = 0.6;
  /* 9th pass — DRUM MAG reloads slower than the 30-round base magazine */
  var DRUM_RELOAD_T = 2.2, DRUM_SPARE_RELOAD_T = 1.1;
  var CRAFT_RECIPES = [
    { k: 'HP',   kind: 'ammo',   grade: 'HP',  n: 30, parts: 4,  name: 'R HP' },
    { k: 'BP',   kind: 'ammo',   grade: 'BP',  n: 30, parts: 8,  name: 'R BP' },
    { k: 'AP',   kind: 'ammo',   grade: 'AP',  n: 30, parts: 14, name: 'R AP' },
    { k: 'TQ',   kind: 'med',    med: 'TQ',    n: 1,  parts: 5,  name: 'R TQ' },
    { k: 'SURG', kind: 'med',    med: 'SURG',  n: 1,  parts: 18, name: 'R SURG' },
    { k: 'SUPP', kind: 'muzzle', muzzle: 'SUPP', n: 1, parts: 22, name: 'R SUPP' },
    { k: 'DRUM', kind: 'drum',   n: 1, parts: 18, name: 'R DRUM' },
    { k: 'INC',  kind: 'ammo',   grade: 'INC', n: 30, parts: 10, name: 'R INC' },
    { k: 'STIM', kind: 'med',    med: 'STIM',  n: 1,  parts: 7,  name: 'R STIM' },
    { k: 'PKIT', kind: 'med',    med: 'PKIT',  n: 1,  parts: 12, name: 'R PKIT' }   /* 15th pass — PKIT field plate repair kit */
  ];

  /* 6th pass — insurance recovery · duo kit · fire mode · spare magazine */
  var INS_CHANCE = 0.70, INS_MIN_T = 25, INS_MAX_T = 45, INS_CAP = 8, INS_PAYOUT = 0.70, INS_PARTS = 8, INS_KEEP_MS = 60000;
  var FIRE_KEYS = ['AUTO', 'SINGLE'];
  var FIRE_PEN = 3, FIRE_TAKEN = 0.92, FIRE_RATE = 0.90;
  var SPARE_COST = 650, SPARE_MAX = 3, SPARE_RELOAD_T = 0.8;
  var DUO_SUPP_JAM = 0.06;

  /* 7th pass — insurance tiers · aim streak · duo fire mode · boss armour class */
  var INS_TIER_KEYS = ['STD', 'PREM'];
  var INS_TIERS = {
    STD:  { k: 'STD',  chance: 0.70, minT: 25, maxT: 45, payout: 0.70, parts: 8,  fee: 0 },
    PREM: { k: 'PREM', chance: 0.92, minT: 12, maxT: 20, payout: 0.85, parts: 12, fee: 600 }
  };
  var INS_HIST_CAP = 8;
  var AIM_MAX = 4, AIM_PEN = 2, AIM_TAKEN = 0.02;
  var BOSS_CL = { 4: 18, 5: 30 }, BOSS_ARM_MUL = { PEN: 1.0, PART: 0.85, BLUNT: 0.72 }, BOSS_ARM_BONUS = 1.5, BOSS_BONUS_MUL = 1.08;

  /* 8th pass — SALVAGE parts refunds (always below purchase price / craft cost) · insurance history filter keys */
  var SALVAGE_PARTS = {
    weapon: { SMG: 6, DMR: 12, SHOTGUN: 9 },
    muzzle: { SUPP: 8 },
    optics: { NVG: 7, THERMAL: 16 },
    rig: { LIGHT: 6, HEAVY: 12 },
    drum: 7,
    carrier: { 4: 8, 5: 15, 6: 24 },
    helmet: { 2: 4, 3: 8, 4: 14 }
  };
  var HF_KEYS = ['ALL', 'STD', 'PREM'];

  /* 3rd pass — DEAD DROP timed contracts + WEEKLY OP */
  var WEEK_TARGET = { boss: 3, bleed: 2, epic: 1 };
  var WEEK_REWARD = { funds: 40000, cr: 90, xp: 300 };
  var DD_ALPHA_TIME = 180, DD_BRAVO_TIME = 150;

  var MED_KEYS = ['TQ', 'PAIN', 'SURG', 'STIM', 'PKIT'];   /* 15th pass — PKIT field plate repair kit */
  var MED_COST = { TQ: 400, PAIN: 550, SURG: 2600, STIM: 900, PKIT: 1200 };
  var MED_MAX = 9;
  var PAIN_T = 45, TQ_T = 15, SURG_HP = 55;
  /* 11th pass — STIM combat stimulant: 25s · firefight speed ×1.18 · move/exfil ×1.12 · damage taken ×1.08 */
  var STIM_T = 25, STIM_RATE = 1.18, STIM_MOVE = 1.12, STIM_TAKEN = 1.08;
  var STIM_MARKET_SALE = 0.85, STIM_MARKET_SURGE = 1.15;

  /* 10th pass — INC burn DoT (3 deterministic ticks, 1.0s apart) · DUO STRIKE INC burn · BLACK MARKET daily ticker */
  var BURN_TICKS = 3, BURN_IV = 1.0, BURN_WEAR = 1.5, BURN_DMG = 12, BURN_DMG_T = 5, BURN_BOSS_K = 1.5, BURN_EVT = 0.35;
  var DUO_BURN_DPS = 0.05, DUO_BURN_ARM = 0.06;
  var MARKET_ITEMS = [
    { k: 'HP', kind: 'ammo' }, { k: 'INC', kind: 'ammo' }, { k: 'BP', kind: 'ammo' }, { k: 'AP', kind: 'ammo' },
    { k: 'TQ', kind: 'med' }, { k: 'PAIN', kind: 'med' }, { k: 'SURG', kind: 'med' }
  ];
  var MARKET_SALE = 0.80, MARKET_SURGE = 1.15;

  var BOX_GRADES = ['COMMON', 'RARE', 'EPIC'];

  /* DUO STRIKE — 2-operative night boss raid */
  var DUO_ZONES = [
    { k: 'bsn', name: 'BLACK SITE NIGHT', threat: 5, risk: 'SEVERE', dur: 46, boss: 'WARDEN', arm: 4, bossHp: 420, dmg: 18, atk: 1.6, credits: 5200, xp: 70, parts: 14, epic: 0.22, plate: 120, brkParts: 4, regenPct: 0.03 },   /* 17th pass — per-zone REGEN: WARDEN 3% */
    { k: 'rbn', name: 'RED BASIN NIGHT', threat: 5, risk: 'EXTREME', dur: 58, boss: 'COLOSSUS', arm: 5, bossHp: 470, dmg: 20, atk: 1.7, credits: 8800, xp: 110, parts: 22, epic: 0.38, plate: 180, brkParts: 6, regenPct: 0.035 }   /* 17th pass — per-zone REGEN: COLOSSUS 3.5% (+16 · half +8) */
  ];
  function duoZone(k) { for (var i = 0; i < DUO_ZONES.length; i++) if (DUO_ZONES[i].k === k) return DUO_ZONES[i]; return DUO_ZONES[0]; }
  function duoRegenPct(zone) { return (zone && typeof zone.regenPct === 'number') ? zone.regenPct : BOSS_REGEN_PCT; }   /* 17th pass — per-zone PHASE 2 REGEN ratio */
  /* 11th pass — DUO STRIKE boss plate break gauge: 0 → BROKEN · boss dmg ×1.18 · clear bonus parts */
  var PLATE_BREAK_MUL = 1.18, PLATE_WEAR_K = 1.0;
  /* 12th pass — DUO STRIKE boss PHASE 2 (broken plate: attack cadence ×1.12) · DUO STIM tactical dose (12s · party dmg ×1.18 · taken ×1.08) */
  var BOSS_P2_ATK = 1.12;
  var DUO_STIM_T = 12, DUO_STIM_DMG = 1.18, DUO_STIM_TAKEN = 1.08;
  /* 13th pass — DUO STRIKE PHASE 2 boss SURGE PULSE (every 3rd attack ×1.35) · RECRUIT CMD LV hire discount (LV 1 0% · −2%/LV · cap −20%) */
  var BOSS_SURGE_EVERY = 3, BOSS_SURGE_MUL = 1.35;
  var CMD_HIRE_STEP = 2, CMD_HIRE_MAX = 20;
  /* 14th pass — DUO PHASE 2 boss REGEN (6s · 3% max HP since 16th pass · INC anti-regen) · KIT SET BONUS (RECON / JUGG / GHOST) */
  var BOSS_REGEN_IV = 6.0, BOSS_REGEN_PCT = 0.03;
  var SET_RECON_MOVE = 1.06, SET_RECON_BOSS = 0.02;
  var SET_JUGG_TAKEN = 0.94, SET_JUGG_OW = 0.75;
  var SET_GHOST_CONTACT = 0.90, SET_GHOST_BOSS_TAKEN = 0.95;
  /* 15th pass — PKIT field plate repair kit (+35 armor · $1,200 · BENCH 12P) · BREACHER set (SHOTGUN + CL.4+) · DUO set bonus wiring */
  var PKIT_REPAIR = 35;
  var SET_BREACHER_WEAR = 1.15, SET_BREACHER_NEAR = 0.92;
  var DUO_SET_RECON_DMG = 0.04, DUO_SET_JUGG_TAKEN = 0.04, DUO_SET_GHOST_ATK = 0.04, DUO_SET_BREACHER_PLATE = 0.08;
  /* 16th pass — 5th set DEADEYE (DMR + NVG/THERMAL · PEN +2 · boss dmg ×1.08 · SINGLE aim +1 PEN/stack) · DUO DEADEYE boss dmg +5%/member */
  var SET_DEADEYE_PEN = 2, SET_DEADEYE_BOSS = 1.08, SET_DEADEYE_AIM = 1;
  var DUO_SET_DEADEYE_DMG = 0.05;
  /* 17th pass — 6th set SKIRMISHER (SMG + LIGHT rig · move ×1.05 · combat cadence ×1.06) · DUO SKIRMISHER boss dmg +3%/member · DUO INC ×2 burn synergy +0.13 */
  var SET_SKIRMISHER_MOVE = 1.05, SET_SKIRMISHER_RATE = 1.06;
  var DUO_SET_SKIRMISHER_DMG = 0.03;
  var DUO_INC2_BURN = 0.13;
  /* role-pair combo bonus: dmg (boss damage), def (damage taken), rew (reward) */
  var DUO_COMBOS = {
    'assault+recon': { k: 'OVERWATCH', dmg: 1.25, def: 1.00, rew: 1.10 },
    'medic+recon': { k: 'LONGSIGHT', dmg: 1.20, def: 0.88, rew: 1.10 },
    'assault+medic': { k: 'SUSTAIN', dmg: 1.05, def: 0.72, rew: 1.15 },
    'assault+heavy': { k: 'BREACH', dmg: 1.15, def: 0.95, rew: 1.15 },
    'heavy+medic': { k: 'BULWARK', dmg: 1.00, def: 0.68, rew: 1.15 },
    'heavy+recon': { k: 'SIEGE', dmg: 1.20, def: 1.00, rew: 1.05 },
    'assault+tech': { k: 'EW SUITE', dmg: 1.10, def: 0.90, rew: 1.10 },
    'recon+tech': { k: 'EW SUITE', dmg: 1.15, def: 0.90, rew: 1.10 },
    'heavy+tech': { k: 'EW SUITE', dmg: 1.10, def: 0.90, rew: 1.10 },
    'medic+tech': { k: 'EW SUITE', dmg: 1.05, def: 0.78, rew: 1.10 }
  };
  var DUO_SYNC = { k: 'SYNC', dmg: 1.10, def: 0.95, rew: 1.10 };
  var ROLE_DPS = { assault: 1.15, recon: 1.22, heavy: 1.10, medic: 1.0, tech: 1.0 };
  var DUO_DPS = 9;
  var ROLE_KEY = { assault: 'ASSAULT', recon: 'RECON', heavy: 'HEAVY', medic: 'MEDIC', tech: 'TECH' };

  /* ── localization (EN / KO / JA) ─────────────────────────── */
  var TXT = {
    '4-VIEW COMMAND': ['4-VIEW COMMAND', '4분할 관제', '4分割コマンド'],
    'SINGLE OP MONITOR': ['SINGLE OP MONITOR', '단일 작전 모니터', '単一作戦モニター'],
    'KARSK CORRIDOR // 4 SLOTS': ['KARSK CORRIDOR // 4 SLOTS', '카르스크 회랑 // 4슬롯', 'カルスク回廊 // 4スロット'],
    'COMMAND': ['COMMAND', '지휘', '指揮'],
    'CR': ['CR', 'CR', 'CR'],
    'CR RESERVE': ['CR RESERVE', '지휘 예비력', '指揮予備力'],
    'ORDERS': ['ORDERS', '지휘 오더', '指揮オーダー'],
    'SUPPLY': ['SUPPLY', '보급', '補給'],
    'PLUNDER': ['PLUNDER', '약탈', '略奪'],
    'SEARCH': ['SEARCH', '수색', '捜索'],
    'DRILL': ['DRILL', '훈련', '訓練'],
    'ADJT CMD': ['ADJT CMD', '부관 즉결', '副官即決'],
    'CLAIM ALL': ['CLAIM ALL', '일괄 수령', '一括受取'],
    'BOXES': ['BOXES', '상자', '箱'],
    'CMD LV': ['CMD LV', '지휘관 Lv', '指揮官Lv'],
    'DISPATCH': ['DISPATCH', '파견', '派遣'],
    'RECALL': ['RECALL', '복귀', '帰還'],
    'MEDKIT': ['MEDKIT', '구급', '救急'],
    'EXFIL': ['EXFIL', '철수', '脱出'],
    'BOOST': ['BOOST', '가속', 'ブースト'],
    'ROUTE': ['ROUTE', '경로', '経路'],
    'ENGAGE': ['ENGAGE', '교전', '交戦'],
    'TARGET': ['TARGET', '타깃', '標的'],
    'RETREAT': ['RETREAT', '자동 철수', '自動撤退'],
    'REPEAT': ['REPEAT', '반복 파견', '反復派遣'],
    'STANDBY': ['STANDBY', '대기', '待機'],
    'RAID': ['RAID', '레이드', 'レイド'],
    'INFIL': ['INFIL', '침투', '潜入'],
    'LOOT': ['LOOT', '약탈', '略奪'],
    'DOWN': ['DOWN', '다운', 'ダウン'],
    'ZONE': ['ZONE', '구역', '区域'],
    'OPERATIVE': ['OPERATIVE', '요원', '隊員'],
    'ON': ['ON', 'ON', 'ON'],
    'OFF': ['OFF', 'OFF', 'OFF'],
    'DAILY BOUNTY': ['DAILY BOUNTY', '일일 현상금', 'デイリー懸賞'],
    'REROLL': ['REROLL', '새로고침', '再抽選'],
    'ACCEPT': ['ACCEPT', '수락', '受注'],
    'CLAIM': ['CLAIM', '수령', '受取'],
    'CLAIMED': ['CLAIMED', '수령 완료', '受取済'],
    'IN PROGRESS': ['IN PROGRESS', '진행 중', '進行中'],
    'RAIDS': ['RAIDS', '레이드', 'レイド'],
    'OPEN BOXES': ['BOXES', '상자', '箱'],
    'DOWNS': ['DOWNS', '다운', 'ダウン'],
    'PORT KARSK': ['PORT KARSK', '포트 카르스크', 'ポート・カルスク'],
    'IRON MILE': ['IRON MILE', '아이언 마일', 'アイアンマイル'],
    'LOW DISTRICT': ['LOW DISTRICT', '로우 디스트릭트', 'ロウ・ディストリクト'],
    'NORTH RELAY': ['NORTH RELAY', '노스 릴레이', 'ノース・リレー'],
    'RED BASIN': ['RED BASIN', '레드 베이신', 'レッド・ベイスン'],
    /* toasts */
    'NO BOXES': ['NO BOXES', '상자 없음', '箱なし'],
    'CLAIMED!': ['CLAIMED ×{0} · +${1} · +{2}XP · +{3}P', '수령 ×{0} · +${1} · +{2}XP · +{3}P', '受取 ×{0} · +${1} · +{2}XP · +{3}P'],
    'ADJT DONE': ['ADJT · {0} RAIDS · +{1} BOXES · +{2} XP', '부관 · 레이드 {0}회 · 상자 +{1} · +{2} XP', '副官 · レイド{0}回 · 箱+{1} · +{2} XP'],
    'NOT ENOUGH CR': ['NO CR', 'CR 부족', 'CR不足'],
    'NO ACTIVE RAID': ['NO ACTIVE RAID', '활성 레이드 없음', '稼働中レイドなし'],
    'ORDER ON': ['{0} ON · −{1} CR', '{0} ON · −{1} CR', '{0} ON · −{1} CR'],
    'ORDER OFF': ['{0} ORDER OFF', '{0} 오더 OFF', '{0}オーダー OFF'],
    'MEDKIT USED': ['MEDKIT · HP +{0} · BLEED STOP', '구급 · HP +{0} · 출혈 정지', '救急 · HP +{0} · 出血停止'],
    'MEDKIT CD': ['MEDKIT CD', '구급 대기', '救急待機'],
    'MEDKIT NA': ['NO WOUND', '부상 없음', '負傷なし'],
    'EXFIL ORDERED': ['EXFIL ORDERED', '즉시 철수', '即時脱出'],
    'BOOST USED': ['BOOST ×1.5 · −{0} CR', '가속 ×1.5 · −{0} CR', 'ブースト ×1.5 · −{0} CR'],
    'DISPATCHED': ['{0} DISPATCHED → {1}', '{0} 파견 → {1}', '{0} 派遣 → {1}'],
    'RECALLED': ['{0} RECALLED', '{0} 복귀', '{0} 帰還'],
    'NEED OPERATIVE': ['NO OPERATIVE', '요원 없음', '隊員なし'],
    'BOUNTY ACCEPTED': ['BOUNTY · ACCEPT', '현상금 수락', '懸賞受注'],
    'BOUNTY CLAIMED': ['BOUNTY +{0} CR · +${1} · +{2}XP', '현상금 +{0} CR · +${1} · +{2}XP', '懸賞 +{0} CR · +${1} · +{2}XP'],
    'BOUNTY REROLLED': ['BOUNTY REROLLED', '현상금 새로고침', '懸賞再抽選'],
    'LV UP': ['CMD LV {0}', '지휘관 Lv {0}', '指揮官Lv {0}'],
    /* bounty names */
    'BN RAIDS': ['AUTONOMOUS RAIDS ×{0}', '자율 레이드 ×{0}', '自律レイド ×{0}'],
    'BN BOSS': ['BOSS ×{0}', '보스 ×{0}', 'ボス ×{0}'],
    'BN BOXES': ['BOXES ×{0}', '상자 ×{0}', '箱 ×{0}'],
    'BN EXFIL': ['EXTRACTIONS ×{0}', '철수 ×{0}', '脱出 ×{0}'],
    'BN LOOT': ['LOOT ${0}', '전리품 ${0}', '戦利品 ${0}'],
    /* slot logs */
    'L DEPLOY': ['DEPLOY → {0}', '파견 → {0}', '派遣 → {0}'],
    'L CONTACT': ['CONTACT', '교전', '交戦'],
    'L CACHE': ['CACHE +{0}kg', '은닉품 +{0}kg', '隠匿物 +{0}kg'],
    'L CLEAR': ['CLEAR · NO CONTACT', '확보 · 접촉 없음', '確保 · 接触なし'],
    'L BOSSK': ['BOSS +${0}', '보스 +${0}', 'ボス +${0}'],
    'L BOSSA': ['BOSS AVOID', '보스 회피', 'ボス回避'],
    'L HIT': ['HP {0} · ARMR {1}', 'HP {0} · 방어 {1}', 'HP {0} · 装甲 {1}'],
    'L ARMORBRK': ['CARRIER BRK', '방탄복 파손', 'プレート破損'],
    'L RETREAT': ['RETREAT · EXFIL', '철수 · EXFIL', '撤退 · EXFIL'],
    'L DOWN': ['DOWN · EVAC', '다운 · 후송', 'ダウン · 搬送'],
    'L BOX': ['BOX +1', '상자 +1', '箱 +1'],
    'L FULL': ['BOX CAP', '상자 한도', '箱上限'],
    'L MEDKIT': ['MEDKIT +{0} HP', '구급 +{0} HP', '救急 +{0} HP'],
    'L BOOST': ['BOOST ×1.5', '가속 ×1.5', 'ブースト ×1.5'],
    'L IDLE': ['IDLE · REPEAT OFF', '대기 · 반복 OFF', '待機 · 反復 OFF'],
    'L RECOVER': ['RECOVERED', '복귀', '復帰'],
    /* ── 2nd pass: ammo · field medicine · box grades · DUO STRIKE ── */
    'AMMO': ['AMMO', '탄약', '弾薬'],
    'PEN': ['PEN', '관통', '貫通'],
    'ARMR': ['ARMR', '방어', '装甲'],
    'INS': ['INS', '보험', '保険'],
    'CRIT': ['CRIT', '중상', '重症'],
    'C OK': ['OK', '정상', '正常'],
    'C BLEED': ['BLEED', '출혈', '出血'],
    'C CRIT': ['CRIT', '중상', '重症'],
    'ASSAULT': ['ASSAULT', '돌격', '突撃'],
    'RECON': ['RECON', '정찰', '偵察'],
    'HEAVY': ['HEAVY', '중화기', '重装'],
    'MEDIC': ['MEDIC', '의무', '衛生'],
    'TECH': ['TECH', '기술', '技術'],
    'O_SHORT': ['SHORT', '단거리', '短距離'],
    'O_SWEEP': ['SWEEP', '수색', '捜索'],
    'O_BOSS': ['BOSS', '보스', 'ボス'],
    'O_CLEAR': ['CLEAR', '정리', '掃討'],
    'O_RANK': ['RANK', '순위', '順位'],
    'O_NEAR': ['NEAR', '근접', '近接'],
    'O_30': ['<30%', '<30%', '<30%'],
    'O_50': ['<50%', '<50%', '<50%'],
    'O_0': ['OFF', 'OFF', 'OFF'],
    'O_ON': ['ON', 'ON', 'ON'],
    'O_OFF': ['OFF', 'OFF', 'OFF'],
    'BOSS': ['BOSS', '보스', 'ボス'],
    'EVAC': ['EVAC', '후송', '搬送'],
    'AMMO LOADED': ['{0} ×{2} · PEN ×{1} · −${3}', '{0} ×{2} · 관통 ×{1} · −${3}', '{0} ×{2} · 貫通 ×{1} · −${3}'],
    'AMMO SWITCHED': ['{0} · {1} RDS', '{0} · {1}발', '{0} · {1}発'],
    'AMMO RESUPPLY': ['{0} +{1} · −${2}', '{0} +{1} · −${2}', '{0} +{1} · −${2}'],
    'AMMO FULL': ['{0} · MAX {1}', '{0} · 최대 {1}', '{0} · 上限 {1}'],
    'LOW FUNDS': ['NO CREDITS', '크레딧 부족', 'クレジット不足'],
    'L DRY': ['{0} DRY — FMJ', '{0} 소진 — FMJ', '{0} 切れ — FMJ'],
    'MED TQ': ['TQ', '지혈', '止血'],
    'MED PAIN': ['PAIN', '진통', '鎮痛'],
    'MED SURG': ['SURG', '수술', '手術'],
    'L TQ': ['TQ · BLEED STOP', 'TQ · 출혈 정지', 'TQ · 出血停止'],
    'L PAIN': ['PAIN · 45s', 'PAIN · 45초', 'PAIN · 45秒'],
    'L SURG': ['SURG · CRIT OK', 'SURG · 중상 복구', 'SURG · 重症回復'],
    'TQ USED': ['TQ · BLEED STOP', '지혈대 · 출혈 정지', '止血帯 · 出血停止'],
    'PAIN USED': ['PAIN · 45s', '진통제 · 45초', '鎮痛剤 · 45秒'],
    'SURG USED': ['SURG · CRIT OK', '수술 · 중상 복구', '手術 · 重症回復'],
    'NO BLEED': ['NO BLEED', '출혈 없음', '出血なし'],
    'NO CRIT': ['NO CRIT', '중상 없음', '重症なし'],
    'NO STOCK': ['OUT OF STOCK', '재고 없음', '在庫なし'],
    'MED BOUGHT': ['{0} +1 · −${1}', '{0} +1 · −${1}', '{0} +1 · −${1}'],
    'FIELD SUPPLY': ['FIELD SUPPLY', '야전 보급', '野戦補給'],
    'SUPPLY BTN': ['SUPPLY', '야전 보급', '野戦補給'],
    'FIELD MED': ['FIELD MED', '야전 의료', '野戦医療'],
    'AMMO PACKS': ['AMMO · 30 RDS', '탄약 · 30발', '弾薬 · 30発'],
    'BUY': ['BUY', '구매', '購入'],
    'STOCK': ['STOCK', '재고', '在庫'],
    'TQ DESC': ['BLEED STOP', '출혈 정지', '出血停止'],
    'PAIN DESC': ['LOW HP · 45s', '저체력 · 45초', '低HP · 45秒'],
    'SURG DESC': ['CRIT · DOWN', '중상·다운', '重症・ダウン'],
    'AMMO HINT': ['AMMO BADGE +30', '탄약 배지 +30', '弾薬バッジ +30'],
    'COMMON': ['COMMON', 'COMMON', 'COMMON'],
    'RARE': ['RARE', 'RARE', 'RARE'],
    'EPIC': ['EPIC', 'EPIC', 'EPIC'],
    'CLAIMED!': ['{0} BOXES · C{1} R{2} E{3} · +${4} · +{5} XP · +{6}P', '상자 {0} · C{1} R{2} E{3} · +${4} · +{5} XP · +{6}P', '箱{0} · C{1} R{2} E{3} · +${4} · +{5} XP · +{6}P'],
    'DUO STRIKE': ['DUO STRIKE', '듀오 스트라이크', 'デュオストライク'],
    'NIGHT BOSS RAID': ['NIGHT RAID · 2 OPS', '야간 레이드 · 2인', '夜間レイド・2人'],
    'BLACK SITE NIGHT': ['BLACK SITE NIGHT', '블랙 사이트 야간', 'ブラックサイト夜間'],
    'RED BASIN NIGHT': ['RED BASIN NIGHT', '레드 베이신 야간', 'レッドベイスン夜間'],
    'SEVERE': ['SEVERE', '심각', '深刻'],
    'EXTREME': ['EXTREME', '극한', '極限'],
    'PARTY': ['PARTY', '편성', '編成'],
    'COMBO': ['COMBO', '조합', 'コンボ'],
    'RISK': ['RISK', '위험', 'リスク'],
    'REWARD': ['REWARD', '보상', '報酬'],
    'RECORD': ['RECORD', '전적', '戦績'],
    'DUO DEPLOY': ['DEPLOY DUO', '듀오 투입', 'デュオ投入'],
    'DUO ABORT': ['ABORT', '중단', '中止'],
    'DUO NO PAIR': ['PICK 2 OPERATIVES', '요원 2명 선택', '要員2名選択'],
    'DUO BUSY': ['DUO RUNNING', '듀오 진행 중', 'デュオ進行中'],
    'DUO WIN': ['DUO CLEAR · +${0} · +{1} XP · {2}', '듀오 성공 · +${0} · +{1} XP · {2}', 'デュオ成功 · +${0} · +{1} XP · {2}'],
    'DUO LOSS': ['DUO FAIL · +{0} XP', '듀오 실패 · +{0} XP', 'デュオ失敗 · +{0} XP'],
    'DUO ABORTED': ['DUO ABORTED', '듀오 중단', 'デュオ中止'],
    'D DEPLOY': ['DUO → {0}', '듀오 → {0}', 'デュオ → {0}'],
    'D HIT': ['{0} HIT · HP {1}', '{0} 피격 · HP {1}', '{0} 被弾 · HP {1}'],
    'D DOWN': ['{0} DOWN', '{0} 다운', '{0} ダウン'],
    'D BOSS': ['{0} · HP {1}%', '{0} · HP {1}%', '{0} · HP {1}%'],
    'D WIN': ['{0} DOWN · CLEAR', '{0} 격파 · 확보', '{0} 撃破 · 確保'],
    'D LOSS': ['DUO WIPED', '듀오 전멸', 'デュオ全滅'],
    'OVERWATCH': ['OVERWATCH', '오버워치', 'オーバーウォッチ'],
    'SUSTAIN': ['SUSTAIN', '서스테인', 'サステイン'],
    'BREACH': ['BREACH', '브리치', 'ブリーチ'],
    'BULWARK': ['BULWARK', '불워크', 'バルワーク'],
    'LONGSIGHT': ['LONGSIGHT', '롱사이트', 'ロングサイト'],
    'SIEGE': ['SIEGE', '시즈', 'シージ'],
    'EW SUITE': ['EW SUITE', '전자전', '電子戦'],
    'SYNC': ['SYNC', '싱크', 'シンク'],
    'COMBO LINE': ['{0} · DMG ×{1} · TKN ×{2} · REW ×{3}', '{0} · 피해 ×{1} · 피격 ×{2} · 보상 ×{3}', '{0} · 与ダメ ×{1} · 被弾 ×{2} · 報酬 ×{3}'],
    'MOD REWARD': ['${0} · {1} XP · {2}P · RARE · EPIC {3}%', '${0} · {1} XP · {2}P · RARE · EPIC {3}%', '${0} · {1} XP · {2}P · RARE · EPIC {3}%'],
    'BOSS HP': ['BOSS HP', '보스 HP', 'ボスHP'],
    'TIMER': ['TIMER', '타이머', 'タイマー'],
    'WINS': ['W', '승', '勝'],
    'LOSSES': ['L', '패', '敗'],
    'RUNS': ['RUNS', '횟수', '回数'],
    'UNIT': ['UNIT', '요원', '隊員'],
    'DOWNED': ['DOWN', '다운', 'ダウン'],
    'ENGAGED': ['ENGAGED', '교전 중', '交戦中'],
    'L SUPPLY': ['SUPPLY', '보급', '補給'],
    /* ── 3rd pass: armor · penetration · DEAD DROP · WEEKLY OP · EPIC crate ── */
    'ARMOR': ['ARMOR', '방어구', '防具'],
    'ARMOR HINT': ['BODY · HEAD', '몸통 · 두부', '胴 · 頭'],
    'CARRIER': ['CARRIER', '방탄복', 'プレート'],
    'HELMET': ['HELMET', '헬멧', 'ヘルメット'],
    'LV': ['LV', 'Lv', 'Lv'],
    'REPAIR': ['REPAIR', '수리', '修理'],
    'CAR UP': ['CARRIER Lv{0} · −${1}', '방탄복 Lv{0} · −${1}', 'プレート Lv{0} · −${1}'],
    'HELM UP': ['HELMET Lv{0} · −${1}', '헬멧 Lv{0} · −${1}', 'ヘルメット Lv{0} · −${1}'],
    'ARM NO DMG': ['NO WEAR', '손상 없음', '損傷なし'],
    'ARM REPAIRED': ['{0} REPAIRED · −${1}', '{0} 수리 · −${1}', '{0} 修理 · −${1}'],
    'L HELMBRK': ['HELMET BRK', '헬멧 파손', 'ヘルメット破損'],
    'L PEN': ['PEN · HP {0} · ARMR {1}', '관통 · HP {0} · 방어 {1}', '貫通 · HP {0} · 装甲 {1}'],
    'L PART': ['PART · HP {0} · ARMR {1}', '부분 · HP {0} · 방어 {1}', '部分 · HP {0} · 装甲 {1}'],
    'L BLUNT': ['BLUNT · HP {0} · ARMR {1}', '둔기 · HP {0} · 방어 {1}', '鈍的 · HP {0} · 装甲 {1}'],
    'OPS': ['OPS', '작전', '作戦'],
    'OPERATIONS': ['OPERATIONS', '작전', '作戦'],
    'OPS SUB': ['DEAD DROP · WEEKLY OP', '기밀 회수 · 주간 작전', '機密回収 · 週間作戦'],
    'DEAD DROP': ['DEAD DROP', '기밀 회수', '機密回収'],
    'DD DAILY': ['TIMED · FAIL = NO BONUS', '제한 · 실패=보너스 소멸', '制限 · 失敗＝ボーナス消滅'],
    'DD ALPHA': ['DEAD DROP ALPHA', '기밀 회수 알파', '機密回収アルファ'],
    'DD BRAVO': ['DEAD DROP BRAVO', '기밀 회수 브라보', '機密回収ブラボー'],
    'DD RAIDS': ['RAIDS ×{0} · T{1}+', '레이드 ×{0} · T{1}+', 'レイド ×{0} · T{1}+'],
    'DD BOSS': ['BOSS KILLS ×{0}', '보스 격파 ×{0}', 'ボス撃破 ×{0}'],
    'START': ['START', '시작', '開始'],
    'RUNNING': ['RUNNING', '진행 중', '進行中'],
    'DD FAILED': ['FAILED', '실패', '失敗'],
    'DD STARTED': ['{0} · {1}s', '{0} · {1}초', '{0} · {1}秒'],
    'DD CLEAR': ['DEAD DROP · +${0} · +{1} CR · +{2} XP', '기밀 회수 · +${0} · +{1} CR · +{2} XP', '機密回収 · +${0} · +{1} CR · +{2} XP'],
    'DD FAIL T': ['DD FAIL · BONUS LOST', '기밀 실패 · 보너스 소멸', '機密失敗 · ボーナス消滅'],
    'WEEKLY OP': ['WEEKLY OP', '주간 작전', '週間作戦'],
    'WEEKLY': ['WEEK', '주간', '週間'],
    'WK BOSS': ['DUO CLEAR ×{0}', '듀오 클리어 ×{0}', 'デュオクリア ×{0}'],
    'WK BLEED': ['BLEED EXFIL ×{0}', '출혈 철수 ×{0}', '出血脱出 ×{0}'],
    'WK EPIC': ['EPIC CRATE ×{0}', 'EPIC 상자 ×{0}', 'EPIC箱 ×{0}'],
    'WK CLEAR': ['WEEKLY · +${0} · +{1} CR · +{2} XP', '주간 · +${0} · +{1} CR · +{2} XP', '週間 · +${0} · +{1} CR · +{2} XP'],
    'WK REWARD': ['+${0} · +{1} CR · +{2} XP', '+${0} · +{1} CR · +{2} XP', '+${0} · +{1} CR · +{2} XP'],
    'WK LOCKED': ['LOCKED', '미완료', '未達成'],
    'EPIC CRATE': ['EPIC CRATE', 'EPIC 상자', 'EPIC 箱'],
    'CRATE N': ['{0} EPIC CRATE', '{0}개 EPIC 상자', 'EPIC箱 {0}個'],
    'CRATE LOOT': ['+${0} · +{1} XP · +{2}P', '+${0} · +{1} XP · +{2}P', '+${0} · +{1} XP · +{2}P'],
    'CRATE GEAR': ['GEAR · {0}', '장비 · {0}', '装備 · {0}'],
    'CRATE HINT': ['CLICK TO CLOSE', '클릭하여 닫기', 'クリックで閉じる'],
    /* ── 4th pass: tactical traits · optics · rigs · weight · RECRUIT ── */
    'T MARKSMAN': ['MARKSMAN', '명사수', '狙撃手'],
    'T BREACH': ['BREACH', '돌파', '突破'],
    'T TRIAGE': ['TRIAGE', '구호', '救護'],
    'T JAMMER': ['JAMMER', '전파방해', '電波妨害'],
    'TK MARKSMAN': ['BOSS +4% · LOOT +15% · DUO +10%', '보스 +4% · 전리품 +15% · 듀오 +10%', 'ボス +4% · 戦利品 +15% · デュオ +10%'],
    'TK BREACH': ['TKN −10% · DUO −10%', '피격 −10% · 듀오 −10%', '被弾 −10% · デュオ −10%'],
    'TK TRIAGE': ['BLEED −50% · MED +10 · DUO REGEN', '출혈 −50% · 구급 +10 · 듀오 재생', '出血 −50% · 救急 +10 · デュオ再生'],
    'TK JAMMER': ['LOOT +8% · CONTACT −6% · DUO +10%', '전리품 +8% · 교전 −6% · 듀오 +10%', '戦利品 +8% · 交戦 −6% · デュオ +10%'],
    'RECRUIT': ['RECRUIT', '영입', '補充'],
    'CANDIDATES': ['CANDIDATES', '후보', '候補'],
    'ROSTER': ['ROSTER', '로스터', 'ロスター'],
    'HIRE': ['HIRE', '고용', '雇用'],
    'DISMISS': ['DISMISS', '해제', '契約解除'],
    'SLOT': ['SLOT', '슬롯', 'スロット'],
    'NO CANDIDATES': ['NO CANDIDATES', '후보 없음', '候補なし'],
    'HIRED': ['{0} HIRED · −${1}', '{0} 영입 · −${1}', '{0} 雇用 · −${1}'],
    'DISMISSED': ['{0} RELEASED', '{0} 해제', '{0} 解除'],
    'ASSIGNED': ['{0} → SLOT {1}', '{0} → 슬롯 {1}', '{0} → スロット{1}'],
    'UNASSIGNED': ['{0} · FREE', '{0} · 배치 해제', '{0} · 配置解除'],
    'OPTICS': ['OPTICS', '광학', '光学'],
    'RIG': ['RIG', '리그', 'リグ'],
    'OPT NONE': ['NONE', '없음', 'なし'],
    'OPT NVG': ['NVG', 'NVG', 'NVG'],
    'OPT THERMAL': ['THERMAL', '열상', 'サーマル'],
    'RIG STANDARD': ['STANDARD', '기본', '標準'],
    'RIG LIGHT': ['LIGHT RIG', '경량 리그', '軽量リグ'],
    'RIG HEAVY': ['HEAVY RIG', '중량 리그', '重量リグ'],
    'GS STANDARD': ['RIG STD', '기본 리그', '標準リグ'],
    'GS LIGHT': ['RIG LIGHT', '경량 리그', '軽量リグ'],
    'GS HEAVY': ['RIG HEAVY', '중량 리그', '重量リグ'],
    'ODESC NONE': ['—', '—', '—'],
    'ODESC NVG': ['NIGHT +8% · +0.6 KG', '야간 +8% · +0.6 KG', '夜間 +8% · +0.6 KG'],
    'ODESC THERMAL': ['NIGHT +16% · TKN −10% · +1.2 KG', '야간 +16% · 피격 −10% · +1.2 KG', '夜間 +16% · 被弾 −10% · +1.2 KG'],
    'RDESC STANDARD': ['—', '—', '—'],
    'RDESC LIGHT': ['−1.5 KG · EXFIL +15%', '−1.5 KG · 철수 +15%', '−1.5 KG · 脱出 +15%'],
    'RDESC HEAVY': ['+2.8 KG · AMMO +30 · MED +1 · EXFIL −10%', '+2.8 KG · 탄약 +30 · 의료 +1 · 철수 −10%', '+2.8 KG · 弾薬 +30 · 医療 +1 · 脱出 −10%'],
    'GEAR EQUIPPED': ['{0} EQUIPPED · −${1}', '{0} 장착 · −${1}', '{0} 装着 · −${1}'],
    'GEAR SET': ['{0} EQUIPPED', '{0} 장착', '{0} 装着'],
    'KG OVER': ['OVERWEIGHT', '과중량', '過積載'],
    'KG READY': ['OK', '정상', '正常'],
    'D OPT': ['{0} · {1} ×{2}', '{0} · {1} ×{2}', '{0} · {1} ×{2}'],
    'DUO MODS': ['NIGHT ×{0} · WPN ×{1} · MZ ×{2} · DMG ×{3} · TKN ×{4} · REW ×{5} · FIRE ×{6}', '야간 ×{0} · 무기 ×{1} · 소음기 ×{2} · 피해 ×{3} · 피격 ×{4} · 보상 ×{5} · 사격 ×{6}', '夜間 ×{0} · 武器 ×{1} · 消音器 ×{2} · 与ダメ ×{3} · 被弾 ×{4} · 報酬 ×{5} · 射撃 ×{6}'],
    /* ── 5th pass: weapons · muzzle · HP · reload · BENCH ── */
    'WEAPON': ['WEAPON', '무기', '武器'],
    'WPN': ['WPN', '무기', '武器'],
    'W CARBINE': ['CARBINE', '카빈', 'カービン'],
    'W SMG': ['SMG', 'SMG', 'SMG'],
    'W DMR': ['DMR', 'DMR', 'DMR'],
    'W SHOTGUN': ['SHOTGUN', '샷건', 'ショットガン'],
    'WDESC CARBINE': ['BALANCED', '균형', 'バランス'],
    'WDESC SMG': ['RATE +30% · CQC ×0.90 · −0.9 KG · PEN −4', '연사 +30% · 근접 ×0.90 · −0.9 KG · 관통 −4', '連射 +30% · 近接 ×0.90 · −0.9 KG · 貫通 −4'],
    'WDESC DMR': ['PEN +8 · BOSS ×0.86 · +1.8 KG · RATE −8%', '관통 +8 · 보스 ×0.86 · +1.8 KG · 연사 −8%', '貫通 +8 · ボス ×0.86 · +1.8 KG · 連射 −8%'],
    'WDESC SHOTGUN': ['CQC ×0.82 · PLT ×1.35 · PEN −6 · +0.4 KG', '근접 ×0.82 · 방판 ×1.35 · 관통 −6 · +0.4 KG', '近接 ×0.82 · プレート ×1.35 · 貫通 −6 · +0.4 KG'],
    'MUZZLE': ['MUZZLE', '소음기', 'サプレッサー'],
    'MZ NONE': ['NONE', '없음', 'なし'],
    'MZ SUPP': ['SUPP', '소음기', 'サプレッサー'],
    'MDESC NONE': ['—', '—', '—'],
    'MDESC SUPP': ['CONTACT −22% · TKN ×0.92 · PEN −2 · +0.5 KG', '교전 −22% · 피격 −8% · 관통 −2 · +0.5 KG', '交戦 −22% · 被弾 −8% · 貫通 −2 · +0.5 KG'],
    'RELOAD': ['RELOAD', '재장전', '装填'],
    'L RELOAD': ['RELOAD {0}s', '재장전 {0}초', '装填 {0}秒'],
    'L RLDOK': ['RLD OK', '재장전', '装填'],
    'MAG': ['MAG', '탄창', 'マガジン'],
    'HPB': ['LOW PLATE ×1.30', '방판 약화 ×1.30', 'プレート低下 ×1.30'],
    'BENCH': ['BENCH', '작업대', '作業台'],
    'WORKBENCH': ['WORKBENCH', '간이 작업대', '簡易作業台'],
    'PARTS': ['PARTS', '부품', '部品'],
    'PARTS N': ['{0} PARTS', '부품 {0}', '部品 {0}'],
    'CRAFT': ['CRAFT', '제작', '製作'],
    'CRAFTED': ['{0} · −{1}P', '{0} · −{1} 부품', '{0} · −{1} 部品'],
    'NO PARTS': ['NO PARTS', '부품 부족', '部品不足'],
    'CRAFT CAP': ['AMMO MAX', '탄약 최대', '弾薬上限'],
    'CRAFT OWNED': ['OWNED', '보유 중', '装備済み'],
    'CRAFT STOCK': ['STOCK MAX', '재고 최대', '在庫上限'],
    'BENCH HINT': ['PARTS ← RAIDS', '부품 ← 레이드', '部品 ← レイド'],
    'R HP': ['HP ×30', 'HP ×30', 'HP ×30'],
    'R BP': ['BP ×30', 'BP ×30', 'BP ×30'],
    'R AP': ['AP ×30', 'AP ×30', 'AP ×30'],
    'R TQ': ['TQ ×1', '지혈 ×1', '止血 ×1'],
    'R SURG': ['SURG ×1', '수술 ×1', '手術 ×1'],
    'R SUPP': ['SUPP ×1', '소음기 ×1', 'サプレッサー ×1'],
    'BDESC HP': ['LOW PLATE ×1.30 · 30 RDS', '방판 약화 ×1.30 · 30발', 'プレート低下 ×1.30 · 30発'],
    'BDESC BP': ['PEN ×1.11 · 30 RDS', '관통 ×1.11 · 30발', '貫通 ×1.11 · 30発'],
    'BDESC AP': ['PEN ×1.25 · 30 RDS', '관통 ×1.25 · 30발', '貫通 ×1.25 · 30発'],
    'BDESC TQ': ['BLEED STOP', '출혈 정지', '出血停止'],
    'BDESC SURG': ['CRIT · DOWN', '중상·다운', '重症・ダウン'],
    'BDESC SUPP': ['CONTACT −22% · TKN ×0.92 · PEN −2', '교전 −22% · 피격 −8% · 관통 −2', '交戦 −22% · 被弾 −8% · 貫通 −2'],
    /* ── 6th pass: insurance recovery · duo kit · fire mode · spare mag ── */
    'INSURANCE': ['INSURANCE', '보험', '保険'],
    'INS COUNT': ['{0} PENDING · {1} READY', '대기 {0} · 회수 가능 {1}', '待機 {0} · 回収可能 {1}'],
    'INS NONE': ['NO CLAIMS', '접수 없음', '申請なし'],
    'INS PENDING': ['PENDING', '대기', '待機'],
    'INS REC': ['RECOVERED', '회수 완료', '回収完了'],
    'INS LOST': ['LOST', '유실', '喪失'],
    'INS NOT READY': ['NOT READY', '회수 전', '回収前'],
    'INS CLAIM OK': ['KIT RESTORED · {0}', '장비 복구 · {0}', '装備復旧 · {0}'],
    'INS PAY': ['INS PAY · {0} · +${1} · +{2}P', '보험 정산 · {0} · +${1} · +{2}P', '保険精算 · {0} · +${1} · +{2}P'],
    'BASE KIT': ['BASE KIT', '기본 장비', '基本装備'],
    'L INSQ': ['INS QUEUE', '보험 접수', '保険申請'],
    'L INSREC': ['INS REC', '회수 완료', '回収完了'],
    'L INSLOST': ['INS LOST', '보험 유실', '保険喪失'],
    'L INSUNINS': ['KIT LOST', '장비 유실', '装備喪失'],
    'L INSCLAIM': ['KIT RESTORED', '장비 복구', '装備復旧'],
    'L INSPAY': ['INS PAYOUT', '보험금 지급', '保険金支払'],
    'FIRE': ['FIRE', '사격', '射撃'],
    'FM AUTO': ['AUTO', '자동', '自動'],
    'FM SINGLE': ['SINGLE', '단발', '単発'],
    'FDESC AUTO': ['AUTO · CADENCE', '연사 · 무기 연사율', '連射 · 武器連射'],
    'FDESC SINGLE': ['PEN +3 · TKN ×0.92 · 1 RD · RATE −10%', '관통 +3 · 피격 ×0.92 · 1발 · 연사 −10%', '貫通 +3 · 被弾 ×0.92 · 1発 · 連射 −10%'],
    'FM TOAST': ['FIRE MODE — {0}', '사격 모드 — {0}', '射撃モード — {0}'],
    'SPARE MAG': ['SPARE MAG', '예비 탄창', '予備マガジン'],
    'SPARE DESC': ['RLD {0}s → {1}s · 1 USE', '장전 {0}초 → {1}초 · 1회', '装填 {0}秒 → {1}秒 · 1回'],
    'SPARE N': ['×{0} / {1}', '×{0} / {1}', '×{0} / {1}'],
    'SPARE BOUGHT': ['SPARE +1 · −${0}', '예비 탄창 +1 · −${0}', '予備 +1 · −${0}'],
    'SPARE CAP': ['SPARE MAX', '예비 탄창 최대', '予備マガジン上限'],
    'L MAGSWAP': ['MAG SWAP {0}s', '예비 탄창 교체 {0}초', '予備マガジン交換 {0}秒'],
    'D KIT': ['{0} · {1} ×{2} · {3} · {4}', '{0} · {1} ×{2} · {3} · {4}', '{0} · {1} ×{2} · {3} · {4}'],
    /* ── 7th pass: insurance tiers/history · aim streak · duo fire mode · boss armour class ── */
    'INS TIER': ['TIER', '등급', '等級'],
    'INS T STD': ['STD · 70%', '일반 · 70%', '標準 · 70%'],
    'INS T PREM': ['PREM · 92% · $600', '프리미엄 · 92% · $600', 'プレミアム · 92% · $600'],
    'INS TDESC STD': ['70% · 25~45s · PAY 70% · 8P', '70% · 25~45초 · 정산 70% · 부품 8', '70% · 25~45秒 · 精算 70% · 部品8'],
    'INS TDESC PREM': ['92% · 12~20s · PAY 85% · 12P · $600', '92% · 12~20초 · 정산 85% · 부품 12 · $600', '92% · 12~20秒 · 精算 85% · 部品12 · $600'],
    'INS TIER TOAST': ['INS TIER — {0}', '보험 등급 — {0}', '保険等級 — {0}'],
    'INS HIST': ['HISTORY', '이력', '履歴'],
    'INS HIST NONE': ['NO HISTORY', '이력 없음', '履歴なし'],
    'INS H KIT': ['KIT', '복구', '復旧'],
    'L INSPREM': ['INS PREM · −$600', '보험 프리미엄 · −$600', '保険プレミアム · −$600'],
    'L INSFB': ['INS STD · LOW FUNDS', '보험 일반 · 자금 부족', '保険標準 · 資金不足'],
    'AIM': ['AIM', '조준', '照準'],
    'AIM TIP': ['AIM ×{0}/{3} · PEN +{1} · TKN −{2}%', '연속 조준 ×{0}/{3} · 관통 +{1} · 피격 −{2}%', '連続照準 ×{0}/{3} · 貫通 +{1} · 被弾 −{2}%'],
    'A PEN': ['PEN', '관통', '貫通'],
    'A PART': ['PART', '부분관통', '部分貫通'],
    'A BLUNT': ['BLUNT', '둔기', '鈍的'],
    'BOSS ARM': ['CL.{0} · {1} · {2}', 'CL.{0} · {1} · {2}', 'CL.{0} · {1} · {2}'],
    'BOSS ARM TIP': ['CL.{0} · NEED {1} · TEAM {2}', 'CL.{0} · 필요 {1} · 팀 {2}', 'CL.{0} · 必要 {1} · 編成 {2}'],
    /* ── 8th pass: weapon aim caps · DRUM MAG · SALVAGE · insurance history filter ── */
    'DRUM MAG': ['DRUM MAG', '드럼 탄창', 'ドラムマガジン'],
    'DRUM ON': ['DRUM', '드럼', 'ドラム'],
    'DRUM DESC': ['MAG 30 → 45 · +0.6 KG', '탄창 30 → 45 · +0.6 KG', 'マガジン 30 → 45 · +0.6 KG'],
    'BDESC DRUM': ['MAG 30 → 45 · +0.6 KG · 18P', '탄창 30 → 45 · +0.6 KG · 18P', 'マガジン 30 → 45 · +0.6 KG · 18P'],
    'R DRUM': ['DRUM ×1', '드럼 ×1', 'ドラム ×1'],
    'EQUIP': ['EQUIP', '장착', '装備'],
    'SALVAGE': ['SALVAGE', '해체', '解体'],
    'SALV TO': ['→ {0}', '→ {0}', '→ {0}'],
    'SALV PARTS': ['+{0}P', '+{0}P', '+{0}P'],
    'SALVAGE TOAST': ['SALVAGED · {0} · +{1}P', '해체 · {0} · +{1}P', '解体 · {0} · +{1}部品'],
    'L SALVAGE': ['SALVAGE {0} · +{1}P', '해체 {0} · +{1}P', '解体 {0} · +{1}部品'],
    'HF ALL': ['ALL', '전체', '全て'],
    'HF STD': ['STD', '일반', '標準'],
    'HF PREM': ['PREM', '프리미엄', 'プレミアム'],
    /* ── 9th pass: INC incendiary · DRUM×SPARE reload times · RECRUIT filter/sort ── */
    'R INC': ['INC ×30', '소이 ×30', '焼夷 ×30'],
    'INCB': ['BURN ×1.20', '방판 열화 ×1.20', '装甲劣化 ×1.20'],
    'INC TIP': ['BURN ×1.20 · SPEED ×1.12', '방판 열화 ×1.20 · 전투 속도 ×1.12', '装甲劣化 ×1.20 · 戦闘速度 ×1.12'],
    'BDESC INC': ['BURN ×1.20 · SPD ×1.12 · 30 RDS', '방판 열화 ×1.20 · 전투 ×1.12 · 30발', '装甲劣化 ×1.20 · 戦闘 ×1.12 · 30発'],
    'RLD TIP': ['RLD {0}s · MAGSWAP {1}s', '장전 {0}초 · 교체 {1}초', '装填 {0}秒 · 交換 {1}秒'],
    'DRUM TIP': ['MAG 45 · +0.6 KG · RLD {0}s · SWAP {1}s', '탄창 45 · +0.6 KG · 장전 {0}초 · 교체 {1}초', 'マグ 45 · +0.6 KG · 装填 {0}秒 · 交換 {1}秒'],
    'SPARE TIP': ['MAG {0} · RLD {1}s → SWAP {2}s', '탄창 {0} · 장전 {1}초 → 교체 {2}초', 'マガジン {0} · 装填 {1}秒 → 交換 {2}秒'],
    'NO MATCH': ['NO MATCH', '해당 없음', '該当なし'],
    'S COST': ['COST', '비용', '費用'],
    'S NAME': ['NAME', '이름', '名前'],
    /* ── 10th pass: INC burn DoT · DUO burn · BLACK MARKET daily ticker ── */
    'BURN': ['BURN', '화상', '延焼'],
    'BURN TIP': ['BURN ×{0} · PLT −{1} · {2}s', '화상 ×{0} · 방판 −{1} · {2}초', '延焼 ×{0} · 装甲 −{1} · {2}秒'],
    'L BURN': ['BURN ×{0} · ARMR {1}', '화상 ×{0} · 방어 {1}', '延焼 ×{0} · 装甲 {1}'],
    'DUO BURN': ['BURN ×{0}', '화상 ×{0}', '延焼 ×{0}'],
    'DUO BURN TIP': ['INC · DMG ×{0} · ARMOR −{1}%', '소이 · 피해 ×{0} · 방어 −{1}%', '焼夷 · 与ダメ ×{0} · 装甲 −{1}%'],
    'BLACK MARKET': ['BLACK MARKET', '블랙 마켓', 'ブラックマーケット'],
    'SALE': ['SALE', '할인', '割引'],
    'SURGE': ['SURGE', '할증', '割増'],
    'MKT SALE': ['MKT −20%', '시세 −20%', '相場 −20%'],
    'MKT SURGE': ['MKT +15%', '시세 +15%', '相場 +15%'],
    /* ── 11th pass: STIM combat stimulant · DUO boss plate break gauge ── */
    'STIM': ['STIM', '각성제', '興奮剤'],
    'MED STIM': ['STIM', '각성제', '興奮剤'],
    'STIM DESC': ['25s · RATE+18% · MOVE+12% · TKN+8%', '25초 · 연사+18% · 이동+12% · 피격+8%', '25秒 · 連射+18% · 移動+12% · 被弾+8%'],
    'BDESC STIM': ['25s · RATE+18% · MOVE+12% · TKN+8%', '25초 · 연사+18% · 이동+12% · 피격+8%', '25秒 · 連射+18% · 移動+12% · 被弾+8%'],
    'R STIM': ['STIM ×1', '각성제 ×1', '興奮剤 ×1'],
    'L STIM': ['STIM · 25s', '각성제 · 25초', '興奮剤 · 25秒'],
    'STIM USED': ['STIM · 25s', '각성제 · 25초', '興奮剤 · 25秒'],
    'STIM ON': ['STIM ACTIVE', '각성제 활성 중', '興奮剤 有効中'],
    'STIM TIP': ['STIM {0}s · RATE+18% · MOVE+12% · TKN+8%', '각성제 {0}초 · 연사+18% · 이동+12% · 피격+8%', '興奮剤 {0}秒 · 連射+18% · 移動+12% · 被弾+8%'],
    'STIM SALE': ['MKT −15%', '시세 −15%', '相場 −15%'],
    'STIM SURGE': ['MKT +15%', '시세 +15%', '相場 +15%'],
    'PLATE FMT': ['PLATE {0}/{1}', '방판 {0}/{1}', '装甲板 {0}/{1}'],
    'PLATE BROKEN': ['PLATE BROKEN', '방판 파괴', '装甲板破壊'],
    'PLATE TIP': ['PLATE {0}/{1} · BRK → ×1.18 · +{2}P', '방판 {0}/{1} · 파괴 → ×1.18 · +{2}P', '装甲板 {0}/{1} · 破壊 → ×1.18 · +{2}P'],
    'PLATE BRK TIP': ['PLATE BROKEN · DMG ×1.18 · +{0}P', '방판 파괴 · 피해 ×1.18 · +{0}P', '装甲板破壊 · 与ダメ ×1.18 · +{0}P'],
    'D PLATE': ['PLATE BROKEN · DMG ×1.18', '방판 파괴 · 피해 ×1.18', '装甲板破壊 · 与ダメ ×1.18'],
    /* ── 12th pass: DUO boss PHASE 2 · DUO STIM administration ── */
    'D P2': ['PHASE 2 · ATK ×1.12', '2페이즈 · 공격 ×1.12', 'フェーズ2 · 攻撃 ×1.12'],
    'P2 TIP': ['PHASE 2 · CADENCE ×1.12', '2페이즈 · 공격 속도 ×1.12', 'フェーズ2 · 攻撃速度 ×1.12'],
    'D STIM': ['STIM · 12s', '각성제 · 12초', '興奮剤 · 12秒'],
    'DUO STIM TIP': ['STIM {0}s · DMG ×1.18 · TKN ×1.08', '각성제 {0}초 · 화력 ×1.18 · 피격 ×1.08', '興奮剤 {0}秒 · 火力 ×1.18 · 被弾 ×1.08'],
    'DUO STIM USED': ['STIM 12s · DMG+18% · TKN+8%', '각성제 12초 · 화력+18% · 피격+8%', '興奮剤 12秒 · 火力+18% · 被弾+8%'],
    /* ── 13th pass: DUO PHASE 2 SURGE PULSE · RECRUIT CMD LV hire discount ── */
    'D SURGE': ['SURGE PULSE · DMG ×1.35', '서지 펄스 · 피해 ×1.35', 'サージパルス · 与ダメ ×1.35'],
    'SURGE TAG': ['SURGE', '서지', 'サージ'],
    'SURGE CNT': ['P2 · {0}/{1}', 'P2 · {0}/{1}', 'P2 · {0}/{1}'],
    'SURGE TIP': ['SURGE · 3RD ATK ×1.35', '서지 · 3타마다 ×1.35', 'サージ · 3回目 ×1.35'],
    'CMD DISC': ['CMD −{0}%', '지휘 −{0}%', '指揮 −{0}%'],
    'CMD DISC TIP': ['LV {0} · HIRE −{1}% · BASE ${2}', 'Lv {0} · 고용 −{1}% · 원가 ${2}', 'Lv {0} · 雇用 −{1}% · 定価 ${2}'],
    /* ── 14th pass: DUO PHASE 2 boss REGEN + INC anti-regen · KIT SET BONUS ── */
    'D REGEN': ['REGEN +{0}', '재생 +{0}', '再生 +{0}'],
    'D REGEN HALF': ['REGEN +{0} · HALF', '재생 +{0} · 절반', '再生 +{0} · 半減'],
    'D NOREG': ['ANTI-REGEN · HEAL BLOCKED', '재생 차단 · 회복 불가', '再生阻止 · 回復不能'],
    'REGEN TAG': ['REGEN', '재생', '再生'],
    'REGEN HALF TAG': ['REG −50%', '재생 −50%', '再生 −50%'],
    'REGEN BLOCK TAG': ['ANTI-REG', '재생 차단', '再生阻止'],
    'REGEN TIP': ['REGEN +{0} / {1}s', '재생 +{0} / {1}초', '再生 +{0} / {1}秒'],
    'REGEN HALF TIP': ['REGEN +{0} / {1}s · INC −50%', '재생 +{0} / {1}초 · 소이 −50%', '再生 +{0} / {1}秒 · 焼夷 −50%'],
    'REGEN BLOCK TIP': ['ANTI-REGEN · HEAL BLOCKED', '재생 차단 · 회복 봉쇄', '再生阻止 · 回復不能'],
    'SET': ['SET', '세트', 'セット'],
    'SET RECON EFF': ['MOVE ×1.06 · BOSS +2%', '이동 ×1.06 · 보스 +2%', '移動 ×1.06 · ボス +2%'],
    'SET JUGG EFF': ['TAKEN ×0.94 · OW −25%', '피격 ×0.94 · 과중량 −25%', '被弾 ×0.94 · 過積載 −25%'],
    'SET GHOST EFF': ['CONTACT ×0.90 · BOSS TKN ×0.95', '교전 ×0.90 · 보스 피격 ×0.95', '交戦 ×0.90 · ボス被弾 ×0.95'],
    'SET RECON COND': ['NVG/THM + LIGHT', 'NVG/THM + 경량 리그', 'NVG/THM + 軽量リグ'],
    'SET JUGG COND': ['CL.5+ + HEAVY', 'CL.5+ + 중량 리그', 'CL.5+ + 重量リグ'],
    'SET GHOST COND': ['SUPP + NVG/THM', '소음기 + NVG/THM', 'サプレッサー + NVG/THM'],
    /* ── 15th pass: PKIT field plate repair kit · BREACHER kit set · DUO set bonus chips ── */
    'MED PKIT': ['PKIT', '수리', '修理'],
    'PKIT DESC': ['REPAIR +35 · ARMOR', '방판 +35 수리', '装甲 +35 修理'],
    'BDESC PKIT': ['REPAIR +35 · ARMOR', '방판 +35 수리', '装甲 +35 修理'],
    'R PKIT': ['PKIT ×1', '수리 ×1', '修理 ×1'],
    'L PKIT': ['PKIT · ARMR {0}', '방판 수리 · 방어 {0}', '装甲修理 · 装甲 {0}'],
    'PKIT USED': ['PKIT · ARMOR +{0}', '방판 수리 · 방어 +{0}', '装甲修理 · 装甲 +{0}'],
    'PKIT TIP': ['PKIT · ARMOR +{0} · 1 USE', '방판 수리 · 방어 +{0} · 1회', '装甲修理 · 装甲 +{0} · 1回'],
    'ARMOR FULL': ['ARMOR FULL', '방판 만판', '装甲満タン'],
    'SET BREACHER EFF': ['PLATE ×1.15 · NEAR ×0.92', '방판 마모 ×1.15 · 근접 ×0.92', '装甲摩耗 ×1.15 · 近接 ×0.92'],
    'SET BREACHER COND': ['SHOTGUN + CL.4+', '샷건 + CL.4+', 'ショットガン + CL.4+'],
    'DUO SET RECON': ['RECON ×{0} · DMG ×{1}', 'RECON ×{0} · 화력 ×{1}', 'RECON ×{0} · 火力 ×{1}'],
    'DUO SET JUGG': ['JUGG ×{0} · TKN ×{1}', 'JUGG ×{0} · 피격 ×{1}', 'JUGG ×{0} · 被弾 ×{1}'],
    'DUO SET GHOST': ['GHOST ×{0} · BOSS ATK +{1}%', 'GHOST ×{0} · 보스 공격 +{1}%', 'GHOST ×{0} · ボス攻撃 +{1}%'],
    'DUO SET BREACHER': ['BREACHER ×{0} · PLATE +{1}%', 'BREACHER ×{0} · 방판 마모 +{1}%', 'BREACHER ×{0} · 装甲摩耗 +{1}%'],
    'DUO SETS TIP': ['DUO KIT SETS', '듀오 세트 효과', 'デュオセット効果'],
    /* ── 16th pass: 5th set DEADEYE (DMR + optics) · DUO DEADEYE chip ── */
    'SET DEADEYE EFF': ['PEN +2 · BOSS ×1.08', '관통 +2 · 보스 ×1.08', '貫通 +2 · ボス ×1.08'],
    'SET DEADEYE COND': ['DMR + NVG/THM', 'DMR + NVG/THM', 'DMR + NVG/THM'],
    'DUO SET DEADEYE': ['DEADEYE ×{0} · DMG ×{1}', 'DEADEYE ×{0} · 화력 ×{1}', 'DEADEYE ×{0} · 火力 ×{1}'],
    /* ── 17th pass: 6th set SKIRMISHER (SMG + LIGHT rig) · DUO SKIRMISHER chip ── */
    'SET SKIRMISHER EFF': ['MOVE ×1.05 · RATE ×1.06', '이동 ×1.05 · 연사 ×1.06', '移動 ×1.05 · 連射 ×1.06'],
    'SET SKIRMISHER COND': ['SMG + LIGHT', 'SMG + 경량 리그', 'SMG + 軽量リグ'],
    'DUO SET SKIRMISHER': ['SKIRMISHER ×{0} · DMG ×{1}', 'SKIRMISHER ×{0} · 화력 ×{1}', 'SKIRMISHER ×{0} · 火力 ×{1}']
  };
  function lang() { var i = I18N(); return (i && i.lang) || 'en'; }
  function L(k) { var e = TXT[k]; if (!e) return k; var l = lang(); return l === 'ko' ? e[1] : l === 'ja' ? e[2] : e[0]; }
  function LF(k) {
    var s = L(k), args = Array.prototype.slice.call(arguments, 1);
    for (var i = 0; i < args.length; i++) s = s.split('{' + i + '}').join(String(args[i]));
    return s;
  }
  function fmtC(n) { return Math.round(n).toLocaleString('en-US'); }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function isObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function $(s) { return document.querySelector(s); }

  var toastT = null;
  function pToast(msg) {
    var el = document.getElementById('toast'); if (!el) return;
    el.textContent = msg; el.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('is-on'); }, 2600);
  }

  /* ══════════════════════════════════════════════════════════
     STATE — persistent config + accumulators (state.panoptyca)
     ══════════════════════════════════════════════════════════ */
  function todayKey() { var d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function xpNeed(lv) { return 120 + (lv - 1) * 80; }
  function defaultAI() { return { route: 'SHORT', engage: 'BOSS', target: 'RANK', retreat: 30, repeat: true }; }
  function defaultArm() { return { cl: 3, cd: 100, hl: 1, hd: 100 }; }
  function defaultGear() { return { optics: 'NONE', rig: 'STANDARD' }; }
  function defaultSlot(i, opId) {
    return { op: opId || null, reg: REGIONS[i % REGIONS.length].k, ai: defaultAI(), on: !!opId, rt: null, ammo: 'FMJ', rds: 0, arm: defaultArm(), gear: defaultGear(), weapon: 'CARBINE', muzzle: 'NONE', fireMode: 'AUTO', spare: 0, drum: false };
  }
  function medDefaults() { return { TQ: 2, PAIN: 1, SURG: 1, STIM: 1, PKIT: 1 }; }   /* 15th pass — PKIT default 1 (legacy saves merge to 1) */
  function duoDefaults() {
    var ops = hiredOps();
    var a = ops[0] ? ops[0].id : null, b = ops[1] ? ops[1].id : null;
    return { a: a, b: b, zone: 'bsn', phase: 'IDLE', t: 0, dur: 0, hpA: 100, hpB: 100, bossHp: 0, bossMax: 0,
      atkT: 0, wins: 0, losses: 0, runs: 0, armPl: 0, armMax: 0, brk: false, regT: 0, p2Cnt: 0, stimT: 0, log: [] };
  }
  function pfDefaults() {
    var st = ST();
    var ops = hiredOps();
    var slots = [];
    for (var i = 0; i < SLOT_N; i++) slots.push(defaultSlot(i, ops[i] ? ops[i].id : null));
    return {
      v: PF_VER, cr: CR_START, crTs: Date.now(), lv: 1, xp: 0,
      orders: { SUPPLY: false, PLUNDER: false, SEARCH: false, DRILL: false },
      boxes: [], slots: slots, rtTs: Date.now(),
      med: medDefaults(), duo: duoDefaults(), insQueue: [], insTier: 'STD', insHist: [],
      dd: { day: '', list: [] }, week: { key: '', boss: 0, bleed: 0, epic: 0, state: 'open' },
      stats: { raids: 0, xp: 0, boxes: 0, claimed: 0, downs: 0, adjt: 0, crSpent: 0, ammoSpent: 0, medSpent: 0, armorSpent: 0, gearSpent: 0, spareSpent: 0, hired: 0, dismissed: 0, crafted: 0, partsSpent: 0, salvaged: 0, partsGained: 0, insQueued: 0, insLost: 0, insClaims: 0, insPrem: 0, insFees: 0, duoWins: 0, duoLosses: 0, dd: 0, weekly: 0 },
      bounty: { day: '', rerolls: 0, list: [] }
    };
  }
  function boxGrade(b) {
    if (!isObj(b)) return 'COMMON';
    if (typeof b.t === 'string' && BOX_GRADES.indexOf(b.t) >= 0) return b.t;
    var r = typeof b.r === 'number' ? b.r : 0;
    return BOX_GRADES[clamp(Math.round(r), 0, 2)];
  }
  function mergePf(def, sav) {
    if (Array.isArray(def)) return Array.isArray(sav) ? clone(sav) : clone(def);
    if (isObj(def)) {
      if (!isObj(sav)) return clone(def);
      var out = {};
      Object.keys(def).forEach(function (k) { out[k] = Object.prototype.hasOwnProperty.call(sav, k) ? mergePf(def[k], sav[k]) : clone(def[k]); });
      Object.keys(sav).forEach(function (k) { if (!(k in out)) out[k] = clone(sav[k]); });
      return out;
    }
    if (typeof def === 'number') return (typeof sav === 'number' && isFinite(sav)) ? sav : def;
    if (typeof def === 'string') return typeof sav === 'string' ? sav : def;
    if (typeof def === 'boolean') return typeof sav === 'boolean' ? sav : def;
    if (def === null) return sav === undefined ? null : clone(sav);
    return def;
  }
  /* PANOPTYCA keeps its own save record (blackline.web.pano.v1) so the app's
     blackline.web.save.v1 / blackline.web.lang.v1 stay untouched and compatible. */
  var PANO_KEY = 'blackline.web.pano.v1';
  var pfStore = null;    /* live panoptyca state (in memory) */
  var persist = false;   /* false until a save exists or the player acts / a raid completes */
  function PF() { return pfStore; }
  function readPano() {
    try {
      var raw = window.localStorage.getItem(PANO_KEY); if (!raw) return null;
      var d = JSON.parse(raw); return (isObj(d) && isObj(d.pf)) ? d.pf : null;
    } catch (e) { return null; }
  }
  function attachPf() { if (persist) return; persist = true; dirty = true; pfFlush(); }
  function hiredOps() {
    var st = ST(); if (!st || !st.operatives) return [];
    return st.operatives.filter(function (o) { return o.hired !== false; });
  }
  function opDef(id) {
    var st = ST(); if (!st || !st.operatives) return null;
    for (var i = 0; i < st.operatives.length; i++) if (st.operatives[i].id === id) return st.operatives[i];
    return null;
  }

  /* deep-merge a stored panoptyca over defaults and repair slot invariants */
  function sanitizePf(sav) {
    var merged = mergePf(pfDefaults(), sav);
    /* keep slot count fixed at 4, pad from defaults */
    while (merged.slots.length < SLOT_N) merged.slots.push(defaultSlot(merged.slots.length, null));
    if (merged.slots.length > SLOT_N) merged.slots.length = SLOT_N;
    /* drop operatives that are no longer hired / duplicate assignments */
    var used = {};
    merged.slots.forEach(function (s, i) {
      if (s.op && (!opDef(s.op) || opDef(s.op).hired === false || used[s.op])) s.op = null;
      if (s.op) used[s.op] = true;
      if (!isObj(s.ai)) s.ai = defaultAI();
      if (!isObj(s.rt)) s.rt = null;
      if (AMMO.indexOf(s.ammo) < 0) s.ammo = 'FMJ';
      if (typeof s.rds !== 'number' || !isFinite(s.rds) || s.rds < 0) s.rds = 0;
      if (s.ammo === 'FMJ') s.rds = 0;
      s.rds = Math.min(AMMO_CAP + 30, Math.round(s.rds));
      /* optics + rig modules (4th pass) */
      if (!isObj(s.gear)) s.gear = defaultGear();
      if (OPT_KEYS.indexOf(s.gear.optics) < 0) s.gear.optics = 'NONE';
      if (RIG_KEYS.indexOf(s.gear.rig) < 0) s.gear.rig = 'STANDARD';
      /* weapon class + muzzle module (5th pass) */
      if (WEAPON_KEYS.indexOf(s.weapon) < 0) s.weapon = 'CARBINE';
      if (MUZZLE_KEYS.indexOf(s.muzzle) < 0) s.muzzle = 'NONE';
      /* fire mode + spare magazine (6th pass) */
      if (FIRE_KEYS.indexOf(s.fireMode) < 0) s.fireMode = 'AUTO';
      s.spare = (typeof s.spare === 'number' && isFinite(s.spare)) ? clamp(Math.round(s.spare), 0, SPARE_MAX) : 0;
      /* DRUM MAG module (8th pass) — legacy saves merge to false */
      if (typeof s.drum !== 'boolean') s.drum = false;
      /* armour pieces: carrier Lv.3~6 + helmet Lv.1~4 with durability */
      if (!isObj(s.arm)) s.arm = defaultArm();
      var ar = s.arm, dar = defaultArm();
      ar.cl = CAR_LV.indexOf(ar.cl) >= 0 ? ar.cl : dar.cl;
      ar.hl = HELM_LV.indexOf(ar.hl) >= 0 ? ar.hl : dar.hl;
      ar.cd = (typeof ar.cd === 'number' && isFinite(ar.cd)) ? clamp(ar.cd, 0, 100) : dar.cd;
      ar.hd = (typeof ar.hd === 'number' && isFinite(ar.hd)) ? clamp(ar.hd, 0, 100) : dar.hd;
    });
    /* field medicine stock */
    if (!isObj(merged.med)) merged.med = medDefaults();
    MED_KEYS.forEach(function (k) {
      var n = merged.med[k];
      merged.med[k] = (typeof n === 'number' && isFinite(n)) ? clamp(Math.round(n), 0, MED_MAX + 4) : medDefaults()[k];
    });
    /* loot boxes: normalise grade (legacy boxes carry only r) */
    if (Array.isArray(merged.boxes)) {
      merged.boxes.forEach(function (b) {
        if (!isObj(b)) return;
        var g = boxGrade(b); b.t = g; b.r = BOX_GRADES.indexOf(g);
        if (typeof b.c !== 'number' || !isFinite(b.c)) b.c = 0;
        if (typeof b.x !== 'number' || !isFinite(b.x)) b.x = 0;
        if (typeof b.p !== 'number' || !isFinite(b.p)) b.p = 0;
      });
    }
    /* DUO STRIKE board */
    if (!isObj(merged.duo)) merged.duo = duoDefaults();
    var d = merged.duo, dd = duoDefaults();
    if (!d.a || !opDef(d.a) || opDef(d.a).hired === false) d.a = dd.a;
    if (!d.b || !opDef(d.b) || opDef(d.b).hired === false) d.b = dd.b;
    if (d.a && d.a === d.b) d.b = dd.b !== d.a ? dd.b : (hiredOps().filter(function (o) { return o.id !== d.a; })[0] || {}).id || null;
    if (!duoZone(d.zone) || duoZone(d.zone).k !== d.zone) d.zone = 'bsn';
    if (['IDLE', 'RAID', 'WIN', 'LOSS'].indexOf(d.phase) < 0) d.phase = 'IDLE';
    if (!Array.isArray(d.log)) d.log = [];
    d.log = d.log.slice(-6);
    /* 11th pass — boss plate break gauge (legacy ongoing raid gets a fresh full plate) */
    if (typeof d.armPl !== 'number' || !isFinite(d.armPl)) d.armPl = 0;
    if (typeof d.armMax !== 'number' || !isFinite(d.armMax)) d.armMax = 0;
    if (typeof d.brk !== 'boolean') d.brk = false;
    if (d.phase === 'RAID' && !(d.armMax > 0)) { var zpl = duoZone(d.zone).plate || 0; d.armMax = zpl; d.armPl = zpl; d.brk = false; }
    d.armPl = clamp(d.armPl, 0, d.armMax || 0);
    /* 12th pass — DUO STIM timer (legacy → 0) */
    if (typeof d.stimT !== 'number' || !isFinite(d.stimT)) d.stimT = 0;
    d.stimT = clamp(d.stimT, 0, 30);
    /* 13th pass — PHASE 2 SURGE PULSE attack counter (legacy → 0 · 0~99 clamp) */
    if (typeof d.p2Cnt !== 'number' || !isFinite(d.p2Cnt)) d.p2Cnt = 0;
    d.p2Cnt = clamp(Math.round(d.p2Cnt), 0, 99);
    /* 14th pass — PHASE 2 boss REGEN timer (legacy → 0 · 0~30 clamp) */
    if (typeof d.regT !== 'number' || !isFinite(d.regT)) d.regT = 0;
    d.regT = clamp(d.regT, 0, 30);
    /* DEAD DROP contracts + WEEKLY OP are re-issued by ensureDeadDrop / ensureWeek */
    if (!isObj(merged.dd)) merged.dd = { day: '', list: [] };
    if (!Array.isArray(merged.dd.list)) merged.dd.list = [];
    if (!isObj(merged.week)) merged.week = { key: '', boss: 0, bleed: 0, epic: 0, state: 'open' };
    /* insurance recovery queue (6th pass) — legacy records start empty */
    if (!Array.isArray(merged.insQueue)) merged.insQueue = [];
    merged.insQueue = merged.insQueue.filter(function (e) { return isObj(e) && isObj(e.kit); }).slice(-INS_CAP);
    merged.insQueue.forEach(function (e) {
      if (['PENDING', 'RECOVERED', 'LOST', 'CLAIMED'].indexOf(e.state) < 0) e.state = 'LOST';
      if (INS_TIER_KEYS.indexOf(e.tier) < 0) e.tier = 'STD';
      e.slot = clamp(Math.round(+e.slot || 0), 0, SLOT_N - 1);
      if (typeof e.due !== 'number' || !isFinite(e.due)) e.due = Date.now();
      if (typeof e.at !== 'number' || !isFinite(e.at)) e.at = Date.now();
      if (typeof e.dur !== 'number' || !isFinite(e.dur)) e.dur = INS_MIN_T;
      if (typeof e.done !== 'number' || !isFinite(e.done)) e.done = 0;
      var k = e.kit;
      if (WEAPON_KEYS.indexOf(k.weapon) < 0) k.weapon = 'CARBINE';
      if (MUZZLE_KEYS.indexOf(k.muzzle) < 0) k.muzzle = 'NONE';
      if (typeof k.drum !== 'boolean') k.drum = false;
      if (OPT_KEYS.indexOf(k.optics) < 0) k.optics = 'NONE';
      if (RIG_KEYS.indexOf(k.rig) < 0) k.rig = 'STANDARD';
      if (CAR_LV.indexOf(k.cl) < 0) k.cl = 3;
      if (HELM_LV.indexOf(k.hl) < 0) k.hl = 1;
      if (typeof k.cd !== 'number' || !isFinite(k.cd)) k.cd = 100;
      if (typeof k.hd !== 'number' || !isFinite(k.hd)) k.hd = 100;
      if (typeof e.val !== 'number' || !isFinite(e.val)) e.val = kitValue(k);
      if (typeof e.cs !== 'string' || !e.cs) e.cs = 'OPERATIVE';
      if (typeof e.id !== 'string' || !e.id) e.id = 'INS-' + e.slot + '-' + Math.round(e.at);
    });
    /* insurance tier + recovery history (7th pass) */
    if (INS_TIER_KEYS.indexOf(merged.insTier) < 0) merged.insTier = 'STD';
    if (!Array.isArray(merged.insHist)) merged.insHist = [];
    merged.insHist = merged.insHist.filter(function (h) { return isObj(h); });
    merged.insHist.forEach(function (h) {
      if (INS_TIER_KEYS.indexOf(h.tier) < 0) h.tier = 'STD';
      if (['RECOVERED', 'LOST', 'CLAIMED'].indexOf(h.state) < 0) h.state = 'LOST';
      if (typeof h.at !== 'number' || !isFinite(h.at)) h.at = Date.now();
      if (typeof h.val !== 'number' || !isFinite(h.val)) h.val = 0;
      if (typeof h.payout !== 'number' || !isFinite(h.payout)) h.payout = 0;
      if (typeof h.parts !== 'number' || !isFinite(h.parts)) h.parts = 0;
      if (typeof h.restored !== 'boolean') h.restored = false;
      if (typeof h.cs !== 'string' || !h.cs) h.cs = 'OPERATIVE';
      if (typeof h.eid !== 'string' || !h.eid) h.eid = '';
      h.slot = clamp(Math.round(+h.slot || 0), 0, SLOT_N - 1);
    });
    if (merged.insHist.length > INS_HIST_CAP) merged.insHist = merged.insHist.slice(-INS_HIST_CAP);
    return merged;
  }
  /* load the panoptyca record (deep-merged over defaults) or start a fresh board */
  function ensurePf() {
    var saved = readPano();
    var status;
    if (!isObj(saved) || saved.v !== PF_VER) { pfStore = pfDefaults(); status = 'new'; }
    else { pfStore = sanitizePf(saved); status = 'existing'; persist = true; }
    return status;
  }

  /* ── live runtime (in memory; snapshotted into pf.slots[i].rt) ── */
  var RT = [];
  function raidDur(cfg) {
    var reg = regionOf(cfg.reg);
    return Math.round((30 + reg.threat * 9) * (cfg.ai.route === 'SWEEP' ? 1.5 : 1));
  }
  function freshRt(cfg) {
    return { phase: 'IDLE', t: 0, dur: raidDur(cfg), hp: 100, armr: 100, bleed: false, raidNo: 0,
      lootVal: 0, lootW: 0, evT: 3, boostT: 0, downT: 0, medCd: 0, boss: 0, exfil: false, painT: 0, tqT: 0, stimT: 0, eArm: 0, eCls: 0,
      mag: magSizeFor(cfg), rldT: 0, aimStk: 0, burnT: 0, burnN: 0, log: [] };
  }
  function normRt(r, cfg) {
    var f = freshRt(cfg); var o = clone(f);
    if (isObj(r)) Object.keys(f).forEach(function (k) { if (r[k] !== undefined && typeof r[k] === typeof f[k]) o[k] = r[k]; else if (k === 'log' && Array.isArray(r.log)) o.log = clone(r.log); });
    if (!Array.isArray(o.log)) o.log = [];
    o.hp = clamp(o.hp, 0, 100); o.armr = clamp(o.armr, 0, 100); o.painT = clamp(o.painT || 0, 0, 120); o.tqT = clamp(o.tqT || 0, 0, 60);
    o.mag = clamp(Math.round(o.mag || 0), 0, magSizeFor(cfg)); o.rldT = clamp(o.rldT || 0, 0, 10); o.aimStk = clamp(Math.round(o.aimStk || 0), 0, aimMaxFor(cfg));
    o.burnN = clamp(Math.round(o.burnN || 0), 0, BURN_TICKS); o.burnT = o.burnN ? clamp(o.burnT || 0, 0, 5) : 0;   /* 10th pass — burn DoT (legacy saves → 0) */
    o.stimT = clamp(o.stimT || 0, 0, 60);   /* 11th pass — STIM buff timer (legacy saves → 0) */
    if (['IDLE', 'RAID', 'DOWN'].indexOf(o.phase) < 0) o.phase = 'IDLE';
    return o;
  }
  function rtSnapshot(r, cfg) {
    return { phase: r.phase, t: r.t, dur: r.dur, hp: r.hp, armr: r.armr, bleed: r.bleed, raidNo: r.raidNo,
      lootVal: r.lootVal, lootW: r.lootW, evT: r.evT, boostT: r.boostT, downT: r.downT, medCd: r.medCd, boss: r.boss, exfil: r.exfil, painT: r.painT || 0, tqT: r.tqT || 0, eArm: r.eArm || 0, eCls: r.eCls || 0,
      mag: r.mag || 0, rldT: r.rldT || 0, aimStk: clamp(Math.round(r.aimStk || 0), 0, aimMaxFor(cfg)),
      burnT: r.burnT || 0, burnN: clamp(Math.round(r.burnN || 0), 0, BURN_TICKS), stimT: r.stimT || 0, log: r.log.slice(-6) };
  }

  var dirty = false;
  var lastFlush = 0;
  function pfFlush() {
    var pf = PF(); if (!pf) return;
    pf.rtTs = Date.now();
    pf.cr = Math.round(crNow() * 10) / 10; pf.crTs = Date.now();
    for (var i = 0; i < SLOT_N; i++) pf.slots[i].rt = rtSnapshot(RT[i], pf.slots[i]);
    dirty = false; lastFlush = Date.now();
    if (persist) {
      try { window.localStorage.setItem(PANO_KEY, JSON.stringify({ v: PF_VER, savedAt: new Date().toISOString(), pf: pf })); } catch (e) {}
    }
  }

  /* ══════════════════════════════════════════════════════════
     CR / XP / BOUNTY
     ══════════════════════════════════════════════════════════ */
  function crNow() {
    var pf = PF(); if (!pf) return 0;
    var elapsed = Math.max(0, Date.now() - (pf.crTs || Date.now()));
    return clamp(pf.cr + (elapsed / 3600000) * CR_PER_HOUR, 0, CR_MAX);
  }
  function spendCR(cost) {
    var pf = PF(); var cur = crNow();
    if (cur < cost) return false;
    pf.cr = cur - cost; pf.crTs = Date.now();
    pf.stats.crSpent = (pf.stats.crSpent || 0) + cost;
    dirty = true; return true;
  }
  function grantCR(n) {
    var pf = PF();
    pf.cr = clamp(crNow() + n, 0, CR_MAX); pf.crTs = Date.now(); dirty = true;
  }
  function addXp(n) {
    var pf = PF(); if (!n) return 0;
    pf.xp += n; pf.stats.xp = (pf.stats.xp || 0) + n;
    var ups = 0, need = xpNeed(pf.lv);
    while (pf.xp >= need) { pf.xp -= need; pf.lv += 1; ups++; need = xpNeed(pf.lv); }
    if (ups > 0) { pToast(LF('LV UP', pf.lv)); dirty = true; }
    return ups;
  }
  function totalXp() { var pf = PF(); return pf.stats.xp || 0; }

  function mulberry(a) {
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function hashStr(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  /* 10th pass — BLACK MARKET: one SALE (−20%) + one SURGE (+15%) per day, seeded by YYYY-MM-DD.
     Pure derived value — AMMO_COST / MED_COST stay untouched; helpers compute the ticker price. */
  function marketTicket(day) {
    day = day || todayKey();
    var rng = mulberry(hashStr('BLACKMARKET:' + day));
    var n = MARKET_ITEMS.length;
    var si = Math.floor(rng() * n), ji = Math.floor(rng() * (n - 1));
    if (ji >= si) ji += 1;
    var sale = MARKET_ITEMS[si], surge = MARKET_ITEMS[ji];
    return { day: day, sale: sale.k, saleKind: sale.kind, surge: surge.k, surgeKind: surge.kind };
  }
  function marketToday() { return marketTicket(todayKey()); }
  function marketMul(key) {
    var t = marketToday();
    if (key === t.sale) return MARKET_SALE;
    if (key === t.surge) return MARKET_SURGE;
    return 1;
  }
  function ammoPrice(grade) { return Math.round((AMMO_COST[grade] || 0) * marketMul(grade)); }
  function marketKindOf(k) { for (var z = 0; z < MARKET_ITEMS.length; z++) if (MARKET_ITEMS[z].k === k) return MARKET_ITEMS[z].kind; return 'ammo'; }
  function marketName(k) { return marketKindOf(k) === 'med' ? L('MED ' + k) : k; }
  /* 11th pass — STIM quote: its own date seed so the 7-item ticker stays byte-identical */
  function stimTicket(day) {
    day = day || todayKey();
    var r = mulberry(hashStr('BLACKMARKET:STIM:' + day))();
    var mode = r < 0.30 ? 'SALE' : (r < 0.60 ? 'SURGE' : 'FLAT');
    return { day: day, k: 'STIM', kind: 'stim', mode: mode, mul: mode === 'SALE' ? STIM_MARKET_SALE : (mode === 'SURGE' ? STIM_MARKET_SURGE : 1) };
  }
  function stimMul() { return stimTicket().mul; }
  function priceMulFor(kind) { return kind === 'STIM' ? stimMul() : marketMul(kind); }
  function priceModeFor(k) {
    if (k === 'STIM') { var sm = stimTicket().mode; return sm === 'SALE' ? 'sale' : (sm === 'SURGE' ? 'surge' : ''); }
    var t = marketToday(); return k === t.sale ? 'sale' : (k === t.surge ? 'surge' : '');
  }
  function priceTagFor(k) {
    var m = priceModeFor(k); if (!m) return '';
    if (k === 'STIM') return L(m === 'sale' ? 'STIM SALE' : 'STIM SURGE');
    return L(m === 'sale' ? 'MKT SALE' : 'MKT SURGE');
  }
  function medPrice(kind) { return Math.round((MED_COST[kind] || 0) * priceMulFor(kind)); }
  function marketPrice(kind, key) { return kind === 'med' ? medPrice(key) : ammoPrice(key); }
  function genBounties(day, rerolls) {
    var rng = mulberry(hashStr(day + '#' + rerolls));
    var pool = ['RAIDS', 'BOSS', 'BOXES', 'EXFIL', 'LOOT'], list = [];
    for (var i = 0; i < 3; i++) {
      var kind = pool.splice(Math.floor(rng() * pool.length), 1)[0];
      var target, cr, funds, xp;
      if (kind === 'RAIDS') { target = 4 + Math.floor(rng() * 5); cr = 25 + Math.floor(rng() * 20); funds = 3000 + target * 800; xp = 30 + Math.floor(rng() * 20); }
      else if (kind === 'BOSS') { target = 2 + Math.floor(rng() * 3); cr = 30 + Math.floor(rng() * 20); funds = 3500 + target * 1400; xp = 35 + Math.floor(rng() * 20); }
      else if (kind === 'BOXES') { target = 4 + Math.floor(rng() * 5); cr = 25 + Math.floor(rng() * 20); funds = 2500 + target * 650; xp = 30 + Math.floor(rng() * 20); }
      else if (kind === 'EXFIL') { target = 3 + Math.floor(rng() * 4); cr = 25 + Math.floor(rng() * 15); funds = 3000 + target * 900; xp = 30 + Math.floor(rng() * 15); }
      else { target = (8 + Math.floor(rng() * 6)) * 1000; cr = 30 + Math.floor(rng() * 20); funds = 4500 + Math.floor(rng() * 5) * 500; xp = 40 + Math.floor(rng() * 20); }
      list.push({ id: 'BN-' + day.replace(/-/g, '') + '-' + rerolls + '-' + i, kind: kind, target: Math.round(target), prog: 0, state: 'open',
        cr: Math.round(cr), funds: Math.round(funds / 100) * 100, xp: Math.round(xp) });
    }
    return list;
  }
  function ensureBounty() {
    var pf = PF(); if (!pf) return false;
    var day = todayKey();
    if (!pf.bounty || pf.bounty.day !== day || !Array.isArray(pf.bounty.list) || pf.bounty.list.length !== 3) {
      pf.bounty = { day: day, rerolls: 0, list: genBounties(day, 0) };
      dirty = true; return true;
    }
    return false;
  }
  function bountyProgress(kind, n) {
    var pf = PF(); if (!pf || !pf.bounty || !pf.bounty.list || !n) return;
    pf.bounty.list.forEach(function (b) {
      if (b.state === 'active' && b.kind === kind) {
        b.prog = Math.min(b.target, b.prog + n);
        if (b.prog >= b.target) { b.state = 'done'; dirty = true; }
      }
    });
  }
  function bountyById(id) {
    var pf = PF(); var l = (pf.bounty && pf.bounty.list) || [];
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
    return null;
  }
  function acceptBounty(id) {
    attachPf();
    var b = bountyById(id); if (!b || b.state !== 'open') return false;
    b.state = 'active'; b.prog = 0; dirty = true; pfFlush(); renderAll(true);
    pToast(L('BOUNTY ACCEPTED'));
    return true;
  }
  function claimBounty(id) {
    attachPf();
    var b = bountyById(id); if (!b || b.state !== 'done') return false;
    var pf = PF(), st = ST();
    b.state = 'claimed';
    grantCR(b.cr);
    st.funds += b.funds;
    try { BL().finLog('INCOME', 'BOUNTY', 'BOUNTY · ' + b.kind + ' · ' + b.id.slice(-3), b.funds); } catch (e) {}
    addXp(b.xp);
    pfFlush(); refreshApp(); renderAll(true);
    pToast(LF('BOUNTY CLAIMED', b.cr, fmtC(b.funds), b.xp));
    return { ok: true, cr: b.cr, funds: b.funds, xp: b.xp };
  }
  function rerollBounty() {
    attachPf();
    var pf = PF(); if (!pf || !pf.bounty) return false;
    pf.bounty.rerolls = (pf.bounty.rerolls || 0) + 1;
    pf.bounty.list = genBounties(pf.bounty.day, pf.bounty.rerolls);
    dirty = true; pfFlush(); renderAll(true);
    pToast(L('BOUNTY REROLLED'));
    return true;
  }

  /* ══════════════════════════════════════════════════════════
     DEAD DROP (daily timed contracts) · WEEKLY OP (DUO STRIKE)
     ══════════════════════════════════════════════════════════ */
  function weekKey() {
    var d = new Date();
    var t = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    t.setDate(t.getDate() - ((t.getDay() + 6) % 7));   /* Monday of this week */
    return t.getFullYear() + '-' + pad2(t.getMonth() + 1) + '-' + pad2(t.getDate());
  }
  function genDeadDrops(day) {
    var rng = mulberry(hashStr('DD#' + day));
    var th = 3 + Math.floor(rng() * 3);            /* T3..T5 */
    var f1 = 11000 + Math.floor(rng() * 3) * 1000;
    var f2 = 24000 + Math.floor(rng() * 4) * 2000;
    return [
      { id: 'DD-A-' + day, tier: 'DD ALPHA', kind: 'RAIDS', threat: th, target: 3, time: DD_ALPHA_TIME, funds: f1, cr: 40, xp: 120, state: 'open', prog: 0, dl: 0 },
      { id: 'DD-B-' + day, tier: 'DD BRAVO', kind: 'BOSS', threat: 1, target: 2, time: DD_BRAVO_TIME, funds: f2, cr: 70, xp: 240, state: 'open', prog: 0, dl: 0 }
    ];
  }
  function ensureDeadDrop() {
    var pf = PF(); if (!pf) return false;
    var day = todayKey();
    if (!isObj(pf.dd) || pf.dd.day !== day || !Array.isArray(pf.dd.list) || pf.dd.list.length !== 2) {
      pf.dd = { day: day, list: genDeadDrops(day) };
      dirty = true; return true;
    }
    return false;
  }
  function ensureWeek() {
    var pf = PF(); if (!pf) return false;
    var k = weekKey();
    if (!isObj(pf.week) || pf.week.key !== k) {
      pf.week = { key: k, boss: 0, bleed: 0, epic: 0, state: 'open' };
      dirty = true; return true;
    }
    return false;
  }
  function ddById(id) {
    var pf = PF(); var l = (pf && pf.dd && pf.dd.list) || [];
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
    return null;
  }
  function ddStart(id) {
    attachPf(); ensureDeadDrop();
    var c = ddById(id); if (!c || c.state !== 'open') return { ok: false };
    c.state = 'active'; c.prog = 0; c.dl = Date.now() + c.time * 1000;
    dirty = true; pfFlush(); renderAll(true);
    pToast(LF('DD STARTED', L(c.tier), c.time));
    return { ok: true, dl: c.dl, time: c.time };
  }
  function ddClaim(id) {
    attachPf();
    var c = ddById(id); if (!c || c.state !== 'done') return { ok: false };
    var pf = PF(), st = ST();
    c.state = 'claimed';
    st.funds += c.funds; grantCR(c.cr); addXp(c.xp);
    try { BL().finLog('INCOME', 'DEAD DROP', c.tier + ' · ' + c.kind, c.funds); } catch (e) {}
    pf.stats.dd = (pf.stats.dd || 0) + 1;
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    pToast(LF('DD CLEAR', fmtC(c.funds), c.cr, c.xp));
    return { ok: true, funds: c.funds, cr: c.cr, xp: c.xp };
  }
  function ddTick() {
    var pf = PF(); if (!pf || !pf.dd || !Array.isArray(pf.dd.list)) return false;
    var now = Date.now(), ch = false;
    pf.dd.list.forEach(function (c) {
      if (c.state === 'active' && c.dl && now >= c.dl && c.prog < c.target) { c.state = 'failed'; ch = true; }
    });
    if (ch) { dirty = true; pToast(L('DD FAIL T')); renderAll(true); }
    return ch;
  }
  function ddProgress(kind, regKey, threat, n) {
    var pf = PF(); if (!pf || !pf.dd || !Array.isArray(pf.dd.list) || !n) return;
    pf.dd.list.forEach(function (c) {
      if (c.state !== 'active' || c.kind !== kind) return;
      if (kind === 'RAIDS' && threat < c.threat) return;
      c.prog = Math.min(c.target, c.prog + n);
      if (c.prog >= c.target) { c.state = 'done'; dirty = true; }
    });
  }
  function weekProgress(k, n) {
    var pf = PF(); if (!pf || !pf.week || !n) return;
    var w = pf.week; if (w.state === 'claimed') return;
    w[k] = Math.min(WEEK_TARGET[k], (w[k] || 0) + n);
    if (w.boss >= WEEK_TARGET.boss && w.bleed >= WEEK_TARGET.bleed && w.epic >= WEEK_TARGET.epic && w.state !== 'done') w.state = 'done';
    dirty = true;
  }
  function weekClaim() {
    attachPf(); ensureWeek();
    var pf = PF(), w = pf.week, st = ST();
    if (!w || w.state !== 'done') return { ok: false };
    w.state = 'claimed';
    st.funds += WEEK_REWARD.funds; grantCR(WEEK_REWARD.cr); addXp(WEEK_REWARD.xp);
    try { BL().finLog('INCOME', 'WEEKLY OP', 'WEEKLY OP · ' + w.key, WEEK_REWARD.funds); } catch (e) {}
    pf.stats.weekly = (pf.stats.weekly || 0) + 1;
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    pToast(LF('WK CLEAR', fmtC(WEEK_REWARD.funds), WEEK_REWARD.cr, WEEK_REWARD.xp));
    return { ok: true, funds: WEEK_REWARD.funds, cr: WEEK_REWARD.cr, xp: WEEK_REWARD.xp };
  }

  /* ══════════════════════════════════════════════════════════
     ARMOR — plate carrier Lv.3~6 · helmet Lv.1~4 · durability
     ══════════════════════════════════════════════════════════ */
  function repairCost(part, lv, dur) {
    var miss = Math.max(0, 100 - dur);
    var rate = part === 'c' ? (8 + lv * 3) : (6 + lv * 4);
    return Math.ceil(miss * rate);
  }
  function armBuy(i, part, lv) {
    attachPf();
    var pf = PF(), cfg = pf.slots[i], st = ST();
    if (!cfg) return { ok: false, reason: 'slot' };
    if (!isObj(cfg.arm)) cfg.arm = defaultArm();
    var arm = cfg.arm, cost;
    if (part === 'c') {
      if (CAR_LV.indexOf(lv) < 0 || lv <= arm.cl) return { ok: false, reason: 'lv' };
      cost = CAR_COST[lv];
    } else if (part === 'h') {
      if (HELM_LV.indexOf(lv) < 0 || lv <= arm.hl) return { ok: false, reason: 'lv' };
      cost = HELM_COST[lv];
    } else return { ok: false, reason: 'part' };
    if ((st.funds || 0) < cost) { pToast(L('LOW FUNDS')); return { ok: false, reason: 'funds' }; }
    st.funds -= cost;
    pf.stats.armorSpent = (pf.stats.armorSpent || 0) + cost;
    var cs = (opDef(cfg.op) || {}).callsign || ('SLOT ' + (i + 1));
    if (part === 'c') { arm.cl = lv; arm.cd = 100; if (RT[i]) RT[i].armr = 100; }
    else { arm.hl = lv; arm.hd = 100; }
    try { BL().finLog('EXPENSE', 'ARMOR', (part === 'c' ? 'CARRIER Lv' : 'HELMET Lv') + lv + ' · ' + cs, cost); } catch (e) {}
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    pToast(LF(part === 'c' ? 'CAR UP' : 'HELM UP', lv, fmtC(cost)));
    return { ok: true, part: part, lv: lv, cost: cost };
  }
  function armRepair(i, part) {
    attachPf();
    var pf = PF(), cfg = pf.slots[i], st = ST();
    if (!cfg) return { ok: false, reason: 'slot' };
    if (!isObj(cfg.arm)) cfg.arm = defaultArm();
    var arm = cfg.arm, lv, dur;
    if (part === 'c') { lv = arm.cl; dur = arm.cd; } else { lv = arm.hl; dur = arm.hd; }
    if (dur >= 100) { pToast(L('ARM NO DMG')); return { ok: false, reason: 'full' }; }
    var cost = repairCost(part, lv, dur);
    if ((st.funds || 0) < cost) { pToast(L('LOW FUNDS')); return { ok: false, reason: 'funds' }; }
    st.funds -= cost;
    pf.stats.armorSpent = (pf.stats.armorSpent || 0) + cost;
    if (part === 'c') { arm.cd = 100; if (RT[i]) RT[i].armr = 100; } else arm.hd = 100;
    var cs = (opDef(cfg.op) || {}).callsign || ('SLOT ' + (i + 1));
    try { BL().finLog('EXPENSE', 'ARMOR', 'REPAIR ' + (part === 'c' ? 'CARRIER Lv' : 'HELMET Lv') + lv + ' · ' + cs, cost); } catch (e) {}
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    pToast(LF('ARM REPAIRED', L(part === 'c' ? 'CARRIER' : 'HELMET'), fmtC(cost)));
    return { ok: true, part: part, cost: cost };
  }

  /* ══════════════════════════════════════════════════════════
     TACTICAL STATS (badges)
     ══════════════════════════════════════════════════════════ */
  function ammoGrade(op) { /* legacy weapon-derived grade, kept for API compat */
    if (!op) return 'FMJ';
    var base = { smg: 0, carbine: 2, dmr: 3 };
    var idx = base[op.gear && op.gear.primary] || 0;
    return AMMO[clamp(idx, 0, 3)];
  }
  function slotAmmo(i) {
    var cfg = PF() && PF().slots[i];
    if (!cfg) return { g: 'FMJ', n: 0, live: 'FMJ' };
    var g = AMMO.indexOf(cfg.ammo) >= 0 ? cfg.ammo : 'FMJ';
    if (g === 'FMJ') return { g: 'FMJ', n: 0, live: 'FMJ' };
    var n = Math.max(0, cfg.rds || 0);
    return { g: g, n: n, live: n > 0 ? g : 'FMJ' };
  }
  function gearWeight(op) {
    var idx = BL().GEAR_INDEX, w = 0;
    if (!op || !op.gear) return 0;
    Object.keys(op.gear).forEach(function (slot) {
      var it = idx[op.gear[slot]]; if (it && it.item && typeof it.item.weight === 'number') w += it.item.weight;
    });
    return w;
  }
  function insured() { var st = ST(); return !!(st && st.prep && st.prep.insurance); }
  function condOf(rt) { if (rt.hp <= 15) return 'CRIT'; if (rt.bleed || rt.hp < 35) return 'BLEED'; return 'OK'; }

  /* ── 4th pass: tactical trait tags · optics / rig modules · weight ── */
  function opTag(op) {
    if (!op) return null;
    if (typeof op.tag === 'string' && TAGS[op.tag]) return op.tag;
    return TAG_ROLE[op.roleKey] || 'BREACH';
  }
  function tagMods(op) { return TAGS[opTag(op)] || TAGS.BREACH; }
  function slotOpt(i) {
    var pf = PF(), cfg = pf && pf.slots[i];
    var k = cfg && cfg.gear && cfg.gear.optics;
    return (k && OPT_DEF[k]) || OPT_DEF.NONE;
  }
  function slotRig(i) {
    var pf = PF(), cfg = pf && pf.slots[i];
    var k = cfg && cfg.gear && cfg.gear.rig;
    return (k && RIG_DEF[k]) || RIG_DEF.STANDARD;
  }
  function slotWeapon(i) {
    var pf = PF(), cfg = pf && pf.slots[i];
    var k = cfg && cfg.weapon;
    return (k && WEAPON_DEF[k]) || WEAPON_DEF.CARBINE;
  }
  function slotMuzzle(i) {
    var pf = PF(), cfg = pf && pf.slots[i];
    var k = cfg && cfg.muzzle;
    return (k && MUZZLE_DEF[k]) || MUZZLE_DEF.NONE;
  }
  /* ── 14th pass: KIT SET BONUS — pure derivation from the slot's existing kit (no save fields) ──
     RECON = NVG/THERMAL optics + LIGHT rig · JUGG = carrier CL.5+ + HEAVY rig · GHOST = SUPP muzzle + NVG/THERMAL optics */
  function slotSets(i) {
    var pf = PF(), cfg = pf && pf.slots[i];
    if (!cfg) return { recon: false, jugg: false, ghost: false, breacher: false, deadeye: false, skirmisher: false, n: 0, keys: [], move: 1, bossCh: 0, taken: 1, ow: 1, contact: 1, bossTaken: 1, wear: 1, near: 1, pen: 0, bossDmg: 1, aim: 0, rate: 1 };
    var opt = (cfg.gear && cfg.gear.optics) || 'NONE', rig = (cfg.gear && cfg.gear.rig) || 'STANDARD';
    var cl = (cfg.arm && cfg.arm.cl) || 3, mz = cfg.muzzle || 'NONE', wpn = cfg.weapon || 'CARBINE';
    var opticsOn = (opt === 'NVG' || opt === 'THERMAL');
    var recon = opticsOn && rig === 'LIGHT', jugg = cl >= 5 && rig === 'HEAVY', ghost = mz === 'SUPP' && opticsOn;
    var breacher = wpn === 'SHOTGUN' && cl >= 4;   /* 15th pass — BREACHER: shotgun + carrier CL.4+ (independent of the optics/rig sets) */
    var deadeye = wpn === 'DMR' && opticsOn;   /* 16th pass — DEADEYE: DMR + NVG/THERMAL optics (independent weapon+optics set) */
    var skirmisher = wpn === 'SMG' && rig === 'LIGHT';   /* 17th pass — SKIRMISHER: SMG + LIGHT rig (independent weapon+rig set) */
    var keys = [];
    if (recon) keys.push('RECON');
    if (jugg) keys.push('JUGG');
    if (ghost) keys.push('GHOST');
    if (breacher) keys.push('BREACHER');
    if (deadeye) keys.push('DEADEYE');
    if (skirmisher) keys.push('SKIRMISHER');
    var setMove = Math.round((recon ? SET_RECON_MOVE : 1) * (skirmisher ? SET_SKIRMISHER_MOVE : 1) * 1000) / 1000;   /* 17th pass — RECON × SKIRMISHER multiply (both need LIGHT rig) */
    return { recon: recon, jugg: jugg, ghost: ghost, breacher: breacher, deadeye: deadeye, skirmisher: skirmisher, n: keys.length, keys: keys,
      move: setMove, bossCh: recon ? SET_RECON_BOSS : 0,
      taken: jugg ? SET_JUGG_TAKEN : 1, ow: jugg ? SET_JUGG_OW : 1,
      contact: ghost ? SET_GHOST_CONTACT : 1, bossTaken: ghost ? SET_GHOST_BOSS_TAKEN : 1,
      wear: breacher ? SET_BREACHER_WEAR : 1, near: breacher ? SET_BREACHER_NEAR : 1,
      pen: deadeye ? SET_DEADEYE_PEN : 0, bossDmg: deadeye ? SET_DEADEYE_BOSS : 1, aim: deadeye ? SET_DEADEYE_AIM : 0, rate: skirmisher ? SET_SKIRMISHER_RATE : 1 };
  }
  /* ── 6th pass helpers: fire mode · spare mag · duo kit ── */
  function fireModeOf(i) {
    var cfg = PF() && PF().slots[i];
    return (cfg && cfg.fireMode === 'SINGLE') ? 'SINGLE' : 'AUTO';
  }
  function fireMods(i) {
    if (fireModeOf(i) === 'SINGLE') return { mode: 'SINGLE', pen: FIRE_PEN, taken: FIRE_TAKEN, rate: FIRE_RATE, auto: false };
    return { mode: 'AUTO', pen: 0, taken: 1, rate: 1, auto: true };
  }
  /* ── 7th pass helpers: aim streak · insurance tier · duo fire mode · boss armour class ── */
  /* 8th pass — AIM STREAK cap follows the slot weapon (CARBINE 4 · DMR 5 · SMG 2 · SHOTGUN 3) */
  function aimMaxFor(cfg) { var k = cfg && cfg.weapon; return (k && WEAPON_DEF[k] && WEAPON_DEF[k].aimMax) || AIM_MAX; }
  function aimMaxOf(i) { var cfg = PF() && PF().slots[i]; return aimMaxFor(cfg); }
  function aimStack(i) { var r = RT[i]; return r ? clamp(Math.round(r.aimStk || 0), 0, aimMaxOf(i)) : 0; }
  /* 8th pass — DRUM MAG: 30 → 45 rounds, +0.6 KG */
  function slotDrum(i) { var cfg = PF() && PF().slots[i]; return !!(cfg && cfg.drum); }
  function magSize(i) { return slotDrum(i) ? MAG_DRUM : MAG_BASE; }
  function magSizeFor(cfg) { return (cfg && cfg.drum) ? MAG_DRUM : MAG_BASE; }
  /* 9th pass — DRUM MAG × SPARE MAG: base 1.8s / 0.8s · DRUM 2.2s / 1.1s */
  function reloadTimesFor(cfg) {
    return (cfg && cfg.drum) ? { rld: DRUM_RELOAD_T, swap: DRUM_SPARE_RELOAD_T } : { rld: RELOAD_T, swap: SPARE_RELOAD_T };
  }
  function reloadTimeFor(cfg, swap) { var t = reloadTimesFor(cfg); return swap ? t.swap : t.rld; }
  function reloadTimeOf(i, swap) { var cfg = PF() && PF().slots[i]; return reloadTimeFor(cfg, swap); }
  function insTierOf() { var pf = PF(); return (pf && INS_TIER_KEYS.indexOf(pf.insTier) >= 0) ? pf.insTier : 'STD'; }
  function insTierDef(t) { return (t && INS_TIERS[t]) || INS_TIERS.STD; }
  function duoFire(op) { var i = op ? slotOfOp(op.id) : -1; return fireMods(i); }
  function duoAmmo(op) { var i = op ? slotOfOp(op.id) : -1, pf = PF(), cfg = (i >= 0 && pf) ? pf.slots[i] : null; return (cfg && cfg.ammo) || 'FMJ'; }
  function duoPen(op) {
    var i = op ? slotOfOp(op.id) : -1, pf = PF(), g = (i >= 0 && pf && pf.slots[i].ammo) || 'FMJ';
    var wp = duoWeapon(op), mz = duoMuzzle(op), fw = fireMods(i);
    return Math.max(1, (ARMOR_PEN_VAL[g] || ARMOR_PEN_VAL.FMJ) + wp.pen + mz.pen + fw.pen);
  }
  function bossArmRes(pen, cl, burnN) {
    var need = BOSS_CL[cl] || BOSS_CL[4];
    if (burnN > 0) need = Math.round(need * (1 - DUO_BURN_ARM * Math.min(2, burnN)) * 10) / 10;   /* 10th pass — INC burn degrades boss armour */
    if (pen >= need) return { res: 'PEN', need: need, mul: pen >= need * BOSS_ARM_BONUS ? BOSS_BONUS_MUL : BOSS_ARM_MUL.PEN };
    if (pen * 1.6 >= need) return { res: 'PART', need: need, mul: BOSS_ARM_MUL.PART };
    return { res: 'BLUNT', need: need, mul: BOSS_ARM_MUL.BLUNT };
  }
  function setInsTier(t) {
    attachPf();
    if (INS_TIER_KEYS.indexOf(t) < 0) return false;
    var pf = PF(); if (!pf) return false;
    if (pf.insTier === t) return true;
    pf.insTier = t; dirty = true; pfFlush(); renderAll(true);
    pToast(LF('INS TIER TOAST', L('INS T ' + t)));
    return true;
  }
  function spareOf(i) { var cfg = PF() && PF().slots[i]; return cfg ? clamp(Math.round(cfg.spare || 0), 0, SPARE_MAX) : 0; }
  function duoWeapon(op) { var i = op ? slotOfOp(op.id) : -1; return i >= 0 ? slotWeapon(i) : WEAPON_DEF.CARBINE; }
  function duoMuzzle(op) { var i = op ? slotOfOp(op.id) : -1; return i >= 0 ? slotMuzzle(i) : MUZZLE_DEF.NONE; }
  function wpnDuoDps(w) { return Math.round(w.rate * (1 + Math.max(0, w.pen) * 0.01) * 10000) / 10000; }
  function wpnDuoTaken(w) { return Math.round(w.boss * w.near * 10000) / 10000; }
  function armorPartKg(part, lv) { return part === 'c' ? (CAR_KG[lv] || 0) : (HELM_KG[lv] || 0); }
  function armorKg(arm) { var a = arm || defaultArm(); return armorPartKg('c', a.cl) + armorPartKg('h', a.hl); }
  function slotKg(i) {
    var pf = PF(), cfg = pf && pf.slots[i]; if (!cfg) return 0;
    var kg = gearWeight(opDef(cfg.op)) + armorKg(cfg.arm) + slotOpt(i).kg + slotRig(i).kg + slotWeapon(i).kg + slotMuzzle(i).kg + (cfg.drum ? DRUM_KG : 0);
    if (RT[i] && RT[i].phase === 'RAID') kg += (RT[i].lootW || 0);
    return Math.max(0, Math.round(kg * 10) / 10);
  }
  function overKg(i) { var o = Math.max(0, slotKg(i) - KG_SOFT); return slotSets(i).jugg ? o * SET_JUGG_OW : o; }   /* 14th pass — JUGG set: overweight penalty ×0.75 */
  function weightSlow(i) { return 1 - Math.min(KG_SLOW_MAX, overKg(i) * 0.02); }
  function weightHit(i) { return 1 + Math.min(KG_HIT_MAX, overKg(i) * 0.015); }
  function ammoCap(i) { return AMMO_CAP + slotRig(i).ammoCap; }
  function medCap() {
    var n = MED_MAX, pf = PF();
    if (pf) pf.slots.forEach(function (s) { var r = s.gear && RIG_DEF[s.gear.rig]; if (r && r.medMax) n += r.medMax; });
    return n;
  }
  function slotOfOp(opId) {
    var pf = PF(); if (!pf || !opId) return -1;
    for (var i = 0; i < SLOT_N; i++) if (pf.slots[i].op === opId) return i;
    return -1;
  }
  function duoOpt(op) { var i = op ? slotOfOp(op.id) : -1; return i >= 0 ? slotOpt(i) : OPT_DEF.NONE; }
  /* 15th pass — DUO STRIKE KIT SET BONUS: both party slots contribute their slotSets() (pure derived · no save fields)
     RECON → boss dmg ×(1 + 0.04·n) · JUGG → party taken ×(1 − 0.04·n) · GHOST → boss attack interval +4%·n · BREACHER → boss plate wear ×(1 + 0.08·n)
     16th pass — DEADEYE → boss dmg ×(1 + 0.05·n) (multiplied with RECON) */
  function duoSets(pair) {
    var a = pair && pair[0], b = pair && pair[1];
    var cnt = { RECON: 0, JUGG: 0, GHOST: 0, BREACHER: 0, DEADEYE: 0, SKIRMISHER: 0 };
    [a, b].forEach(function (o) {
      if (!o) return;
      var si = slotOfOp(o.id); if (si < 0) return;
      var ss = slotSets(si);
      if (ss.recon) cnt.RECON += 1;
      if (ss.jugg) cnt.JUGG += 1;
      if (ss.ghost) cnt.GHOST += 1;
      if (ss.breacher) cnt.BREACHER += 1;
      if (ss.deadeye) cnt.DEADEYE += 1;
      if (ss.skirmisher) cnt.SKIRMISHER += 1;   /* 17th pass — SKIRMISHER chip */
    });
    var r3 = function (v) { return Math.round(v * 1000) / 1000; };
    var n = cnt.RECON + cnt.JUGG + cnt.GHOST + cnt.BREACHER + cnt.DEADEYE + cnt.SKIRMISHER;
    var keys = [];
    ['RECON', 'JUGG', 'GHOST', 'BREACHER', 'DEADEYE', 'SKIRMISHER'].forEach(function (k) { if (cnt[k] > 0) keys.push(k); });
    return { cnt: cnt, n: n, keys: keys,
      dmg: r3((1 + DUO_SET_RECON_DMG * cnt.RECON) * (1 + DUO_SET_DEADEYE_DMG * cnt.DEADEYE) * (1 + DUO_SET_SKIRMISHER_DMG * cnt.SKIRMISHER)), taken: r3(1 - DUO_SET_JUGG_TAKEN * cnt.JUGG),
      jam: r3(DUO_SET_GHOST_ATK * cnt.GHOST), plate: r3(1 + DUO_SET_BREACHER_PLATE * cnt.BREACHER) };
  }
  function duoMods(pair) {
    var a = pair && pair[0], b = pair && pair[1];
    var combo = duoCombo(a, b);
    var zoneK = (PF() && PF().duo && PF().duo.zone) || 'bsn';
    var armCl = duoZone(zoneK).arm || 4, armNeed = BOSS_CL[armCl] || BOSS_CL[4];
    var ds0 = duoSets([a, b]);   /* 15th pass — no party → all-zero set bonus */
    if (!a || !b) return { combo: combo, dmg: combo.dmg, taken: combo.def, rew: combo.rew, jam: 1, dpsA: 1, dpsB: 1, defA: 1, defB: 1, wpnA: 1, wpnB: 1, wpn: 1, mz: 1, night: 1, supp: 0,
      fire: 1, fireA: 'AUTO', fireB: 'AUTO', penA: 0, penB: 0, pen: 0, armCl: armCl, arm: 'PEN', armMul: 1, armNeed: armNeed, inc: 0, burnMul: 1, burnArm: 0, sets: ds0, plateWear: 1 };
    var ta = tagMods(a), tb = tagMods(b), oa = duoOpt(a), ob = duoOpt(b);
    /* 6th pass — the slot each operative stands in carries weapon + muzzle into the night boss fight */
    var wa = duoWeapon(a), wb = duoWeapon(b), ma = duoMuzzle(a), mb = duoMuzzle(b);
    /* 7th pass — same slot fire mode: SINGLE adds pen +3 · taken ×0.92 · cadence ×0.90 */
    var fwA = duoFire(a), fwB = duoFire(b);
    var wpnA = wpnDuoDps(wa), wpnB = wpnDuoDps(wb);
    var tknA = wpnDuoTaken(wa) * ma.taken, tknB = wpnDuoTaken(wb) * mb.taken;
    var supp = (ma.k === 'SUPP' ? 1 : 0) + (mb.k === 'SUPP' ? 1 : 0);
    var dpsA = (ta.duoDps || 1) * oa.nightDmg * wpnA * fwA.rate, dpsB = (tb.duoDps || 1) * ob.nightDmg * wpnB * fwB.rate;
    var defA = (ta.duoDef || 1) * oa.taken * tknA * fwA.taken, defB = (tb.duoDef || 1) * ob.taken * tknB * fwB.taken;
    var taKey = opTag(a), tbKey = opTag(b);
    var ds = duoSets([a, b]);   /* 15th pass — KIT SET BONUS from both party slots (default kit → dmg 1 · taken 1 · jam 0 · plate 1) */
    var rewMul = 1 + ((taKey === 'MARKSMAN' || tbKey === 'MARKSMAN') ? 0.06 : 0) + ((taKey === 'JAMMER' || tbKey === 'JAMMER') ? 0.04 : 0);
    var jam = 1 + ((taKey === 'JAMMER') ? 0.10 : 0) + ((tbKey === 'JAMMER') ? 0.10 : 0) + supp * DUO_SUPP_JAM + ds.jam;
    /* 7th pass — team penetration (better operative) vs boss armour class → PEN / PART / BLUNT */
    /* 10th pass — INC ammo in the party: incendiary burn bonus (dps ×1.05 per INC slot · boss armour need −6% per INC slot) */
    var inc = (duoAmmo(a) === 'INC' ? 1 : 0) + (duoAmmo(b) === 'INC' ? 1 : 0);
    var burnMul = inc ? Math.round((1 + DUO_BURN_DPS * inc + (inc >= 2 ? DUO_INC2_BURN : 0)) * 1000) / 1000 : 1;   /* 17th pass — INC ×2 burn synergy (1.05 / 1.23) */
    var burnArm = Math.round(DUO_BURN_ARM * Math.min(2, inc) * 100) / 100;
    var penA = duoPen(a), penB = duoPen(b), penT = Math.max(penA, penB), arm = bossArmRes(penT, armCl, inc);
    return {
      combo: combo,
      dmg: combo.dmg * (dpsA + dpsB) / 2 * arm.mul * burnMul * ds.dmg,   /* 15th pass — RECON set: boss dmg ×1.04 per member */
      taken: combo.def * (defA + defB) / 2 * ds.taken,   /* 15th pass — JUGG set: party taken ×0.96 per member */
      rew: combo.rew * rewMul,
      jam: jam, dpsA: dpsA, dpsB: dpsB, defA: defA, defB: defB,
      wpnA: wpnA, wpnB: wpnB, wpn: (wpnA + wpnB) / 2, mz: (ma.taken + mb.taken) / 2,
      night: (oa.nightDmg + ob.nightDmg) / 2, supp: supp,
      fire: (fwA.rate + fwB.rate) / 2, fireA: fwA.mode, fireB: fwB.mode,
      penA: penA, penB: penB, pen: penT, armCl: armCl, arm: arm.res, armMul: arm.mul * burnMul, armNeed: arm.need,
      inc: inc, burnMul: burnMul, burnArm: burnArm,
      sets: ds, plateWear: ds.plate
    };
  }

  /* ══════════════════════════════════════════════════════════
     SIMULATION
     ══════════════════════════════════════════════════════════ */
  function pushLog(i, code) {
    var r = RT[i];
    var e = [code];
    for (var a = 2; a < arguments.length; a++) e.push(arguments[a]);
    e.push(Date.now());
    r.log.push(e); if (r.log.length > 6) r.log.shift();
    dirty = true;
  }
  function startRaid(i, keepQuiet) {
    var pf = PF(), cfg = pf.slots[i], r = RT[i];
    if (!cfg || !cfg.op) return;
    r.phase = 'RAID'; r.t = 0; r.dur = raidDur(cfg); r.exfil = false;
    r.evT = rnd(2.4, 4.2); r.lootVal = 0; r.lootW = 0; r.boss = 0; r.raidNo = (r.raidNo || 0) + 1;
    r.eArm = 0; r.eCls = 0;   /* fresh hostile plates each sortie */
    r.burnT = 0; r.burnN = 0; r.stimT = 0;   /* 10th/11th pass — fresh sortie clears any burn / STIM */
    r.armr = cfg.arm ? cfg.arm.cd : 100;
    if (!keepQuiet) { r.hp = Math.min(100, r.hp + (r.hp < 55 ? 24 + (55 - r.hp) * 0.7 : 16)); r.bleed = r.hp < 35; pushLog(i, 'L DEPLOY', regionOf(cfg.reg).name); }
    dirty = true;
  }
  /* enemy plate condition vs ammo penetration power: PEN / PART / BLUNT + plate condition loss */
  function penResolve(i, grade, boss) {
    var pf = PF(), cfg = pf.slots[i], r = RT[i], reg = regionOf(cfg.reg);
    /* fresh hostile wave = new region class; a plate stripped to 0 stays stripped */
    if (r.eCls !== reg.threat) { r.eCls = reg.threat; r.eArm = reg.threat * PLATE_U; }
    var plate = r.eArm, wp = slotWeapon(i), mz = slotMuzzle(i), fm = fireMods(i), sets = slotSets(i);   /* 16th pass — DEADEYE set */
    var aimS = fm.mode === 'SINGLE' ? clamp(r.aimStk || 0, 0, aimMaxFor(cfg)) : 0;
    var pen = Math.max(1, (ARMOR_PEN_VAL[grade] || ARMOR_PEN_VAL.FMJ) + wp.pen + mz.pen + fm.pen + (AIM_PEN + sets.aim) * aimS + sets.pen);   /* 16th pass — DEADEYE: PEN +2 · SINGLE aim +1 PEN per stack */
    var res = pen >= plate ? 'PEN' : (pen * 1.6 >= plate ? 'PART' : 'BLUNT');
    var maxPlate = reg.threat * PLATE_U;
    var hpK = (grade === 'HP' && (plate <= 0 || plate <= maxPlate * 0.5)) ? HP_BONUS : 1;   /* hollow point on a cracked plate */
    var wearK = grade === 'INC' ? INC_WEAR : 1;   /* 9th pass — incendiary burns the plate 20% faster */
    var setWear = slotSets(i).wear;   /* 15th pass — BREACHER set: enemy plate wear ×1.15 */
    r.eArm = Math.max(0, Math.round((plate - pen * (PEN_WEAR[res] * wp.wear * wearK * setWear)) * 100) / 100);
    dirty = true;
    void boss;
    return { res: res, cls: reg.threat, plate: Math.round(plate), pen: pen, mul: PEN_MUL[res], hpK: hpK, inc: grade === 'INC', wearK: wearK, code: 'L ' + res, mode: fm.mode, aim: aimS };
  }
  /* 10th pass — INC burn DoT: 3 ticks (1.0s apart) · extra plate wear · burn damage · engagement push */
  function resetBurn(r) { if (r) { r.burnT = 0; r.burnN = 0; } }
  function applyBurn(r) { if (r) { r.burnN = BURN_TICKS; r.burnT = BURN_IV; } }
  function burnTick(i) {
    var pf = PF(), cfg = pf.slots[i], r = RT[i]; if (!cfg || !r || r.phase !== 'RAID' || !(r.burnN > 0)) return 0;
    var reg = regionOf(cfg.reg), left = r.burnN;
    r.burnN = left - 1;
    if (r.eArm > 0) r.eArm = Math.max(0, Math.round((r.eArm - BURN_WEAR) * 100) / 100);   /* extra plate wear from the fire */
    var bonus = Math.round((BURN_DMG + reg.threat * BURN_DMG_T) * (r.boss > 0 ? BURN_BOSS_K : 1));   /* burn damage credit (boss contact ×1.5) */
    r.lootVal += bonus;
    r.evT = Math.max(0.15, r.evT - BURN_EVT);   /* burning target — engagement clock pushed forward */
    pushLog(i, 'L BURN', left, Math.round(r.eArm));
    dirty = true;
    return bonus;
  }
  /* operative hit: helmet meets head hits, carrier meets body hits; durability wears, 0 = no cover */
  function hitSlot(i, dmg, forceHead) {
    var pf = PF(), cfg = pf.slots[i], r = RT[i];
    var arm = (cfg && cfg.arm) || defaultArm();
    if (r.painT > 0) dmg *= 0.8;   /* PAIN — keeps fighting at low HP */
    if (r.stimT > 0) dmg *= STIM_TAKEN;   /* 11th pass — STIM trade-off: damage taken ×1.08 */
    var head = forceHead === undefined ? Math.random() < HEAD_CH : !!forceHead;
    var hpDmg;
    if (head) {
      if (arm.hd > 0) {
        hpDmg = dmg * (1 - HELM_MIT[arm.hl]);
        arm.hd = Math.max(0, arm.hd - dmg * DUR_WEAR);
        if (arm.hd <= 0) pushLog(i, 'L HELMBRK');
      } else hpDmg = dmg;
    } else {
      if (arm.cd > 0) {
        hpDmg = dmg * (1 - CAR_MIT[arm.cl]);
        arm.cd = Math.max(0, arm.cd - dmg * DUR_WEAR);
        if (arm.cd <= 0) pushLog(i, 'L ARMORBRK');
      } else hpDmg = dmg;
    }
    r.armr = arm.cd;
    r.hp = Math.max(0, r.hp - hpDmg);
    if (r.hp < 35 && r.hp > 0 && !(r.painT > 0) && !(r.tqT > 0)) r.bleed = true;
    dirty = true;
  }
  /* ── 6th pass: INSURANCE RECOVERY — DOWN drops the kit into pf.insQueue ── */
  function kitSnapshot(cfg) {
    var arm = (cfg && cfg.arm) || defaultArm(), g = (cfg && cfg.gear) || defaultGear();
    return { weapon: (cfg && cfg.weapon) || 'CARBINE', muzzle: (cfg && cfg.muzzle) || 'NONE', optics: g.optics || 'NONE', rig: g.rig || 'STANDARD', drum: !!(cfg && cfg.drum), cl: arm.cl, hl: arm.hl, cd: Math.round(arm.cd), hd: Math.round(arm.hd) };
  }
  function kitBase(k) {
    return !!k && k.weapon === 'CARBINE' && k.muzzle === 'NONE' && k.optics === 'NONE' && k.rig === 'STANDARD' && !k.drum && k.cl === 3 && k.hl === 1;
  }
  function kitValue(k) {
    if (!k) return 0;
    var wp = WEAPON_DEF[k.weapon] || WEAPON_DEF.CARBINE, mz = MUZZLE_DEF[k.muzzle] || MUZZLE_DEF.NONE;
    var op = OPT_DEF[k.optics] || OPT_DEF.NONE, rg = RIG_DEF[k.rig] || RIG_DEF.STANDARD;
    return (wp.cost || 0) + (mz.cost || 0) + (op.cost || 0) + (rg.cost || 0) + (k.drum ? DRUM_COST : 0) + (CAR_COST[k.cl] || 0) + (HELM_COST[k.hl] || 0);
  }
  function kitReset(cfg) {
    if (!cfg) return;
    cfg.weapon = 'CARBINE'; cfg.muzzle = 'NONE'; cfg.drum = false;
    if (!isObj(cfg.gear)) cfg.gear = defaultGear();
    cfg.gear.optics = 'NONE'; cfg.gear.rig = 'STANDARD';
    cfg.arm = defaultArm();
  }
  function kitText(k) {
    if (!k) return '';
    var out = [];
    if (k.weapon !== 'CARBINE') out.push(L('W ' + k.weapon));
    if (k.muzzle === 'SUPP') out.push(L('MZ SUPP'));
    if (k.optics !== 'NONE') out.push(L('OPT ' + k.optics));
    if (k.rig !== 'STANDARD') out.push(L('GS ' + k.rig));
    if (k.drum) out.push(L('DRUM MAG'));
    if (k.cl > 3) out.push(L('CARRIER') + ' Lv' + k.cl);
    if (k.hl > 1) out.push(L('HELMET') + ' Lv' + k.hl);
    return out.length ? out.join(' · ') : L('BASE KIT');
  }
  function insEnqueue(slot, cfg, kit) {
    var pf = PF(), st = ST();
    if (!Array.isArray(pf.insQueue)) pf.insQueue = [];
    var q = pf.insQueue, now = Date.now();
    if (q.length >= INS_CAP) {
      var drop = -1;
      for (var a = 0; a < q.length; a++) if (q[a].state === 'LOST' || q[a].state === 'CLAIMED') { drop = a; break; }
      if (drop < 0) drop = 0;
      q.splice(drop, 1);
    }
    var cs = (opDef(cfg && cfg.op) || {}).callsign || ('SLOT ' + (slot + 1));
    /* 7th pass — PREM registration charges the fee up front; short funds fall back to STD */
    var tier = 'STD', fell = false;
    if (insTierOf() === 'PREM') {
      var fee = INS_TIERS.PREM.fee;
      if (st && (st.funds || 0) >= fee) {
        st.funds -= fee;
        pf.stats.insPrem = (pf.stats.insPrem || 0) + 1;
        pf.stats.insFees = (pf.stats.insFees || 0) + fee;
        try { BL().finLog('EXPENSE', 'INSURANCE', 'INS PREM FEE · ' + cs, fee); } catch (err) {}
        tier = 'PREM';
      } else fell = true;
    }
    var td = insTierDef(tier);
    var dur = Math.round(rnd(td.minT, td.maxT));
    var e = { id: 'INS-' + now.toString(36) + '-' + slot, slot: slot, cs: cs, kit: kit, at: now, dur: dur, due: now + dur * 1000, state: 'PENDING', done: 0, val: kitValue(kit), tier: tier };
    q.push(e);
    pf.stats.insQueued = (pf.stats.insQueued || 0) + 1;
    if (tier === 'PREM') pushLog(slot, 'L INSPREM');
    if (fell) pushLog(slot, 'L INSFB');
    if (tier === 'PREM' || fell) { try { refreshApp(); } catch (err2) {} }
    dirty = true;
    return e;
  }
  function insCounts() {
    var pf = PF(), p = 0, r = 0;
    if (pf && Array.isArray(pf.insQueue)) pf.insQueue.forEach(function (e) { if (e.state === 'PENDING') p++; else if (e.state === 'RECOVERED') r++; });
    return { pending: p, ready: r, total: p + r };
  }
  function insHistPush(e, state, extra) {
    var pf = PF(); if (!pf) return null;
    if (!Array.isArray(pf.insHist)) pf.insHist = [];
    var h = { eid: e.id, cs: e.cs, slot: e.slot, tier: INS_TIER_KEYS.indexOf(e.tier) >= 0 ? e.tier : 'STD', state: state, at: Date.now(), val: e.val || 0, payout: 0, parts: 0, restored: false };
    if (extra) { h.payout = extra.payout || 0; h.parts = extra.parts || 0; h.restored = !!extra.restored; }
    pf.insHist.push(h);
    while (pf.insHist.length > INS_HIST_CAP) pf.insHist.shift();
    dirty = true;
    return h;
  }
  function insTick(roll) {
    var pf = PF(); if (!pf || !Array.isArray(pf.insQueue) || !pf.insQueue.length) return false;
    var now = Date.now(), ch = false, q = pf.insQueue;
    for (var k = q.length - 1; k >= 0; k--) {
      var d = q[k];
      if ((d.state === 'CLAIMED' || d.state === 'LOST') && d.done && now - d.done > INS_KEEP_MS) { q.splice(k, 1); ch = true; }
    }
    for (var j = 0; j < q.length; j++) {
      var x = q[j];
      if (x.state !== 'PENDING' || now < x.due) continue;
      var rv = (typeof roll === 'function') ? roll(x) : Math.random();
      var td = insTierDef(x.tier);
      if (rv < td.chance) { x.state = 'RECOVERED'; pushLog(x.slot, 'L INSREC'); insHistPush(x, 'RECOVERED', null); }
      else { x.state = 'LOST'; pf.stats.insLost = (pf.stats.insLost || 0) + 1; pushLog(x.slot, 'L INSLOST'); insHistPush(x, 'LOST', null); }
      x.done = now; ch = true;
    }
    if (ch) dirty = true;
    return ch;
  }
  function insClaim(id) {
    attachPf();
    var pf = PF(), st = ST(), e = null, q = (pf && pf.insQueue) || [];
    for (var z = 0; z < q.length; z++) if (q[z].id === id) e = q[z];
    if (!e || e.state !== 'RECOVERED') { pToast(L('INS NOT READY')); return { ok: false, reason: 'state' }; }
    var i = clamp(e.slot, 0, SLOT_N - 1), cfg = pf.slots[i], kk = e.kit;
    var out = { ok: true, restored: false, credits: 0, parts: 0, slot: i, id: e.id };
    if (kitBase(kitSnapshot(cfg))) {
      cfg.weapon = WEAPON_DEF[kk.weapon] ? kk.weapon : 'CARBINE';
      cfg.muzzle = MUZZLE_DEF[kk.muzzle] ? kk.muzzle : 'NONE';
      cfg.gear = { optics: OPT_DEF[kk.optics] ? kk.optics : 'NONE', rig: RIG_DEF[kk.rig] ? kk.rig : 'STANDARD' };
      cfg.arm = { cl: CAR_LV.indexOf(kk.cl) >= 0 ? kk.cl : 3, cd: 100, hl: HELM_LV.indexOf(kk.hl) >= 0 ? kk.hl : 1, hd: 100 };
      cfg.drum = !!kk.drum;
      if (RT[i]) { RT[i].armr = cfg.arm.cd; if (RT[i].rldT <= 0) RT[i].mag = magSize(i); }
      out.restored = true;
      pushLog(i, 'L INSCLAIM');
    } else {
      var td = insTierDef(e.tier);
      var credits = Math.round((e.val || 0) * td.payout), parts = td.parts;
      st.funds += credits; st.parts = (st.parts || 0) + parts;
      out.credits = credits; out.parts = parts;
      try { BL().finLog('INCOME', 'INSURANCE', 'INS CLAIM · ' + e.cs + ' · KIT VALUE', credits); } catch (err) {}
      pushLog(i, 'L INSPAY');
    }
    e.state = 'CLAIMED'; e.done = Date.now();
    /* 7th pass — settle the matching history record (RECOVERED → CLAIMED with the outcome) */
    var hs = Array.isArray(pf.insHist) ? pf.insHist : (pf.insHist = []), hi = -1;
    for (var hz = hs.length - 1; hz >= 0; hz--) if (hs[hz].eid === e.id && hs[hz].state === 'RECOVERED') { hi = hz; break; }
    if (hi >= 0) { hs[hi].state = 'CLAIMED'; hs[hi].at = Date.now(); hs[hi].payout = out.credits; hs[hi].parts = out.parts; hs[hi].restored = out.restored; }
    else insHistPush(e, 'CLAIMED', { payout: out.credits, parts: out.parts, restored: out.restored });
    pf.stats.insClaims = (pf.stats.insClaims || 0) + 1;
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    if (out.restored) pToast(LF('INS CLAIM OK', e.cs)); else pToast(LF('INS PAY', e.cs, fmtC(out.credits), out.parts));
    return out;
  }
  function downSlot(i) {
    var pf = PF(), cfg = pf.slots[i], r = RT[i];
    var kit = kitSnapshot(cfg);
    var carried = !kitBase(kit);   /* base issue kit is replaced for free — only upgraded kits are lost */
    r.phase = 'DOWN'; r.hp = 0; r.bleed = false; r.exfil = false; r.aimStk = 0; r.stimT = 0; resetBurn(r);
    r.downT = insured() ? 15 : 30; r.lootVal = 0; r.lootW = 0;
    pf.stats.downs = (pf.stats.downs || 0) + 1;
    pushLog(i, 'L DOWN');
    if (carried) {
      kitReset(cfg);   /* the kit drops with the operative */
      if (RT[i] && RT[i].mag > MAG_BASE) RT[i].mag = MAG_BASE;
      if (insured()) { insEnqueue(i, cfg, kit); pushLog(i, 'L INSQ'); }
      else { pf.stats.insLost = (pf.stats.insLost || 0) + 1; pushLog(i, 'L INSUNINS'); }
    }
    dirty = true;
    renderAll(true);
  }
  function startReload(i) {
    var r = RT[i]; if (!r || r.rldT > 0) return false;
    var cfg = PF() && PF().slots[i];
    r.aimStk = 0;   /* reloading breaks the aim streak */
    var swap = !!(cfg && (cfg.spare || 0) > 0);   /* spare magazine → fast swap (0.8s base · 1.1s DRUM) */
    if (swap) cfg.spare = cfg.spare - 1;
    r.rldT = reloadTimeFor(cfg, swap);
    pushLog(i, swap ? 'L MAGSWAP' : 'L RELOAD', r.rldT.toFixed(1));
    dirty = true;
    return true;
  }
  function spendRound(i) {
    /* one round per combat contact; empty magazine → RELOAD cooldown; special grade dry → FMJ fallback */
    var pf = PF(), cfg = pf.slots[i], r = RT[i];
    if (!cfg) return 'FMJ';
    if (typeof r.mag !== 'number' || !isFinite(r.mag)) r.mag = magSize(i);
    if (cfg.ammo === 'FMJ') {
      r.mag -= 1;
      if (r.mag <= 0) { r.mag = 0; startReload(i); }
      dirty = true;
      return 'FMJ';
    }
    if ((cfg.rds || 0) <= 0) { cfg.ammo = 'FMJ'; cfg.rds = 0; r.mag = 0; startReload(i); return 'FMJ'; }
    var g = cfg.ammo;
    cfg.rds -= 1; r.mag -= 1;
    if (cfg.rds <= 0) { cfg.rds = 0; cfg.ammo = 'FMJ'; r.mag = 0; startReload(i); }
    else if (r.mag <= 0) { r.mag = 0; startReload(i); }
    dirty = true;
    return g;
  }
  function eventAt(i) {
    var pf = PF(), cfg = pf.slots[i], r = RT[i], reg = regionOf(cfg.reg), op = opDef(cfg.op);
    var ai = cfg.ai, orders = pf.orders;
    var sa = slotAmmo(i);
    var tm = tagMods(op), od = slotOpt(i), wp = slotWeapon(i), mz = slotMuzzle(i), fm = fireMods(i), sets = slotSets(i);   /* 14th pass — KIT SET BONUS */
    var dmgMul = (ai.target === 'NEAR' ? 0.85 : 1) * (ai.engage === 'CLEAR' ? 0.9 : 1) * (ai.engage === 'BOSS' ? 1.12 : 1);
    var aMax = aimMaxFor(cfg);
    var aimS = fm.auto ? 0 : clamp(r.aimStk || 0, 0, aMax);
    if (fm.auto && r.aimStk) r.aimStk = 0;   /* AUTO clears the aim streak */
    var pre = (tm.dmgTaken || 1) * od.taken * weightHit(i) * mz.taken * fm.taken * sets.taken * (1 - AIM_TAKEN * aimS);   /* BREACH plate · optics pre-empt · overload · suppressor · SINGLE aim · JUGG set ×0.94 */
    var nearMul = ai.target === 'NEAR' ? wp.near * sets.near : 1;   /* SMG / SHOTGUN close-range edge · 15th pass BREACHER set ×0.92 */
    var roll = Math.random();
    var bossCh = 0.05 + (ai.engage === 'BOSS' ? 0.05 : 0) + (orders.SEARCH ? 0.03 : 0) + (ai.route === 'SWEEP' ? 0.02 : 0) + (tm.bossCh || 0) + (od.bossCh || 0) + mz.bossCh + sets.bossCh;   /* 14th pass — RECON set: boss contact +2% */
    var lootMul = reg.loot * (ai.route === 'SWEEP' ? 1.25 : 1) * (orders.SUPPLY ? 1.25 : 1) * (orders.PLUNDER ? 1.1 : 1) * (ai.target === 'RANK' ? 1.08 : 1) * (tm.loot || 1);

    if (roll < bossCh) {
      /* boss contact */
      if (ai.engage === 'BOSS' || Math.random() < 0.35 + (ai.target === 'RANK' ? 0.15 : 0)) {
        var used = spendRound(i);
        var pr = penResolve(i, used);
        var incK = used === 'INC' ? INC_SPEED : 1;   /* 9th pass — incendiary combat speed */
        var bd = (4.8 + reg.threat * 1.75) * rnd(0.75, 1.25) * pr.mul * dmgMul * pre * nearMul * wp.boss * sets.bossTaken * incK / (pr.hpK || 1);   /* 14th pass — GHOST set: boss taken ×0.95 */
        hitSlot(i, bd);
        if (r.hp <= 0) { downSlot(i); return; }
        if (pr.inc) applyBurn(r);   /* 10th pass — INC hit ignites the target */
        r.boss = (r.boss || 0) + 1;
        var bonus = Math.round((900 + reg.threat * 520) * lootMul * (tm.bossLoot || 1) * (od.bossLoot || 1) * sets.bossDmg * rnd(0.85, 1.2));   /* 16th pass — DEADEYE: boss dmg ×1.08 */
        r.lootVal += bonus; r.lootW += rnd(0.8, 1.6);
        pushLog(i, pr.code, Math.round(r.hp), Math.round(r.armr));
        pushLog(i, 'L BOSSK', fmtC(bonus));
        if (!fm.auto) r.aimStk = clamp(aimS + 1, 0, aMax);
      } else {
        pushLog(i, 'L BOSSA');
      }
      return;
    }
    var ffW = (tm.firefight || 0.42) * wp.ff * mz.ff * sets.contact;   /* JAMMER / suppressor suppress contacts · 14th pass GHOST set ×0.90 */
    if (roll < bossCh + ffW) {
      /* firefight contact */
      var used2 = spendRound(i);
      var pr2 = penResolve(i, used2);
      if (wp.rounds > 1 && fm.auto && r.rldT <= 0) spendRound(i);   /* SMG burst — AUTO only; SINGLE fires one aimed round */
      var incK2 = used2 === 'INC' ? INC_SPEED : 1;   /* 9th pass — incendiary combat speed */
      var dmg = (2.4 + reg.threat * 1.05) * rnd(0.7, 1.3) * pr2.mul * dmgMul * pre * nearMul * incK2 / (pr2.hpK || 1);
      hitSlot(i, dmg);
      if (r.hp <= 0) { downSlot(i); return; }
      if (pr2.inc) applyBurn(r);   /* 10th pass — INC hit ignites the target */
      pushLog(i, pr2.code, Math.round(r.hp), Math.round(r.armr));
      if (!fm.auto) r.aimStk = clamp(aimS + 1, 0, aMax);
      return;
    }
    if (roll < bossCh + ffW + 0.38) {
      /* cache / loot */
      var val = Math.round((260 + reg.threat * 190 + Math.random() * 240) * lootMul);
      var kg = Math.round(rnd(0.4, 1.1) * 10) / 10;
      r.lootVal += val; r.lootW = Math.round((r.lootW + kg) * 10) / 10;
      pushLog(i, 'L CACHE', kg.toFixed(1));
      return;
    }
    pushLog(i, 'L CLEAR');
  }
  function rollGear(reg, orders, boss, rng) {
    var pool = [
      { id: 'p9', w: 10 }, { id: 'raptor', w: 7 }, { id: 'mono', w: 7 }, { id: 'nvg', w: 8 },
      { id: 'medkit', w: 10 }, { id: 'breach', w: 6 }, { id: 'jammer', w: 6 }, { id: 'drone', w: 5 },
      { id: 'liner', w: 7 }, { id: 'plate', w: 6 }, { id: 'med', w: 5 }, { id: 'assault', w: 5 },
      { id: 'smg', w: 4 }, { id: 'carbine', w: 4 }, { id: 'dmr', w: 2 }, { id: 'bulwark', w: 2 }
    ];
    var highBias = (orders.PLUNDER ? 1 : 0) + (orders.SEARCH ? 1 : 0) + (boss ? 1 : 0);
    var tot = 0;
    var weighted = pool.map(function (p) {
      var lowTier = (p.id === 'dmr' || p.id === 'bulwark' || p.id === 'carbine' || p.id === 'smg' || p.id === 'plate');
      var w = p.w * (highTier(p.id) ? (1 + highBias * 0.55 + (reg.threat - 1) * 0.12) : 1);
      tot += w; return { id: p.id, w: w };
    });
    function highTier(id) { return id === 'dmr' || id === 'bulwark' || id === 'carbine' || id === 'smg' || id === 'plate' || id === 'raptor' || id === 'nvg'; }
    var t = rng() * tot;
    for (var i = 0; i < weighted.length; i++) { t -= weighted[i].w; if (t <= 0) return weighted[i].id; }
    return 'p9';
  }
  function completeRaid(i, ctx) {
    var pf = PF(), cfg = pf.slots[i], r = RT[i], reg = regionOf(cfg.reg), orders = pf.orders;
    var full = pf.boxes.length >= BOX_CAP;
    var xp = Math.round((8 + reg.threat * 3) * (orders.DRILL ? 1.3 : 1) * (cfg.ai.route === 'SWEEP' ? 1.15 : 1));
    if (!full) {
      var credits = Math.round((r.lootVal + 220 + reg.threat * 160) * (1 + (pf.lv - 1) * 0.02));
      var parts = Math.round(2 + reg.threat * 1.5 + Math.random() * 3) + (orders.SEARCH ? 5 : 0) + (r.boss || 0) * 3;
      var gch = 0.08 + reg.threat * 0.03 + (orders.PLUNDER ? 0.16 : 0) + (cfg.ai.route === 'SWEEP' ? 0.04 : 0) + (r.boss || 0) * 0.10 + (orders.SEARCH ? 0.05 : 0);
      var gear = null;
      if (Math.random() < gch) gear = rollGear(reg, orders, r.boss || 0, Math.random);
      var rarity = gear ? ((gear === 'dmr' || gear === 'bulwark' || gear === 'carbine' || gear === 'nvg') ? 2 : 1) : 0;
      /* EPIC upgrade roll — threat, boss contacts, PLUNDER and CMD LV help */
      var epicCh = 0.03 + reg.threat * 0.012 + ((r.boss || 0) > 0 ? 0.05 : 0) + (orders.PLUNDER ? 0.04 : 0) + (pf.lv - 1) * 0.004;
      if (Math.random() < epicCh) rarity = 2;
      pf.boxes.push({ rg: reg.k, c: credits, x: xp, p: parts, g: gear, r: rarity, t: BOX_GRADES[rarity], b: (r.boss || 0) > 0 ? 1 : 0 });
      if (rarity === 2) weekProgress('epic', 1);
      pushLog(i, 'L BOX');
    } else {
      pushLog(i, 'L FULL');
    }
    pf.stats.raids = (pf.stats.raids || 0) + 1;
    bountyProgress('RAIDS', 1);
    if (r.boss) bountyProgress('BOSS', r.boss);
    bountyProgress('EXFIL', 1);
    ddProgress('RAIDS', cfg.reg, reg.threat, 1);
    if (r.boss) ddProgress('BOSS', cfg.reg, reg.threat, r.boss);
    if (r.bleed) weekProgress('bleed', 1);
    addXp(Math.round(3 + reg.threat));
    dirty = true;
    if (!persist) attachPf();
    if (cfg.ai.repeat) startRaid(i, false);
    else { r.phase = 'IDLE'; cfg.on = false; resetBurn(r); r.stimT = 0; pushLog(i, 'L IDLE'); }
    if (ctx) ctx.dirty = true;
  }
  function simSlot(i, dt, ctx) {
    var pf = PF(), cfg = pf.slots[i], r = RT[i];
    if (!cfg || !r) return;
    if (r.medCd > 0) r.medCd = Math.max(0, r.medCd - dt);
    if (r.painT > 0) r.painT = Math.max(0, r.painT - dt);
    if (r.tqT > 0) r.tqT = Math.max(0, r.tqT - dt);
    if (r.stimT > 0) r.stimT = Math.max(0, r.stimT - dt);   /* 11th pass — STIM buff timer */
    if (!cfg.op) return;
    if (r.phase === 'DOWN') {
      r.downT -= dt;
      if (r.downT <= 0) {
        r.hp = 65; r.armr = cfg.arm ? cfg.arm.cd : 100; r.bleed = false;
        if (cfg.on && cfg.ai.repeat) { startRaid(i, true); pushLog(i, 'L RECOVER'); }
        else { r.phase = 'IDLE'; cfg.on = false; pushLog(i, 'L RECOVER'); }
        dirty = true;
      }
      return;
    }
    if (!cfg.on) return;
    if (r.phase === 'IDLE') startRaid(i, false);
    if (r.phase !== 'RAID') return;
    var tm = tagMods(opDef(cfg.op)), rg = slotRig(i), wp = slotWeapon(i), sets = slotSets(i);   /* 14th pass — KIT SET BONUS */
    var exfilLeg = r.exfil || r.t >= r.dur * 0.78;
    var sp = (r.boostT > 0 ? 1.5 : 1) * (r.stimT > 0 ? STIM_MOVE : 1) * (exfilLeg ? rg.exfil * weightSlow(i) : rg.move) * sets.move;   /* 11th pass — STIM move/exfil ×1.12 · 14th pass RECON set move/exfil ×1.06 · 17th pass SKIRMISHER ×1.05 */
    if (r.boostT > 0) r.boostT = Math.max(0, r.boostT - dt);
    r.t += dt * sp;
    if (r.bleed && !(r.painT > 0)) { r.hp -= dt * 0.55 * (tm.bleedMul || 1); if (r.hp <= 0) { downSlot(i); return; } }   /* PAIN holds the line at low HP */
    if (r.burnN > 0) {
      /* 10th pass — INC burn ticks (deterministic 1.0s interval) */
      r.burnT -= dt;
      var bg = 0;
      while (r.burnN > 0 && r.burnT <= 0 && bg < 4) {
        bg++;
        burnTick(i);
        if (r.phase !== 'RAID') return;
        r.burnT = r.burnN > 0 ? r.burnT + BURN_IV : 0;
      }
    }
    if (r.rldT > 0) {
      /* RELOAD cooldown — fire held until the fresh magazine is seated */
      r.rldT = Math.max(0, r.rldT - dt);
      if (r.rldT <= 0) { r.rldT = 0; r.mag = magSize(i); pushLog(i, 'L RLDOK'); dirty = true; }
    } else {
      r.evT -= dt * sp * wp.rate * fireMods(i).rate * sets.rate * (r.stimT > 0 ? STIM_RATE : 1);   /* cadence: weapon rate × fire mode (SINGLE −10%) × 17th-pass SKIRMISHER rate ×1.06 × STIM ×1.18 */
      var guard = 0;
      while (r.evT <= 0 && r.phase === 'RAID' && guard < 3) {
        guard++;
        r.evT += rnd(4.0, 6.6);
        eventAt(i);
        if (r.phase !== 'RAID') return;
        if (r.rldT > 0) break;
      }
    }
    var th = cfg.ai.retreat;
    if (th && r.hp <= th && !r.exfil && r.t < r.dur * 0.78) {
      r.exfil = true; r.t = Math.max(r.t, r.dur * 0.78);
      pushLog(i, 'L RETREAT');
    }
    if (r.t >= r.dur) completeRaid(i, ctx);
  }
  function simulate(elapsed, ctx) {
    if (!(elapsed > 0)) return;
    duoSim(elapsed);
    var left = elapsed;
    var stepMax = ctx && ctx.adjt ? 2 : 1;
    var total = 0;
    while (left > 0 && total < 4000) {
      var step = Math.min(left, stepMax);
      for (var i = 0; i < SLOT_N; i++) simSlot(i, step, ctx);
      left -= step; total++;
    }
  }
  function advance(sec) {
    attachPf();
    ensurePfRef();
    var ctx = { dirty: true };
    simulate(sec, ctx);
    pfFlush(); refreshApp(); renderAll(true);
    return { boxes: PF().boxes.length, raids: PF().stats.raids };
  }

  /* offline / background catch-up (cap 2h) */
  function offlineCatchUp() {
    var pf = PF();
    var elapsed = (Date.now() - (pf.rtTs || Date.now())) / 1000;
    elapsed = clamp(elapsed, 0, 7200);
    /* a quick reload (< 20s) keeps the restored snapshot byte-identical; longer gaps catch up */
    if (elapsed < 20) return 0;
    var ctx = { dirty: true };
    simulate(elapsed, ctx);
    return elapsed;
  }

  /* ══════════════════════════════════════════════════════════
     ACTIONS
     ══════════════════════════════════════════════════════════ */
  function ensurePfRef() {
    if (!isObj(pfStore) || pfStore.v !== PF_VER) { ensurePf(); ensureBounty(); ensureDeadDrop(); ensureWeek(); bootRuntime(); lastRosterSig = ''; bountySig = ''; }
  }

  function setRegion(i, regKey) {
    attachPf();
    var pf = PF(), cfg = pf.slots[i]; if (!cfg || !regionOf(regKey) || regionOf(regKey).k !== regKey) return false;
    if (cfg.reg === regKey) return false;
    cfg.reg = regKey;
    if (RT[i].phase === 'RAID') { RT[i].t = 0; RT[i].dur = raidDur(cfg); RT[i].evT = rnd(2.4, 4.2); RT[i].lootVal = 0; RT[i].lootW = 0; resetBurn(RT[i]); }
    dirty = true; pfFlush(); renderAll(true);
    return true;
  }
  function setOperative(i, opId) {
    attachPf();
    var pf = PF(), st = ST(), cfg = pf.slots[i]; if (!cfg) return false;
    if (!opId) { cfg.op = null; cfg.on = false; RT[i].phase = 'IDLE'; dirty = true; pfFlush(); renderAll(true); return true; }
    var op = opDef(opId); if (!op || op.hired === false) return false;
    /* swap when the operative is already in another slot */
    for (var j = 0; j < SLOT_N; j++) { if (j !== i && pf.slots[j].op === opId) { pf.slots[j].op = cfg.op; if (pf.slots[j].op) { RT[j] = freshRt(pf.slots[j]); if (pf.slots[j].on) startRaid(j, true); } } }
    cfg.op = opId; RT[i] = freshRt(cfg); if (cfg.on) startRaid(i, true);
    dirty = true; pfFlush(); renderAll(true);
    return true;
  }
  function toggleDispatch(i) {
    attachPf();
    var pf = PF(), cfg = pf.slots[i]; if (!cfg) return false;
    if (!cfg.op) { pToast(L('NEED OPERATIVE')); return false; }
    cfg.on = !cfg.on;
    if (cfg.on) { startRaid(i, true); RT[i].phase = 'RAID'; if (RT[i].hp <= 0) { RT[i].hp = 35; RT[i].armr = cfg.arm ? cfg.arm.cd : 100; RT[i].bleed = false; } }
    else { RT[i].phase = 'IDLE'; resetBurn(RT[i]); RT[i].stimT = 0; pushLog(i, 'L IDLE'); }
    dirty = true; pfFlush(); renderAll(true);
    if (cfg.on) pToast(LF('DISPATCHED', (opDef(cfg.op) || {}).callsign || cfg.op, L(regionOf(cfg.reg).name)));
    else pToast(LF('RECALLED', (opDef(cfg.op) || {}).callsign || cfg.op));
    return true;
  }
  function setAI(i, key, val) {
    attachPf();
    var pf = PF(), cfg = pf.slots[i]; if (!cfg) return false;
    if (key === 'route') { if (['SHORT', 'SWEEP'].indexOf(val) < 0) return false; cfg.ai.route = val; if (RT[i].phase === 'RAID' && RT[i].t < RT[i].dur * 0.6) RT[i].dur = raidDur(cfg); }
    else if (key === 'engage') { if (['BOSS', 'CLEAR'].indexOf(val) < 0) return false; cfg.ai.engage = val; }
    else if (key === 'target') { if (['RANK', 'NEAR'].indexOf(val) < 0) return false; cfg.ai.target = val; }
    else if (key === 'retreat') { var n = +val; if ([0, 30, 50].indexOf(n) < 0) return false; cfg.ai.retreat = n; }
    else if (key === 'repeat') { cfg.ai.repeat = (val === true || val === 'ON' || val === 1); }
    else return false;
    dirty = true; pfFlush(); renderAll(true);
    return true;
  }
  function toggleOrder(k) {
    attachPf();
    var pf = PF(); if (ORDER_KEYS.indexOf(k) < 0) return false;
    if (!pf.orders[k]) {
      if (!spendCR(ORDER_COST)) { pToast(L('NOT ENOUGH CR')); return false; }
      pf.orders[k] = true; pToast(LF('ORDER ON', L(k), ORDER_COST));
    } else { pf.orders[k] = false; pToast(LF('ORDER OFF', L(k))); }
    dirty = true; pfFlush(); renderAll(true);
    return true;
  }
  function medkit(i) {
    attachPf();
    var r = RT[i], cfg = PF().slots[i];
    if (!r || r.phase !== 'RAID') return false;
    if (r.medCd > 0) { pToast(L('MEDKIT CD')); return false; }
    if (r.hp >= 100 && !r.bleed) { pToast(L('MEDKIT NA')); return false; }
    var heal = 35 + (tagMods(opDef(cfg.op)).medBonus || 0);
    r.hp = Math.min(100, r.hp + heal); r.bleed = false; r.medCd = MEDKIT_CD;
    pushLog(i, 'L MEDKIT', heal); dirty = true; pfFlush(); renderAll(true);
    pToast(LF('MEDKIT USED', heal));
    return true;
  }
  function exfilNow(i) {
    attachPf();
    var r = RT[i], cfg = PF().slots[i];
    if (!r || r.phase !== 'RAID') return false;
    r.t = r.dur;
    completeRaid(i, null);
    pToast(L('EXFIL ORDERED'));
    pfFlush(); renderAll(true);
    return true;
  }
  function boost(i) {
    attachPf();
    var r = RT[i], cfg = PF().slots[i];
    if (!r || r.phase !== 'RAID') return false;
    if (!spendCR(BOOST_COST)) { pToast(L('NOT ENOUGH CR')); return false; }
    r.boostT = 30; r.hp = Math.min(100, r.hp + 20);
    pushLog(i, 'L BOOST'); dirty = true; pfFlush(); renderAll(true);
    pToast(LF('BOOST USED', BOOST_COST));
    return true;
  }
  function claimAll() {
    attachPf();
    var pf = PF(), st = ST();
    if (!pf.boxes || !pf.boxes.length) { pToast(L('NO BOXES')); return { ok: false, n: 0 }; }
    var c = 0, x = 0, p = 0, gears = [];
    var gc = { COMMON: 0, RARE: 0, EPIC: 0 };
    pf.boxes.forEach(function (b) { c += b.c || 0; x += b.x || 0; p += b.p || 0; if (b.g) gears.push(b.g); gc[boxGrade(b)] += 1; });
    var epicBoxes = pf.boxes.filter(function (b) { return boxGrade(b) === 'EPIC'; });
    var n = pf.boxes.length;
    pf.boxes = [];
    st.funds += c;
    st.parts = (st.parts || 0) + p;
    var free = 0; try { free = BL().storageFree(); } catch (e) { free = 0; }
    var got = [];
    gears.forEach(function (g) { if (free > 0) { st.inventory[g] = (st.inventory[g] || 0) + 1; free -= 1; got.push(g); } else { st.parts += 6; p += 6; } });
    if (c > 0) { try { BL().finLog('INCOME', 'LOOT', 'AUTO RAID · ' + n + ' LOOT BOXES', c); } catch (e) {} }
    addXp(x);
    pf.stats.claimed = (pf.stats.claimed || 0) + n;
    pf.stats.boxes = (pf.stats.boxes || 0) + n;
    bountyProgress('BOXES', n); bountyProgress('LOOT', c);
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    pToast(LF('CLAIMED!', n, gc.COMMON, gc.RARE, gc.EPIC, fmtC(c), x, p));
    if (epicBoxes.length) showCrate(epicBoxes);
    return { ok: true, n: n, credits: c, xp: x, parts: p, gears: got, grades: gc, crate: epicBoxes.length };
  }

  /* ══════════════════════════════════════════════════════════
     AMMO GRADE (per slot) · FIELD MEDICINE · SUPPLY
     ══════════════════════════════════════════════════════════ */
  function buyAmmo(i, grade) {
    attachPf();
    var pf = PF(), cfg = pf.slots[i], st = ST(); if (!cfg) return { ok: false, reason: 'slot' };
    if (AMMO.indexOf(grade) < 0 || grade === 'FMJ') return { ok: false, reason: 'grade' };
    var same = cfg.ammo === grade;
    var add = (same ? (cfg.rds || 0) : 0) + AMMO_PACK;
    var cap = ammoCap(i);
    if (add > cap) { pToast(LF('AMMO FULL', grade, cap)); return { ok: false, reason: 'cap' }; }
    var cost = ammoPrice(grade);   /* 10th pass — BLACK MARKET daily ticker price */
    if ((st.funds || 0) < cost) { pToast(L('LOW FUNDS')); return { ok: false, reason: 'funds' }; }
    st.funds -= cost;
    pf.stats.ammoSpent = (pf.stats.ammoSpent || 0) + cost;
    var cs = (opDef(cfg.op) || {}).callsign || ('SLOT ' + (i + 1));
    try { BL().finLog('EXPENSE', 'AMMO', grade + ' ×' + AMMO_PACK + ' · ' + cs, cost); } catch (e) {}
    cfg.ammo = grade; cfg.rds = add;
    if (!same && RT[i] && RT[i].rldT <= 0) RT[i].mag = Math.min(magSize(i), add);
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    var mktTag = marketMul(grade) !== 1 ? ' · ' + L(marketMul(grade) < 1 ? 'MKT SALE' : 'MKT SURGE') : '';
    if (same) pToast(LF('AMMO RESUPPLY', grade, AMMO_PACK, fmtC(cost)) + mktTag);
    else pToast(LF('AMMO LOADED', grade, AMMO_PEN[grade], add, fmtC(cost)) + mktTag);
    return { ok: true, grade: grade, rds: add, cost: cost, market: marketMul(grade) };
  }
  function setAmmo(i, grade) {
    attachPf();
    var pf = PF(), cfg = pf.slots[i]; if (!cfg) return false;
    if (AMMO.indexOf(grade) < 0) return false;
    if (cfg.ammo === grade) return false;
    if (grade === 'FMJ') {
      cfg.ammo = 'FMJ'; cfg.rds = 0;
      if (RT[i] && RT[i].rldT <= 0) RT[i].mag = magSize(i);
      dirty = true; pfFlush(); renderAll(true);
      pToast(LF('AMMO SWITCHED', 'FMJ', 0));
      return true;
    }
    return buyAmmo(i, grade).ok;
  }
  function cycleAmmo(i) {
    var cfg = PF().slots[i]; if (!cfg) return false;
    var idx = AMMO.indexOf(cfg.ammo); if (idx < 0) idx = 0;
    return setAmmo(i, AMMO[(idx + 1) % AMMO.length]);
  }
  function resupplyAmmo(i) {
    var cfg = PF().slots[i]; if (!cfg) return { ok: false };
    if (cfg.ammo === 'FMJ') { pToast(LF('AMMO SWITCHED', 'FMJ', 0)); return { ok: false, reason: 'fmj' }; }
    return buyAmmo(i, cfg.ammo);
  }
  function buyMed(kind) {
    attachPf();
    var pf = PF(), st = ST();
    if (MED_KEYS.indexOf(kind) < 0) return { ok: false, reason: 'kind' };
    if ((pf.med[kind] || 0) >= medCap()) { pToast(L('NO STOCK')); return { ok: false, reason: 'cap' }; }
    var cost = medPrice(kind);   /* 10th pass — BLACK MARKET daily ticker price */
    if ((st.funds || 0) < cost) { pToast(L('LOW FUNDS')); return { ok: false, reason: 'funds' }; }
    st.funds -= cost;
    pf.med[kind] = (pf.med[kind] || 0) + 1;
    pf.stats.medSpent = (pf.stats.medSpent || 0) + cost;
    try { BL().finLog('EXPENSE', 'MED', 'FIELD MED · ' + kind, cost); } catch (e) {}
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    var mtag = priceTagFor(kind);
    pToast(LF('MED BOUGHT', L('MED ' + kind), fmtC(cost)) + (mtag ? ' · ' + mtag : ''));
    return { ok: true, kind: kind, cost: cost, stock: pf.med[kind], market: priceMulFor(kind) };
  }
  function useMed(i, kind) {
    attachPf();
    var pf = PF(), r = RT[i], cfg = pf.slots[i];
    if (!r || !cfg || MED_KEYS.indexOf(kind) < 0) return { ok: false };
    if ((pf.med[kind] || 0) <= 0) { pToast(L('NO STOCK')); return { ok: false, reason: 'stock' }; }
    if (kind === 'TQ') {
      if (r.phase !== 'RAID') return { ok: false, reason: 'idle' };
      if (!r.bleed) { pToast(L('NO BLEED')); return { ok: false, reason: 'nobleed' }; }
      r.bleed = false; r.tqT = TQ_T; pushLog(i, 'L TQ'); pToast(L('TQ USED'));
    } else if (kind === 'PAIN') {
      if (r.phase !== 'RAID') return { ok: false, reason: 'idle' };
      if (r.painT > 0) return { ok: false, reason: 'active' };
      r.painT = PAIN_T; pushLog(i, 'L PAIN'); pToast(L('PAIN USED'));
    } else if (kind === 'STIM') {
      if (r.phase !== 'RAID') return { ok: false, reason: 'idle' };
      if (r.stimT > 0) { pToast(L('STIM ON')); return { ok: false, reason: 'active' }; }
      r.stimT = STIM_T; pushLog(i, 'L STIM'); pToast(L('STIM USED'));
    } else if (kind === 'SURG') {
      if (r.phase === 'DOWN') {
        r.phase = 'RAID'; r.hp = SURG_HP; r.armr = cfg.arm ? cfg.arm.cd : 100; r.bleed = false; r.painT = 0; r.tqT = 0; r.downT = 0; r.exfil = false; r.evT = rnd(2.4, 4.2);
      } else if (r.phase === 'RAID' && r.hp <= 25) {
        r.hp = SURG_HP; r.bleed = false;
      } else { pToast(L('NO CRIT')); return { ok: false, reason: 'nocrit' }; }
      pushLog(i, 'L SURG'); pToast(L('SURG USED'));
    } else if (kind === 'PKIT') {
      /* 15th pass — PKIT field plate repair kit: +PKIT_REPAIR 35 carrier durability (cap 100) · field use = RAID only (same rule as TQ/PAIN/STIM) */
      if (r.phase !== 'RAID') return { ok: false, reason: 'idle' };
      var parm = cfg.arm || defaultArm();
      if (!(parm.cd < 100)) { pToast(L('ARMOR FULL')); return { ok: false, reason: 'full' }; }
      parm.cd = Math.min(100, Math.round((parm.cd + PKIT_REPAIR) * 100) / 100);
      r.armr = parm.cd;
      pushLog(i, 'L PKIT', Math.round(parm.cd)); pToast(LF('PKIT USED', PKIT_REPAIR));
    }
    pf.med[kind] -= 1;
    dirty = true; pfFlush(); renderAll(true);
    return { ok: true, kind: kind, stock: pf.med[kind] };
  }
  var supplyOpen = false, supTab = 'SUPPLY', armSlot = 0;
  function toggleSupply(force) {
    var was = supplyOpen;
    supplyOpen = (force === undefined) ? !supplyOpen : !!force;
    if (supplyOpen && !was) supTab = 'SUPPLY';
    if (supplyOpen) {
      recOpen = false;
      var rEl = byId('panoRecruit'); if (rEl) rEl.hidden = true;
      var rb0 = byId('panoRecruitBtn'); if (rb0) rb0.classList.remove('is-on');
    }
    var el = byId('panoSupply');
    if (el) { if (supplyOpen) { el.hidden = false; el.dataset.sig = ''; renderSupply(); } else { el.hidden = true; } }
    var b = byId('panoSupplyBtn'); if (b) b.classList.toggle('is-on', supplyOpen);
    return supplyOpen;
  }
  function supRefresh() { var el = byId('panoSupply'); if (el) el.dataset.sig = ''; renderSupply(); }
  function renderSupply() {
    var el = byId('panoSupply'); if (!el || el.hidden) return;
    var pf = PF(), st = ST(); if (!pf) return;
    var mk0 = marketToday();
    var sig = lang() + '|' + supTab + '|' + armSlot + '|' + Math.round(st.funds) + '|' + (st.parts || 0) + '|' + (pf.stats.crafted || 0) + '|' + mk0.day + mk0.sale + mk0.surge + '|' + MED_KEYS.map(function (k) { return pf.med[k] || 0; }).join(',') + '|' +
      pf.slots.map(function (s) { var a = s.arm || defaultArm(), g = s.gear || defaultGear(); return s.op + s.ammo + s.rds + ':' + a.cl + ':' + Math.round(a.cd) + ':' + a.hl + ':' + Math.round(a.hd) + ':' + g.optics + ':' + g.rig + ':' + (s.weapon || 'CARBINE') + ':' + (s.muzzle || 'NONE') + ':' + (s.fireMode || 'AUTO') + ':' + (s.spare || 0) + ':' + (s.drum ? 1 : 0); }).join(',');
    if (el.dataset.sig === sig) return;
    el.dataset.sig = sig;
    var tabs = '<div class="sup-tabs">' + ['SUPPLY', 'ARMOR', 'BENCH'].map(function (t) {
      return '<button type="button" class="sup-tab' + (supTab === t ? ' is-on' : '') + '" data-pano-suptab="' + t + '">' + L(t) + '</button>';
    }).join('') + '</div>';
    var body = '';
    if (supTab === 'ARMOR') {
      var sl = clamp(armSlot, 0, SLOT_N - 1), sa = pf.slots[sl].arm || defaultArm();
      var slotBtns = '';
      for (var k = 0; k < SLOT_N; k++) {
        var cs2 = (opDef(pf.slots[k].op) || {}).callsign || ('S' + (k + 1));
        slotBtns += '<button type="button" class="arm-slot' + (k === sl ? ' is-on' : '') + '" data-pano-armslot="' + k + '">' + cs2 + '</button>';
      }
      var piece = function (part, label, lv, dur, lvs, costs) {
        var rc = repairCost(part, lv, dur);
        var ups = lvs.map(function (x) {
          var isCur = x === lv, can = x > lv, cost = costs[x];
          return '<button type="button" class="arm-up' + (isCur ? ' is-on' : '') + '" data-pano-armup="' + part + '" data-lv="' + x + '"' +
            (!can || st.funds < cost ? ' disabled' : '') + '>' + L('LV') + x + (isCur || !can ? '' : ' $' + fmtC(cost)) + '</button>';
        }).join('');
        return '<div class="arm-piece" data-piece="' + part + '">' +
          '<div class="arm-head"><b class="arm-k">' + label + '</b><span class="arm-lv mono">' + L('LV') + lv + '</span>' +
          '<span class="arm-dur mono" id="armDur_' + part + '">' + Math.round(dur) + '/100</span>' +
          '<button type="button" class="arm-rep" data-pano-armrep="' + part + '"' + (dur >= 100 || st.funds < rc ? ' disabled' : '') + '>' + L('REPAIR') + (dur >= 100 ? '' : ' $' + fmtC(rc)) + '</button></div>' +
          '<div class="arm-buyrow">' + ups + '</div>' +
        '</div>';
      };
      var gsel = pf.slots[sl].gear || defaultGear();
      var modRow = function (kind, label, keys, defs) {
        var cur = kind === 'optics' ? gsel.optics : gsel.rig;
        var btns = keys.map(function (k) {
          var d = defs[k], on = k === cur, cost = d.cost || 0;
          return '<button type="button" class="mod-opt' + (on ? ' is-on' : '') + '" data-pano-mod="' + kind + '" data-val="' + k + '"' +
            (on || (cost > 0 && st.funds < cost) ? ' disabled' : '') + '><b>' + L((kind === 'optics' ? 'OPT ' : 'RIG ') + k) + '</b>' +
            (on || cost <= 0 ? '' : ' $' + fmtC(cost)) + '</button>';
        }).join('');
        return '<div class="mod-box" data-modbox="' + kind + '">' +
          '<div class="mod-head"><b class="mod-k">' + label + '</b><span class="mod-cur mono">' + L((kind === 'optics' ? 'OPT ' : 'RIG ') + cur) + '</span></div>' +
          '<div class="mod-row">' + btns + '</div>' +
          '<div class="mod-desc">' + L((kind === 'optics' ? 'ODESC ' : 'RDESC ') + cur) + '</div></div>';
      };
      var wsel = pf.slots[sl].weapon || 'CARBINE', msel = pf.slots[sl].muzzle || 'NONE';
      var wpnRow = function (kind, label, keys, defs, cur, pfx, descPfx) {
        var btns = keys.map(function (k) {
          var d = defs[k], on = k === cur, cost = d.cost || 0;
          return '<button type="button" class="wpn-opt' + (on ? ' is-on' : '') + '" data-pano-wpn="' + kind + '" data-val="' + k + '"' +
            (on || (cost > 0 && st.funds < cost) ? ' disabled' : '') + '><b>' + L(pfx + k) + '</b>' +
            (on || cost <= 0 ? '' : ' $' + fmtC(cost)) + '</button>';
        }).join('');
        return '<div class="wpn-box" data-wpnbox="' + kind + '">' +
          '<div class="mod-head"><b class="mod-k">' + label + '</b><span class="mod-cur mono">' + L(pfx + cur) + '</span></div>' +
          '<div class="mod-row">' + btns + '</div>' +
          '<div class="mod-desc">' + L(descPfx + cur) + '</div></div>';
      };
      /* 8th pass — DRUM MAG module purchase ($2,800 · MAG 30 → 45 · +0.6 KG) */
      var drumOn = !!pf.slots[sl].drum, drumCan = !drumOn && st.funds >= DRUM_COST;
      var drumTip = LF('DRUM TIP', DRUM_RELOAD_T.toFixed(1), DRUM_SPARE_RELOAD_T.toFixed(1));
      var drumBox = '<div class="wpn-box drum-box" data-drumbox="1" title="' + drumTip + '">' +
        '<div class="mod-head"><b class="mod-k">' + L('DRUM MAG') + '</b><span class="mod-cur mono">' + L(drumOn ? 'ON' : 'OFF') + '</span></div>' +
        '<div class="mod-row"><button type="button" class="wpn-opt drum-buy' + (drumOn ? ' is-on' : '') + '" id="drumBuy" data-pano-drum="buy" title="' + drumTip + '"' + (drumCan ? '' : ' disabled') + '><b>' + L(drumOn ? 'DRUM ON' : 'EQUIP') + '</b>' + (drumOn ? '' : ' $' + fmtC(DRUM_COST)) + '</button></div>' +
        '<div class="mod-desc">' + L('DRUM DESC') + '</div></div>';
      var kgNow = slotKg(sl), kgOver = Math.max(0, kgNow - KG_SOFT);
      /* 14th pass — KIT SET BONUS summary: active chips show the effect · inactive chips show only the concise condition */
      var ksets = slotSets(sl);
      var kitSetHtml = '<div class="kit-sets" id="kitSets" data-n="' + ksets.n + '"><b class="kit-set-k">' + L('SET') + '</b>' + ['RECON', 'JUGG', 'GHOST', 'BREACHER', 'DEADEYE', 'SKIRMISHER'].map(function (k) {   /* 17th pass — 6th chip SKIRMISHER */
        var on = ksets[k.toLowerCase()] === true;
        return '<span class="kit-set' + (on ? ' is-on' : '') + '" data-set="' + k + '" data-on="' + (on ? '1' : '0') + '"><b>' + k + '</b><em>' + L('SET ' + k + (on ? ' EFF' : ' COND')) + '</em></span>';
      }).join('') + '</div>';
      body = '<div class="sup-sec">' + L('ARMOR') + ' <span class="sup-cred">$' + fmtC(st.funds) + '</span></div>' +
        '<div class="arm-slots">' + slotBtns + '</div>' + kitSetHtml +
        piece('c', L('CARRIER'), sa.cl, sa.cd, CAR_LV, CAR_COST) +
        piece('h', L('HELMET'), sa.hl, sa.hd, HELM_LV, HELM_COST) +
        '<div class="wpn-grid">' + wpnRow('weapon', L('WEAPON'), WEAPON_KEYS, WEAPON_DEF, wsel, 'W ', 'WDESC ') + wpnRow('muzzle', L('MUZZLE'), MUZZLE_KEYS, MUZZLE_DEF, msel, 'MZ ', 'MDESC ') + drumBox + '</div>' +
        '<div class="mod-grid">' + modRow('optics', L('OPTICS'), OPT_KEYS, OPT_DEF) + modRow('rig', L('RIG'), RIG_KEYS, RIG_DEF) + '</div>' +
        '<div class="mod-kg mono" id="modKgHint" data-over="' + (kgOver > 0 ? '1' : '0') + '">KG ' + kgNow.toFixed(1) + ' / ' + KG_SOFT + ' · ' + L(kgOver > 0 ? 'KG OVER' : 'KG READY') + '</div>' +
        '<div class="sup-hint">' + L('ARMOR HINT') + '</div>';
    } else if (supTab === 'BENCH') {
      var sl2 = clamp(armSlot, 0, SLOT_N - 1);
      var slotBtns2 = '';
      for (var k2 = 0; k2 < SLOT_N; k2++) {
        var cs3 = (opDef(pf.slots[k2].op) || {}).callsign || ('S' + (k2 + 1));
        slotBtns2 += '<button type="button" class="arm-slot' + (k2 === sl2 ? ' is-on' : '') + '" data-pano-armslot="' + k2 + '">' + cs3 + '</button>';
      }
      var partsNow = st.parts || 0;
      var craftRows = CRAFT_RECIPES.map(function (rc) {
        var can = partsNow >= rc.parts, cap = false, owned = false;
        if (rc.kind === 'ammo') { var c0 = pf.slots[sl2], sameG = c0.ammo === rc.grade; if (sameG && (c0.rds || 0) + rc.n > ammoCap(sl2)) cap = true; }
        else if (rc.kind === 'med') { if ((pf.med[rc.med] || 0) >= medCap()) cap = true; }
        else if (rc.kind === 'muzzle') { if ((pf.slots[sl2].muzzle || 'NONE') === rc.muzzle) owned = true; }
        else if (rc.kind === 'drum') { if (!!pf.slots[sl2].drum) owned = true; }
        var dis = !can || cap || owned;
        var desc = rc.kind === 'ammo' ? L('BDESC ' + rc.grade) : L('BDESC ' + rc.k);
        return '<li class="bench-row' + (dis ? ' is-off' : '') + '" data-recipe="' + rc.k + '">' +
          '<span class="bench-k">' + L(rc.name) + '</span><em class="bench-d">' + desc + '</em>' +
          '<span class="bench-c mono">' + LF('PARTS N', rc.parts) + '</span>' +
          '<button type="button" class="bench-btn" data-pano-craft="' + rc.k + '"' + (dis ? ' disabled' : '') + '>' + L(owned ? 'CRAFT OWNED' : cap ? (rc.kind === 'med' ? 'CRAFT STOCK' : 'CRAFT CAP') : 'CRAFT') + '</button></li>';   /* 12th pass — med stock cap reads STOCK MAX · ammo cap reads AMMO MAX */
      }).join('');
      var spNow = spareOf(sl2), spCan = spNow < SPARE_MAX && st.funds >= SPARE_COST;
      var spT = reloadTimesFor(pf.slots[sl2]), spTip = LF('SPARE TIP', magSizeFor(pf.slots[sl2]), spT.rld.toFixed(1), spT.swap.toFixed(1));
      var spareBox = '<div class="spare-box" data-sparebox="1" title="' + spTip + '">' +
        '<div class="mod-head"><b class="mod-k">' + L('SPARE MAG') + '</b><span class="spare-n mono" id="spareN">' + LF('SPARE N', spNow, SPARE_MAX) + '</span></div>' +
        '<div class="spare-row"><em class="spare-d" title="' + spTip + '">' + LF('SPARE DESC', spT.rld.toFixed(1), spT.swap.toFixed(1)) + '</em>' +
        '<button type="button" class="spare-buy" id="spareBuy" data-pano-spare="buy"' + (spCan ? '' : ' disabled') + '>' + L('BUY') + ' $' + fmtC(SPARE_COST) + '</button></div></div>';
      /* 8th pass — SALVAGE: strip an upgraded module back to base for parts */
      var slv = salvageOpts(sl2);
      var salvRows = slv.length ? slv.map(function (o) {
        return '<li class="salv-row" data-salvage="' + o.kind + '">' +
          '<span class="salv-k">' + o.title + '</span><em class="salv-d">' + LF('SALV TO', o.to) + '</em>' +
          '<span class="salv-c mono">' + LF('SALV PARTS', o.parts) + '</span>' +
          '<button type="button" class="salv-btn" data-pano-salvage="' + o.kind + '" data-slot="' + sl2 + '">' + L('SALVAGE') + '</button></li>';
      }).join('') : '<li class="salv-empty">' + L('BASE KIT') + '</li>';
      var salvBox = '<div class="salv-box" data-salvbox="1"><div class="mod-head"><b class="mod-k">' + L('SALVAGE') + '</b></div>' +
        '<ul class="salv-list">' + salvRows + '</ul></div>';
      body = '<div class="sup-sec">' + L('WORKBENCH') + ' <span class="sup-cred">' + L('PARTS') + ' ' + fmtC(partsNow) + '</span></div>' +
        '<div class="arm-slots">' + slotBtns2 + '</div>' +
        '<ul class="bench-list">' + craftRows + '</ul>' +
        spareBox + salvBox +
        '<div class="sup-hint">' + L('BENCH HINT') + '</div>';
    } else {
      /* 10th pass — BLACK MARKET daily ticker: SALE −20% (cyan) · SURGE +15% (orange) */
      var mk = mk0, stq = stimTicket(mk.day);
      var mktTag = function (key) {
        var m = priceModeFor(key);
        return m ? ' <em class="mkt-tag is-' + m + '">' + priceTagFor(key) + '</em>' : '';
      };
      var mktBar = '<div class="mkt-bar" id="mktBar" title="' + L('BLACK MARKET') + ' ' + mk.day + '"><b class="mkt-k">' + L('BLACK MARKET') + '</b><span class="mkt-day mono">' + mk.day + '</span>' +
        '<span class="mkt-chip is-sale"><b>' + L('SALE') + '</b> ' + marketName(mk.sale) + ' ' + L('MKT SALE') + '</span>' +
        '<span class="mkt-chip is-surge"><b>' + L('SURGE') + '</b> ' + marketName(mk.surge) + ' ' + L('MKT SURGE') + '</span>' +
        (stq.mode !== 'FLAT' ? '<span class="mkt-chip is-' + (stq.mode === 'SALE' ? 'sale' : 'surge') + '" id="mktStimChip"><b>' + L(stq.mode) + '</b> ' + L('STIM') + ' ' + L(stq.mode === 'SALE' ? 'STIM SALE' : 'STIM SURGE') + '</span>' : '') + '</div>';
      var medRows = MED_KEYS.map(function (k) {
        var n = pf.med[k] || 0, cost = medPrice(k);
        var pm = priceModeFor(k);
        var mkCls = pm ? ' mkt-row is-' + pm : '';
        var mkTip = pm ? L('BLACK MARKET') + ' ' + mk.day + ' · ' + priceTagFor(k) : '';
        return '<li class="sup-row' + mkCls + (k === 'STIM' ? ' sup-stim' : '') + '"' + (mkTip ? ' title="' + mkTip + '"' : '') + '><span class="sup-k">' + L('MED ' + k) + '</span><em class="sup-d">' + L(k + ' DESC') + '</em>' +
          '<span class="sup-n" data-stock="' + k + '">×' + n + mktTag(k) + '</span>' +
          '<button type="button" class="sup-buy" data-pano-buy="' + k + '"' + ((n >= MED_MAX || st.funds < cost) ? ' disabled' : '') + '><b>' + L('BUY') + '</b> $' + fmtC(cost) + '</button></li>';
      }).join('');
      var ammoRows = AMMO.map(function (g) {
        if (g === 'FMJ') return '';
        var cost = ammoPrice(g);
        var mkCls = g === mk.sale ? ' mkt-row is-sale' : g === mk.surge ? ' mkt-row is-surge' : '';
        var tip = g === 'INC' ? L('INC TIP') : '';
        if (mkCls) tip = (tip ? tip + ' · ' : '') + L('BLACK MARKET') + ' ' + (g === mk.sale ? L('MKT SALE') : L('MKT SURGE'));
        return '<li class="sup-row sup-am' + mkCls + '"' + (tip ? ' title="' + tip + '"' : '') + '><span class="sup-k">' + g + '</span><em class="sup-d">' + L('PEN') + ' ×' + AMMO_PEN[g] + ' · ' + AMMO_PACK + (g === 'HP' ? ' · ' + L('HPB') : '') + (g === 'INC' ? ' · ' + L('INCB') : '') + '</em><span class="sup-n">$' + fmtC(cost) + mktTag(g) + '</span></li>';
      }).join('');
      body = mktBar + '<div class="sup-sec">' + L('FIELD MED') + ' <span class="sup-cred">$' + fmtC(st.funds) + '</span></div>' +
        '<ul class="sup-list">' + medRows + '</ul>' +
        '<div class="sup-sec">' + L('AMMO PACKS') + '</div>' +
        '<ul class="sup-list">' + ammoRows + '</ul>' +
        '<div class="sup-hint">' + L('AMMO HINT') + '</div>';
    }
    var supMkt = '<span class="sup-mkt mono" id="supMkt" title="' + L('BLACK MARKET') + ' ' + mk0.day + '"><b class="sup-mkt-k">' + L('BLACK MARKET') + '</b> ' + marketName(mk0.sale) + ' ' + L('MKT SALE') + ' · ' + marketName(mk0.surge) + ' ' + L('MKT SURGE') + '</span>';
    el.innerHTML =
      '<div class="sup-head"><b>' + L('FIELD SUPPLY') + '</b>' + supMkt + '<button type="button" class="sup-x" id="panoSupplyClose" aria-label="Close">×</button></div>' +
      tabs + body;
  }

  /* 4th pass — OPTICS / RIG module purchase per slot */
  function gearBuy(i, kind, val) {
    attachPf();
    var pf = PF(), cfg = pf.slots[i], st = ST(); if (!cfg) return { ok: false, reason: 'slot' };
    if (!isObj(cfg.gear)) cfg.gear = defaultGear();
    var defs, keys, cur;
    if (kind === 'optics') { defs = OPT_DEF; keys = OPT_KEYS; cur = cfg.gear.optics; }
    else if (kind === 'rig') { defs = RIG_DEF; keys = RIG_KEYS; cur = cfg.gear.rig; }
    else if (kind === 'weapon') { defs = WEAPON_DEF; keys = WEAPON_KEYS; cur = cfg.weapon || 'CARBINE'; }
    else if (kind === 'muzzle') { defs = MUZZLE_DEF; keys = MUZZLE_KEYS; cur = cfg.muzzle || 'NONE'; }
    else return { ok: false, reason: 'kind' };
    if (keys.indexOf(val) < 0 || !defs[val]) return { ok: false, reason: 'val' };
    if (cur === val) return { ok: false, reason: 'same' };
    var cost = defs[val].cost || 0;
    if ((st.funds || 0) < cost) { pToast(L('LOW FUNDS')); return { ok: false, reason: 'funds' }; }
    if (cost > 0) {
      st.funds -= cost;
      pf.stats.gearSpent = (pf.stats.gearSpent || 0) + cost;
      var cs = (opDef(cfg.op) || {}).callsign || ('SLOT ' + (i + 1));
      try { BL().finLog('EXPENSE', 'GEAR', (kind === 'optics' ? 'OPTICS ' : kind === 'rig' ? 'RIG ' : kind === 'weapon' ? 'WEAPON ' : 'MUZZLE ') + val + ' · ' + cs, cost); } catch (e) {}
    }
    if (kind === 'weapon' || kind === 'muzzle') cfg[kind] = val; else cfg.gear[kind] = val;
    if (kind === 'weapon' && RT[i]) RT[i].aimStk = 0;   /* weapon swap clears the aim streak */
    var cap = ammoCap(i);
    if (cfg.rds > cap) cfg.rds = cap;   /* heavy → standard rig trims the extra rounds */
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    var lbl = L((kind === 'optics' ? 'OPT ' : kind === 'rig' ? 'RIG ' : kind === 'weapon' ? 'W ' : 'MZ ') + val);
    if (cost > 0) pToast(LF('GEAR EQUIPPED', lbl, fmtC(cost))); else pToast(LF('GEAR SET', lbl));
    return { ok: true, kind: kind, val: val, cost: cost };
  }

  /* 5th pass — WORKBENCH: spend parts on ammo packs · med stock · a field-crafted suppressor */
  function craftItem(key, slot) {
    attachPf();
    var pf = PF(), st = ST(), rc = null;
    for (var q = 0; q < CRAFT_RECIPES.length; q++) if (CRAFT_RECIPES[q].k === key) rc = CRAFT_RECIPES[q];
    if (!rc) return { ok: false, reason: 'recipe' };
    var i = clamp(typeof slot === 'number' ? slot : armSlot, 0, SLOT_N - 1);
    var cfg = pf.slots[i]; if (!cfg) return { ok: false, reason: 'slot' };
    var have = st.parts || 0;
    if (have < rc.parts) { pToast(L('NO PARTS')); return { ok: false, reason: 'parts' }; }
    if (rc.kind === 'ammo') {
      var sameG = cfg.ammo === rc.grade;
      var add = (sameG ? (cfg.rds || 0) : 0) + rc.n;
      if (add > ammoCap(i)) { pToast(L('CRAFT CAP')); return { ok: false, reason: 'cap' }; }
      cfg.ammo = rc.grade; cfg.rds = add;
      if (!sameG && RT[i] && RT[i].rldT <= 0) RT[i].mag = Math.min(magSize(i), add);
    } else if (rc.kind === 'med') {
      if ((pf.med[rc.med] || 0) >= medCap()) { pToast(L('CRAFT STOCK')); return { ok: false, reason: 'cap' }; }
      pf.med[rc.med] = (pf.med[rc.med] || 0) + rc.n;
    } else if (rc.kind === 'muzzle') {
      if ((cfg.muzzle || 'NONE') === rc.muzzle) { pToast(L('CRAFT OWNED')); return { ok: false, reason: 'owned' }; }
      cfg.muzzle = rc.muzzle;
    } else if (rc.kind === 'drum') {
      if (cfg.drum) { pToast(L('CRAFT OWNED')); return { ok: false, reason: 'owned' }; }
      cfg.drum = true;
      if (RT[i] && RT[i].rldT <= 0) RT[i].mag = magSize(i);
    }
    st.parts = have - rc.parts;
    pf.stats.crafted = (pf.stats.crafted || 0) + 1;
    pf.stats.partsSpent = (pf.stats.partsSpent || 0) + rc.parts;
    var cs = (opDef(cfg.op) || {}).callsign || ('SLOT ' + (i + 1));
    var label = 'BENCH · ' + L(rc.name) + ' · ' + cs;
    if (isObj(st.finance) && Array.isArray(st.finance.log)) {
      st.finance.seq = (st.finance.seq || 0) + 1;
      st.finance.log.unshift({ id: 'fin-' + st.finance.seq, day: 'DAY ' + st.day, t: '', kind: 'CRAFT', cat: 'BENCH', label: label, amount: 0 });
      if (st.finance.log.length > 40) st.finance.log.length = 40;
    }
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    pToast(LF('CRAFTED', L(rc.name), rc.parts));
    return { ok: true, key: rc.k, parts: rc.parts, slot: i };
  }

  /* 6th pass — SPARE MAG: credits purchase in BENCH; one is spent per fast reload */
  function buySpare(i) {
    attachPf();
    var pf = PF(), st = ST(), i2 = clamp(typeof i === 'number' ? i : armSlot, 0, SLOT_N - 1), cfg = pf.slots[i2];
    if (!cfg) return { ok: false, reason: 'slot' };
    var cur = spareOf(i2);
    if (cur >= SPARE_MAX) { pToast(L('SPARE CAP')); return { ok: false, reason: 'cap' }; }
    if ((st.funds || 0) < SPARE_COST) { pToast(L('LOW FUNDS')); return { ok: false, reason: 'funds' }; }
    st.funds -= SPARE_COST;
    cfg.spare = cur + 1;
    pf.stats.spareSpent = (pf.stats.spareSpent || 0) + SPARE_COST;
    var cs = (opDef(cfg.op) || {}).callsign || ('SLOT ' + (i2 + 1));
    try { BL().finLog('EXPENSE', 'SUPPLY', 'SPARE MAG · ' + cs, SPARE_COST); } catch (e) {}
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    pToast(LF('SPARE BOUGHT', fmtC(SPARE_COST)));
    return { ok: true, spare: cfg.spare, cost: SPARE_COST, slot: i2 };
  }

  /* 8th pass — DRUM MAG: ARMOR credits purchase ($2,800) · BENCH 18P craft · 30 → 45 rds · +0.6 KG */
  function buyDrum(i) {
    attachPf();
    var pf = PF(), st = ST(), i2 = clamp(typeof i === 'number' ? i : armSlot, 0, SLOT_N - 1), cfg = pf.slots[i2];
    if (!cfg) return { ok: false, reason: 'slot' };
    if (cfg.drum) { pToast(L('CRAFT OWNED')); return { ok: false, reason: 'owned' }; }
    if ((st.funds || 0) < DRUM_COST) { pToast(L('LOW FUNDS')); return { ok: false, reason: 'funds' }; }
    st.funds -= DRUM_COST;
    cfg.drum = true;
    if (RT[i2] && RT[i2].rldT <= 0) RT[i2].mag = magSize(i2);
    pf.stats.gearSpent = (pf.stats.gearSpent || 0) + DRUM_COST;
    var cs = (opDef(cfg.op) || {}).callsign || ('SLOT ' + (i2 + 1));
    try { BL().finLog('EXPENSE', 'GEAR', 'DRUM MAG · ' + cs, DRUM_COST); } catch (e) {}
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    pToast(LF('GEAR EQUIPPED', L('DRUM MAG'), fmtC(DRUM_COST)));
    return { ok: true, cost: DRUM_COST, slot: i2, drum: true };
  }

  /* 8th pass — SALVAGE: upgraded modules return to base for parts (refund < price / craft cost) */
  function salvageOpts(i) {
    var pf = PF(), cfg = pf && pf.slots[i]; if (!cfg) return [];
    var arm = cfg.arm || defaultArm(), g = cfg.gear || defaultGear(), out = [];
    if (cfg.weapon && cfg.weapon !== 'CARBINE' && SALVAGE_PARTS.weapon[cfg.weapon]) out.push({ kind: 'weapon', title: L('W ' + cfg.weapon), to: L('W CARBINE'), parts: SALVAGE_PARTS.weapon[cfg.weapon] });
    if (cfg.muzzle === 'SUPP') out.push({ kind: 'muzzle', title: L('MZ SUPP'), to: L('MZ NONE'), parts: SALVAGE_PARTS.muzzle.SUPP });
    if (g.optics && g.optics !== 'NONE' && SALVAGE_PARTS.optics[g.optics]) out.push({ kind: 'optics', title: L('OPT ' + g.optics), to: L('OPT NONE'), parts: SALVAGE_PARTS.optics[g.optics] });
    if (g.rig && g.rig !== 'STANDARD' && SALVAGE_PARTS.rig[g.rig]) out.push({ kind: 'rig', title: L('RIG ' + g.rig), to: L('RIG STANDARD'), parts: SALVAGE_PARTS.rig[g.rig] });
    if (cfg.drum) out.push({ kind: 'drum', title: L('DRUM MAG'), to: L('OFF'), parts: SALVAGE_PARTS.drum });
    if (arm.cl > 3 && SALVAGE_PARTS.carrier[arm.cl]) out.push({ kind: 'carrier', title: L('CARRIER') + ' Lv' + arm.cl, to: L('LV') + '3', parts: SALVAGE_PARTS.carrier[arm.cl] });
    if (arm.hl > 1 && SALVAGE_PARTS.helmet[arm.hl]) out.push({ kind: 'helmet', title: L('HELMET') + ' Lv' + arm.hl, to: L('LV') + '1', parts: SALVAGE_PARTS.helmet[arm.hl] });
    return out;
  }
  function salvageItem(kind, i) {
    attachPf();
    var pf = PF(), st = ST(), i2 = clamp(typeof i === 'number' ? i : armSlot, 0, SLOT_N - 1), cfg = pf.slots[i2];
    if (!cfg) return { ok: false, reason: 'slot' };
    if (!isObj(cfg.arm)) cfg.arm = defaultArm();
    if (!isObj(cfg.gear)) cfg.gear = defaultGear();
    var arm = cfg.arm, g = cfg.gear, title = '', parts = 0;
    if (kind === 'weapon') {
      if (cfg.weapon === 'CARBINE' || !SALVAGE_PARTS.weapon[cfg.weapon]) return { ok: false, reason: 'base' };
      parts = SALVAGE_PARTS.weapon[cfg.weapon]; title = L('W ' + cfg.weapon); cfg.weapon = 'CARBINE';
      if (RT[i2]) RT[i2].aimStk = 0;
    } else if (kind === 'muzzle') {
      if (cfg.muzzle !== 'SUPP') return { ok: false, reason: 'base' };
      parts = SALVAGE_PARTS.muzzle.SUPP; title = L('MZ SUPP'); cfg.muzzle = 'NONE';
    } else if (kind === 'optics') {
      if (g.optics === 'NONE' || !SALVAGE_PARTS.optics[g.optics]) return { ok: false, reason: 'base' };
      parts = SALVAGE_PARTS.optics[g.optics]; title = L('OPT ' + g.optics); g.optics = 'NONE';
    } else if (kind === 'rig') {
      if (g.rig === 'STANDARD' || !SALVAGE_PARTS.rig[g.rig]) return { ok: false, reason: 'base' };
      parts = SALVAGE_PARTS.rig[g.rig]; title = L('RIG ' + g.rig); g.rig = 'STANDARD';
      var cap = ammoCap(i2); if (cfg.rds > cap) cfg.rds = cap;
    } else if (kind === 'drum') {
      if (!cfg.drum) return { ok: false, reason: 'base' };
      parts = SALVAGE_PARTS.drum; title = L('DRUM MAG'); cfg.drum = false;
      if (RT[i2] && RT[i2].mag > MAG_BASE) RT[i2].mag = MAG_BASE;
    } else if (kind === 'carrier') {
      if (!(arm.cl > 3) || !SALVAGE_PARTS.carrier[arm.cl]) return { ok: false, reason: 'base' };
      parts = SALVAGE_PARTS.carrier[arm.cl]; title = L('CARRIER') + ' Lv' + arm.cl; arm.cl = 3;
      if (RT[i2]) RT[i2].armr = Math.min(RT[i2].armr || 0, arm.cd);
    } else if (kind === 'helmet') {
      if (!(arm.hl > 1) || !SALVAGE_PARTS.helmet[arm.hl]) return { ok: false, reason: 'base' };
      parts = SALVAGE_PARTS.helmet[arm.hl]; title = L('HELMET') + ' Lv' + arm.hl; arm.hl = 1;
    } else return { ok: false, reason: 'kind' };
    st.parts = (st.parts || 0) + parts;
    pf.stats.salvaged = (pf.stats.salvaged || 0) + 1;
    pf.stats.partsGained = (pf.stats.partsGained || 0) + parts;
    var cs = (opDef(cfg.op) || {}).callsign || ('SLOT ' + (i2 + 1));
    if (isObj(st.finance) && Array.isArray(st.finance.log)) {
      st.finance.seq = (st.finance.seq || 0) + 1;
      st.finance.log.unshift({ id: 'fin-' + st.finance.seq, day: 'DAY ' + st.day, t: '', kind: 'CRAFT', cat: 'SALVAGE', label: 'SALVAGE · ' + title + ' · ' + cs, amount: 0 });
      if (st.finance.log.length > 40) st.finance.log.length = 40;
    }
    pushLog(i2, 'L SALVAGE', title, parts);
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    pToast(LF('SALVAGE TOAST', title, parts));
    return { ok: true, kind: kind, parts: parts, slot: i2, title: title };
  }

  /* 6th pass — FIRE mode: AUTO (weapon cadence / SMG burst) ↔ SINGLE (pen +3 · aim taken ×0.92 · 1 rd · rate −10%) */
  function cycleFire(i) {
    attachPf();
    var pf = PF(), cfg = pf.slots[i]; if (!cfg) return false;
    cfg.fireMode = fireModeOf(i) === 'SINGLE' ? 'AUTO' : 'SINGLE';
    if (RT[i]) RT[i].aimStk = 0;
    dirty = true; pfFlush(); renderAll(true);
    pToast(LF('FM TOAST', L('FM ' + cfg.fireMode)));
    return cfg.fireMode;
  }
  function setFire(i, mode) {
    attachPf();
    var cfg = PF() && PF().slots[i]; if (!cfg || FIRE_KEYS.indexOf(mode) < 0) return false;
    if (cfg.fireMode === mode) return false;
    cfg.fireMode = mode; if (RT[i]) RT[i].aimStk = 0;
    dirty = true; pfFlush(); renderAll(true);
    return true;
  }

  /* ══════════════════════════════════════════════════════════
     RECRUIT — hire · release · assign (4th pass)
     ══════════════════════════════════════════════════════════ */
  var recOpen = false, recSig = '';
  /* 9th pass — RECRUIT trait filter + sort (view state only; reload resets to ALL / COST) */
  var REC_FILTERS = ['ALL', 'BREACH', 'MARKSMAN', 'TRIAGE', 'JAMMER'];
  var REC_SORTS = ['COST', 'NAME'];
  var recFilter = 'ALL', recSort = 'COST';
  /* 13th pass — RECRUIT CMD LV hire discount: LV 1 0% · −2% per level above · cap −20% */
  function cmdHirePct() {
    var pf = PF(); var lv = (pf && pf.lv) || 1;
    return clamp((Math.round(lv) - 1) * CMD_HIRE_STEP, 0, CMD_HIRE_MAX);
  }
  function hireFeeFor(op) {
    var base = (op && op.fee) || 0, pct = cmdHirePct();
    if (pct <= 0) return base;
    return Math.max(1, Math.round(base * (100 - pct) / 100));
  }
  function recruitFilter() { return recFilter; }
  function recruitSort() { return recSort; }
  function recMatch(o) { return recFilter === 'ALL' || opTag(o) === recFilter; }
  function recSortList(arr) {
    return arr.slice().sort(function (a, b) {
      if (recSort !== 'NAME') { var fa = a.fee || 0, fb = b.fee || 0; if (fa !== fb) return fa - fb; }
      return String(a.callsign || '').localeCompare(String(b.callsign || ''));
    });
  }
  function setRecruitFilter(f) { if (REC_FILTERS.indexOf(f) < 0) return false; recFilter = f; recRefresh(); return true; }
  function setRecruitSort(s) { if (REC_SORTS.indexOf(s) < 0) return false; recSort = s; recRefresh(); return true; }
  function toggleRecruit(force) {
    var was = recOpen;
    recOpen = (force === undefined) ? !recOpen : !!force;
    if (recOpen && supplyOpen) toggleSupply(false);
    if (recOpen && !was) recSig = '';
    var el = byId('panoRecruit');
    if (el) { if (recOpen) { el.hidden = false; el.dataset.sig = ''; renderRecruit(); } else el.hidden = true; }
    var b = byId('panoRecruitBtn'); if (b) b.classList.toggle('is-on', recOpen);
    return recOpen;
  }
  function recRefresh() { var el = byId('panoRecruit'); if (el) el.dataset.sig = ''; renderRecruit(); }
  function renderRecruit() {
    var el = byId('panoRecruit'); if (!el || el.hidden) return;
    var st = ST(), pf = PF(); if (!pf || !st) return;
    var ops = st.operatives || [];
    var candsAll = ops.filter(function (o) { return o.hired === false; });
    var hiredAll = ops.filter(function (o) { return o.hired !== false; });
    var cands = recSortList(candsAll.filter(recMatch));
    var hired = recSortList(hiredAll.filter(recMatch));
    var sig = lang() + '|' + Math.round(st.funds || 0) + '|' + ops.length + '|' + recFilter + '|' + recSort + '|lv' + (pf.lv || 1) + '|' +
      ops.map(function (o) { return o.id + (o.hired === false ? '0' : '1'); }).join(',') + '|' +
      pf.slots.map(function (s2) { return s2.op || '-'; }).join(',');
    if (el.dataset.sig === sig) return;
    el.dataset.sig = sig;
    var discPct = cmdHirePct();
    var candHtml = cands.length ? cands.map(function (o) {
      var base = o.fee || 0, cost = hireFeeFor(o);
      return '<li class="rec-row is-cand" data-rec-op="' + o.id + '">' +
        '<img class="rec-port" src="' + o.img + '" alt="">' +
        '<div class="rec-main"><b>' + o.callsign + '</b><small>' + roleText(o) + ' · ' + o.name + '</small>' +
          '<span class="rec-tag" data-tag="' + opTag(o) + '">' + L('T ' + opTag(o)) + '</span></div>' +
        '<span class="rec-fee mono" data-base="' + base + '" data-cost="' + cost + '"' + (discPct > 0 ? ' title="' + LF('CMD DISC TIP', pf.lv || 1, discPct, fmtC(base)) + '"' : '') + '>$' + fmtC(cost) + (discPct > 0 ? '<em class="rec-disc">' + LF('CMD DISC', discPct) + '</em>' : '') + '</span>' +
        '<button type="button" class="rec-btn rec-hire" data-pano-recruit="hire" data-op="' + o.id + '"' + ((st.funds || 0) < cost ? ' disabled' : '') + '>' + L('HIRE') + '</button>' +
      '</li>';
    }).join('') : '<li class="rec-empty" data-empty="cand">' + L(candsAll.length ? 'NO MATCH' : 'NO CANDIDATES') + '</li>';
    var hiredHtml = hired.map(function (o) {
      var slots = '';
      for (var k = 0; k < SLOT_N; k++) {
        var on = pf.slots[k] && pf.slots[k].op === o.id;
        slots += '<button type="button" class="rec-slot' + (on ? ' is-on' : '') + '" data-pano-recslot="' + k + '" data-op="' + o.id + '" title="' + L('SLOT') + ' ' + (k + 1) + '">S' + (k + 1) + '</button>';
      }
      return '<li class="rec-row is-hired" data-rec-op="' + o.id + '">' +
        '<img class="rec-port" src="' + o.img + '" alt="">' +
        '<div class="rec-main"><b>' + o.callsign + '</b><small>' + roleText(o) + ' · ' + o.name + '</small>' +
          '<span class="rec-tag" data-tag="' + opTag(o) + '">' + L('T ' + opTag(o)) + '</span></div>' +
        '<div class="rec-slots">' + slots + '</div>' +
        '<button type="button" class="rec-btn rec-fire" data-pano-recruit="dismiss" data-op="' + o.id + '">' + L('DISMISS') + '</button>' +
      '</li>';
    }).join('') || ('<li class="rec-empty" data-empty="roster">' + L('NO MATCH') + '</li>');
    /* 9th pass — concise trait filter chips + sort chips (is-on + aria-pressed) */
    var fbar = '<div class="rec-fbar" id="recFbar" role="group">' +
      REC_FILTERS.map(function (f) {
        var on = recFilter === f;
        return '<button type="button" class="rec-fchip' + (on ? ' is-on' : '') + '" data-pano-recfilter="' + f + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + (f === 'ALL' ? L('HF ALL') : L('T ' + f)) + '</button>';
      }).join('') +
      '<span class="rec-fsep"></span>' +
      REC_SORTS.map(function (s) {
        var on = recSort === s;
        return '<button type="button" class="rec-schip' + (on ? ' is-on' : '') + '" data-pano-recsort="' + s + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + L('S ' + s) + '</button>';
      }).join('') + '</div>';
    el.innerHTML =
      '<div class="sup-head"><b>' + L('RECRUIT') + '</b><span class="sup-cred">$' + fmtC(st.funds || 0) + '</span><button type="button" class="sup-x" id="panoRecruitClose" aria-label="Close">×</button></div>' +
      fbar +
      '<div class="sup-sec">' + L('CANDIDATES') + ' <span class="sup-cred">' + cands.length + '</span></div>' +
      '<ul class="rec-list">' + candHtml + '</ul>' +
      '<div class="sup-sec">' + L('ROSTER') + ' <span class="sup-cred">' + hired.length + '</span></div>' +
      '<ul class="rec-list">' + hiredHtml + '</ul>';
  }
  function panoHire(opId) {
    attachPf();
    var st = ST(), pf = PF(), op = opDef(opId);
    if (!op || op.hired !== false) return { ok: false, reason: 'nothire' };
    var base = op.fee || 0, fee = hireFeeFor(op);   /* 13th pass — CMD LV discount applied to the real signing fee */
    if ((st.funds || 0) < fee) { pToast(L('LOW FUNDS')); return { ok: false, reason: 'funds' }; }
    try {
      if (BL().hireOperative) BL().hireOperative(opId, fee);
      else { st.funds -= fee; op.hired = true; }
    } catch (e) { return { ok: false, reason: 'err' }; }
    pf.stats.hired = (pf.stats.hired || 0) + 1;
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    pToast(LF('HIRED', op.callsign, fmtC(fee)));
    return { ok: true, id: opId, fee: fee, base: base, pct: cmdHirePct() };
  }
  function panoDismiss(opId) {
    attachPf();
    var st = ST(), pf = PF(), op = opDef(opId);
    if (!op || op.hired === false) return { ok: false, reason: 'notfired' };
    if (!isObj(pf.duo)) pf.duo = duoDefaults();
    op.hired = false; op.status = 'Recruitable'; op.stCls = 'st-cyan'; op.training = null;
    if (st.prep && Array.isArray(st.prep.squad)) st.prep.squad = st.prep.squad.filter(function (id) { return id !== opId; });
    op.record = op.record || [];
    op.record.unshift({ day: 'DAY ' + st.day, time: '', opId: 'REL', title: 'CONTRACT RELEASED · BLACKLINE', outcome: 'RELEASED', hp: op.hp + '→' + op.hp, delta: 0, note: 'Returned to pool' });
    for (var k = 0; k < SLOT_N; k++) {
      if (pf.slots[k].op === opId) { pf.slots[k].op = null; pf.slots[k].on = false; RT[k] = freshRt(pf.slots[k]); RT[k].phase = 'IDLE'; }
    }
    var hs = hiredOps();
    if (!pf.duo.a || pf.duo.a === opId || !opDef(pf.duo.a) || opDef(pf.duo.a).hired === false) pf.duo.a = hs[0] ? hs[0].id : null;
    if (!pf.duo.b || pf.duo.b === opId || pf.duo.b === pf.duo.a || !opDef(pf.duo.b) || opDef(pf.duo.b).hired === false) pf.duo.b = (hs.filter(function (o) { return o.id !== pf.duo.a; })[0] || {}).id || null;
    pf.stats.dismissed = (pf.stats.dismissed || 0) + 1;
    try { if (BL().recalcReadiness) BL().recalcReadiness(); if (BL().paintTopbar) BL().paintTopbar(); } catch (e) {}
    try { if (BL().paintPersonnel) BL().paintPersonnel(); if (BL().paintPrepare) BL().paintPrepare(); } catch (e) {}
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    pToast(LF('DISMISSED', op.callsign));
    return { ok: true, id: opId };
  }
  function recruitAssign(opId, i) {
    attachPf();
    var pf = PF(), cfg = pf.slots[i], op = opDef(opId);
    if (!cfg || !op || op.hired === false) return false;
    if (cfg.op === opId) {
      cfg.op = null; cfg.on = false; RT[i] = freshRt(cfg); RT[i].phase = 'IDLE';
      dirty = true; pfFlush(); renderAll(true);
      pToast(LF('UNASSIGNED', op.callsign));
      return true;
    }
    cfg.on = true;
    var ok = setOperative(i, opId);
    if (ok) pToast(LF('ASSIGNED', op.callsign, i + 1));
    return ok;
  }

  /* ══════════════════════════════════════════════════════════
     DUO STRIKE — 2-operative night boss raid
     ══════════════════════════════════════════════════════════ */
  function duoPair() {
    var d = PF() && PF().duo; if (!d) return null;
    var a = opDef(d.a), b = opDef(d.b);
    if (!a || !b || a.id === b.id || a.hired === false || b.hired === false) return null;
    return [a, b];
  }
  function duoCombo(a, b) {
    if (!a || !b) return DUO_SYNC;
    var k = [a.roleKey || 'assault', b.roleKey || 'assault'].sort().join('+');
    return DUO_COMBOS[k] || DUO_SYNC;
  }
  function duoPush(code) {
    var d = PF().duo;
    var e = [code];
    for (var a = 1; a < arguments.length; a++) e.push(arguments[a]);
    e.push(Date.now());
    d.log.push(e); if (d.log.length > 6) d.log.shift();
    dirty = true;
  }
  function duoSetZone(k) {
    attachPf();
    var d = PF().duo; if (!d || d.phase === 'RAID') return false;
    if (duoZone(k).k !== k) return false;
    d.zone = k; d.armPl = 0; d.armMax = 0; d.brk = false; d.stimT = 0;   /* 11th/12th pass — plate preview + DUO STIM reset */ d.p2Cnt = 0;   /* 13th pass */ d.regT = 0;   /* 14th pass — REGEN timer reset */
    dirty = true; pfFlush(); renderAll(true); return true;
  }
  function duoSetPick(slot, opId) {
    attachPf();
    var d = PF().duo; if (!d || d.phase === 'RAID') return false;
    var op = opDef(opId); if (!op || op.hired === false) return false;
    var other = slot === 'a' ? d.b : d.a;
    if (other === opId) {   /* swap the two seats instead of duplicating */
      if (slot === 'a') d.b = d.a; else d.a = d.b;
    }
    if (slot === 'a') d.a = opId; else d.b = opId;
    dirty = true; pfFlush(); renderAll(true); return true;
  }
  function duoStart(zoneKey, a, b) {
    attachPf();
    var pf = PF(), d = pf.duo;
    if (!d) return { ok: false };
    if (d.phase === 'RAID') { pToast(L('DUO BUSY')); return { ok: false, reason: 'busy' }; }
    if (zoneKey !== undefined && DUO_ZONES.some(function (z) { return z.k === zoneKey; })) d.zone = zoneKey;
    if (a && opDef(a)) d.a = a;
    if (b && opDef(b)) d.b = b;
    var pair = duoPair();
    if (!pair) { pToast(L('DUO NO PAIR')); return { ok: false, reason: 'pair' }; }
    var zone = duoZone(d.zone);
    d.phase = 'RAID'; d.t = 0; d.dur = zone.dur; d.hpA = 100; d.hpB = 100;
    d.bossHp = zone.bossHp; d.bossMax = zone.bossHp; d.atkT = zone.atk; d.m50 = false; d.m25 = false; d.log = [];
    d.armMax = zone.plate || 0; d.armPl = d.armMax; d.brk = false; d.stimT = 0;   /* 11th/12th pass — boss plate break gauge + DUO STIM */
    d.p2Cnt = 0;   /* 13th pass — PHASE 2 SURGE PULSE counter */
    d.regT = BOSS_REGEN_IV;   /* 14th pass — PHASE 2 REGEN timer (first heal 6s after plate break) */
    duoPush('D DEPLOY', zone.k);
    [pair[0], pair[1]].forEach(function (o) { var og = duoOpt(o); duoPush('D OPT', o.callsign, og.k, og.nightDmg.toFixed(2)); });
    [pair[0], pair[1]].forEach(function (o) { var wd = duoWeapon(o), mz = duoMuzzle(o), fmk = duoFire(o).mode; duoPush('D KIT', o.callsign, wd.k, wpnDuoDps(wd).toFixed(2), mz.k, fmk); });
    dirty = true; pfFlush(); renderAll(true);
    return { ok: true, zone: zone.k, a: pair[0].id, b: pair[1].id };
  }
  function duoAbort() {
    attachPf();
    var d = PF().duo; if (!d || d.phase !== 'RAID') return false;
    d.phase = 'IDLE'; d.t = 0; d.bossHp = 0; d.bossMax = 0; d.armPl = 0; d.armMax = 0; d.brk = false; d.stimT = 0; dirty = true; d.p2Cnt = 0; d.regT = 0; pfFlush(); renderAll(true);
    pToast(L('DUO ABORTED'));
    return true;
  }
  /* 12th pass — DUO STIM administration: spend 1 company STIM → 12s party dmg ×1.18 · taken ×1.08 */
  function duoUseStim() {
    attachPf();
    var pf = PF(), d = pf && pf.duo;
    if (!d || d.phase !== 'RAID') { pToast(L('NO ACTIVE RAID')); return { ok: false, reason: 'idle' }; }
    if (d.stimT > 0) { pToast(L('STIM ON')); return { ok: false, reason: 'active' }; }
    if ((pf.med.STIM || 0) <= 0) { pToast(L('NO STOCK')); return { ok: false, reason: 'stock' }; }
    pf.med.STIM -= 1;
    d.stimT = DUO_STIM_T;
    duoPush('D STIM');
    dirty = true; pfFlush(); renderAll(true);
    pToast(LF('DUO STIM USED', DUO_STIM_T));
    return { ok: true, stock: pf.med.STIM, stimT: d.stimT };
  }
  function duoWin(zone, combo, pair) {
    var pf = PF(), st = ST(), d = pf.duo;
    var rewMul = duoMods(pair).rew;   /* combo · trait/optics reward modifiers */
    var credits = Math.round(zone.credits * rewMul * rnd(0.9, 1.1));
    var xp = Math.round(zone.xp * rewMul);
    var parts = zone.parts;
    if (d.brk) parts += (zone.brkParts || 0);   /* 11th pass — broken plate clear bonus (WARDEN +4P · COLOSSUS +6P) */
    st.funds += credits; st.parts = (st.parts || 0) + parts;
    try { BL().finLog('INCOME', 'DUO STRIKE', 'DUO STRIKE · ' + zone.boss + ' · ' + pair[0].callsign + '+' + pair[1].callsign, credits); } catch (e) {}
    addXp(xp);
    /* loot boxes by grade: RARE guaranteed, EPIC roll */
    var pushed = [], extraParts = 0;
    function pushBox(t) {
      if (pf.boxes.length >= BOX_CAP) { extraParts += (t === 'EPIC' ? 24 : 12); return; }
      var g = null;
      if (Math.random() < (t === 'EPIC' ? 0.65 : 0.30)) g = rollGear(duoZone(d.zone), pf.orders, 1, Math.random);
      var box = t === 'EPIC'
        ? { rg: zone.k, c: Math.round(zone.credits * 0.9 * rewMul), x: zone.xp, p: zone.parts * 2, g: g, r: 2, t: 'EPIC', b: 1 }
        : { rg: zone.k, c: Math.round(zone.credits * 0.45 * rewMul), x: Math.round(zone.xp * 0.5), p: Math.round(zone.parts * 0.6), g: g, r: 1, t: 'RARE', b: 1 };
      pf.boxes.push(box); pushed.push(t);
      if (t === 'EPIC') weekProgress('epic', 1);
    }
    pushBox('RARE');
    if (Math.random() < zone.epic + (pair[0].roleKey === 'recon' || pair[1].roleKey === 'recon' ? 0.04 : 0) + (opTag(pair[0]) === 'MARKSMAN' || opTag(pair[1]) === 'MARKSMAN' ? 0.03 : 0)) pushBox('EPIC');
    if (extraParts) { st.parts += extraParts; parts += extraParts; }
    d.phase = 'WIN'; d.t = Math.min(d.t, zone.dur); d.wins = (d.wins || 0) + 1; d.runs = (d.runs || 0) + 1;
    pf.stats.duoWins = (pf.stats.duoWins || 0) + 1;
    weekProgress('boss', 1);
    duoPush('D WIN', zone.boss);
    dirty = true; pfFlush(); refreshApp(); renderAll(true);
    pToast(LF('DUO WIN', fmtC(credits), xp, pushed.map(function (t) { return L(t); }).join(' + ')));
    return { ok: true, credits: credits, xp: xp, parts: parts, boxes: pushed };
  }
  function duoLose() {
    var pf = PF(), d = pf.duo;
    d.phase = 'LOSS'; d.t = Math.min(d.t, d.dur); d.losses = (d.losses || 0) + 1; d.runs = (d.runs || 0) + 1;
    pf.stats.duoLosses = (pf.stats.duoLosses || 0) + 1;
    addXp(5);
    duoPush('D LOSS');
    dirty = true; pfFlush(); renderAll(true);
    pToast(LF('DUO LOSS', 5));
    return { ok: false, xp: 5 };
  }
  function duoSim(dt) {
    if (!(dt > 0)) return;
    var pf = PF(), d = pf && pf.duo; if (!d || d.phase !== 'RAID') return;
    var pair = duoPair(); if (!pair) { d.phase = 'IDLE'; return; }
    var zone = duoZone(d.zone), combo = duoCombo(pair[0], pair[1]);
    var mods = duoMods(pair), tmA = tagMods(pair[0]), tmB = tagMods(pair[1]);
    var left = dt, guard = 0;
    while (left > 0 && d.phase === 'RAID' && guard < 20000) {
      guard++;
      var step = Math.min(left, 0.5);
      d.t += step;
      var stimOn = d.stimT > 0;   /* 12th pass — DUO STIM party buff active for this step */
      if (d.stimT > 0) d.stimT = Math.max(0, d.stimT - step);
      /* TRIAGE — steady regen while standing */
      if (tmA.regen && d.hpA > 0) d.hpA = Math.min(100, d.hpA + tmA.regen * step);
      if (tmB.regen && d.hpB > 0) d.hpB = Math.min(100, d.hpB + tmB.regen * step);
      var dps = 0;
      if (d.hpA > 0) dps += DUO_DPS * (ROLE_DPS[pair[0].roleKey] || 1.0) * combo.dmg * mods.dpsA;
      if (d.hpB > 0) dps += DUO_DPS * (ROLE_DPS[pair[1].roleKey] || 1.0) * combo.dmg * mods.dpsB;
      dps *= (mods.sets && mods.sets.dmg) || 1;   /* 15th pass — RECON set: boss dmg ×1.04 per member (default kit ×1 → prior numbers unchanged) */
      var setTaken = (mods.sets && mods.sets.taken) || 1;   /* 15th pass — JUGG set: party taken ×0.96 per member */
      var brk0 = d.brk;   /* 14th pass — REGEN clock starts on the step after the plate breaks (full 6s window) */
      var armK = (mods.armMul || 1) * (d.brk ? PLATE_BREAK_MUL : 1) * (stimOn ? DUO_STIM_DMG : 1);   /* 11th/12th pass — broken plate ×1.18 · DUO STIM dmg ×1.18 */
      d.bossHp = Math.max(0, d.bossHp - dps * armK * step * rnd(0.9, 1.1));   /* 7th pass — boss armour class: PEN ×1.0/×1.08 · PART ×0.85 · BLUNT ×0.72 */
      if (!d.brk && d.armMax > 0) {
        /* 11th pass — plate wear follows the penetration / INC burn multipliers (armMul) */
        d.armPl = Math.max(0, (d.armPl || 0) - dps * (mods.armMul || 1) * step * PLATE_WEAR_K * (mods.plateWear || 1));   /* 15th pass — BREACHER set: boss plate wear ×1.08 per member */
        if (d.armPl <= 0 && d.bossHp > 0) { d.armPl = 0; d.brk = true; duoPush('D PLATE'); duoPush('D P2'); }   /* 12th pass — PHASE 2 on plate break */
      }
      if (!d.m50 && d.bossHp <= d.bossMax * 0.5) { d.m50 = true; duoPush('D BOSS', zone.boss, 50); }
      if (!d.m25 && d.bossHp <= d.bossMax * 0.25) { d.m25 = true; duoPush('D BOSS', zone.boss, 25); }
      if (d.bossHp <= 0) { duoWin(zone, combo, pair); return; }
      /* 14th pass — PHASE 2 boss REGEN: every BOSS_REGEN_IV 6s heals BOSS_REGEN_PCT 4% max HP (boss alive only) · INC anti-regen (1 = −50% · 2 = blocked) */
      if (d.brk && brk0) {
        if (!(d.regT > 0)) d.regT = BOSS_REGEN_IV;
        d.regT -= step;
        if (d.regT <= 0) {
          d.regT = BOSS_REGEN_IV;
          if (d.bossHp > 0 && d.bossHp < d.bossMax) {
            var regBase = Math.round(d.bossMax * duoRegenPct(zone));   /* 17th pass — per-zone REGEN (WARDEN 0.03 · COLOSSUS 0.035) */
            if (mods.inc >= 2) duoPush('D NOREG');
            else {
              var regAmt = mods.inc === 1 ? Math.round(regBase * 0.5) : regBase;
              d.bossHp = Math.min(d.bossMax, d.bossHp + regAmt);
              duoPush(mods.inc === 1 ? 'D REGEN HALF' : 'D REGEN', regAmt);
            }
          }
        }
      }
      d.atkT -= step;
      if (d.atkT <= 0) {
        d.atkT += zone.atk * mods.jam / (d.brk ? BOSS_P2_ATK : 1);   /* 12th pass — PHASE 2 attack cadence ×1.12 (JAMMER delays it) */
        var surge = false;   /* 13th pass — PHASE 2 SURGE PULSE: every BOSS_SURGE_EVERY-th attack deals ×BOSS_SURGE_MUL */
        if (d.brk) { d.p2Cnt = (d.p2Cnt || 0) + 1; if ((d.p2Cnt % BOSS_SURGE_EVERY) === 0) surge = true; }
        var hitA = d.hpA > 0 && (d.hpB <= 0 || Math.random() < 0.5);
        var dmg = zone.dmg * combo.def * (hitA ? mods.defA : mods.defB) * rnd(0.85, 1.15) * setTaken * (stimOn ? DUO_STIM_TAKEN : 1);   /* 12th pass — DUO STIM trade-off: taken ×1.08 · 15th pass JUGG set ×0.96 */
        if (surge) { dmg *= BOSS_SURGE_MUL; duoPush('D SURGE'); }
        if (hitA) {
          d.hpA = Math.max(0, d.hpA - dmg);
          if (d.hpA <= 0) duoPush('D DOWN', pair[0].callsign); else duoPush('D HIT', pair[0].callsign, Math.round(d.hpA));
        } else {
          d.hpB = Math.max(0, d.hpB - dmg);
          if (d.hpB <= 0) duoPush('D DOWN', pair[1].callsign); else duoPush('D HIT', pair[1].callsign, Math.round(d.hpB));
        }
        if (d.hpA <= 0 && d.hpB <= 0) { duoLose(); return; }
      }
      if (d.t >= zone.dur) { duoLose(); return; }
      left -= step;
    }
    dirty = true;
  }

  function duoHtml() {
    var tabs = DUO_ZONES.map(function (z) {
      return '<button type="button" class="duo-zone" data-pano-duozone="' + z.k + '" id="duoZone_' + z.k + '"><b id="duoZoneN_' + z.k + '">' + z.name + '</b><i id="duoZoneI_' + z.k + '">T' + z.threat + ' · ' + z.risk + '</i></button>';
    }).join('');
    function card(slot) {
      return '<article class="duo-op" id="duoOp_' + slot + '">' +
        '<div class="duo-op-top"><span class="duo-port"><img id="duoPort_' + slot + '" alt="" src="assets/op_latch.webp"></span><span class="duo-st" id="duoSt_' + slot + '">STANDBY</span></div>' +
        '<b class="duo-name" id="duoName_' + slot + '">—</b><small class="duo-role" id="duoRole_' + slot + '">—</small>' +
        '<div class="duo-tags"><span class="duo-tag" id="duoTag_' + slot + '">—</span><span class="duo-tag duo-opt" id="duoOpt_' + slot + '">—</span></div>' +
        '<div class="duo-hprow"><i class="duo-hpbar"><u id="duoHpFill_' + slot + '"></u></i><span class="duo-hpv mono" id="duoHp_' + slot + '">100</span></div>' +
        '<select class="ps-sel duo-sel" id="duoPick_' + slot + '" data-duo-pick="' + slot + '" aria-label="Duo operative"></select>' +
      '</article>';
    }
    return '<div class="duo-wrap" id="duoWrap">' +
      '<div class="duo-top">' +
        '<div class="duo-zones" role="tablist">' + tabs + '</div>' +
        '<div class="duo-rec"><span class="duo-rec-k" id="duoRecK">RECORD</span> <b id="duoRec">—</b></div>' +
      '</div>' +
      '<div class="duo-main">' +
        '<div class="duo-team">' + card('a') + card('b') + '</div>' +
        '<div class="duo-boss" id="duoBoss">' +
          '<div class="duo-boss-h"><span class="duo-b-k" id="duoBossK">BOSS</span><b id="duoBossName">WARDEN</b><span class="duo-p2" id="duoP2" hidden>P2</span><span class="duo-stimb" id="duoStimBadge" hidden>STIM 12s</span><span class="duo-surge" id="duoSurge" hidden>SURGE</span><span class="duo-risk" id="duoRisk">SEVERE</span></div>' +
          '<i class="duo-bossbar"><u id="duoBossFill"></u></i>' +
          '<div class="duo-boss-sub"><span id="duoBossHp" class="mono">400 / 400</span><span class="duo-arm" id="duoArm" data-res="PEN">CL.4 · PEN</span><span class="duo-regen" id="duoRegen" hidden>REGEN</span><span class="duo-plate" id="duoPlate"><b id="duoPlateTxt">PLATE 120/120</b><i class="duo-pbar"><u id="duoPlateFill"></u></i></span><span class="duo-burn" id="duoBurn" hidden>BURN ×1.05</span><span id="duoTimer" class="mono">00:46</span></div>' +
          '<div class="duo-rew" id="duoRew"></div>' +
          '<div class="duo-mods mono" id="duoMods"></div>' +
          '<div class="duo-sets mono" id="duoSets" hidden></div>' +   /* 15th pass — active KIT SET BONUS chips in the duo fight */
          '<ul class="duo-loglist" id="duoLogList"></ul>' +
        '</div>' +
      '</div>' +
      '<div class="duo-foot">' +
        '<div class="duo-combo" id="duoCombo"></div>' +
        '<button type="button" class="pano-btn duo-stim" id="duoStimBtn"><b id="duoStimLbl">STIM 0</b></button>' +
        '<button type="button" class="pano-btn duo-go" id="duoGo"><b id="duoGoLbl">DEPLOY DUO</b></button>' +
        '<button type="button" class="pano-btn duo-ab" id="duoAbort"><b id="duoAbortLbl">ABORT</b></button>' +
      '</div>' +
    '</div>';
  }

  var duoRosterSig = '';
  function renderDuo() {
    if (mode !== 'duo' || ST().screen !== 'monitor') return;
    var pf = PF(), d = pf.duo; if (!d || !byId('duoWrap')) return;
    var zone = duoZone(d.zone);
    var inRun = d.phase === 'RAID';
    /* zone tabs */
    DUO_ZONES.forEach(function (z) {
      var on = z.k === zone.k;
      var b = byId('duoZone_' + z.k); if (b) { b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); b.disabled = inRun; }
      setText('duoZoneN_' + z.k, L(z.name));
      setText('duoZoneI_' + z.k, 'T' + z.threat + ' · ' + L(z.risk));
    });
    /* party selects */
    var sig = rosterSig() + '|' + d.a + '|' + d.b + '|' + (inRun ? '1' : '0');
    if (sig !== duoRosterSig) {
      duoRosterSig = sig;
      var ops = hiredOps();
      ['a', 'b'].forEach(function (slot) {
        var sel = byId('duoPick_' + slot); if (!sel) return;
        sel.innerHTML = ops.map(function (o) { return '<option value="' + o.id + '">' + o.callsign + ' · ' + roleText(o) + '</option>'; }).join('');
        sel.value = slot === 'a' ? d.a : d.b;
        sel.disabled = inRun;
      });
    }
    /* operative cards */
    [['a', d.a, d.hpA], ['b', d.b, d.hpB]].forEach(function (x) {
      var slot = x[0], op = opDef(x[1]), hp = Math.max(0, Math.round(x[2]));
      var port = byId('duoPort_' + slot);
      if (op) {
        if (port && port.getAttribute('src') !== op.img) port.setAttribute('src', op.img);
        setText('duoName_' + slot, op.callsign); setText('duoRole_' + slot, roleText(op));
      } else { setText('duoName_' + slot, '—'); setText('duoRole_' + slot, '—'); }
      var tgKey = op ? opTag(op) : '';
      setText('duoTag_' + slot, tgKey ? L('T ' + tgKey) : '—');
      var tgEl = byId('duoTag_' + slot); if (tgEl) { tgEl.dataset.tag = tgKey; tgEl.title = tgKey ? L('TK ' + tgKey) : ''; }
      var optKey = op ? duoOpt(op).k : 'NONE';
      setText('duoOpt_' + slot, op ? L('OPT ' + optKey) : '—');
      var optEl = byId('duoOpt_' + slot); if (optEl) { optEl.dataset.opt = optKey; optEl.classList.toggle('is-on', optKey !== 'NONE'); }
      setText('duoHp_' + slot, String(hp));
      setW('duoHpFill_' + slot, hp);
      var stt = !inRun && d.phase !== 'WIN' && d.phase !== 'LOSS' ? 'STANDBY' : (hp <= 0 ? 'DOWNED' : 'ENGAGED');
      if (d.phase === 'IDLE') stt = 'STANDBY';
      setText('duoSt_' + slot, L(stt));
      var stEl = byId('duoSt_' + slot); if (stEl) stEl.dataset.st = stt.toLowerCase();
      var card = byId('duoOp_' + slot); if (card) { card.classList.toggle('is-down', hp <= 0); card.classList.toggle('is-live', inRun && hp > 0); }
      var s2 = byId('duoPick_' + slot); if (s2 && document.activeElement !== s2) s2.value = slot === 'a' ? (d.a || '') : (d.b || '');
    });
    /* boss */
    setText('duoBossK', L('BOSS')); setText('duoBossName', zone.boss); setText('duoRisk', L(zone.risk));
    var rk = byId('duoRisk'); if (rk) { rk.dataset.risk = zone.risk.toLowerCase(); rk.classList.toggle('is-on', true); }
    var bhp = inRun ? d.bossHp : (d.phase === 'WIN' ? 0 : zone.bossHp);
    var bmax = inRun ? d.bossMax : zone.bossHp;
    setW('duoBossFill', bmax > 0 ? (bhp / bmax) * 100 : 0);
    setText('duoBossHp', Math.round(bhp) + ' / ' + bmax);
    var remain = inRun ? Math.max(0, d.dur - d.t) : zone.dur;
    setText('duoTimer', pad2(Math.floor(remain / 60)) + ':' + pad2(Math.floor(remain % 60)));
    var pairNow = [opDef(d.a), opDef(d.b)];
    var combo = duoCombo(pairNow[0], pairNow[1]);
    setText('duoRew', LF('MOD REWARD', fmtC(zone.credits), zone.xp, zone.parts, Math.round(zone.epic * 100)));
    setText('duoCombo', LF('COMBO LINE', L(combo.k), combo.dmg.toFixed(2), combo.def.toFixed(2), combo.rew.toFixed(2)));
    var dm = duoMods(pairNow);
    var nightMul = (pairNow[0] && pairNow[1]) ? (duoOpt(pairNow[0]).nightDmg + duoOpt(pairNow[1]).nightDmg) / 2 : 1;
    setText('duoMods', LF('DUO MODS', nightMul.toFixed(2), dm.wpn.toFixed(2), dm.mz.toFixed(2), dm.dmg.toFixed(2), dm.taken.toFixed(2), dm.rew.toFixed(2), dm.fire.toFixed(2)));
    setText('duoArm', LF('BOSS ARM', dm.armCl, L('A ' + dm.arm), dm.pen));
    var armEl = byId('duoArm');
    if (armEl) { armEl.dataset.res = dm.arm; armEl.dataset.cl = String(dm.armCl); armEl.title = LF('BOSS ARM TIP', dm.armCl, dm.armNeed, dm.pen) + ' · ×' + dm.armMul.toFixed(2) + (dm.inc > 0 ? ' · ' + LF('DUO BURN', dm.burnMul.toFixed(2)) : ''); }
    /* 10th pass — INC ammo in the party → concise BURN badge + tooltip on the DUO MODS line */
    var burnEl = byId('duoBurn');
    if (burnEl) {
      if (dm.inc > 0) { burnEl.hidden = false; setText('duoBurn', LF('DUO BURN', dm.burnMul.toFixed(2))); burnEl.title = LF('DUO BURN TIP', dm.burnMul.toFixed(2), Math.round(dm.burnArm * 100)); }
      else { burnEl.hidden = true; burnEl.title = ''; }
    }
    var modsEl = byId('duoMods');
    if (modsEl) { var mTip = dm.inc > 0 ? LF('DUO BURN TIP', dm.burnMul.toFixed(2), Math.round(dm.burnArm * 100)) : ''; if (modsEl.title !== mTip) modsEl.title = mTip; }
    /* 15th pass — DUO KIT SET BONUS chips: only the sets carried by the two party slots (hidden when none) */
    var dsEl = byId('duoSets');
    if (dsEl) {
      var dss = dm.sets || { n: 0, keys: [], cnt: {} };
      var dsOn = dss.n > 0 && !!(pairNow[0] && pairNow[1]);
      dsEl.hidden = !dsOn;
      dsEl.dataset.n = String(dsOn ? dss.n : 0);
      dsEl.dataset.sets = dsOn ? dss.keys.join(',') : '';
      var dsHtml = dsOn ? dss.keys.map(function (k) {
        var c = dss.cnt[k];
        if (k === 'RECON') return '<span class="duo-set is-on" data-set="RECON" data-cnt="' + c + '">' + LF('DUO SET RECON', c, (1 + DUO_SET_RECON_DMG * c).toFixed(2)) + '</span>';
        if (k === 'JUGG') return '<span class="duo-set is-on" data-set="JUGG" data-cnt="' + c + '">' + LF('DUO SET JUGG', c, (1 - DUO_SET_JUGG_TAKEN * c).toFixed(2)) + '</span>';
        if (k === 'GHOST') return '<span class="duo-set is-on" data-set="GHOST" data-cnt="' + c + '">' + LF('DUO SET GHOST', c, Math.round(DUO_SET_GHOST_ATK * c * 100)) + '</span>';
        if (k === 'DEADEYE') return '<span class="duo-set is-on" data-set="DEADEYE" data-cnt="' + c + '">' + LF('DUO SET DEADEYE', c, (1 + DUO_SET_DEADEYE_DMG * c).toFixed(2)) + '</span>';   /* 16th pass */
        if (k === 'SKIRMISHER') return '<span class="duo-set is-on" data-set="SKIRMISHER" data-cnt="' + c + '">' + LF('DUO SET SKIRMISHER', c, (1 + DUO_SET_SKIRMISHER_DMG * c).toFixed(2)) + '</span>';   /* 17th pass */
        return '<span class="duo-set is-on" data-set="BREACHER" data-cnt="' + c + '">' + LF('DUO SET BREACHER', c, Math.round(DUO_SET_BREACHER_PLATE * c * 100)) + '</span>';
      }).join('') : '';
      if (dsEl.dataset.sig !== dsHtml) { dsEl.dataset.sig = dsHtml; dsEl.innerHTML = dsHtml; }
      var dsTip = dsOn ? L('DUO SETS TIP') : '';
      if (dsEl.title !== dsTip) dsEl.title = dsTip;
    }
    /* 11th pass — boss plate break gauge badge + mini bar */
    var plEl = byId('duoPlate');
    if (plEl) {
      var runPlate = (d.phase === 'RAID' || d.phase === 'WIN' || d.phase === 'LOSS') && (d.armMax > 0);
      var plMax = runPlate ? d.armMax : (zone.plate || 0);
      var plCur = runPlate ? Math.max(0, Math.round(d.armPl || 0)) : plMax;
      var plBrk = runPlate && (!!d.brk || plCur <= 0);
      plEl.classList.toggle('is-brk', plBrk);
      plEl.dataset.brk = plBrk ? '1' : '0';
      plEl.dataset.plate = String(plCur); plEl.dataset.max = String(plMax);
      setText('duoPlateTxt', plBrk ? L('PLATE BROKEN') : LF('PLATE FMT', plCur, plMax));
      setW('duoPlateFill', plMax > 0 ? ((plBrk ? 0 : plCur) / plMax) * 100 : 0);
      var plTip = plBrk ? LF('PLATE BRK TIP', zone.brkParts || 0) : LF('PLATE TIP', plCur, plMax, zone.brkParts || 0);
      if (plEl.title !== plTip) plEl.title = plTip;
    }
    /* 12th pass — boss PHASE 2 badge (broken plate) + DUO STIM badge */
    var p2El = byId('duoP2');
    if (p2El) {
      var p2On = !!d.brk && d.phase !== 'IDLE';
      p2El.hidden = !p2On;
      p2El.classList.toggle('is-on', p2On);
      p2El.dataset.on = p2On ? '1' : '0';
      var p2Tip = L('P2 TIP');
      if (p2El.title !== p2Tip) p2El.title = p2Tip;
    }
    /* 13th pass — SURGE PULSE badge: PHASE 2 attack counter 'P2 · n/3' → 'SURGE' flash on every 3rd attack */
    var sgEl = byId('duoSurge');
    if (sgEl) {
      var sgOn = !!d.brk && d.phase !== 'IDLE';
      var sgCnt = d.p2Cnt || 0, sgMod = sgCnt % BOSS_SURGE_EVERY;
      var sgHot = sgOn && sgCnt > 0 && sgMod === 0;
      sgEl.hidden = !sgOn;
      sgEl.classList.toggle('is-on', sgOn);
      sgEl.classList.toggle('is-hot', sgHot);
      sgEl.dataset.cnt = String(sgCnt);
      if (sgHot) { if (sgEl.dataset.sig !== 'hot') { sgEl.dataset.sig = 'hot'; sgEl.textContent = L('SURGE TAG'); } }
      else {
        var sgTxt = LF('SURGE CNT', sgMod, BOSS_SURGE_EVERY), sgPref = 'P2 · ';
        var sgHtml = sgTxt.indexOf(sgPref) === 0 ? '<i class="duo-sg-k">P2 · </i>' + sgTxt.slice(sgPref.length) : sgTxt;
        if (sgEl.dataset.sig !== sgHtml) { sgEl.dataset.sig = sgHtml; sgEl.innerHTML = sgHtml; }
      }
      var sgTip = L('SURGE TIP');
      if (sgEl.title !== sgTip) sgEl.title = sgTip;
    }
    /* 14th pass — PHASE 2 boss REGEN badge: REGEN / REG −50% / ANTI-REG (INC in the party) */
    var rgEl = byId('duoRegen');
    if (rgEl) {
      var rgOn = !!d.brk && d.phase !== 'IDLE';
      rgEl.hidden = !rgOn;
      rgEl.classList.toggle('is-on', rgOn);
      var rgInc = (pairNow[0] && pairNow[1]) ? dm.inc : 0;
      var rgMode = rgInc >= 2 ? 'block' : rgInc === 1 ? 'half' : 'full';
      rgEl.classList.toggle('is-half', rgMode === 'half');
      rgEl.classList.toggle('is-block', rgMode === 'block');
      rgEl.dataset.mode = rgMode;
      var rgBase = Math.round((inRun ? d.bossMax : zone.bossHp) * duoRegenPct(zone));   /* 17th pass — per-zone REGEN amount in the badge tooltip */
      var rgAmt = rgMode === 'block' ? 0 : rgMode === 'half' ? Math.round(rgBase * 0.5) : rgBase;
      setText('duoRegen', rgMode === 'block' ? L('REGEN BLOCK TAG') : rgMode === 'half' ? L('REGEN HALF TAG') : L('REGEN TAG'));
      var rgTip = rgMode === 'block' ? L('REGEN BLOCK TIP') : LF(rgMode === 'half' ? 'REGEN HALF TIP' : 'REGEN TIP', rgAmt, String(BOSS_REGEN_IV));
      if (rgEl.title !== rgTip) rgEl.title = rgTip;
    }
    var sbEl = byId('duoStimBadge');
    if (sbEl) {
      var sbSec = inRun ? Math.max(0, d.stimT || 0) : 0;
      sbEl.hidden = sbSec <= 0;
      sbEl.classList.toggle('is-on', sbSec > 0);
      sbEl.dataset.sec = String(Math.ceil(sbSec));
      setText('duoStimBadge', L('STIM') + ' ' + Math.ceil(sbSec) + 's');
      var sbTip = LF('DUO STIM TIP', Math.ceil(sbSec));
      if (sbEl.title !== sbTip) sbEl.title = sbTip;
    }
    var cb = byId('duoCombo'); if (cb) cb.dataset.combo = combo.k;
    var listEl = byId('duoLogList');
    if (listEl) {
      var rows = d.log.slice(-6).reverse();
      var html = rows.length ? rows.map(function (e, k) {
        return '<li class="duo-li' + (k === 0 ? ' is-new' : '') + '" data-code="' + e[0] + '">' + logText(e) + '</li>';
      }).join('') : '<li class="duo-li is-empty">—</li>';
      if (listEl.dataset.sig !== html) { listEl.dataset.sig = html; listEl.innerHTML = html; }
    }
    setText('duoRecK', L('RECORD'));
    var recEl = byId('duoRec'); if (recEl) recEl.textContent = L('WINS') + ' ' + (d.wins || 0) + ' · ' + L('LOSSES') + ' ' + (d.losses || 0) + ' · ' + L('RUNS') + ' ' + (d.runs || 0);
    var go = byId('duoGo'), ab = byId('duoAbort');
    if (go) { setText('duoGoLbl', L('DUO DEPLOY')); go.disabled = inRun || !duoPair(); }
    if (ab) { setText('duoAbortLbl', L('DUO ABORT')); ab.disabled = !inRun; }
    var stimBtn = byId('duoStimBtn'), stimLbl = byId('duoStimLbl');
    if (stimBtn) {
      var stk = (pf.med && pf.med.STIM) || 0;
      setText('duoStimLbl', L('MED STIM') + ' ' + stk);
      stimBtn.disabled = !inRun || stk <= 0 || (d.stimT || 0) > 0;
      stimBtn.classList.toggle('is-on', inRun && (d.stimT || 0) > 0);
      var stimTip = LF('DUO STIM TIP', DUO_STIM_T);
      if (stimBtn.title !== stimTip) stimBtn.title = stimTip;
    }
    var wrap = byId('duoWrap'); if (wrap) { wrap.classList.toggle('is-run', inRun); wrap.dataset.phase = (d.phase || 'IDLE').toLowerCase(); }
  }

  /* ══════════════════════════════════════════════════════════
     OPS — DEAD DROP timed contracts · WEEKLY OP · EPIC crate
     ══════════════════════════════════════════════════════════ */
  function opsHtml() {
    return '<div class="ops-wrap" id="opsWrap">' +
      '<div class="ops-head"><b id="insTitle">INSURANCE</b><span id="insSub">0 PENDING · 0 READY</span></div>' +
      '<div class="ins-tier" id="insTier"><span class="ins-tier-k" id="insTierK">TIER</span>' +
        '<button type="button" class="ins-tb" id="insTierSTD" data-pano-instier="STD">STD · 70%</button>' +
        '<button type="button" class="ins-tb" id="insTierPREM" data-pano-instier="PREM">PREM · 92% · $600</button>' +
        '<span class="ins-tier-d" id="insTierD"></span></div>' +
      '<ul class="ins-list" id="insList"></ul>' +
      '<div class="ops-head"><b id="insHistT">HISTORY</b><span id="insHistSub"></span>' +
        '<div class="ins-hf" id="insHistF">' + HF_KEYS.map(function (k) { return '<button type="button" class="hf-b" id="hf' + k + '" data-pano-hf="' + k + '">' + k + '</button>'; }).join('') + '</div></div>' +
      '<ul class="ins-hist" id="insHist"></ul>' +
      '<div class="ops-head"><b id="opsTitle">DEAD DROP</b><span id="opsSub">DAILY · TIMED</span></div>' +
      '<ul class="dd-list" id="ddList"></ul>' +
      '<div class="ops-head"><b id="wkTitle">WEEKLY OP</b><span id="wkSub">DUO STRIKE</span></div>' +
      '<div class="wk-card" id="wkCard">' +
        '<div class="wk-rows" id="wkRows"></div>' +
        '<div class="wk-foot"><span class="wk-rew" id="wkRew"></span><button type="button" class="dd-btn wk-btn" id="wkClaim">LOCKED</button></div>' +
      '</div>' +
    '</div>';
  }
  var opsDdSig = '', opsWkSig = '', opsInsSig = '', insHistFilter = 'ALL';
  function setInsHistFilter(f) {
    if (HF_KEYS.indexOf(f) < 0) return false;
    if (insHistFilter === f) return true;
    insHistFilter = f; renderOps(); return true;
  }
  function opsClock(sec) { sec = Math.max(0, Math.round(sec)); return pad2(Math.floor(sec / 60)) + ':' + pad2(sec % 60); }
  function renderOps() {
    if (mode !== 'ops' || ST().screen !== 'monitor') return;
    var pf = PF(); if (!pf || !byId('opsWrap')) return;
    ensureDeadDrop(); ensureWeek();
    insTick();
    var now = Date.now(), w = pf.week;
    setText('opsTitle', L('DEAD DROP')); setText('opsSub', L('DD DAILY'));
    setText('wkTitle', L('WEEKLY OP')); setText('wkSub', L('DUO STRIKE') + ' · ' + L('WEEKLY') + ' ' + (w.key || ''));
    /* INSURANCE RECOVERY — pending countdown · RECOVERED → CLAIM · LOST */
    var insEl = byId('insList');
    if (insEl) {
      var iq = (pf.insQueue || []).slice().reverse(), ic = insCounts();
      setText('insTitle', L('INSURANCE'));
      setText('insSub', LF('INS COUNT', ic.pending, ic.ready));
      /* 7th pass — tier toggle STD / PREM + concise tier description */
      var curTier = insTierOf();
      if (byId('insTierSTD')) { setText('insTierSTD', L('INS T STD')); var tbS = byId('insTierSTD'); tbS.classList.toggle('is-on', curTier === 'STD'); tbS.title = L('INS TDESC STD'); tbS.setAttribute('aria-pressed', curTier === 'STD' ? 'true' : 'false'); }
      if (byId('insTierPREM')) { setText('insTierPREM', L('INS T PREM')); var tbP = byId('insTierPREM'); tbP.classList.toggle('is-on', curTier === 'PREM'); tbP.title = L('INS TDESC PREM'); tbP.setAttribute('aria-pressed', curTier === 'PREM' ? 'true' : 'false'); }
      setText('insTierK', L('INS TIER'));
      setText('insTierD', L('INS TDESC ' + curTier));
      var isig = lang() + '|' + curTier + '|' + iq.map(function (e) { return e.id + ':' + e.state + ':' + e.slot + ':' + e.cs + ':' + (e.tier || 'STD') + ':' + kitText(e.kit); }).join(',');
      if (isig !== opsInsSig) {
        opsInsSig = isig;
        insEl.innerHTML = iq.length ? iq.map(function (e, idx) {
          var tagK = e.state === 'PENDING' ? 'INS PENDING' : e.state === 'RECOVERED' ? 'INS REC' : e.state === 'LOST' ? 'INS LOST' : 'CLAIMED';
          var right = e.state === 'PENDING' ? '<span class="ins-t mono" id="insT' + idx + '">' + opsClock((e.due - now) / 1000) + '</span>'
            : e.state === 'RECOVERED' ? '<button type="button" class="ins-btn" data-pano-ins="claim" data-id="' + e.id + '">' + L('CLAIM') + '</button>'
            : '';
          return '<li class="ins-row is-' + e.state.toLowerCase() + '" data-ins="' + e.id + '" data-state="' + e.state + '">' +
            '<span class="ins-cs">' + e.cs + '</span>' +
            '<em class="ins-tierm mono" data-t="' + (e.tier || 'STD') + '">' + (e.tier || 'STD') + '</em>' +
            '<em class="ins-kit" title="' + kitText(e.kit) + '">' + kitText(e.kit) + '</em>' +
            '<span class="ins-tag mono' + (e.state === 'RECOVERED' ? ' is-ok' : e.state === 'LOST' ? ' is-lost' : '') + '">' + L(tagK) + '</span>' + right + '</li>';
        }).join('') : '<li class="ins-empty">' + L('INS NONE') + '</li>';
      }
      iq.forEach(function (e, idx) { if (e.state === 'PENDING') setText('insT' + idx, opsClock((e.due - now) / 1000)); });
      /* 7th pass — recent recovery history (max 8, newest first) · 8th pass tier filter ALL / STD / PREM */
      setText('insHistT', L('INS HIST'));
      HF_KEYS.forEach(function (k) {
        var hb = byId('hf' + k);
        if (!hb) return;
        setText('hf' + k, L('HF ' + k));
        hb.classList.toggle('is-on', insHistFilter === k);
        hb.setAttribute('aria-pressed', insHistFilter === k ? 'true' : 'false');
        hb.dataset.on = insHistFilter === k ? '1' : '0';
      });
      var histEl = byId('insHist');
      if (histEl) {
        var allH = (pf.insHist || []).slice(-INS_HIST_CAP).sort(function (x, y) { return (y.at || 0) - (x.at || 0); });
        var hs = insHistFilter === 'ALL' ? allH : allH.filter(function (h) { return h.tier === insHistFilter; });
        var hsig = lang() + '|' + insHistFilter + '|' + hs.map(function (h) { return h.eid + ':' + h.state + ':' + h.tier + ':' + h.at + ':' + h.payout + ':' + h.parts + ':' + (h.restored ? 1 : 0) + ':' + h.cs; }).join(',');
        if (histEl.dataset.sig !== hsig) {
          histEl.dataset.sig = hsig;
          histEl.innerHTML = hs.length ? hs.map(function (h) {
            var stK = h.state === 'RECOVERED' ? 'INS REC' : h.state === 'LOST' ? 'INS LOST' : 'CLAIMED';
            var amt = h.state === 'LOST' ? '−$' + fmtC(h.val)
              : h.state === 'RECOVERED' ? '$' + fmtC(h.val)
              : h.restored ? L('INS H KIT') : '+$' + fmtC(h.payout) + (h.parts ? ' · +' + h.parts + 'P' : '');
            var hd = new Date(h.at);
            var hm = pad2(hd.getHours()) + ':' + pad2(hd.getMinutes());
            return '<li class="ins-hrow is-' + h.state.toLowerCase() + '" data-hstate="' + h.state + '">' +
              '<span class="ins-hcs">' + h.cs + '</span>' +
              '<span class="ins-htier" data-t="' + h.tier + '">' + h.tier + '</span>' +
              '<span class="ins-hstate">' + L(stK) + '</span>' +
              '<span class="ins-hamt mono">' + amt + '</span>' +
              '<span class="ins-htime mono">' + hm + '</span></li>';
          }).join('') : '<li class="ins-hempty">' + L('INS HIST NONE') + '</li>';
        }
      }
    }
    var listEl = byId('ddList');
    if (listEl) {
      var sig = lang() + '|' + pf.dd.list.map(function (c) { return c.id + ':' + c.state + ':' + c.prog + ':' + c.target + ':' + c.threat; }).join(',');
      if (sig !== opsDdSig) {
        opsDdSig = sig;
        listEl.innerHTML = pf.dd.list.map(function (c, idx) {
          var obj = c.kind === 'RAIDS' ? LF('DD RAIDS', c.target, c.threat) : LF('DD BOSS', c.target);
          var pct = clamp((c.prog / c.target) * 100, 0, 100);
          var btn;
          if (c.state === 'open') btn = '<button type="button" class="dd-btn" data-pano-dd="start" data-id="' + c.id + '">' + L('START') + '</button>';
          else if (c.state === 'active') btn = '<span class="dd-run mono">' + L('RUNNING') + ' · ' + c.prog + '/' + c.target + '</span>';
          else if (c.state === 'done') btn = '<button type="button" class="dd-btn is-claim" data-pano-dd="claim" data-id="' + c.id + '">' + L('CLAIM') + '</button>';
          else if (c.state === 'failed') btn = '<span class="dd-fl mono">' + L('DD FAILED') + ' · ' + c.prog + '/' + c.target + '</span>';
          else btn = '<button type="button" class="dd-btn" disabled>' + L('CLAIMED') + '</button>';
          return '<li class="dd-row is-' + c.state + '" data-dd="' + c.id + '">' +
            '<div class="dd-top"><b class="dd-name">' + L(c.tier) + '</b><span class="dd-obj">' + obj + '</span><span class="dd-timer mono" id="ddT' + idx + '">' + opsClock(c.time) + '</span></div>' +
            '<i class="dd-track"><u style="width:' + pct.toFixed(0) + '%"></u></i>' +
            '<div class="dd-bot"><span class="dd-rew"><em>+$' + fmtC(c.funds) + '</em><em>+' + c.cr + ' CR</em><em>+' + c.xp + ' XP</em></span>' + btn + '</div>' +
          '</li>';
        }).join('');
      }
      pf.dd.list.forEach(function (c, idx) {
        var txt = c.state === 'active' ? opsClock((c.dl - now) / 1000) : c.state === 'open' ? opsClock(c.time) : c.state === 'failed' ? L('DD FAILED') : c.state === 'done' ? '00:00' : '—';
        setText('ddT' + idx, txt);
      });
    }
    var rows = byId('wkRows');
    var wsig = lang() + '|' + w.key + '|' + w.state + '|' + w.boss + ',' + w.bleed + ',' + w.epic;
    if (rows && wsig !== opsWkSig) {
      opsWkSig = wsig;
      rows.innerHTML = [['boss', 'WK BOSS'], ['bleed', 'WK BLEED'], ['epic', 'WK EPIC']].map(function (r) {
        var tgt = WEEK_TARGET[r[0]], cur = Math.min(tgt, w[r[0]] || 0);
        return '<div class="wk-row' + (cur >= tgt ? ' is-done' : '') + '"><span class="wk-k">' + LF(r[1], tgt) + '</span><span class="wk-p mono">' + cur + '/' + tgt + '</span><i class="wk-track"><u style="width:' + ((cur / tgt) * 100).toFixed(0) + '%"></u></i></div>';
      }).join('');
    }
    setText('wkRew', LF('WK REWARD', fmtC(WEEK_REWARD.funds), WEEK_REWARD.cr, WEEK_REWARD.xp));
    var wc = byId('wkClaim');
    if (wc) {
      var lbl = w.state === 'done' ? L('CLAIM') : w.state === 'claimed' ? L('CLAIMED') : L('WK LOCKED');
      if (wc.textContent !== lbl) wc.textContent = lbl;
      wc.disabled = w.state !== 'done';
      wc.classList.toggle('is-claim', w.state === 'done');
    }
  }
  var crateT = null, crateOpen = false;
  function hideCrate() {
    crateOpen = false; clearTimeout(crateT); crateT = null;
    var el = byId('panoCrate'); if (el) { el.classList.remove('is-on'); el.hidden = true; el.innerHTML = ''; }
    return true;
  }
  function showCrate(boxes) {
    var el = byId('panoCrate'); if (!el) return false;
    var c = 0, x = 0, p = 0, gears = [];
    (boxes || []).forEach(function (b) { c += b.c || 0; x += b.x || 0; p += b.p || 0; if (b.g) gears.push(String(b.g).toUpperCase()); });
    var gw = gears.length ? '<div class="crate-gear">' + LF('CRATE GEAR', gears.slice(0, 3).join(' · ')) + '</div>' : '';
    el.innerHTML = '<div class="crate-card" id="panoCrateCard">' +
      '<span class="crate-tag">EPIC</span>' +
      '<b class="crate-title">' + L('EPIC CRATE') + '</b>' +
      '<i class="crate-sub">' + LF('CRATE N', (boxes || []).length) + '</i>' +
      '<div class="crate-loot">' + LF('CRATE LOOT', fmtC(c), x, p) + '</div>' + gw +
      '<div class="crate-hint">' + L('CRATE HINT') + '</div>' +
    '</div>';
    el.hidden = false; el.classList.add('is-on'); crateOpen = true;
    clearTimeout(crateT); crateT = setTimeout(hideCrate, 4200);
    return true;
  }

  function adjtCmd() {
    attachPf();
    var pf = PF(); ensurePfRef(); pf = PF();
    var live = 0;
    for (var i = 0; i < SLOT_N; i++) if (pf.slots[i].on && pf.slots[i].op && RT[i].phase !== 'DOWN') live++;
    if (!live) { pToast(L('NO ACTIVE RAID')); return { ok: false, reason: 'idle' }; }
    if (!spendCR(ADJT_COST)) { pToast(L('NOT ENOUGH CR')); return { ok: false, reason: 'cr' }; }
    pf.stats.adjt = (pf.stats.adjt || 0) + 1;
    var b0 = pf.boxes.length, r0 = pf.stats.raids, x0 = pf.stats.xp || 0;
    var ctx = { adjt: true, dirty: true };
    simulate(3600, ctx);
    pfFlush(); refreshApp(); renderAll(true);
    var added = pf.boxes.length - b0, raids = pf.stats.raids - r0, xp = (pf.stats.xp || 0) - x0;
    pToast(LF('ADJT DONE', raids, added, xp));
    return { ok: true, raids: raids, boxes: added, xp: xp, totalBoxes: pf.boxes.length };
  }
  function refreshApp() {
    var b = BL(); if (!b) return;
    try { b.paintHQ(); } catch (e) {}
    var scr = ST().screen;
    try {
      if (scr === 'inventory') b.paintInventory();
      else if (scr === 'market') b.paintMarket();
      else if (scr === 'intel') b.paintIntel();
    } catch (e) {}
  }

  /* ══════════════════════════════════════════════════════════
     DOM — inject panels
     ══════════════════════════════════════════════════════════ */
  var mode = 'command';
  var wasLive = false;
  var domReady = false;

  function initDom() {
    if (domReady) return;
    domReady = true;
    /* 1) topbar command stat (click → 4-VIEW COMMAND) */
    var topMeta = $('.top-meta');
    if (topMeta) {
      var ts = document.createElement('button');
      ts.type = 'button'; ts.id = 'panoTopStat'; ts.className = 'pano-topstat'; ts.setAttribute('data-i18n-ignore', '');
      ts.innerHTML = '<span class="pts-lv"><i>LV</i><b id="panoTopLv">1</b></span>' +
        '<span class="pts-cr"><i>CR</i><b id="panoTopCr">180</b></span>' +
        '<span class="pts-bx"><i>▣</i><b id="panoTopBx">0</b></span>';
      topMeta.appendChild(ts);
    }
    /* 2) HQ context panel → COMMAND tab (CMD LV · CR · orders · BOUNTY) */
    var hqCtx = $('.ctx-set-hq');
    if (hqCtx) {
      var tabs = hqCtx.querySelector('.ctx-tabs');
      if (tabs) {
        var t = document.createElement('button');
        t.className = 'ctx-tab'; t.setAttribute('role', 'tab'); t.dataset.tab = 'cmd'; t.id = 'panoHqTab';
        t.textContent = 'CMD';
        tabs.appendChild(t);
      }
      var pane = document.createElement('div');
      pane.className = 'ctx-pane pano-hqcmd'; pane.dataset.pane = 'cmd'; pane.id = 'panoHqPane';
      pane.setAttribute('data-i18n-ignore', '');
      pane.innerHTML = hqPaneHtml();
      hqCtx.appendChild(pane);
    }
    /* 3) 04 monitor → mode tabs + single pane (original content) + 4-view command pane + DUO STRIKE pane */
    var mon = $('.screen[data-screen="monitor"]');
    if (mon) {
      var bar = document.createElement('div');
      bar.className = 'pano-modetabs'; bar.id = 'panoModeTabs'; bar.setAttribute('data-i18n-ignore', '');
      bar.innerHTML =
        '<div class="pm-title"><span class="step-badge sb-green">04</span><div class="pm-tt"><b id="panoModeTitle">4-VIEW COMMAND</b><i id="panoModeSub">KARSK CORRIDOR // 4 SLOTS</i></div></div>' +
        '<div class="pm-tabs" role="tablist">' +
          '<button type="button" class="pano-mode is-active" data-pano-mode="command" role="tab" id="panoModeCmd">4-VIEW COMMAND</button>' +
          '<button type="button" class="pano-mode" data-pano-mode="single" role="tab" id="panoModeSingle">SINGLE OP MONITOR</button>' +
          '<button type="button" class="pano-mode" data-pano-mode="duo" role="tab" id="panoModeDuo">DUO STRIKE</button>' +
          '<button type="button" class="pano-mode" data-pano-mode="ops" role="tab" id="panoModeOps">OPS</button>' +
        '</div>' +
        '<div class="pm-info" id="panoModeInfo"></div>' +
        '<div class="pm-grades" id="panoGrades"></div>';
      var single = document.createElement('div');
      single.id = 'panoSinglePane'; single.className = 'pano-pane pano-single';
      while (mon.firstChild) single.appendChild(mon.firstChild);
      var cmd = document.createElement('div');
      cmd.id = 'panoPane'; cmd.className = 'pano-pane pano-command';
      cmd.setAttribute('data-i18n-ignore', '');
      var duo = document.createElement('div');
      duo.id = 'panoDuoPane'; duo.className = 'pano-pane pano-duo';
      duo.setAttribute('data-i18n-ignore', '');
      duo.innerHTML = duoHtml();
      var ops = document.createElement('div');
      ops.id = 'panoOpsPane'; ops.className = 'pano-pane pano-ops';
      ops.setAttribute('data-i18n-ignore', '');
      ops.innerHTML = opsHtml();
      mon.appendChild(bar); mon.appendChild(single); mon.appendChild(cmd); mon.appendChild(duo); mon.appendChild(ops);
      mon.classList.add('is-pano-command');
    }
    /* 3b) EPIC crate reveal card (non-blocking, click or auto close) */
    var crate = document.createElement('div');
    crate.id = 'panoCrate'; crate.className = 'pano-crate'; crate.hidden = true;
    crate.setAttribute('data-i18n-ignore', '');
    document.body.appendChild(crate);
    /* 4) keyboard: F4 = CLAIM ALL */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'F4') { e.preventDefault(); claimAll(); }
    });
    /* 5) delegated clicks for PANOPTYCA controls */
    document.addEventListener('click', function (e) {
      var t = e.target; if (!t || !t.closest) return;
      if (t.closest('#panoCrate')) { hideCrate(); return; }
      var m = t.closest('.pano-mode[data-pano-mode]');
      if (m) { setMode(m.dataset.panoMode); return; }
      if (t.closest('#panoTopStat')) { openCommand(); return; }
      if (t.closest('#hqcOpen')) { openCommand(); return; }
      var ord = t.closest('[data-pano-order]');
      if (ord) { toggleOrder(ord.dataset.panoOrder); return; }
      if (t.closest('#panoAdjt')) { adjtCmd(); return; }
      if (t.closest('#panoClaim')) { claimAll(); return; }
      var ai = t.closest('[data-pano-ai]');
      if (ai) { setAI(+ai.dataset.slot, ai.dataset.panoAi, ai.dataset.val); return; }
      var act = t.closest('[data-pano-act]');
      if (act) {
        var si = +act.dataset.slot, kind = act.dataset.panoAct;
        if (kind === 'medkit') medkit(si);
        else if (kind === 'exfil') exfilNow(si);
        else if (kind === 'boost') boost(si);
        else if (kind === 'dispatch') toggleDispatch(si);
        else if (kind === 'tq' || kind === 'pain' || kind === 'surg' || kind === 'stim' || kind === 'pkit') useMed(si, kind.toUpperCase());
        return;
      }
      var fib = t.closest('[data-pano-fire]');
      if (fib) { cycleFire(+fib.dataset.slot); return; }
      var spb = t.closest('[data-pano-spare]');
      if (spb) { buySpare(armSlot); return; }
      var drb = t.closest('[data-pano-drum]');
      if (drb) { buyDrum(armSlot); return; }
      var svb = t.closest('[data-pano-salvage]');
      if (svb) { salvageItem(svb.dataset.panoSalvage, +svb.dataset.slot || armSlot); return; }
      var hfb = t.closest('[data-pano-hf]');
      if (hfb) { setInsHistFilter(hfb.dataset.panoHf); return; }
      var itb = t.closest('[data-pano-instier]');
      if (itb) { setInsTier(itb.dataset.panoInstier); return; }
      var inb = t.closest('[data-pano-ins]');
      if (inb) { if (inb.dataset.panoIns === 'claim') insClaim(inb.dataset.id); return; }
      var am = t.closest('[data-pano-ammo]');
      if (am) {
        var asi = +am.dataset.slot;
        if (am.dataset.panoAmmo === 'cyc') cycleAmmo(asi);
        else if (am.dataset.panoAmmo === 'buy') resupplyAmmo(asi);
        else setAmmo(asi, am.dataset.panoAmmo);
        return;
      }
      if (t.closest('#panoSupplyBtn')) { toggleSupply(); return; }
      if (t.closest('#panoSupplyClose')) { toggleSupply(false); return; }
      if (t.closest('#panoRecruitBtn')) { toggleRecruit(); return; }
      if (t.closest('#panoRecruitClose')) { toggleRecruit(false); return; }
      var rfb = t.closest('[data-pano-recfilter]');
      if (rfb) { setRecruitFilter(rfb.dataset.panoRecfilter); return; }
      var rsb = t.closest('[data-pano-recsort]');
      if (rsb) { setRecruitSort(rsb.dataset.panoRecsort); return; }
      var rcb = t.closest('[data-pano-recruit]');
      if (rcb) { if (rcb.dataset.panoRecruit === 'hire') panoHire(rcb.dataset.op); else panoDismiss(rcb.dataset.op); return; }
      var rsl = t.closest('[data-pano-recslot]');
      if (rsl) { recruitAssign(rsl.dataset.op, +rsl.dataset.panoRecslot); return; }
      var wpb = t.closest('[data-pano-wpn]');
      if (wpb) { gearBuy(armSlot, wpb.dataset.panoWpn, wpb.dataset.val); return; }
      var crf = t.closest('[data-pano-craft]');
      if (crf) { craftItem(crf.dataset.panoCraft, armSlot); return; }
      var modb = t.closest('[data-pano-mod]');
      if (modb) { gearBuy(armSlot, modb.dataset.panoMod, modb.dataset.val); return; }
      var buy = t.closest('[data-pano-buy]');
      if (buy) { buyMed(buy.dataset.panoBuy); return; }
      var stb = t.closest('[data-pano-suptab]');
      if (stb) { var stv = stb.dataset.panoSuptab; supTab = (stv === 'ARMOR' || stv === 'BENCH') ? stv : 'SUPPLY'; supRefresh(); return; }
      var asl = t.closest('[data-pano-armslot]');
      if (asl) { armSlot = clamp(+asl.dataset.panoArmslot || 0, 0, SLOT_N - 1); supRefresh(); return; }
      var aup = t.closest('[data-pano-armup]');
      if (aup) { armBuy(armSlot, aup.dataset.panoArmup, +aup.dataset.lv); return; }
      var arp = t.closest('[data-pano-armrep]');
      if (arp) { armRepair(armSlot, arp.dataset.panoArmrep); return; }
      if (t.closest('#wkClaim')) { weekClaim(); return; }
      var ddb = t.closest('[data-pano-dd]');
      if (ddb) {
        if (ddb.dataset.panoDd === 'start') ddStart(ddb.dataset.id);
        else if (ddb.dataset.panoDd === 'claim') ddClaim(ddb.dataset.id);
        return;
      }
      var dz = t.closest('[data-pano-duozone]');
      if (dz) { duoSetZone(dz.dataset.panoDuozone); return; }
      if (t.closest('#duoGo')) { duoStart(); return; }
      if (t.closest('#duoAbort')) { duoAbort(); return; }
      if (t.closest('#duoStimBtn')) { duoUseStim(); return; }
      var dk = t.closest('[data-pano-duotab]');
      if (dk) { duoSetZone(dk.dataset.panoDuotab); return; }
      var bn = t.closest('[data-pano-bounty]');
      if (bn) {
        var id = bn.dataset.bid;
        if (bn.dataset.panoBounty === 'accept') acceptBounty(id);
        else if (bn.dataset.panoBounty === 'claim') claimBounty(id);
        return;
      }
      if (t.closest('#hqcReroll')) { rerollBounty(); return; }
    });
    /* 6) selects: change events (region / operative / duo party) */
    document.addEventListener('change', function (e) {
      var t = e.target; if (!t || !t.dataset) return;
      if (t.dataset.panoReg !== undefined) { setRegion(+t.dataset.panoReg, t.value); return; }
      if (t.dataset.panoOp !== undefined) { setOperative(+t.dataset.panoOp, t.value); return; }
      if (t.dataset.duoPick !== undefined) { duoSetPick(t.dataset.duoPick, t.value); return; }
    });
  }

  function hqPaneHtml() {
    return '<div class="hqc-top">' +
        '<div class="hqc-cell hqc-lv"><span class="hqc-k" id="hqcLvK">CMD LV</span><b id="hqcLv">1</b><i class="hqc-track"><u id="hqcXpFill"></u></i><small id="hqcXp">0 / 100 XP</small></div>' +
        '<div class="hqc-cell hqc-cr"><span class="hqc-k" id="hqcCrK">CR</span><b id="hqcCr">180</b><small>/600</small><i class="hqc-track"><u id="hqcCrFill"></u></i></div>' +
      '</div>' +
      '<div class="hqc-orders" id="hqcOrders">' + ORDER_KEYS.map(function (k) { return '<button type="button" class="hqc-order" data-pano-order="' + k + '"><b>' + k + '</b></button>'; }).join('') + '</div>' +
      '<button type="button" class="hqc-open" id="hqcOpen"><span id="hqcOpenLbl">4-VIEW COMMAND</span><em>▣ <b id="hqcBoxN">0</b> ▸</em></button>' +
      '<div class="hqc-bhead"><span id="hqcBh">DAILY BOUNTY</span><button type="button" class="hqc-reroll" id="hqcReroll">↻ <span id="hqcRerollLbl">REROLL</span></button></div>' +
      '<ul class="hqc-bounty" id="hqcBounty"></ul>' +
      '<div class="hqc-stats" id="hqcStats"></div>';
  }

  function commandHtml() {
    var slots = '';
    for (var i = 0; i < SLOT_N; i++) slots += slotHtml(i);
    var orders = ORDER_KEYS.map(function (k) { return '<button type="button" class="pano-order" data-pano-order="' + k + '"><b>' + k + '</b><i>−' + ORDER_COST + '</i></button>'; }).join('');
    return '<div class="pano-bar" id="panoBar">' +
        '<div class="pb-cell pb-cr"><span class="pb-k" id="panoCrLbl">CR</span><b class="pb-v" id="panoCrVal">180</b><span class="pb-cap">/600</span><i class="pb-track"><u id="panoCrFill"></u></i></div>' +
        '<div class="pb-orders" id="panoOrders">' + orders + '</div>' +
        '<div class="pb-cell pb-lv"><span class="pb-k" id="panoLvLbl">CMD LV</span><b class="pb-v" id="panoLvVal">1</b><i class="pb-track pb-xp"><u id="panoXpFill"></u></i></div>' +
        '<button type="button" class="pano-btn pb-adjt" id="panoAdjt"><b id="panoAdjtLbl">ADJT CMD</b><i>−' + ADJT_COST + ' CR</i></button>' +
        '<button type="button" class="pano-btn pb-claim" id="panoClaim"><b id="panoClaimLbl">CLAIM ALL</b><span class="pb-boxn">▣ <b id="panoBoxCount">0</b></span><kbd>F4</kbd></button>' +
        '<button type="button" class="pano-btn pb-supply" id="panoSupplyBtn"><b id="panoSupplyLbl">SUPPLY</b></button>' +
        '<button type="button" class="pano-btn pb-recruit" id="panoRecruitBtn"><b id="panoRecruitLbl">RECRUIT</b></button>' +
      '</div>' +
      '<div class="pano-slots" id="panoSlots">' + slots + '</div>' +
      '<div class="pano-supply" id="panoSupply" hidden></div>' +
      '<div class="pano-recruit" id="panoRecruit" hidden></div>';
  }

  function optBtns(i, key, vals) {
    return vals.map(function (v) {
      var label = v[1], val = v[0];
      return '<button type="button" class="ps-opt" data-pano-ai="' + key + '" data-slot="' + i + '" data-val="' + val + '" data-lbl="O_' + v[2] + '">' + label + '</button>';
    }).join('');
  }
  function slotHtml(i) {
    return '<article class="pano-slot" data-pano-slot="' + i + '" id="panoSlot' + i + '">' +
      '<header class="ps-head">' +
        '<span class="ps-port"><img id="psPort' + i + '" alt="" src="assets/op_latch.webp"></span>' +
        '<div class="ps-id"><b id="psName' + i + '">—</b><small id="psRole' + i + '">—</small></div>' +
        '<span class="ps-tag" id="psTag' + i + '" hidden></span>' +
        '<span class="ps-gear" id="psGear' + i + '"></span>' +
        '<span class="ps-state" id="psState' + i + '">STANDBY</span>' +
      '</header>' +
      '<div class="ps-selrow">' +
        '<label class="ps-pick"><span class="ps-pk" id="psRegLbl' + i + '">ZONE</span><select class="ps-sel" id="psReg' + i + '" data-pano-reg="' + i + '" aria-label="Zone"></select></label>' +
        '<label class="ps-pick"><span class="ps-pk" id="psOpLbl' + i + '">OPERATIVE</span><select class="ps-sel" id="psOp' + i + '" data-pano-op="' + i + '" aria-label="Operative"></select></label>' +
      '</div>' +
      '<div class="ps-badges">' +
        '<span class="bd bd-hp"><i id="psHpK' + i + '">HP</i><b id="psHp' + i + '">100</b><em id="psCond' + i + '" class="st-ok">OK</em></span>' +
        '<span class="bd bd-armr"><i id="psArK' + i + '">ARMR</i><b id="psArmr' + i + '">100</b></span>' +
        '<span class="bd bd-lv" id="psArmLvBox' + i + '"><i id="psLvK' + i + '">LV</i><b id="psArmLv' + i + '">3</b></span>' +
        '<span class="bd bd-ammo" id="psAmmoBox' + i + '"><i id="psAmK' + i + '">AMMO</i>' +
          '<button type="button" class="am-cyc" id="psAmmoCyc' + i + '" data-pano-ammo="cyc" data-slot="' + i + '" aria-label="Ammo grade"><b id="psAmmo' + i + '">FMJ</b><u>▸</u></button>' +
          '<em class="am-rds" id="psRds' + i + '">∞</em>' +
          '<button type="button" class="am-buy" id="psAmmoBuy' + i + '" data-pano-ammo="buy" data-slot="' + i + '" aria-label="Resupply ammo">+30</button>' +
          '<em class="am-pen"><i id="psPenK' + i + '">PEN</i><span id="psPen' + i + '">×1.00</span></em>' +
        '</span>' +
        '<span class="bd bd-wpn" id="psWpnBox' + i + '"><i id="psWpnK' + i + '">WPN</i><b id="psWpn' + i + '">CARBINE</b><em class="wpn-muz" id="psMuz' + i + '" hidden></em></span>' +
        '<span class="bd bd-rld" id="psRldBox' + i + '" hidden><i id="psRldK' + i + '">RELOAD</i><b id="psRld' + i + '">1.8s</b></span>' +
        '<span class="bd bd-kg" id="psKgBox' + i + '"><i>KG</i><b id="psKg' + i + '">0.0</b></span>' +
        '<span class="bd bd-ins" id="psIns' + i + '"><i id="psInK' + i + '">INS</i><b>ON</b></span>' +
        '<span class="bd bd-fire" id="psFireBox' + i + '"><i id="psFmK' + i + '">FIRE</i>' +
          '<button type="button" class="bf-cyc" id="psFmBtn' + i + '" data-pano-fire="cyc" data-slot="' + i + '" aria-label="Fire mode"><b id="psFm' + i + '">AUTO</b></button>' +
          '<em class="bf-aim" id="psAim' + i + '" hidden>S×0</em></span>' +
        '<span class="bd bd-stim" id="psStimBox' + i + '" hidden><i id="psStimK' + i + '">STIM</i><b id="psStimT' + i + '">25s</b></span>' +
        '<span class="bd bd-set" id="psSetBox' + i + '" hidden><i id="psSetK' + i + '">SET</i><b id="psSet' + i + '"></b></span>' +
      '</div>' +
      '<div class="ps-vit"><i class="ps-hpbar"><u id="psHpFill' + i + '"></u></i><i class="ps-arbar"><u id="psArmrFill' + i + '"></u></i></div>' +
      '<div class="ps-prog"><i class="ps-progtrack"><u id="psProg' + i + '"></u></i>' +
        '<div class="ps-sub"><span id="psPhase' + i + '">STANDBY</span><span id="psBuff' + i + '" class="ps-buff"></span><span class="bd bd-burn" id="psBurnBox' + i + '" hidden><i id="psBurnK' + i + '">BURN</i><b id="psBurn' + i + '">×0</b></span><span class="mono" id="psExfil' + i + '">EXFIL --:--</span></div></div>' +
      '<p class="ps-log" id="psLog' + i + '">—</p>' +
      '<p class="ps-loot" id="psLoot' + i + '">—</p>' +
      '<div class="ps-actrow">' +
        '<div class="ps-acts ps-meds">' +
          '<button type="button" class="ps-act" data-pano-act="medkit" data-slot="' + i + '" id="psMed' + i + '">MEDKIT</button>' +
          '<button type="button" class="ps-act ps-med" data-pano-act="tq" data-slot="' + i + '" id="psTq' + i + '">TQ</button>' +
          '<button type="button" class="ps-act ps-med" data-pano-act="pain" data-slot="' + i + '" id="psPain' + i + '">PAIN</button>' +
          '<button type="button" class="ps-act ps-med" data-pano-act="surg" data-slot="' + i + '" id="psSurg' + i + '">SURG</button>' +
          '<button type="button" class="ps-act ps-med ps-stim" data-pano-act="stim" data-slot="' + i + '" id="psStimBtn' + i + '">STIM</button>' +
          '<button type="button" class="ps-act ps-med ps-pkit" data-pano-act="pkit" data-slot="' + i + '" id="psPkitBtn' + i + '">PKIT</button>' +
        '</div>' +
        '<div class="ps-acts ps-ops">' +
          '<button type="button" class="ps-act" data-pano-act="exfil" data-slot="' + i + '" id="psEx' + i + '">EXFIL</button>' +
          '<button type="button" class="ps-act" data-pano-act="boost" data-slot="' + i + '" id="psBoost' + i + '">BOOST</button>' +
          '<button type="button" class="ps-act ps-go" data-pano-act="dispatch" data-slot="' + i + '" id="psGo' + i + '">RECALL</button>' +
        '</div>' +
      '</div>' +
      '<div class="ps-ai" id="psAi' + i + '">' +
        '<div class="ps-ai-row"><span class="ps-ai-k" id="psAiK0_' + i + '">ROUTE</span>' + optBtns(i, 'route', [['SHORT', 'SHORT', 'SHORT'], ['SWEEP', 'SWEEP', 'SWEEP']]) + '</div>' +
        '<div class="ps-ai-row"><span class="ps-ai-k" id="psAiK1_' + i + '">ENGAGE</span>' + optBtns(i, 'engage', [['BOSS', 'BOSS', 'BOSS'], ['CLEAR', 'CLEAR', 'CLEAR']]) + '</div>' +
        '<div class="ps-ai-row"><span class="ps-ai-k" id="psAiK2_' + i + '">TARGET</span>' + optBtns(i, 'target', [['RANK', 'RANK', 'RANK'], ['NEAR', 'NEAR', 'NEAR']]) + '</div>' +
        '<div class="ps-ai-row"><span class="ps-ai-k" id="psAiK3_' + i + '">RETREAT</span>' + optBtns(i, 'retreat', [['30', '&lt;30%', '30'], ['50', '&lt;50%', '50'], ['0', 'OFF', '0']]) + '</div>' +
        '<div class="ps-ai-row"><span class="ps-ai-k" id="psAiK4_' + i + '">REPEAT</span>' + optBtns(i, 'repeat', [['ON', 'ON', 'ON'], ['OFF', 'OFF', 'OFF']]) + '</div>' +
      '</div>' +
    '</article>';
  }

  /* ══════════════════════════════════════════════════════════
     RENDER
     ══════════════════════════════════════════════════════════ */
  function byId(id) { return document.getElementById(id); }
  function setText(id, v) { var el = byId(id); if (el && el.textContent !== v) el.textContent = v; }
  function setW(id, pct) { var el = byId(id); if (el) el.style.width = clamp(pct, 0, 100).toFixed(1) + '%'; }
  function toggleCls(el, cls, on) { if (el) el.classList.toggle(cls, !!on); }

  function logText(e) {
    if (!e || !e.length) return '—';
    var code = e[0], a = e.slice(1, -1);   /* trailing element is the timestamp */
    if (code === 'L DEPLOY') return LF(code, L(a[0]));
    if (code === 'D DEPLOY') return LF(code, L(duoZone(a[0]).name));
    if (code === 'L HIT' || code === 'L PEN' || code === 'L PART' || code === 'L BLUNT' || code === 'D HIT') return LF(code, a[0], a[1]);
    if (code === 'D BOSS') return LF(code, a[0], a[1]);
    if (code === 'L BOSSK') return LF(code, a[0]);
    if (code === 'L MEDKIT') return LF(code, a[0]);
    if (code === 'D OPT') return LF(code, a[0], L('OPT ' + a[1]), a[2]);
    if (code === 'L CACHE') return LF(code, a[0]);
    if (code === 'L DRY') return LF(code, a[0]);
    if (code === 'L RELOAD' || code === 'L MAGSWAP') return LF(code, a[0]);
    if (code === 'L SALVAGE') return LF(code, a[0], a[1]);
    if (code === 'L BURN') return LF(code, a[0], a[1]);
    if (code === 'D REGEN' || code === 'D REGEN HALF') return LF(code, a[0]);
    if (code === 'L PKIT') return LF(code, a[0]);
    if (code === 'D KIT') return LF(code, a[0], L('W ' + a[1]), a[2], L('MZ ' + a[3]), L('FM ' + (a[4] || 'AUTO')));
    if (code === 'D DOWN' || code === 'D WIN') return LF(code, a[0]);
    return L(code);
  }

  function rosterSig() {
    return hiredOps().map(function (o) { return o.id; }).join(',') + '|' + lang();
  }
  var lastRosterSig = '';
  function buildSelects() {
    var pf = PF(); var sig = rosterSig(); if (sig === lastRosterSig) return; lastRosterSig = sig;
    var ops = hiredOps();
    for (var i = 0; i < SLOT_N; i++) {
      var rs = byId('psReg' + i), os = byId('psOp' + i);
      if (rs) {
        rs.innerHTML = REGIONS.map(function (r) { return '<option value="' + r.k + '">' + L(r.name) + ' · T' + r.threat + '</option>'; }).join('');
        rs.value = pf.slots[i].reg;
      }
      if (os) {
        os.innerHTML = '<option value="">—</option>' + ops.map(function (o) { return '<option value="' + o.id + '">' + o.callsign + ' · ' + roleText(o) + '</option>'; }).join('');
        os.value = pf.slots[i].op || '';
      }
    }
  }

  function roleText(op) {
    if (!op) return '';
    return L(ROLE_KEY[op.roleKey] || 'ASSAULT');
  }
  function gradeCounts(pf) {
    var o = { COMMON: 0, RARE: 0, EPIC: 0 };
    (pf.boxes || []).forEach(function (b) { o[boxGrade(b)] += 1; });
    return o;
  }
  var lastGradeSig = '';
  function renderGrades(pf) {
    var el = byId('panoGrades'); if (!el) return;
    var g = gradeCounts(pf);
    var sig = g.COMMON + '/' + g.RARE + '/' + g.EPIC;
    if (sig === lastGradeSig) return;
    lastGradeSig = sig;
    el.innerHTML = ['COMMON', 'RARE', 'EPIC'].map(function (k) {
      return '<em class="pg pg-' + k.charAt(0).toLowerCase() + (g[k] ? ' is-on' : '') + '" data-grade="' + k + '"><span>' + L(k) + '</span><b>' + g[k] + '</b></em>';
    }).join('');
  }

  function renderMode() {
    setText('panoModeCmd', L('4-VIEW COMMAND'));
    setText('panoModeSingle', L('SINGLE OP MONITOR'));
    setText('panoModeDuo', L('DUO STRIKE'));
    setText('panoModeOps', L('OPS'));
    var icb = insCounts(), opsTab = byId('panoModeOps');
    if (opsTab) {
      opsTab.classList.toggle('has-ins', icb.total > 0);
      if (icb.total > 0) opsTab.dataset.ins = String(icb.total); else opsTab.removeAttribute('data-ins');
    }
    var active = mode === 'command' ? 'panoModeCmd' : mode === 'duo' ? 'panoModeDuo' : mode === 'ops' ? 'panoModeOps' : 'panoModeSingle';
    ['panoModeCmd', 'panoModeSingle', 'panoModeDuo', 'panoModeOps'].forEach(function (id) { var el = byId(id); if (el) { var on = id === active; el.classList.toggle('is-active', on); el.setAttribute('aria-selected', on ? 'true' : 'false'); } });
    setText('panoModeTitle', mode === 'command' ? L('4-VIEW COMMAND') : mode === 'duo' ? L('DUO STRIKE') : mode === 'ops' ? L('OPERATIONS') : L('SINGLE OP MONITOR'));
    setText('panoModeSub', mode === 'command' ? L('KARSK CORRIDOR // 4 SLOTS') : mode === 'duo' ? L('NIGHT BOSS RAID') : mode === 'ops' ? L('OPS SUB') : '');
    var info = byId('panoModeInfo');
    if (info) {
      var pf = PF(); if (!pf) return;
      var txt = 'LV ' + pf.lv + ' · CR ' + Math.floor(crNow()) + ' · ▣ ' + pf.boxes.length;
      if (info.textContent !== txt) info.textContent = txt;
      renderGrades(pf);
    }
  }

  function renderTopStat() {
    var pf = PF(); if (!pf) return;
    setText('panoTopLv', String(pf.lv));
    setText('panoTopCr', String(Math.floor(crNow())));
    setText('panoTopBx', String(pf.boxes.length));
    var ts = byId('panoTopStat'); if (ts) ts.classList.toggle('is-hot', pf.boxes.length > 0);
  }

  function renderCommand() {
    var pf = PF(); if (!pf) return;
    buildSelects();
    /* bar */
    setText('panoCrLbl', L('CR'));
    setText('panoCrVal', String(Math.floor(crNow())));
    setW('panoCrFill', (crNow() / CR_MAX) * 100);
    setText('panoLvLbl', L('CMD LV'));
    setText('panoLvVal', String(pf.lv));
    var need = xpNeed(pf.lv), xf = byId('panoXpFill'); if (xf) xf.style.width = clamp((pf.xp / need) * 100, 0, 100).toFixed(1) + '%';
    setText('panoAdjtLbl', L('ADJT CMD'));
    setText('panoClaimLbl', L('CLAIM ALL'));
    setText('panoSupplyLbl', L('SUPPLY BTN'));
    setText('panoRecruitLbl', L('RECRUIT'));
    if (supplyOpen) renderSupply();
    if (recOpen) renderRecruit();
    setText('panoBoxCount', String(pf.boxes.length));
    var claimBtn = byId('panoClaim'); if (claimBtn) claimBtn.classList.toggle('is-hot', pf.boxes.length > 0);
    var adjtBtn = byId('panoAdjt'); if (adjtBtn) adjtBtn.classList.toggle('is-off', crNow() < ADJT_COST);
    ORDER_KEYS.forEach(function (k) {
      var on = !!pf.orders[k];
      document.querySelectorAll('.pano-order[data-pano-order="' + k + '"]').forEach(function (b) {
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        var lb = b.querySelector('b'); if (lb) { var t = L(k); if (lb.textContent !== t) lb.textContent = t; }
        var i = b.querySelector('i'); if (i) { var ti = on ? L('ON') : '−' + ORDER_COST; if (i.textContent !== ti) i.textContent = ti; }
      });
    });
    /* slots */
    for (var i = 0; i < SLOT_N; i++) renderSlot(i);
  }

  function renderSlot(i) {
    var pf = PF(), cfg = pf.slots[i], r = RT[i]; if (!cfg || !r) return;
    var op = opDef(cfg.op); var reg = regionOf(cfg.reg);
    var card = byId('panoSlot' + i); if (!card) return;
    /* selects sync */
    var rs = byId('psReg' + i), os = byId('psOp' + i);
    if (rs && document.activeElement !== rs && rs.value !== cfg.reg) rs.value = cfg.reg;
    if (os && document.activeElement !== os && os.value !== (cfg.op || '')) os.value = cfg.op || '';
    /* head */
    var port = byId('psPort' + i);
    setText('psRegLbl' + i, L('ZONE')); setText('psOpLbl' + i, L('OPERATIVE'));
    if (op) { var src = op.img; if (port && port.getAttribute('src') !== src) port.setAttribute('src', src); setText('psName' + i, op.callsign); setText('psRole' + i, roleText(op)); card.classList.remove('is-empty'); }
    else { setText('psName' + i, '—'); setText('psRole' + i, L('OPERATIVE') + ' ' + (i + 1)); card.classList.add('is-empty'); }
    var tagEl = byId('psTag' + i);
    if (tagEl) {
      var tKey = op ? opTag(op) : '';
      var tTxt = tKey ? L('T ' + tKey) : '';
      if (tagEl.textContent !== tTxt) tagEl.textContent = tTxt;
      tagEl.hidden = !tKey; tagEl.dataset.tag = tKey || '';
      var tTip = tKey ? L('TK ' + tKey) : '';
      if (tagEl.title !== tTip) tagEl.title = tTip;
    }
    var gEl = byId('psGear' + i);
    if (gEl) {
      var og0 = slotOpt(i), rg0 = slotRig(i);
      var gTxt = (og0.k === 'NONE' ? '' : L('OPT ' + og0.k) + ' · ') + L('GS ' + rg0.k);
      if (gEl.textContent !== gTxt) gEl.textContent = gTxt;
      gEl.dataset.opt = og0.k; gEl.dataset.rig = rg0.k;
    }
    var stKey = r.phase === 'RAID' ? 'RAID' : r.phase === 'DOWN' ? 'DOWN' : 'STANDBY';
    setText('psState' + i, L(stKey));
    var stEl = byId('psState' + i); if (stEl) { stEl.dataset.st = r.phase.toLowerCase(); }
    /* badges */
    var hp = Math.round(r.hp), armr = Math.round(r.armr), cond = r.phase === 'DOWN' ? 'CRIT' : condOf(r);
    setText('psHpK' + i, L('HP')); setText('psArK' + i, L('ARMR')); setText('psAmK' + i, L('AMMO')); setText('psPenK' + i, L('PEN')); setText('psInK' + i, L('INS'));
    setText('psHp' + i, String(hp)); setText('psArmr' + i, String(armr));
    var arm = cfg.arm || defaultArm();
    setText('psLvK' + i, L('LV')); setText('psArmLv' + i, String(arm.cl));
    var lvBox = byId('psArmLvBox' + i);
    if (lvBox) {
      var lvT = L('CARRIER') + ' Lv' + arm.cl + ' · ' + L('HELMET') + ' Lv' + arm.hl;
      if (lvBox.title !== lvT) lvBox.title = lvT;
      lvBox.classList.toggle('is-brk', arm.cd <= 0);
    }
    var ce = byId('psCond' + i);
    if (ce) { var ct = L('C ' + cond); if (ce.textContent !== ct) ce.textContent = ct; ce.dataset.cond = cond; ce.className = cond === 'OK' ? 'st-ok' : cond === 'BLEED' ? 'st-bleed' : 'st-crit'; }
    /* ammo grade control */
    var sa = slotAmmo(i);
    setText('psAmmo' + i, sa.g);
    setText('psRds' + i, sa.g === 'FMJ' ? '∞' : String(sa.n));
    setText('psPen' + i, '×' + AMMO_PEN[sa.g]);
    var abox = byId('psAmmoBox' + i);
    if (abox) {
      abox.classList.toggle('is-hp', sa.g === 'HP');
      abox.classList.toggle('is-inc', sa.g === 'INC');
      abox.classList.toggle('is-bp', sa.g === 'BP');
      abox.classList.toggle('is-ap', sa.g === 'AP');
      abox.classList.toggle('is-dry', sa.g !== 'FMJ' && sa.n <= 0);
      abox.classList.toggle('is-rld', r.rldT > 0);
    }
    var abuy = byId('psAmmoBuy' + i);
    if (abuy) { var aCost = sa.g === 'FMJ' ? 0 : ammoPrice(sa.g); abuy.disabled = (sa.g === 'FMJ') || (sa.n + AMMO_PACK > AMMO_CAP) || ((ST().funds || 0) < aCost); abuy.dataset.cost = String(aCost); }
    var wp = slotWeapon(i), mz = slotMuzzle(i);
    var acyc = byId('psAmmoCyc' + i);
    if (acyc) {
      var effPen = Math.max(1, (ARMOR_PEN_VAL[sa.g] || ARMOR_PEN_VAL.FMJ) + wp.pen + mz.pen);
      var rlT = reloadTimesFor(cfg);
      acyc.title = L('AMMO') + ' · ' + sa.g + ' · ' + L('PEN') + ' ' + effPen + ' · ' + L('MAG') + ' ' + Math.max(0, Math.round(r.mag || 0)) + '/' + magSize(i) +
        (sa.g === 'HP' ? ' · ' + L('HPB') : '') + (sa.g === 'INC' ? ' · ' + L('INC TIP') : '') + ' · ' + LF('RLD TIP', rlT.rld.toFixed(1), rlT.swap.toFixed(1));
    }
    /* weapon · muzzle · reload badges (5th pass) */
    setText('psWpnK' + i, L('WPN'));
    setText('psWpn' + i, L('W ' + wp.k));
    var wpBox = byId('psWpnBox' + i);
    if (wpBox) {
      wpBox.dataset.wpn = wp.k;
      wpBox.classList.toggle('is-mod', wp.k !== 'CARBINE');
      var wTip = L('W ' + wp.k) + ' — ' + L('WDESC ' + wp.k) + (mz.k === 'SUPP' ? ' · ' + L('MZ SUPP') + ' — ' + L('MDESC SUPP') : '');
      if (wpBox.title !== wTip) wpBox.title = wTip;
    }
    var mzEl = byId('psMuz' + i);
    if (mzEl) {
      var mzT = mz.k === 'SUPP' ? L('MZ SUPP') : '';
      if (mzEl.textContent !== mzT) mzEl.textContent = mzT;
      mzEl.hidden = mz.k !== 'SUPP';
    }
    var rldBox = byId('psRldBox' + i);
    if (rldBox) {
      var rl = r.rldT > 0, rlT2 = reloadTimesFor(cfg);
      rldBox.hidden = !rl;
      var rldTip = LF('RLD TIP', rlT2.rld.toFixed(1), rlT2.swap.toFixed(1));
      if (rldBox.title !== rldTip) rldBox.title = rldTip;
      if (rl) { setText('psRldK' + i, L('RELOAD')); setText('psRld' + i, r.rldT.toFixed(1) + 's'); }
    }
    var kg = slotKg(i);
    setText('psKg' + i, kg.toFixed(1));
    var kgBox = byId('psKgBox' + i);
    if (kgBox) {
      var over = Math.max(0, kg - KG_SOFT);
      kgBox.classList.toggle('is-over', over > 0);
      var kgT = L('CARRIER') + ' ' + armorPartKg('c', arm.cl).toFixed(1) + ' · ' + L('HELMET') + ' ' + armorPartKg('h', arm.hl).toFixed(1) +
        ' · ' + L('OPTICS') + ' ' + slotOpt(i).kg.toFixed(1) + ' · ' + L('RIG') + ' ' + slotRig(i).kg.toFixed(1) +
        ' · ' + L('WEAPON') + ' ' + wp.kg.toFixed(1) + ' · ' + L('MUZZLE') + ' ' + mz.kg.toFixed(1) +
        ' · ' + L('DRUM MAG') + ' ' + (slotDrum(i) ? DRUM_KG.toFixed(1) : '0.0') +
        ' · ' + L('LOOT') + ' ' + (r.phase === 'RAID' ? (r.lootW || 0) : 0).toFixed(1);
      if (kgBox.title !== kgT) kgBox.title = kgT;
    }
    var insEl = byId('psIns' + i); if (insEl) { var ins = insured(); var b = insEl.querySelector('b'); if (b) b.textContent = ins ? 'ON' : 'OFF'; insEl.classList.toggle('is-off', !ins); }
    var fmKey = fireModeOf(i);
    setText('psFmK' + i, L('FIRE'));
    setText('psFm' + i, L('FM ' + fmKey));
    /* 7th pass — aim streak readout: S×n (SINGLE only) · 8th pass weapon cap ×n/max · is-cap at the ceiling */
    var aMax = aimMaxOf(i);
    var aimS = fmKey === 'SINGLE' ? aimStack(i) : 0;
    var aimTxt = 'S×' + aimS;
    var sts = slotSets(i);   /* 16th pass — KIT SET BONUS badge + DEADEYE aim bonus (moved up for the aim tooltip) */
    var aimTip = LF('AIM TIP', aimS, (AIM_PEN + sts.aim) * aimS, Math.round(AIM_TAKEN * aimS * 100), aMax);   /* 16th pass — DEADEYE + SINGLE: +1 PEN per aim stack */
    var aimEl = byId('psAim' + i);
    if (aimEl) {
      aimEl.hidden = fmKey !== 'SINGLE';
      if (aimEl.textContent !== aimTxt) aimEl.textContent = aimTxt;
      aimEl.classList.toggle('is-hot', aimS > 0);
      aimEl.classList.toggle('is-cap', aMax > 0 && aimS >= aMax);
      aimEl.dataset.max = String(aMax);
      if (aimEl.title !== aimTip) aimEl.title = aimTip;
    }
    var fireBox = byId('psFireBox' + i);
    if (fireBox) {
      fireBox.classList.toggle('is-single', fmKey === 'SINGLE');
      fireBox.dataset.mode = fmKey;
      var fTip = L('FM ' + fmKey) + ' — ' + L('FDESC ' + fmKey) + ' · ' + L('SPARE MAG') + ' ×' + spareOf(i) + ' · ' + LF('L MAGSWAP', reloadTimesFor(cfg).swap.toFixed(1)) + (fmKey === 'SINGLE' ? ' · ' + aimTip : '');
      if (fireBox.title !== fTip) fireBox.title = fTip;
    }
    setW('psHpFill' + i, hp); setW('psArmrFill' + i, armr);
    var hb = byId('psHpFill' + i); if (hb) { hb.style.background = hp <= 15 ? 'var(--red)' : hp < 40 ? 'var(--amber)' : ''; }
    /* progress */
    var pct = r.phase === 'RAID' ? clamp(r.t / r.dur, 0, 1) * 100 : r.phase === 'DOWN' ? 0 : 0;
    setW('psProg' + i, pct);
    var phaseKey = r.phase === 'RAID' ? (r.t < r.dur * 0.25 ? 'INFIL' : r.t < r.dur * 0.78 ? 'LOOT' : 'EXFIL') : (r.phase === 'DOWN' ? 'DOWN' : 'STANDBY');
    setText('psPhase' + i, L(phaseKey) + (r.phase === 'RAID' ? ' · ' + Math.round(pct) + '%' : ''));
    var buffTxt = '';
    if (r.painT > 0) buffTxt += L('MED PAIN') + ' ' + Math.ceil(r.painT) + 's';
    if (r.tqT > 0) buffTxt += (buffTxt ? ' · ' : '') + L('MED TQ') + ' ' + Math.ceil(r.tqT) + 's';
    setText('psBuff' + i, buffTxt);
    /* 10th pass — INC burn DoT badge (orange · remaining ticks) */
    var burnEl = byId('psBurnBox' + i);
    if (burnEl) {
      var bn = r.phase === 'RAID' ? clamp(Math.round(r.burnN || 0), 0, BURN_TICKS) : 0;
      burnEl.hidden = bn <= 0;
      burnEl.classList.toggle('is-burn', bn > 0);
      burnEl.dataset.ticks = String(bn);
      setText('psBurnK' + i, L('BURN'));
      setText('psBurn' + i, '×' + bn);
      var bTip = LF('BURN TIP', bn, BURN_WEAR, BURN_IV.toFixed(1));
      if (burnEl.title !== bTip) burnEl.title = bTip;
    }
    /* 11th pass — STIM combat stimulant badge (active timer) */
    var stimEl = byId('psStimBox' + i);
    if (stimEl) {
      var stSec = r.phase === 'RAID' ? Math.max(0, r.stimT || 0) : 0;
      stimEl.hidden = stSec <= 0;
      stimEl.classList.toggle('is-on', stSec > 0);
      stimEl.dataset.sec = String(Math.ceil(stSec));
      setText('psStimK' + i, L('STIM'));
      setText('psStimT' + i, Math.ceil(stSec) + 's');
      var stTip = LF('STIM TIP', Math.ceil(stSec));
      if (stimEl.title !== stTip) stimEl.title = stTip;
    }
    /* 14th pass — KIT SET BONUS badge (only when a set is active) · 16th pass DEADEYE uses the sts read above */
    var setBox = byId('psSetBox' + i);
    if (setBox) {
      setBox.hidden = sts.n <= 0;
      setBox.classList.toggle('is-on', sts.n > 0);
      setBox.dataset.sets = sts.keys.join(',');
      setBox.dataset.n = String(sts.n);
      setText('psSetK' + i, L('SET'));
      setText('psSet' + i, sts.n === 1 ? sts.keys[0] : '×' + sts.n);
      var setTip = sts.keys.map(function (k) { return k + ' · ' + L('SET ' + k + ' EFF'); }).join(' | ');
      if (setBox.title !== setTip) setBox.title = setTip;
    }
    var remain = r.phase === 'RAID' ? Math.max(0, r.dur - r.t) : 0;
    setText('psExfil' + i, r.phase === 'RAID' ? L('EXFIL') + ' ' + pad2(Math.floor(remain / 60)) + ':' + pad2(Math.floor(remain % 60)) : r.phase === 'DOWN' ? L('EVAC') + ' ' + Math.ceil(r.downT) + 's' : L('EXFIL') + ' --:--');
    /* log */
    var last = r.log.length ? r.log[r.log.length - 1] : null;
    setText('psLog' + i, logText(last));
    var logEl = byId('psLog' + i); if (logEl) { logEl.dataset.code = last ? last[0] : ''; }
    var lootTxt = r.phase === 'RAID'
      ? L('LOOT') + ' $' + fmtC(r.lootVal || 0) + ' · +' + (r.lootW || 0).toFixed(1) + 'kg' + (r.boss ? ' · ' + L('BOSS') + ' ' + r.boss : '') + ' · R' + (r.raidNo || 0)
      : L('STANDBY') + ' · R' + (r.raidNo || 0);
    setText('psLoot' + i, lootTxt);
    /* buttons */
    var inRaid = r.phase === 'RAID';
    var med = byId('psMed' + i), ex = byId('psEx' + i), bo = byId('psBoost' + i), go = byId('psGo' + i);
    if (med) { setText('psMed' + i, L('MEDKIT')); med.disabled = !inRaid || r.medCd > 0; }
    var stock = PF().med || {};
    var tqB = byId('psTq' + i), painB = byId('psPain' + i), surgB = byId('psSurg' + i);
    if (tqB) { setText('psTq' + i, L('MED TQ') + ' ' + (stock.TQ || 0)); tqB.disabled = !inRaid || !r.bleed || !(stock.TQ > 0); }
    if (painB) { setText('psPain' + i, L('MED PAIN') + ' ' + (stock.PAIN || 0)); painB.disabled = !inRaid || !(stock.PAIN > 0) || r.painT > 0; }
    if (surgB) { setText('psSurg' + i, L('MED SURG') + ' ' + (stock.SURG || 0)); surgB.disabled = !(stock.SURG > 0) || !(r.phase === 'DOWN' || (inRaid && r.hp <= 25)); }
    var stimB = byId('psStimBtn' + i);
    if (stimB) {
      setText('psStimBtn' + i, L('MED STIM') + ' ' + (stock.STIM || 0));
      stimB.disabled = !inRaid || !(stock.STIM > 0) || (r.stimT || 0) > 0;
      stimB.classList.toggle('is-on', inRaid && (r.stimT || 0) > 0);
      var stimBTip = LF('STIM TIP', STIM_T);
      if (stimB.title !== stimBTip) stimB.title = stimBTip;
    }
    /* 15th pass — PKIT button: enabled in raid with stock (full armor shows the ARMOR FULL toast on click) */
    var pkitB = byId('psPkitBtn' + i);
    if (pkitB) {
      setText('psPkitBtn' + i, L('MED PKIT') + ' ' + (stock.PKIT || 0));
      pkitB.disabled = !inRaid || !(stock.PKIT > 0);
      pkitB.classList.toggle('is-on', inRaid && (stock.PKIT > 0) && ((cfg.arm ? cfg.arm.cd : 100) < 100));
      var pkitTip = LF('PKIT TIP', PKIT_REPAIR);
      if (pkitB.title !== pkitTip) pkitB.title = pkitTip;
    }
    if (ex) { setText('psEx' + i, L('EXFIL')); ex.disabled = !inRaid; }
    if (bo) { setText('psBoost' + i, L('BOOST')); bo.disabled = !inRaid || crNow() < BOOST_COST; }
    if (go) { setText('psGo' + i, cfg.on ? L('RECALL') : L('DISPATCH')); go.disabled = !cfg.op; go.classList.toggle('is-on', cfg.on); }
    /* AI rows */
    var ai = cfg.ai;
    var rows = [['psAiK0_', 'ROUTE'], ['psAiK1_', 'ENGAGE'], ['psAiK2_', 'TARGET'], ['psAiK3_', 'RETREAT'], ['psAiK4_', 'REPEAT']];
    rows.forEach(function (rw) { setText(rw[0] + i, L(rw[1])); });
    card.querySelectorAll('.ps-opt').forEach(function (btn) {
      var key = btn.dataset.panoAi, val = btn.dataset.val, on = false;
      if (key === 'route' || key === 'engage' || key === 'target') on = ai[key] === val;
      else if (key === 'retreat') on = String(ai.retreat) === val;
      else if (key === 'repeat') on = (ai.repeat && val === 'ON') || (!ai.repeat && val === 'OFF');
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (btn.dataset.lbl) { var lt = L(btn.dataset.lbl); if (btn.textContent !== lt) btn.textContent = lt; }
    });
    card.classList.toggle('is-down', r.phase === 'DOWN');
    card.classList.toggle('is-idle', r.phase === 'IDLE' || !cfg.on);
    card.classList.toggle('is-crit', cond === 'CRIT');
    card.classList.toggle('is-burn', r.phase === 'RAID' && (r.burnN || 0) > 0);
    card.classList.toggle('is-stim', r.phase === 'RAID' && (r.stimT || 0) > 0);
  }

  var bountySig = '';
  function renderHqPane() {
    var pf = PF(); if (!pf) return;
    var pane = byId('panoHqPane'); if (!pane) return;
    setText('hqcLvK', L('CMD LV')); setText('hqcCrK', L('CR'));
    setText('hqcLv', String(pf.lv)); setText('hqcCr', String(Math.floor(crNow())));
    var need = xpNeed(pf.lv);
    setText('hqcXp', pf.xp + ' / ' + need + ' XP');
    setW('hqcXpFill', (pf.xp / need) * 100); setW('hqcCrFill', (crNow() / CR_MAX) * 100);
    ORDER_KEYS.forEach(function (k) {
      var on = !!pf.orders[k];
      pane.querySelectorAll('.hqc-order[data-pano-order="' + k + '"]').forEach(function (b) {
        b.classList.toggle('is-on', on);
        var lb = b.querySelector('b'); if (lb) { var t = L(k); if (lb.textContent !== t) lb.textContent = t; }
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    });
    setText('hqcOpenLbl', L('4-VIEW COMMAND')); setText('hqcBoxN', String(pf.boxes.length));
    setText('hqcBh', L('DAILY BOUNTY')); setText('hqcRerollLbl', L('REROLL'));
    var openBtn = byId('hqcOpen'); if (openBtn) openBtn.classList.toggle('is-hot', pf.boxes.length > 0);
    /* bounty list — rebuild only when the signature changes */
    var list = byId('hqcBounty');
    var sig = lang() + '|' + pf.bounty.day + '|' + pf.bounty.rerolls + '|' + pf.bounty.list.map(function (b) { return b.kind + ':' + b.state + ':' + b.prog; }).join(',');
    if (list && sig !== bountySig) {
      bountySig = sig;
      list.innerHTML = pf.bounty.list.map(function (b) {
        var name, prog;
        if (b.kind === 'LOOT') { name = LF('BN LOOT', fmtC(b.target)); prog = '$' + fmtC(b.prog) + ' / $' + fmtC(b.target); }
        else { name = LF('BN ' + b.kind, b.target); prog = b.prog + ' / ' + b.target; }
        var btn = '';
        if (b.state === 'open') btn = '<button type="button" class="bn-btn" data-pano-bounty="accept" data-bid="' + b.id + '">' + L('ACCEPT') + '</button>';
        else if (b.state === 'active') btn = '<button type="button" class="bn-btn is-wait" disabled>' + L('IN PROGRESS') + '</button>';
        else if (b.state === 'done') btn = '<button type="button" class="bn-btn is-claim" data-pano-bounty="claim" data-bid="' + b.id + '">' + L('CLAIM') + '</button>';
        else btn = '<button type="button" class="bn-btn is-done" disabled>' + L('CLAIMED') + '</button>';
        var pct = clamp((b.prog / b.target) * 100, 0, 100);
        return '<li class="bn-row is-' + b.state + '" data-bid="' + b.id + '">' +
          '<div class="bn-top"><b class="bn-name">' + name + '</b><span class="bn-prog mono">' + prog + '</span></div>' +
          '<i class="bn-track"><u style="width:' + pct.toFixed(0) + '%"></u></i>' +
          '<div class="bn-bot"><span class="bn-rew"><em>+' + b.cr + ' CR</em><em>+$' + fmtC(b.funds) + '</em><em>+' + b.xp + ' XP</em></span>' + btn + '</div>' +
        '</li>';
      }).join('');
    }
    var stt = byId('hqcStats');
    if (stt) {
      var t = L('RAIDS') + ' ' + (pf.stats.raids || 0) + ' · ' + L('OPEN BOXES') + ' ' + (pf.stats.claimed || 0) + ' · ' + L('DOWNS') + ' ' + (pf.stats.downs || 0);
      if (stt.textContent !== t) stt.textContent = t;
    }
  }

  function renderAll(force) {
    if (!domReady) return;
    ensurePfRef();
    renderMode(); renderTopStat();
    if (ST().screen === 'monitor' && mode === 'command' && mounted) renderCommand();
    if (ST().screen === 'monitor' && mode === 'duo') renderDuo();
    if (ST().screen === 'monitor' && mode === 'ops') renderOps();
    if (ST().screen === 'hq') renderHqPane();
    if (supplyOpen) renderSupply();
    if (recOpen) renderRecruit();
    void force;
  }

  /* ══════════════════════════════════════════════════════════
     MODE / NAVIGATION
     ══════════════════════════════════════════════════════════ */
  var mounted = false;
  function mountCommand() {
    var pane = byId('panoPane'); if (!pane) return;
    if (!mounted || !byId('psHp0')) { pane.innerHTML = commandHtml(); mounted = true; lastRosterSig = ''; }
  }
  function unmountCommand() {
    var pane = byId('panoPane'); if (!pane) return;
    if (mounted || pane.innerHTML !== '') { pane.innerHTML = ''; mounted = false; }
    recOpen = false;
  }
  function setMode(m) {
    mode = (m === 'single' || m === 'duo' || m === 'ops') ? m : 'command';
    var mon = $('.screen[data-screen="monitor"]');
    if (mon) {
      mon.classList.toggle('is-pano-command', mode === 'command');
      mon.classList.toggle('is-pano-single', mode === 'single');
      mon.classList.toggle('is-pano-duo', mode === 'duo');
      mon.classList.toggle('is-pano-ops', mode === 'ops');
    }
    var onMon = ST().screen === 'monitor';
    var full = (mode === 'command' || mode === 'duo' || mode === 'ops') && onMon;
    document.body.classList.toggle('pano-command-mode', full);
    if (mode === 'command' && onMon) mountCommand(); else unmountCommand();
    if (mode !== 'command' && supplyOpen) toggleSupply(false);
    recOpen = false;
    duoRosterSig = ''; opsDdSig = ''; opsWkSig = ''; recSig = '';
    renderAll(true);
  }
  function openCommand() {
    var b = BL();
    var live = !!(b.mission && b.mission.phase !== 'resolved');
    if (ST().screen !== 'monitor') b.showScreen('monitor');
    setMode('command');
    wasLive = live;
    document.body.classList.add('pano-command-mode');
    renderAll(true);
  }
  function openDuo() {
    var b = BL();
    var live = !!(b.mission && b.mission.phase !== 'resolved');
    if (ST().screen !== 'monitor') b.showScreen('monitor');
    setMode('duo');
    wasLive = live;
    document.body.classList.add('pano-command-mode');
    renderAll(true);
  }
  function openOps() {
    var b = BL();
    var live = !!(b.mission && b.mission.phase !== 'resolved');
    if (ST().screen !== 'monitor') b.showScreen('monitor');
    setMode('ops');
    wasLive = live;
    document.body.classList.add('pano-command-mode');
    renderAll(true);
  }

  /* ══════════════════════════════════════════════════════════
     BOOT + LOOP
     ══════════════════════════════════════════════════════════ */
  function bootRuntime() {
    var pf = PF();
    RT = [];
    for (var i = 0; i < SLOT_N; i++) {
      var cfg = pf.slots[i];
      var r = normRt(cfg.rt, cfg);
      r.armr = cfg.arm ? cfg.arm.cd : 100;   /* carrier durability is the single source */
      RT.push(r);
    }
  }

  function boot() {
    var status = ensurePf();
    ensureBounty(); ensureDeadDrop(); ensureWeek();
    bootRuntime();
    var pf = PF();
    for (var i = 0; i < SLOT_N; i++) {
      var cfg = pf.slots[i], r = RT[i];
      if (cfg.on && cfg.op && r.phase === 'IDLE') startRaid(i, true);
      if (!cfg.op) { cfg.on = false; r.phase = 'IDLE'; }
    }
    initDom();
    var gap = (Date.now() - (PF().rtTs || Date.now())) / 1000;
    if (gap >= 20) { offlineCatchUp(); pfFlush(); }
    lastFlush = Date.now();
    renderAll(true);
    startLoop();
    void status;
  }

  var lastMs = Date.now();
  var lastSlow = 0;
  var lastLang = '';
  var loopHandle = null;
  function loop() {
    var now = Date.now();
    var dt = (now - lastMs) / 1000; lastMs = now;
    if (dt < 0) dt = 0;
    if (dt > 0.05) { /* skip sub-50ms jitter duplicates */
      ensurePfRef();
      if (dt > 600) dt = 600;
      var ctx = { dirty: false };
      simulate(Math.min(dt, 900), ctx);
      var pf = PF();
      if (pf && ensureBounty()) dirty = true;
      if (pf && ensureDeadDrop()) dirty = true;
      if (pf && ensureWeek()) dirty = true;
      if (pf && ddTick()) dirty = true;
      if (pf && insTick()) dirty = true;
      /* periodic snapshot so a reload resumes near the live position */
      if (dirty && now - lastFlush > 4000) pfFlush();
      /* screen-driven chrome */
      var scr = ST().screen;
      var b = BL();
      var live = !!(b.mission && b.mission.phase !== 'resolved');
      if (scr === 'monitor' && live && !wasLive) { setMode('single'); }
      wasLive = live;
      var cm = scr === 'monitor' && (mode === 'command' || mode === 'duo' || mode === 'ops');
      if (document.body.classList.contains('pano-command-mode') !== cm) document.body.classList.toggle('pano-command-mode', cm);
      if (cm && mode === 'command' && !mounted) mountCommand();
      if ((!cm || mode !== 'command') && mounted) unmountCommand();
      if (!cm && supplyOpen) toggleSupply(false);
      if (!cm && recOpen) toggleRecruit(false);
      if (lastLang !== lang()) { lastLang = lang(); lastRosterSig = ''; bountySig = ''; duoRosterSig = ''; opsDdSig = ''; opsWkSig = ''; recSig = ''; renderMode(); renderTopStat(); if (cm && mounted) renderCommand(); renderHqPane(); renderAll(true); }
      if (now - lastSlow > 450) {
        lastSlow = now;
        renderMode(); renderTopStat();
        if (cm && mounted) renderCommand();
        if (scr === 'monitor' && mode === 'duo') renderDuo();
        if (scr === 'monitor' && mode === 'ops') renderOps();
        if (scr === 'hq') renderHqPane();
        if (supplyOpen) renderSupply();
        if (recOpen) renderRecruit();
      }
    }
    void loopHandle;
  }
  function startLoop() {
    if (loopHandle !== null) return;
    loopHandle = setInterval(loop, 250);
  }

  /* reset-save / external state replacement guard */
  function guard() {
    var p = pfStore;
    if (!isObj(p) || p.v !== PF_VER) {
      ensurePf(); ensureBounty(); ensureDeadDrop(); ensureWeek(); bootRuntime();
      var pf = PF();
      for (var i = 0; i < SLOT_N; i++) if (pf.slots[i].on && pf.slots[i].op) startRaid(i, true);
      lastRosterSig = ''; bountySig = ''; duoRosterSig = ''; lastGradeSig = '';
      pfFlush(); renderAll(true);
    }
  }
  /* RESET SAVE in the app wipes state → the panoptyca layer detaches and starts a
     fresh in-memory board; it re-attaches (and persists) on the next user gesture */
  function onAppReset() {
    try { window.localStorage.removeItem(PANO_KEY); } catch (e) {}
    pfStore = pfDefaults(); persist = false;
    ensureBounty(); ensureDeadDrop(); ensureWeek(); bootRuntime();
    var pf = PF();
    for (var i = 0; i < SLOT_N; i++) if (pf.slots[i].on && pf.slots[i].op) startRaid(i, true);
    lastRosterSig = ''; bountySig = ''; duoRosterSig = ''; lastGradeSig = ''; dirty = true;
    renderAll(true);
  }

  W.PANOPTYCA = {
    get pf() { return PF(); },
    get rt() { return RT; },
    get mode() { return mode; },
    get persisted() { return persist; },
    get crateOpen() { return crateOpen; },
    PANO_KEY: PANO_KEY,
    CR_MAX: CR_MAX, CR_START: CR_START, CR_PER_HOUR: CR_PER_HOUR, ORDER_COST: ORDER_COST, ADJT_COST: ADJT_COST, BOOST_COST: BOOST_COST,
    BOX_CAP: BOX_CAP, REGIONS: REGIONS, ORDER_KEYS: ORDER_KEYS,
    AMMO: AMMO, AMMO_MUL: AMMO_MUL, AMMO_PEN: AMMO_PEN, AMMO_COST: AMMO_COST, AMMO_PACK: AMMO_PACK, AMMO_CAP: AMMO_CAP,
    MED_KEYS: MED_KEYS, MED_COST: MED_COST, PAIN_T: PAIN_T, TQ_T: TQ_T, SURG_HP: SURG_HP,
    BOX_GRADES: BOX_GRADES, DUO_ZONES: DUO_ZONES, DUO_COMBOS: DUO_COMBOS,
    CAR_LV: CAR_LV, HELM_LV: HELM_LV, CAR_COST: CAR_COST, HELM_COST: HELM_COST, CAR_MIT: CAR_MIT, HELM_MIT: HELM_MIT,
    ARMOR_PEN_VAL: ARMOR_PEN_VAL, PEN_MUL: PEN_MUL, PLATE_U: PLATE_U, DUR_WEAR: DUR_WEAR,
    WEEK_TARGET: WEEK_TARGET, WEEK_REWARD: WEEK_REWARD,
    TAGS: TAGS, OPT_DEF: OPT_DEF, RIG_DEF: RIG_DEF, OPT_KEYS: OPT_KEYS, RIG_KEYS: RIG_KEYS, CAR_KG: CAR_KG, HELM_KG: HELM_KG, KG_SOFT: KG_SOFT,
    opTag: opTag, tagMods: tagMods, slotOpt: slotOpt, slotRig: slotRig, slotKg: slotKg, weightSlow: weightSlow, weightHit: weightHit, ammoCap: ammoCap, medCap: medCap,
    armorKg: armorKg, armorPartKg: armorPartKg, duoOpt: duoOpt, duoMods: duoMods, slotOfOp: slotOfOp,
    gearBuy: gearBuy, toggleRecruit: toggleRecruit, panoHire: panoHire, panoDismiss: panoDismiss, recruitAssign: recruitAssign, renderRecruit: renderRecruit,
    WEAPON_DEF: WEAPON_DEF, WEAPON_KEYS: WEAPON_KEYS, MUZZLE_DEF: MUZZLE_DEF, MUZZLE_KEYS: MUZZLE_KEYS, RELOAD_T: RELOAD_T, MAG_SIZE: MAG_SIZE, HP_BONUS: HP_BONUS,
    MAG_BASE: MAG_BASE, MAG_DRUM: MAG_DRUM, DRUM_COST: DRUM_COST, DRUM_KG: DRUM_KG, slotDrum: slotDrum, magSize: magSize, buyDrum: buyDrum,
    DRUM_RELOAD_T: DRUM_RELOAD_T, DRUM_SPARE_RELOAD_T: DRUM_SPARE_RELOAD_T, reloadTimesFor: reloadTimesFor, reloadTimeFor: reloadTimeFor, reloadTimeOf: reloadTimeOf,
    INC_WEAR: INC_WEAR, INC_SPEED: INC_SPEED,
    BURN_TICKS: BURN_TICKS, BURN_IV: BURN_IV, BURN_WEAR: BURN_WEAR, BURN_DMG: BURN_DMG, BURN_DMG_T: BURN_DMG_T, BURN_BOSS_K: BURN_BOSS_K, BURN_EVT: BURN_EVT,
    DUO_BURN_DPS: DUO_BURN_DPS, DUO_BURN_ARM: DUO_BURN_ARM, burnTick: burnTick, applyBurn: applyBurn, resetBurn: resetBurn, duoAmmo: duoAmmo,
      MARKET_ITEMS: MARKET_ITEMS, MARKET_SALE: MARKET_SALE, MARKET_SURGE: MARKET_SURGE, marketTicket: marketTicket, marketToday: marketToday, marketMul: marketMul, marketName: marketName,
    marketPrice: marketPrice, ammoPrice: ammoPrice, medPrice: medPrice,
    STIM_T: STIM_T, STIM_RATE: STIM_RATE, STIM_MOVE: STIM_MOVE, STIM_TAKEN: STIM_TAKEN,
    STIM_MARKET_SALE: STIM_MARKET_SALE, STIM_MARKET_SURGE: STIM_MARKET_SURGE, stimTicket: stimTicket, stimMul: stimMul,
    priceMulFor: priceMulFor, priceModeFor: priceModeFor, priceTagFor: priceTagFor,
    PLATE_BREAK_MUL: PLATE_BREAK_MUL, PLATE_WEAR_K: PLATE_WEAR_K,
    BOSS_P2_ATK: BOSS_P2_ATK, DUO_STIM_T: DUO_STIM_T, DUO_STIM_DMG: DUO_STIM_DMG, DUO_STIM_TAKEN: DUO_STIM_TAKEN, duoUseStim: duoUseStim,
    BOSS_SURGE_EVERY: BOSS_SURGE_EVERY, BOSS_SURGE_MUL: BOSS_SURGE_MUL, CMD_HIRE_STEP: CMD_HIRE_STEP, CMD_HIRE_MAX: CMD_HIRE_MAX, cmdHirePct: cmdHirePct, hireFeeFor: hireFeeFor,
    BOSS_REGEN_IV: BOSS_REGEN_IV, BOSS_REGEN_PCT: BOSS_REGEN_PCT, slotSets: slotSets,
    SET_RECON_MOVE: SET_RECON_MOVE, SET_RECON_BOSS: SET_RECON_BOSS, SET_JUGG_TAKEN: SET_JUGG_TAKEN, SET_JUGG_OW: SET_JUGG_OW, SET_GHOST_CONTACT: SET_GHOST_CONTACT, SET_GHOST_BOSS_TAKEN: SET_GHOST_BOSS_TAKEN,
    PKIT_REPAIR: PKIT_REPAIR, SET_BREACHER_WEAR: SET_BREACHER_WEAR, SET_BREACHER_NEAR: SET_BREACHER_NEAR, duoSets: duoSets,
    DUO_SET_RECON_DMG: DUO_SET_RECON_DMG, DUO_SET_JUGG_TAKEN: DUO_SET_JUGG_TAKEN, DUO_SET_GHOST_ATK: DUO_SET_GHOST_ATK, DUO_SET_BREACHER_PLATE: DUO_SET_BREACHER_PLATE,
    SET_DEADEYE_PEN: SET_DEADEYE_PEN, SET_DEADEYE_BOSS: SET_DEADEYE_BOSS, SET_DEADEYE_AIM: SET_DEADEYE_AIM, DUO_SET_DEADEYE_DMG: DUO_SET_DEADEYE_DMG,
    SET_SKIRMISHER_MOVE: SET_SKIRMISHER_MOVE, SET_SKIRMISHER_RATE: SET_SKIRMISHER_RATE, DUO_SET_SKIRMISHER_DMG: DUO_SET_SKIRMISHER_DMG, DUO_INC2_BURN: DUO_INC2_BURN, duoRegenPct: duoRegenPct, DUO_ZONES: DUO_ZONES,
    REC_FILTERS: REC_FILTERS, REC_SORTS: REC_SORTS, setRecruitFilter: setRecruitFilter, setRecruitSort: setRecruitSort, recruitFilter: recruitFilter, recruitSort: recruitSort,
    SALVAGE_PARTS: SALVAGE_PARTS, salvageOpts: salvageOpts, salvageItem: salvageItem,
    HF_KEYS: HF_KEYS, setInsHistFilter: setInsHistFilter, insHistFilter: function () { return insHistFilter; },
    aimMaxFor: aimMaxFor, aimMaxOf: aimMaxOf,
    CRAFT_RECIPES: CRAFT_RECIPES, slotWeapon: slotWeapon, slotMuzzle: slotMuzzle, craftItem: craftItem, spendRound: spendRound, startReload: startReload,
    INS_CHANCE: INS_CHANCE, INS_MIN_T: INS_MIN_T, INS_MAX_T: INS_MAX_T, INS_CAP: INS_CAP, INS_PAYOUT: INS_PAYOUT, INS_PARTS: INS_PARTS, INS_KEEP_MS: INS_KEEP_MS,
    INS_TIER_KEYS: INS_TIER_KEYS, INS_TIERS: INS_TIERS, INS_HIST_CAP: INS_HIST_CAP, insTierOf: insTierOf, insTierDef: insTierDef, setInsTier: setInsTier, insHistPush: insHistPush,
    AIM_MAX: AIM_MAX, AIM_PEN: AIM_PEN, AIM_TAKEN: AIM_TAKEN, aimStack: aimStack,
    BOSS_CL: BOSS_CL, BOSS_ARM_MUL: BOSS_ARM_MUL, BOSS_ARM_BONUS: BOSS_ARM_BONUS, BOSS_BONUS_MUL: BOSS_BONUS_MUL, bossArmRes: bossArmRes, duoFire: duoFire, duoPen: duoPen,
    FIRE_KEYS: FIRE_KEYS, FIRE_PEN: FIRE_PEN, FIRE_TAKEN: FIRE_TAKEN, FIRE_RATE: FIRE_RATE, SPARE_COST: SPARE_COST, SPARE_MAX: SPARE_MAX, SPARE_RELOAD_T: SPARE_RELOAD_T, DUO_SUPP_JAM: DUO_SUPP_JAM,
    fireModeOf: fireModeOf, fireMods: fireMods, spareOf: spareOf, buySpare: buySpare, cycleFire: cycleFire, setFire: setFire,
    duoWeapon: duoWeapon, duoMuzzle: duoMuzzle, wpnDuoDps: wpnDuoDps, wpnDuoTaken: wpnDuoTaken,
    kitSnapshot: kitSnapshot, kitBase: kitBase, kitValue: kitValue, kitReset: kitReset, kitText: kitText, insCounts: insCounts, insTick: insTick, insClaim: insClaim, downSlot: downSlot,
    crNow: crNow, xpNeed: xpNeed, ammoGrade: ammoGrade, slotAmmo: slotAmmo, gearWeight: gearWeight, boxGrade: boxGrade, gradeCounts: gradeCounts,
    setMode: setMode, openCommand: openCommand, openDuo: openDuo, openOps: openOps,
    claimAll: claimAll, adjtCmd: adjtCmd, toggleOrder: toggleOrder, setAI: setAI, setRegion: setRegion, setOperative: setOperative,
    toggleDispatch: toggleDispatch, medkit: medkit, exfilNow: exfilNow, boost: boost,
    setAmmo: setAmmo, cycleAmmo: cycleAmmo, resupplyAmmo: resupplyAmmo, buyAmmo: buyAmmo, buyMed: buyMed, useMed: useMed, toggleSupply: toggleSupply,
    duoSetZone: duoSetZone, duoSetPick: duoSetPick, duoStart: duoStart, duoAbort: duoAbort, duoSim: duoSim, duoCombo: duoCombo, duoPair: duoPair,
    duoAdvance: function (s) { duoSim(s); pfFlush(); renderAll(true); var d = PF().duo; return { phase: d.phase, t: d.t, bossHp: Math.round(d.bossHp), hpA: Math.round(d.hpA), hpB: Math.round(d.hpB) }; },
    acceptBounty: acceptBounty, claimBounty: claimBounty, rerollBounty: rerollBounty,
    armBuy: armBuy, armRepair: armRepair, repairCost: repairCost, penResolve: penResolve, hitSlot: hitSlot, eventAt: eventAt,
    ddStart: ddStart, ddClaim: ddClaim, ddTick: ddTick, ddProgress: ddProgress, weekProgress: weekProgress, weekClaim: weekClaim,
    showCrate: showCrate, hideCrate: hideCrate,
    advance: advance, simulate: function (s) { var c = { dirty: true }; simulate(s, c); pfFlush(); renderAll(true); return true; },
    flush: pfFlush, render: function () { renderAll(true); }, guard: guard
  };

  /* boot: app.js + i18n.js already executed (scripts at end of body) */
  function ready() {
    if (!W.BLACKLINE) { setTimeout(ready, 30); return; }
    boot();
    /* when the app resets its save, state is replaced — recover on next tick */
    document.addEventListener('click', function (e) {
      var t = e.target; if (t && t.closest && t.closest('#btnResetSave')) setTimeout(function () {
        var saved = true; try { saved = !!window.localStorage.getItem('blackline.web.save.v1'); } catch (err) {}
        if (!saved) onAppReset(); else guard();
      }, 30);
    }, true);
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.closest && t.closest('[data-lang-mode]')) setTimeout(function () { lastRosterSig = ''; bountySig = ''; duoRosterSig = ''; lastGradeSig = ''; renderAll(true); }, 40);
    }, true);
    /* (persistence attaches lazily: on a PANOPTYCA control, F4, or the first completed raid) */
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        var pf = PF(); if (!pf) return;
        var gap = (Date.now() - lastMs) / 1000; lastMs = Date.now();
        if (gap > 5) { var ctx = { dirty: true }; simulate(Math.min(gap, 7200), ctx); if (dirty) pfFlush(); renderAll(true); }
      }
    });
    setInterval(guard, 1500);
  }
  ready();
})();
