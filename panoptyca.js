/* ═══════════════════════════════════════════════════════════════
   BLACKLINE // PANOPTYCA layer — 4-VIEW COMMAND
   · 4-slot autonomous idle raid loop (independent dispatch per zone)
   · Command Reserve (CR), 4 field orders, ADJT CMD (instant 1h settle)
   · CMD LV / XP, daily BOUNTY board, CLAIM ALL loot boxes (F4)
   · Tactical status badges: HP · ARMR · AMMO (FMJ/BP/AP) · KG · INS · EXFIL
   storage: inside BLACKLINE save state → state.panoptyca (deep-merged on boot)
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

  var AMMO_BASE = { smg: 0, carbine: 1, dmr: 2 };
  var AMMO = ['FMJ', 'BP', 'AP'];
  var AMMO_MUL = [1.0, 0.9, 0.8];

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
    'NO BOXES': ['NO LOOT BOXES', '수령할 전리품 상자가 없습니다', '受け取る戦利品箱がありません'],
    'CLAIMED!': ['CLAIMED {0} BOXES · +${1} · +{2} XP · +{3} PARTS', '상자 {0}개 수령 · +${1} · +{2} XP · +{3} 부품', '箱{0}個受取 · +${1} · +{2} XP · +{3} 部品'],
    'ADJT DONE': ['ADJT CMD — {0} RAIDS · +{1} BOXES · +{2} XP', '부관 즉결 — 레이드 {0}회 · 상자 +{1} · +{2} XP', '副官即決 — レイド{0}回 · 箱+{1} · +{2} XP'],
    'NOT ENOUGH CR': ['NOT ENOUGH CR', 'CR가 부족합니다', 'CRが不足しています'],
    'NO ACTIVE RAID': ['NO ACTIVE RAID — DISPATCH AN OPERATIVE FIRST', '활성 레이드 없음 — 먼저 요원을 파견하세요', '稼働中レイドなし — 先に隊員を派遣してください'],
    'ORDER ON': ['{0} ORDER ON · −{1} CR', '{0} 오더 ON · −{1} CR', '{0}オーダー ON · −{1} CR'],
    'ORDER OFF': ['{0} ORDER OFF', '{0} 오더 OFF', '{0}オーダー OFF'],
    'MEDKIT USED': ['MEDKIT — HP +35 · BLEED STOPPED', '구급 키트 — HP +35 · 출혈 정지', '救急キット — HP +35 · 出血停止'],
    'MEDKIT CD': ['MEDKIT RECHARGING', '구급 키트 재충전 중', '救急キット充填中'],
    'MEDKIT NA': ['NO WOUND TO TREAT', '치료할 부상 없음', '治療する負傷なし'],
    'EXFIL ORDERED': ['EXFIL ORDERED — RAID CLOSED', '즉시 철수 — 레이드 종료', '即時脱出 — レイド終了'],
    'BOOST USED': ['BOOST ×1.5 · 30s · −{0} CR', '가속 ×1.5 · 30초 · −{0} CR', 'ブースト ×1.5 · 30秒 · −{0} CR'],
    'DISPATCHED': ['{0} DISPATCHED → {1}', '{0} 파견 → {1}', '{0} 派遣 → {1}'],
    'RECALLED': ['{0} RECALLED', '{0} 복귀', '{0} 帰還'],
    'NEED OPERATIVE': ['ASSIGN AN OPERATIVE', '요원을 배정하세요', '隊員を割り当ててください'],
    'BOUNTY ACCEPTED': ['BOUNTY ACCEPTED', '현상금 수락', '懸賞を受注'],
    'BOUNTY CLAIMED': ['BOUNTY CLEARED · +{0} CR · +${1} · +{2} XP', '현상금 완료 · +{0} CR · +${1} · +{2} XP', '懸賞達成 · +{0} CR · +${1} · +{2} XP'],
    'BOUNTY REROLLED': ['DAILY BOUNTY REROLLED', '일일 현상금 새로고침', 'デイリー懸賞を再抽選'],
    'LV UP': ['CMD LV {0}', '지휘관 Lv {0}', '指揮官Lv {0}'],
    /* bounty names */
    'BN RAIDS': ['RUN {0} AUTONOMOUS RAIDS', '자율 레이드 {0}회 완료', '自律レイド{0}回達成'],
    'BN BOSS': ['KILL {0} BOSS CONTACTS', '보스 접촉 {0}회 격파', 'ボス{0}体撃破'],
    'BN BOXES': ['OPEN {0} LOOT BOXES', '전리품 상자 {0}개 개방', '戦利品箱{0}個開封'],
    'BN EXFIL': ['COMPLETE {0} EXTRACTIONS', '철수 {0}회 완료', '脱出{0}回完了'],
    'BN LOOT': ['SECURE ${0} IN LOOT', '전리품 ${0} 확보', '戦利品${0}確保'],
    /* slot logs */
    'L DEPLOY': ['DEPLOYED → {0}', '파견 → {0}', '派遣 → {0}'],
    'L CONTACT': ['CONTACT — FIREFIGHT', '교전 — 총격전', '交戦 — 銃撃戦'],
    'L CACHE': ['CACHE SECURED +{0}kg', '은닉품 확보 +{0}kg', '隠匿物確保 +{0}kg'],
    'L CLEAR': ['SECTOR CLEAR — NO CONTACT', '구역 확보 — 접촉 없음', '区域確保 — 接触なし'],
    'L BOSSK': ['BOSS DOWN +${0}', '보스 격파 +${0}', 'ボス撃破 +${0}'],
    'L BOSSA': ['BOSS AVOIDED — ROUTED', '보스 회피 — 우회', 'ボス回避 — 迂回'],
    'L HIT': ['HIT — HP {0} · ARMR {1}', '피격 — HP {0} · ARMR {1}', '被弾 — HP {0} · ARMR {1}'],
    'L ARMORBRK': ['ARMOR BROKEN', '방어구 파손', '防具破損'],
    'L RETREAT': ['RETREAT — EXFIL', '철수 — EXFIL', '撤退 — EXFIL'],
    'L DOWN': ['OPERATIVE DOWN — EVAC', '요원 다운 — 후송', '隊員ダウン — 搬送'],
    'L BOX': ['LOOT BOX +1', '전리품 상자 +1', '戦利品箱 +1'],
    'L FULL': ['BOX STORAGE FULL — CLAIM', '상자 보관 한도 — 수령 필요', '箱の保管上限 — 受取必要'],
    'L MEDKIT': ['MEDKIT +35 HP', '구급 키트 +35 HP', '救急キット +35 HP'],
    'L BOOST': ['BOOST ×1.5', '가속 ×1.5', 'ブースト ×1.5'],
    'L IDLE': ['STANDBY — REPEAT OFF', '대기 — 반복 파견 OFF', '待機 — 反復派遣 OFF'],
    'L RECOVER': ['RECOVERED — REDEPLOY', '복귀 — 재파견', '復帰 — 再派遣']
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
  function defaultSlot(i, opId) {
    return { op: opId || null, reg: REGIONS[i % REGIONS.length].k, ai: defaultAI(), on: !!opId, rt: null };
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
      stats: { raids: 0, xp: 0, boxes: 0, claimed: 0, downs: 0, adjt: 0, crSpent: 0 },
      bounty: { day: '', rerolls: 0, list: [] }
    };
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
    });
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
      lootVal: 0, lootW: 0, evT: 3, boostT: 0, downT: 0, medCd: 0, boss: 0, exfil: false, log: [] };
  }
  function normRt(r, cfg) {
    var f = freshRt(cfg); var o = clone(f);
    if (isObj(r)) Object.keys(f).forEach(function (k) { if (r[k] !== undefined && typeof r[k] === typeof f[k]) o[k] = r[k]; else if (k === 'log' && Array.isArray(r.log)) o.log = clone(r.log); });
    if (!Array.isArray(o.log)) o.log = [];
    o.hp = clamp(o.hp, 0, 100); o.armr = clamp(o.armr, 0, 100);
    if (['IDLE', 'RAID', 'DOWN'].indexOf(o.phase) < 0) o.phase = 'IDLE';
    return o;
  }
  function rtSnapshot(r) {
    return { phase: r.phase, t: r.t, dur: r.dur, hp: r.hp, armr: r.armr, bleed: r.bleed, raidNo: r.raidNo,
      lootVal: r.lootVal, lootW: r.lootW, evT: r.evT, boostT: r.boostT, downT: r.downT, medCd: r.medCd, boss: r.boss, exfil: r.exfil, log: r.log.slice(-6) };
  }

  var dirty = false;
  var lastFlush = 0;
  function pfFlush() {
    var pf = PF(); if (!pf) return;
    pf.rtTs = Date.now();
    pf.cr = Math.round(crNow() * 10) / 10; pf.crTs = Date.now();
    for (var i = 0; i < SLOT_N; i++) pf.slots[i].rt = rtSnapshot(RT[i]);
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
     TACTICAL STATS (badges)
     ══════════════════════════════════════════════════════════ */
  function ammoGrade(op) {
    if (!op) return 'FMJ';
    var idx = AMMO_BASE[op.gear && op.gear.primary] || 0;
    var lv = (ST().upgrades && ST().upgrades[op.gear.primary]) || 0;
    return AMMO[clamp(idx + lv, 0, 2)];
  }
  function ammoIdx(g) { return g === 'AP' ? 2 : g === 'BP' ? 1 : 0; }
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
    if (!keepQuiet) { r.hp = Math.min(100, r.hp + (r.hp < 55 ? 24 + (55 - r.hp) * 0.7 : 16)); r.armr = Math.min(100, r.armr + 24); r.bleed = r.hp < 35; pushLog(i, 'L DEPLOY', regionOf(cfg.reg).name); }
    dirty = true;
  }
  function hitSlot(i, dmg) {
    var r = RT[i];
    if (r.armr > 0) {
      var abs = Math.min(r.armr, dmg * 0.6);
      r.armr = Math.max(0, r.armr - abs * 1.3);
      r.hp = Math.max(0, r.hp - (dmg - abs));
      if (r.armr <= 0) pushLog(i, 'L ARMORBRK');
    } else {
      r.hp = Math.max(0, r.hp - dmg);
    }
    if (r.hp < 35 && r.hp > 0) r.bleed = true;
  }
  function downSlot(i) {
    var pf = PF(), r = RT[i];
    r.phase = 'DOWN'; r.hp = 0; r.bleed = false; r.exfil = false;
    r.downT = insured() ? 15 : 30; r.lootVal = 0; r.lootW = 0;
    pf.stats.downs = (pf.stats.downs || 0) + 1;
    pushLog(i, 'L DOWN'); dirty = true;
    renderAll(true);
  }
  function eventAt(i) {
    var pf = PF(), cfg = pf.slots[i], r = RT[i], reg = regionOf(cfg.reg), op = opDef(cfg.op);
    var ai = cfg.ai, orders = pf.orders;
    var ammo = ammoGrade(op); var aMul = AMMO_MUL[ammoIdx(ammo)];
    var dmgMul = (ai.target === 'NEAR' ? 0.85 : 1) * (ai.engage === 'CLEAR' ? 0.9 : 1) * (ai.engage === 'BOSS' ? 1.12 : 1);
    var roll = Math.random();
    var bossCh = 0.05 + (ai.engage === 'BOSS' ? 0.05 : 0) + (orders.SEARCH ? 0.03 : 0) + (ai.route === 'SWEEP' ? 0.02 : 0);
    var lootMul = reg.loot * (ai.route === 'SWEEP' ? 1.25 : 1) * (orders.SUPPLY ? 1.25 : 1) * (orders.PLUNDER ? 1.1 : 1) * (ai.target === 'RANK' ? 1.08 : 1);

    if (roll < bossCh) {
      /* boss contact */
      if (ai.engage === 'BOSS' || Math.random() < 0.35 + (ai.target === 'RANK' ? 0.15 : 0)) {
        var bd = (4.8 + reg.threat * 1.75) * rnd(0.75, 1.25) * aMul * dmgMul;
        hitSlot(i, bd);
        if (r.hp <= 0) { downSlot(i); return; }
        r.boss = (r.boss || 0) + 1;
        var bonus = Math.round((900 + reg.threat * 520) * lootMul * rnd(0.85, 1.2));
        r.lootVal += bonus; r.lootW += rnd(0.8, 1.6);
        pushLog(i, 'L BOSSK', fmtC(bonus));
      } else {
        pushLog(i, 'L BOSSA');
      }
      return;
    }
    if (roll < bossCh + 0.42) {
      /* firefight contact */
      var dmg = (2.4 + reg.threat * 1.05) * rnd(0.7, 1.3) * aMul * dmgMul;
      hitSlot(i, dmg);
      if (r.hp <= 0) { downSlot(i); return; }
      pushLog(i, 'L HIT', Math.round(r.hp), Math.round(r.armr));
      return;
    }
    if (roll < bossCh + 0.80) {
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
      pf.boxes.push({ rg: reg.k, c: credits, x: xp, p: parts, g: gear, r: rarity, b: (r.boss || 0) > 0 ? 1 : 0 });
      pushLog(i, 'L BOX');
    } else {
      pushLog(i, 'L FULL');
    }
    pf.stats.raids = (pf.stats.raids || 0) + 1;
    bountyProgress('RAIDS', 1);
    if (r.boss) bountyProgress('BOSS', r.boss);
    bountyProgress('EXFIL', 1);
    addXp(Math.round(3 + reg.threat));
    dirty = true;
    if (!persist) attachPf();
    if (cfg.ai.repeat) startRaid(i, false);
    else { r.phase = 'IDLE'; cfg.on = false; pushLog(i, 'L IDLE'); }
    if (ctx) ctx.dirty = true;
  }
  function simSlot(i, dt, ctx) {
    var pf = PF(), cfg = pf.slots[i], r = RT[i];
    if (!cfg || !r) return;
    if (r.medCd > 0) r.medCd = Math.max(0, r.medCd - dt);
    if (!cfg.op) return;
    if (r.phase === 'DOWN') {
      r.downT -= dt;
      if (r.downT <= 0) {
        r.hp = 65; r.armr = 100; r.bleed = false;
        if (cfg.on && cfg.ai.repeat) { startRaid(i, true); pushLog(i, 'L RECOVER'); }
        else { r.phase = 'IDLE'; cfg.on = false; pushLog(i, 'L RECOVER'); }
        dirty = true;
      }
      return;
    }
    if (!cfg.on) return;
    if (r.phase === 'IDLE') startRaid(i, false);
    if (r.phase !== 'RAID') return;
    var sp = r.boostT > 0 ? 1.5 : 1;
    if (r.boostT > 0) r.boostT = Math.max(0, r.boostT - dt);
    r.t += dt * sp;
    if (r.bleed) { r.hp -= dt * 0.55; if (r.hp <= 0) { downSlot(i); return; } }
    r.evT -= dt * sp;
    var guard = 0;
    while (r.evT <= 0 && r.phase === 'RAID' && guard < 3) {
      guard++;
      r.evT += rnd(4.0, 6.6);
      eventAt(i);
      if (r.phase !== 'RAID') return;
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
    if (!isObj(pfStore) || pfStore.v !== PF_VER) { ensurePf(); ensureBounty(); bootRuntime(); lastRosterSig = ''; bountySig = ''; }
  }

  function setRegion(i, regKey) {
    attachPf();
    var pf = PF(), cfg = pf.slots[i]; if (!cfg || !regionOf(regKey) || regionOf(regKey).k !== regKey) return false;
    if (cfg.reg === regKey) return false;
    cfg.reg = regKey;
    if (RT[i].phase === 'RAID') { RT[i].t = 0; RT[i].dur = raidDur(cfg); RT[i].evT = rnd(2.4, 4.2); RT[i].lootVal = 0; RT[i].lootW = 0; }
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
    if (cfg.on) { startRaid(i, true); RT[i].phase = 'RAID'; if (RT[i].hp <= 0) { RT[i].hp = 35; RT[i].armr = 100; RT[i].bleed = false; } }
    else { RT[i].phase = 'IDLE'; pushLog(i, 'L IDLE'); }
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
    r.hp = Math.min(100, r.hp + 35); r.bleed = false; r.medCd = MEDKIT_CD;
    pushLog(i, 'L MEDKIT'); dirty = true; pfFlush(); renderAll(true);
    pToast(L('MEDKIT USED'));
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
    pf.boxes.forEach(function (b) { c += b.c || 0; x += b.x || 0; p += b.p || 0; if (b.g) gears.push(b.g); });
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
    pToast(LF('CLAIMED!', n, fmtC(c), x, p));
    return { ok: true, n: n, credits: c, xp: x, parts: p, gears: got };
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
      ts.type = 'button'; ts.id = 'panoTopStat'; ts.className = 'pano-topstat';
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
      pane.innerHTML = hqPaneHtml();
      hqCtx.appendChild(pane);
    }
    /* 3) 04 monitor → mode tabs + single pane (original content) + 4-view command pane */
    var mon = $('.screen[data-screen="monitor"]');
    if (mon) {
      var bar = document.createElement('div');
      bar.className = 'pano-modetabs'; bar.id = 'panoModeTabs';
      bar.innerHTML =
        '<div class="pm-title"><span class="step-badge sb-green">04</span><div class="pm-tt"><b id="panoModeTitle">4-VIEW COMMAND</b><i id="panoModeSub">KARSK CORRIDOR // 4 SLOTS</i></div></div>' +
        '<div class="pm-tabs" role="tablist">' +
          '<button type="button" class="pano-mode is-active" data-pano-mode="command" role="tab" id="panoModeCmd">4-VIEW COMMAND</button>' +
          '<button type="button" class="pano-mode" data-pano-mode="single" role="tab" id="panoModeSingle">SINGLE OP MONITOR</button>' +
        '</div>' +
        '<div class="pm-info" id="panoModeInfo"></div>';
      var single = document.createElement('div');
      single.id = 'panoSinglePane'; single.className = 'pano-pane pano-single';
      while (mon.firstChild) single.appendChild(mon.firstChild);
      var cmd = document.createElement('div');
      cmd.id = 'panoPane'; cmd.className = 'pano-pane pano-command';
      mon.appendChild(bar); mon.appendChild(single); mon.appendChild(cmd);
      mon.classList.add('is-pano-command');
    }
    /* 4) keyboard: F4 = CLAIM ALL */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'F4') { e.preventDefault(); claimAll(); }
    });
    /* 5) delegated clicks for PANOPTYCA controls */
    document.addEventListener('click', function (e) {
      var t = e.target; if (!t || !t.closest) return;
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
        return;
      }
      var bn = t.closest('[data-pano-bounty]');
      if (bn) {
        var id = bn.dataset.bid;
        if (bn.dataset.panoBounty === 'accept') acceptBounty(id);
        else if (bn.dataset.panoBounty === 'claim') claimBounty(id);
        return;
      }
      if (t.closest('#hqcReroll')) { rerollBounty(); return; }
    });
    /* 6) selects: change events (region / operative) */
    document.addEventListener('change', function (e) {
      var t = e.target; if (!t || !t.dataset) return;
      if (t.dataset.panoReg !== undefined) { setRegion(+t.dataset.panoReg, t.value); return; }
      if (t.dataset.panoOp !== undefined) { setOperative(+t.dataset.panoOp, t.value); return; }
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
      '</div>' +
      '<div class="pano-slots" id="panoSlots">' + slots + '</div>';
  }

  function optBtns(i, key, vals) {
    return vals.map(function (v) {
      var label = v[1], val = v[0];
      return '<button type="button" class="ps-opt" data-pano-ai="' + key + '" data-slot="' + i + '" data-val="' + val + '">' + label + '</button>';
    }).join('');
  }
  function slotHtml(i) {
    return '<article class="pano-slot" data-pano-slot="' + i + '" id="panoSlot' + i + '">' +
      '<header class="ps-head">' +
        '<span class="ps-port"><img id="psPort' + i + '" alt="" src="assets/op_latch.webp"></span>' +
        '<div class="ps-id"><b id="psName' + i + '">—</b><small id="psRole' + i + '">—</small></div>' +
        '<span class="ps-state" id="psState' + i + '">STANDBY</span>' +
      '</header>' +
      '<div class="ps-selrow">' +
        '<label class="ps-pick"><span class="ps-pk" id="psRegLbl' + i + '">ZONE</span><select class="ps-sel" id="psReg' + i + '" data-pano-reg="' + i + '" aria-label="Zone"></select></label>' +
        '<label class="ps-pick"><span class="ps-pk" id="psOpLbl' + i + '">OPERATIVE</span><select class="ps-sel" id="psOp' + i + '" data-pano-op="' + i + '" aria-label="Operative"></select></label>' +
      '</div>' +
      '<div class="ps-badges">' +
        '<span class="bd bd-hp"><i>HP</i><b id="psHp' + i + '">100</b><em id="psCond' + i + '" class="st-ok">OK</em></span>' +
        '<span class="bd bd-armr"><i>ARMR</i><b id="psArmr' + i + '">100</b></span>' +
        '<span class="bd bd-ammo"><i>AMMO</i><b id="psAmmo' + i + '">FMJ</b></span>' +
        '<span class="bd bd-kg"><i>KG</i><b id="psKg' + i + '">0.0</b></span>' +
        '<span class="bd bd-ins" id="psIns' + i + '"><i>INS</i><b>ON</b></span>' +
      '</div>' +
      '<div class="ps-vit"><i class="ps-hpbar"><u id="psHpFill' + i + '"></u></i><i class="ps-arbar"><u id="psArmrFill' + i + '"></u></i></div>' +
      '<div class="ps-prog"><i class="ps-progtrack"><u id="psProg' + i + '"></u></i>' +
        '<div class="ps-sub"><span id="psPhase' + i + '">STANDBY</span><span class="mono" id="psExfil' + i + '">EXFIL --:--</span></div></div>' +
      '<p class="ps-log" id="psLog' + i + '">—</p>' +
      '<p class="ps-loot" id="psLoot' + i + '">—</p>' +
      '<div class="ps-acts">' +
        '<button type="button" class="ps-act" data-pano-act="medkit" data-slot="' + i + '" id="psMed' + i + '">MEDKIT</button>' +
        '<button type="button" class="ps-act" data-pano-act="exfil" data-slot="' + i + '" id="psEx' + i + '">EXFIL</button>' +
        '<button type="button" class="ps-act" data-pano-act="boost" data-slot="' + i + '" id="psBoost' + i + '">BOOST</button>' +
        '<button type="button" class="ps-act ps-go" data-pano-act="dispatch" data-slot="' + i + '" id="psGo' + i + '">RECALL</button>' +
      '</div>' +
      '<div class="ps-ai" id="psAi' + i + '">' +
        '<div class="ps-ai-row"><span class="ps-ai-k" id="psAiK0_' + i + '">ROUTE</span>' + optBtns(i, 'route', [['SHORT', 'SHORT'], ['SWEEP', 'SWEEP']]) + '</div>' +
        '<div class="ps-ai-row"><span class="ps-ai-k" id="psAiK1_' + i + '">ENGAGE</span>' + optBtns(i, 'engage', [['BOSS', 'BOSS'], ['CLEAR', 'CLEAR']]) + '</div>' +
        '<div class="ps-ai-row"><span class="ps-ai-k" id="psAiK2_' + i + '">TARGET</span>' + optBtns(i, 'target', [['RANK', 'RANK'], ['NEAR', 'NEAR']]) + '</div>' +
        '<div class="ps-ai-row"><span class="ps-ai-k" id="psAiK3_' + i + '">RETREAT</span>' + optBtns(i, 'retreat', [['30', '&lt;30%'], ['50', '&lt;50%'], ['0', 'OFF']]) + '</div>' +
        '<div class="ps-ai-row"><span class="ps-ai-k" id="psAiK4_' + i + '">REPEAT</span>' + optBtns(i, 'repeat', [['ON', 'ON'], ['OFF', 'OFF']]) + '</div>' +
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
    var code = e[0], v = e[1];
    if (code === 'L HIT') return LF(code, e[1], e[2]);
    if (code === 'L DEPLOY') return LF(code, L(v));
    if (code === 'L CACHE') return LF(code, v);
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
        os.innerHTML = '<option value="">—</option>' + ops.map(function (o) { return '<option value="' + o.id + '">' + o.callsign + ' · ' + (o.roleKey || '').toUpperCase() + '</option>'; }).join('');
        os.value = pf.slots[i].op || '';
      }
    }
  }

  function renderMode() {
    setText('panoModeCmd', L('4-VIEW COMMAND'));
    setText('panoModeSingle', L('SINGLE OP MONITOR'));
    var active = mode === 'command' ? 'panoModeCmd' : 'panoModeSingle';
    ['panoModeCmd', 'panoModeSingle'].forEach(function (id) { var el = byId(id); if (el) { var on = id === active; el.classList.toggle('is-active', on); el.setAttribute('aria-selected', on ? 'true' : 'false'); } });
    setText('panoModeTitle', mode === 'command' ? L('4-VIEW COMMAND') : L('SINGLE OP MONITOR'));
    setText('panoModeSub', mode === 'command' ? L('KARSK CORRIDOR // 4 SLOTS') : '');
    var info = byId('panoModeInfo');
    if (info) {
      var pf = PF(); if (!pf) return;
      var txt = 'LV ' + pf.lv + ' · CR ' + Math.floor(crNow()) + ' · ▣ ' + pf.boxes.length;
      if (info.textContent !== txt) info.textContent = txt;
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
    if (op) { var src = op.img; if (port && port.getAttribute('src') !== src) port.setAttribute('src', src); setText('psName' + i, op.callsign); setText('psRole' + i, (op.roleKey || '').toUpperCase()); card.classList.remove('is-empty'); }
    else { setText('psName' + i, '—'); setText('psRole' + i, L('OPERATIVE') + ' ' + (i + 1)); card.classList.add('is-empty'); }
    var stKey = r.phase === 'RAID' ? 'RAID' : r.phase === 'DOWN' ? 'DOWN' : 'STANDBY';
    setText('psState' + i, L(stKey));
    var stEl = byId('psState' + i); if (stEl) { stEl.dataset.st = r.phase.toLowerCase(); }
    /* badges */
    var hp = Math.round(r.hp), armr = Math.round(r.armr), cond = r.phase === 'DOWN' ? 'CRIT' : condOf(r);
    setText('psHp' + i, String(hp)); setText('psArmr' + i, String(armr));
    var ce = byId('psCond' + i); if (ce) { if (ce.textContent !== cond) ce.textContent = cond; ce.className = cond === 'OK' ? 'st-ok' : cond === 'BLEED' ? 'st-bleed' : 'st-crit'; }
    setText('psAmmo' + i, ammoGrade(op));
    var kg = gearWeight(op) + (r.phase === 'RAID' ? r.lootW : 0);
    setText('psKg' + i, kg.toFixed(1));
    var insEl = byId('psIns' + i); if (insEl) { var ins = insured(); var b = insEl.querySelector('b'); if (b) b.textContent = ins ? 'ON' : 'OFF'; insEl.classList.toggle('is-off', !ins); }
    setW('psHpFill' + i, hp); setW('psArmrFill' + i, armr);
    var hb = byId('psHpFill' + i); if (hb) { hb.style.background = hp <= 15 ? 'var(--red)' : hp < 40 ? 'var(--amber)' : ''; }
    /* progress */
    var pct = r.phase === 'RAID' ? clamp(r.t / r.dur, 0, 1) * 100 : r.phase === 'DOWN' ? 0 : 0;
    setW('psProg' + i, pct);
    var phaseKey = r.phase === 'RAID' ? (r.t < r.dur * 0.25 ? 'INFIL' : r.t < r.dur * 0.78 ? 'LOOT' : 'EXFIL') : (r.phase === 'DOWN' ? 'DOWN' : 'STANDBY');
    setText('psPhase' + i, L(phaseKey) + (r.phase === 'RAID' ? ' · ' + Math.round(pct) + '%' : ''));
    var remain = r.phase === 'RAID' ? Math.max(0, r.dur - r.t) : 0;
    setText('psExfil' + i, r.phase === 'RAID' ? 'EXFIL ' + pad2(Math.floor(remain / 60)) + ':' + pad2(Math.floor(remain % 60)) : r.phase === 'DOWN' ? 'EVAC ' + Math.ceil(r.downT) + 's' : 'EXFIL --:--');
    /* log */
    var last = r.log.length ? r.log[r.log.length - 1] : null;
    setText('psLog' + i, logText(last));
    var logEl = byId('psLog' + i); if (logEl) { logEl.dataset.code = last ? last[0] : ''; }
    var lootTxt = r.phase === 'RAID'
      ? L('LOOT') + ' $' + fmtC(r.lootVal || 0) + ' · +' + (r.lootW || 0).toFixed(1) + 'kg' + (r.boss ? ' · BOSS ' + r.boss : '') + ' · R' + (r.raidNo || 0)
      : L('STANDBY') + ' · R' + (r.raidNo || 0);
    setText('psLoot' + i, lootTxt);
    /* buttons */
    var inRaid = r.phase === 'RAID';
    var med = byId('psMed' + i), ex = byId('psEx' + i), bo = byId('psBoost' + i), go = byId('psGo' + i);
    if (med) { setText('psMed' + i, L('MEDKIT')); med.disabled = !inRaid || r.medCd > 0; }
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
    });
    card.classList.toggle('is-down', r.phase === 'DOWN');
    card.classList.toggle('is-idle', r.phase === 'IDLE' || !cfg.on);
    card.classList.toggle('is-crit', cond === 'CRIT');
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
    if (ST().screen === 'hq') renderHqPane();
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
  }
  function setMode(m) {
    mode = m === 'single' ? 'single' : 'command';
    var mon = $('.screen[data-screen="monitor"]');
    if (mon) { mon.classList.toggle('is-pano-command', mode === 'command'); mon.classList.toggle('is-pano-single', mode === 'single'); }
    var live = mode === 'command' && ST().screen === 'monitor';
    document.body.classList.toggle('pano-command-mode', live);
    if (live) mountCommand(); else unmountCommand();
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

  /* ══════════════════════════════════════════════════════════
     BOOT + LOOP
     ══════════════════════════════════════════════════════════ */
  function bootRuntime() {
    var pf = PF();
    RT = [];
    for (var i = 0; i < SLOT_N; i++) {
      var cfg = pf.slots[i];
      RT.push(normRt(cfg.rt, cfg));
    }
  }

  function boot() {
    var status = ensurePf();
    ensureBounty();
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
      /* periodic snapshot so a reload resumes near the live position */
      if (dirty && now - lastFlush > 4000) pfFlush();
      /* screen-driven chrome */
      var scr = ST().screen;
      var b = BL();
      var live = !!(b.mission && b.mission.phase !== 'resolved');
      if (scr === 'monitor' && live && !wasLive) { setMode('single'); }
      wasLive = live;
      var cm = scr === 'monitor' && mode === 'command';
      if (document.body.classList.contains('pano-command-mode') !== cm) document.body.classList.toggle('pano-command-mode', cm);
      if (cm && !mounted) mountCommand();
      if (!cm && mounted) unmountCommand();
      if (lastLang !== lang()) { lastLang = lang(); lastRosterSig = ''; bountySig = ''; renderMode(); renderTopStat(); if (cm && mounted) renderCommand(); renderHqPane(); renderAll(true); }
      if (now - lastSlow > 450) {
        lastSlow = now;
        renderMode(); renderTopStat();
        if (cm && mounted) renderCommand();
        if (scr === 'hq') renderHqPane();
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
      ensurePf(); ensureBounty(); bootRuntime();
      var pf = PF();
      for (var i = 0; i < SLOT_N; i++) if (pf.slots[i].on && pf.slots[i].op) startRaid(i, true);
      lastRosterSig = ''; bountySig = '';
      pfFlush(); renderAll(true);
    }
  }
  /* RESET SAVE in the app wipes state → the panoptyca layer detaches and starts a
     fresh in-memory board; it re-attaches (and persists) on the next user gesture */
  function onAppReset() {
    try { window.localStorage.removeItem(PANO_KEY); } catch (e) {}
    pfStore = pfDefaults(); persist = false;
    ensureBounty(); bootRuntime();
    var pf = PF();
    for (var i = 0; i < SLOT_N; i++) if (pf.slots[i].on && pf.slots[i].op) startRaid(i, true);
    lastRosterSig = ''; bountySig = ''; dirty = true;
    renderAll(true);
  }

  W.PANOPTYCA = {
    get pf() { return PF(); },
    get rt() { return RT; },
    get mode() { return mode; },
    get persisted() { return persist; }, PANO_KEY: PANO_KEY,
    CR_MAX: CR_MAX, CR_START: CR_START, CR_PER_HOUR: CR_PER_HOUR, ORDER_COST: ORDER_COST, ADJT_COST: ADJT_COST, BOOST_COST: BOOST_COST,
    BOX_CAP: BOX_CAP, REGIONS: REGIONS, ORDER_KEYS: ORDER_KEYS,
    crNow: crNow, xpNeed: xpNeed, ammoGrade: ammoGrade, gearWeight: gearWeight,
    setMode: setMode, openCommand: openCommand,
    claimAll: claimAll, adjtCmd: adjtCmd, toggleOrder: toggleOrder, setAI: setAI, setRegion: setRegion, setOperative: setOperative,
    toggleDispatch: toggleDispatch, medkit: medkit, exfilNow: exfilNow, boost: boost,
    acceptBounty: acceptBounty, claimBounty: claimBounty, rerollBounty: rerollBounty,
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
      if (t && t.closest && t.closest('[data-lang-mode]')) setTimeout(function () { lastRosterSig = ''; bountySig = ''; renderAll(true); }, 40);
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
