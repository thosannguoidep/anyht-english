window.App = {
  state: {
    activeTab: "dashboard",
    activeUnit: "unit1",
    activeStep: "step1_vocab",
    practiceSubPart: "part1",
    vocabFilter: "ALL",
    vocabStatusFilter: "ALL",
    searchQuery: "",
    espVocabSearch: "",
    roadmapVocabSearch: "",
    selectedComponent: "cpu",
    mobileSidebarOpen: false,
    desktopSidebarCollapsed: false,
    jpSidebarExpanded: false,
    sidebarCloudExpanded: false,

    // Lộ trình 48 Ngày
    activeRoadmapPhase: "phase1",
    activeRoadmapDay: 1,
    activeRoadmapSubTab: "vocab_parts",
    activeDayVocabPartIdx: 0,
    activeDayGrammarPartIdx: 0,
    activeDayTypingScope: "ALL",
    completedRoadmapDays: {},
    roadmapBestScores: {},
    roadmapQuizAnswers: {},
    roadmapTestInputs: {},
    roadmapTestChoices: {},
    roadmapTestSubmitted: {},

    // Người dùng & SRS
    user: { ...window.CoreData.user },
    srsCards: [],
    srsUnitFilter: "ALL",
    srsIndex: 0,
    srsFlipped: false,
    srsSessionReviewed: 0,

    // Luyện gõ từ vựng
    typingInputs: {},
    typingChecked: {},
    typingHintShown: {},
    typingFocusedKey: null,
    typingMode: "SINGLE",
    typingCursor: 0,
    typingShuffledOrder: {},
    typingFinished: {},

    // Bài tập CNTT & Khóa Key API
    mcqAnswers: {},
    clozeAnswers: {},
    matchingAnswers: {},
    translationResults: {},
    keyGateInput: "",
    keyGateError: "",
    keyGateSubmitting: false,
    publicConfig: {
      showArchivedTacn1: false,
      isAdminViewer: false
    }
  },

  isArchivedTacn1Visible() {
    return Boolean(this.state.publicConfig && this.state.publicConfig.showArchivedTacn1);
  },

  async fetchPublicConfig() {
    try {
      if (typeof fetch !== "function") return;
      const res = await fetch("/api/public-config", { credentials: "same-origin", cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.config) {
        const nextVisible = Boolean(data.config.showArchivedTacn1);
        const nextAdmin = Boolean(data.config.isAdminViewer);
        const prevVisible = this.isArchivedTacn1Visible();
        const prevAdmin = Boolean(this.state.publicConfig && this.state.publicConfig.isAdminViewer);
        this.state.publicConfig.showArchivedTacn1 = nextVisible;
        this.state.publicConfig.isAdminViewer = nextAdmin;
        if (nextVisible !== prevVisible || nextAdmin !== prevAdmin) {
          if (!nextVisible && ["archive", "it_esp", "tacn1_final"].includes(this.state.activeTab)) {
            this.state.activeTab = "dashboard";
          }
          this.updateSidebarStats();
          this.render();
        } else {
          this.updateSidebarStats();
        }
      }
    } catch (e) {}
  },

  getScopedStudyKey(baseKey, authUserOverride) {
    const u = authUserOverride !== undefined ? authUserOverride : this.getAuthenticatedUser?.();
    return u && u.id ? `${baseKey}_${u.id}` : "";
  },

  loadUserStudyProgress(authUserOverride) {
    const u = authUserOverride !== undefined ? authUserOverride : this.getAuthenticatedUser?.();
    if (!u || !u.id) {
      this.state.completedRoadmapDays = {};
      this.state.roadmapBestScores = {};
      this.state.audioBestScores = {};
      this.state.srsCards = [...window.CoreData.initialSrsCards];
      return;
    }

    const doneKey = `anyht_roadmap48_done_${u.id}`;
    const scoreKey = `anyht_roadmap48_scores_${u.id}`;
    const audioKey = `anyht_roadmap48_audio_scores_${u.id}`;
    const srsKey = `anyht_english_srs_${u.id}`;

    // Di chuyển 1 lần dữ liệu cục bộ cũ cho tài khoản đầu tiên đăng nhập trên trình duyệt này
    try {
      const claimedBy = localStorage.getItem("anyht_legacy_core_claimed_by");
      if (!claimedBy || claimedBy === u.id) {
        let migratedAny = false;
        if (!localStorage.getItem(doneKey) && localStorage.getItem("anyht_roadmap48_done")) {
          localStorage.setItem(doneKey, localStorage.getItem("anyht_roadmap48_done"));
          migratedAny = true;
        }
        if (!localStorage.getItem(scoreKey) && localStorage.getItem("anyht_roadmap48_scores")) {
          localStorage.setItem(scoreKey, localStorage.getItem("anyht_roadmap48_scores"));
          migratedAny = true;
        }
        if (!localStorage.getItem(audioKey) && localStorage.getItem("anyht_roadmap48_audio_scores")) {
          localStorage.setItem(audioKey, localStorage.getItem("anyht_roadmap48_audio_scores"));
          migratedAny = true;
        }
        const legacySrs = localStorage.getItem("anyht_english_srs") || localStorage.getItem("lingopro_srs");
        if (!localStorage.getItem(srsKey) && legacySrs) {
          localStorage.setItem(srsKey, legacySrs);
          migratedAny = true;
        }
        if (migratedAny) {
          localStorage.setItem("anyht_legacy_core_claimed_by", u.id);
        }
      }
    } catch (e) {}

    const cloudProg = (u.learningStats && u.learningStats.studyProgress) || {};
    const cloudRm = cloudProg.roadmap48 || {};

    let localDone = {};
    let localScores = {};
    let localAudio = {};
    let localSrs = null;

    try { localDone = JSON.parse(localStorage.getItem(doneKey) || "{}") || {}; } catch (e) {}
    try { localScores = JSON.parse(localStorage.getItem(scoreKey) || "{}") || {}; } catch (e) {}
    try { localAudio = JSON.parse(localStorage.getItem(audioKey) || "{}") || {}; } catch (e) {}
    try {
      const rawSrs = localStorage.getItem(srsKey);
      if (rawSrs) {
        const parsed = JSON.parse(rawSrs);
        if (Array.isArray(parsed)) localSrs = parsed;
      }
    } catch (e) {}

    const mergedDone = {};
    Object.keys(cloudRm.completedDays || {}).forEach(k => { if (cloudRm.completedDays[k]) mergedDone[k] = true; });
    Object.keys(localDone).forEach(k => { if (localDone[k]) mergedDone[k] = true; });

    const mergeMax = (a, b) => {
      const out = {};
      Object.keys(a || {}).forEach(k => { const v = Number(a[k]) || 0; if (v > 0) out[k] = v; });
      Object.keys(b || {}).forEach(k => { const v = Number(b[k]) || 0; if (v > (out[k] || 0)) out[k] = v; });
      return out;
    };

    this.state.completedRoadmapDays = mergedDone;
    this.state.roadmapBestScores = mergeMax(cloudRm.bestScores, localScores);
    this.state.audioBestScores = mergeMax(cloudRm.audioScores, localAudio);

    if (Array.isArray(localSrs) && localSrs.length > 0) {
      if (Array.isArray(cloudProg.srsCards) && cloudProg.srsCards.length > localSrs.length) {
        const seen = new Set(localSrs.map(c => String(c.word || "").trim().toLowerCase()));
        const combined = [...localSrs];
        cloudProg.srsCards.forEach(c => {
          const w = String((c && c.word) || "").trim().toLowerCase();
          if (w && !seen.has(w)) {
            seen.add(w);
            combined.push(c);
          }
        });
        this.state.srsCards = combined.slice(0, 1500);
      } else {
        this.state.srsCards = localSrs;
      }
    } else if (Array.isArray(cloudProg.srsCards) && cloudProg.srsCards.length > 0) {
      this.state.srsCards = cloudProg.srsCards.slice(0, 1500);
    } else {
      this.state.srsCards = [...window.CoreData.initialSrsCards];
    }

    try {
      localStorage.setItem(doneKey, JSON.stringify(this.state.completedRoadmapDays));
      localStorage.setItem(scoreKey, JSON.stringify(this.state.roadmapBestScores));
      localStorage.setItem(audioKey, JSON.stringify(this.state.audioBestScores));
      localStorage.setItem(srsKey, JSON.stringify(this.state.srsCards));
    } catch (e) {}
  },

  init() {
    const authUser = this.getAuthenticatedUser();
    this.loadUserStudyProgress(authUser);
    this.loadAttendanceState(authUser);
    this.loadJpProgress?.(authUser);
    this.loadMistakeBank?.();

    // Tự động chọn ngày đang học tiếp theo trên Lộ trình 48 Ngày
    const nextDay = this.getNextRecommendedRoadmapDay();
    this.state.activeRoadmapDay = nextDay;
    const rm = window.Roadmap48Data;
    const dayObj = (rm?.days || []).find(d => d.day === nextDay);
    if (dayObj) {
      this.state.activeRoadmapPhase = dayObj.phaseId;
    }

    ["unit1", "unit2", "unit3", "unit4", "unit5", "unit6", "unit7", "unit8", "revision"].forEach(uid => {
      this.ensureShuffledOrder(uid);
    });
    this.ensureShuffledOrder(`day${nextDay}`);

    try {
      this.state.desktopSidebarCollapsed = localStorage.getItem("anyht_sidebar_collapsed") === "1";
      this.state.sidebarCloudExpanded = localStorage.getItem("anyht_sidebar_cloud_open") === "1";
    } catch (e) {}
    this.syncDesktopSidebarDOM();
    this.syncJpSidebarAccordion();

    this.updateSidebarStats();
    if (typeof this.bindKeyboardShortcuts === "function") {
      this.bindKeyboardShortcuts();
    }
    this.switchTab("dashboard");
    this.fetchPublicConfig();
    this.maybeShowWelcomeAnnouncement();
  },

  maybeShowWelcomeAnnouncement() {
    try {
      if (sessionStorage.getItem("anyht_welcome_update_seen_v3")) return;
      sessionStorage.setItem("anyht_welcome_update_seen_v3", "1");
    } catch (e) {}
    setTimeout(() => this.openWelcomeAnnouncementModal(), 180);
  },

  openWelcomeAnnouncementModal() {
    const mount = document.getElementById("appModalContainer");
    if (!mount) return;
    const showArchive = this.isArchivedTacn1Visible();

    mount.innerHTML = `
      <div class="fixed inset-0 z-[10008] bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4 overflow-y-auto" onclick="if(event.target === this) App.closeAppModal()">
        <div class="bg-white rounded-2xl sm:rounded-3xl max-w-lg w-full max-h-[88dvh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 view-animate my-auto">
          <!-- Top Gradient Header -->
          <div class="bg-gradient-to-br from-cyan-600 via-indigo-700 to-slate-900 text-white p-4 sm:p-6 relative overflow-hidden shrink-0">
            <div class="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
            <div class="flex items-start justify-between gap-3 relative z-10">
              <div class="space-y-1.5">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-300/20 border border-cyan-200/40 text-cyan-100 text-[11px] font-extrabold">
                  <i class="fa-solid fa-bullhorn text-[10px]"></i>
                  <span>THÔNG BÁO CHUYỂN HỌC KỲ MỚI</span>
                </span>
                <h3 class="text-lg sm:text-xl font-display font-extrabold text-white leading-snug">
                  Lưu Trữ Tiếng Anh CNTT 1 & Ra Mắt Tiếng Anh CNTT 2 (Coming Soon)
                </h3>
              </div>
              <button
                type="button"
                onclick="App.closeAppModal()"
                class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xs transition shrink-0"
                title="Đóng"
              >
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>
          </div>

          <!-- Update Highlights -->
          <div class="p-4 sm:p-6 space-y-4 overflow-y-auto">
            <div class="space-y-3 text-xs sm:text-[13px] text-slate-700">
              <div class="flex items-start gap-2.5">
                <span class="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center text-[11px] shrink-0 mt-0.5">
                  <i class="fa-solid fa-box-archive"></i>
                </span>
                <p class="leading-relaxed">
                  <strong>Đóng & Lưu Trữ Tiếng Anh CNTT 1:</strong> Học phần <strong>Tiếng Anh CNTT 1 (TACN 1)</strong> đã kết thúc kỳ học và được đóng gói vào kho lưu trữ hệ thống (dữ liệu học tập vẫn được bảo toàn và chỉ hiển thị lại khi có đợt mở từ Admin).
                </p>
              </div>
              <div class="flex items-start gap-2.5">
                <span class="w-6 h-6 rounded-lg bg-cyan-50 text-cyan-700 flex items-center justify-center text-[11px] shrink-0 mt-0.5">
                  <i class="fa-solid fa-rocket"></i>
                </span>
                <p class="leading-relaxed">
                  <strong>Tiếng Anh CNTT 2 — Coming Soon:</strong> Học phần <strong>Tiếng Anh Chuyên Ngành CNTT 2</strong> đang được biên soạn theo chuẩn giáo trình và cấu trúc đề thi học kỳ mới, sẽ sớm được mở chính thức.
                </p>
              </div>
              <div class="flex items-start gap-2.5">
                <span class="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center text-[11px] shrink-0 mt-0.5">
                  <i class="fa-solid fa-fire"></i>
                </span>
                <p class="leading-relaxed">
                  <strong>Duy trì phong độ mỗi ngày:</strong> Trong thời gian chờ mở học phần mới, hãy tiếp tục rèn nền tảng cùng <strong>48 Ngày Lấy Gốc</strong>, <strong>Flashcard Nhớ Lâu</strong>, <strong>Ôn Tập Câu Sai</strong> và <strong>Luyện Nói AI 1-1</strong>!
                </p>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 pt-1">
              ${showArchive ? `
                <button
                  type="button"
                  onclick="App.closeAppModal(); App.switchTab('archive')"
                  class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition inline-flex items-center justify-center gap-1.5"
                >
                  <i class="fa-solid fa-box-archive text-[11px]"></i>
                  <span>Mở Kho Lưu Trữ TACN 1</span>
                </button>
              ` : `
                <button
                  type="button"
                  onclick="App.closeAppModal()"
                  class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                >
                  Đã hiểu
                </button>
              `}
              <button
                type="button"
                onclick="App.closeAppModal(); App.switchTab('it_esp_2')"
                class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-display font-extrabold shadow-md transition inline-flex items-center justify-center gap-2"
              >
                <i class="fa-solid fa-rocket text-[11px]"></i>
                <span>Xem Tiếng Anh CNTT 2</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  getNextRecommendedRoadmapDay() {
    for (let d = 1; d <= 48; d++) {
      if (!this.state.completedRoadmapDays[d]) return d;
    }
    return 48;
  },

  toggleSidebar() {
    const isDesktop = typeof window !== "undefined" && (Number(window.innerWidth) || 1280) >= 1024;
    if (isDesktop) {
      this.toggleDesktopSidebar();
    } else {
      this.toggleMobileSidebar();
    }
  },

  toggleDesktopSidebar(forceCollapsed) {
    this.state.desktopSidebarCollapsed = typeof forceCollapsed === "boolean"
      ? forceCollapsed
      : !this.state.desktopSidebarCollapsed;
    try {
      localStorage.setItem("anyht_sidebar_collapsed", this.state.desktopSidebarCollapsed ? "1" : "0");
    } catch (e) {}
    this.syncDesktopSidebarDOM();
  },

  syncDesktopSidebarDOM() {
    const sidebar = document.getElementById("appSidebar");
    const expandTab = document.getElementById("desktopSidebarExpandTab");
    const toggleBtn = document.getElementById("headerSidebarToggleBtn");
    const toggleIcon = document.getElementById("headerSidebarToggleIcon");
    const collapsed = Boolean(this.state.desktopSidebarCollapsed);

    if (sidebar) {
      sidebar.classList.toggle("is-desktop-collapsed", collapsed);
    }
    if (expandTab) {
      expandTab.className = collapsed
        ? "hidden lg:inline-flex fixed left-0 top-20 z-30 pl-2 pr-3 py-2 rounded-r-2xl bg-white/95 hover:bg-indigo-600 text-slate-700 hover:text-white border border-l-0 border-slate-200/90 shadow-md text-xs font-extrabold transition items-center gap-1.5"
        : "hidden";
    }
    if (toggleBtn) {
      toggleBtn.classList.toggle("bg-indigo-50", collapsed);
      toggleBtn.classList.toggle("border-indigo-200", collapsed);
      toggleBtn.classList.toggle("text-indigo-700", collapsed);
    }
    if (toggleIcon) {
      toggleIcon.className = collapsed
        ? "fa-solid fa-indent text-sm"
        : "fa-solid fa-bars-staggered text-sm";
    }
  },

  toggleJpSidebarMenu(forceOpen) {
    this.state.jpSidebarExpanded = typeof forceOpen === "boolean"
      ? forceOpen
      : !this.state.jpSidebarExpanded;
    this.syncJpSidebarAccordion();
  },

  onJpSidebarClick() {
    if (this.state.activeTab === "japanese_n5") {
      this.toggleJpSidebarMenu();
      return;
    }
    this.state.jpSidebarExpanded = true;
    this.syncJpSidebarAccordion();
    this.switchTab("japanese_n5");
  },

  syncJpSidebarAccordion() {
    const wrap = document.getElementById("jpSidebarSubmenuWrap");
    const chev = document.getElementById("jpSidebarChevronIcon");
    const isOpen = Boolean(this.state.jpSidebarExpanded);
    if (wrap) {
      wrap.classList.toggle("is-open", isOpen);
    }
    if (chev) {
      chev.classList.toggle("rotate-180", isOpen);
    }
  },

  toggleSidebarCloudCard() {
    this.state.sidebarCloudExpanded = !this.state.sidebarCloudExpanded;
    try {
      localStorage.setItem("anyht_sidebar_cloud_open", this.state.sidebarCloudExpanded ? "1" : "0");
    } catch (e) {}
    this.updateSidebarStats();
  },

  toggleMobileSidebar() {
    this.state.mobileSidebarOpen = !this.state.mobileSidebarOpen;
    this.syncMobileSidebarDOM();
  },

  closeMobileSidebar() {
    if (!this.state.mobileSidebarOpen) return;
    this.state.mobileSidebarOpen = false;
    this.syncMobileSidebarDOM();
  },

  syncMobileSidebarDOM() {
    const sidebar = document.getElementById("appSidebar");
    const backdrop = document.getElementById("mobileSidebarBackdrop");
    if (!sidebar || !backdrop) return;
    if (this.state.mobileSidebarOpen) {
      sidebar.classList.remove("-translate-x-full");
      backdrop.classList.remove("hidden");
      document.body.classList.add("overflow-hidden");
    } else {
      sidebar.classList.add("-translate-x-full");
      backdrop.classList.add("hidden");
      document.body.classList.remove("overflow-hidden");
    }
  },

  getLocalDateKey(d = new Date()) {
    const yr = d.getFullYear();
    const mo = String(d.getMonth() + 1).padStart(2, "0");
    const da = String(d.getDate()).padStart(2, "0");
    return `${yr}-${mo}-${da}`;
  },

  parseLocalDateKey(key) {
    const [y, m, d] = String(key || "").split("-").map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  },

  computeStreakFromDates(rawDates) {
    const valid = Array.from(
      new Set((Array.isArray(rawDates) ? rawDates : []).filter(k => /^\d{4}-\d{2}-\d{2}$/.test(String(k || ""))))
    ).sort();
    const dateSet = new Set(valid);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayKey = this.getLocalDateKey(today);

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = this.getLocalDateKey(yesterday);

    const checkedInToday = dateSet.has(todayKey);

    let currentStreak = 0;
    if (checkedInToday || dateSet.has(yesterdayKey)) {
      const cursor = new Date(checkedInToday ? today : yesterday);
      while (dateSet.has(this.getLocalDateKey(cursor))) {
        currentStreak += 1;
        cursor.setDate(cursor.getDate() - 1);
      }
    }

    let longestStreak = 0;
    let run = 0;
    let prevDate = null;
    valid.forEach(k => {
      const cur = this.parseLocalDateKey(k);
      if (!cur) return;
      if (prevDate) {
        const diffDays = Math.round((cur.getTime() - prevDate.getTime()) / 86400000);
        run = diffDays === 1 ? run + 1 : 1;
      } else {
        run = 1;
      }
      if (run > longestStreak) longestStreak = run;
      prevDate = cur;
    });

    return {
      dates: valid.slice(-180),
      checkedInToday,
      currentStreak,
      longestStreak: Math.max(longestStreak, currentStreak),
      lastCheckinDate: valid.length ? valid[valid.length - 1] : ""
    };
  },

  getAttendanceStorageKey(authUserOverride) {
    const u = authUserOverride !== undefined ? authUserOverride : this.getAuthenticatedUser?.();
    return `anyht_attendance_v2_${u && u.id ? u.id : "guest"}`;
  },

  loadAttendanceState(authUserOverride) {
    const u = authUserOverride !== undefined ? authUserOverride : this.getAuthenticatedUser?.();
    if (!u || !u.id) {
      this.state.user.xp = 0;
      this.state.user.streak = 0;
      this.state.user.longestStreak = 0;
      this.state.user.checkinDates = [];
      this.state.user.claimedXpKeys = [];
      this._claimedXpSet = new Set();
      this.state.user.checkedInToday = false;
      this.state.user.lastCheckinDate = "";
      return;
    }
    const storageKey = this.getAttendanceStorageKey(u);
    let localObj = { xp: 0, checkinDates: [], longestStreak: 0, claimedXpKeys: [] };

    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") localObj = parsed;
      }
    } catch (e) {}

    const cloudStats = (u && u.learningStats) || {};
    const cloudDates = Array.isArray(cloudStats.checkinDates) ? cloudStats.checkinDates : [];
    const cloudClaimed = Array.isArray(cloudStats.claimedXpKeys) ? cloudStats.claimedXpKeys : [];
    const cloudIsLegacyDummy = Number(cloudStats.xp) === 2450 && cloudDates.length === 0 && !cloudStats.xpInitializedV2;
    const cloudXp = cloudIsLegacyDummy ? 0 : Math.max(0, Number(cloudStats.xp) || 0);

    const mergedDates = Array.from(
      new Set([...(Array.isArray(localObj.checkinDates) ? localObj.checkinDates : []), ...cloudDates])
    );
    const mergedClaimed = Array.from(
      new Set(
        [...(Array.isArray(localObj.claimedXpKeys) ? localObj.claimedXpKeys : []), ...cloudClaimed]
          .map(k => String(k || "").trim())
          .filter(Boolean)
      )
    ).slice(-5000);

    const computed = this.computeStreakFromDates(mergedDates);
    const mergedXp = Math.max(0, Number(localObj.xp) || 0, cloudXp);
    const mergedLongest = Math.max(
      computed.longestStreak,
      Number(localObj.longestStreak) || 0,
      cloudIsLegacyDummy ? 0 : Number(cloudStats.longestStreak) || 0
    );

    this.state.user.xp = mergedXp;
    this.state.user.streak = computed.currentStreak;
    this.state.user.longestStreak = mergedLongest;
    this.state.user.checkinDates = computed.dates;
    this.state.user.claimedXpKeys = mergedClaimed;
    this._claimedXpSet = new Set(mergedClaimed);
    this.state.user.checkedInToday = computed.checkedInToday;
    this.state.user.lastCheckinDate = computed.lastCheckinDate;

    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          xp: mergedXp,
          checkinDates: computed.dates,
          longestStreak: mergedLongest,
          claimedXpKeys: mergedClaimed
        })
      );
    } catch (e) {}
  },

  saveAttendanceState() {
    const computed = this.computeStreakFromDates(this.state.user.checkinDates || []);
    const claimedList = this._claimedXpSet
      ? Array.from(this._claimedXpSet).slice(-5000)
      : (Array.isArray(this.state.user.claimedXpKeys) ? this.state.user.claimedXpKeys.slice(-5000) : []);
    this._claimedXpSet = new Set(claimedList);
    this.state.user.claimedXpKeys = claimedList;

    this.state.user.streak = computed.currentStreak;
    this.state.user.longestStreak = Math.max(Number(this.state.user.longestStreak) || 0, computed.longestStreak);
    this.state.user.checkinDates = computed.dates;
    this.state.user.checkedInToday = computed.checkedInToday;
    this.state.user.lastCheckinDate = computed.lastCheckinDate;

    try {
      localStorage.setItem(
        this.getAttendanceStorageKey(),
        JSON.stringify({
          xp: Math.max(0, Number(this.state.user.xp) || 0),
          checkinDates: computed.dates,
          longestStreak: this.state.user.longestStreak,
          claimedXpKeys: claimedList
        })
      );
    } catch (e) {}
  },

  getNextCheckinRewardPreview() {
    const current = Number(this.state.user.streak) || 0;
    const nextStreak = this.state.user.checkedInToday ? current : current + 1;
    let bonus = 0;
    let milestoneLabel = "";
    if (nextStreak > 0 && nextStreak % 7 === 0) {
      bonus = 50;
      milestoneLabel = `Thưởng mốc ${nextStreak} ngày (+50 XP)`;
    } else if (nextStreak > 0 && nextStreak % 3 === 0) {
      bonus = 15;
      milestoneLabel = `Thưởng chuỗi ${nextStreak} ngày (+15 XP)`;
    }
    return { base: 25, bonus, total: 25 + bonus, nextStreak, milestoneLabel };
  },

  getXpRankInfo(xpVal) {
    const xp = Math.max(0, Number(xpVal) || 0);
    const tiers = [
      { min: 0, max: 150, name: "Tân Binh", icon: "fa-seedling", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { min: 150, max: 500, name: "Chăm Chỉ", icon: "fa-bolt", badgeCls: "bg-indigo-50 text-indigo-700 border-indigo-200" },
      { min: 500, max: 1200, name: "Bứt Phá", icon: "fa-rocket", badgeCls: "bg-sky-50 text-sky-700 border-sky-200" },
      { min: 1200, max: 2500, name: "Chiến Thần IT", icon: "fa-microchip", badgeCls: "bg-violet-50 text-violet-700 border-violet-200" },
      { min: 2500, max: 5000, name: "Bậc Thầy Song Ngữ", icon: "fa-crown", badgeCls: "bg-amber-50 text-amber-800 border-amber-300" }
    ];
    let current = tiers[0];
    for (const t of tiers) {
      if (xp >= t.min) current = t;
    }
    const isMax = xp >= 2500;
    const pct = isMax ? 100 : Math.min(100, Math.round(((xp - current.min) / (current.max - current.min)) * 100));
    const remaining = isMax ? 0 : Math.max(0, current.max - xp);
    return { ...current, pct, remaining, isMax };
  },

  performDailyCheckin(openModalAfter = false) {
    if (!this.isUserAuthenticated()) {
      this.closeAppModal();
      this.toast("🔒 Vui lòng đăng nhập tài khoản để điểm danh và lưu chuỗi ngày học (Streak & XP) lên đám mây!", "info");
      window.AuthSystem?.openModal?.("login");
      return;
    }
    this.saveAttendanceState();
    if (this.state.user.checkedInToday) {
      if (openModalAfter) this.openCheckinModal();
      else this.toast("Hôm nay bạn đã điểm danh rồi! Hãy duy trì vào ngày mai để nối dài chuỗi ngày học nhé.", "info");
      return;
    }

    const preview = this.getNextCheckinRewardPreview();
    const todayKey = this.getLocalDateKey();
    this.state.user.checkinDates = [...(this.state.user.checkinDates || []), todayKey];
    this.state.user.xp = Math.max(0, Number(this.state.user.xp) || 0) + preview.total;
    this.saveAttendanceState();

    window.AudioEngine?.playTone?.("success");
    this.updateSidebarStats();
    this.scheduleProgressSync();
    if (this.state.activeTab === "dashboard") {
      this.render();
    }

    if (openModalAfter || document.getElementById("anyhtCheckinModalRoot")) {
      this.openCheckinModal();
    }

    const bonusMsg = preview.bonus > 0 ? ` (gồm <strong>+${preview.bonus} XP</strong> thưởng mốc ${preview.nextStreak} ngày!)` : "";
    this.toast(
      `🔥 Điểm danh thành công! Chuỗi <strong>${this.state.user.streak} ngày</strong> • Nhận <strong>+${preview.total} XP</strong>${bonusMsg}`,
      "success"
    );
  },

  openCheckinModal() {
    this.closeMobileSidebar();
    this.saveAttendanceState();
    const mount = document.getElementById("appModalContainer");
    if (!mount) return;

    const streak = Number(this.state.user.streak) || 0;
    const longest = Number(this.state.user.longestStreak) || 0;
    const xp = Number(this.state.user.xp) || 0;
    const checkedToday = Boolean(this.state.user.checkedInToday);
    const dateSet = new Set(this.state.user.checkinDates || []);
    const rank = this.getXpRankInfo(xp);
    const preview = this.getNextCheckinRewardPreview();
    const authUser = this.getAuthenticatedUser();

    // Tính 7 ngày trong tuần hiện tại (Thứ 2 -> Chủ Nhật)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayKey = this.getLocalDateKey(today);
    const jsDay = today.getDay(); // 0 = CN, 1 = T2 ... 6 = T7
    const mondayOffset = jsDay === 0 ? -6 : 1 - jsDay;
    const monday = new Date(today);
    monday.setDate(today.getDate() + mondayOffset);
    const dayLabels = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

    const weekCellsHtml = dayLabels.map((lbl, idx) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + idx);
      const key = this.getLocalDateKey(d);
      const isChecked = dateSet.has(key);
      const isToday = key === todayKey;
      const isFuture = d.getTime() > today.getTime();
      const ddmm = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;

      let boxCls = "bg-slate-50 border-slate-200 text-slate-400";
      let iconHtml = `<span class="text-xs font-mono font-bold">${d.getDate()}</span>`;
      if (isChecked) {
        boxCls = "bg-gradient-to-b from-amber-400 to-orange-500 border-amber-500 text-white shadow-sm shadow-orange-500/20";
        iconHtml = `<i class="fa-solid fa-fire text-sm"></i>`;
      } else if (isToday) {
        boxCls = "bg-indigo-50 border-2 border-indigo-500 text-indigo-700 ring-2 ring-indigo-500/15";
        iconHtml = `<span class="w-2 h-2 rounded-full bg-indigo-600 animate-ping"></span>`;
      } else if (!isFuture) {
        boxCls = "bg-slate-100/80 border-slate-200/80 text-slate-400";
        iconHtml = `<i class="fa-solid fa-minus text-[10px]"></i>`;
      }

      return `
        <div class="flex flex-col items-center gap-1">
          <span class="text-[10px] font-extrabold ${isToday ? "text-indigo-600" : "text-slate-500"}">${lbl}</span>
          <div class="w-10 h-11 sm:w-11 sm:h-12 rounded-2xl border flex flex-col items-center justify-center transition ${boxCls}">
            ${iconHtml}
          </div>
          <span class="text-[9px] font-mono ${isToday ? "font-bold text-indigo-600" : "text-slate-400"}">${isToday ? "Hôm nay" : ddmm}</span>
        </div>
      `;
    }).join("");

    const totalCheckedDays = (this.state.user.checkinDates || []).length;

    mount.innerHTML = `
      <div id="anyhtCheckinModalRoot" class="fixed inset-0 z-[10008] bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4 overflow-y-auto" onclick="if(event.target === this) App.closeAppModal()">
        <div class="bg-white rounded-3xl max-w-md w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 view-animate my-auto">
          <!-- Hero Flame & Streak Header -->
          <div class="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-5 sm:p-6 relative overflow-hidden shrink-0">
            <div class="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-amber-400/20 blur-2xl pointer-events-none"></div>
            <div class="flex items-start justify-between gap-3 relative z-10">
              <div class="flex items-center gap-3.5">
                <div class="w-14 h-14 rounded-2xl ${
                  checkedToday
                    ? "bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-orange-500/30"
                    : "bg-white/10 border border-white/15 text-amber-300"
                } flex items-center justify-center text-2xl shrink-0">
                  <i class="fa-solid fa-fire"></i>
                </div>
                <div>
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full ${
                    checkedToday ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/30" : "bg-amber-400/20 text-amber-200 border border-amber-300/30"
                  } text-[10px] font-extrabold">
                    <i class="fa-solid ${checkedToday ? "fa-circle-check" : "fa-calendar-check"}"></i>
                    <span>${checkedToday ? "ĐÃ ĐIỂM DANH HÔM NAY" : "CHƯA ĐIỂM DANH HÔM NAY"}</span>
                  </span>
                  <h3 class="text-xl sm:text-2xl font-display font-extrabold text-white mt-1">
                    ${streak} ngày liên tiếp
                  </h3>
                  <p class="text-[11px] text-indigo-200/90">
                    Kỷ lục cao nhất: <strong class="text-white">${longest} ngày</strong> • Tổng điểm danh: <strong class="text-white">${totalCheckedDays} ngày</strong>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onclick="App.closeAppModal()"
                class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xs transition shrink-0"
                title="Đóng"
              >
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>
          </div>

          <!-- Body -->
          <div class="p-5 sm:p-6 space-y-4 overflow-y-auto">
            <!-- Weekly Calendar Strip -->
            <div class="space-y-2.5">
              <div class="flex items-center justify-between text-xs">
                <span class="font-display font-extrabold text-slate-900">Lịch điểm danh tuần này</span>
                <span class="text-[11px] font-semibold text-amber-600">+25 XP / ngày</span>
              </div>
              <div class="grid grid-cols-7 gap-1.5 p-3 rounded-2xl bg-slate-50/80 border border-slate-200/80">
                ${weekCellsHtml}
              </div>
            </div>

            <!-- XP & Rank Progress Card -->
            <div class="p-4 rounded-2xl bg-gradient-to-r from-indigo-50/80 via-white to-sky-50/60 border border-indigo-100 space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="px-2.5 py-1 rounded-full border text-[11px] font-extrabold inline-flex items-center gap-1.5 ${rank.badgeCls}">
                    <i class="fa-solid ${rank.icon}"></i>
                    <span>Hạng: ${rank.name}</span>
                  </span>
                </div>
                <span class="font-mono font-extrabold text-sm text-indigo-700">
                  <i class="fa-solid fa-bolt text-amber-500 mr-1"></i>${xp.toLocaleString("vi-VN")} XP
                </span>
              </div>
              <div class="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden">
                <div class="h-full bg-gradient-to-r from-indigo-600 to-sky-500 rounded-full transition-all duration-500" style="width: ${rank.pct}%"></div>
              </div>
              <div class="flex items-center justify-between text-[11px] text-slate-500">
                <span>${rank.isMax ? "Bạn đã đạt danh hiệu cao nhất!" : `Cần thêm <strong class="text-indigo-700">${rank.remaining} XP</strong> để lên hạng tiếp theo`}</span>
                <span class="font-mono font-bold text-slate-600">${rank.pct}%</span>
              </div>
            </div>

            <!-- Milestone & Cloud Sync Info -->
            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 space-y-1.5">
              <p class="font-bold text-slate-800 flex items-center gap-1.5">
                <i class="fa-solid fa-gift text-amber-500"></i>
                <span>Cách tích lũy XP nhanh mỗi ngày:</span>
              </p>
              <p>• Điểm danh hằng ngày: <strong>+25 XP</strong> (Mốc 3 ngày: <strong>+40 XP</strong> • Mốc 7 ngày: <strong>+75 XP</strong>)</p>
              <p>• Mỗi câu Trắc nghiệm / Điền từ / Nối từ đúng lần đầu: <strong>+3 XP</strong> • Gõ từ: <strong>+4 XP</strong> • Dịch câu: <strong>+6 XP</strong></p>
              <p>• Flashcard (1 lần/thẻ/ngày): <strong>+3 XP</strong> • Qua ngày 48 Ngày: <strong>+50 XP</strong> • Thi thử 70 câu: <strong>tới +60 XP</strong></p>
              ${
                authUser
                  ? `<p class="text-[11px] text-emerald-700 font-semibold pt-0.5"><i class="fa-solid fa-cloud-arrow-up mr-1"></i>Đang đồng bộ tự động chuỗi ngày & XP với tài khoản <strong>${authUser.email}</strong></p>`
                  : `<p class="text-[11px] text-amber-700 font-semibold pt-0.5"><i class="fa-solid fa-user-shield mr-1"></i>Đăng nhập tài khoản để sao lưu chuỗi Streak & XP lên đám mây.</p>`
              }
            </div>

            <!-- Check-in Primary CTA -->
            ${
              checkedToday
                ? `
              <div class="flex flex-col sm:flex-row gap-2">
                <div class="flex-1 py-3 px-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold flex items-center justify-center gap-2">
                  <i class="fa-solid fa-circle-check text-emerald-600"></i>
                  <span>Đã nhận thưởng điểm danh hôm nay</span>
                </div>
                <button
                  type="button"
                  onclick="App.closeAppModal(); App.continueCurrentRoadmapDay()"
                  class="py-3 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition shrink-0"
                >
                  Vào học ngay →
                </button>
              </div>
            `
                : `
              <button
                type="button"
                onclick="App.performDailyCheckin(false)"
                class="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-white font-display font-extrabold text-sm shadow-lg shadow-orange-500/25 transition flex items-center justify-center gap-2"
              >
                <i class="fa-solid fa-fire"></i>
                <span>Điểm Danh Hôm Nay — Nhận +${preview.total} XP</span>
              </button>
            `
            }
          </div>
        </div>
      </div>
    `;
  },

  scheduleProgressSync(extraOpts = {}) {
    if (this._progressSyncTimer) clearTimeout(this._progressSyncTimer);
    const forceReset = Boolean(extraOpts && extraOpts.resetProgress);
    this._progressSyncTimer = setTimeout(() => {
      const authUser = this.getAuthenticatedUser?.();
      if (!authUser) return;
      const done48Count = Object.values(this.state.completedRoadmapDays || {}).filter(Boolean).length;
      const jpDoneCount = typeof this.getJpCompletedCount === "function" ? this.getJpCompletedCount() : 0;
      const jpKanjiCount = Object.keys(this.state.jpMasteredKanji || {}).filter(k => this.state.jpMasteredKanji[k]).length;
      let espAvg = 0;
      try {
        const espScores = JSON.parse(localStorage.getItem("anyht_esp_unit_best_scores") || "{}");
        const vals = Object.values(espScores).map(Number).filter(v => v > 0);
        if (vals.length) espAvg = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
      } catch (e) {}

      const studyProgress = {
        japanese: typeof this.exportJpCloudPayload === "function" ? this.exportJpCloudPayload() : {},
        roadmap48: {
          completedDays: this.state.completedRoadmapDays || {},
          bestScores: this.state.roadmapBestScores || {},
          audioScores: this.state.audioBestScores || {}
        },
        srsCards: Array.isArray(this.state.srsCards) ? this.state.srsCards.slice(0, 1500) : [],
        mistakeBank: Array.isArray(this.state.mistakeBank?.items) ? this.state.mistakeBank.items.slice(0, 600) : []
      };

      fetch("/api/auth/sync-progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          id: authUser.id,
          email: authUser.email,
          xp: Math.max(0, Number(this.state.user?.xp) || 0),
          streak: Math.max(0, Number(this.state.user?.streak) || 0),
          longestStreak: Math.max(0, Number(this.state.user?.longestStreak) || 0),
          checkinDates: Array.isArray(this.state.user?.checkinDates) ? this.state.user.checkinDates : [],
          claimedXpKeys: Array.isArray(this.state.user?.claimedXpKeys) ? this.state.user.claimedXpKeys : [],
          lastCheckinDate: String(this.state.user?.lastCheckinDate || ""),
          roadmapDoneCount: done48Count,
          jpDoneCount,
          jpKanjiCount,
          srsCount: (this.state.srsCards || []).length,
          espAvgScore: espAvg,
          resetProgress: forceReset,
          studyProgress
        })
      })
        .then(r => (r && r.ok ? r.json() : null))
        .then(data => {
          if (data && data.success && data.learningStats && window.AuthSystem && window.AuthSystem.currentUser && window.AuthSystem.currentUser.id === authUser.id) {
            window.AuthSystem.currentUser.learningStats = data.learningStats;
            try {
              localStorage.setItem("anyht_current_user", JSON.stringify(window.AuthSystem.currentUser));
            } catch (e) {}
          }
        })
        .catch(() => {});
    }, 450);
  },

  addXp(amount) {
    const delta = Math.max(0, Number(amount) || 0);
    if (delta <= 0) return 0;
    this.state.user.xp = Math.max(0, (Number(this.state.user.xp) || 0) + delta);
    this.saveAttendanceState();
    this.updateSidebarStats();
    this.scheduleProgressSync();
    return delta;
  },

  hasClaimedXp(claimKey) {
    const k = String(claimKey || "").trim();
    if (!k) return false;
    if (!this._claimedXpSet) {
      this._claimedXpSet = new Set(Array.isArray(this.state.user?.claimedXpKeys) ? this.state.user.claimedXpKeys : []);
    }
    return this._claimedXpSet.has(k);
  },

  // Chỉ cộng XP đúng 1 lần duy nhất cho mỗi mã câu hỏi / từ vựng / thẻ theo ngày (chống sửa đáp án qua lại cày XP)
  awardXpOnce(claimKey, amount) {
    const k = String(claimKey || "").trim();
    const delta = Math.max(0, Number(amount) || 0);
    if (!k || delta <= 0) return 0;
    if (!this._claimedXpSet) {
      this._claimedXpSet = new Set(Array.isArray(this.state.user?.claimedXpKeys) ? this.state.user.claimedXpKeys : []);
    }
    if (this._claimedXpSet.has(k)) {
      return 0;
    }
    this._claimedXpSet.add(k);
    this.state.user.claimedXpKeys = Array.from(this._claimedXpSet).slice(-5000);
    return this.addXp(delta);
  },

  // Giới hạn số lượt nhận thưởng XP mỗi ngày cho các hoạt động mở như Thi thử 70 câu hoặc Hội thoại AI
  awardDailyCappedXp(activityPrefix, maxPerDay, amount) {
    const delta = Math.max(0, Number(amount) || 0);
    const limit = Math.max(1, Number(maxPerDay) || 1);
    if (delta <= 0) return 0;
    if (!this._claimedXpSet) {
      this._claimedXpSet = new Set(Array.isArray(this.state.user?.claimedXpKeys) ? this.state.user.claimedXpKeys : []);
    }
    const dayPrefix = `${activityPrefix}:${this.getLocalDateKey()}:`;
    let usedToday = 0;
    this._claimedXpSet.forEach(k => {
      if (k.startsWith(dayPrefix)) usedToday += 1;
    });
    if (usedToday >= limit) return 0;
    return this.awardXpOnce(`${dayPrefix}${usedToday + 1}`, delta);
  },

  saveSrs() {
    const key = this.getScopedStudyKey("anyht_english_srs");
    if (key) {
      try { localStorage.setItem(key, JSON.stringify(this.state.srsCards)); } catch (e) {}
    }
    this.updateSidebarStats();
    this.scheduleProgressSync();
  },

  isWordInSrs(wordText) {
    const clean = String(wordText || "").trim().toLowerCase();
    return this.state.srsCards.some(c => String(c.word || "").trim().toLowerCase() === clean);
  },

  toggleWordInSrs(word, ipa, meaning, unitLabel, exampleText = "") {
    const clean = String(word || "").trim().toLowerCase();
    const existingIdx = this.state.srsCards.findIndex(
      c => String(c.word || "").trim().toLowerCase() === clean
    );

    if (existingIdx !== -1) {
      this.state.srsCards.splice(existingIdx, 1);
      this.saveSrs();
      this.render();
      this.toast(`Đã gỡ <strong>${word}</strong> khỏi bộ Flashcard ôn tập.`, "info");
      return;
    }

    this.state.srsCards.unshift({
      id: "srs-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      word: word,
      ipa: ipa || "",
      pos: "term",
      meaning: meaning || "",
      example: exampleText || `Hãy ôn tập và đặt câu với từ "${word}" trong ngữ cảnh thực tế.`,
      unit: unitLabel || "Từ vựng đã lưu",
      efactor: 2.5,
      interval: 1,
      repetitions: 0
    });
    this.saveSrs();
    window.AudioEngine?.playTone?.("success");
    this.render();
    this.toast(`Đã lưu <strong>${word}</strong> vào bộ Flashcard Nhớ Lâu!`, "success");
  },

  saveRoadmap48Progress() {
    const doneKey = this.getScopedStudyKey("anyht_roadmap48_done");
    if (doneKey) {
      try { localStorage.setItem(doneKey, JSON.stringify(this.state.completedRoadmapDays)); } catch (e) {}
    }
    this.saveRoadmap48Scores(true);
    this.updateSidebarStats();
    this.scheduleProgressSync();
  },

  saveRoadmap48Scores(skipSync = false) {
    const scoreKey = this.getScopedStudyKey("anyht_roadmap48_scores");
    const audioKey = this.getScopedStudyKey("anyht_roadmap48_audio_scores");
    if (scoreKey) {
      try { localStorage.setItem(scoreKey, JSON.stringify(this.state.roadmapBestScores || {})); } catch (e) {}
    }
    if (audioKey) {
      try { localStorage.setItem(audioKey, JSON.stringify(this.state.audioBestScores || {})); } catch (e) {}
    }
    if (!skipSync) {
      this.scheduleProgressSync();
    }
  },

  getUnitById(unitId) {
    if (String(unitId).startsWith("day")) {
      const raw = String(unitId);
      const [dayPart, partIdxStr] = raw.split("__part__");
      const dayNum = parseInt(dayPart.replace("day", ""), 10);
      const dayObj = (window.Roadmap48Data?.days || []).find(d => d.day === dayNum);
      if (dayObj) {
        const allVocab = dayObj.vocab || [];
        const groups = [...new Set(allVocab.map(v => v.group || `Từ vựng Ngày ${dayNum}`))];
        if (partIdxStr !== undefined && groups[parseInt(partIdxStr, 10)]) {
          const gName = groups[parseInt(partIdxStr, 10)];
          return {
            id: raw,
            title: `Ngày ${dayNum} • ${gName}`,
            vocabulary: allVocab.filter(v => (v.group || `Từ vựng Ngày ${dayNum}`) === gName)
          };
        }
        return {
          id: `day${dayNum}`,
          title: `Ngày ${dayNum}: ${dayObj.title}`,
          vocabulary: allVocab
        };
      }
    }
    if (unitId === "unit1") return window.Unit1Data;
    if (unitId === "unit2") return window.Unit2Data;
    if (unitId === "unit3") return window.Unit3Data;
    if (unitId === "unit4") return window.Unit4Data;
    if (unitId === "unit5") return window.Unit5Data;
    if (unitId === "unit6") return window.Unit6Data;
    if (unitId === "unit7") return window.Unit7Data;
    if (unitId === "unit8") return window.Unit8Data;
    if (unitId === "revision") return window.RevisionData;
    return window.Unit1Data;
  },

  getCurrentUnitData() {
    return this.getUnitById(this.state.activeUnit);
  },

  calculateUnitMetrics(unitId) {
    const unit = this.getUnitById(unitId);
    if (!unit) return { vocabMastered: 0, vocabTotal: 0, mcqCorrect: 0, mcqTotal: 0, overallPercent: 0 };

    const vocabTotal = (unit.vocabulary || []).length;
    const vocabMastered = (unit.vocabulary || []).filter(
      item => this.getWordMasteryStatus && this.getWordMasteryStatus(unitId, item) === "MASTERED"
    ).length;

    const mcqTotal = (unit.mcqs || []).length;
    const mcqCorrect = (unit.mcqs || []).filter(
      m => this.state.mcqAnswers[`${unitId}-${m.id}`] === m.correct
    ).length;

    const totalTasks = vocabTotal + mcqTotal;
    const doneTasks = vocabMastered + mcqCorrect;
    const overallPercent = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

    return { vocabMastered, vocabTotal, mcqCorrect, mcqTotal, overallPercent };
  },

  getAuthenticatedUser() {
    return window.AuthSystem && window.AuthSystem.currentUser ? window.AuthSystem.currentUser : null;
  },

  isUserAuthenticated() {
    return Boolean(this.getAuthenticatedUser());
  },

  isStudyAuthRequiredTab(tab) {
    return [
      "roadmap48",
      "japanese_n5",
      "ai_speaking",
      "srs",
      "mistake_bank",
      "archive",
      "it_esp",
      "tacn1_final"
    ].includes(String(tab || ""));
  },

  renderStudyAuthGate(targetTab) {
    const lvl = typeof this.getActiveJpLevel === "function" ? this.getActiveJpLevel() : "N5";
    const metaMap = {
      japanese_n5: {
        badge: `日本語能力試験 • TIẾNG NHẬT JLPT ${lvl}`,
        icon: "あ",
        isTextIcon: true,
        heroCls: "from-slate-950 via-rose-950 to-amber-950",
        title: `Đăng Nhập Để Học Tiếng Nhật JLPT (N5 → N1) & Lưu Tiến Độ`,
        desc: "Hệ thống sẽ lưu tự động từng bài/chương đã vượt qua (111 bài N5–N1), 1.500 chữ Hán đã thuộc, kỷ lục 345+ đề luyện kỹ năng, 19 đề thi thử JLPT và Sổ tay câu sai theo riêng tài khoản của bạn."
      },
      roadmap48: {
        badge: "LỘ TRÌNH CỐT LÕI • 48 NGÀY LẤY GỐC",
        icon: "fa-layer-group",
        heroCls: "from-slate-950 via-emerald-950 to-indigo-950",
        title: "Đăng Nhập Để Mở Khóa Lộ Trình 48 Ngày & Lưu Mốc Học Tập",
        desc: "Mỗi ngày hoàn thành bài sát hạch ≥ 80% sẽ được lưu cố định vào tài khoản của bạn để mở khóa ngày tiếp theo trên cả điện thoại và máy tính."
      },
      ai_speaking: {
        badge: "AI SPEAKING STUDIO • PHẢN XẠ 1-1",
        icon: "fa-microphone-lines",
        heroCls: "from-slate-950 via-indigo-950 to-rose-950",
        title: "Đăng Nhập Để Luyện Nói AI 1-1 & Tích Lũy Điểm Kinh Nghiệm",
        desc: "Đăng nhập để kết nối phòng luyện hội thoại AI 1-1, chấm điểm phát âm trực tiếp và đồng bộ điểm thưởng XP hàng ngày."
      },
      srs: {
        badge: "THUẬT TOÁN SM-2 • FLASHCARD NHỚ LÂU",
        icon: "fa-bolt-lightning",
        heroCls: "from-slate-950 via-violet-950 to-indigo-950",
        title: "Đăng Nhập Để Đồng Bộ Bộ Thẻ Flashcard Cá Nhân",
        desc: "Toàn bộ từ vựng Tiếng Anh & Chữ Hán Tiếng Nhật bạn đánh dấu cùng lịch nhắc ôn tập ngắt quãng SM-2 sẽ được sao lưu an toàn trên đám mây."
      },
      mistake_bank: {
        badge: "SỔ TAY CÂU SAI • TỰ ĐỘNG GOM LỖI",
        icon: "fa-rotate",
        heroCls: "from-slate-950 via-rose-950 to-slate-900",
        title: "Đăng Nhập Để Mở Sổ Tay Ôn Tập Câu Sai Cá Nhân",
        desc: "Mọi câu trả lời sai trong đề thi JLPT N5–N1 và Lộ trình 48 Ngày được gom riêng cho tài khoản của bạn để ôn luyện lại đến khi thành thạo."
      }
    };
    const m = metaMap[targetTab] || {
      badge: "KHÔNG GIAN HỌC TẬP CÁ NHÂN HÓA",
      icon: "fa-graduation-cap",
      heroCls: "from-slate-950 via-indigo-950 to-slate-900",
      title: "Đăng Nhập Tài Khoản Để Vào Học & Lưu Tiến Độ",
      desc: "Để bảo vệ kết quả học tập không bị mất khi đổi thiết bị hoặc làm mới trình duyệt, hệ thống yêu cầu đăng nhập tài khoản trước khi vào phần học."
    };

    return `
      <div id="studyAuthRequiredGate" class="max-w-2xl mx-auto py-4 sm:py-8 view-animate">
        <div class="academic-card overflow-hidden border-slate-200 shadow-xl">
          <div class="bg-gradient-to-br ${m.heroCls} jp-hero-pattern text-white p-6 sm:p-8 relative overflow-hidden">
            <div class="absolute -right-12 -top-12 w-52 h-52 rounded-full bg-white/10 blur-3xl pointer-events-none"></div>
            <div class="relative z-10 space-y-3">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-[11px] font-extrabold tracking-wide">
                <i class="fa-solid fa-lock text-[10px]"></i>
                <span>BẮT BUỘC ĐĂNG NHẬP ĐỂ HỌC & LƯU TIẾN ĐỘ</span>
              </div>
              <div class="flex items-start gap-4 pt-1">
                <span class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/15 border border-white/20 text-white flex items-center justify-center ${m.isTextIcon ? "font-jp font-black text-2xl" : "text-xl"} shrink-0 shadow-inner">
                  ${m.isTextIcon ? m.icon : `<i class="fa-solid ${m.icon}"></i>`}
                </span>
                <div class="space-y-1">
                  <span class="text-[10.5px] font-mono font-bold uppercase tracking-wider text-slate-300 block">${m.badge}</span>
                  <h1 class="text-lg sm:text-2xl font-display font-extrabold text-white leading-snug">${m.title}</h1>
                </div>
              </div>
              <p class="text-xs sm:text-sm text-slate-200/90 leading-relaxed pt-1">${m.desc}</p>
            </div>
          </div>

          <div class="p-6 sm:p-8 bg-white space-y-6">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <span class="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs"><i class="fa-solid fa-cloud-arrow-up"></i></span>
                <p class="text-xs font-extrabold text-slate-900 pt-1">Lưu tiến độ tự động</p>
                <p class="text-[11px] text-slate-500 leading-relaxed">Sao lưu tức thì bài hoàn thành, chữ Hán, điểm đề thi & chuỗi Streak.</p>
              </div>
              <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <span class="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs"><i class="fa-solid fa-mobile-screen-button"></i></span>
                <p class="text-xs font-extrabold text-slate-900 pt-1">Đồng bộ đa thiết bị</p>
                <p class="text-[11px] text-slate-500 leading-relaxed">Học trên điện thoại hay máy tính đều nối tiếp đúng bài đang dở.</p>
              </div>
              <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <span class="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center text-xs"><i class="fa-solid fa-user-shield"></i></span>
                <p class="text-xs font-extrabold text-slate-900 pt-1">Tách biệt từng học viên</p>
                <p class="text-[11px] text-slate-500 leading-relaxed">Mỗi tài khoản sở hữu hồ sơ, Flashcard và Sổ tay câu sai độc lập.</p>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onclick="window.AuthSystem && window.AuthSystem.openModal('login')"
                class="flex-1 py-3.5 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-display font-extrabold text-xs sm:text-sm shadow-lg shadow-indigo-600/20 transition inline-flex items-center justify-center gap-2"
              >
                <i class="fa-solid fa-right-to-bracket"></i>
                <span>Đăng Nhập Để Vào Học Ngay</span>
              </button>
              <button
                type="button"
                onclick="window.AuthSystem && window.AuthSystem.openModal('register')"
                class="py-3.5 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-display font-extrabold text-xs sm:text-sm shadow-sm transition inline-flex items-center justify-center gap-2"
              >
                <i class="fa-solid fa-user-plus text-xs"></i>
                <span>Tạo Tài Khoản Mới</span>
              </button>
            </div>

            <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span><i class="fa-solid fa-bolt text-amber-500 mr-1"></i>Hỗ trợ đăng nhập nhanh bằng <strong>Email</strong> hoặc <strong>Google</strong> chỉ trong vài giây.</span>
              <button type="button" onclick="App.switchTab('dashboard')" class="font-bold text-slate-700 hover:text-indigo-600">
                ← Quay về Tổng quan
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  KEY_SCOPE_META: {
    roadmap48: {
      id: "roadmap48",
      short: "48 Ngày Lấy Gốc",
      title: "Lộ Trình 48 Ngày Lấy Gốc Tiếng Anh",
      badge: "KEY API RIÊNG • 48 NGÀY TIẾNG ANH",
      icon: "fa-layer-group",
      heroCls: "from-slate-950 via-emerald-950 to-slate-900",
      desc: "Mở khóa trọn bộ 48 bài giảng video, lý thuyết ngữ pháp, từ vựng IPA, bài luyện nghe & bài thi vượt ải từng ngày."
    },
    jp_n5: {
      id: "jp_n5",
      short: "Tiếng Nhật N5",
      title: "Tiếng Nhật JLPT N5 — Sơ Cấp 1 (Bài 1–25)",
      badge: "KEY API RIÊNG • JLPT N5 (初級Ⅰ)",
      icon: "N5",
      isTextIcon: true,
      heroCls: "from-slate-950 via-rose-950 to-slate-900",
      desc: "Mở khóa trọn bộ 25 bài học N5, Bảng chữ cái Kana, Sổ tay Kanji N5, Video bài giảng và Bộ đề thi thử JLPT N5."
    },
    jp_n4: {
      id: "jp_n4",
      short: "Tiếng Nhật N4",
      title: "Tiếng Nhật JLPT N4 — Sơ Cấp 2 (Bài 26–50)",
      badge: "KEY API RIÊNG • JLPT N4 (初級Ⅱ)",
      icon: "N4",
      isTextIcon: true,
      heroCls: "from-slate-950 via-indigo-950 to-slate-900",
      desc: "Mở khóa trọn bộ Bài 26–50, 7 Thể động từ & Kính ngữ N4, Chữ Hán N4, Đề kỹ năng và Phòng thi thử JLPT N4."
    },
    jp_n3: {
      id: "jp_n3",
      short: "Tiếng Nhật N3",
      title: "Tiếng Nhật JLPT N3 — Trung Cấp (Chương 1–20)",
      badge: "KEY API RIÊNG • JLPT N3 (中級)",
      icon: "N3",
      isTextIcon: true,
      heroCls: "from-slate-950 via-emerald-950 to-slate-900",
      desc: "Mở khóa trọn bộ 20 Chương N3, Chuyên đề Đọc hiểu – Nghe hiểu, Kanji N3, 177 Đề kỹ năng & Thi thử JLPT N3."
    },
    jp_n2: {
      id: "jp_n2",
      short: "Tiếng Nhật N2",
      title: "Tiếng Nhật JLPT N2 — Trung Thượng Cấp (Chương 1–20)",
      badge: "KEY API RIÊNG • JLPT N2 (準上級)",
      icon: "N2",
      isTextIcon: true,
      heroCls: "from-slate-950 via-violet-950 to-slate-900",
      desc: "Mở khóa trọn bộ 20 Chương N2, Góc chuyên gia, Chữ Hán N2, 60 Đề kỹ năng & Phòng thi thử JLPT N2."
    },
    jp_n1: {
      id: "jp_n1",
      short: "Tiếng Nhật N1",
      title: "Tiếng Nhật JLPT N1 — Thượng Cấp Đỉnh Cao (Chương 1–21)",
      badge: "KEY API RIÊNG • JLPT N1 (最上級)",
      icon: "N1",
      isTextIcon: true,
      heroCls: "from-slate-950 via-amber-950 to-slate-900",
      desc: "Mở khóa trọn bộ 21 Chương N1, Ngữ pháp học thuật, 315 Kanji N1, 76 Đề kỹ năng & 6 Đề thi thử JLPT N1."
    },
    ai_en: {
      id: "ai_en",
      short: "Luyện Nói AI Anh",
      title: "Phòng Luyện Nói Tiếng Anh 1-1 Cùng AI",
      badge: "KEY API RIÊNG • AI SPEAKING TIẾNG ANH",
      icon: "fa-microphone-lines",
      heroCls: "from-slate-950 via-indigo-950 to-slate-900",
      desc: "Mở khóa phòng luyện phát âm ELSA Lab, Nhập vai 48 Ngày và Gọi thoại rảnh tay 1-1 sửa lỗi Vietlish cùng AI."
    },
    ai_jp: {
      id: "ai_jp",
      short: "Luyện Nói AI Nhật",
      title: "Phòng Luyện Nói Tiếng Nhật 1-1 Cùng AI Sensei (N5–N1)",
      badge: "KEY API RIÊNG • AI KAIWA TIẾNG NHẬT",
      icon: "会話",
      isTextIcon: true,
      heroCls: "from-slate-950 via-rose-950 to-slate-900",
      desc: "Mở khóa phòng Shadowing giọng Nhật ja-JP, Nhập vai 111 bài JLPT và Đối thoại 1-1 chấm sửa trợ từ & kính ngữ."
    },
    srs: {
      id: "srs",
      short: "Flashcard Nhớ Lâu",
      title: "Hệ Thống Flashcard Ghi Nhớ Dài Hạn (SM-2)",
      badge: "KEY API RIÊNG • FLASHCARD SM-2",
      icon: "fa-bolt-lightning",
      heroCls: "from-slate-950 via-violet-950 to-slate-900",
      desc: "Mở khóa bộ thẻ nhớ ngắt quãng SM-2 4 chế độ (Lật thẻ 3D, Trắc nghiệm phản xạ, Nghe gõ chính tả & Kho bộ thẻ)."
    },
    mistake_bank: {
      id: "mistake_bank",
      short: "Ôn Tập Câu Sai",
      title: "Sổ Tay Ôn Tập & Khắc Phục Câu Sai Thông Minh",
      badge: "KEY API RIÊNG • SỔ TAY CÂU SAI",
      icon: "fa-rotate",
      heroCls: "from-slate-950 via-rose-950 to-slate-900",
      desc: "Mở khóa hệ thống tự động thu thập lỗi sai từ các bài kiểm tra & đề thi thử để luyện lại tới khi thành thạo 100%."
    },
    it_esp: {
      id: "it_esp",
      short: "Tiếng Anh CNTT 1",
      title: "Tiếng Anh Chuyên Ngành CNTT 1 & Ôn Thi TACN 1",
      badge: "KEY API RIÊNG • TIẾNG ANH CNTT 1",
      icon: "fa-laptop-code",
      heroCls: "from-slate-950 via-cyan-950 to-slate-900",
      desc: "Mở khóa trọn bộ 8 Unit Tiếng Anh Chuyên Ngành CNTT 1, Đề cương ôn tập và Phòng thi thử cuối kỳ 70 câu."
    }
  },

  getUserUnlockedScopes() {
    const u = this.getAuthenticatedUser();
    if (!u) return [];
    const allIds = Object.keys(this.KEY_SCOPE_META);
    if (u.role === "ADMIN") return allIds;
    if (Array.isArray(u.unlockedScopes)) {
      return u.unlockedScopes.filter(id => allIds.includes(id));
    }
    return u.espUnlocked === true ? ["it_esp"] : [];
  },

  hasKeyScope(scopeId) {
    if (!scopeId) return false;
    return this.getUserUnlockedScopes().includes(scopeId);
  },

  hasAnyJpLevelKey() {
    return ["jp_n5", "jp_n4", "jp_n3", "jp_n2", "jp_n1"].some(sc => this.hasKeyScope(sc));
  },

  getJpLevelScopeId(lvl) {
    const map = { N5: "jp_n5", N4: "jp_n4", N3: "jp_n3", N2: "jp_n2", N1: "jp_n1" };
    return map[lvl] || "jp_n5";
  },

  hasEspKeyAccess() {
    return this.hasKeyScope("it_esp");
  },

  onAuthStateChanged(authUser) {
    if (this.state && this.state.user) {
      this.state.user.name = authUser ? authUser.fullName : "Học viên";
      this.state.user.email = authUser ? authUser.email : "";
    }
    this.loadAttendanceState(authUser || null);
    this.loadUserStudyProgress(authUser || null);
    this.loadJpProgress?.(authUser || null);
    this.loadMistakeBank?.();
    if (window.AiSpeakingCoach && typeof window.AiSpeakingCoach.onAuthChanged === "function") {
      window.AiSpeakingCoach.onAuthChanged();
    }
    const nextDay = this.getNextRecommendedRoadmapDay();
    this.state.activeRoadmapDay = nextDay;
    const dayObj = (window.Roadmap48Data?.days || []).find(d => d.day === nextDay);
    if (dayObj) this.state.activeRoadmapPhase = dayObj.phaseId;

    this.state.keyGateError = "";
    if (!this.hasEspKeyAccess()) {
      this.stopTacn1FinalTimer?.(true);
      this.stopTacn1Audio?.();
    }
    if (!authUser) {
      this.stopJpExamTimer?.();
      if (window.AiSpeakingCoach && typeof window.AiSpeakingCoach.stopAudioAndMic === "function") {
        window.AiSpeakingCoach.stopAudioAndMic();
      }
    } else {
      this.scheduleProgressSync();
    }
    this.updateSidebarStats();
    this.renderSidebarEspFolders?.();
    this.render();
  },

  onKeyGateInput(val) {
    this.state.keyGateInput = val;
    if (this.state.keyGateError) {
      this.state.keyGateError = "";
    }
  },

  async submitActivateEspKey() {
    if (this.state.keyGateSubmitting) return;
    const authUser = this.getAuthenticatedUser();
    if (!authUser) {
      this.state.keyGateError = "Bạn bắt buộc phải đăng nhập tài khoản trước khi nạp Key API.";
      this.render();
      window.AuthSystem?.openModal?.("login");
      return;
    }

    const inputEl = document.getElementById("moduleApiKeyInput") || document.getElementById("espApiKeyInput");
    const rawKey = String(inputEl ? inputEl.value : this.state.keyGateInput || "").trim();
    this.state.keyGateInput = rawKey;

    if (!rawKey) {
      this.state.keyGateError = "Vui lòng nhập mã Key API do Admin cấp.";
      this.render();
      return;
    }

    if (!rawKey.toLowerCase().startsWith("anyht")) {
      this.state.keyGateError = "Mã Key API không chính xác. Vui lòng kiểm tra lại hoặc inbox Admin để nhận Key!";
      window.AudioEngine?.playTone?.("error");
      this.render();
      return;
    }

    this.state.keyGateSubmitting = true;
    this.state.keyGateError = "";
    this.render();

    try {
      const res = await fetch("/api/auth/activate-key", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          apiKey: rawKey,
          id: authUser.id,
          email: authUser.email
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        if (data && data.requireLogin && window.AuthSystem) {
          window.AuthSystem.currentUser = null;
          localStorage.removeItem("anyht_current_user");
          window.AuthSystem.updateAuthWidgets();
        }
        throw new Error((data && data.message) || "Không thể kích hoạt Key API.");
      }

      if (window.AuthSystem && data.user) {
        window.AuthSystem.currentUser = data.user;
        localStorage.setItem("anyht_current_user", JSON.stringify(data.user));
        window.AuthSystem.updateAuthWidgets();
      }

      this.state.keyGateSubmitting = false;
      this.state.keyGateInput = "";
      this.state.keyGateError = "";
      this.closeAppModal();

      // Nếu học viên vừa kích hoạt Key của 1 cấp Tiếng Nhật (N5..N1), tự chuyển sang đúng cấp vừa mở khóa
      const newScopes = Array.isArray(data.newlyUnlockedScopes) ? data.newlyUnlockedScopes : (data.scopes || []);
      const jpMapRev = { jp_n5: "N5", jp_n4: "N4", jp_n3: "N3", jp_n2: "N2", jp_n1: "N1" };
      if (this.state.activeTab === "japanese_n5") {
        const curLvl = this.getActiveJpLevel ? this.getActiveJpLevel() : "N5";
        if (!this.hasKeyScope(this.getJpLevelScopeId(curLvl))) {
          const unlockedJpScope = newScopes.find(s => jpMapRev[s]);
          if (unlockedJpScope && typeof this.switchJpLevel === "function") {
            this.switchJpLevel(jpMapRev[unlockedJpScope]);
          }
        }
      }

      window.AudioEngine?.playTone?.("success");
      this.updateSidebarStats();
      this.renderSidebarEspFolders?.();
      this.render();
      this.toast(
        data.message || `Đã kích hoạt <strong>${data.key}</strong> thành công!`,
        "success"
      );
    } catch (err) {
      this.state.keyGateSubmitting = false;
      this.state.keyGateError = err.message || "Kích hoạt Key API không thành công.";
      window.AudioEngine?.playTone?.("error");
      this.render();
    }
  },

  renderModuleKeyGate(scopeId, extraTopHtml = "") {
    const authUser = this.getAuthenticatedUser();
    const meta = this.KEY_SCOPE_META[scopeId] || this.KEY_SCOPE_META.roadmap48;
    const unlockedScopes = this.getUserUnlockedScopes();
    const escHtml = s =>
      String(s || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    const ownedChips = unlockedScopes.length
      ? unlockedScopes.map(id => {
          const m = this.KEY_SCOPE_META[id];
          return `<span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">✓ ${escHtml(m ? m.short : id)}</span>`;
        }).join("")
      : "";

    return `
      <div class="space-y-4 view-animate">
        ${extraTopHtml}
        <div id="moduleKeyRequiredGate" data-required-scope="${escHtml(scopeId)}" class="max-w-xl mx-auto py-2 sm:py-5">
          <div class="academic-card overflow-hidden border-slate-200 shadow-xl">
            <div class="bg-gradient-to-br ${meta.heroCls} jp-hero-pattern text-white p-6 sm:p-7 space-y-3 relative overflow-hidden">
              <div class="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10 blur-3xl pointer-events-none"></div>
              <div class="relative z-10 space-y-2.5">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-[11px] font-extrabold">
                  <i class="fa-solid fa-key text-[10px]"></i>
                  <span>${escHtml(meta.badge)}</span>
                </div>
                <div class="flex items-start gap-3.5 pt-0.5">
                  <span class="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 text-white flex items-center justify-center ${meta.isTextIcon ? "font-jp font-black text-base" : "text-lg"} shrink-0 shadow-inner">
                    ${meta.isTextIcon ? escHtml(meta.icon) : `<i class="fa-solid ${meta.icon}"></i>`}
                  </span>
                  <div class="space-y-1 min-w-0">
                    <h1 class="text-lg sm:text-xl font-display font-extrabold leading-snug text-white">
                      Mở Khóa ${escHtml(meta.title)}
                    </h1>
                    <p class="text-xs text-slate-200/90 leading-relaxed">
                      ${escHtml(meta.desc)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div class="p-6 sm:p-7 space-y-5 bg-white">
              <div class="p-3.5 rounded-2xl border bg-slate-50/90 border-slate-200/90 space-y-2">
                <div class="flex items-center justify-between gap-2 text-xs">
                  <span class="font-extrabold text-slate-800 flex items-center gap-2">
                    <span class="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] flex items-center justify-center font-mono">✓</span>
                    <span>Tài khoản: ${escHtml(authUser ? authUser.fullName : "Học viên")}</span>
                  </span>
                  <span class="text-[11px] font-mono text-slate-500 truncate max-w-[180px]">${escHtml(authUser ? authUser.email : "")}</span>
                </div>
                ${ownedChips ? `
                  <div class="pt-1.5 border-t border-slate-200/70 space-y-1">
                    <span class="text-[10.5px] font-bold text-slate-500 block">Các phần tài khoản bạn đã mở khóa (${unlockedScopes.length}/11):</span>
                    <div class="flex flex-wrap gap-1">${ownedChips}</div>
                  </div>
                ` : `
                  <p class="text-[11px] text-amber-800 bg-amber-50/80 border border-amber-200/70 px-2.5 py-1.5 rounded-xl">
                    Tài khoản của bạn hiện chưa kích hoạt Key API cho phần học nào.
                  </p>
                `}
              </div>

              <form onsubmit="event.preventDefault(); App.submitActivateEspKey()" class="space-y-3">
                <label for="moduleApiKeyInput" class="text-xs font-extrabold text-slate-900 flex items-center justify-between gap-2">
                  <span class="flex items-center gap-2">
                    <span class="w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] flex items-center justify-center font-mono">🔑</span>
                    <span>Nhập mã Key API mở khóa <span class="text-indigo-700">${escHtml(meta.short)}</span></span>
                  </span>
                  <span class="text-[10px] font-bold text-slate-400">1 Key / 1 Tài khoản</span>
                </label>

                ${this.state.keyGateError ? `
                  <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 flex items-start gap-2.5">
                    <i class="fa-solid fa-circle-exclamation mt-0.5 shrink-0"></i>
                    <span>${escHtml(this.state.keyGateError)}</span>
                  </div>
                ` : ""}

                <div class="relative">
                  <i class="fa-solid fa-key absolute left-4 top-1/2 -translate-y-1/2 text-amber-600 text-xs"></i>
                  <input
                    id="moduleApiKeyInput"
                    type="text"
                    ${this.state.keyGateSubmitting ? "disabled" : ""}
                    autocomplete="off"
                    spellcheck="false"
                    value="${escHtml(this.state.keyGateInput || "")}"
                    oninput="App.onKeyGateInput(this.value)"
                    placeholder="Nhập mã anyht-XXXX-XXXX-XXXX do Admin cấp..."
                    class="w-full pl-10 pr-4 py-3.5 rounded-xl bg-slate-50 border border-slate-300 focus:bg-white focus:border-indigo-600 focus:outline-none font-mono text-xs sm:text-sm font-bold text-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  ${this.state.keyGateSubmitting ? "disabled" : ""}
                  class="w-full py-3.5 rounded-xl font-display font-extrabold text-xs sm:text-sm transition flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white shadow-md cursor-pointer"
                >
                  <i class="fa-solid ${this.state.keyGateSubmitting ? "fa-spinner fa-spin" : "fa-unlock-keyhole"}"></i>
                  <span>${this.state.keyGateSubmitting ? "Đang kiểm tra Key API..." : `Kích Hoạt Mở Khóa ${escHtml(meta.short)}`}</span>
                </button>
              </form>

              <div class="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-500">
                <span class="font-medium text-slate-600"><i class="fa-regular fa-comment-dots text-indigo-500 mr-1"></i>Muốn học phần này? Hãy <strong>inbox Admin</strong> để được cấp Key API riêng!</span>
                <button type="button" onclick="App.switchTab('dashboard')" class="font-bold text-slate-700 hover:text-indigo-600 self-start sm:self-auto">
                  ← Về Tổng quan
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  openQuickKeyActivationModal() {
    const authUser = this.getAuthenticatedUser();
    if (!authUser) {
      window.AuthSystem?.openModal?.("login");
      return;
    }
    const mount = document.getElementById("appModalContainer");
    if (!mount) return;
    const unlocked = this.getUserUnlockedScopes();
    const allIds = Object.keys(this.KEY_SCOPE_META);

    mount.innerHTML = `
      <div class="fixed inset-0 z-[10008] bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-4" onclick="if(event.target===this) App.closeAppModal()">
        <div class="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 view-animate">
          <div class="p-5 bg-slate-900 text-white flex items-center justify-between">
            <div>
              <span class="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300 block">KÍCH HOẠT THÊM HỌC PHẦN MỚI</span>
              <h3 class="text-base font-display font-extrabold">Nạp Key API Mở Khóa Từng Phần (${unlocked.length}/${allIds.length})</h3>
            </div>
            <button type="button" onclick="App.closeAppModal()" class="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <div class="p-5 sm:p-6 space-y-4">
            <div class="space-y-1.5">
              <span class="text-[11px] font-extrabold text-slate-700 block">Trạng thái 11 phần học trên tài khoản của bạn:</span>
              <div class="flex flex-wrap gap-1.5">
                ${allIds.map(id => {
                  const m = this.KEY_SCOPE_META[id];
                  const on = unlocked.includes(id);
                  return `<span class="px-2 py-0.5 rounded-lg border text-[11px] font-bold ${on ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-slate-50 border-slate-200 text-slate-400"}">${on ? "✓" : "🔒"} ${m.short}</span>`;
                }).join("")}
              </div>
            </div>
            <form onsubmit="event.preventDefault(); App.submitActivateEspKey()" class="space-y-3">
              <input
                id="moduleApiKeyInput"
                type="text"
                autocomplete="off"
                spellcheck="false"
                placeholder="Dán mã anyht-XXXX-XXXX-XXXX do Admin cấp..."
                class="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 focus:bg-white focus:border-indigo-600 focus:outline-none font-mono text-xs sm:text-sm font-bold text-slate-900"
              />
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] text-slate-500">Inbox Admin để lấy mã Key cho phần bạn muốn học.</span>
                <button type="submit" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-display font-extrabold shadow-sm transition shrink-0">
                  Kích Hoạt Key
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  },

  renderEspKeyGate(targetTab) {
    return this.renderModuleKeyGate("it_esp");
  },

  updateSidebarStats() {
    this.updateMistakeBankBadge?.();
    const showArchive = this.isArchivedTacn1Visible();
    const archiveGroupEl = document.getElementById("sidebarArchiveGroup");
    if (archiveGroupEl) {
      archiveGroupEl.classList.toggle("hidden", !showArchive);
    }
    const srsUnlocked = this.hasKeyScope("srs");
    const srsBadge = document.getElementById("srsBadge");
    if (srsBadge) {
      if (srsUnlocked) {
        srsBadge.className = "text-[10.5px] font-mono font-bold px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200/80 shrink-0";
        srsBadge.textContent = this.state.srsCards.length;
      } else {
        srsBadge.className = "text-[9.5px] font-mono font-extrabold px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 shrink-0 inline-flex items-center gap-0.5";
        srsBadge.innerHTML = '<i class="fa-solid fa-lock text-[8px]"></i><span>Key</span>';
      }
    }

    const aiEnUnlocked = this.hasKeyScope("ai_en");
    const aiJpUnlocked = this.hasKeyScope("ai_jp");
    const aiNavBadge = document.getElementById("aiSpeakingNavBadge");
    if (aiNavBadge) {
      if (aiEnUnlocked && aiJpUnlocked) {
        aiNavBadge.className = "text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0";
        aiNavBadge.textContent = "EN·JP";
      } else if (aiEnUnlocked || aiJpUnlocked) {
        aiNavBadge.className = "text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0";
        aiNavBadge.textContent = aiEnUnlocked ? "EN ✓" : "JP ✓";
      } else {
        aiNavBadge.className = "text-[9.5px] font-mono font-extrabold px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 shrink-0 inline-flex items-center gap-0.5";
        aiNavBadge.innerHTML = '<i class="fa-solid fa-lock text-[8px]"></i><span>Key</span>';
      }
    }

    const espUnlocked = this.hasEspKeyAccess();
    const itEspBadge = document.getElementById("itEspBadge");
    if (itEspBadge) {
      if (espUnlocked) {
        itEspBadge.className =
          "text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 shrink-0";
        itEspBadge.innerHTML = "Lưu trữ";
      } else {
        itEspBadge.className =
          "text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 shrink-0 inline-flex items-center gap-1";
        itEspBadge.innerHTML = '<i class="fa-solid fa-lock text-[9px] text-amber-600"></i><span>Key</span>';
      }
    }

    const tacn1Badge = document.getElementById("tacn1Badge");
    if (tacn1Badge) {
      if (espUnlocked) {
        tacn1Badge.className =
          "text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 shrink-0";
        tacn1Badge.innerHTML = "Lưu trữ";
      } else {
        tacn1Badge.className =
          "text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 shrink-0 inline-flex items-center gap-1";
        tacn1Badge.innerHTML = '<i class="fa-solid fa-lock text-[9px] text-amber-600"></i><span>Key</span>';
      }
    }

    const jpSideAiBadge = document.getElementById("jpSideAiBadge");
    if (jpSideAiBadge) {
      if (aiJpUnlocked) {
        jpSideAiBadge.className = "text-[9.5px] font-mono font-extrabold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0";
        jpSideAiBadge.innerHTML = "✓ Key";
      } else {
        jpSideAiBadge.className = "text-[9.5px] font-mono font-extrabold px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 shrink-0 inline-flex items-center gap-0.5";
        jpSideAiBadge.innerHTML = '<i class="fa-solid fa-lock text-[8px]"></i><span>Key</span>';
      }
    }

    const done48Count = Object.values(this.state.completedRoadmapDays).filter(Boolean).length;
    const roadmapUnlocked = this.hasKeyScope("roadmap48");
    const roadmapBadge = document.getElementById("roadmap48Badge");
    if (roadmapBadge) {
      if (roadmapUnlocked) {
        roadmapBadge.className = "text-[10.5px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 shrink-0";
        roadmapBadge.textContent = `${done48Count}/48`;
      } else {
        roadmapBadge.className = "text-[9.5px] font-mono font-extrabold px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 shrink-0 inline-flex items-center gap-0.5";
        roadmapBadge.innerHTML = '<i class="fa-solid fa-lock text-[8px]"></i><span>Key</span>';
      }
    }

    const doneJpCount = typeof this.getJpCompletedCount === "function" ? this.getJpCompletedCount() : 0;
    const totalJpCount = typeof this.getJpTotalLessonsCount === "function" ? this.getJpTotalLessonsCount() : 111;
    const anyJpUnlocked = this.hasAnyJpLevelKey();
    const jpBadge = document.getElementById("japaneseN5Badge");
    if (jpBadge) {
      if (anyJpUnlocked) {
        jpBadge.className = "text-[10.5px] font-mono font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200/80";
        jpBadge.textContent = `${doneJpCount}/${totalJpCount}`;
      } else {
        jpBadge.className = "text-[9.5px] font-mono font-extrabold px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 inline-flex items-center gap-0.5";
        jpBadge.innerHTML = '<i class="fa-solid fa-lock text-[8px]"></i><span>Key</span>';
      }
    }
    if (typeof this.syncJpSidebar === "function") this.syncJpSidebar();

    const xpFormatted = Math.max(0, Number(this.state.user.xp) || 0).toLocaleString("vi-VN");
    const streakVal = Math.max(0, Number(this.state.user.streak) || 0);
    const checkedToday = Boolean(this.state.user.checkedInToday);

    const headerAttEl = document.getElementById("headerAttendanceMount");
    if (headerAttEl) {
      if (checkedToday) {
        headerAttEl.innerHTML = `
          <button
            type="button"
            onclick="App.openCheckinModal()"
            title="Đã điểm danh hôm nay • Nhấp để xem lịch chuỗi ngày học & hạng XP"
            class="flex items-center gap-2 sm:gap-2.5 bg-white hover:bg-slate-50 border border-slate-200/90 hover:border-indigo-300 px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs shadow-sm transition whitespace-nowrap"
          >
            <span class="flex items-center gap-1 font-extrabold text-amber-600">
              <i class="fa-solid fa-fire text-orange-500"></i>
              <span>${streakVal}</span>
              <span class="hidden sm:inline font-semibold text-slate-600">ngày</span>
              <i class="fa-solid fa-circle-check text-[10px] text-emerald-500 ml-0.5"></i>
            </span>
            <span class="hidden md:block w-px h-3.5 bg-slate-200"></span>
            <span class="hidden md:flex items-center gap-1 font-extrabold text-indigo-600 font-mono">
              <i class="fa-solid fa-bolt text-indigo-500"></i>
              <span>${xpFormatted}</span>
              <span class="text-[11px] font-sans font-semibold text-slate-500">XP</span>
            </span>
          </button>
        `;
      } else {
        headerAttEl.innerHTML = `
          <div
            onclick="App.openCheckinModal()"
            role="button"
            tabindex="0"
            title="Bạn chưa điểm danh hôm nay • Nhấp để điểm danh nhận +25 XP!"
            class="flex items-center gap-1.5 sm:gap-2.5 bg-amber-50/70 hover:bg-amber-50 border border-amber-300/90 pl-2.5 pr-1.5 sm:px-3 py-1 rounded-full text-xs shadow-sm transition cursor-pointer whitespace-nowrap"
          >
            <span class="flex items-center gap-1 font-extrabold text-amber-700">
              <i class="fa-solid fa-fire text-amber-500"></i>
              <span>${streakVal}</span>
              <span class="hidden lg:inline font-semibold text-amber-800/80">ngày</span>
            </span>
            <button
              type="button"
              onclick="event.stopPropagation(); App.performDailyCheckin(true)"
              class="px-2 sm:px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white text-[10px] sm:text-[11px] font-extrabold shadow-sm inline-flex items-center gap-1 transition"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
              <span>Điểm danh</span>
            </button>
            <span class="hidden md:block w-px h-3.5 bg-amber-200/90"></span>
            <span class="hidden md:flex items-center gap-1 font-extrabold text-indigo-600 font-mono pr-0.5">
              <i class="fa-solid fa-bolt text-indigo-500"></i>
              <span>${xpFormatted}</span>
              <span class="text-[11px] font-sans font-semibold text-slate-500">XP</span>
            </span>
          </div>
        `;
      }
    }

    const mobileAttEl = document.getElementById("mobileAttendanceMount");
    if (mobileAttEl) {
      mobileAttEl.innerHTML = `
        <div class="p-3 rounded-2xl ${checkedToday ? "bg-slate-50 border border-slate-200/90" : "bg-amber-50/80 border border-amber-200"} space-y-2">
          <div class="flex items-center justify-between text-xs">
            <span class="flex items-center gap-1.5 font-extrabold text-amber-600">
              <i class="fa-solid fa-fire text-orange-500"></i>
              <span>${streakVal} ngày liên tiếp</span>
            </span>
            <span class="flex items-center gap-1 font-extrabold text-indigo-600 font-mono">
              <i class="fa-solid fa-bolt text-indigo-500"></i>
              <span>${xpFormatted} XP</span>
            </span>
          </div>
          <button
            type="button"
            onclick="${checkedToday ? "App.openCheckinModal()" : "App.performDailyCheckin(true)"}"
            class="w-full py-2 px-3 rounded-xl text-xs font-extrabold transition flex items-center justify-center gap-1.5 ${
              checkedToday
                ? "bg-white border border-slate-200 text-emerald-700"
                : "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm"
            }"
          >
            <i class="fa-solid ${checkedToday ? "fa-calendar-check" : "fa-fire"}"></i>
            <span>${checkedToday ? "Đã điểm danh hôm nay • Xem lịch" : "Điểm danh hôm nay (+25 XP)"}</span>
          </button>
        </div>
      `;
    }

    const mobileItLock = document.getElementById("mobileItEspLock");
    if (mobileItLock) mobileItLock.classList.toggle("hidden", espUnlocked);
    const mobileTacn1Lock = document.getElementById("mobileTacn1Lock");
    if (mobileTacn1Lock) mobileTacn1Lock.classList.toggle("hidden", espUnlocked);

    const unitProgressEl = document.getElementById("sidebarUnitProgress");
    if (unitProgressEl) {
      const authUser = this.getAuthenticatedUser();
      const p48 = Math.round((done48Count / 48) * 100);
      const pJp = Math.round((doneJpCount / Math.max(1, totalJpCount)) * 100);
      const espIds = ["unit1", "unit2", "unit3", "unit4", "unit5", "unit6", "unit7", "unit8", "revision"];
      const espAvg = Math.round(
        espIds.reduce((sum, id) => sum + this.calculateUnitMetrics(id).overallPercent, 0) / espIds.length
      );

      const cloudOpen = Boolean(this.state.sidebarCloudExpanded);
      unitProgressEl.innerHTML = `
        <div class="p-2.5 rounded-2xl bg-slate-50/90 border border-slate-200/80 space-y-2">
          <div
            role="button"
            tabindex="0"
            onclick="App.toggleSidebarCloudCard()"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();App.toggleSidebarCloudCard();}"
            class="flex items-center justify-between gap-2 cursor-pointer select-none"
            title="Nhấp để thu gọn hoặc mở rộng bảng Tiến độ đám mây"
          >
            <span class="text-[10.5px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <i class="fa-solid fa-cloud text-[10px] ${authUser ? "text-emerald-500" : "text-slate-400"}"></i>
              <span>Tiến độ đám mây</span>
            </span>
            <span class="flex items-center gap-1.5">
              ${
                authUser
                  ? `<span class="text-[9.5px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full">Đã bật</span>`
                  : `<span onclick="event.stopPropagation(); window.AuthSystem && window.AuthSystem.openModal('login')" class="text-[9.5px] font-extrabold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-1.5 py-0.5 rounded-full transition">Đăng nhập</span>`
              }
              <i class="fa-solid fa-chevron-down text-[9px] text-slate-400 transition-transform duration-200 ${cloudOpen ? "rotate-180" : ""}"></i>
            </span>
          </div>

          ${cloudOpen ? `
            <div class="space-y-2 pt-0.5">
              <div class="space-y-1 cursor-pointer group" onclick="App.switchTab('roadmap48')">
                <div class="flex items-center justify-between text-[11.5px]">
                  <span class="font-semibold text-slate-700 group-hover:text-emerald-700 transition">48 Ngày Tiếng Anh</span>
                  <span class="font-mono font-bold text-emerald-600">${done48Count}/48 (${p48}%)</span>
                </div>
                <div class="w-full h-1.5 bg-slate-200/80 rounded-full overflow-hidden">
                  <div class="h-full bg-emerald-500 rounded-full transition-all duration-300" style="width: ${p48}%"></div>
                </div>
              </div>

              <div class="space-y-1 cursor-pointer group" onclick="App.switchTab('japanese_n5')">
                <div class="flex items-center justify-between text-[11.5px]">
                  <span class="font-semibold text-slate-700 group-hover:text-rose-700 transition">Tiếng Nhật N5–N1</span>
                  <span class="font-mono font-bold text-rose-600">${doneJpCount}/${totalJpCount} (${pJp}%)</span>
                </div>
                <div class="w-full h-1.5 bg-slate-200/80 rounded-full overflow-hidden">
                  <div class="h-full bg-gradient-to-r from-rose-500 via-violet-500 to-amber-500 rounded-full transition-all duration-300" style="width: ${pJp}%"></div>
                </div>
              </div>

              ${showArchive ? `
                <div class="flex items-center justify-between text-[11.5px] cursor-pointer group pt-1 border-t border-slate-200/60" onclick="App.switchTab('archive')">
                  <span class="font-medium text-slate-500 group-hover:text-slate-800 transition"><i class="fa-solid fa-box-archive text-[10px] mr-1"></i>Lưu trữ: CNTT 1</span>
                  <span class="font-mono font-bold text-slate-600">${espUnlocked ? `${espAvg}%` : "Lưu trữ"}</span>
                </div>
              ` : ""}
            </div>
          ` : `
            <div class="grid grid-cols-2 gap-1.5 text-[11px] pt-0.5">
              <button type="button" onclick="App.switchTab('roadmap48')" class="px-2 py-1 rounded-lg bg-white border border-slate-200/80 hover:border-emerald-300 flex items-center justify-between">
                <span class="font-semibold text-slate-600">🇬🇧 Anh</span>
                <span class="font-mono font-bold text-emerald-600">${done48Count}/48</span>
              </button>
              <button type="button" onclick="App.switchTab('japanese_n5')" class="px-2 py-1 rounded-lg bg-white border border-slate-200/80 hover:border-rose-300 flex items-center justify-between">
                <span class="font-semibold text-slate-600">🇯🇵 Nhật</span>
                <span class="font-mono font-bold text-rose-600">${doneJpCount}/${totalJpCount}</span>
              </button>
            </div>
          `}
        </div>
      `;
    }
  },

  toast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const themes = {
      success: {
        wrap: "bg-white border-emerald-200 text-slate-800 shadow-xl shadow-emerald-900/5",
        iconWrap: "bg-emerald-100 text-emerald-600",
        icon: "fa-circle-check"
      },
      error: {
        wrap: "bg-white border-rose-200 text-slate-800 shadow-xl shadow-rose-900/5",
        iconWrap: "bg-rose-100 text-rose-600",
        icon: "fa-circle-exclamation"
      },
      info: {
        wrap: "bg-white border-indigo-200 text-slate-800 shadow-xl shadow-indigo-900/5",
        iconWrap: "bg-indigo-100 text-indigo-600",
        icon: "fa-circle-info"
      }
    };
    const t = themes[type] || themes.info;

    const el = document.createElement("div");
    el.className = `pointer-events-auto p-3.5 rounded-2xl border flex items-start gap-3 view-animate ${t.wrap}`;
    el.innerHTML = `
      <div class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-sm ${t.iconWrap}">
        <i class="fa-solid ${t.icon}"></i>
      </div>
      <div class="text-xs leading-relaxed pt-0.5 flex-1 font-medium">${message}</div>
      <button type="button" class="text-slate-400 hover:text-slate-600 text-xs px-1" onclick="this.parentElement.remove()">
        <i class="fa-solid fa-xmark"></i>
      </button>
    `;
    container.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.remove();
    }, 3600);
  },

  openResetConfirmModal() {
    this.closeMobileSidebar();
    const mount = document.getElementById("appModalContainer");
    if (!mount) return;

    mount.innerHTML = `
      <div class="fixed inset-0 z-[10005] bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4" onclick="if(event.target === this) App.closeAppModal()">
        <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 view-animate">
          <div class="flex items-start gap-3.5">
            <div class="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center text-lg shrink-0">
              <i class="fa-solid fa-triangle-exclamation"></i>
            </div>
            <div class="space-y-1">
              <h3 class="text-base font-display font-extrabold text-slate-900">Đặt lại toàn bộ tiến độ học tập?</h3>
              <p class="text-xs text-slate-600 leading-relaxed">
                Thao tác này sẽ đưa kết quả Lộ trình 48 Ngày, điểm kiểm tra Tiếng Anh CNTT và thẻ nhớ Flashcard về trạng thái ban đầu.
              </p>
            </div>
          </div>
          <div class="flex items-center justify-end gap-2.5 pt-2">
            <button type="button" onclick="App.closeAppModal()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition">
              Hủy bỏ
            </button>
            <button type="button" onclick="App.confirmResetAllProgress()" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm transition">
              Xác nhận đặt lại
            </button>
          </div>
        </div>
      </div>
    `;
  },

  closeAppModal() {
    const mount = document.getElementById("appModalContainer");
    if (mount) mount.innerHTML = "";
  },

  confirmResetAllProgress() {
    this.closeAppModal();
    this.resetAllProgress();
  },

  resetAllProgress() {
    const srsKey = this.getScopedStudyKey("anyht_english_srs");
    const doneKey = this.getScopedStudyKey("anyht_roadmap48_done");
    const scoreKey = this.getScopedStudyKey("anyht_roadmap48_scores");
    const audioKey = this.getScopedStudyKey("anyht_roadmap48_audio_scores");
    if (srsKey) localStorage.removeItem(srsKey);
    if (doneKey) localStorage.removeItem(doneKey);
    if (scoreKey) localStorage.removeItem(scoreKey);
    if (audioKey) localStorage.removeItem(audioKey);
    localStorage.removeItem("anyht_english_srs");
    localStorage.removeItem("anyht_roadmap48_done");
    localStorage.removeItem("anyht_roadmap48_scores");
    localStorage.removeItem("anyht_roadmap48_audio_scores");
    localStorage.removeItem("anyht_esp_unit_best_scores");
    localStorage.removeItem("anyht_tacn1_final_history");
    localStorage.removeItem("anyht_user_xp");
    localStorage.removeItem(this.getAttendanceStorageKey());
    this.resetJpProgressForCurrentUser?.();
    if (this.state.mistakeBank) {
      this.state.mistakeBank.items = [];
      this.saveMistakeBank?.();
    }

    this.stopTacn1FinalTimer?.(true);
    this.state.tacn1Final = null;
    this.state.completedRoadmapDays = {};
    this.state.roadmapBestScores = {};
    this.state.audioBestScores = {};
    this.state.espUnitBestScores = {};
    this.state.roadmapQuizAnswers = {};
    this.state.roadmapTestInputs = {};
    this.state.roadmapTestChoices = {};
    this.state.roadmapTestSubmitted = {};
    this.state.typingInputs = {};
    this.state.typingChecked = {};
    this.state.typingHintShown = {};
    this.state.typingFinished = {};
    ["unit1", "unit2", "unit3", "unit4", "unit5", "unit6", "unit7", "unit8", "revision"].forEach(uid => {
      this.ensureShuffledOrder(uid, true);
    });
    this.ensureShuffledOrder("day1", true);
    this.state.typingCursor = 0;
    this.state.mcqAnswers = {};
    this.state.clozeAnswers = {};
    this.state.matchingAnswers = {};
    this.state.translationResults = {};
    this.state.user.xp = 0;
    this.state.user.streak = 0;
    this.state.user.longestStreak = 0;
    this.state.user.checkinDates = [];
    this.state.user.claimedXpKeys = [];
    this._claimedXpSet = new Set();
    this.state.user.checkedInToday = false;
    this.state.user.lastCheckinDate = "";
    this.state.srsCards = [...window.CoreData.initialSrsCards];
    this.scheduleProgressSync({ resetProgress: true });
    this.state.activeRoadmapDay = 1;
    this.state.activeRoadmapPhase = "phase1";
    this.state.isExamModalOpen = false;

    this.updateSidebarStats();
    this.render();
    this.toast("Đã đặt lại toàn bộ dữ liệu học tập về trạng thái ban đầu.", "info");
  },

  continueCurrentRoadmapDay() {
    const targetDay = this.getNextRecommendedRoadmapDay();
    this.state.activeTab = "roadmap48";
    this.selectRoadmapDay(targetDay);
    this.switchTab("roadmap48");
  },

  openEspUnitDirect(unitId, stepId = "step1_vocab") {
    this.state.activeUnit = unitId;
    this.state.espExpandedUnit = unitId;
    this.state.activeStep = stepId;
    this.switchTab("it_esp");
  },

  formatReadableTitle(rawTitle) {
    const cleaned = String(rawTitle || "").replace(/^UNIT\s*\d+:\s*/i, "").trim();
    if (!cleaned) return "";
    // If title is mostly ALL CAPS, convert nicely to Sentence case while keeping English keywords like "To Be", "IPA", "TOEIC", "IT"
    if (cleaned === cleaned.toUpperCase() && cleaned.length > 6) {
      const lower = cleaned.toLowerCase();
      return lower
        .charAt(0).toUpperCase() + lower.slice(1)
        .replace(/\bto be\b/gi, "To Be")
        .replace(/\bipa\b/gi, "IPA")
        .replace(/\btoeic\b/gi, "TOEIC")
        .replace(/\bit\b/gi, "IT");
    }
    return cleaned;
  },

  async switchTab(tab) {
    this.closeMobileSidebar();
    if (["archive", "it_esp", "tacn1_final"].includes(tab) && !this.isArchivedTacn1Visible()) {
      this.toast("Học phần Tiếng Anh CNTT 1 hiện đang được đóng trong kho lưu trữ hệ thống.", "info");
      tab = "dashboard";
    }
    const isTabChanged = this.state.activeTab !== tab;

    if (this.state.activeTab === "ai_speaking" && tab !== "ai_speaking" && window.AiSpeakingCoach) {
      window.AiSpeakingCoach.stopAudioAndMic();
    }

    this.state.activeTab = tab;
    if (tab === "japanese_n5" && this.isUserAuthenticated()) {
      const curJpLvl = typeof this.getActiveJpLevel === "function" ? this.getActiveJpLevel() : "N5";
      if (!this.hasKeyScope(this.getJpLevelScopeId(curJpLvl))) {
        const firstUnlockedLvl = ["N5", "N4", "N3", "N2", "N1"].find(lv => this.hasKeyScope(this.getJpLevelScopeId(lv)));
        if (firstUnlockedLvl && typeof this.switchJpLevel === "function") {
          this.state.activeJpLevel = firstUnlockedLvl;
          this.syncJpLevelDefaults?.(firstUnlockedLvl, this.state.jpLastLessonByLevel?.[firstUnlockedLvl]);
        }
      }
    }
    const isJpContext = tab === "japanese_n5" || (tab === "ai_speaking" && window.AiSpeakingCoach && window.AiSpeakingCoach.lang === "ja");
    this.state.jpSidebarExpanded = isJpContext;
    this.syncJpSidebarAccordion();
    if (tab !== "tacn1_final") {
      this.stopTacn1FinalTimer?.(true);
      this.stopTacn1Audio?.();
    }
    if (tab !== "japanese_n5") {
      this.stopJpExamTimer?.();
    }

    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === tab);
    });
    document.querySelectorAll(".mobile-nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.mobileTab === tab);
    });

    const titles = {
      dashboard: "Tổng Quan Học Tập",
      roadmap48: "Lộ Trình 48 Ngày Lấy Gốc",
      japanese_n5: "Tiếng Nhật JLPT N5 · N4 · N3 · N2 · N1 — Lộ Trình Dũng Mori",
      it_esp_2: "Tiếng Anh Chuyên Ngành CNTT 2 (Coming Soon)",
      archive: "Kho Lưu Trữ Học Phần — Tiếng Anh CNTT 1",
      it_esp: "Kho Lưu Trữ • Tiếng Anh Chuyên Ngành CNTT 1",
      tacn1_final: "Kho Lưu Trữ • Ôn Tập & Thi Thử Cuối Kỳ TACN 1",
      ai_speaking: "Luyện Nói Phản Xạ 1-1 Cùng AI (Tiếng Anh & Tiếng Nhật)",
      srs: "Flashcard Ghi Nhớ Dài Hạn (SM-2)",
      mistake_bank: "Sổ Tay Ôn Tập Câu Sai",
      admin: "Quản Trị Học Liệu & Hệ Thống"
    };
    const titleEl = document.getElementById("pageTitle");
    if (titleEl) titleEl.textContent = titles[tab] || "AnyhtEnglish";

    if (typeof this.renderSidebarEspFolders === "function") {
      this.renderSidebarEspFolders();
    }
    this.updateSidebarStats();
    this.render();

    if (this.isStudyAuthRequiredTab(tab) && !this.isUserAuthenticated()) {
      if (window.AuthSystem && !window.AuthSystem.isOpen) {
        window.AuthSystem.openModal("login");
      }
    }

    if (isTabChanged) {
      window.scrollTo({ top: 0, behavior: "instant" });
      const main = document.getElementById("mainView");
      if (main) {
        main.classList.remove("tab-enter");
        void main.offsetWidth;
        main.classList.add("tab-enter");
      }
    }

    window.ApiClient?.request?.("GET", `/api/views/${tab}`, null, this.state.user.role);
  },

  render() {
    const main = document.getElementById("mainView");
    if (!main) return;

    // Cổng bắt buộc đăng nhập cho toàn bộ các phần học tập để lưu tiến độ theo tài khoản
    if (this.isStudyAuthRequiredTab(this.state.activeTab) && !this.isUserAuthenticated()) {
      main.innerHTML = this.renderStudyAuthGate(this.state.activeTab);
      if (window.CharacterCustomizer && typeof window.CharacterCustomizer.onViewRendered === "function") {
        window.CharacterCustomizer.onViewRendered();
      }
      return;
    }

    if (this.state.activeTab === "ai_speaking" && window.AiSpeakingCoach) {
      window.AiSpeakingCoach.mountIntoMain(main);
      return;
    }

    if (this.state.activeTab === "dashboard") main.innerHTML = this.renderDashboard();
    else if (this.state.activeTab === "roadmap48") {
      main.innerHTML = this.hasKeyScope("roadmap48")
        ? this.renderRoadmap48()
        : this.renderModuleKeyGate("roadmap48");
    } else if (this.state.activeTab === "japanese_n5") {
      const jpLvl = typeof this.getActiveJpLevel === "function" ? this.getActiveJpLevel() : "N5";
      const jpScope = this.getJpLevelScopeId(jpLvl);
      main.innerHTML = this.hasKeyScope(jpScope)
        ? this.renderJapaneseN5()
        : this.renderModuleKeyGate(jpScope, typeof this.renderJpLevelGateSwitcherHtml === "function" ? this.renderJpLevelGateSwitcherHtml() : "");
    } else if (this.state.activeTab === "it_esp_2") main.innerHTML = this.renderItEsp2ComingSoon();
    else if (this.state.activeTab === "archive") {
      main.innerHTML = this.hasKeyScope("it_esp")
        ? this.renderArchiveHub()
        : this.renderModuleKeyGate("it_esp");
    } else if (this.state.activeTab === "it_esp") {
      main.innerHTML = this.renderArchivedModuleBanner("Tiếng Anh Chuyên Ngành CNTT 1 (Unit 1–8 & Đề cương)") +
        (this.hasKeyScope("it_esp") ? this.renderItEsp() : this.renderModuleKeyGate("it_esp"));
    } else if (this.state.activeTab === "tacn1_final") {
      main.innerHTML = this.renderArchivedModuleBanner("Ôn Tập & Thi Thử Cuối Kỳ — Tiếng Anh Chuyên Ngành 1") +
        (this.hasKeyScope("it_esp") ? this.renderTacn1Final() : this.renderModuleKeyGate("it_esp"));
    } else if (this.state.activeTab === "srs") {
      main.innerHTML = this.hasKeyScope("srs")
        ? this.renderSrs()
        : this.renderModuleKeyGate("srs");
    } else if (this.state.activeTab === "mistake_bank") {
      main.innerHTML = this.hasKeyScope("mistake_bank")
        ? this.renderMistakeBank()
        : this.renderModuleKeyGate("mistake_bank");
    } else if (this.state.activeTab === "admin") main.innerHTML = this.renderAdmin();

    if (this.state.typingFocusedKey) {
      const activeInput = document.getElementById(`input-${this.state.typingFocusedKey}`);
      if (activeInput) {
        activeInput.focus({ preventScroll: true });
        const len = activeInput.value.length;
        activeInput.setSelectionRange(len, len);
      }
    }

    if (window.CharacterCustomizer && typeof window.CharacterCustomizer.onViewRendered === "function") {
      window.CharacterCustomizer.onViewRendered();
    }
  },

  renderArchivedModuleBanner(moduleLabel) {
    return `
      <div class="mb-5 p-3.5 sm:p-4 rounded-2xl bg-slate-100/90 border border-slate-300/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="w-8 h-8 rounded-xl bg-slate-800 text-amber-300 flex items-center justify-center text-xs shrink-0">
            <i class="fa-solid fa-box-archive"></i>
          </span>
          <div class="min-w-0">
            <span class="text-[10px] font-mono font-extrabold uppercase tracking-wider text-slate-500 block">HỌC PHẦN ĐÃ ĐƯA VÀO KHO LƯU TRỮ</span>
            <p class="text-xs sm:text-[13px] font-bold text-slate-800 truncate">${moduleLabel}</p>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <button type="button" onclick="App.switchTab('archive')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-bold transition inline-flex items-center gap-1.5">
            <i class="fa-solid fa-arrow-left text-[10px]"></i>
            <span>Về Kho Lưu Trữ</span>
          </button>
          <button type="button" onclick="App.switchTab('it_esp_2')" class="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold shadow-sm transition inline-flex items-center gap-1.5">
            <i class="fa-solid fa-rocket text-[10px]"></i>
            <span>Tiếng Anh CNTT 2 (Coming Soon)</span>
          </button>
        </div>
      </div>
    `;
  },

  renderItEsp2ComingSoon() {
    const upcomingFeatures = [
      {
        icon: "fa-book-atlas",
        color: "bg-cyan-50 text-cyan-600 border-cyan-200",
        title: "Từ Vựng & Thuật Ngữ Chuyên Sâu CNTT 2",
        desc: "Hệ thống hóa từ vựng theo từng Unit của học phần Tiếng Anh CNTT 2 kèm phiên âm IPA, giọng đọc chuẩn Mỹ và phòng luyện gõ phản xạ."
      },
      {
        icon: "fa-book-open-reader",
        color: "bg-indigo-50 text-indigo-600 border-indigo-200",
        title: "Tách Bạch Reading Giáo Trình & Phiếu Bài Tập",
        desc: "Phân chia rõ ràng bài khóa nguyên văn trên lớp và bài tập điền từ Cloze, nối thuật ngữ, trắc nghiệm ngữ pháp chuyên ngành."
      },
      {
        icon: "fa-headphones-simple",
        color: "bg-violet-50 text-violet-600 border-violet-200",
        title: "Luyện Nghe Audio & Tự Luận Dịch Song Ngữ",
        desc: "Audio Tracks chuẩn giáo trình kèm transcript song ngữ và ngân hàng câu dịch tự luận Anh ⇄ Việt sát đề thi cuối kỳ."
      },
      {
        icon: "fa-file-signature",
        color: "bg-amber-50 text-amber-600 border-amber-200",
        title: "Đề Cương Tổng Hợp & Phòng Thi Thử Cuối Kỳ TACN 2",
        desc: "Tự động xáo trộn câu hỏi & đáp án sau mỗi lượt ôn, chấm điểm thang 10.00 và tự động gom lỗi vào Sổ Tay Câu Sai."
      }
    ];

    return `
      <div class="space-y-6 view-animate">
        <!-- HERO COMING SOON -->
        <section class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-cyan-900 text-white p-6 sm:p-10 shadow-xl">
          <div class="absolute -right-12 -top-12 w-72 h-72 rounded-full bg-cyan-400/15 blur-3xl pointer-events-none"></div>
          <div class="absolute left-12 -bottom-16 w-60 h-60 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none"></div>

          <div class="relative z-10 max-w-3xl space-y-4">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-400/15 border border-cyan-300/35 text-cyan-200 text-xs font-extrabold tracking-wide">
              <span class="w-2 h-2 rounded-full bg-cyan-300 animate-pulse"></span>
              <span>COMING SOON • HỌC PHẦN HỌC KỲ MỚI</span>
            </div>

            <h1 class="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold tracking-tight leading-tight">
              Tiếng Anh Chuyên Ngành CNTT 2
              <span class="block text-cyan-300 text-lg sm:text-xl font-bold mt-1.5">
                Đang biên soạn học liệu & chuẩn hóa ngân hàng đề cương
              </span>
            </h1>

            <p class="text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-2xl">
              Sau khi hoàn thành kỳ thi <strong>Tiếng Anh CNTT 1</strong> (đã được chuyển an toàn vào <strong>Kho Lưu Trữ</strong>), đội ngũ Admin đang cập nhật trọn bộ bài giảng, bài đọc giáo trình, bài nghe và đề thi thử cho học phần <strong>Tiếng Anh CNTT 2</strong>.
            </p>

            <div class="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onclick="App.continueCurrentRoadmapDay()"
                class="px-5 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-display font-extrabold text-xs sm:text-sm shadow-lg transition inline-flex items-center gap-2"
              >
                <i class="fa-solid fa-layer-group"></i>
                <span>Rèn nền tảng 48 Ngày trong lúc chờ</span>
              </button>
              ${this.isArchivedTacn1Visible() ? `
                <button
                  type="button"
                  onclick="App.switchTab('archive')"
                  class="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm transition inline-flex items-center gap-2"
                >
                  <i class="fa-solid fa-box-archive text-amber-300"></i>
                  <span>Xem lại Kho Lưu Trữ (TA CNTT 1)</span>
                </button>
              ` : ""}
            </div>
          </div>
        </section>

        <!-- UPCOMING MODULES PREVIEW -->
        <section class="space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-base sm:text-lg font-display font-extrabold text-slate-900">Các Hạng Mục Sắp Mở Trong Tiếng Anh CNTT 2</h2>
              <p class="text-xs text-slate-500">Thiết kế đồng bộ trải nghiệm học nhanh – nhớ lâu – sát đề thi thực tế</p>
            </div>
            <span class="px-3 py-1 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200 text-xs font-extrabold">
              <i class="fa-solid fa-hourglass-half mr-1"></i>Đang hoàn thiện nội dung
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${upcomingFeatures.map(f => `
              <div class="academic-card p-5 space-y-3 border border-slate-200/90 relative overflow-hidden">
                <div class="flex items-center justify-between">
                  <span class="w-10 h-10 rounded-xl border ${f.color} flex items-center justify-center text-sm">
                    <i class="fa-solid ${f.icon}"></i>
                  </span>
                  <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-extrabold uppercase tracking-wider">
                    Coming Soon
                  </span>
                </div>
                <div>
                  <h3 class="text-sm sm:text-base font-display font-extrabold text-slate-900">${f.title}</h3>
                  <p class="text-xs text-slate-600 mt-1 leading-relaxed">${f.desc}</p>
                </div>
              </div>
            `).join("")}
          </div>
        </section>

        <!-- NOTICE BANNER -->
        <section class="academic-card p-5 border-2 border-indigo-100 bg-gradient-to-r from-indigo-50/70 via-white to-cyan-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-start gap-3.5">
            <span class="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-sm shrink-0">
              <i class="fa-solid fa-bullhorn"></i>
            </span>
            <div class="space-y-0.5">
              <h3 class="text-sm font-display font-extrabold text-slate-900">Thông báo mở khóa sẽ hiển thị ngay khi học phần sẵn sàng</h3>
              <p class="text-xs text-slate-600 leading-relaxed">
                Trong thời gian chờ đợi, bạn có thể ôn lại các thẻ từ trong <strong>Flashcard Nhớ Lâu</strong>, rèn phản xạ với <strong>Luyện Nói AI 1-1</strong> hoặc củng cố ngữ pháp cùng <strong>48 Ngày Lấy Gốc</strong>.
              </p>
            </div>
          </div>
          <button type="button" onclick="App.switchTab('srs')" class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition shrink-0">
            Ôn Flashcard Ngay
          </button>
        </section>
      </div>
    `;
  },

  renderArchiveHub() {
    const unitIds = ["unit1", "unit2", "unit3", "unit4", "unit5", "unit6", "unit7", "unit8"];
    const unitMetrics = unitIds.map(id => this.calculateUnitMetrics(id));
    const revMetrics = this.calculateUnitMetrics("revision");
    const allM = [...unitMetrics, revMetrics];

    const totalVocab = unitMetrics.reduce((s, m) => s + m.vocabTotal, 0);
    const masteredVocab = unitMetrics.reduce((s, m) => s + m.vocabMastered, 0);
    const totalMcq = allM.reduce((s, m) => s + m.mcqTotal, 0);
    const correctMcq = allM.reduce((s, m) => s + m.mcqCorrect, 0);
    const avgPct = Math.round(allM.reduce((s, m) => s + m.overallPercent, 0) / allM.length);
    const espUnlocked = this.hasEspKeyAccess();

    const quickUnits = [
      { id: "unit1", label: "Unit 1: Working in IT" },
      { id: "unit2", label: "Unit 2: IT Systems" },
      { id: "unit3", label: "Unit 3: Data Comm" },
      { id: "unit4", label: "Unit 4: Databases" },
      { id: "unit5", label: "Unit 5: Choice & Costs" },
      { id: "unit6", label: "Unit 6: Interactions" },
      { id: "unit7", label: "Unit 7: Development" },
      { id: "unit8", label: "Unit 8: IT Solutions" },
      { id: "revision", label: "★ Đề cương cuối khóa", isRev: true }
    ];

    return `
      <div class="space-y-6 view-animate">
        <!-- ARCHIVE HERO -->
        <section class="rounded-3xl bg-gradient-to-br from-slate-800 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 shadow-lg relative overflow-hidden">
          <div class="absolute -right-10 -top-10 w-56 h-56 rounded-full bg-white/5 blur-2xl pointer-events-none"></div>
          <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div class="space-y-2 max-w-2xl">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-[11px] font-extrabold">
                <i class="fa-solid fa-box-archive"></i>
                <span>KHO LƯU TRỮ HỌC PHẦN ĐÃ HOÀN THÀNH</span>
              </span>
              <h1 class="text-xl sm:text-2xl font-display font-extrabold tracking-tight">
                Kho Lưu Trữ — Tiếng Anh Chuyên Ngành CNTT 1 (TACN 1)
              </h1>
              <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Học phần <strong>Tiếng Anh CNTT 1</strong> và <strong>Ôn Thi Cuối Kỳ TACN 1</strong> đã được đóng gói lưu trữ gọn gàng tại đây để nhường không gian chính cho học kỳ mới (<strong>Tiếng Anh CNTT 2 — Coming Soon</strong>). Toàn bộ tiến độ học và lịch sử thi thử của bạn vẫn được bảo toàn 100%.
              </p>
            </div>

            <div class="grid grid-cols-3 gap-2.5 shrink-0">
              <div class="rounded-2xl bg-white/10 border border-white/10 px-3.5 py-2.5 text-center">
                <div class="text-lg sm:text-xl font-display font-extrabold text-emerald-300">${avgPct}%</div>
                <div class="text-[10px] text-slate-300 font-semibold">Tiến độ lưu</div>
              </div>
              <div class="rounded-2xl bg-white/10 border border-white/10 px-3.5 py-2.5 text-center">
                <div class="text-lg sm:text-xl font-display font-extrabold text-white">${masteredVocab}/${totalVocab}</div>
                <div class="text-[10px] text-slate-300 font-semibold">Từ vựng IT 1</div>
              </div>
              <div class="rounded-2xl bg-white/10 border border-white/10 px-3.5 py-2.5 text-center">
                <div class="text-lg sm:text-xl font-display font-extrabold text-amber-300">${correctMcq}/${totalMcq}</div>
                <div class="text-[10px] text-slate-300 font-semibold">Trắc nghiệm</div>
              </div>
            </div>
          </div>
        </section>

        <!-- 2 ARCHIVED MODULES -->
        <section class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <!-- Card 1: Tiếng Anh CNTT 1 (8 Units + Revision) -->
          <div class="academic-card p-5 sm:p-6 space-y-4 border-2 border-slate-200 flex flex-col justify-between">
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2">
                <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 text-xs font-extrabold inline-flex items-center gap-1.5">
                  <i class="fa-solid fa-box-archive text-slate-500"></i>
                  <span>Lưu trữ #1 • Học phần chính khóa</span>
                </span>
                <span class="px-2.5 py-0.5 rounded-full ${espUnlocked ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-amber-50 text-amber-800 border-amber-200"} border text-[11px] font-bold">
                  ${espUnlocked ? "✓ Đã mở khóa" : "🔒 Yêu cầu Key API"}
                </span>
              </div>

              <div>
                <h2 class="text-base sm:text-lg font-display font-extrabold text-slate-900">
                  Tiếng Anh Chuyên Ngành CNTT 1 (Unit 1 – Unit 8)
                </h2>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                  Trọn bộ 8 Unit học thuật và Đề cương cuối khóa theo quy trình 5 bước: Từ vựng chuyên ngành, Luyện gõ, Thực hành Reading/Cloze/Matching, Tự luận dịch Anh ⇄ Việt và Kiểm tra Unit.
                </p>
              </div>

              <div class="flex flex-wrap gap-1.5 pt-1">
                ${quickUnits.map(u => `
                  <button
                    type="button"
                    onclick="App.openEspUnitDirect('${u.id}', '${u.isRev ? "step3_practice" : "step1_vocab"}')"
                    class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                      u.isRev
                        ? "bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-200"
                        : "bg-slate-50 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border-slate-200"
                    }"
                  >${u.label}</button>
                `).join("")}
              </div>
            </div>

            <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span class="text-xs text-slate-500 font-medium">Đã lưu ${avgPct}% tiến độ</span>
              <button
                type="button"
                onclick="App.switchTab('it_esp')"
                class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-indigo-700 text-white text-xs font-display font-extrabold shadow-sm transition inline-flex items-center gap-2"
              >
                <span>Mở Tiếng Anh CNTT 1</span>
                <i class="fa-solid fa-arrow-right text-[10px]"></i>
              </button>
            </div>
          </div>

          <!-- Card 2: Ôn Thi & Thi Thử Cuối Kỳ TACN 1 -->
          <div class="academic-card p-5 sm:p-6 space-y-4 border-2 border-amber-200/80 bg-gradient-to-br from-white to-amber-50/30 flex flex-col justify-between">
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2">
                <span class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 border border-amber-200 text-xs font-extrabold inline-flex items-center gap-1.5">
                  <i class="fa-solid fa-graduation-cap text-amber-700"></i>
                  <span>Lưu trữ #2 • Ngân hàng ôn thi</span>
                </span>
                <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 text-[11px] font-bold">
                  Đề 70 câu • 60 phút
                </span>
              </div>

              <div>
                <h2 class="text-base sm:text-lg font-display font-extrabold text-slate-900">
                  Ôn Tập Tổng Hợp & Thi Thử Cuối Kỳ — TACN 1
                </h2>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                  Gộp toàn bộ Listening Pearson, Trắc nghiệm MCQ, Reading Sách giáo trình, Reading Phiếu bài tập, Nối thuật ngữ, Dịch câu tự luận và Phòng Thi Thử 70 câu chuẩn mẫu trường.
                </p>
              </div>

              <div class="flex flex-wrap gap-1.5 pt-1">
                ${[
                  { sub: "part1_listening", label: "Listening" },
                  { sub: "part1_mcq", label: "Trắc nghiệm MCQ" },
                  { sub: "part3_reading_textbook", label: "Reading Sách giáo trình" },
                  { sub: "part3_reading_exercise", label: "Reading Bài tập" },
                  { sub: "part3_matching", label: "Nối thuật ngữ" },
                  { sub: "part4_translation", label: "Tự luận Dịch" },
                  { sub: "mock_exam", label: "★ Phòng Thi Thử 70 Câu" }
                ].map(item => `
                  <button
                    type="button"
                    onclick="App.switchTab('tacn1_final'); App.setTacn1SubTab && App.setTacn1SubTab('${item.sub}')"
                    class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border bg-white hover:bg-amber-50 text-slate-700 hover:text-amber-900 border-slate-200 transition"
                  >${item.label}</button>
                `).join("")}
              </div>
            </div>

            <div class="pt-3 border-t border-amber-100 flex items-center justify-between">
              <span class="text-xs text-slate-500 font-medium">Giữ nguyên lịch sử điểm thi</span>
              <button
                type="button"
                onclick="App.switchTab('tacn1_final')"
                class="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-display font-extrabold shadow-sm transition inline-flex items-center gap-2"
              >
                <span>Mở Ôn Thi TACN 1</span>
                <i class="fa-solid fa-arrow-right text-[10px]"></i>
              </button>
            </div>
          </div>
        </section>
      </div>
    `;
  },

  getGreetingByHour() {
    const h = new Date().getHours();
    if (h < 12) return "Chào buổi sáng";
    if (h < 18) return "Chào buổi chiều";
    return "Chào buổi tối";
  },

  renderDashboard() {
    const m1 = this.calculateUnitMetrics("unit1");
    const m2 = this.calculateUnitMetrics("unit2");
    const m3 = this.calculateUnitMetrics("unit3");
    const m4 = this.calculateUnitMetrics("unit4");
    const m5 = this.calculateUnitMetrics("unit5");
    const m6 = this.calculateUnitMetrics("unit6");
    const m7 = this.calculateUnitMetrics("unit7");
    const m8 = this.calculateUnitMetrics("unit8");
    const mRev = this.calculateUnitMetrics("revision");
    const coreUnitMetrics = [m1, m2, m3, m4, m5, m6, m7, m8];
    const allM = [...coreUnitMetrics, mRev];

    const totalVocabCount = coreUnitMetrics.reduce((s, x) => s + x.vocabTotal, 0);
    const totalMastered = coreUnitMetrics.reduce((s, x) => s + x.vocabMastered, 0);

    const totalMcqCount = allM.reduce((s, x) => s + x.mcqTotal, 0);
    const totalMcq = allM.reduce((s, x) => s + x.mcqCorrect, 0);

    const done48Count = Object.values(this.state.completedRoadmapDays).filter(Boolean).length;
    const percent48 = Math.round((done48Count / 48) * 100);
    const nextDay = this.getNextRecommendedRoadmapDay();
    const rm = window.Roadmap48Data;
    const nextDayObj = (rm?.days || []).find(d => d.day === nextDay) || { day: 1, title: "Đại từ, Tính từ sở hữu & Động từ To Be" };
    const cleanNextTitle = this.formatReadableTitle(nextDayObj.title);

    const authUser = this.getAuthenticatedUser();
    const learnerName = authUser && authUser.fullName ? authUser.fullName : "Học viên";
    const espUnlocked = this.hasEspKeyAccess();

    let espBestScores = {};
    try {
      espBestScores = this.state.espUnitBestScores || JSON.parse(localStorage.getItem("anyht_esp_unit_best_scores") || "{}");
    } catch (e) {}

    const espUnits = [
      {
        id: "unit1",
        badge: "Bài 1",
        title: "Working in IT — Môi trường làm việc CNTT",
        desc: "Vai trò nghề nghiệp IT, bảo mật mật khẩu, bài đọc Apple Inc. & dịch câu chuyên ngành.",
        metrics: m1,
        bestExam: espBestScores.unit1
      },
      {
        id: "unit2",
        badge: "Bài 2",
        title: "IT Systems — Hệ thống Phần cứng & Phần mềm",
        desc: "Linh kiện máy tính, thiết bị ngoại vi, phần mềm mã nguồn mở & đặc tả kỹ thuật.",
        metrics: m2,
        bestExam: espBestScores.unit2
      },
      {
        id: "unit3",
        badge: "Bài 3",
        title: "Data Communication — Truyền thông & Mạng máy tính",
        desc: "Mạng LAN/WAN, mô hình mạng (Star, Ring, Mesh), giao thức truyền tin & trình duyệt.",
        metrics: m3,
        bestExam: espBestScores.unit3
      },
      {
        id: "unit4",
        badge: "Bài 4",
        title: "Databases — Cơ sở dữ liệu & Bảng tính",
        desc: "Hệ quản trị CSDL (DBMS), khóa chính, truy vấn bản ghi, bảng tính, thiết bị NAS & phân quyền.",
        metrics: m4,
        bestExam: espBestScores.unit4
      },
      {
        id: "unit5",
        badge: "Bài 5",
        title: "Choice — Lựa chọn giải pháp & Chi phí CNTT",
        desc: "Lưu trữ web, mô hình định giá phần mềm (Tiered, Subscription, Freeware), TCO, CAD & báo giá.",
        metrics: m5,
        bestExam: espBestScores.unit5
      },
      {
        id: "unit6",
        badge: "Bài 6",
        title: "Interactions — Thương mại điện tử & Tương tác số",
        desc: "Hệ thống B2B/B2C, EDI, ví điện tử, NFC, mạng xã hội doanh nghiệp & hội nghị truyền hình MCU.",
        metrics: m6,
        bestExam: espBestScores.unit6
      },
      {
        id: "unit7",
        badge: "Bài 7",
        title: "Development — Phát triển Phần mềm & Website",
        desc: "Kiến trúc website, quy trình SDLC, gỡ lỗi mã nguồn, biểu đồ Gantt, phiên bản RC & cấu trúc cây.",
        metrics: m7,
        bestExam: espBestScores.unit7
      },
      {
        id: "unit8",
        badge: "Bài 8",
        title: "IT Solutions — Khắc phục sự cố & Hỗ trợ kỹ thuật",
        desc: "Quy trình chẩn đoán lỗi, hệ thống Help desk (Tier, Support ticket), bảo hành & an toàn lao động IT.",
        metrics: m8,
        bestExam: espBestScores.unit8
      },
      {
        id: "revision",
        badge: "Đề cương cuối khóa",
        isRevision: true,
        title: "End-of-Course Revision — Ôn tập tổng hợp (Trang 54–66)",
        desc: "Trọn bộ 50 câu trắc nghiệm (Câu 26–75), 4 bài đọc điền từ, 3 bảng nối thuật ngữ (30 câu) & 20 câu dịch song ngữ.",
        metrics: mRev,
        bestExam: espBestScores.revision
      }
    ];

    return `
      <div class="space-y-7 view-animate">
        <!-- HERO WELCOME & NEXT LESSON CTA -->
        <section class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 text-white p-6 sm:p-8 shadow-lg shadow-indigo-900/10">
          <div class="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-white/5 blur-2xl pointer-events-none"></div>
          <div class="absolute right-24 -bottom-16 w-52 h-52 rounded-full bg-cyan-400/10 blur-2xl pointer-events-none"></div>
          <div id="dashboardHeroCharacterPeek" class="absolute top-3 right-3 sm:top-4 sm:right-5 z-20"></div>

          <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div class="space-y-3 max-w-2xl">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-indigo-100">
                <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>${this.getGreetingByHour()}, ${learnerName}!</span>
              </div>

              <h1 class="text-xl sm:text-2xl lg:text-[26px] font-display font-extrabold tracking-tight text-white leading-snug">
                Sẵn sàng chinh phục Ngày ${nextDay}: ${cleanNextTitle}
              </h1>

              <p class="text-xs sm:text-sm text-indigo-100/90 leading-relaxed">
                Mỗi ngày hoàn thành 3 bước ngắn gọn (Từ vựng • Ngữ pháp • Luyện gõ) và vượt qua bài sát hạch <strong>≥ 80%</strong> để mở khóa nấc thang tiếp theo.
              </p>

              <div class="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onclick="App.continueCurrentRoadmapDay()"
                  class="px-5 py-3 rounded-xl bg-white hover:bg-indigo-50 text-indigo-700 font-display font-extrabold text-xs sm:text-sm shadow-md transition inline-flex items-center gap-2"
                >
                  <span>Học tiếp Ngày ${nextDay}</span>
                  <i class="fa-solid fa-arrow-right text-xs"></i>
                </button>

                <button
                  type="button"
                  onclick="App.switchTab('ai_speaking')"
                  class="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs sm:text-sm transition inline-flex items-center gap-2"
                >
                  <i class="fa-solid fa-microphone-lines text-rose-300"></i>
                  <span>Luyện nói AI 1-1</span>
                </button>

                <button
                  type="button"
                  onclick="window.CharacterCustomizer && window.CharacterCustomizer.openModal()"
                  class="px-3.5 py-3 rounded-xl bg-violet-400/20 hover:bg-violet-400/30 border border-violet-300/35 text-violet-100 font-bold text-xs sm:text-sm transition inline-flex items-center gap-2"
                >
                  <i class="fa-solid fa-wand-magic-sparkles text-pink-300"></i>
                  <span>Tùy chỉnh nhân vật</span>
                </button>
              </div>
            </div>

            <!-- Compact Progress Card inside Hero -->
            <div class="lg:w-72 shrink-0 p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-semibold text-indigo-100">Tiến độ Lộ trình 48 Ngày</span>
                <span class="font-mono font-extrabold text-sm text-emerald-300">${percent48}%</span>
              </div>
              <div class="w-full h-2.5 bg-white/15 rounded-full overflow-hidden">
                <div class="h-full bg-gradient-to-r from-emerald-400 to-cyan-300 rounded-full transition-all duration-500" style="width: ${Math.max(percent48, 3)}%"></div>
              </div>
              <div class="flex items-center justify-between text-xs text-indigo-100/80 pt-0.5">
                <span>Đã hoàn thành: <strong class="text-white">${done48Count}/48</strong> ngày</span>
                <button type="button" onclick="App.openCheckinModal()" class="font-mono text-amber-300 hover:text-amber-200 font-bold inline-flex items-center gap-1 transition">
                  <i class="fa-solid fa-fire"></i>
                  <span>${Number(this.state.user.streak) || 0} ngày</span>
                  ${this.state.user.checkedInToday ? '<i class="fa-solid fa-circle-check text-emerald-300 text-[10px]"></i>' : '<span class="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-sans text-[10px] font-extrabold ml-0.5">Điểm danh</span>'}
                </button>
              </div>
            </div>
          </div>
        </section>

        ${!authUser ? `
          <!-- MANDATORY LOGIN FOR STUDY PROGRESS NOTICE BANNER -->
          <section class="academic-card p-4 sm:p-5 border-2 border-amber-200 bg-gradient-to-r from-amber-50/90 via-white to-indigo-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex items-start gap-3.5 min-w-0">
              <span class="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center text-sm shadow-sm shrink-0">
                <i class="fa-solid fa-user-lock"></i>
              </span>
              <div class="space-y-0.5 min-w-0">
                <h2 class="text-xs sm:text-sm font-display font-extrabold text-slate-900">
                  Bạn đang xem ở Chế độ Khách — Vui lòng Đăng nhập trước khi vào các phần học
                </h2>
                <p class="text-xs text-slate-600 leading-relaxed">
                  Tất cả các khóa học (<strong>Tiếng Nhật JLPT N5–N1</strong>, <strong>48 Ngày Lấy Gốc</strong>, <strong>Luyện Nói AI</strong>, <strong>Flashcard</strong> & <strong>Ôn Tập Câu Sai</strong>) yêu cầu đăng nhập để hệ thống tự động lưu tiến độ lên đám mây cho riêng bạn.
                </p>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <button type="button" onclick="window.AuthSystem && window.AuthSystem.openModal('login')" class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-display font-extrabold shadow-sm transition">
                Đăng nhập ngay
              </button>
              <button type="button" onclick="window.AuthSystem && window.AuthSystem.openModal('register')" class="px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-bold transition">
                Đăng ký
              </button>
            </div>
          </section>
        ` : ""}

        <!-- 4 CORE METRIC CARDS -->
        <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div onclick="App.switchTab('roadmap48')" class="academic-card academic-card-interactive p-5 cursor-pointer flex flex-col justify-between gap-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-slate-500">Lộ trình lấy gốc</span>
              <span class="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm">
                <i class="fa-solid fa-layer-group"></i>
              </span>
            </div>
            <div>
              <p class="text-2xl font-display font-extrabold text-slate-900">
                ${done48Count} <span class="text-sm font-sans font-medium text-slate-400">/ 48 ngày</span>
              </p>
              <p class="text-xs text-emerald-600 font-medium mt-1">Đang mở đến Ngày ${nextDay}</p>
            </div>
          </div>

          <div onclick="App.switchTab('it_esp_2')" class="academic-card academic-card-interactive p-5 cursor-pointer flex flex-col justify-between gap-3 border-cyan-200/80 bg-gradient-to-br from-white to-cyan-50/40">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-slate-500">Học kỳ mới</span>
              <span class="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center text-sm">
                <i class="fa-solid fa-rocket"></i>
              </span>
            </div>
            <div>
              <p class="text-xl font-display font-extrabold text-slate-900">
                TA CNTT 2 <span class="text-xs font-sans font-extrabold text-cyan-700 bg-cyan-100 px-2 py-0.5 rounded-full ml-1">Soon</span>
              </p>
              <p class="text-xs text-cyan-700 font-medium mt-1">Đang chuẩn bị học liệu mới</p>
            </div>
          </div>

          ${this.isArchivedTacn1Visible() ? `
            <div onclick="App.switchTab('archive')" class="academic-card academic-card-interactive p-5 cursor-pointer flex flex-col justify-between gap-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-semibold text-slate-500">Kho lưu trữ CNTT 1</span>
                <span class="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center text-sm">
                  <i class="fa-solid fa-box-archive"></i>
                </span>
              </div>
              <div>
                <p class="text-2xl font-display font-extrabold text-slate-900">
                  ${totalMcq} <span class="text-sm font-sans font-medium text-slate-400">/ ${totalMcqCount} câu</span>
                </p>
                <p class="text-xs text-slate-600 font-medium mt-1">Đã lưu ${totalMastered}/${totalVocabCount} từ & Đề TACN 1</p>
              </div>
            </div>
          ` : `
            <div onclick="App.switchTab('mistake_bank')" class="academic-card academic-card-interactive p-5 cursor-pointer flex flex-col justify-between gap-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-semibold text-slate-500">Sổ tay câu sai</span>
                <span class="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center text-sm">
                  <i class="fa-solid fa-rotate"></i>
                </span>
              </div>
              <div>
                <p class="text-2xl font-display font-extrabold text-slate-900">
                  ${this.getPendingMistakesCount?.() || 0} <span class="text-sm font-sans font-medium text-slate-400">câu cần ôn</span>
                </p>
                <p class="text-xs text-rose-600 font-medium mt-1">Tự động gom lỗi để ôn lại</p>
              </div>
            </div>
          `}

          <div onclick="App.switchTab('srs')" class="academic-card academic-card-interactive p-5 cursor-pointer flex flex-col justify-between gap-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-slate-500">Thẻ nhớ Flashcard</span>
              <span class="w-9 h-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center text-sm">
                <i class="fa-solid fa-bolt-lightning"></i>
              </span>
            </div>
            <div>
              <p class="text-2xl font-display font-extrabold text-slate-900">
                ${this.state.srsCards.length} <span class="text-sm font-sans font-medium text-slate-400">thẻ từ</span>
              </p>
              <p class="text-xs text-violet-600 font-medium mt-1">Ôn tập ngắt quãng SM-2</p>
            </div>
          </div>
        </section>

        <!-- ANNOUNCEMENT BANNER: ARCHIVED TACN 1 & COMING SOON TACN 2 -->
        <section
          class="academic-card p-5 sm:p-6 border-2 border-cyan-200/90 bg-gradient-to-r from-cyan-50/80 via-white to-indigo-50/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div class="flex items-start gap-4 min-w-0">
            <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white flex items-center justify-center text-lg shadow-sm shrink-0">
              <i class="fa-solid fa-bullhorn"></i>
            </div>
            <div class="space-y-1 min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-900 border border-cyan-300 text-[11px] font-extrabold">
                  🚀 COMING SOON: TIẾNG ANH CNTT 2
                </span>
                <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-bold">
                  📦 Tiếng Anh CNTT 1 đã chuyển vào Kho Lưu Trữ
                </span>
              </div>
              <h2 class="text-base sm:text-lg font-display font-extrabold text-slate-900">
                Thông Báo: Đã Lưu Trữ Học Phần Tiếng Anh CNTT 1 & Chuẩn Bị Mở Tiếng Anh CNTT 2
              </h2>
              <p class="text-xs text-slate-600 leading-relaxed">
                Toàn bộ 8 Unit và Phòng Ôn Thi Cuối Kỳ <strong>Tiếng Anh CNTT 1</strong> đã được cất gọn trong <strong>Kho Lưu Trữ</strong> (giữ nguyên 100% tiến độ). Học phần <strong>Tiếng Anh CNTT 2</strong> đang được biên soạn và sẽ sớm ra mắt!
              </p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            ${this.isArchivedTacn1Visible() ? `
              <button
                type="button"
                onclick="App.switchTab('archive')"
                class="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition inline-flex items-center gap-1.5"
              >
                <i class="fa-solid fa-box-archive text-[11px]"></i>
                <span>Kho Lưu Trữ CNTT 1</span>
              </button>
            ` : ""}
            <button
              type="button"
              onclick="App.switchTab('it_esp_2')"
              class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-display font-extrabold shadow-sm inline-flex items-center gap-2 transition"
            >
              <i class="fa-solid fa-rocket text-[11px]"></i>
              <span>Xem Tiếng Anh CNTT 2</span>
            </button>
          </div>
        </section>

        <!-- MAIN LEARNING HUB (2 COLUMNS) -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- Left: Tiếng Anh CNTT 2 (Coming Soon) + Kho Lưu Trữ TACN 1 -->
          <div class="lg:col-span-8 space-y-5">
            <!-- Tiếng Anh CNTT 2 Coming Soon Showcase -->
            <div class="academic-card p-6 border-2 border-cyan-200/80 bg-gradient-to-br from-white via-cyan-50/30 to-indigo-50/30 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-3">
                  <span class="w-11 h-11 rounded-2xl bg-cyan-600 text-white flex items-center justify-center text-base shadow-sm shrink-0">
                    <i class="fa-solid fa-rocket"></i>
                  </span>
                  <div>
                    <div class="flex flex-wrap items-center gap-2">
                      <h2 class="text-base sm:text-lg font-display font-extrabold text-slate-900">Học Phần Tiếng Anh Chuyên Ngành CNTT 2</h2>
                      <span class="px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200 text-[10px] font-extrabold uppercase tracking-wider">Coming Soon</span>
                    </div>
                    <p class="text-xs text-slate-500 mt-0.5">Học liệu học kỳ tiếp theo đang được biên soạn theo chuẩn giáo trình & đề thi mới</p>
                  </div>
                </div>
                <button type="button" onclick="App.switchTab('it_esp_2')" class="text-xs font-bold text-cyan-700 hover:text-cyan-800 whitespace-nowrap">
                  Xem lộ trình <i class="fa-solid fa-arrow-right ml-1 text-[10px]"></i>
                </button>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div class="p-3.5 rounded-2xl bg-white border border-slate-200/90 space-y-1">
                  <p class="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                    <i class="fa-solid fa-book-atlas text-cyan-600"></i>
                    <span>Từ vựng & Ngữ pháp CNTT 2</span>
                  </p>
                  <p class="text-[11.5px] text-slate-500 leading-relaxed">Phát âm IPA, flashcard học nhanh và phòng luyện gõ thuật ngữ theo từng Unit.</p>
                </div>
                <div class="p-3.5 rounded-2xl bg-white border border-slate-200/90 space-y-1">
                  <p class="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                    <i class="fa-solid fa-book-open-reader text-indigo-600"></i>
                    <span>Reading Giáo trình & Bài tập riêng</span>
                  </p>
                  <p class="text-[11.5px] text-slate-500 leading-relaxed">Tách rõ bài đọc sách giáo trình và bài tập điền từ Cloze, nối từ, dịch câu.</p>
                </div>
                <div class="p-3.5 rounded-2xl bg-white border border-slate-200/90 space-y-1">
                  <p class="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                    <i class="fa-solid fa-headphones-simple text-violet-600"></i>
                    <span>Listening Audio & Tự luận Dịch</span>
                  </p>
                  <p class="text-[11.5px] text-slate-500 leading-relaxed">Luyện nghe theo transcript giáo trình và ngân hàng câu dịch song ngữ Anh ⇄ Việt.</p>
                </div>
                <div class="p-3.5 rounded-2xl bg-white border border-slate-200/90 space-y-1">
                  <p class="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                    <i class="fa-solid fa-file-signature text-amber-600"></i>
                    <span>Ôn Thi & Phòng Thi Thử Cuối Kỳ</span>
                  </p>
                  <p class="text-[11.5px] text-slate-500 leading-relaxed">Tự động đảo câu & đáp án mỗi lượt, chấm điểm thang 10.00 và lưu Sổ tay câu sai.</p>
                </div>
              </div>
            </div>

            ${this.isArchivedTacn1Visible() ? `
              <!-- Compact Archived TACN 1 Box (Only visible when Admin enables showArchivedTacn1) -->
              <div class="academic-card p-5 sm:p-6 border border-amber-200/90 bg-amber-50/40 space-y-4">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div class="flex items-start gap-3">
                    <span class="w-10 h-10 rounded-xl bg-slate-800 text-amber-300 flex items-center justify-center text-sm shrink-0">
                      <i class="fa-solid fa-box-archive"></i>
                    </span>
                    <div>
                      <div class="flex flex-wrap items-center gap-2">
                        <h3 class="text-sm sm:text-base font-display font-extrabold text-slate-900">Kho Lưu Trữ: Tiếng Anh CNTT 1 & Ôn Thi TACN 1</h3>
                        <span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">Admin đang mở</span>
                      </div>
                      <p class="text-xs text-slate-600 mt-0.5">
                        Bao gồm đầy đủ ${espUnits.length - 1} Unit chính khóa, Đề cương cuối khóa và Phòng Thi Thử 70 câu của học kỳ vừa qua.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onclick="App.switchTab('archive')"
                    class="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-extrabold transition shrink-0 self-start sm:self-center"
                  >
                    Mở Kho Lưu Trữ <i class="fa-solid fa-chevron-right text-[10px] ml-1"></i>
                  </button>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div
                    onclick="App.switchTab('it_esp')"
                    class="p-3.5 rounded-xl bg-white hover:border-indigo-300 border border-slate-200 cursor-pointer transition flex items-center justify-between gap-2"
                  >
                    <div class="min-w-0">
                      <p class="text-xs font-extrabold text-slate-800 truncate">📚 Tiếng Anh CNTT 1 (Unit 1–8)</p>
                      <p class="text-[11px] text-slate-500">${totalMastered}/${totalVocabCount} từ • ${totalMcq}/${totalMcqCount} trắc nghiệm</p>
                    </div>
                    <i class="fa-solid fa-arrow-right text-xs text-slate-400 shrink-0"></i>
                  </div>
                  <div
                    onclick="App.switchTab('tacn1_final')"
                    class="p-3.5 rounded-xl bg-white hover:border-amber-300 border border-slate-200 cursor-pointer transition flex items-center justify-between gap-2"
                  >
                    <div class="min-w-0">
                      <p class="text-xs font-extrabold text-slate-800 truncate">🎓 Ôn Thi & Đề Thi Thử 70 Câu TACN 1</p>
                      <p class="text-[11px] text-slate-500">Listening, MCQ, Reading, Dịch thuật</p>
                    </div>
                    <i class="fa-solid fa-arrow-right text-xs text-slate-400 shrink-0"></i>
                  </div>
                </div>
              </div>
            ` : `
              <!-- Active 48-Day Foundation Spotlight when Archive is Hidden -->
              <div onclick="App.continueCurrentRoadmapDay()" class="academic-card academic-card-interactive p-5 sm:p-6 cursor-pointer border-emerald-200/80 bg-gradient-to-br from-white to-emerald-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div class="flex items-start gap-3.5">
                  <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-base shadow-sm shrink-0">
                    <i class="fa-solid fa-layer-group"></i>
                  </span>
                  <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-2">
                      <h3 class="text-sm sm:text-base font-display font-extrabold text-slate-900">Lộ Trình 48 Ngày Lấy Gốc Tiếng Anh</h3>
                      <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">Đang mở • Ngày ${nextDay}/48</span>
                    </div>
                    <p class="text-xs text-slate-600 leading-relaxed">
                      Xây chắc từ vựng cốt lõi, ngữ pháp nền tảng và phản xạ nghe nói mỗi ngày để sẵn sàng bứt phá trong học phần <strong>Tiếng Anh CNTT 2</strong> sắp tới.
                    </p>
                  </div>
                </div>
                <span class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-display font-extrabold shadow-sm inline-flex items-center gap-1.5 shrink-0 self-start sm:self-center">
                  <span>Học Ngày ${nextDay}</span>
                  <i class="fa-solid fa-arrow-right text-[10px]"></i>
                </span>
              </div>
            `}

            <!-- Japanese JLPT N5 · N4 · N3 · N2 · N1 (Dũng Mori) Spotlight Card -->
            <div onclick="App.switchTab('japanese_n5')" class="academic-card academic-card-interactive p-5 sm:p-6 cursor-pointer border-rose-200/80 bg-gradient-to-br from-white via-rose-50/30 to-amber-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="flex items-start gap-3.5">
                <span class="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-600 via-violet-600 to-amber-500 text-white flex items-center justify-center font-black text-base shadow-sm shrink-0">
                  あ
                </span>
                <div class="space-y-1">
                  <div class="flex flex-wrap items-center gap-2">
                    <h3 class="text-sm sm:text-base font-display font-extrabold text-slate-900">Tiếng Nhật JLPT N5 · N4 · N3 · N2 · N1 — Trọn Bộ 5 Cấp Độ Dũng Mori</h3>
                    <span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-extrabold">N5: ${this.getJpCompletedCount ? this.getJpCompletedCount("N5") : 0}/25</span>
                    <span class="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[10px] font-extrabold">N4: ${this.getJpCompletedCount ? this.getJpCompletedCount("N4") : 0}/25</span>
                    <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">N3: ${this.getJpCompletedCount ? this.getJpCompletedCount("N3") : 0}/20</span>
                    <span class="px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 text-[10px] font-extrabold">N2: ${this.getJpCompletedCount ? this.getJpCompletedCount("N2") : 0}/20</span>
                    <span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-extrabold">Đỉnh cao • N1: ${this.getJpCompletedCount ? this.getJpCompletedCount("N1") : 0}/21</span>
                  </div>
                  <p class="text-xs text-slate-600 leading-relaxed">
                    Hoàn chỉnh trọn bộ 5 cấp <strong>N5 → N1 (111 Bài & Chương Ngữ pháp – Từ vựng)</strong>, <strong>Góc Chuyên Gia, Dịch Nói, Phỏng Vấn, Đọc Hiểu 5 Dạng & Nghe Thực Chiến</strong>, <strong>1.500 Kanji Âm Hán Việt</strong>, hơn <strong>345 Đề Kỹ Năng</strong> và <strong>19 Đề Thi Thử JLPT N5 → N1</strong>.
                  </p>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-1.5 shrink-0 self-start sm:self-center" onclick="event.stopPropagation()">
                <button type="button" onclick="App.openJpLevel('N5')" class="px-2.5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-display font-extrabold shadow-sm transition">
                  N5
                </button>
                <button type="button" onclick="App.openJpLevel('N4')" class="px-2.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-display font-extrabold shadow-sm transition">
                  N4
                </button>
                <button type="button" onclick="App.openJpLevel('N3')" class="px-2.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-display font-extrabold shadow-sm transition">
                  N3
                </button>
                <button type="button" onclick="App.openJpLevel('N2')" class="px-2.5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-display font-extrabold shadow-sm transition">
                  N2
                </button>
                <button type="button" onclick="App.openJpLevel('N1')" class="px-3.5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-display font-extrabold shadow-sm inline-flex items-center gap-1 transition">
                  <span>Học N1</span>
                  <i class="fa-solid fa-arrow-right text-[10px]"></i>
                </button>
                <button type="button" onclick="App.openJpAiSpeaking && App.openJpAiSpeaking()" class="px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-display font-extrabold shadow-sm inline-flex items-center gap-1.5 transition" title="Luyện nói Tiếng Nhật 1-1 với AI Sensei (Kết hợp Key API)">
                  <i class="fa-solid fa-microphone-lines text-rose-400 text-[11px]"></i>
                  <span>Kaiwa AI</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Right: Practice & Skill Rooms -->
          <div class="lg:col-span-4 space-y-4">
            <div>
              <h2 class="text-base sm:text-lg font-display font-extrabold text-slate-900">Phòng Luyện Kỹ Năng</h2>
              <p class="text-xs text-slate-500 mt-0.5">Phản xạ giao tiếp, ôn thẻ nhớ & giải đề</p>
            </div>

            <!-- Wrong Answers Review Card -->
            <div onclick="App.switchTab('mistake_bank')" class="academic-card academic-card-interactive p-5 cursor-pointer space-y-3 border-rose-200/80 bg-gradient-to-br from-white to-rose-50/50">
              <div class="flex items-center justify-between">
                <div class="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center text-sm shadow-sm">
                  <i class="fa-solid fa-rotate"></i>
                </div>
                <span class="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold ${
                  (this.getPendingMistakesCount?.() || 0) > 0
                    ? "bg-rose-600 text-white"
                    : "bg-emerald-100 text-emerald-700"
                }">
                  ${(this.getPendingMistakesCount?.() || 0) > 0
                    ? `${this.getPendingMistakesCount()} câu cần ôn`
                    : "0 câu sai"}
                </span>
              </div>
              <div>
                <h3 class="text-sm font-display font-extrabold text-slate-900">Sổ Tay Ôn Tập Câu Sai</h3>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                  Tự động gom mọi câu làm sai từ TACN 1, Thi thử 70 câu, TA CNTT & 48 Ngày để làm lại từng câu kèm giải thích.
                </p>
              </div>
              <div class="text-xs font-bold text-rose-600 flex items-center gap-1.5">
                <span>${(this.getPendingMistakesCount?.() || 0) > 0 ? "Ôn lại các câu sai ngay" : "Mở sổ tay câu sai"}</span>
                <i class="fa-solid fa-arrow-right text-[10px]"></i>
              </div>
            </div>

            <!-- AI Speaking Card (English & Japanese JLPT) -->
            <div onclick="App.switchTab('ai_speaking')" class="academic-card academic-card-interactive p-5 cursor-pointer space-y-3 border-rose-100 bg-gradient-to-br from-white to-rose-50/40">
              <div class="flex items-center justify-between">
                <div class="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center text-sm shadow-sm">
                  <i class="fa-solid fa-microphone-lines"></i>
                </div>
                <span class="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[11px] font-bold">Anh & Nhật (N5–N1)</span>
              </div>
              <div>
                <h3 class="text-sm font-display font-extrabold text-slate-900">Luyện Nói 1-1 Cùng AI (Anh & Nhật)</h3>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                  Luyện phát âm & hội thoại Tiếng Anh 48 Ngày hoặc Kaiwa Tiếng Nhật JLPT N5–N1 cùng AI Sensei (kết hợp Key API & Gemini/Groq).
                </p>
              </div>
              <div class="flex flex-wrap items-center gap-2 pt-0.5" onclick="event.stopPropagation()">
                <button type="button" onclick="window.AiSpeakingCoach ? (window.AiSpeakingCoach.lang='en', App.switchTab('ai_speaking')) : App.switchTab('ai_speaking')" class="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-extrabold transition">
                  🇬🇧 Tiếng Anh
                </button>
                <button type="button" onclick="App.openJpAiSpeaking ? App.openJpAiSpeaking() : App.switchTab('ai_speaking')" class="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold transition inline-flex items-center gap-1.5">
                  <span>🇯🇵 Tiếng Nhật AI</span>
                  <span class="px-1.5 py-0.2 rounded bg-amber-400 text-slate-950 text-[9.5px] font-mono">${espUnlocked ? "✓ KEY" : "KEY"}</span>
                </button>
              </div>
            </div>

            <!-- SRS Flashcards Card -->
            <div onclick="App.switchTab('srs')" class="academic-card academic-card-interactive p-5 cursor-pointer space-y-3 border-violet-100 bg-gradient-to-br from-white to-violet-50/40">
              <div class="flex items-center justify-between">
                <div class="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center text-sm shadow-sm">
                  <i class="fa-solid fa-bolt-lightning"></i>
                </div>
                <span class="px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-700 font-mono text-[11px] font-bold">${this.state.srsCards.length} thẻ</span>
              </div>
              <div>
                <h3 class="text-sm font-display font-extrabold text-slate-900">Flashcard Nhớ Lâu 4 Chế Độ</h3>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                  Nạp nhanh 302 từ CNTT & Lộ trình 48 Ngày; kết hợp Lật thẻ 3D SM-2, Phản xạ 4 đáp án và Nghe gõ chính tả.
                </p>
              </div>
              <div class="text-xs font-bold text-violet-600 flex items-center gap-1.5">
                <span>Ôn thẻ nhớ ngay</span>
                <i class="fa-solid fa-arrow-right text-[10px]"></i>
              </div>
            </div>

            ${this.isArchivedTacn1Visible() ? `
              <!-- Archive Shortcut Card (Only visible when Admin enables showArchivedTacn1) -->
              <div onclick="App.switchTab('archive')" class="academic-card academic-card-interactive p-5 cursor-pointer space-y-3 border-amber-200 bg-gradient-to-br from-white to-amber-50/40">
                <div class="flex items-center justify-between">
                  <div class="w-10 h-10 rounded-xl bg-slate-800 text-amber-300 flex items-center justify-center text-sm shadow-sm">
                    <i class="fa-solid fa-box-archive"></i>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">Admin đang mở</span>
                </div>
                <div>
                  <h3 class="text-sm font-display font-extrabold text-slate-900">Kho Lưu Trữ Học Phần (TACN 1)</h3>
                  <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                    Tra cứu lại trọn bộ 8 Unit Tiếng Anh CNTT 1, Đề cương cuối khóa và Phòng Thi Thử 70 câu.
                  </p>
                </div>
                <div class="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <span>Mở kho lưu trữ</span>
                  <i class="fa-solid fa-arrow-right text-[10px]"></i>
                </div>
              </div>
            ` : ""}
          </div>
        </section>
      </div>
    `;
  }
};
