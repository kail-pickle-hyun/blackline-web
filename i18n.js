/* ═══════════════════════════════════════════════════════════════
   BLACKLINE // i18n — user-language translation layer
   EN (default) · KO · JA · AUTO + proper-noun lock + custom glossary
   storage: localStorage['blackline.web.lang.v1']
            = { v:1, mode, keepProperNouns, customTerms:[{from,to}] }
   English source strings are kept in WeakMaps (original → translated), so
   EN ↔ KO ↔ JA ↔ AUTO switches are lossless and never double-translate.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var STORAGE_KEY = 'blackline.web.lang.v1';
  var VERSION = 1;
  var ATTRS = ['placeholder', 'title', 'aria-label', 'data-tip', 'alt'];
  var MODES = { auto: 1, en: 1, ko: 1, ja: 1 };
  var MAX_TERMS = 60;
  var FLAG_PROPER = 1;

  /* EN → [KO, JA, flags]  (flags & 1 = proper noun / code) */
  var DICT = {"HQ DASHBOARD":["HQ 대시보드","HQダッシュボード",0],"HUB":["허브","ハブ",0],"OVERVIEW":["개요","概要",0],"CONTRACT BOARD":["계약 게시판","契約ボード",0],"PREPARE OPERATION":["작전 준비","作戦準備",0],"OPERATION MONITOR":["작전 모니터","作戦モニター",0],"DEBRIEF":["전후 보고","デブリーフィング",0],"PERSONNEL":["요원","要員",0],"INVENTORY & WORKSHOP":["장비 & 정비소","装備＆工房",0],"MARKET & PROCUREMENT":["시장 & 조달","市場＆調達",0],"INTEL / REGIONS":["정보 / 지역","情報 / 地域",0],"COMPANY":["회사","会社",0],"ARCHIVE":["기록","記録",0],"MULTIPLAYER SYSTEMS":["멀티플레이 시스템","マルチプレイシステム",0],"MULTIPLAYER SYSTEMS · SIMULATED":["멀티플레이 시스템 · 시뮬레이션","マルチプレイシステム・シミュレーション",0],"CONTRACTS":["계약","契約",0],"OPERATIONS":["작전","作戦",0],"INVENTORY":["장비","装備",0],"MARKET":["시장","市場",0],"INTEL":["정보","情報",0],"MULTIPLAYER":["멀티","マルチ",0],"UPLINK STABLE":["업링크 안정","アップリンク安定",0],"DAY":["DAY","DAY",0],"Operations":["작전","作戦",0],"Operatives":["요원","要員",0],"Readiness":["준비도","即応度",0],"Total Funds":["총 자금","総資金",0],"/ day":["/ 일","/ 日",0],"D-23 CLOSE":["D-23 마감","D-23 締切",0],"COMPANY STATS":["회사 현황","会社状況",0],"REGIONAL INTEL":["지역 정보","地域情報",0],"ACTIVE OPERATIONS":["진행 중인 작전","進行中の作戦",0],"NOTIFICATIONS":["알림","通知",0],"ALL CHANNELS":["전체 채널","全チャンネル",0],"SQUAD STATUS":["분대 현황","分隊状況",0],"LIVE FEED":["실시간 피드","ライブ",0],"LIVE":["LIVE","LIVE",0],"TARGET":["목표","目標",0],"THREAT":["위협","脅威",0],"RISK: MED":["위험: 중","リスク: 中",0],"SQUAD LATCH":["분대: LATCH","分隊: LATCH",0],"ACTION DOCK":["액션 독","操作ドック",0],"Contextual actions":["상황별 작업","状況別アクション",0],"Prepare operation":["작전 준비","作戦準備",0],"Mission control":["임무 통제","ミッション管制",0],"Decision point":["결정 시점","判断ポイント",0],"Post-operation":["작전 후","作戦後",0],"Operative management":["요원 관리","要員管理",0],"Contract board":["계약 게시판","契約ボード",0],"Inventory & workshop":["장비 & 정비소","装備＆工房",0],"Market & procurement":["시장 & 조달","市場＆調達",0],"Intel & regions":["정보 & 지역","情報＆地域",0],"Company & facilities":["회사 & 시설","会社＆施設",0],"History & records":["이력 & 기록","履歴＆記録",0],"Shared world · simulated":["공유 세계 · 시뮬레이션","共有ワールド（模擬）",0],"QUICK ACTIONS":["빠른 작업","クイックアクション",0],"VIEW INTEL":["정보 보기","情報を見る",0],"MANAGE TEAM":["팀 관리","チーム管理",0],"DEPLOY":["출격","出撃",0],"BACK TO HQ":["HQ로 복귀","HQへ戻る",0],"OPEN MARKET":["시장 열기","市場を開く",0],"OPEN INVENTORY":["장비 열기","装備を開く",0],"OPEN LOADOUT":["장비 구성 열기","装備構成を開く",0],"RESET PLAN":["계획 초기화","計画リセット",0],"RESET FILTERS":["필터 초기화","フィルター解除",0],"VIEW CONTRACTS":["계약 보기","契約を見る",0],"VIEW FINANCES":["재무 보기","財務を見る",0],"MANAGE FACILITIES":["시설 관리","施設管理",0],"OPEN STATISTICS":["통계 열기","統計を開く",0],"LORE ARCHIVE":["세계관 아카이브","世界観アーカイブ",0],"ACTIVITY FEED":["활동 피드","アクティビティフィード",0],"CO-OP CONTRACTS":["협동 계약","協力契約",0],"DEPLOY OPERATION":["작전 개시","作戦開始",0],"ARMORY":["무기고","アーマリー",0],"TRADE":["거래","取引",0],"SURVEY":["정찰","偵察",0],"RECORDS":["기록","記録",0],"SHARED WORLD":["공유 세계","共有ワールド",0],"STOCK 59/72 · PARTS 36":["재고 59/72 · 부품 36","在庫 59/72・部品 36",0],"KARSK CORRIDOR":["카르스크 회랑","カルスク回廊",1],"Karsk Corridor":["카르스크 회랑","カルスク回廊",1],"Port Karsk":["포트 카르스크","ポート・カルスク",1],"PORT KARSK":["포트 카르스크","ポート・カルスク",1],"Iron Mile":["아이언 마일","アイアンマイル",1],"IRON MILE":["아이언 마일","アイアンマイル",1],"Low District":["로우 디스트릭트","ロウ・ディストリクト",1],"LOW DISTRICT":["로우 디스트릭트","ロウ・ディストリクト",1],"North Relay":["노스 릴레이","ノース・リレー",1],"NORTH RELAY":["노스 릴레이","ノース・リレー",1],"Red Basin":["레드 베이신","レッド・ベイスン",1],"RED BASIN":["레드 베이신","レッド・ベイスン",1],"BLACKLINE":["블랙라인","ブラックライン",1],"BLACKLINE PMC":["블랙라인 PMC","ブラックラインPMC",1],"BLACKLINE PRIVATE MILITARY COMPANY":["블랙라인 민간군사기업","ブラックライン民間軍事会社",0],"Karsk Transitional Authority":["카르스크 과도정부","カルスク暫定政府",1],"Sable Meridian Logistics":["세이블 메리디언 로지스틱스","セーブル・メリディアン・ロジスティクス",1],"Orison Relief & Monitoring Mission":["오리슨 구호·감시단","オリソン救援・監視団",1],"Vesper Security Group":["베스퍼 시큐리티 그룹","ヴェスパー・セキュリティ・グループ",1],"Greyhook Network":["그레이훅 네트워크","グレイフック・ネットワーク",1],"Karsk Civic Defense League":["카르스크 시민방위연맹","カルスク市民防衛同盟",1],"KTA":["KTA","KTA",1],"SML":["SML","SML",1],"ORAM":["ORAM","ORAM",1],"VSG":["VSG","VSG",1],"GREYHOOK":["GREYHOOK","GREYHOOK",1],"KCDL":["KCDL","KCDL",1],"SYSTEM // SAVE DATA":["SYSTEM // 저장 데이터","SYSTEM // セーブデータ",0],"LANGUAGE // TRANSLATION":["LANGUAGE // 언어 · 번역 설정","LANGUAGE // 言語・翻訳設定",0],"STORAGE":["보관","保管",0],"LOCAL · THIS BROWSER":["로컬 · 이 브라우저","ローカル・このブラウザ",0],"AUTO-SAVE":["자동 저장","オートセーブ",0],"ON":["켜짐","オン",0],"LAST SAVE":["마지막 저장","最終セーブ",0],"NO SAVE YET":["저장 없음","セーブなし",0],"SAVED":["저장됨","セーブ済み",0],"MISMATCH · NOT LOADED":["버전 불일치 · 불러오지 않음","バージョン不一致・未読込",0],"CORRUPT · NOT LOADED":["손상 · 불러오지 않음","破損・未読込",0],"Progress saves automatically on this device. Resetting erases all BLACKLINE progress.":["진행 상황은 이 기기에 자동 저장됩니다. 초기화하면 BLACKLINE의 모든 진행이 지워집니다.","進行状況はこの端末に自動保存されます。リセットするとBLACKLINEの進行がすべて消去されます。",0],"RESET SAVE":["저장 초기화","セーブ初期化",0],"CANCEL":["취소","キャンセル",0],"CONFIRM RESET SAVE — ERASE PROGRESS":["저장 초기화 확인 — 진행 삭제","セーブ初期化を確定 — 進行を消去",0],"Language mode":["언어 모드","言語モード",0],"Language settings":["언어 설정","言語設定",0],"AUTO":["AUTO","AUTO",0],"ENGLISH":["ENGLISH","ENGLISH",0],"한국어":["한국어","한국어",0],"日本語":["日本語","日本語",0],"Keep proper nouns & codes in English":["고유명사·코드 영문 유지","固有名詞・コードは英語のまま",0],"Custom glossary":["사용자 맞춤 용어 사전","カスタム用語集",0],"Original term (EN)":["원본 용어 (영문)","元の用語 (英語)",0],"Display translation":["표시할 번역","表示する訳文",0],"ADD":["추가","追加",0],"RESET TERMS":["용어 초기화","用語リセット",0],"User terms override the default dictionary.":["사용자 용어는 기본 사전보다 우선 적용됩니다.","ユーザー用語は既定の辞書より優先されます。",0],"Remove":["삭제","削除",0],"e.g. DEPLOY → 출격 개시":["예: DEPLOY → 출격 개시","例: DEPLOY → 出撃開始",0],"OP-114 LIVE":["OP-114 LIVE","OP-114 LIVE",0],"NEXT CHECKPOINT":["다음 체크포인트","次のチェックポイント",0],"ABORT MISSION":["작전 중단","作戦中止",0],"HOLD / REGROUP":["대기 / 재정비","待機 / 再編",0],"REGROUPED":["재정비 완료","再編済み",0],"USE MEDKIT":["구급 키트 사용","救急キット使用",0],"EXTRACT NOW":["즉시 철수","即時離脱",0],"EXTRACT — CLOSE MISSION":["철수 — 임무 종료","離脱 — 任務終了",0],"GO DEEPER":["더 깊이 진입","さらに進む",0],"GO DEEPER · EXFIL":["더 깊이 진입 · 철수","さらに進む・離脱",0],"RETURN TO HQ":["HQ로 복귀","HQへ帰還",0],"PREPARE NEXT OP":["다음 작전 준비","次の作戦を準備",0],"CONFIRM":["확인","確定",0],"OK":["확인","OK",0],"SIMULATED":["시뮬레이션","シミュレーション",0],"LOCAL ONLY":["로컬 전용","ローカル専用",0],"LOCKED":["잠김","ロック中",0],"OPEN":["진행 가능","受付中",0],"ACTIVE":["진행 중","進行中",0],"COMPLETED":["완료","完了",0],"SUCCESS":["성공","成功",0],"PARTIAL":["부분 성공","部分成功",0],"FAILED":["실패","失敗",0],"PENDING":["대기","待機",0],"IN PROGRESS":["진행 중","進行中",0],"READY":["준비 완료","準備完了",0],"STANDBY · NO CHANGE":["대기 · 변동 없음","待機・変更なし",0],"Standby · no change":["대기 · 변동 없음","待機・変更なし",0],"OP-114 · redeployed":["OP-114 · 재배치","OP-114・再展開",0],"CARRIED TO HQ":["HQ로 이월","HQへ持ち越し",0],"SHARED STATE":["공유 상태","共有状態",0],"SHARED WORLD · SIMULATED":["공유 세계 · 시뮬레이션","共有ワールド・シミュレーション",0],"RIVALS":["경쟁사","ライバル",0],"LINK":["연결","リンク",0],"MODE":["모드","モード",0],"SEED":["시드","シード",0],"NETWORK I/O":["네트워크 I/O","ネットワークI/O",0],"DETERMINISTIC":["결정론적","決定論的",0],"FEED EVENTS":["피드 이벤트","フィードイベント",0],"LATEST ACTIVITY":["최근 활동","最新アクティビティ",0],"SIMULATION LINK":["시뮬레이션 연결","シミュレーションリンク",0],"THE LATTICE BLACKOUT":["래티스 블랙아웃","ラティス・ブラックアウト",1],"THE KARSK CORRIDOR":["카르스크 회랑","カルスク回廊",1],"THE GREY CONTRACT ERA":["회색 계약 시대","灰色契約の時代",0],"PORT KARSK · SHED 4-B":["Port Karsk · 4-B 창고","Port Karsk・4-B倉庫",0],"Port Karsk · Shed 4-B":["Port Karsk · 4-B 창고","Port Karsk・4-B倉庫",0],"PORT KARSK · CONTAINER RETRIEVAL · EXTRACT":["Port Karsk · 컨테이너 회수 · 철수","Port Karsk・コンテナ回収・離脱",0],"PORT KARSK · CONTAINER RETRIEVAL":["Port Karsk · 컨테이너 회수","Port Karsk・コンテナ回収",0],"Port Karsk · Container Retrieval":["Port Karsk · 컨테이너 회수","Port Karsk・コンテナ回収",0],"New contract available":["새 계약 등록","新規契約あり",0],"Mercenary status update":["용병 신분 갱신","傭兵ステータス更新",0],"Medical team back":["의무팀 복귀","医療チーム復帰",0],"Insurance claim available":["보험금 청구 가능","保険請求が可能",0],"In Operation":["작전 중","作戦中",0],"Resting":["휴식 중","休養中",0],"Injured":["부상","負傷",0],"Healthy":["정상","健康",0],"CONTRACT":["계약","契約",0],"FRIENDLY":["우호","友好",0],"TEAM":["팀","チーム",0],"Container Retrieval":["컨테이너 회수","コンテナ回収",0],"Cargo Recovery":["화물 회수","貨物回収",0],"LOCATION":["위치","場所",0],"REGION":["지역","地域",0],"RISK LEVEL":["위험 등급","リスク等級",0],"Medium":["중","中",0],"MEDIUM":["중","中",0],"PAYMENT":["보수","報酬",0],"TIME LIMIT":["제한 시간","制限時間",0],"OBJECTIVES":["목표","目標",0],"Extract to helipad":["헬리패드로 철수","ヘリパッドへ離脱",0],"Minimize casualties":["사상자 최소화","死傷者を最小限に",0],"HANDLER NOTE":["담당관 메모","ハンドラー注記",0],"Night crew on the quay. Keep it quiet — Port Authority rotates its patrol at 02:00 and the dock mouth goes blind for three minutes.":["부두의 야간 조입니다. 조용히 해 주세요 — 항만청은 02:00에 순찰을 교대하고, 그때 부두 입구는 3분간 사각지대가 됩니다.","埠頭の夜勤班です。静かに——港湾局は02:00に巡回を交代し、その間埠頭の入口は3分間盲点になります。",0],"OPERATION STAGE":["작전 단계","作戦段階",0],"INFILTRATION":["침투","潜入",0],"RETRIEVAL":["회수","回収",0],"EXFIL":["철수","離脱",0],"Team Lead · Assault":["팀 리드 · 돌격","チームリード・突撃",0],"Recon · Marksman":["정찰 · 저격수","偵察・狙撃手",0],"Heavy · Demolitions":["중화기 · 폭파","重装・爆破",0],"Medic · Technical":["의무 · 기술","衛生・技術",0],"READINESS":["준비 상태","準備状態",0],"COMBAT FIT":["전투 적합","戦闘適合",0],"MEDICAL":["의무","医療",0],"AMMO & GEAR":["탄약 & 장비","弾薬＆装備",0],"THREAT ASSESSMENT":["위협 평가","脅威評価",0],"FIELD REPORTS":["현장 보고","現地報告",0],"Harbor patrol cycle":["항만 순찰 주기","港湾巡回周期",0],"CCTV coverage":["CCTV 범위","CCTV範囲",0],"Partial — cameras live on docks 1–3, blind on shed 4-B":["부분 — 1~3번 부두는 카메라 작동, 4-B 창고는 사각지대","一部 — 1〜3番埠頭はカメラ稼働、4-B倉庫は死角",0],"Civilian presence":["민간인 존재","民間人の存在",0],"Low — night shift skeleton crew, 12–18 workers":["낮음 — 야간 최소 인원, 12~18명","低 — 夜勤の最少要員、12〜18名",0],"Response force":["대응 전력","対応戦力",0],"Armed QRF on standby, ETA 6 min from North Relay post":["무장 QRF 대기 중, North Relay 초소에서 도착 6분","武装QRF待機中、North Relay哨所から到着6分",0],"SOURCES":["출처","情報源",0],"SATELLITE":["위성","衛星",0],"FIELD RECON":["현장 정찰","現地偵察",0],"SIGNALS":["신호","信号",0],"INTEL FRESHNESS":["정보 최신도","情報の鮮度",0],"T-2H":["T-2H","T-2H",0],"/ find & select missions":["/ 임무 검색 및 선택","/ ミッション検索・選択",0],"CONTRACT DATABASE":["계약 데이터베이스","契約データベース",0],"BOARD LIVE":["게시판 LIVE","ボード LIVE",0],"ALL":["전체","すべて",0],"RECOVERY":["회수","回収",0],"EXTRACTION":["철수","離脱",0],"RECON":["정찰","偵察",0],"RISK":["위험","リスク",0],"SORT":["정렬","並び替え",0],"ALL REGIONS":["전체 지역","全地域",0],"ALL RISK":["전체 위험","全リスク",0],"RECOMMENDED":["추천순","おすすめ順",0],"LOW":["낮음","低",0],"HIGH":["높음","高",0],"EXTREME":["극한","極限",0],"MED":["중","中",0],"EXT":["극한","極限",0],"Bonded Warehouse":["보세 창고","保税倉庫",0],"TACTICAL MAP":["전술 지도","戦術マップ",0],"KARK-3 WATER ENTRY":["KARK-3 수상 진입","KARK-3 水上進入",0],"SHED 4-B · CONTAINER C-7":["4-B 창고 · 컨테이너 C-7","4-B倉庫・コンテナ C-7",0],"HELIPAD NORTH · LZ":["헬리패드 노스 · LZ","ヘリパッド・ノース・LZ",0],"EXPECTED RISKS":["예상 위험","予想リスク",0],"CCTV blind on shed 4-B · 3 min window":["4-B 창고 CCTV 사각지대 · 3분간의 틈","4-B倉庫のCCTV死角・3分間の隙",0],"CONTRACT DETAILS":["계약 상세","契約詳細",0],"MEDIUM RISK":["중위험","中リスク",0],"ACTIVE CONTRACT":["진행 중인 계약","実行中の契約",0],"A sealed container sits in shed 4-B of the Port Karsk container yard at the centre of a three-way ownership dispute. KTA wants it off the quay before the morning shift — quietly.":["세 갈래 소유권 분쟁의 한가운데인 Port Karsk 컨테이너 야드 4-B 창고에 봉인된 컨테이너가 놓여 있습니다. KTA는 아침 교대 전에 그것을 부두 밖으로 빼내길 원합니다 — 조용히.","三者間の所有権争いの中心にあるPort Karskコンテナヤードの4-B倉庫に、封印されたコンテナがあります。KTAは朝のシフト前に埠頭から運び出したいと考えています——静かに。",0],"REQUIREMENTS":["요구 사항","要件",0],"BREACH CHARGE ADVISED":["돌파 장약 권장","破砕装薬を推奨",0],"CHECKLIST / OBJECTIVES":["체크리스트 / 목표","チェックリスト / 目標",0],"PAYOUT":["지급액","報酬額",0],"DEPLOY FEE":["출격 수수료","出撃手数料",0],"EST. NET":["예상 순수익","予想純益",0],"THREAT INDEX":["위협 지수","脅威指数",0],"EST. NET = PAYOUT − DEPLOY FEE only. Excludes 03 PREPARE kit field fees, insurance premium, medical cover and stage loot.":["예상 순수익 = 지급액 − 출격 수수료만 계산합니다. 03 PREPARE 장비 현장 사용료, 보험료, 의료 지원, 단계별 전리품은 제외됩니다.","予想純益 = 報酬額 − 出撃手数料のみ。03 PREPAREの装備現場使用料、保険料、医療支援、ステージ戦利品は含みません。",0],"CONTRACT ACTIVE":["계약 진행 중","契約進行中",0],"ISSUER":["발주처","発注元",0],"SELECTED CONTRACT":["선택한 계약","選択中の契約",0],"ACTIVE OPERATION":["진행 중인 작전","実行中の作戦",0],"OPERATION":["작전","作戦",0],"STATUS":["상태","状態",0],"ACCEPTED":["수락됨","受諾済み",0],"BOARD RULES":["게시판 규칙","ボード規則",0],"Select a listing to preview it on the tactical map. ACCEPT CONTRACT assigns it as the active operation; PREPARE OPERATION opens 03 with this contract loaded.":["목록을 선택하면 전술 지도에서 미리 볼 수 있습니다. 계약 수락은 해당 계약을 현재 작전으로 지정하고, 작전 준비는 이 계약을 불러온 채 03 화면을 엽니다.","一覧を選択すると戦術マップでプレビューできます。契約受諾でその契約が現在の作戦になり、作戦準備でこの契約を読み込んだまま03画面が開きます。",0],"CONTRACT BOARD — FIND & SELECT MISSIONS":["계약 게시판 — 임무 검색 및 선택","契約ボード — ミッション検索・選択",0],"ISSUING FACTION":["발주 세력","発注勢力",0],"ROLE":["역할","役割",0],"LISTINGS":["계약 수","契約数",0],"PAYS":["지급 방식","支払い方式",0],"Interim administration · customs · policing":["과도 행정 · 세관 · 치안","暫定行政・税関・治安",0],"Multinational logistics":["다국적 물류","多国籍物流",0],"International relief · medical · observation":["국제 구호 · 의료 · 감시","国際救援・医療・監視",0],"Rival private military contractor":["경쟁 민간군사기업","ライバル民間軍事会社",0],"Informal recovery · smuggling · intel market":["비공식 회수 · 밀수 · 정보 시장","非公式回収・密輸・情報市場",0],"Local militia coalition":["지역 민병 연합","地域民兵連合",0],"Holds customs authority and seizure warrants over every crate and ledger on the Karsk quay. Pays by the book — and audits the paperwork afterwards.":["카르스크 부두의 모든 화물과 장부에 대한 세관 권한과 압수 영장을 행사합니다. 규정대로 지급하고, 나중에 서류를 감사합니다.","カルスク埠頭のすべての荷物と帳簿に対する税関権限と押収令状を持ちます。規定どおり支払い、後で書類を監査します。",0],"Real owner of the port and rail logistics. Since the LATTICE outage it has pushed insurance claims and ownership recoveries through anyone who will carry them.":["항만과 철도 물류의 실소유주입니다. LATTICE 정전 이후 보험 청구와 소유권 회수를 누구든 맡아 줄 인력에게 밀어 넣고 있습니다.","港湾と鉄道物流の実質的オーナー。LATTICE停電以来、保険請求と所有権回収を誰であれ担う者に押し付けています。",0],"Unarmed relief and medical mission. Deepest trust with the people of Karsk, thinnest budget — every contract is paid from donor funds.":["비무장 구호·의료 임무단입니다. 카르스크 주민의 신뢰가 가장 두텁지만 예산이 가장 얇습니다 — 모든 계약이 기부금으로 지급됩니다.","非武装の救援・医療ミッション。カルスク市民からの信頼は最も厚いが予算は最も薄く、すべての契約は寄付金から支払われます。",0],"The largest rival PMC in the corridor. Keeps standing teams in Karsk and bids against BLACKLINE on the same contracts.":["회랑 최대의 경쟁 PMC입니다. 카르스크에 상설 팀을 두고 BLACKLINE과 같은 계약에 입찰합니다.","回廊最大のライバルPMC。カルスクに常設チームを置き、BLACKLINEと同じ契約に札を入れます。",0],"Informal recovery, smuggling and intelligence brokerage. Controls toll routes and knows the price of every secret in the corridor.":["비공식 회수, 밀수, 정보 중개. 통행료 수익권을 쥐고 있으며 회랑의 모든 비밀값을 알고 있습니다.","非公式回収、密輸、情報仲介。通行料のルートを支配し、回廊のあらゆる秘密の値段を知っています。",0],"Neighbourhood defence league. Decides who may pass through Low District and Iron Mile — and keeps its own ledgers on KTA seizures.":["동네 방위 연합입니다. Low District와 Iron Mile을 누가 지나갈 수 있는지 정하며, KTA 압수 실적을 독자 장부에 기록합니다.","地域防衛組織。Low DistrictとIron Mileを誰が通れるかを決め、KTAの押収実績を独自の帳簿に記録します。",0],"LISTING STATUS":["목록 상태","リスト状態",0],"No operation logged on this contract yet.":["이 계약에 기록된 작전이 아직 없습니다.","この契約の作戦記録はまだありません。",0],"COMPLETED · SUCCESS":["완료 · 성공","完了・成功",0],"REACCEPT CONTRACT":["계약 재수락","契約を再受諾",0],"REPLAY · ACTIVE":["재도전 · 진행 중","再挑戦・進行中",0],"REPLAY ACTIVE":["재도전 진행 중","再挑戦 進行中",0],"ACTIVE CONTRACT · REPLAY 1":["진행 중인 계약 · 재도전 1","実行中の契約・再挑戦 1",0],"CONTRACT RE-ACCEPTED — CT-0924-K · OP-114 REPLAY 1":["계약 재수락 — CT-0924-K · OP-114 재도전 1","契約を再受諾 — CT-0924-K・OP-114 再挑戦 1",0],"/ team · loadout · tactics · review":["/ 팀 · 장비 · 전술 · 검토","/ チーム・装備・戦術・確認",0],"LOADOUT":["장비 구성","装備構成",0],"TACTICS":["전술","戦術",0],"REVIEW":["검토","確認",0],"TEAM ROSTER":["팀 명단","チーム名簿",0],"WEAPON LOADOUT":["무기 구성","武器構成",0],"ARMOR":["방어구","防具",0],"UTILITY & COVER":["보조 장비 & 엄폐","補助装備＆援護",0],"ENGAGEMENT POSTURE":["교전 태세","交戦姿勢",0],"CONTACT RULES":["접촉 규칙","接触規則",0],"SQUAD ORDERS":["분대 명령","分隊命令",0],"ROUTE & PLAN":["경로 & 계획","経路＆計画",0],"ROUTE / NODES":["경로 / 거점","経路 / ノード",0],"SQUAD":["분대","分隊",0],"LOADOUT SUMMARY":["장비 요약","装備要約",0],"TACTICS SUMMARY":["전술 요약","戦術要約",0],"DEPLOYMENT":["배치","展開",0],"FINAL CHECK":["최종 확인","最終確認",0],"SQUAD SYNERGY":["분대 시너지","分隊シナジー",0],"DEPLOYMENT PREVIEW":["배치 미리보기","展開プレビュー",0],"HP":["HP","HP",0],"FATIGUE":["피로","疲労",0],"MORALE":["사기","士気",0],"Commands the line · −2 risk when attached":["전열 지휘 · 합류 시 위험 −2","戦線指揮・合流時リスク−2",0],"DEPLOYING":["배치 중","展開中",0],"Recon optics · +2 stealth, −2 risk":["정찰 광학 · 은밀 +2, 위험 −2","偵察光学・隠密+2、リスク−2",0],"SELECT":["선택","選択",0],"Wounded · +10 risk until recovered":["부상 · 회복까지 위험 +10","負傷・回復までリスク+10",0],"Field medic · −2 risk, injuries −20%":["야전 의무병 · 위험 −2, 부상 −20%","野戦衛生兵・リスク−2、負傷−20%",0],"Synergy lowers operation risk by 1%. Injured or resting operatives add risk (0%).":["시너지는 작전 위험을 1% 낮춥니다. 부상 또는 휴식 중인 요원은 위험을 더합니다(0%).","シナジーは作戦リスクを1%下げます。負傷中または休養中の要員はリスクを加えます(0%)。",0],"ESTIMATED RISK":["예상 위험","予想リスク",0],"MODERATE · MANAGEABLE":["보통 · 관리 가능","中程度・管理可能",0],"OPERATIVES":["요원","要員",0],"AVG CONDITION":["평균 컨디션","平均コンディション",0],"SYNERGY":["시너지","シナジー",0],"KIT FIELD FEES":["장비 현장 사용료","装備現場使用料",0],"INSURANCE":["보험","保険",0],"DUE AT DEPLOY":["출격 시 납부","出撃時納付",0],"EST. PAYOUT":["예상 지급액","予想報酬",0],"PLAN":["계획","計画",0],"Field medic attached":["야전 의무병 합류","野戦衛生兵 合流",0],"LEAD · V. LATCH":["리드 · V. LATCH","リード・V. LATCH",0],"ASSAULT RIFLE":["돌격소총","アサルトライフル",0],"Balanced 5.56 carbine. Reliable in every breach.":["균형 잡힌 5.56 카빈. 어떤 돌파전에서도 믿을 만합니다.","バランスの取れた5.56カービン。どの突破戦でも信頼できます。",0],"ISSUED · NO FEE":["지급됨 · 무료","支給済み・無料",0],"SUPPRESSED SMG":["소음기 SMG","サプレッサーSMG",0],"Quiet, compact. Favours stealth insertion.":["조용하고 작습니다. 은밀 침투에 유리합니다.","静かで小型。隠密潜入に有利です。",0],"MARKSMAN RIFLE":["저격소총","狙撃銃",0],"Long-range overwatch. Heavy and loud.":["장거리 엄호 사격. 무겁고 시끄럽습니다.","長距離オーバーウォッチ。重くて騒がしい。",0],"PROTECTION":["방호","防護",0],"LIGHT ARMOR":["경량 방어구","軽装甲",0],"Low-profile liner. Movement stays silent.":["저가시성 라이너. 움직임이 조용합니다.","低視認ライナー。動きが静かです。",0],"MEDIUM ARMOR":["중형 방어구","中装甲",0],"Standard plate carrier. Solid protection.":["표준 플레이트 캐리어. 견고한 방호.","標準プレートキャリア。堅実な防御。",0],"HEAVY ARMOR":["중장갑","重装甲",0],"Full exo-rig. Heavy, absorbs hits.":["전신 외골격 리그. 무겁지만 타격을 흡수합니다.","全身外骨格リグ。重いが打撃を吸収します。",0],"UTILITY":["보조 장비","補助装備",0],"TRAUMA MEDKIT":["외상 구급 키트","救急キット",0],"Unlocks USE MEDKIT in the field (+40 HP, 1 charge).":["현장에서 구급 키트 사용을 해금합니다(+40 HP, 1회).","現場で救急キット使用を解禁(+40 HP、1回)。",0],"BREACH CHARGE":["돌파 장약","破砕装薬",0],"Forces container C-7 even if retrieval is contested.":["회수가 저지당해도 컨테이너 C-7을 강제로 엽니다.","回収が妨害されてもコンテナ C-7を強制開放します。",0],"SIGNAL JAMMER":["신호 방해기","信号妨害器",0],"Blocks CCTV and patrol radios. +3 stealth, −3 risk.":["CCTV와 순찰 무전을 막습니다. 은밀 +3, 위험 −3.","CCTVと巡回無線を妨害。隠密+3、リスク−3。",0],"RECON DRONE":["정찰 드론","偵察ドローン",0],"Pre-marks contacts. −5 risk, extra loot chance.":["접촉을 미리 표시합니다. 위험 −5, 추가 전리품 확률.","接触を事前にマーク。リスク−5、追加戦利品の確率。",0],"COVER":["엄폐 지원","援護",0],"EXTRACTION INSURANCE":["철수 보험","離脱保険",0],"Covers 65% medical costs · $10k if exfil fails.":["의료비 65% 보장 · 철수 실패 시 $10k.","医療費の65%を補償・離脱失敗時$10k。",0],"TOTAL WEIGHT":["총 중량","総重量",0],"STEALTH":["은밀","隠密",0],"FIREPOWER":["화력","火力",0],"FIELD FEES":["현장 사용료","現場使用料",0],"EST. RISK":["예상 위험","リスク",0],"PRIMARY":["주무장","主武装",0],"SIDEARM":["부무장","副武装",0],"RIG":["리그","リグ",0],"OPTICS":["광학","光学",0],"BALANCED":["균형","バランス",0],"LOW PROFILE · Avoid contact.":["저자세 · 접촉 회피","低姿勢・接触回避",0],"STANDARD · Standard rules.":["표준 · 기본 교전 수칙","標準・基本交戦規則",0],"AGGRESSIVE":["공세","攻勢",0],"PRESSURE · Push hard.":["압박 · 강하게 밀어붙임","圧力・強く押し込む",0],"EVADE":["회피","回避",0],"SUPPRESS":["제압","制圧",0],"ELIMINATE":["섬멸","殲滅",0],"Return fire and hold ground — standard fire discipline.":["응사하며 자리를 지킵니다 — 표준 사격 규율.","応射して陣地を維持——標準的な射撃規律。",0],"PRIORITY":["우선순위","優先順位",0],"OBJECTIVE PRIORITY":["목표 우선","目標優先",0],"OBJECTIVE":["목표","目標",0],"LOOT":["전리품","戦利品",0],"SPEED":["속도","速度",0],"Container C-7 first. Clean, focused, less exposure.":["컨테이너 C-7 우선. 깔끔하고 집중적이며 노출이 적습니다.","コンテナ C-7を優先。簡潔・集中・露出少なめ。",0],"WOUNDED-ALLY POLICY":["부상자 대응","負傷者対応",0],"EVACUATE":["후송","後送",0],"STABILIZE":["응급 조치","応急処置",0],"LEAVE":["남겨둠","置き去り",0],"Bug out early when anyone goes down. Lowers extraction exposure.":["누군가 쓰러지면 일찍 빠져나옵니다. 철수 시 노출이 줄어듭니다.","誰かが倒れたら早期に離脱。離脱時の露出が減ります。",0],"EXTRACTION THRESHOLD":["철수 기준","離脱基準",0],"If average squad HP drops below 50%, command auto-extracts the squad.":["분대 평균 HP가 50% 아래로 떨어지면 지휘부가 자동으로 철수시킵니다.","分隊の平均HPが50%を下回ると、司令部が自動で分隊を離脱させます。",0],"PRESETS":["프리셋","プリセット",0],"SUB INSERTION":["수중 침투","水中進入",0],"DOCK CORRIDOR":["부두 회랑","埠頭回廊",0],"GROUND APPROACH":["지상 접근","地上接近",0],"SERVICE TUNNEL":["관리 터널","管理トンネル",0],"HIGH SPEED":["고속","高速",0],"POSTURE":["태세","姿勢",0],"LOOT MOD":["전리품 보정","戦利品補正",0],"AUTO-EXTRACT":["자동 철수","自動離脱",0],"DOCK":["부두","埠頭",0],"Bay insertion — zero surface signature.":["만 내 침투 — 수면 노출 없음.","湾内進入——水面への露出ゼロ。",0],"Container stacks and gantry cover.":["컨테이너 더미와 갠트리 엄폐.","コンテナの山とガントリーの遮蔽。",0],"Under-quay line — fast, camera-dense.":["부두 하부 노선 — 빠르지만 카메라가 촘촘합니다.","埠頭下部の路線——速いがカメラが密集。",0],"BASE PAY":["기본 보수","基本報酬",0],"ISSUED":["지급됨","支給済み",0],"ORDERS":["명령","命令",0],"WOUNDED":["부상자","負傷者",0],"EXTRACT AT":["철수 기준","離脱条件",0],"< 50% HP":["HP < 50%","HP < 50%",0],"CONTRACT BASE":["계약 기본값","契約基準値",0],"EST. STAGE LOOT":["예상 단계 전리품","予想ステージ戦利品",0],"EXPECTED PAYOUT":["예상 지급액","予想報酬",0],"DUE NOW":["지금 납부","今すぐ支払い",0],"Fees are deducted on deployment. DEPLOY FEE is the contract insertion cost; FIELD FEES are the per-sortie use & maintenance charge for the issued kit — they do not consume your 07 INVENTORY stock. You can abort any time from the monitor.":["비용은 출격 시 차감됩니다. 출격 수수료는 계약 진입 비용이고, 현장 사용료는 지급 장비의 출격당 사용·정비 비용입니다 — 07 INVENTORY 재고를 소모하지 않습니다. 모니터에서 언제든 중단할 수 있습니다.","費用は出撃時に差し引かれます。出撃手数料は契約進入コスト、現場使用料は支給装備の出撃ごとの使用・整備費で、07 INVENTORY在庫は消費しません。モニターからいつでも中止できます。",0],"/ live mission tracking":["/ 실시간 임무 추적","/ リアルタイム任務追跡",0],"CLEARED":["확보","確保",0],"HOSTILE":["적성","敵性",0],"EVENT FEED":["이벤트 피드","イベントフィード",0],"INFO":["정보","情報",0],"C-7 OBJECTIVE":["C-7 목표","C-7 目標",0],"EXFIL CLEAN":["철수 청정","離脱クリーン",0],"NO CASUALTY":["사상자 없음","死傷者なし",0],"COMMS":["통신","通信",0],"LIVE OBJECTIVES":["실시간 목표","ライブ目標",0],"STAGE TIMELINE":["단계 타임라인","ステージタイムライン",0],"HANDLER — OVERWATCH":["담당관 — 오버워치","ハンドラー — オーバーウォッチ",0],"Choose an order in the action dock below":["아래 액션 독에서 명령을 선택하세요","下のアクションドックで命令を選択してください",0],"SIGINT":["신호정보","信号情報",0],"Radio chatter on Port Karsk net — patrol cycle nominal.":["Port Karsk 무전망에 교신이 잡힙니다 — 순찰 주기 정상.","Port Karsk無線網に交信——巡回周期は正常。",0],"CCTV blind spot at shed 4-B confirmed — 3 minute window.":["4-B 창고 CCTV 사각지대 확인 — 3분간의 틈.","4-B倉庫のCCTV死角を確認——3分間の隙。",0],"Sealed container C-7 beacon confirmed at shed 4-B.":["4-B 창고에서 봉인 컨테이너 C-7 신호 확인.","4-B倉庫で封印コンテナ C-7のビーコンを確認。",0],"CONTACT":["접촉","接触",0],"INJURY":["부상","負傷",0],"DECISION":["결정","決定",0],"AFTER ACTION":["전후 분석","事後分析",0],"/ mission results":["/ 임무 결과","/ 任務結果",0],"MISSION RESULT":["임무 결과","任務結果",0],"DURATION":["소요 시간","所要時間",0],"OBJ DONE":["목표 달성","目標達成",0],"MISSION SUMMARY":["임무 요약","任務要約",0],"PAYOUT BREAKDOWN":["보수 내역","報酬内訳",0],"STAGE LOOT":["단계 전리품","ステージ戦利品",0],"MEDICAL GROSS / COVERED":["의료비 총액 / 보장","医療費総額 / 補償",0],"NET PROFIT":["순수익","純利益",0],"AFTER ACTION REPORT":["전후 보고서","事後報告書",0],"CONTACTS":["교전","交戦",0],"INJURED":["부상","負傷",0],"LOOT VALUE":["전리품 가치","戦利品価値",0],"SQUAD OUTCOME":["분대 결과","分隊結果",0],"RECOVERED ITEMS":["회수 물품","回収品",0],"CHRONOLOGICAL LOG":["시간순 기록","時系列ログ",0],"SUMMARY":["요약","要約",0],"COMPANY DELTA":["회사 변동","会社変動",0],"FUNDS BEFORE":["이전 자금","前の資金",0],"DEPLOYMENT FEES":["배치 비용","展開費用",0],"PAYOUT RECEIVED":["지급액 수령","報酬受領",0],"FUNDS AFTER":["이후 자금","後の資金",0],"RESULT":["결과","結果",0],"Returning applies squad status changes, updates active operations and posts the debrief to the HQ notification log.":["복귀하면 분대 상태 변화가 반영되고, 진행 중인 작전이 갱신되며, 전후 보고가 HQ 알림 로그에 게시됩니다.","帰還すると分隊の状態変化が反映され、進行中の作戦が更新され、デブリーフがHQ通知ログに投稿されます。",0],"SEALED CONTAINER C-7":["봉인된 컨테이너 C-7","封印コンテナ C-7",0],"KTA KEYCARD":["KTA 키카드","KTAキーカード",0],"SIGNAL DECODER":["신호 해독기","信号復号器",0],"ORAM DATA CORE":["ORAM 데이터 코어","ORAMデータコア",0],"Shed 4-B blind spot":["4-B 창고 사각지대","4-B倉庫の死角",0],"Ownership dispute forecast":["소유권 분쟁 예측","所有権紛争の予測",0],"Sealed container C-7 secured from shed 4-B. Objective in hand.":["4-B 창고에서 봉인 컨테이너 C-7을 확보했습니다. 목표물을 손에 넣었습니다.","4-B倉庫から封印コンテナ C-7を確保。目標物を入手しました。",0],"Guard patrol passes the perimeter — squad holds in the blind spot.":["경비 순찰대가 주변을 지나갑니다 — 분대는 사각지대에서 대기합니다.","警備巡回が外周を通過——分隊は死角で待機します。",0],"C-7 located — seal mechanism exposed.":["C-7 발견 — 봉인 장치가 노출되었습니다.","C-7を発見——封印機構が露出。",0],"Squad stacks on shed 4-B entry — ready to breach.":["분대가 4-B 창고 입구에 집결 — 돌파 준비 완료.","分隊が4-B倉庫の入口に集結——突破準備完了。",0],"Squad crosses the perimeter under the floodlights.":["분대가 투광등 아래로 경계를 넘습니다.","分隊が投光燈の下で境界を越えます。",0],"Helipad North beacon acquired — rotors inbound.":["헬리패드 노스 신호 포착 — 로터 접근 중.","ヘリパッド・ノースのビーコンを捕捉——ローター接近中。",0],"Squad reaches the LZ — awaiting pickup.":["분대가 착륙 지점에 도착 — 픽업 대기.","分隊が着陸地点に到達——回収待ち。",0],"Helipad North — squad wheels up. Extraction clean.":["헬리패드 노스 — 분대 이륙. 깔끔한 철수.","ヘリパッド・ノース——分隊離陸。クリーンな離脱。",0],"Command: EXTRACT — closing the operation.":["명령: 철수 — 작전을 종료합니다.","命令: 離脱——作戦を終了します。",0],"No damage · EXTRACT":["피해 없음 · 철수","被害なし・離脱",0],"Covered withdrawal under fire":["교전 중 엄호 철수","交戦下の援護離脱",0],"Led the shed 4-B breach":["4-B 창고 돌파를 지휘","4-B倉庫の突破を指揮",0],"OP-109 · Signal Intercept":["OP-109 · 신호 감청","OP-109・信号傍受",0],"OP-106 · Clinic Nine Evac":["OP-106 · 클리닉 9 후송","OP-106・クリニック9後送",0],"OP-101 · Siding 3 Haul":["OP-101 · 3번 선로 운반","OP-101・3番線搬送",0],"OP-094 · Vault B Run":["OP-094 · B 금고 침입","OP-094・B金庫侵入",0],"Signal Intercept":["신호 감청","信号傍受",0],"Clinic Nine Evac":["클리닉 나인 후송","クリニック9後送",0],"Siding 3 Haul":["3번 선로 운반","3番線搬送",0],"Vault B Run":["B 금고 침입","B金庫侵入",0],"Red Basin · Joint Vault Hit":["Red Basin · 합동 금고 습격","Red Basin・合同金庫襲撃",0],"North Relay · Relay Spine Raid":["North Relay · 릴레이 척추 기습","North Relay・リレー・スパイン奇襲",0],"Low District · Clinic Nine Evac":["Low District · 클리닉 나인 후송","Low District・クリニック9後送",0],"Iron Mile · Siding 3 Haul":["Iron Mile · 3번 선로 운반","Iron Mile・3番線搬送",0],"North Relay · Signal Intercept":["North Relay · 신호 감청","North Relay・信号傍受",0],"Red Basin · Corporate Vault Hit":["Red Basin · 기업 금고 습격","Red Basin・企業金庫襲撃",0],"Bonded Warehouse · Ledger Snatch":["보세 창고 · 장부 탈취","保税倉庫・帳簿奪取",0],"KTA Customs Crackdown":["KTA 세관 단속","KTA税関取締",0],"SML RAIL AUCTION":["SML 철도 경매","SML鉄道オークション",0],"LATTICE BLACKOUT · +14 DAYS":["LATTICE 블랙아웃 · +14일","LATTICE停電・+14日",0],"RED BASIN STORM FRONT":["Red Basin 폭풍 전선","Red Basin 暴風前線",0],"/ operatives & management":["/ 요원 & 관리","/ 要員・管理",0],"ROSTER":["명단","名簿",0],"LIVE DOSSIER":["실시간 인사 기록","ライブ人事ファイル",0],"CALLSIGN":["콜사인","コールサイン",0],"TIER":["등급","ティア",0],"TIER II · VETERAN":["II등급 · 베테랑","ティアII・ベテラン",0],"RANK":["계급","階級",0],"RANK III":["III계급","階級III",0],"ACTIVE · SIGNED":["활동 중 · 계약됨","活動中・契約済み",0],"CONTRACT FIT":["계약 적합도","契約適合度",0],"RETAINER":["유지비","維持費",0],"LEAD KIT → 03 LOADOUT":["리드 장비 → 03 LOADOUT","リード装備 → 03 LOADOUT",0],"SKILLS":["스킬","スキル",0],"EFFECTIVE · GEAR · LEAD":["실효치 · 장비 · 리드","実効値・装備・リード",0],"COMBAT":["전투","戦闘",0],"CARRY":["운반","運搬",0],"TECH":["기술","技術",0],"TRAITS & HEALTH":["특성 & 건강","特性＆健康",0],"LINE COMMANDER":["전열 지휘관","戦線指揮官",0],"BREACHER":["돌파자","突破手",0],"STEADY":["침착","沈着",0],"Commands the line — attached squad lowers operation risk by 2.":["전열을 지휘합니다 — 합류한 분대의 작전 위험을 2 낮춥니다.","戦線を指揮——合流した分隊の作戦リスクを2下げます。",0],"HEALTH":["건강","健康",0],"NONE":["없음","なし",0],"FIT FOR DUTY":["근무 적합","勤務適合",0],"EQUIPMENT ASSIGNMENTS":["장비 배정","装備割当",0],"9MM PISTOL":["9mm 권총","9mmピストル",0],"ASSAULT RIG":["돌격 리그","アサルトリグ",0],"MAG CARRIER":["탄창 파우치","マガジンポーチ",0],"NIGHT VISION":["야시경","暗視装置",0],"GEAR EFFECT":["장비 효과","装備効果",0],"PROT":["방호","防護",0],"WEIGHT":["중량","重量",0],"FIT":["적합","適合",0],"TRAINING / DEVELOPMENT":["훈련 / 육성","訓練 / 育成",0],"CQB DRILL":["CQB 훈련","CQB訓練",0],"RECON COURSE":["정찰 과정","偵察課程",0],"MED REFRESH":["의무 재교육","医療再講習",0],"TECH LAB":["기술 실험","技術実験",0],"SERVICE RECORD":["복무 기록","服務記録",0],"DOSSIER":["인사 기록","人事ファイル",0],"RECRUIT":["모집","募集",0],"HIRED":["고용됨","雇用済み",0],"PREFERRED":["선호","希望",0],"Fully mission-ready for Karsk corridor contracts.":["카르스크 회랑 계약에 즉시 투입 가능한 상태입니다.","カルスク回廊の契約に即戦力として投入可能です。",0],"ROLE PROFILE":["역할 프로필","役割プロファイル",0],"ASSIGNMENT":["배치","配置",0],"LEAD":["리드","リード",0],"Squad lead — equipment is synced live to 03 PREPARE LOADOUT.":["분대 리드 — 장비가 03 PREPARE LOADOUT과 실시간 동기화됩니다.","分隊リード——装備は03 PREPARE LOADOUTとリアルタイム同期されます。",0],"PERSONNEL — OPERATIVE MANAGEMENT":["요원 — 요원 관리","要員 — 要員管理",0],"OPERATIVE ROSTER":["요원 명단","要員名簿",0],"RESERVE":["예비","予備",0],"Heavy Breacher · Assault":["중화 돌파 · 돌격","重装突破・突撃",0],"RECRUITABLE":["모집 가능","募集可能",0],"Tech Scout · Recon":["기술 정찰 · 정찰","技術偵察・偵察",0],"Field Medic · Support":["야전 의무 · 지원","野戦衛生・支援",0],"COMPANY READINESS":["회사 준비도","会社即応度",0],"AVG FATIGUE":["평균 피로","平均疲労",0],"RECRUITMENT POOL":["모집 풀","募集プール",0],"HIRE":["고용","雇用",0],"SIGNING POLICY":["계약 정책","契約方針",0],"Signing fees are paid once from company funds. New hires join the active roster immediately and can be assigned in 03 PREPARE TEAM.":["계약금은 회사 자금에서 1회 지급됩니다. 신규 고용 요원은 즉시 활동 명단에 합류하며 03 PREPARE TEAM에서 배정할 수 있습니다.","契約金は会社資金から一度だけ支払われます。新規雇用の要員は即座に活動名簿へ加わり、03 PREPARE TEAMで配置できます。",0],"CONTRACTED":["계약됨","契約済み",0],"MEDBAY LV 0 · treatment at base rate":["의무실 LV 0 · 기본 요율로 치료","医務室 LV 0・基本料率で治療",0],"/ gear & equipment":["/ 장비 & 설비","/ 装備・設備",0],"GEAR":["장비","装備",0],"ARMORY / WORKSHOP":["무기고 / 정비소","アーマリー / 工房",0],"ARMORY LINK":["무기고 연결","アーマリー接続",0],"WEAPONS":["무기","武器",0],"SIDEARMS":["보조 무기","副武装",0],"RIGS":["리그","リグ",0],"SALVAGE":["고철","スクラップ",0],"ITEMS":["물품","アイテム",0],"HEAVY REVOLVER":["중형 리볼버","ヘビーリボルバー",0],"TRAUMA RIG":["외상 리그","トラウマリグ",0],"MED RIG":["의무 리그","メディカルリグ",0],"THERMAL SCOPE":["열영상 스코프","サーマルスコープ",0],"RECON MONOCLE":["정찰 단안경","偵察モノクル",0],"SALVAGE · SCRAP":["고철 · 폐부품","スクラップ・廃部品",0],"ITEM DETAILS":["물품 상세","アイテム詳細",0],"STATS":["능력치","ステータス",0],"EFFECTIVE · UPGRADES & MODS APPLIED":["실효치 · 업그레이드 및 모드 반영","実効値・強化とモッド反映済み",0],"POWER":["화력","火力",0],"MODIFICATIONS & UPGRADES":["개조 & 업그레이드","改造＆強化",0],"MK II":["MK II","MK II",0],"MK III":["MK III","MK III",0],"PRECISION TUNE":["정밀 튜닝","精密チューニング",0],"GHOST KIT":["고스트 키트","ゴーストキット",0],"EQUIPPED BY":["장착 중","装備中",0],"SERVING IN 3 KITS":["3개 키트에 배치 중","3キットに配備中",0],"VIEW ON MARKET →":["시장에서 보기 →","市場で見る →",0],"PARTS":["부품","部品",0],"FUNDS":["자금","資金",0],"WORKSHOP · CRAFT":["정비소 · 제작","工房・製作",0],"CRAFT":["제작","製作",0],"GEAR SETS":["장비 세트","装備セット",0],"BREACH ASSAULT":["돌파 돌격","突破アサルト",0],"APPLY":["적용","適用",0],"GHOST RECON":["고스트 정찰","ゴースト偵察",0],"SIEGE HEAVY":["공성 중장","攻城重装",0],"CUSTOM KIT":["커스텀 키트","カスタムキット",0],"NO SAVED PRESET":["저장 프리셋 없음","プリセットなし",0],"SAVE CURRENT":["현재 구성 저장","現在の構成を保存",0],"ITEM":["물품","アイテム",0],"SETS":["세트","セット",0],"SELECTED ITEM":["선택한 물품","選択中のアイテム",0],"OWNED":["보유","所持",0],"EQUIPPED":["장착","装備",0],"FREE":["여유","余剰",0],"MARKET BASE":["시장 기본가","市場基準価格",0],"MOD":["개조","モッド",0],"UPGRADE PATH":["업그레이드 경로","強化経路",0],"Presets load into the lead kit in 03 PREPARE. FIELD FEES are charged per deployment — 07 stock is never consumed.":["프리셋은 03 PREPARE에서 리드 장비로 불러옵니다. 현장 사용료는 출격마다 청구되며 07 재고는 소모되지 않습니다.","プリセットは03 PREPAREでリード装備に読み込まれます。現場使用料は出撃ごとに請求され、07在庫は消費されません。",0],"Upgrades and mods apply live to 03 PREPARE LOADOUT and 06 PERSONNEL gear effects.":["업그레이드와 개조는 03 PREPARE LOADOUT과 06 PERSONNEL의 장비 효과에 실시간 반영됩니다.","強化とモッドは03 PREPARE LOADOUTと06 PERSONNELの装備効果にリアルタイム反映されます。",0],"INVENTORY & WORKSHOP — GEAR & EQUIPMENT":["장비 & 정비소 — 장비 & 설비","装備＆工房 — 装備・設備",0],"WAREHOUSE":["창고","倉庫",0],"SELLABLE":["판매 가능","売却可能",0],"WORKSHOP STOCK":["정비소 재고","工房在庫",0],"FREE SLOTS":["여유 슬롯","空き枠",0],"UPGRADED":["업그레이드됨","強化済み",0],"OUT OF FREE STOCK":["여유 재고 없음","余剰在庫なし",0],"Every item has at least one free copy in storage.":["모든 물품은 창고에 여유 사본이 최소 하나 있습니다.","すべてのアイテムは倉庫に余剰が最低1つあります。",0],"CAPACITY RULE":["용량 규칙","容量ルール",0],"Crafting and buying add units; dismantling or selling salvage frees space.":["제작과 구매는 수량을 늘리고, 분해 또는 고철 판매는 공간을 비웁니다.","製作と購入は数量を増やし、分解やスクラップ売却は空きを作ります。",0],"CURRENT LEAD KIT":["현재 리드 장비","現在のリード装備",0],"03 LOADOUT":["03 LOADOUT","03 LOADOUT",0],"GEAR SET PRESETS":["장비 세트 프리셋","装備セットプリセット",0],"A full set replaces the squad lead’s PRIMARY, ARMOR and UTILITY. It syncs to 03 PREPARE LOADOUT and the lead operative’s kit in 06 PERSONNEL.":["전체 세트는 분대 리드의 주무장·방어구·보조 장비를 교체합니다. 03 PREPARE LOADOUT과 06 PERSONNEL의 리드 장비와 동기화됩니다.","フルセットは分隊リードの主武装・防具・補助装備を置き換えます。03 PREPARE LOADOUTと06 PERSONNELのリード装備と同期されます。",0],"EMPTY":["비어 있음","空",0],"Build a kit in 03 LOADOUT or apply a preset, then use SAVE CURRENT KIT in the workshop.":["03 LOADOUT에서 키트를 구성하거나 프리셋을 적용한 뒤, 정비소에서 현재 키트 저장을 사용하세요.","03 LOADOUTでキットを組むかプリセットを適用し、工房で現在のキットを保存してください。",0],"/ buy · sell · trade":["/ 구매 · 판매 · 거래","/ 購入・売却・取引",0],"MARKET LISTINGS":["시장 매물","市場リスト",0],"MARKET OPEN":["시장 개장","市場オープン",0],"SUPPLIER":["공급처","供給元",0],"PRICE":["가격","価格",0],"STOCK":["재고","在庫",0],"TREND":["추세","傾向",0],"IN STOCK":["재고 있음","在庫あり",0],"SALVAGE · FIELD LOOT":["고철 · 현장 전리품","スクラップ・現地戦利品",0],"SELL OFFER":["판매 제안가","売却提示額",0],"PRICE & TRADE":["가격 & 거래","価格＆取引",0],"UNIT PRICE":["단가","単価",0],"14D CHANGE":["14일 변동","14日変動",0],"PRICE TRENDS":["가격 추세","価格推移",0],"AVG":["평균","平均",0],"QUANTITY":["수량","数量",0],"BUY":["구매","購入",0],"SELL":["판매","売却",0],"KTA RELATIONSHIP":["KTA 관계","KTAとの関係",0],"LISTING":["매물","出品",0],"SUPPLIERS":["공급처","供給元",0],"WALLET":["지갑","ウォレット",0],"SELECTED LISTING":["선택한 매물","選択中の出品",0],"VS BASE":["기본가 대비","基準比",0],"OWNED / FREE":["보유 / 여유","所持 / 余剰",0],"SELL PRICE":["판매가","売却価格",0],"Interim administration · customs · policing.":["과도 행정 · 세관 · 치안.","暫定行政・税関・治安。",0],"TRADE RULES":["거래 규칙","取引ルール",0],"BUY adds units to 07 INVENTORY and deducts funds. SELL moves only free copies — equipped kit stays in service. Each trade lifts that supplier’s standing by 1.":["구매는 07 INVENTORY에 수량을 더하고 자금을 차감합니다. 판매는 여유 사본만 옮기며 장착 장비는 그대로 유지됩니다. 거래 1회마다 해당 공급처의 신뢰도가 1 오릅니다.","購入は07 INVENTORYに数量を追加し資金を差し引きます。売却は余剰分のみで装備中のキットは維持されます。取引1回ごとに供給元の信用が1上がります。",0],"MARKET & PROCUREMENT — BUY · SELL · TRADE":["시장 & 조달 — 구매 · 판매 · 거래","市場＆調達 — 購入・売却・取引",0],"SUPPLY NETWORK":["공급망","供給網",0],"Standing rises +1 per trade and improves the price you pay. ORAM is the most trusted buyer; VSG remains hostile.":["신뢰도는 거래 1회당 +1 오르고 구매 가격을 낮춥니다. ORAM이 가장 신뢰하는 거래처이며 VSG는 여전히 적대적입니다.","信用は取引1回で+1上がり購入価格が下がります。ORAMが最も信頼できる取引先で、VSGは依然として敵対的です。",0],"COMPANY FUNDS":["회사 자금","会社資金",0],"SPENT":["지출","支出",0],"EARNED":["수입","収入",0],"NET":["순액","純額",0],"TRADE LOG":["거래 기록","取引履歴",0],"No trades yet. Buy from a supplier or sell free stock and salvage.":["거래가 아직 없습니다. 공급처에서 구매하거나 여유 재고와 고철을 판매하세요.","取引はまだありません。供給元から購入するか、余剰在庫やスクラップを売却してください。",0],"/ world information":["/ 세계 정보","/ 世界情報",0],"REGIONAL INTELLIGENCE":["지역 정보","地域情報",0],"INTEL NET LIVE":["정보망 LIVE","情報網 LIVE",0],"REGIONS":["지역","地域",0],"UNSURVEYED":["미조사","未調査",0],"INTEL DESK":["정보 데스크","情報デスク",0],"SCAN COST":["스캔 비용","スキャン費用",0],"RISK CUT":["위험 감소","リスク軽減",0],"INTEL REPORTS":["정보 보고서","情報レポート",0],"SIGINT · SATELLITE · SIGNALS":["신호정보 · 위성 · 신호","信号情報・衛星・信号",0],"ANALYST · INTEL DESK · FORECAST":["분석관 · 정보 데스크 · 예측","分析官・情報デスク・予測",0],"REGION DETAIL":["지역 상세","地域詳細",0],"Container terminal · customs gate":["컨테이너 터미널 · 세관 관문","コンテナターミナル・税関ゲート",0],"Container terminal and bonded warehouse district — the corridor's main customs gate. KTA holds the quay, SML owns the cargo, and Greyhook owns the price of a secret.":["컨테이너 터미널과 보세 창고 지구 — 회랑의 주 세관 관문입니다. KTA가 부두를 쥐고, SML이 화물을 소유하며, Greyhook이 비밀의 값을 매깁니다.","コンテナターミナルと保税倉庫地区——回廊の主要税関ゲート。KTAが埠頭を握り、SMLが貨物を所有し、Greyhookが秘密の値段を決めます。",0],"THREAT LEVEL":["위협 수준","脅威レベル",0],"UNSURVEYED · BASE CONTRACT RISK":["미조사 · 기본 계약 위험","未調査・基本契約リスク",0],"ACTIVE FACTIONS":["활동 세력","活動勢力",0],"REP SHARED WITH 08":["평판 08과 공유","評判 08と共有",0],"TACTICAL READOUT":["전술 판독","戦術リードアウト",0],"AVAILABLE CONTRACTS":["이용 가능한 계약","利用可能な契約",0],"DONE":["완료","完了",0],"VIEW IN 02":["02에서 보기","02で見る",0],"REPORTS":["보고서","レポート",0],"FACTIONS":["세력","勢力",0],"SELECTED REGION":["선택한 지역","選択中の地域",0],"INTEL STATUS":["정보 상태","情報状態",0],"SITES":["주요 지점","主要地点",0],"SHED 4-B · BONDED WAREHOUSE · PIER 7":["4-B 창고 · 보세 창고 · 7번 부두","4-B倉庫・保税倉庫・7番埠頭",0],"ANALYST NOTE":["분석관 메모","分析官メモ",0],"Run an INTEL SCAN to unlock tactical readouts and reports for Port Karsk, and cut its contract risk by −2.":["INTEL SCAN을 실행하면 Port Karsk의 전술 판독과 보고서가 해금되고 계약 위험이 −2 줄어듭니다.","INTEL SCANを実行するとPort Karskの戦術リードアウトとレポートが解禁され、契約リスクが−2下がります。",0],"INTEL DESK SUPPORT":["정보 데스크 지원","情報デスク支援",0],"Facility upgrades in 10 COMPANY lower scan cost (−20% per level) and deepen the risk cut.":["10 COMPANY의 시설 업그레이드는 스캔 비용을 낮추고(레벨당 −20%) 위험 감소폭을 키웁니다.","10 COMPANYの施設強化はスキャン費用を下げ(レベルごと−20%)、リスク軽減を深めます。",0],"INTEL & REGIONS — SURVEY THE KARSK CORRIDOR":["정보 & 지역 — 카르스크 회랑 조사","情報＆地域 — カルスク回廊を調査",0],"FIELD":["현장","現地",0],"ANALYST":["분석관","分析官",0],"LOCKED — INTEL SCAN REQUIRED":["잠김 — 정보 스캔 필요","ロック中 — 情報スキャンが必要",0],"REGIONAL FACTIONS":["지역 세력","地域勢力",0],"SHARED WITH 08 MARKET":["08 MARKET과 공유","08 MARKETと共有",0],"Standing rises with trades in 08 MARKET (+1 per trade) and mirrors the company REPUTATION tab in 10 COMPANY.":["신뢰도는 08 MARKET 거래로 오르며(거래당 +1) 10 COMPANY의 REPUTATION 탭과 같은 값을 씁니다.","信用は08 MARKETの取引で上がり(1取引+1)、10 COMPANYのREPUTATIONタブと同じ値を共有します。",0],"/ facilities & progression":["/ 시설 & 성장","/ 施設・成長",0],"COMPANY OPERATIONS":["회사 운영","会社運営",0],"HQ ONLINE":["HQ 온라인","HQオンライン",0],"FACILITIES":["시설","施設",0],"RESEARCH":["연구","研究",0],"REPUTATION":["평판","評判",0],"FINANCES":["재무","財務",0],"MILESTONES":["마일스톤","マイルストーン",0],"UPKEEP":["유지비","維持費",0],"FACILITY LV":["시설 레벨","施設レベル",0],"FORWARD OPERATING BASE · KARSK CORRIDOR":["전진 작전 기지 · 카르스크 회랑","前進作戦基地・カルスク回廊",0],"Facilities, research and reputation — every upgrade feeds live into 02–09.":["시설, 연구, 평판 — 모든 업그레이드는 02~09 화면에 실시간 반영됩니다.","施設・研究・評判——あらゆる強化は02〜09画面にリアルタイム反映されます。",0],"NEXT MILESTONE":["다음 마일스톤","次のマイルストーン",0],"FORWARD BASE":["전진 기지","前進基地",0],"operating cash":["운영 자금","運用資金",0],"DAILY UPKEEP":["일일 유지비","日次維持費",0],"contracted":["계약 인원","契約要員",0],"company average":["회사 평균","会社平均",0],"projects unlocked":["프로젝트 해금","プロジェクト解禁",0],"ACTIVE FACILITY EFFECTS":["적용 중인 시설 효과","適用中の施設効果",0],"FACILITIES TAB →":["시설 탭 →","施設タブ →",0],"BASE — not upgraded":["기본값 — 미개선","基本 — 未強化",0],"MEDBAY":["의무실","医務室",0],"COMMS ARRAY":["통신 안테나","通信アレイ",0],"NEXT UPGRADE":["다음 업그레이드","次の強化",0],"RECENT LEDGER":["최근 원장","最近の元帳",0],"LEDGER TOTALS":["원장 합계","元帳合計",0],"TOTAL INCOME":["총수입","総収入",0],"TOTAL EXPENSES":["총지출","総支出",0],"NET LEDGER":["원장 순액","元帳純額",0],"EFFECTS":["효과","効果",0],"BUDGET":["예산","予算",0],"COMPANY PROFILE":["회사 프로필","会社プロファイル",0],"Private military company · Karsk Corridor":["민간군사기업 · Karsk Corridor","民間軍事会社・Karsk Corridor",0],"Facility and research effects publish live across 02 CONTRACTS, 06 PERSONNEL, 07 INVENTORY, 08 MARKET and 09 INTEL. Faction standing is the same source as 08 MARKET.":["시설과 연구 효과는 02 CONTRACTS, 06 PERSONNEL, 07 INVENTORY, 08 MARKET, 09 INTEL에 실시간 반영됩니다. 세력 신뢰도는 08 MARKET과 같은 원본입니다.","施設と研究の効果は02 CONTRACTS、06 PERSONNEL、07 INVENTORY、08 MARKET、09 INTELにリアルタイム反映されます。勢力の信用は08 MARKETと同じ情報源です。",0],"COMPANY — FACILITIES & PROGRESSION":["회사 — 시설 & 성장","会社 — 施設・成長",0],"FACILITIES MANAGEMENT":["시설 관리","施設管理",0],"HQ FACILITY UPGRADES — EFFECTS APPLY LIVE TO 02 · 06 · 07 · 08 · 09":["HQ 시설 업그레이드 — 효과는 02 · 06 · 07 · 08 · 09에 실시간 적용","HQ施設強化 — 効果は02・06・07・08・09へ即時適用",0],"STORAGE · GEAR":["보관 · 장비","保管・装備",0],"Reinforced racks and an annex cage expand warehouse capacity in 07 INVENTORY.":["보강 랙과 별관 케이지가 07 INVENTORY 창고 용량을 늘립니다.","補強ラックと別館ケージが07 INVENTORYの倉庫容量を広げます。",0],"EFFECT":["효과","効果",0],"BASE — no upgrade yet":["기본 — 아직 개선 없음","基本 — 未強化",0],"MEDICAL · RECOVERY":["의료 · 회복","医療・回復",0],"A full trauma bay lowers treatment costs in 06 PERSONNEL and restores more fatigue.":["완비된 외상 병동은 06 PERSONNEL의 치료비를 낮추고 피로를 더 회복시킵니다.","完備された外傷病棟は06 PERSONNELの治療費を下げ、疲労をより回復させます。",0],"SIGINT · ANALYSIS":["신호정보 · 분석","信号情報・分析",0],"Dedicated analysts cut the cost of regional INTEL SCANS in 09 INTEL and deepen the risk estimate.":["전담 분석관이 09 INTEL의 지역 정보 스캔 비용을 낮추고 위험 추정을 정밀하게 합니다.","専任分析官が09 INTELの地域情報スキャン費用を下げ、リスク推定を深めます。",0],"NETWORK · RELATIONS":["네트워크 · 대외","ネットワーク・対外",0],"A directional array trims daily upkeep and lifts supplier standing gained from 08 MARKET trades.":["지향성 안테나가 일일 유지비를 줄이고 08 MARKET 거래로 얻는 공급처 신뢰도를 높입니다.","指向性アレイが日次維持費を削り、08 MARKET取引で得る供給元の信用を高めます。",0],"RESEARCH & UPGRADES":["연구 & 업그레이드","研究＆強化",0],"ONE-TIME STUDIES PAID FROM FUNDS + WORKSHOP PARTS — PERMANENT EFFECTS":["자금 + 정비소 부품으로 1회 지불하는 연구 — 영구 효과","資金＋工房部品で一度だけ支払う研究 — 永続効果",0],"TACTICAL FORECASTING":["전술 예측","戦術予測",0],"AVAILABLE":["가능","可能",0],"Refines intel models so every regional scan cuts contract risk one point deeper and unlocks an analyst forecast report.":["정보 모델을 정교화해 지역 스캔마다 계약 위험을 1점 더 깎고 분석관 예측 보고서를 해금합니다.","情報モデルを精緻化し、地域スキャンごとに契約リスクをさらに1点下げ、分析官予測レポートを解禁します。",0],"PREREQUISITE CLEAR":["선행 조건 충족","前提条件クリア",0],"FIELD MEDICINE PROTOCOL":["야전 의학 프로토콜","野戦医学プロトコル",0],"Extends the Medbay standard: treatment costs fall a further 10% and recovery restores +10 extra fatigue.":["의무실 기준을 확장합니다: 치료비가 10% 더 줄고 회복 시 피로를 +10 더 되돌립니다.","医務室基準を拡張: 治療費がさらに10%下がり、回復で疲労を+10多く戻します。",0],"BALLISTIC LOGISTICS":["탄도 물류","弾道物流",0],"Bulk supply contracts cut every 08 MARKET buy price by 5% and workshop craft costs by 20%.":["대량 공급 계약으로 08 MARKET 구매가를 5%, 정비소 제작비를 20% 낮춥니다.","大量供給契約で08 MARKETの購入価格を5%、工房製作費を20%下げます。",0],"SIGNAL DECRYPTION":["신호 해독","信号解読",0],"Decrypts Greyhook relay traffic: market trades raise supplier standing by +2 instead of +1.":["Greyhook 중계 통신을 해독합니다: 시장 거래 시 공급처 신뢰도가 +1 대신 +2 오릅니다.","Greyhook中継通信を解読: 市場取引で供給元の信用が+1ではなく+2上がります。",0],"REPUTATION & RELATIONS":["평판 & 대외 관계","評判＆対外関係",0],"SHARED STANDING SOURCE WITH 08 MARKET — TRADES AND INTEL LIFT THE SAME VALUES":["08 MARKET과 신뢰도 원본 공유 — 거래와 정보가 같은 값을 올림","08 MARKETと信用の情報源を共有 — 取引と情報が同じ値を上げる",0],"NEUTRAL":["중립","中立",0],"TRUSTED":["신뢰","信頼",0],"WARY":["경계","警戒",0],"ALLIED":["동맹","同盟",0],"BUY PRICE":["구매가","購入価格",0],"NET RESULT":["순결과","純結果",0],"CURRENT FUNDS":["현재 자금","現在の資金",0],"INCOME VS EXPENSE · BY CATEGORY":["수입 대 지출 · 항목별","収入対支出・項目別",0],"CASH TREND · RUNNING BALANCE":["현금 추세 · 잔액","現金推移・残高",0],"FINANCE LEDGER":["재무 원장","財務元帳",0],"PROGRESSION MILESTONES":["성장 마일스톤","成長マイルストーン",0],"COMPANY GROWTH TRACKED LIVE ACROSS ALL SCREENS":["모든 화면에서 실시간으로 추적되는 회사 성장","全画面でリアルタイムに追跡される会社の成長",0],"FIRST LIGHT":["첫 불빛","ファーストライト",0],"COMPLETE":["완료","完了",0],"Complete a contract on the 02 board":["02 게시판에서 계약 1건 완료","02ボードで契約を1件完了",0],"Reach total HQ facility level 4":["HQ 시설 총 레벨 4 달성","HQ施設の合計レベル4に到達",0],"CORRIDOR WATCH":["회랑 감시","回廊ウォッチ",0],"Survey all five Karsk Corridor regions":["카르스크 회랑 5개 지역 모두 조사","カルスク回廊の5地域すべてを調査",0],"RESEARCH DIVISION":["연구 부서","研究部門",0],"Unlock two research projects":["연구 프로젝트 2개 해금","研究プロジェクトを2件解禁",0],"WAR CHEST":["전쟁 자금","戦費",0],"Hold $2,500,000 in company funds":["회사 자금 $2,500,000 보유","会社資金を$2,500,000保有",0],"ALLIED STANDING":["동맹 신뢰","同盟信用",0],"Reach 80 standing with any faction":["아무 세력과 신뢰도 80 달성","いずれかの勢力と信用80に到達",0],"FACILITY EFFECTS":["시설 효과","施設効果",0],"BASE":["기본","基本",0],"Not upgraded — base values apply":["미개선 — 기본값 적용","未強化 — 基本値が適用",0],"HQ LEASE & GROUNDS":["HQ 임대 & 부지","HQ賃借・用地",0],"POWER · WATER · COMMS":["전력 · 용수 · 통신","電力・用水・通信",0],"LEGAL · INSURANCE · LICENSES":["법무 · 보험 · 면허","法務・保険・免許",0],"OPERATIVE RETAINERS":["요원 유지비","要員維持費",0],"TOTAL / DAY":["합계 / 일","合計 / 日",0],"LEDGER SNAPSHOT":["원장 스냅샷","元帳スナップショット",0],"TOP BAR SYNC":["상단 바 연동","トップバー連動",0],"The top command bar reads the same funds and daily upkeep values shown here.":["상단 커맨드 바는 여기에 표시된 것과 같은 자금·일일 유지비 값을 읽습니다.","上部コマンドバーは、ここに表示される資金と日次維持費の同じ値を読み込みます。",0],"/ history & records":["/ 이력 & 기록","/ 履歴・記録",0],"OPERATION ARCHIVE":["작전 아카이브","作戦アーカイブ",0],"RECORDS SYNCED":["기록 동기화됨","記録同期済み",0],"LORE":["세계관","世界観",0],"NET TOTAL":["총 순수익","総純益",0],"AAR LOG":["AAR 로그","AARログ",0],"RECORD":["기록","記録",0],"WORLD":["세계","世界",0],"OUTCOME":["결과","結果",0],"DATE":["일자","日付",0],"RECORD NOTE":["기록 메모","記録メモ",0],"ARCHIVE LINK":["기록 연결","記録リンク",0],"Records are filed from 05 DEBRIEF when an operation returns to HQ. Statistics, charts and the competition index update with every new record.":["기록은 작전이 HQ로 돌아올 때 05 DEBRIEF에서 편철됩니다. 통계, 차트, 경쟁 지수는 새 기록마다 갱신됩니다.","記録は作戦がHQへ帰還した際に05 DEBRIEFから綴じられます。統計・チャート・競争指数は記録ごとに更新されます。",0],"ARCHIVE — HISTORY & RECORDS":["기록 — 이력 & 기록","記録 — 履歴・記録",0],"REWARD":["보상","報酬",0],"COSTS":["비용","費用",0],"CASUALTIES":["사상자","死傷者",0],"AFTER ACTION REVIEW":["전후 검토","事後レビュー",0],"TOTAL OPERATIONS":["총 작전 수","総作戦数",0],"SUCCESS RATE":["성공률","成功率",0],"CLEAN RESULTS":["완전 성공","完全成功",0],"CUMULATIVE NET":["누적 순수익","累積純益",0],"ALL RECORDS":["전체 기록","全記録",0],"TOTAL REWARDS":["총 보상","総報酬",0],"GROSS PAYOUTS":["총 지급액","総支払額",0],"AVG NET / OP":["작전당 평균 순수익","作戦平均純益",0],"PER RECORD":["기록당","記録あたり",0],"CUMULATIVE NET PROFIT":["누적 순수익","累積純利益",0],"OPERATIONS BY REGION":["지역별 작전","地域別作戦",0],"OUTCOME MIX":["결과 구성","結果内訳",0],"FACTION STANDING":["세력 신뢰도","勢力信用",0],"SHARED WITH 08 MARKET ·":["08 MARKET과 공유 ·","08 MARKETと共有・",0],"Standing is the shared reputation ledger: 08 MARKET trades, 09 INTEL scans and 12 SYNDICATE contact all write to the same six values.":["신뢰도는 공유 평판 원장입니다: 08 MARKET 거래, 09 INTEL 스캔, 12 SYNDICATE 접촉이 모두 같은 6개 값에 기록됩니다.","信用は共有の評判元帳です: 08 MARKETの取引、09 INTELのスキャン、12 SYNDICATEの接触がすべて同じ6つの値に書き込みます。",0],"SERVICE RECORDS":["복무 기록","服務記録",0],"ARCHIVE SQUAD HISTORY ·":["아카이브 분대 이력 ·","アーカイブ分隊履歴・",0],"OPS":["작전","作戦",0],"WIN":["승","勝",0],"MOST DEPLOYED":["최다 출격","最多出撃",0],"BEST SINGLE OP":["최고 단일 작전","最高単一作戦",0],"CONTAINER TERMINAL · CUSTOMS GATE":["컨테이너 터미널 · 세관 관문","コンテナターミナル・税関ゲート",0],"LORE ENTRY":["세계관 항목","世界観エントリ",0],"Harbor patrol sweeps every 11 min · dock mouth blind for 3 min at 02:00 · KTA QRF on standby · ETA 6 min from North Relay post · CCTV live on docks 1–3 · shed 4-B is a blind spot":["항만 순찰은 11분마다 시행 · 02:00에 부두 입구 3분간 사각 · KTA QRF 대기 · North Relay 초소에서 6분 거리 · 1~3번 부두 CCTV 작동 · 4-B 창고는 사각지대","港湾巡回は11分ごと・02:00に埠頭入口が3分間盲点・KTA QRF待機・North Relay哨所から6分・1〜3番埠頭CCTV稼働・4-B倉庫は死角",0],"ARCHIVE ANALYTICS":["아카이브 분석","アーカイブ分析",0],"TOTAL OPS":["총 작전","総作戦",0],"SYNCED":["동기화됨","同期済み",0],"Charts and totals recompute from the archive record list every time an operation returns to HQ.":["작전이 HQ로 돌아올 때마다 차트와 합계가 아카이브 기록 목록에서 다시 계산됩니다.","作戦がHQへ帰還するたびに、チャートと合計がアーカイブ記録リストから再計算されます。",0],"LORE & WORLD ENTRIES":["세계관 & 세계 항목","世界観＆世界エントリ",0],"WORLD DOCS":["세계 문서","世界文書",0],"2038-05 · 43 MINUTES":["2038-05 · 43분","2038-05・43分",0],"GREY ZONE · 5 REGIONS":["회색 지대 · 5개 지역","グレーゾーン・5地域",0],"2030s · CONTRACTIZATION":["2030년대 · 계약화","2030年代・契約化",0],"OPEN LORE ARCHIVE":["세계관 아카이브 열기","世界観アーカイブを開く",0],"/ shared world & interactions":["/ 공유 세계 & 상호작용","/ 共有ワールド・相互作用",0],"LOCAL DETERMINISTIC SIMULATION · NO NETWORK · 6 COMPANIES · CO-OP 0/4":["로컬 결정론적 시뮬레이션 · 네트워크 없음 · 6개 회사 · 협동 0/4","ローカル決定論シミュレーション・ネットワークなし・6社・協力 0/4",0],"SHARED MARKET":["공유 시장","共有市場",0],"COMPETITION":["경쟁","競争",0],"SYNDICATES":["신디케이트","シンジケート",0],"GLOBAL EVENTS":["글로벌 이벤트","グローバルイベント",0],"CO-OP SIGNED":["협동 계약 체결","協力契約 締結",0],"BIDS FILED":["입찰 제출","入札提出",0],"SHARED LISTINGS":["공유 매물","共有出品",0],"OTHER COMPANIES ·":["타사 ·","他社・",0],"VSG SURPLUS · NORTH RELAY":["VSG SURPLUS · North Relay","VSG SURPLUS・North Relay",0],"GREYHOOK · IRON MILE":["GREYHOOK · Iron Mile","GREYHOOK・Iron Mile",0],"ORAM FIELD OPS · LOW DISTRICT":["ORAM FIELD OPS · Low District","ORAM FIELD OPS・Low District",0],"SML SEC · PORT KARSK":["SML SEC · Port Karsk","SML SEC・Port Karsk",0],"KCDL ARMORY · LOW DISTRICT":["KCDL ARMORY · Low District","KCDL ARMORY・Low District",0],"JOINT ORDERS":["공동 주문","共同注文",0],"GROUP BUY ·":["공동 구매 ·","共同購入・",0],"5.56 BULK LOT · 24 CRATES":["5.56 대량 구매 · 24상자","5.56 大量ロット・24箱",0],"SML LOGISTICS":["SML 물류","SML物流",0],"MEDICAL SUPPLY · ORAM LIFELINE":["의료 보급품 · ORAM 라이프라인","医療物資・ORAMライフライン",0],"ORAM FIELD OPS":["ORAM FIELD OPS","ORAM FIELD OPS",0],"ARMOR PLATING · VSG SURPLUS":["장갑판 · VSG SURPLUS","装甲板・VSG SURPLUS",0],"VSG SURPLUS":["VSG SURPLUS","VSG SURPLUS",0],"Decommissioned VSG breaching rigs. Plates refinished, harness straps replaced; one scuff on the left shoulder.":["폐기된 VSG 돌파 리그입니다. 플레이트를 재도장하고 하네스 스트랩을 교체했으며 왼쪽 어깨에 흠집이 하나 있습니다.","廃棄されたVSG突破リグ。プレートは再塗装、ハーネスは交換済みで、左肩に小さな擦り傷が1つ。",0],"STOCK LEFT":["남은 재고","残り在庫",0],"CATALOG ITEM":["카탈로그 품목","カタログ品目",0],"SUPPLIER STANDING":["공급처 신뢰도","供給元の信用",0],"VSG SURPLUS · SIMULATED":["VSG SURPLUS · 시뮬레이션","VSG SURPLUS・シミュレーション",0],"Buying adds the item to 07 INVENTORY and raises VSG SURPLUS standing by +1. Listings are a local deterministic simulation of other mercenary companies. 08 MARKET resale for this item caps at $953 — Shared prices sit above it, so resale never profits.":["구매하면 07 INVENTORY에 물품이 추가되고 VSG SURPLUS 신뢰도가 +1 오릅니다. 매물은 다른 용병 회사들의 로컬 결정론적 시뮬레이션입니다. 이 물품의 08 MARKET 재판매 상한은 $953이라 공유 가격이 더 높아 재판매 이익은 없습니다.","購入すると07 INVENTORYへ追加され、VSG SURPLUSの信用が+1上がります。出品は他社傭兵企業のローカル決定論シミュレーションです。このアイテムの08 MARKET転売上限は$953で共有価格が上回るため、転売利益は出ません。",0],"Local deterministic simulation. No server, no network sync — every company, bid and event on this screen is generated in this browser.":["로컬 결정론적 시뮬레이션. 서버도, 네트워크 동기화도 없습니다 — 이 화면의 모든 회사, 입찰, 이벤트는 이 브라우저에서 생성됩니다.","ローカル決定論シミュレーション。サーバーもネットワーク同期もありません——この画面の会社・入札・イベントはすべてこのブラウザで生成されます。",0],"OUR RANK":["우리 순위","自社順位",0],"SEASON POINTS":["시즌 포인트","シーズンポイント",0],"EVENTS TRACKED":["추적 중 이벤트","追跡中イベント",0],"TOP RIVAL":["최상위 경쟁사","最上位ライバル",0],"LATEST MOVES":["최근 행보","最新の動き",0],"LOCAL SIMULATION":["로컬 시뮬레이션","ローカルシミュレーション",0],"Saved automatically in this browser — Shared Market buys, pings and standings persist across refreshes (07 INVENTORY is shared). Rival companies, bids and events re-seed identically from the same deterministic seed.":["이 브라우저에 자동 저장됩니다 — 공유 시장 구매, 핑, 신뢰도가 새로고침 후에도 유지됩니다(07 INVENTORY 공유). 경쟁사, 입찰, 이벤트는 같은 결정론적 시드로 동일하게 재생성됩니다.","このブラウザに自動保存——共有市場の購入・ピン・信用はリロード後も維持されます(07 INVENTORYは共有)。ライバル会社・入札・イベントは同じ決定論シードから同一に再生成されます。",0],"MULTIPLAYER SYSTEMS — SHARED WORLD · SIMULATED":["멀티플레이 시스템 — 공유 세계 · 시뮬레이션","マルチプレイシステム — 共有ワールド・シミュレーション",0],"COOPERATIVE CONTRACTS":["협동 계약","協力契約",0],"PARTNER BOARD ·":["파트너 보드 ·","パートナーボード・",0],"CO-OP CONTRACT · CT-0928-L · RISK 41":["협동 계약 · CT-0928-L · 위험 41","協力契約・CT-0928-L・リスク 41",0],"ORAM leads the Clinic Nine evacuation with KCDL and Greyhook on the stretcher teams. One slot remains.":["ORAM이 KCDL, Greyhook의 들것 팀과 함께 클리닉 9 후송을 이끕니다. 슬롯이 하나 남았습니다.","ORAMがKCDLとGreyhookの担架チームと共にクリニック9後送を主導。残り枠は1つです。",0],"SHARED PAYOUT":["공유 지급액","共有報酬",0],"SLOT BONUS":["슬롯 보너스","スロットボーナス",0],"SLOTS LEFT":["남은 슬롯","残り枠",0],"PARTNERS ON THE BOARD":["보드 파트너","ボード参加企業",0],"JOIN CO-OP CONTRACT":["협동 계약 참여","協力契約に参加",0],"MEDIC ADVISED":["의무병 권장","衛生兵推奨",0],"ROOFTOP WALK ROUTE":["옥상 도보 경로","屋上徒歩ルート",0],"COMPANY INTERACTION":["회사 상호작용","企業間交流",0],"02 CONTRACTS LINK":["02 CONTRACTS 연결","02 CONTRACTS リンク",0],"OPEN IN 02 CONTRACTS":["02 CONTRACTS에서 열기","02 CONTRACTSで開く",0],"CONTRACT COMPETITION":["계약 경쟁","契約競争",0],"SEASON INDEX ·":["시즌 순위 ·","シーズン順位・",0],"BLACKLINE · YOU":["BLACKLINE · YOU","BLACKLINE · YOU",0],"Season points move with every archived operation: SUCCESS +240 · PARTIAL +90 · FAILED +20. Rival totals are simulated.":["시즌 포인트는 기록된 작전마다 움직입니다: 성공 +240 · 부분 성공 +90 · 실패 +20. 경쟁사 합계는 시뮬레이션입니다.","シーズンポイントは記録された作戦ごとに変動: 成功 +240・部分成功 +90・失敗 +20。ライバルの合計はシミュレーションです。",0],"CONTESTED LOTS · SEALED BID":["경쟁 매물 · 밀봉 입찰","競合ロット・密封入札",0],"LOWEST BID LEADS ·":["최저가 선도 ·","最低額リード・",0],"SUBMIT SEALED BID":["밀봉 입찰 제출","密封入札を提出",0],"VIEW CONTRACT":["계약 보기","契約を見る",0],"SYNDICATES & COMPANIES":["신디케이트 & 기업","シンジケート＆企業",0],"CONTACTS ·":["연락처 ·","連絡先・",0],"MILITIA":["민병대","民兵",0],"BROKER":["중개인","仲介人",0],"LOGISTICS":["물류","物流",0],"RELIEF":["구호","救援",0],"ADMINISTRATION":["행정부","行政",0],"RIVAL PMC":["경쟁 PMC","ライバルPMC",0],"Largest rival PMC in the corridor. Keeps standing teams in Karsk and bids against BLACKLINE on every open lot.":["회랑 최대의 경쟁 PMC입니다. 카르스크에 상설 팀을 두고 열린 매물마다 BLACKLINE에 맞서 입찰합니다.","回廊最大のライバルPMC。カルスクに常設チームを置き、公開ロットごとにBLACKLINEと競札します。",0],"RELATION":["관계","関係",0],"STANDING":["신뢰도","信用",0],"PINGS SENT":["핑 전송","ピン送信",0],"CHANNEL":["채널","チャンネル",0],"CLOSED":["닫힘","閉鎖",0],"SEND MESSAGE":["메시지 보내기","メッセージ送信",0],"No direct traffic yet. Send a ping to raise standing or open a channel to exchange messages. All interaction is local and simulated.":["아직 직접 교신이 없습니다. 핑을 보내 신뢰도를 올리거나 채널을 열어 메시지를 주고받으세요. 모든 상호작용은 로컬 시뮬레이션입니다.","直接の交信はまだありません。ピンを送って信用を上げるか、チャンネルを開いてメッセージを交換してください。すべての交流はローカルなシミュレーションです。",0],"WORLD STATE ·":["세계 상태 ·","世界状態・",0],"IMMINENT":["임박","切迫",0],"TRACKING":["추적 중","追跡中",0],"EFFECT ON CONTRACTS":["계약에 미치는 영향","契約への影響",0],"Corridor-wide ownership audit · KTA clearance checks run 1 day longer.":["회랑 전역 소유권 감사 · KTA 통관 심사가 1일 더 길어집니다.","回廊全域の所有権監査・KTA通関審査が1日長くなります。",0],"TRACK EVENT":["이벤트 추적","イベント追跡",0],"SHARED WORLD FEED":["공유 세계 피드","共有ワールドフィード",0],"EVENTS ARE SIMULATED · LOCAL ONLY":["이벤트는 시뮬레이션 · 로컬 전용","イベントはシミュレーション・ローカル専用",0],"Global events describe corridor-wide conditions shared by every company. Tracking pins the event to your local feed; nothing leaves this browser.":["글로벌 이벤트는 모든 회사가 공유하는 회랑 전역 조건을 설명합니다. 추적하면 이 이벤트가 내 로컬 피드에 고정되며, 어떤 정보도 브라우저를 떠나지 않습니다.","グローバルイベントは全社が共有する回廊全域の状況を示します。追跡するとローカルフィードに固定され、情報がブラウザの外へ出ることはありません。",0],"PLAY":["실행","実行",0],"RIVAL":["경쟁사","ライバル",0],"KTA Customs Crackdown entered the IMMINENT window.":["KTA 세관 단속이 임박 구간에 들어섰습니다.","KTA税関取締が切迫局面に入りました。",0],"committed to the ORAM Lifeline joint medical order.":["ORAM 라이프라인 공동 의료 주문에 참여했습니다.","ORAMライフライン共同医療注文に参加しました。",0],"opened a co-op slot on Red Basin · Joint Vault Hit.":["Red Basin · 합동 금고 습격의 협동 슬롯을 열었습니다.","Red Basin・合同金庫襲撃の協力枠を開きました。",0],"RIVAL COMPANIES":["경쟁사","ライバル企業",0],"STANDING SNAPSHOT":["신뢰도 요약","信用スナップショット",0],"Open navigation menu":["내비게이션 메뉴 열기","ナビゲーションメニューを開く",0],"Primary sections":["주요 섹션","主要セクション",0],"System settings":["시스템 설정","システム設定",0],"System settings · save data":["시스템 설정 · 저장 데이터","システム設定・セーブデータ",0],"Surveillance feed · opens INTEL":["감시 피드 · 정보 열기","監視フィード・情報を開く",0],"Message inbox · HQ notifications":["쪽지함 · HQ 알림","メッセージ受信箱・HQ通知",0],"Active objectives · CONTRACT BOARD":["활성 목표 · 계약 게시판","進行中の目標・契約ボード",0],"Open objectives · CONTRACT BOARD":["목표 보기 · 계약 게시판","目標を開く・契約ボード",0],"Squad comms · PERSONNEL":["분대 통신 · 요원","分隊通信・要員",0],"Comms log":["통신 기록","通信ログ",0],"Markers":["마커","マーカー",0],"Route overlay":["경로 오버레이","経路オーバーレイ",0],"Threat layer":["위협 레이어","脅威レイヤー",0],"Squad vitals":["분대 생체 신호","分隊バイタル",0],"Scan sector · INTEL":["섹터 스캔 · 정보","セクタースキャン・情報",0],"Demo build — day is fixed at 23 (no daily rollover is applied).":["데모 빌드 — 날짜는 23일로 고정되어 있습니다(일일 전환 없음).","デモビルド — 日付は23日で固定(日次更新なし)。",0],"Category filter":["카테고리 필터","カテゴリフィルター",0],"Company content":["회사 콘텐츠","会社コンテンツ",0],"Company sections":["회사 섹션","会社セクション",0],"Context panel":["컨텍스트 패널","コンテキストパネル",0],"Contract details":["계약 상세","契約詳細",0],"Contract list":["계약 목록","契約リスト",0],"Contract type filter":["계약 유형 필터","契約タイプフィルター",0],"Filter by region":["지역 필터","地域で絞り込み",0],"Filter by risk":["위험도 필터","リスクで絞り込み",0],"Sort contracts":["계약 정렬","契約を並び替え",0],"Archive content":["기록 콘텐츠","記録コンテンツ",0],"Archive sections":["기록 섹션","記録セクション",0],"Inventory list":["장비 목록","装備リスト",0],"Item details":["물품 상세","アイテム詳細",0],"Item type filter":["물품 유형 필터","アイテムタイプフィルター",0],"Market item details":["시장 물품 상세","市場アイテム詳細",0],"Market listings":["시장 매물","市場リスト",0],"Multiplayer content":["멀티플레이 콘텐츠","マルチプレイコンテンツ",0],"Multiplayer sections":["멀티플레이 섹션","マルチプレイセクション",0],"Operative dossier":["요원 인사 기록","要員ファイル",0],"Operative roster":["요원 명단","要員名簿",0],"Region list":["지역 목록","地域リスト",0],"Search archive":["기록 검색","記録を検索",0],"Selected region details":["선택한 지역 상세","選択中の地域詳細",0],"Simulation speed":["시뮬레이션 속도","シミュレーション速度",0],"Sort archive":["기록 정렬","記録を並び替え",0],"Supplier filter":["공급처 필터","供給元フィルター",0],"Tactical map overview":["전술 지도 개요","戦術マップ概要",0],"Workshop":["정비소","工房",0],"SEARCH OP ID · REGION · TITLE":["작전 ID · 지역 · 제목 검색","作戦ID・地域・タイトル検索",0],"BLACKLINE forward operating base":["블랙라인 전진 작전 기지","ブラックライン前進作戦基地",0],"Karsk Corridor regional tactical map":["카르스크 회랑 지역 전술 지도","カルスク回廊 地域戦術マップ",0],"Karsk Corridor tactical overview":["카르스크 회랑 전술 개요","カルスク回廊 戦術概要",0],"Karsk Corridor world map":["카르스크 회랑 세계 지도","カルスク回廊 世界地図",0],"Regional tactical map":["지역 전술 지도","地域戦術マップ",0],"Port Karsk aerial night reconnaissance":["Port Karsk 야간 항공 정찰","Port Karsk 夜間航空偵察",0],"Port Karsk aerial night tactical live map":["Port Karsk 야간 항공 전술 라이브 지도","Port Karsk 夜間航空戦術ライブマップ",0],"Port Karsk operation record":["Port Karsk 작전 기록","Port Karsk 作戦記録",0],"Port Karsk sector view":["Port Karsk 섹터 뷰","Port Karsk セクタービュー",0],"Port Karsk site preview":["Port Karsk 현장 미리보기","Port Karsk 現場プレビュー",0],"Door charges and CQB — close-quarters combat bonus.":["문 파괴 장약과 CQB — 근접전 보너스.","ドア破砕装薬とCQB——近接戦ボーナス。",0],"Field fee — per-deployment use & maintenance; 07 stock is not consumed":["현장 사용료 — 출격당 사용·정비비, 07 재고는 소모되지 않음","現場使用料——出撃ごとの使用・整備費、07在庫は消費されない",0],"Finish the fight — loud, but removes the threat.":["싸움을 끝냅니다 — 시끄럽지만 위협을 제거합니다.","戦闘を終わらせる——騒がしいが脅威を排除する。",0],"In and out fast — stage clock 25% shorter.":["빠르게 들어가 빠져나옵니다 — 단계 시계 25% 단축.","素早く出入り——ステージ時計25%短縮。",0],"Keeps the squad steady under fire.":["교전 중에도 분대를 침착하게 유지합니다.","交戦下でも分隊を落ち着かせます。",0],"Objective over people. More risk, +15% loot.":["사람보다 목표. 위험은 늘고 전리품 +15%.","人より目標。リスク増、戦利品+15%。",0],"Open in 02 CONTRACT BOARD":["02 CONTRACT BOARD에서 열기","02 CONTRACT BOARDで開く",0],"Patch up and press the objective. Injury severity −15%.":["응급 처치 후 목표를 밀어붙입니다. 부상 심각도 −15%.","応急処置して目標を押し進める。負傷重症度−15%。",0],"Sweep secondary caches — +25% loot value, more time in the yard.":["2차 은닉처를 훑습니다 — 전리품 가치 +25%, 야드 체류 시간 증가.","二次隠し場所を捜索——戦利品価値+25%、ヤード滞在時間増。",0],"Break contact and disengage — slip away before they fix your position.":["접촉을 끊고 이탈합니다 — 위치가 노출되기 전에 빠져나옵니다.","接触を断ち離脱——位置を特定される前に抜け出します。",0],"Remove custom term":["사용자 용어 삭제","カスタム用語を削除",0],"KARSK TRANSITIONAL AUTHORITY":["카르스크 과도정부","カルスク暫定政府",1],"SABLE MERIDIAN LOGISTICS":["세이블 메리디언 로지스틱스","セーブル・メリディアン・ロジスティクス",1],"ORISON RELIEF & MONITORING MISSION":["오리슨 구호·감시단","オリソン救援・監視団",1],"VESPER SECURITY GROUP":["베스퍼 시큐리티 그룹","ヴェスパー・セキュリティ・グループ",1],"GREYHOOK NETWORK":["그레이훅 네트워크","グレイフック・ネットワーク",1],"KARSK CIVIC DEFENSE LEAGUE":["카르스크 시민방위연맹","カルスク市民防衛同盟",1],"FOB KARSK":["FOB KARSK","FOB KARSK",0],"SML SEC":["SML SEC","SML SEC",0],"KTA-PLATE":["KTA-PLATE","KTA-PLATE",0],"MK I":["MK I","MK I",0],"KARK-3":["KARK-3","KARK-3",0],"GHOST":["GHOST","GHOST",0],"IRON":["IRON","IRON",0],"STANDARD · STANDARD RULES.":["표준 · 기본 교전 수칙","標準・基本交戦規則",0],"LOW PROFILE · AVOID CONTACT.":["저자세 · 접촉 회피","低姿勢・接触回避",0],"PRESSURE · PUSH HARD.":["압박 · 강하게 밀어붙임","圧力・強く押し込む",0],"Root":["루트","ルート",0],"EXTRACT":["철수","離脱",0],"RETRIEVE":["회수","回収",0],"ROUTE":["경로","ルート",0],"BREACH LEAD":["돌파 리드","突破リード",0],"FORECAST":["예측","予測",0],"KTA CUSTOMS CRACKDOWN":["KTA 세관 단속","KTA税関取締",0],"SATELLITE · SIGNALS":["위성 · 신호","衛星・信号",0],"LOOT BAG":["전리품 가방","戦利品バッグ",0],"CONTAINER RETRIEVAL":["컨테이너 회수","コンテナ回収",0],"SIGNAL INTERCEPT":["신호 감청","信号傍受",0],"MEDICAL EXTRACTION":["의료 후송","医療移送",0],"CARGO RECOVERY":["화물 회수","貨物回収",0],"CORPORATE VAULT HIT":["기업 금고 습격","企業金庫襲撃",0],"Two weeks since the 43-minute LATTICE outage. Every faction is still contesting the ownership records it left behind.":["43분짜리 LATTICE 정전으로부터 2주. 모든 세력이 그때 남겨진 소유권 기록을 두고 여전히 다투고 있습니다.","43分間のLATTICE停電から2週間。すべての勢力が、その時に残された所有権記録をめぐって今も争っています。",0],"Container Retrieval · Port Karsk":["컨테이너 회수 · Port Karsk","コンテナ回収・Port Karsk",0],"GREYHOOK · BROKER":["GREYHOOK · 중개인","GREYHOOK・仲介人",0],"FIELD FEE":["현장 사용료","現場使用料",0],"INTEL DESK · FORECAST":["정보 데스크 · 예측","情報デスク・予測",0],"IRON MILE · CARGO RECOVERY":["Iron Mile · 화물 회수","Iron Mile・貨物回収",0],"H. MIN · READY":["H. MIN · 준비 완료","H. MIN・準備完了",0],"V. LATCH · READY":["V. LATCH · 준비 완료","V. LATCH・準備完了",0],"N. SOLEN · RESERVE":["N. SOLEN · 예비","N. SOLEN・予備",0],"O. RAMI · INJURED":["O. RAMI · 부상","O. RAMI・負傷",0],"D. OKAFOR · RECRUITABLE":["D. OKAFOR · 모집 가능","D. OKAFOR・募集可能",0],"P. VARGA · RECRUITABLE":["P. VARGA · 모집 가능","P. VARGA・募集可能",0],"T. REYES · RECRUITABLE":["T. REYES · 모집 가능","T. REYES・募集可能",0],"just now":["방금","たった今",0],"treated":["치료 완료","治療済み",0],"injured":["부상","負傷",0],"resting":["휴식 중","休養中",0],"healthy":["정상","健康",0],"all operatives fit for duty":["전 요원 근무 적합","全要員 勤務可能",0]};

  /* dynamic patterns: [source, flags, koTemplate, jaTemplate] — $1..$9 captures, translated if they match DICT */
  var RULES = (function (list) {
    var out = [];
    for (var i = 0; i < list.length; i++) {
      try { out.push({ re: new RegExp(list[i][0], list[i][1]), ko: list[i][2], ja: list[i][3] }); } catch (err) {}
    }
    return out;
  })([["^BLACKLINE // (.+)$","u","BLACKLINE // $1","BLACKLINE // $1"],["^STAGE (\\d+) \\/ (\\d+) — (.+)$","u","스테이지 $1 / $2 — $3","ステージ $1 / $2 — $3"],["^STAGE (\\d+) — (.+) · (.+)$","u","스테이지 $1 — $2 · $3","ステージ $1 — $2 · $3"],["^STAGE (\\d+)\\/(\\d+) · T-(\\d+)s$","u","스테이지 $1/$2 · T-$3초","ステージ $1/$2・T-$3秒"],["^STAGE (\\d+)\\/(\\d+) · HOLDING$","u","스테이지 $1/$2 · 대기 중","ステージ $1/$2・待機中"],["^STAGE (\\d+) · (.+)$","u","스테이지 $1 · $2","ステージ $1 · $2"],["^STAGE (\\d+) (.+) COMPLETE — AWAITING COMMAND$","u","스테이지 $1 $2 완료 — 명령 대기","ステージ $1 $2 完了 — 命令待ち"],["^DECISION POINT (\\d+) \\/ (\\d+)$","u","결정 시점 $1 / $2","判断 $1/$2"],["^AWAITING COMMAND — CHECKPOINT (\\d+) \\/ (\\d+)$","u","명령 대기 — 체크포인트 $1 / $2","命令待ち — チェックポイント $1 / $2"],["^CHECKPOINT (\\d+)\\/(\\d+) — awaiting command\\.$","u","체크포인트 $1/$2 — 명령 대기.","チェックポイント $1/$2 — 命令待ち。"],["^NEXT: CHECKPOINT (\\d+) \\/ (\\d+)$","u","다음: 체크포인트 $1 / $2","次: チェックポイント $1 / $2"],["^Command: GO DEEPER — pushing to STAGE (\\d+): (.+)\\.$","u","명령: 더 깊이 진입 — 스테이지 $1: $2로 이동.","命令: さらに進む — ステージ$1: $2へ前進。"],["^(\\d+) UNREAD$","u","$1건 읽지 않음","未読 $1"],["^(\\d+) ENTR(?:Y|IES)$","u","$1건","$1件"],["^(\\d+) ITEMS?$","u","$1개","$1個"],["^(\\d+) LISTED$","u","$1건 등재","$1件掲載"],["^(\\d+) LISTINGS?$","u","$1건","$1件"],["^(\\d+) STAGES$","u","$1단계","$1ステージ"],["^(\\d+) OPERATIVES$","u","요원 $1명","要員$1名"],["^(\\d+) PARTS$","u","부품 $1","部品 $1"],["^(\\d+) ON FILE$","u","등록 $1명","登録$1名"],["^(\\d+) ACTIVE · (\\d+) RECRUITABLE$","u","활동 $1 · 모집 가능 $2","活動$1・募集可$2"],["^(\\d+) OPERATIVES · (\\d+) CONTRACTED$","u","요원 $1 · 계약 $2","要員$1・契約$2"],["^(\\d+) EQUIPPED$","u","장착 $1","装備 $1"],["^×(\\d+) OWNED$","u","×$1 보유","×$1 所持"],["^(\\d+) FREE$","u","여유 $1","余剰 $1"],["^(\\d+) PROGRAMS$","u","과정 $1","プログラム $1"],["^(\\d+) RECIPES$","u","레시피 $1","レシピ $1"],["^(\\d+) PRESETS$","u","프리셋 $1","プリセット $1"],["^(\\d+) SECTORS$","u","섹터 $1","セクター $1"],["^(\\d+) FACTIONS$","u","세력 $1","勢力 $1"],["^(\\d+) COMPANIES$","u","회사 $1","企業 $1"],["^(\\d+) CHANNELS$","u","채널 $1","チャンネル $1"],["^(\\d+) RECORDS$","u","기록 $1","記録 $1"],["^(\\d+) LOTS OPEN$","u","열린 매물 $1","公開ロット $1"],["^(\\d+) OPS$","u","작전 $1","作戦 $1"],["^(\\d+) OF (\\d+)$","u","$2개 중 $1","$2件中$1"],["^(\\d+) AVAILABLE$","u","가능 $1","空き $1"],["^(\\d+) MAX$","u","최대 $1","最大 $1"],["^(\\d+) BIDDERS · CLOSES (\\d+:\\d+)$","u","입찰자 $1 · 마감 $2","入札者$1・締切$2"],["^(\\d+) LOGGED$","u","$1건 기록","$1件記録"],["^(\\d+) ON INDEX$","u","지수 등재 $1","指数掲載$1"],["^(\\d+)m ago$","u","$1분 전","$1分前"],["^(\\d+)h ago$","u","$1시간 전","$1時間前"],["^DAY (\\d+)$","u","$1일차","$1日目"],["^DAY (\\d+) (\\d{2}:\\d{2})$","u","$1일차 $2","$1日目 $2"],["^DAY (\\d+) · (\\d{2}:\\d{2})$","u","DAY $1 · $2","DAY $1・$2"],["^DAY (\\d+) (\\d{2}:\\d{2}) · (.+)$","u","$1일차 $2 · $3","$1日目 $2・$3"],["^FEE (\\$[\\d,]+)$","u","수수료 $1","費用 $1"],["^(\\$[\\d,]+)\\/DAY$","u","$1/일","$1/日"],["^([−+-]?\\$[\\d,]+) \\/ day$","u","$1 / 일","$1 / 日"],["^([−+-]?\\$[\\d,]+) \\/ DAY$","u","$1 / 일","$1 / 日"],["^([+−-]\\d+)% MKT$","u","$1% 시세","$1% 相場"],["^([+−-]\\d+)% DEAL$","u","$1% 특가","$1% 特価"],["^FIELD FEE (\\$ ?[\\d,]+)$","u","현장 사용료 $1","現場使用料 $1"],["^(\\$[\\d,]+) EA$","u","개당 $1","1個 $1"],["^PWR ([+−-]\\d+)$","u","화력 $1","火力 $1"],["^STL ([+−-]\\d+)$","u","은밀 $1","隠密 $1"],["^PROT (\\d+)$","u","방호 $1","防護 $1"],["^\\+(\\d+) POWER · COMBAT \\+(\\d+)$","u","화력 +$1 · 전투 +$2","火力+$1・戦闘+$2"],["^(\\d+) PARTS · (\\$[\\d,]+)$","u","부품 $1 · $2","部品$1・$2"],["^UPGRADE · (\\d+) PARTS \\+ (\\$[\\d,]+)$","u","업그레이드 · 부품 $1 + $2","強化・部品$1+$2"],["^UPGRADE · (\\$ ?[\\d,]+) → LV (\\d+)$","u","업그레이드 · $1 → LV $2","強化・$1 → LV $2"],["^START · (\\$[\\d,]+)$","u","시작 · $1","開始・$1"],["^([+−±-]\\d+) RISK$","u","위험 $1","リスク $1"],["^(\\d+) OWN · (\\d+) EQ · (\\d+) FREE$","u","보유 $1 · 장착 $2 · 여유 $3","所持$1・装備$2・余剰$3"],["^(\\$[\\d,]+) × (\\d+) = (\\$[\\d,]+)$","u","$1 × $2 = $3","$1 × $2 = $3"],["^(\\$[\\d,]+) × (\\d+)$","u","$1 × $2","$1 × $2"],["^SELL (\\d+) · (\\$[\\d,]+)$","u","판매 $1 · $2","売却 $1・$2"],["^BUY (\\d+) · (\\$[\\d,]+)$","u","구매 $1 · $2","購入 $1・$2"],["^(\\d+) \\/ (\\d+) SELECTED$","u","선택 $1 / $2","選択 $1 / $2"],["^(\\d+) \\/ (\\d+) READY$","u","준비 $1 / $2","準備 $1 / $2"],["^(\\d+) \\/ (\\d+) UNLOCKED$","u","해금 $1 / $2","解禁 $1 / $2"],["^(\\d+) \\/ (\\d+) COMPLETE$","u","$1 / $2 완료","$1 / $2 完了"],["^(\\d+) \\/ (\\d+) SLOTS$","u","슬롯 $1 / $2","枠 $1 / $2"],["^(\\d+) \\/ (\\d+) SLOTS FILLED$","u","슬롯 $1 / $2 충원","枠 $1 / $2 充足"],["^(\\d+) \\/ (\\d+) FILED$","u","제출 $1 / $2","提出 $1 / $2"],["^(\\d+) \\/ (\\d+) UNITS$","u","$1 / $2 유닛","$1 / $2 ユニット"],["^(\\d+) \\/ (\\d+) PROJECTS$","u","프로젝트 $1 / $2","プロジェクト $1 / $2"],["^(\\d+) \\/ (\\d+) REGIONS$","u","지역 $1 / $2","地域 $1 / $2"],["^(\\d+) \\/ (\\d+) LV$","u","$1 / $2 LV","$1 / $2 LV"],["^(\\d+) \\/ (\\d+) REP$","u","평판 $1 / $2","評判 $1 / $2"],["^(\\d+) \\/ (\\d+) UTILITY$","u","보조 $1 / $2","補助 $1 / $2"],["^(\\d+) \\/ (\\d+) LEVELS · UPKEEP (\\$[\\d,]+\\/DAY)$","u","레벨 $1 / $2 · 유지비 $3","レベル $1 / $2・維持費 $3"],["^(\\d+) \\/ (\\d+) UNLOCKED · PARTS (\\d+)$","u","해금 $1 / $2 · 부품 $3","解禁 $1 / $2・部品 $3"],["^(\\d+) REGIONS · (\\d+) SURVEYED · (\\d+) CONTRACTS$","u","지역 $1 · 조사 $2 · 계약 $3","地域 $1・調査 $2・契約 $3"],["^(\\d+) LISTINGS? · (\\d+) ACTIVE · (\\d+) OPEN · (\\d+) COMPLETED$","u","$1건 목록 · 진행 $2 · 대기 $3 · 완료 $4","$1件・実行中$2・受付$3・完了$4"],["^(.+) · (\\d+) LISTINGS? · (\\d+) COMPLETED$","u","$1 · $2건 목록 · 완료 $3","$1・$2件・完了$3"],["^KARSK CORRIDOR · (\\d+) REGIONS · (\\d+)\\/(\\d+) SURVEYED · FUNDS (\\$ ?[\\d,]+)$","u","KARSK CORRIDOR · 지역 $1 · 조사 $2/$3 · 자금 $4","KARSK CORRIDOR・地域$1・調査$2/$3・資金$4"],["^(.+) · STOCK (\\d+) \\/ (\\d+) · PARTS (\\d+)$","u","$1 · 재고 $2 / $3 · 부품 $4","$1・在庫$2/$3・部品$4"],["^STOCK (\\d+)\\/(\\d+) · PARTS (\\d+)$","u","재고 $1/$2 · 부품 $3","在庫 $1/$2・部品 $3"],["^(\\d+) ITEMS · (\\d+) SALVAGE · (\\d+) EQUIPPED$","u","$1개 물품 · 고철 $2 · 장착 $3","アイテム$1・スクラップ$2・装備$3"],["^(\\d+) ITEMS · (\\$ ?[\\d,]+)$","u","$1개 물품 · $2","$1個・$2"],["^(\\d+) LISTED · (\\d+) OPEN$","u","등재 $1 · 대기 $2","掲載$1・受付$2"],["^(\\d+) OP · (\\$ ?[\\d,]+) · RISK (\\d+)%$","u","요원 $1 · $2 · 위험 $3%","要員$1・$2・リスク$3%"],["^(\\d+) OP · (\\d+) READY$","u","요원 $1 · 준비 $2","要員$1・準備$2"],["^FUNDS (\\$ ?[\\d,]+) · (\\d+) TRADES?$","u","자금 $1 · 거래 $2","資金 $1・取引 $2"],["^FUNDS \\$ ([0-9,]+) · UPKEEP \\$([0-9,]+)\\/DAY$","u","자금 $ $1 · 유지비 $$2/일","資金 $ $1・維持費 $$2/日"],["^BLACKLINE PMC · KARSK CORRIDOR · FUNDS \\$ ([0-9,]+) · UPKEEP \\$([0-9,]+)\\/DAY$","u","BLACKLINE PMC · KARSK CORRIDOR · 자금 $ $1 · 유지비 $$2/일","BLACKLINE PMC・KARSK CORRIDOR・資金 $ $1・維持費 $$2/日"],["^([A-Z]{2}) · THREAT (\\d+) · UNSURVEYED$","u","$1 · 위협 $2 · 미조사","$1・脅威$2・未調査"],["^([A-Z]{2}) · (.+) · THREAT (\\d+)$","u","$1 · $2 · 위협 $3","$1・$2・脅威$3"],["^THREAT (\\d+) · (\\d+)$","u","위협 $1 · $2","脅威 $1・$2"],["^THREAT (\\d+) \\/ (\\d+)$","u","위협 $1 / $2","脅威 $1 / $2"],["^THREAT · (\\d+) \\/ (\\d+)$","u","위협 · $1 / $2","脅威・$1 / $2"],["^SCORE (\\d+) \\/ (\\d+)$","u","점수 $1 / $2","スコア $1 / $2"],["^(\\d+) RECORDS? · (\\d+) SUCCESS · NET ([+−-]\\$[\\d,]+)$","u","기록 $1 · 성공 $2 · 순수익 $3","記録$1・成功$2・純益$3"],["^BLACKLINE PMC · KARSK CORRIDOR · (\\d+) RECORDS ON FILE · (\\d+)% SUCCESS$","u","BLACKLINE PMC · KARSK CORRIDOR · 기록 $1건 · 성공률 $2%","BLACKLINE PMC・KARSK CORRIDOR・記録$1件・成功率$2%"],["^SIMULATED · (\\d+) COMPANIES · RANK #(\\d+)$","u","시뮬레이션 · 회사 $1 · 순위 #$2","シミュレーション・企業$1・順位#$2"],["^SIMULATED · (\\d+) COMPANIES · (\\d+) CO-OP CONTRACTS$","u","시뮬레이션 · 회사 $1 · 협동 계약 $2","シミュレーション・企業$1・協力契約$2"],["^(\\d+) ACTIVE · (\\d+) AVAILABLE · \\$([\\d,]+)\\/DAY$","u","활동 $1 · 가능 $2 · $$3/일","活動$1・可能$2・$$3/日"],["^(\\d+) contracted · (\\d+) on file$","u","계약 $1 · 등록 $2","契約$1・登録$2"],["^(\\d+) facilities$","u","시설 $1개","施設$1"],["^(\\d+) FACILITIES · (\\d+) RESEARCH · (\\d+)\\/(\\d+) MILESTONES$","u","시설 $1 · 연구 $2 · 마일스톤 $3/$4","施設$1・研究$2・マイルストーン$3/$4"],["^FOB KARSK · DAY (\\d+)$","u","FOB KARSK · DAY $1","FOB KARSK・DAY $1"],["^TACTICAL MAP · (\\d+) \\/ (\\d+) SURVEYED$","u","전술 지도 · 조사 $1 / $2","戦術マップ・調査 $1 / $2"],["^NO SIGNAL — RUN INTEL SCAN TO UNLOCK (\\d+) REPORTS$","u","신호 없음 — INTEL SCAN으로 보고서 $1건 해금","信号なし — INTEL SCANでレポート$1件を解禁"],["^NO SIGNAL — run an INTEL SCAN to unlock (\\d+) reports and cut contract risk (−\\d+)\\.$","u","신호 없음 — INTEL SCAN으로 보고서 $1건을 해금하고 계약 위험을 $2 줄이세요.","信号なし — INTEL SCANでレポート$1件を解禁し契約リスクを$2下げます。"],["^\\+(\\d+) MORE IN FACTIONS TAB$","u","+$1 더 있음 — 세력 탭","他$1件 — 勢力タブ"],["^INTEL SCAN · (\\$ ?[\\d,]+)$","u","정보 스캔 · $1","情報スキャン・$1"],["^ACQUIRE · (\\$[\\d,]+)$","u","구매 · $1","取得・$1"],["^SEND PING · \\+(\\d+)$","u","핑 전송 · +$1","ピン送信・+$1"],["^UNLOCK · (\\$[\\d,]+)$","u","해금 · $1","解禁・$1"],["^(\\d+) \\/ (\\d+) EVENTS · LOCAL SIMULATION$","u","이벤트 $1 / $2 · 로컬 시뮬레이션","イベント $1 / $2・ローカルシミュレーション"],["^ACTIVE · WINDOW (.+) · (\\d+)% ELAPSED$","u","활성 · 기간 $1 · $2% 경과","アクティブ・期間$1・$2%経過"],["^GLOBAL EVENT · (EV-\\d+) · (.+)$","u","글로벌 이벤트 · $1 · $2","グローバルイベント・$1・$2"],["^(.+) · (\\d+)D (\\d{2}:\\d{2})$","u","$1 · $2일 $3","$1・$2日 $3"],["^(.+) · (\\d+)H (\\d+)M$","u","$1 · $2시간 $3분","$1・$2時間$3分"],["^(\\d+)D · LOW (\\$[\\d,]+) · HIGH (\\$[\\d,]+)$","u","$1일 · 최저 $2 · 최고 $3","$1日・最安$2・最高$3"],["^(\\d+)D CHANGE$","u","$1일 변동","$1日変動"],["^(CT-[A-Z0-9-]+) · CLOSES (\\d+:\\d+)$","u","$1 · 마감 $2","$1・締切$2"],["^(CT-[A-Z0-9-]+) · ([A-Z ]+) · (\\$[\\d,]+) · RISK (\\d+)$","u","$1 · $2 · $3 · 위험 $4","$1・$2・$3・リスク$4"],["^CO-OP CONTRACT · (CT-[A-Z0-9-]+) · RISK (\\d+)$","u","협동 계약 · $1 · 위험 $2","協力契約・$1・リスク$2"],["^(CT-[A-Z0-9-]+) · (.+) · VALUE (\\$[\\d,]+)$","u","$1 · $2 · 가치 $3","$1・$2・価値$3"],["^BID BOOK · ([A-Z0-9-]+)$","u","입찰서 · $1","入札書・$1"],["^(.+) · shared payout (\\$[\\d,]+)$","u","$1 · 공유 지급액 $2","$1・共有報酬$2"],["^SHARED LISTING · ([A-Z0-9-]+) · SURPLUS$","u","공유 매물 · $1 · 잉여","共有出品・$1・余剰"],["^(.+) · (.+) · SERVICEABLE$","u","$1 · $2 · 사용 가능","$1・$2・使用可能"],["^OP-(\\d+) SUCCESS · (.+) · net (\\+?\\$[\\d,]+)\\.$","u","OP-$1 성공 · $2 · 순수익 $3.","OP-$1 成功・$2・純益$3。"],["^filed a bid on the (.+) lot — (\\$[\\d,]+)\\.$","u","$1 매물에 $2로 입찰했습니다.","$1ロットに$2で入札しました。"],["^listed a Signal Jammer on the Shared Market at (\\$[\\d,]+)\\.$","u","신호 방해기를 공유 시장에 $1에 출품했습니다.","信号妨害器を共有市場に$1で出品しました。"],["^took the lead on the Bonded Warehouse lot at (\\$[\\d,]+)\\.$","u","보세 창고 매물에서 $1로 선두에 섰습니다.","保税倉庫ロットで$1で首位に立ちました。"],["^OP-(\\d+) closed at SUCCESS — net \\+(\\$[\\d,]+)\\.$","u","OP-$1 성공 마감 — 순수익 +$2.","OP-$1 成功で終了——純益+$2。"],["^([A-Z]+) · ([\\d,]+) PTS$","u","$1 · $2 PTS","$1・$2 PTS"],["^([A-Z]+) · (\\d+)%$","u","$1 · $2%","$1・$2%"],["^([A-Z]+) · (\\d+) · (\\d+)$","u","$1 · $2 · $3","$1・$2・$3"],["^([A-Z]+) · (\\d+) \\/ (\\d+)$","u","$1 · $2 / $3","$1・$2 / $3"],["^([A-Z][a-z]+) · (\\d+) \\/ (\\d+)$","u","$1 · $2 / $3","$1・$2 / $3"],["^([A-Z]+) · (\\d+)$","u","$1 · $2","$1・$2"],["^(.+) · (CH-\\d+)$","u","$1 · $2","$1・$2"],["^#(\\d+) · (.+)$","u","#$1 · $2","#$1・$2"],["^(\\d+) \\/ 100 · (NEUTRAL|WARY|TRUSTED|FRIENDLY|ALLIED)$","u","$1 / 100 · $2","$1 / 100・$2"],["^(\\d+) · (NEUTRAL|WARY|TRUSTED|FRIENDLY|ALLIED)$","u","$1 · $2","$1・$2"],["^(NEUTRAL|WARY|TRUSTED|FRIENDLY|ALLIED) (\\d+)$","u","$1 $2","$1 $2"],["^(.+) · ([+−-][\\d.]+)% buy$","u","$1 · 구매 $2%","$1・購入$2%"],["^(.+) · LV (\\d+)$","u","$1 · LV $2","$1・LV $2"],["^LV (\\d+) \\/ (\\d+)$","u","LV $1 / $2","LV $1 / $2"],["^LV (\\d+) → (\\d+)$","u","LV $1 → $2","LV $1 → $2"],["^CAP (\\d+)$","u","수용 $1","容量 $1"],["^([+−-]\\d+)% COST$","u","비용 $1%","費用 $1%"],["^([+−-]\\d+)% SCAN$","u","스캔 $1%","スキャン $1%"],["^([+−-]\\$\\d+)\\/D$","u","$1/일","$1/日"],["^BASE UPKEEP ±(\\$\\d+)$","u","기본 유지비 ±$1","基本維持費 ±$1"],["^\\$ ([\\d,]+) TO MAX$","u","최대까지 $ $1","最大まで $ $1"],["^\\+(\\d+) storage units → (\\d+) total$","u","보관 +$1 → 총 $2","保管+$1 → 合計$2"],["^Treatment (−\\d+%) · recovery \\+(\\d+) fatigue$","u","치료 $1 · 회복 피로 +$2","治療$1・回復疲労+$2"],["^Scan cost (−\\d+%) · risk cut \\+(\\d+)$","u","스캔 비용 $1 · 위험 감소 +$2","スキャン費用$1・リスク軽減+$2"],["^Daily upkeep (−\\$\\d+) · trade standing \\+(\\d+)$","u","일일 유지비 $1 · 거래 신뢰 +$2","日次維持費$1・取引信用+$2"],["^NEXT · \\+(\\d+) storage units → (\\d+) total$","u","다음 · 보관 +$1 → 총 $2","次・保管+$1 → 合計$2"],["^NEXT · Treatment (−\\d+%) · recovery \\+(\\d+) fatigue$","u","다음 · 치료 $1 · 회복 피로 +$2","次・治療$1・回復疲労+$2"],["^NEXT · Scan cost (−\\d+%) · risk cut \\+(\\d+)$","u","다음 · 스캔 비용 $1 · 위험 감소 +$2","次・スキャン費用$1・リスク軽減+$2"],["^NEXT · Daily upkeep (−\\$\\d+) · trade standing \\+(\\d+)$","u","다음 · 일일 유지비 $1 · 거래 신뢰 +$2","次・日次維持費$1・取引信用+$2"],["^INTEL SCAN · (\\$ ?[\\d,]+)$","u","정보 스캔 · $1","情報スキャン・$1"],["^TRADE STANDING \\+(\\d+) \\/ TRADE$","u","거래 신뢰 +$1 / 거래","取引信用+$1 / 取引"],["^SCAN RISK \\+(\\d+) · ANALYST REPORT$","u","스캔 위험 +$1 · 분석관 보고서","スキャンリスク+$1・分析官レポート"],["^NEEDS · (.+)$","u","필요 · $1","必要・$1"],["^MARKET −5% BUY · CRAFT −20%$","u","시장 구매 −5% · 제작 −20%","市場購入−5%・製作−20%"],["^TREATMENT −10% · RECOVERY \\+10 FAT$","u","치료 −10% · 회복 피로 +10","治療−10%・回復疲労+10"],["^TIER (\\d+) · RESEARCH$","u","티어 $1 · 연구","ティア$1・研究"],["^Retrieve sealed container \\((\\d+)\\/(\\d+)\\)$","u","봉인된 컨테이너 회수 ($1/$2)","封印コンテナ回収 ($1/$2)"],["^Recover SML priority crate \\((\\d+)\\/(\\d+)\\)$","u","SML 우선 화물 회수 ($1/$2)","SML優先貨物回収 ($1/$2)"],["^Recovered (.+) \\((\\$[\\d,]+)\\)\\.$","u","회수: $1 ($2).","回収: $1 ($2)。"],["^Recovered (.+) — objective item\\.$","u","회수: $1 — 목표물.","回収: $1 — 目標物。"],["^DEPLOYABLE FOR (OP-\\d+)$","u","$1 출격 가능","$1 出撃可能"],["^([A-Z]\\. [A-Z]+) will be combat-ready in (\\d+:\\d+)\\. ([A-Z]\\. [A-Z]+) is on medical leave — request a substitute on the open market\\.$","u","$1 요원은 $2에 전투 준비 완료. $3 요원은 의무 휴가 중 — 공개 시장에서 대체 요원을 요청하세요.","$1要員は$2に戦闘準備完了。$3要員は医療休暇中——公開市場で代替要員を要請してください。"],["^LEAD · (.+)$","u","리드 · $1","リード・$1"],["^PRIMARY · (.+)$","u","주무장 · $1","主武装・$1"],["^6 \\/ 6 · LEAD KIT$","u","6 / 6 · 리드 장비","6 / 6・リード装備"],["^(\\d+) UNITS · NO FIELD FEE$","u","$1개 부대 · 현장 사용료 없음","$1部隊・現場使用料なし"],["^SERVING IN (\\d+) KITS$","u","$1개 키트에 배치 중","$1キットに配備中"],["^ACTIVE · (\\d+)% COVER$","u","적용 중 · $1% 보장","適用中・$1% 補償"],["^MODERATE · MANAGEABLE · base (\\d+) adjusted for squad, gear & orders$","u","보통 · 관리 가능 · 기본 $1에서 분대·장비·명령 반영","中程度・管理可能・基本$1を分隊・装備・命令で調整"],["^PREPARING (OP-\\d+) — (CT-[A-Z0-9-]+) · (.+)$","u","$1 준비 중 — $2 · $3","$1 準備中 — $2・$3"],["^LINE COMMANDER · ([−-]\\d+) OP RISK$","u","전열 지휘관 · 작전 위험 $1","戦線指揮官・作戦リスク$1"],["^REST · ([−-]\\d+) FAT$","u","휴식 · 피로 $1","休憩・疲労$1"],["^\\+(\\d+) (COMBAT|RECON|MEDICAL|TECH)$","u","+$1 $2","+$1 $2"],["^CQB DRILL · \\+(\\d+) COMBAT · FAT\\+(\\d+)$","u","CQB 훈련 · 전투 +$1 · 피로+$2","CQB訓練・戦闘+$1・疲労+$2"],["^(\\$[\\d,]+) · FAT\\+(\\d+)$","u","$1 · 피로+$2","$1・疲労+$2"],["^2\\+ OPERATIVES$","u","요원 2명 이상","要員2名以上"],["^EXFIL BEFORE (\\d+:\\d+)$","u","$1 이전 철수","$1 までに離脱"],["^EXFIL BONUS · (\\d+)%$","u","철수 보너스 · $1%","離脱ボーナス・$1%"],["^MEDICAL · AFTER (\\d+)% COVER$","u","의료 · $1% 보장 후","医療・$1% 補償後"],["^SUCCESS · NET (\\+?\\$[\\d,]+)$","u","성공 · 순수익 $1","成功・純益 $1"],["^PARTIAL · NET (\\+?\\$[\\d,]+)$","u","부분 성공 · 순수익 $1","部分成功・純益 $1"],["^FAILED · NET ([−+-]?\\$[\\d,]+)$","u","실패 · 순수익 $1","失敗・純益 $1"],["^NET (\\+?\\$[\\d,]+) →$","u","순수익 $1 →","純益 $1 →"],["^Harbor patrol sweep every (\\d+) min$","u","항만 순찰 $1분마다 시행","港湾巡回 $1分ごと"],["^Armed KTA QRF · ETA (\\d+) min$","u","무장 KTA QRF · 도착 $1분","武装KTA QRF・到着$1分"],["^Security boat sweep every (\\d+) min · gaps of (\\d+) min at dock mouth$","u","경비정 $1분마다 순찰 · 부두 입구 $2분간 공백","警備艇$1分ごと巡回・埠頭入口$2分の空白"],["^Last updated (\\d+:\\d+) by (.+)\\. Re-run a scan from the INTEL section before deployment\\.$","u","최종 갱신 $1 · $2. 출격 전에 INTEL 섹션에서 스캔을 다시 실행하세요.","最終更新 $1・$2。出撃前にINTELセクションでスキャンを再実行してください。"],["^If average squad HP drops below (\\d+)%, command auto-extracts the squad\\.$","u","분대 평균 HP가 $1% 아래로 떨어지면 지휘부가 자동 철수시킵니다.","分隊の平均HPが$1%を下回ると、司令部が自動で分隊を離脱させます。"],["^H\\. MIN hit during patrol contact — (−\\d+) HP \\((\\d+)\\/(\\d+)\\)\\.$","u","H. MIN, 순찰 접촉 중 피격 — HP $1 ($2/$3).","H. MIN、巡回接触中に被弾 — HP $1 ($2/$3)。"],["^Harbor patrol sweeps the dock mouth — squad pinned for (\\d+) seconds\\. Squad returns suppressive fire and holds ground\\.$","u","항만 순찰대가 부두 입구를 쓸어버립니다 — 분대가 $1초간 묶였습니다. 분대는 제압 사격으로 응사하며 자리를 지킵니다.","港湾巡回が埠頭入口を制圧——分隊は$1秒間釘付け。分隊は制圧射撃で応射し陣地を維持します。"],["^SIMULATION RUNNING · (\\d+)s PER STAGE AT 1× · SPEED IN PANEL HEADER$","u","시뮬레이션 실행 중 · 1×에서 단계당 $1초 · 속도는 패널 헤더","シミュレーション実行中・1×で1ステージ$1秒・速度はパネルヘッダー"],["^STAGE (\\d+) — (.+) · (.+)$","u","스테이지 $1 — $2 · $3","ステージ $1 — $2・$3"],["^STAGE (\\d+) · T-(\\d+)s$","u","스테이지 $1 · T-$2초","ステージ $1・T-$2秒"],["^([A-Z0-9 ]+) · (\\$ ?[\\d,]+)$","u","$1 · $2","$1・$2"],["^ACTIVE (OP-\\d+) · (CT-[A-Z0-9-]+)$","u","진행 중 $1 · $2","実行中 $1・$2"],["^USE MEDKIT \\((\\d+)\\)$","u","구급 키트 사용 ($1)","救急キット使用 ($1)"],["^PRIMARY SKILL \\+(\\d+)$","u","주 능력 +$1","主能力+$1"],["^STEALTH ([+−-]\\d+) · CARRY ([+−-]\\d+)$","u","은밀 $1 · 운반 $2","隠密$1・運搬$2"],["^Next: \\+(\\d+) POWER · COMBAT \\+(\\d+) \\((\\d+) parts \\+ (\\$ ?[\\d,]+)\\)\\.$","u","다음: 화력 +$1 · 전투 +$2 (부품 $3 + $4).","次: 火力+$1・戦闘+$2 (部品$3 + $4)。"],["^(\\d+) LISTINGS · (\\d+) SUPPLIERS$","u","매물 $1 · 공급처 $2","出品$1・供給元$2"],["^SUPPLY NETWORK · (\\d+) FACTIONS · FUNDS (\\$ ?[\\d,]+)$","u","공급망 · 세력 $1 · 자금 $2","供給網・勢力$1・資金$2"],["^\\+(\\d+)% PREMIUM vs BASE$","u","기본가 대비 +$1%","基準比 +$1%"],["^Standing discount (−[\\d.]+%) applied to buy price\\.$","u","신뢰도 할인 $1이 구매가에 적용됩니다.","信用割引$1が購入価格に適用されます。"],["^(\\d+) MARKET TRADES THIS SESSION$","u","이번 세션 거래 $1건","今回のセッション取引$1件"],["^(\\d+) \\/ (\\d+) UNLOCKED · ([A-Z]{2}) (.+)$","u","해금 $1 / $2 · $3 $4","解禁 $1 / $2・$3 $4"],["^(MEDIUM|LOW|HIGH|EXTREME) (\\d+)$","u","$1 $2","$1 $2"],["^MEDICAL · (OP-\\d+) \\(uncovered\\)$","u","의료 · $1 (미보장)","医療・$1 (未補償)"],["^(OP-\\d+) · (.+) · (.+)$","u","$1 · $2 · $3","$1・$2・$3"],["^Reach total HQ facility level (\\d+) — (\\d+) \\/ (\\d+) LV$","u","HQ 시설 총 레벨 $1 달성 — $2 / $3 LV","HQ施設合計レベル$1に到達 — $2 / $3 LV"],["^(\\d+) FACTIONS · BEST TRUSTED (\\d+)$","u","세력 $1 · 최고 신뢰 $2","勢力$1・最高信用$2"],["^trade standing \\+(\\d+)$","u","거래 신뢰 +$1","取引信用 +$1"],["^OPEN (\\$ ?[\\d,]+)$","u","시작 $1","開始 $1"],["^(\\d+) ENTRIES · NEWEST FIRST$","u","$1건 · 최신순","$1件・新しい順"],["^Daily upkeep · Day (\\d+)$","u","일일 유지비 · $1일차","日次維持費・$1日目"],["^Scan cost now (\\$ ?[\\d,]+) · risk cut (−\\d+) · treatment ×([\\d.]+) · trade standing \\+(\\d+)\\.$","u","스캔 비용 $1 · 위험 감소 $2 · 치료 ×$3 · 거래 신뢰 +$4.","スキャン費用$1・リスク軽減$2・治療×$3・取引信用+$4。"],["^(OP-\\d+) · (.+)$","u","$1 · $2","$1・$2"],["^([A-Z ]+) · D(\\d+) · (\\d{2}:\\d{2}) · ([A-Z]{2})$","u","$1 · D$2 · $3 · $4","$1・D$2・$3・$4"],["^(\\d+) EVENTS · DAY (\\d+) (\\d{2}:\\d{2})$","u","이벤트 $1건 · $2일차 $3","イベント$1件・$2日目 $3"],["^(\\d+) RECORDS? · (\\d+)% SUCCESS · NET ([+−-]\\$[\\d,]+)$","u","기록 $1 · 성공률 $2% · 순수익 $3","記録$1・成功率$2%・純益$3"],["^(.+) · DAY (\\d+) (\\d{2}:\\d{2})$","u","$1 · $2일차 $3","$1・$2日目 $3"],["^AFTER ACTION REPORT · (OP-\\d+)$","u","전후 보고서 · $1","事後報告書・$1"],["^AAR EVENT LOG · (\\d+) ENTRIES$","u","AAR 이벤트 로그 · $1건","AARイベントログ・$1件"],["^(\\d+)% COMPLETE$","u","$1% 완료","$1% 完了"],["^(\\d+) regions · (\\d+) factions · (\\d+) world documents$","u","지역 $1 · 세력 $2 · 세계 문서 $3","地域$1・勢力$2・世界文書$3"],["^(\\d+) \\/ (\\d+) IN STOCK$","u","$1 / $2 재고","$1 / $2 在庫"],["^(\\d+) OPS · (\\d+)% SUCCESS$","u","작전 $1 · 성공 $2%","作戦$1・成功$2%"],["^REPLAY (\\d+)$","u","재도전 $1","再挑戦 $1"],["^TIER (I+) \\/ (III)$","u","티어 $1 / $2","ティア $1 / $2"],["^(.+) · WEAPONS$","u","$1 · 무기","$1・武器"],["^WEAPONS · (MK I+)$","u","무기 · $1","武器・$1"],["^(RECOVERY|EXTRACTION|RECON) · (.+)$","u","$1 · $2","$1・$2"],["^REGIONS · ([A-Z]{2})$","u","지역 · $1","地域・$1"],["^OP-(\\d+) · (.+)$","u","OP-$1 · $2","OP-$1・$2"],["^(\\d+) \\/ (\\d+) CONTRACT$","u","$1 / $2 계약","$1 / $2 契約"],["^Complete a contract on the 02 board — (\\d+) \\/ (\\d+) CONTRACT$","u","02 게시판에서 계약 완료 — $1 / $2 계약","02ボードで契約完了 — $1 / $2 契約"],["^FUNDS \\$ ([0-9,]+) · UPKEEP \\$([0-9,]+)\\/DAY$","u","자금 $ $1 · 유지비 $$2/일","資金 $ $1・維持費 $$2/日"],["^(.+) ·$","u","$1 ·","$1・"],["^(OP-\\d+) (SUCCESS|PARTIAL|FAILED) — net ([+−-]?\\$[0-9,]+)$","u","$1 $2 · 순수익 $3","$1 $2 純益 $3"],["^(OP-\\d+) (SUCCESS|PARTIAL|FAILED) · (.+) · net ([+−-]?\\$[0-9,]+)\\.$","u","$1 $2 · $3 · 순수익 $4.","$1 $2・$3・純益 $4。"],["^Squad return — all operatives fit for duty$","u","분대 복귀 — 전 요원 근무 적합","分隊帰還 — 全要員 勤務可能"],["^Squad return — (.+)$","u","분대 복귀 — $1","分隊帰還 — $1"],["^([A-Z]\\. [A-Z]+) (treated|injured|resting|healthy)(, .*)?$","u","$1 $2$3","$1 $2$3"],["^Salvage logged — ([0-9]+) items? to INVENTORY$","u","고철 기록 · $1개 → INVENTORY","廃品$1個 → INVENTORY"],["^Insurance — (\\d+)% medical cover$","u","보험 — 의료비 $1% 보장","保険 — 医療費$1%補償"],["^Operation slot freed — ([0-9]+)/([0-9]+) active ops$","u","작전 슬롯 해제 — 활성 $1/$2","作戦枠解放 — 稼働 $1/$2"],["^([A-Z]{2,10}) · (.+)$","u","$1 · $2","$1・$2"]]);

  /* proper-noun transliteration applied to translated sentences when proper-noun lock is OFF */
  var PROPER = {"ko":[["Karsk Transitional Authority","카르스크 과도정부"],["Sable Meridian Logistics","세이블 메리디언 로지스틱스"],["Orison Relief & Monitoring Mission","오리슨 구호·감시단"],["Vesper Security Group","베스퍼 시큐리티 그룹"],["Greyhook Network","그레이훅 네트워크"],["Karsk Civic Defense League","카르스크 시민방위연맹"],["KARSK TRANSITIONAL AUTHORITY","카르스크 과도정부"],["SABLE MERIDIAN LOGISTICS","세이블 메리디언 로지스틱스"],["ORISON RELIEF & MONITORING MISSION","오리슨 구호·감시단"],["VESPER SECURITY GROUP","베스퍼 시큐리티 그룹"],["GREYHOOK NETWORK","그레이훅 네트워크"],["KARSK CIVIC DEFENSE LEAGUE","카르스크 시민방위연맹"],["Karsk Corridor","카르스크 회랑"],["KARSK CORRIDOR","카르스크 회랑"],["Port Karsk","포트 카르스크"],["PORT KARSK","포트 카르스크"],["Iron Mile","아이언 마일"],["IRON MILE","아이언 마일"],["Low District","로우 디스트릭트"],["LOW DISTRICT","로우 디스트릭트"],["North Relay","노스 릴레이"],["NORTH RELAY","노스 릴레이"],["Red Basin","레드 베이신"],["RED BASIN","레드 베이신"],["BLACKLINE","블랙라인"],["Karsk","카르스크"],["KARSK","카르스크"]],"ja":[["Karsk Transitional Authority","カルスク暫定政府"],["Sable Meridian Logistics","セーブル・メリディアン・ロジスティクス"],["Orison Relief & Monitoring Mission","オリソン救援・監視団"],["Vesper Security Group","ヴェスパー・セキュリティ・グループ"],["Greyhook Network","グレイフック・ネットワーク"],["Karsk Civic Defense League","カルスク市民防衛同盟"],["KARSK TRANSITIONAL AUTHORITY","カルスク暫定政府"],["SABLE MERIDIAN LOGISTICS","セーブル・メリディアン・ロジスティクス"],["ORISON RELIEF & MONITORING MISSION","オリソン救援・監視団"],["VESPER SECURITY GROUP","ヴェスパー・セキュリティ・グループ"],["GREYHOOK NETWORK","グレイフック・ネットワーク"],["KARSK CIVIC DEFENSE LEAGUE","カルスク市民防衛同盟"],["Karsk Corridor","カルスク回廊"],["KARSK CORRIDOR","カルスク回廊"],["Port Karsk","ポート・カルスク"],["PORT KARSK","ポート・カルスク"],["Iron Mile","アイアンマイル"],["IRON MILE","アイアンマイル"],["Low District","ロウ・ディストリクト"],["LOW DISTRICT","ロウ・ディストリクト"],["North Relay","ノース・リレー"],["NORTH RELAY","ノース・リレー"],["Red Basin","レッド・ベイスン"],["RED BASIN","レッド・ベイスン"],["BLACKLINE","ブラックライン"],["Karsk","カルスク"],["KARSK","カルスク"]]};

  var EMPTY_TERMS = {
    en: 'No custom terms yet — add an original term and its display text above.',
    ko: '등록된 사용자 용어가 없습니다. 위에서 원본 용어와 표시 번역을 추가하세요.',
    ja: 'カスタム用語はまだありません。上で元の用語と表示訳を追加してください。'
  };

  /* ── state ─────────────────────────────────────────────── */
  var state = { mode: 'en', keepProperNouns: true, customTerms: [] };
  var currentLang = 'en';
  var applying = false;
  var observer = null;

  var textOrig = new WeakMap();   /* Text → original string */
  var textLast = new WeakMap();   /* Text → last value this layer wrote */
  var attrOrig = new WeakMap();   /* Element → {attr: original} */
  var attrLast = new WeakMap();   /* Element → {attr: last written} */

  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function collapse(s) { return String(s).replace(/\s+/g, ' ').trim(); }

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var d = JSON.parse(raw);
      if (!d || typeof d !== 'object') return;
      if (typeof d.mode === 'string' && MODES[d.mode]) state.mode = d.mode;
      if (typeof d.keepProperNouns === 'boolean') state.keepProperNouns = d.keepProperNouns;
      if (Array.isArray(d.customTerms)) {
        var out = [];
        for (var i = 0; i < d.customTerms.length && out.length < MAX_TERMS; i++) {
          var t = d.customTerms[i];
          if (!t || typeof t.from !== 'string' || typeof t.to !== 'string') continue;
          var from = collapse(t.from).slice(0, 60), to = collapse(t.to).slice(0, 80);
          if (!from || !to) continue;
          if (out.some(function (x) { return x.from.toLowerCase() === from.toLowerCase(); })) continue;
          out.push({ from: from, to: to });
        }
        state.customTerms = out;
      }
    } catch (err) { /* corrupt storage → keep defaults */ }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        v: VERSION, mode: state.mode, keepProperNouns: state.keepProperNouns, customTerms: state.customTerms
      }));
    } catch (err) { /* storage unavailable — session-only */ }
  }

  function detectLang() {
    var loc = '';
    try { loc = (navigator.languages && navigator.languages[0]) || navigator.language || ''; } catch (err) {}
    loc = String(loc).toLowerCase();
    if (loc.indexOf('ko') === 0) return 'ko';
    if (loc.indexOf('ja') === 0) return 'ja';
    return 'en';
  }

  function resolveLang() {
    if (state.mode === 'auto') return detectLang();
    return state.mode;
  }

  /* ── translation core ──────────────────────────────────── */
  function dictEntryCI(key) {
    if (own(DICT, key)) return DICT[key];
    var low = key.toLowerCase();
    for (var k in DICT) {
      if (own(DICT, k) && k.toLowerCase() === low) return DICT[k];
    }
    return null;
  }

  function exactCustom(core) {
    var low = core.toLowerCase();
    for (var i = 0; i < state.customTerms.length; i++) {
      if (state.customTerms[i].from.toLowerCase() === low) return state.customTerms[i].to;
    }
    return null;
  }

  function localizeProper(text, lang) {
    var list = PROPER[lang] || [];
    var out = text;
    for (var i = 0; i < list.length; i++) {
      var from = list[i][0], to = list[i][1];
      var re = new RegExp('(^|[^A-Za-z0-9_])' + from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z0-9_])', 'g');
      out = out.replace(re, function (m, pre) { return pre + to; });
    }
    return out;
  }

  function translateCapture(g) {
    if (g == null) return '';
    var k = collapse(g);
    if (!k) return g;
    if (own(DICT, k)) {
      var e = DICT[k];
      if ((e[2] & FLAG_PROPER) && state.keepProperNouns) return k;
      return currentLang === 'ko' ? e[0] : e[1];
    }
    return g;
  }

  function lookupBase(core, lang) {
    if (own(DICT, core)) {
      var e = DICT[core];
      if ((e[2] & FLAG_PROPER) && state.keepProperNouns) return core;
      return lang === 'ko' ? e[0] : e[1];
    }
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i];
      var mm = r.re.exec(core);
      if (mm) {
        var caps = mm.slice(1);
        var tpl = (lang === 'ko' ? r.ko : r.ja);
        return tpl.replace(/\$(\d)/g, function (m, d) {
          var idx = parseInt(d, 10) - 1;
          return idx >= 0 && idx < caps.length ? translateCapture(caps[idx]) : m;
        });
      }
    }
    return core;
  }

  function isWordChar(ch) { return /[A-Za-z0-9]/.test(ch); }

  function replaceWordCI(text, from, to) {
    if (!from) return text;
    var esc = from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var re = new RegExp('(^|[^A-Za-z0-9_])' + esc + '(?![A-Za-z0-9_])', 'gi');
    return text.replace(re, function (m, pre) { return pre + to; });
  }

  function replaceToken(text, token, to) {
    if (!token) return text;
    var esc = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var re = new RegExp('(^|[^A-Za-z0-9\\u3131-\\u318E\\uAC00-\\uD7A3\\u3040-\\u30FF\\u4E00-\\u9FFF])' + esc +
                        '(?![A-Za-z0-9\\u3131-\\u318E\\uAC00-\\uD7A3\\u3040-\\u30FF\\u4E00-\\u9FFF])', 'g');
    return text.replace(re, function (m, pre) { return pre + to; });
  }

  function applyCustom(text, lang) {
    if (!state.customTerms.length) return text;
    var out = text;
    for (var i = 0; i < state.customTerms.length; i++) {
      var c = state.customTerms[i];
      /* 1) literal original term still present in the output */
      out = replaceWordCI(out, c.from, c.to);
      /* 2) default dictionary translation of that term → user override */
      var d = dictEntryCI(c.from);
      if (d) {
        var dt = lang === 'ko' ? d[0] : d[1];
        if (dt && dt.toLowerCase() !== c.from.toLowerCase() && dt !== c.to) out = replaceToken(out, dt, c.to);
      }
    }
    return out;
  }

  function translateCore(core, lang) {
    if (!core) return core;
    if (lang === 'en') return core;
    var c = exactCustom(core);
    if (c !== null) return c;
    var out = lookupBase(core, lang);
    if (out !== core) {
      if (!state.keepProperNouns) out = localizeProper(out, lang);
      out = applyCustom(out, lang);
    } else {
      out = applyCustom(out, lang);
    }
    return out;
  }

  /* translate a raw string, preserving surrounding whitespace */
  function translateRaw(raw) {
    if (raw == null) return raw;
    var lang = currentLang;
    if (lang === 'en') return raw;
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(raw);
    if (!m) return raw;
    var core = m[2];
    if (!core) return raw;
    var norm = collapse(core);
    if (!norm) return raw;
    var out = translateCore(norm, lang);
    if (out === norm) return raw;
    return m[1] + out + m[3];
  }

  /* ── DOM application ───────────────────────────────────── */
  function eligible(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.namespaceURI && el.namespaceURI !== 'http://www.w3.org/1999/xhtml') return false;
    var tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA' || tag === 'CODE' || tag === 'PRE') return false;
    if (el.closest && el.closest('[data-i18n-ignore]')) return false;
    if (el.isContentEditable) return false;
    return true;
  }

  function applyTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    var parent = node.parentElement;
    if (!parent || !eligible(parent)) return;
    var cur = node.nodeValue;
    if (!cur || !cur.trim()) return;
    var orig = textOrig.get(node);
    var last = textLast.get(node);
    if (orig === undefined || cur !== last) { orig = cur; textOrig.set(node, orig); }
    var next = translateRaw(orig);
    if (next !== cur) { textLast.set(node, next); node.nodeValue = next; }
  }

  function applyAttrs(el) {
    if (!eligible(el)) return;
    var map = attrOrig.get(el), lastMap = attrLast.get(el);
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      var cur = el.getAttribute(a);
      if (cur === null || cur === '') continue;
      if (!map) { map = {}; attrOrig.set(el, map); }
      if (!lastMap) { lastMap = {}; attrLast.set(el, lastMap); }
      var o = map[a];
      if (o === undefined || cur !== lastMap[a]) { o = cur; map[a] = o; }
      var next = translateRaw(o);
      if (next !== cur) { lastMap[a] = next; el.setAttribute(a, next); }
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { applyTextNode(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1 && !eligible(root)) {
      return;
    }
    var stack = [root];
    var nodes = [];
    while (stack.length) {
      var n = stack.pop();
      if (n.nodeType === 1) {
        if (n !== root && !eligible(n)) continue;
        if (n !== root) applyAttrs(n);
        for (var c = n.firstChild; c; c = c.nextSibling) {
          if (c.nodeType === 1) stack.push(c);
          else if (c.nodeType === 3) nodes.push(c);
        }
      }
    }
    if (root.nodeType === 1 && root !== document.documentElement && root !== document.body && root.tagName !== 'HEAD') applyAttrs(root);
    /* document.head/title: title element is eligible (TAG TITLE) */
    if (root.nodeType === 1 && root.tagName === 'TITLE') applyTextNode(root.firstChild);
    for (var i = 0; i < nodes.length; i++) applyTextNode(nodes[i]);
  }

  function applyAll() {
    if (applying) return;
    applying = true;
    try {
      var root = document.documentElement;
      var all = root.querySelectorAll ? root.querySelectorAll('*') : [];
      /* text nodes */
      var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      var n, texts = [];
      while ((n = tw.nextNode())) texts.push(n);
      for (var i = 0; i < texts.length; i++) applyTextNode(texts[i]);
      /* attribute carriers */
      for (var j = 0; j < all.length; j++) {
        var el = all[j];
        for (var k = 0; k < ATTRS.length; k++) {
          if (el.hasAttribute && el.hasAttribute(ATTRS[k])) { applyAttrs(el); break; }
        }
      }
    } finally {
      if (observer) { try { observer.takeRecords(); } catch (err) {} }
      applying = false;
    }
  }

  function onMutations(muts) {
    if (applying || currentLang === 'en') return;
    applying = true;
    try {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'characterData') { applyTextNode(m.target); }
        else if (m.type === 'childList') {
          for (var j = 0; j < m.addedNodes.length; j++) {
            var a = m.addedNodes[j];
            if (a.nodeType === 3) applyTextNode(a);
            else if (a.nodeType === 1) walk(a);
          }
        } else if (m.type === 'attributes') { applyAttrs(m.target); }
      }
    } finally {
      if (observer) { try { observer.takeRecords(); } catch (err) {} }
      applying = false;
    }
  }

  /* ── UI ────────────────────────────────────────────────── */
  function chipText() {
    return currentLang.toUpperCase();
  }

  function updateUI() {
    var chips = document.querySelectorAll('.lang-chip');
    for (var i = 0; i < chips.length; i++) {
      var t = chips[i].querySelector('.lang-chip-t');
      if (t) t.textContent = chipText();
      chips[i].setAttribute('data-lang', currentLang);
      chips[i].classList.toggle('is-auto', state.mode === 'auto');
      chips[i].classList.toggle('is-localized', currentLang !== 'en');
    }
    var btns = document.querySelectorAll('.lang-btn[data-lang-mode]');
    for (var j = 0; j < btns.length; j++) {
      var on = btns[j].getAttribute('data-lang-mode') === state.mode;
      btns[j].classList.toggle('is-active', on);
      btns[j].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    var chk = document.getElementById('langKeepProper');
    if (chk) chk.checked = !!state.keepProperNouns;
    var st = document.getElementById('langStatus');
    if (st) {
      st.textContent = state.mode === 'auto'
        ? ('AUTO → ' + currentLang.toUpperCase())
        : currentLang.toUpperCase();
    }
    var cnt = document.getElementById('glCount');
    if (cnt) cnt.textContent = String(state.customTerms.length);
    renderGlossary();
  }

  function renderGlossary() {
    var ul = document.getElementById('glList');
    if (!ul) return;
    while (ul.firstChild) ul.removeChild(ul.firstChild);
    if (!state.customTerms.length) {
      var li = document.createElement('li');
      li.className = 'gl-empty';
      li.textContent = EMPTY_TERMS[currentLang] || EMPTY_TERMS.en;
      ul.appendChild(li);
      return;
    }
    state.customTerms.forEach(function (term, idx) {
      var row = document.createElement('li');
      row.className = 'gl-item';
      var from = document.createElement('span'); from.className = 'gl-from'; from.textContent = term.from;
      var arrow = document.createElement('span'); arrow.className = 'gl-arrow'; arrow.textContent = '→'; arrow.setAttribute('aria-hidden', 'true');
      var to = document.createElement('span'); to.className = 'gl-to'; to.textContent = term.to;
      var rm = document.createElement('button');
      rm.type = 'button'; rm.className = 'gl-rm'; rm.setAttribute('data-gl-remove', String(idx));
      rm.setAttribute('aria-label', 'Remove custom term ' + term.from);
      rm.setAttribute('title', 'Remove');
      rm.textContent = '×';
      row.appendChild(from); row.appendChild(arrow); row.appendChild(to); row.appendChild(rm);
      ul.appendChild(row);
    });
  }

  function focusLanguageSection() {
    var menu = document.getElementById('saveMenu');
    if (!menu) return;
    var sec = document.getElementById('langSection') || menu;
    sec.classList.remove('is-focus');
    /* force a reflow so the highlight animation restarts */
    try { void sec.offsetWidth; } catch (err) {}
    sec.classList.add('is-focus');
    try { if (sec.scrollIntoView) sec.scrollIntoView({ block: 'nearest' }); } catch (err) {}
  }

  function setMode(mode) {
    if (!MODES[mode]) return false;
    state.mode = mode;
    saveState();
    refresh('mode');
    return true;
  }

  function setKeepProperNouns(on) {
    state.keepProperNouns = !!on;
    saveState();
    refresh('proper');
  }

  function addTerm(from, to) {
    var f = collapse(from || '').slice(0, 60), t = collapse(to || '').slice(0, 80);
    if (!f || !t) return { ok: false, reason: 'empty' };
    var low = f.toLowerCase();
    var found = -1;
    for (var i = 0; i < state.customTerms.length; i++) {
      if (state.customTerms[i].from.toLowerCase() === low) { found = i; break; }
    }
    if (found >= 0) state.customTerms[found] = { from: f, to: t };
    else {
      if (state.customTerms.length >= MAX_TERMS) return { ok: false, reason: 'limit' };
      state.customTerms.push({ from: f, to: t });
    }
    saveState();
    refresh('terms');
    return { ok: true, replaced: found >= 0 };
  }

  function removeTerm(idx) {
    if (idx < 0 || idx >= state.customTerms.length) return false;
    state.customTerms.splice(idx, 1);
    saveState();
    refresh('terms');
    return true;
  }

  function resetTerms() {
    state.customTerms = [];
    saveState();
    refresh('terms');
  }

  function refresh() {
    currentLang = resolveLang();
    try { document.documentElement.setAttribute('lang', currentLang); } catch (err) {}
    applyAll();
    updateUI();
  }

  /* ── wiring ────────────────────────────────────────────── */
  function bind() {
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      /* language chip (topbar on desktop, drawer on mobile) → open settings at the language section */
      var chip = t.closest('.lang-chip');
      if (chip) {
        var menu = document.getElementById('saveMenu');
        var open = !!(menu && menu.classList.contains('is-open'));
        if (!open) {
          if (window.BLACKLINE && typeof window.BLACKLINE.toggleSaveMenu === 'function') window.BLACKLINE.toggleSaveMenu();
          else if (menu) menu.classList.add('is-open');
        }
        focusLanguageSection();
        return;
      }
      var btn = t.closest('.lang-btn[data-lang-mode]');
      if (btn) { setMode(btn.getAttribute('data-lang-mode')); return; }
      var rm = t.closest('[data-gl-remove]');
      if (rm) { removeTerm(parseInt(rm.getAttribute('data-gl-remove'), 10) || 0); return; }
      if (t.closest('#glReset')) { resetTerms(); return; }
    });

    document.addEventListener('change', function (e) {
      var t = e.target;
      if (t && t.id === 'langKeepProper') setKeepProperNouns(t.checked);
    });

    document.addEventListener('submit', function (e) {
      var t = e.target;
      if (!t || t.id !== 'glForm') return;
      e.preventDefault();
      var fromEl = document.getElementById('glFrom'), toEl = document.getElementById('glTo');
      var res = addTerm(fromEl ? fromEl.value : '', toEl ? toEl.value : '');
      if (res.ok) {
        if (fromEl) fromEl.value = '';
        if (toEl) toEl.value = '';
        if (fromEl) fromEl.focus();
      } else if (fromEl) {
        fromEl.focus();
      }
    });
  }

  /* ── boot ──────────────────────────────────────────────── */
  loadState();
  currentLang = resolveLang();
  try { document.documentElement.setAttribute('lang', currentLang); } catch (err) {}
  if (document.body && window.MutationObserver) {
    observer = new MutationObserver(onMutations);
    observer.observe(document.documentElement, {
      subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS
    });
  }
  bind();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refresh);
  else refresh();

  window.BLACKLINE_I18N = {
    STORAGE_KEY: STORAGE_KEY,
    get state() { return JSON.parse(JSON.stringify(state)); },
    get lang() { return currentLang; },
    get mode() { return state.mode; },
    detectLang: detectLang,
    resolveLang: resolveLang,
    setMode: setMode,
    setKeepProperNouns: setKeepProperNouns,
    addTerm: addTerm,
    removeTerm: removeTerm,
    resetTerms: resetTerms,
    t: translateRaw,
    applyAll: applyAll,
    refresh: refresh,
    openLanguageSettings: function () {
      var menu = document.getElementById('saveMenu');
      if (menu && !menu.classList.contains('is-open')) {
        if (window.BLACKLINE && typeof window.BLACKLINE.toggleSaveMenu === 'function') window.BLACKLINE.toggleSaveMenu();
        else menu.classList.add('is-open');
      }
      focusLanguageSection();
    }
  };
})();
