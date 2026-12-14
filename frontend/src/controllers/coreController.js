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
    keyGateSubmitting: false
  },

  init() {
    const savedSrs = localStorage.getItem("anyht_english_srs") || localStorage.getItem("lingopro_srs");
    if (savedSrs) {
      try {
        this.state.srsCards = JSON.parse(savedSrs);
      } catch (e) {
        this.state.srsCards = [...window.CoreData.initialSrsCards];
      }
    } else {
      this.state.srsCards = [...window.CoreData.initialSrsCards];
    }

    const saved48 = localStorage.getItem("anyht_roadmap48_done");
    if (saved48) {
      try {
        this.state.completedRoadmapDays = JSON.parse(saved48) || {};
      } catch (e) {}
    }

    const savedScores = localStorage.getItem("anyht_roadmap48_scores");
    if (savedScores) {
      try {
        this.state.roadmapBestScores = JSON.parse(savedScores) || {};
      } catch (e) {}
    }

    const savedXp = localStorage.getItem("anyht_user_xp");
    if (savedXp && !isNaN(Number(savedXp))) {
      this.state.user.xp = Number(savedXp);
    }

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

    this.updateSidebarStats();
    if (typeof this.bindKeyboardShortcuts === "function") {
      this.bindKeyboardShortcuts();
    }
    this.switchTab("dashboard");
    this.maybeShowWelcomeAnnouncement();
  },

  maybeShowWelcomeAnnouncement() {
    try {
      if (sessionStorage.getItem("anyht_welcome_update_seen_v1")) return;
      sessionStorage.setItem("anyht_welcome_update_seen_v1", "1");
    } catch (e) {}
    setTimeout(() => this.openWelcomeAnnouncementModal(), 180);
  },

  openWelcomeAnnouncementModal() {
    const mount = document.getElementById("appModalContainer");
    if (!mount) return;
    const espUnlocked = this.hasEspKeyAccess();

    mount.innerHTML = `
      <div class="fixed inset-0 z-[10008] bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4 overflow-y-auto" onclick="if(event.target === this) App.closeAppModal()">
        <div class="bg-white rounded-2xl sm:rounded-3xl max-w-lg w-full max-h-[88dvh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 view-animate my-auto">
          <!-- Top Gradient Header -->
          <div class="bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 text-white p-4 sm:p-6 relative overflow-hidden shrink-0">
            <div class="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
            <div class="flex items-start justify-between gap-3 relative z-10">
              <div class="space-y-1.5">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[11px] font-extrabold">
                  <i class="fa-solid fa-bullhorn text-[10px]"></i>
                  <span>THÔNG BÁO CẬP NHẬT MỚI</span>
                </span>
                <h3 class="text-lg sm:text-xl font-display font-extrabold text-white leading-snug">
                  Cập Nhật Trọn Bộ Ôn Thi Cuối Kỳ & Tiếng Anh CNTT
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

          <!-- Update Highlights & Key API Notice -->
          <div class="p-4 sm:p-6 space-y-4 overflow-y-auto">
            <div class="space-y-2.5 text-xs sm:text-[13px] text-slate-700">
              <div class="flex items-start gap-2.5">
                <span class="w-5 h-5 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                  <i class="fa-solid fa-check"></i>
                </span>
                <p class="leading-relaxed">
                  <strong>Ôn Thi TACN 1 & Unit 1–8 CNTT:</strong> Cập nhật đầy đủ ngân hàng câu hỏi trắc nghiệm, bài nghe, đọc hiểu, nối từ và dịch thuật (tự động đảo câu & đáp án sau mỗi lần ôn).
                </p>
              </div>
              <div class="flex items-start gap-2.5">
                <span class="w-5 h-5 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                  <i class="fa-solid fa-check"></i>
                </span>
                <p class="leading-relaxed">
                  <strong>Phòng Thi Thử 70 Câu (60 phút):</strong> Mô phỏng chuẩn đề thi cuối kỳ của trường theo thang điểm <strong>10.00</strong> kèm 10 câu dịch song ngữ.
                </p>
              </div>
              <div class="flex items-start gap-2.5">
                <span class="w-5 h-5 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                  <i class="fa-solid fa-check"></i>
                </span>
                <p class="leading-relaxed">
                  <strong>Flashcard Nhớ Lâu 4 Chế Độ:</strong> Bổ sung Lật thẻ 3D SM-2, Phản xạ 4 đáp án, Nghe & Gõ từ và Kho bộ thẻ nạp nhanh.
                </p>
              </div>
            </div>

            <!-- Highlighted Inbox Admin Callout -->
            <div class="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300/80 space-y-1.5">
              <p class="text-xs sm:text-[13px] font-extrabold text-amber-950 flex items-center gap-2">
                <i class="fa-solid fa-key text-amber-600"></i>
                <span>NHẮN TIN (INBOX) ADMIN ĐỂ NHẬN KEY API MỞ KHÓA</span>
              </p>
              <p class="text-xs text-amber-900/90 leading-relaxed">
                Hai mục <strong>Tiếng Anh CNTT</strong> và <strong>Ôn Thi TACN 1</strong> yêu cầu mã Key kích hoạt riêng. Các bạn vui lòng <strong>inbox trực tiếp cho Admin</strong> để lấy Key API nhé! <em>(Mỗi Key chỉ dùng cố định cho 1 tài khoản đăng nhập duy nhất).</em>
              </p>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onclick="App.closeAppModal()"
                class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
              >
                Để sau
              </button>
              <button
                type="button"
                onclick="App.closeAppModal(); App.switchTab('tacn1_final')"
                class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-display font-extrabold shadow-md transition inline-flex items-center justify-center gap-2"
              >
                <i class="fa-solid ${espUnlocked ? "fa-graduation-cap" : "fa-unlock-keyhole"} text-[11px]"></i>
                <span>${espUnlocked ? "Vào Ôn Thi TACN 1 Ngay" : "Đăng Nhập & Nhập Key Ngay"}</span>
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

  scheduleProgressSync() {
    if (this._progressSyncTimer) clearTimeout(this._progressSyncTimer);
    this._progressSyncTimer = setTimeout(() => {
      const authUser = this.getAuthenticatedUser?.();
      if (!authUser) return;
      const done48Count = Object.values(this.state.completedRoadmapDays || {}).filter(Boolean).length;
      let espAvg = 0;
      try {
        const espScores = JSON.parse(localStorage.getItem("anyht_esp_unit_best_scores") || "{}");
        const vals = Object.values(espScores).map(Number).filter(v => v > 0);
        if (vals.length) espAvg = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
      } catch (e) {}

      fetch("/api/auth/sync-progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          id: authUser.id,
          email: authUser.email,
          xp: Number(this.state.user?.xp) || 2450,
          streak: Number(this.state.user?.streak) || 14,
          roadmapDoneCount: done48Count,
          srsCount: (this.state.srsCards || []).length,
          espAvgScore: espAvg
        })
      }).catch(() => {});
    }, 600);
  },

  addXp(amount) {
    this.state.user.xp = (Number(this.state.user.xp) || 0) + amount;
    localStorage.setItem("anyht_user_xp", String(this.state.user.xp));
    this.updateSidebarStats();
    this.scheduleProgressSync();
  },

  saveSrs() {
    localStorage.setItem("anyht_english_srs", JSON.stringify(this.state.srsCards));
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
    localStorage.setItem("anyht_roadmap48_done", JSON.stringify(this.state.completedRoadmapDays));
    this.updateSidebarStats();
    this.scheduleProgressSync();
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

  hasEspKeyAccess() {
    const u = this.getAuthenticatedUser();
    return Boolean(u && u.espUnlocked === true);
  },

  onAuthStateChanged(authUser) {
    if (this.state && this.state.user) {
      this.state.user.name = authUser ? authUser.fullName : "Học viên";
      this.state.user.email = authUser ? authUser.email : "";
    }
    this.state.keyGateError = "";
    if (!this.hasEspKeyAccess()) {
      this.stopTacn1FinalTimer?.(true);
      this.stopTacn1Audio?.();
    }
    if (authUser) {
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

    const inputEl = document.getElementById("espApiKeyInput");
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
      window.AudioEngine?.playTone?.("success");
      this.updateSidebarStats();
      this.renderSidebarEspFolders?.();
      this.render();
      this.toast(
        `Đã kích hoạt <strong>${data.key}</strong>! Mở khóa thành công Tiếng Anh CNTT & Ôn Thi TACN 1.`,
        "success"
      );
    } catch (err) {
      this.state.keyGateSubmitting = false;
      this.state.keyGateError = err.message || "Kích hoạt Key API không thành công.";
      window.AudioEngine?.playTone?.("error");
      this.render();
    }
  },

  renderEspKeyGate(targetTab) {
    const authUser = this.getAuthenticatedUser();
    const isTacn1 = targetTab === "tacn1_final";
    const featureName = isTacn1
      ? "Ôn Thi Cuối Kỳ — Tiếng Anh Chuyên Ngành 1"
      : "Tiếng Anh Chuyên Ngành CNTT";

    const escHtml = s =>
      String(s || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    return `
      <div class="max-w-xl mx-auto py-4 sm:py-6 view-animate">
        <div class="academic-card overflow-hidden border-slate-200 shadow-lg">
          <!-- Header Banner -->
          <div class="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-7 space-y-2.5 relative overflow-hidden">
            <div class="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-indigo-500/15 blur-2xl pointer-events-none"></div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/30 text-amber-300 text-[11px] font-extrabold">
              <i class="fa-solid fa-lock text-[10px]"></i>
              <span>Yêu Cầu Key Kích Hoạt</span>
            </div>
            <h1 class="text-lg sm:text-xl font-display font-extrabold leading-snug text-white">
              Mở Khóa ${featureName}
            </h1>
            <p class="text-xs text-slate-300 leading-relaxed">
              Kích hoạt 1 lần để mở khóa trọn bộ <strong class="text-white">Tiếng Anh CNTT</strong> và <strong class="text-white">Ôn Thi TACN 1</strong>. Vui lòng <strong class="text-amber-300">inbox trực tiếp cho Admin</strong> để lấy mã Key API.
            </p>
          </div>

          <div class="p-6 sm:p-7 space-y-5 bg-white">
            <!-- BƯỚC 1: ĐĂNG NHẬP -->
            <div class="p-4 rounded-2xl border ${
              authUser
                ? "bg-emerald-50/60 border-emerald-200"
                : "bg-amber-50/70 border-amber-200"
            } space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-extrabold ${authUser ? "text-emerald-800" : "text-amber-900"} flex items-center gap-2">
                  <span class="w-5 h-5 rounded-full ${
                    authUser ? "bg-emerald-600 text-white" : "bg-amber-500 text-white"
                  } text-[11px] flex items-center justify-center font-mono">
                    ${authUser ? "✓" : "1"}
                  </span>
                  <span>Bước 1: Đăng nhập tài khoản</span>
                </span>
                ${
                  authUser
                    ? `<button type="button" onclick="window.AuthSystem && window.AuthSystem.openModal('login')" class="text-[11px] font-bold text-indigo-600 hover:underline">Đổi tài khoản</button>`
                    : `<span class="px-2 py-0.5 rounded-full bg-amber-200/70 text-amber-900 text-[10px] font-extrabold">Chưa đăng nhập</span>`
                }
              </div>

              ${
                authUser
                  ? `
                <div class="flex items-center gap-3 pl-7">
                  <div class="min-w-0">
                    <p class="text-xs font-extrabold text-slate-900 truncate">${escHtml(authUser.fullName)}</p>
                    <p class="text-[11px] text-slate-600 font-mono truncate">${escHtml(authUser.email)}</p>
                  </div>
                </div>
              `
                  : `
                <p class="text-xs text-slate-700 leading-relaxed pl-7">
                  Đăng nhập tài khoản để gắn quyền mở khóa cố định cho riêng bạn.
                </p>
                <div class="flex flex-wrap gap-2.5 pl-7 pt-0.5">
                  <button
                    type="button"
                    onclick="window.AuthSystem && window.AuthSystem.openModal('login')"
                    class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition inline-flex items-center gap-2"
                  >
                    <i class="fa-solid fa-right-to-bracket text-[11px]"></i>
                    <span>Đăng nhập</span>
                  </button>
                  <button
                    type="button"
                    onclick="window.AuthSystem && window.AuthSystem.openModal('register')"
                    class="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs font-bold transition"
                  >
                    Tạo tài khoản
                  </button>
                </div>
              `
              }
            </div>

            <!-- BƯỚC 2: NHẬP KEY API -->
            <form onsubmit="event.preventDefault(); App.submitActivateEspKey()" class="space-y-3 ${!authUser ? "opacity-60" : ""}">
              <label for="espApiKeyInput" class="text-xs font-extrabold text-slate-900 flex items-center gap-2">
                <span class="w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] flex items-center justify-center font-mono">2</span>
                <span>Bước 2: Nhập mã Key API</span>
              </label>

              ${
                this.state.keyGateError
                  ? `
                <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 flex items-start gap-2.5">
                  <i class="fa-solid fa-circle-exclamation mt-0.5 shrink-0"></i>
                  <span>${escHtml(this.state.keyGateError)}</span>
                </div>
              `
                  : ""
              }

              <div class="relative">
                <i class="fa-solid fa-key absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500 text-xs"></i>
                <input
                  id="espApiKeyInput"
                  type="text"
                  ${!authUser || this.state.keyGateSubmitting ? "disabled" : ""}
                  autocomplete="off"
                  spellcheck="false"
                  value="${escHtml(this.state.keyGateInput || "")}"
                  oninput="App.onKeyGateInput(this.value)"
                  placeholder="${authUser ? "Nhập mã Key API do Admin cấp..." : "Đăng nhập tài khoản trước khi nhập Key..."}"
                  class="w-full pl-10 pr-4 py-3.5 rounded-xl bg-slate-50 border border-slate-300 focus:bg-white focus:border-indigo-600 focus:outline-none font-mono text-xs sm:text-sm font-bold text-slate-900 disabled:cursor-not-allowed"
                />
              </div>

              <button
                type="submit"
                ${!authUser || this.state.keyGateSubmitting ? "disabled" : ""}
                class="w-full py-3.5 rounded-xl font-display font-extrabold text-xs sm:text-sm transition flex items-center justify-center gap-2 ${
                  authUser
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md cursor-pointer"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }"
              >
                <i class="fa-solid ${this.state.keyGateSubmitting ? "fa-spinner fa-spin" : "fa-unlock-keyhole"}"></i>
                <span>${this.state.keyGateSubmitting ? "Đang kiểm tra..." : "Kích Hoạt Mở Khóa"}</span>
              </button>
            </form>

            <div class="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-500">
              <span class="font-medium text-slate-600"><i class="fa-regular fa-comment-dots text-indigo-500 mr-1"></i>Chưa có mã? Hãy <strong>inbox Admin</strong> để nhận Key API.</span>
              <button type="button" onclick="App.switchTab('dashboard')" class="font-bold text-slate-700 hover:text-indigo-600 self-start sm:self-auto">
                ← Về Tổng quan
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  updateSidebarStats() {
    const srsBadge = document.getElementById("srsBadge");
    if (srsBadge) srsBadge.textContent = this.state.srsCards.length;

    const espUnlocked = this.hasEspKeyAccess();
    const itEspBadge = document.getElementById("itEspBadge");
    if (itEspBadge) {
      if (espUnlocked) {
        itEspBadge.className =
          "text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80 shrink-0";
        itEspBadge.innerHTML = "8 Unit";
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
          "text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/80 shrink-0";
        tacn1Badge.innerHTML = "Cuối kỳ";
      } else {
        tacn1Badge.className =
          "text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 shrink-0 inline-flex items-center gap-1";
        tacn1Badge.innerHTML = '<i class="fa-solid fa-lock text-[9px] text-amber-600"></i><span>Key</span>';
      }
    }

    const done48Count = Object.values(this.state.completedRoadmapDays).filter(Boolean).length;
    const roadmapBadge = document.getElementById("roadmap48Badge");
    if (roadmapBadge) roadmapBadge.textContent = `${done48Count}/48`;

    const xpFormatted = Number(this.state.user.xp || 0).toLocaleString("vi-VN");
    const streakVal = this.state.user.streak || 14;

    const xpEl = document.getElementById("xpCount");
    if (xpEl) xpEl.textContent = xpFormatted;
    const mobileXpEl = document.getElementById("mobileXpCount");
    if (mobileXpEl) mobileXpEl.textContent = xpFormatted;

    const streakEl = document.getElementById("streakCount");
    if (streakEl) streakEl.textContent = streakVal;
    const mobileStreakEl = document.getElementById("mobileStreakCount");
    if (mobileStreakEl) mobileStreakEl.textContent = streakVal;

    const mobileItLock = document.getElementById("mobileItEspLock");
    if (mobileItLock) mobileItLock.classList.toggle("hidden", espUnlocked);
    const mobileTacn1Lock = document.getElementById("mobileTacn1Lock");
    if (mobileTacn1Lock) mobileTacn1Lock.classList.toggle("hidden", espUnlocked);

    const unitProgressEl = document.getElementById("sidebarUnitProgress");
    if (unitProgressEl) {
      const p48 = Math.round((done48Count / 48) * 100);
      const espIds = ["unit1", "unit2", "unit3", "unit4", "unit5", "unit6", "unit7", "unit8", "revision"];
      const espAvg = Math.round(
        espIds.reduce((sum, id) => sum + this.calculateUnitMetrics(id).overallPercent, 0) / espIds.length
      );

      unitProgressEl.innerHTML = `
        <div class="p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200/80 space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Tiến độ của bạn</span>
            <span class="text-[11px] font-mono font-bold text-indigo-600">${done48Count}/48 ngày</span>
          </div>

          <div class="space-y-1.5 cursor-pointer group" onclick="App.switchTab('roadmap48')">
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-slate-700 group-hover:text-emerald-700 transition">Lộ trình 48 Ngày</span>
              <span class="font-mono font-bold text-emerald-600">${p48}%</span>
            </div>
            <div class="w-full h-1.5 bg-slate-200/80 rounded-full overflow-hidden">
              <div class="h-full bg-emerald-500 rounded-full transition-all duration-300" style="width: ${p48}%"></div>
            </div>
          </div>

          <div class="space-y-1.5 cursor-pointer group" onclick="App.switchTab('it_esp')">
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-slate-700 group-hover:text-indigo-700 transition">Tiếng Anh CNTT</span>
              ${
                espUnlocked
                  ? `<span class="font-mono font-bold text-indigo-600">${espAvg}%</span>`
                  : `<span class="text-[10px] font-bold text-amber-700"><i class="fa-solid fa-lock text-[9px] mr-1"></i>Khóa Key</span>`
              }
            </div>
            <div class="w-full h-1.5 bg-slate-200/80 rounded-full overflow-hidden">
              <div class="h-full ${espUnlocked ? "bg-indigo-500" : "bg-slate-300"} rounded-full transition-all duration-300" style="width: ${espUnlocked ? espAvg : 0}%"></div>
            </div>
          </div>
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
    localStorage.removeItem("anyht_english_srs");
    localStorage.removeItem("anyht_roadmap48_done");
    localStorage.removeItem("anyht_roadmap48_scores");
    localStorage.removeItem("anyht_roadmap48_audio_scores");
    localStorage.removeItem("anyht_esp_unit_best_scores");
    localStorage.removeItem("anyht_tacn1_final_history");
    localStorage.removeItem("anyht_user_xp");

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
    this.state.user.xp = window.CoreData.user.xp;
    this.state.srsCards = [...window.CoreData.initialSrsCards];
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
    const isTabChanged = this.state.activeTab !== tab;

    if (this.state.activeTab === "ai_speaking" && tab !== "ai_speaking" && window.AiSpeakingCoach) {
      window.AiSpeakingCoach.stopAudioAndMic();
    }

    this.state.activeTab = tab;
    if (tab !== "tacn1_final") {
      this.stopTacn1FinalTimer?.(true);
      this.stopTacn1Audio?.();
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
      it_esp: "Tiếng Anh Chuyên Ngành CNTT",
      tacn1_final: "Ôn Tập & Thi Thử Cuối Kỳ — Tiếng Anh Chuyên Ngành 1",
      ai_speaking: "Luyện Nói Phản Xạ 1-1 Cùng AI",
      srs: "Flashcard Ghi Nhớ Dài Hạn (SM-2)",
      admin: "Quản Trị Học Liệu & Hệ Thống"
    };
    const titleEl = document.getElementById("pageTitle");
    if (titleEl) titleEl.textContent = titles[tab] || "AnyhtEnglish";

    if (typeof this.renderSidebarEspFolders === "function") {
      this.renderSidebarEspFolders();
    }
    this.updateSidebarStats();
    this.render();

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

    if (this.state.activeTab === "ai_speaking" && window.AiSpeakingCoach) {
      window.AiSpeakingCoach.mountIntoMain(main);
      return;
    }

    if (this.state.activeTab === "dashboard") main.innerHTML = this.renderDashboard();
    else if (this.state.activeTab === "roadmap48") main.innerHTML = this.renderRoadmap48();
    else if (this.state.activeTab === "it_esp") {
      main.innerHTML = this.hasEspKeyAccess() ? this.renderItEsp() : this.renderEspKeyGate("it_esp");
    } else if (this.state.activeTab === "tacn1_final") {
      main.innerHTML = this.hasEspKeyAccess() ? this.renderTacn1Final() : this.renderEspKeyGate("tacn1_final");
    } else if (this.state.activeTab === "srs") main.innerHTML = this.renderSrs();
    else if (this.state.activeTab === "admin") main.innerHTML = this.renderAdmin();

    if (this.state.typingFocusedKey) {
      const activeInput = document.getElementById(`input-${this.state.typingFocusedKey}`);
      if (activeInput) {
        activeInput.focus({ preventScroll: true });
        const len = activeInput.value.length;
        activeInput.setSelectionRange(len, len);
      }
    }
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
                  onclick="App.openWelcomeAnnouncementModal()"
                  class="px-3.5 py-3 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-300/30 text-amber-200 font-bold text-xs sm:text-sm transition inline-flex items-center gap-2"
                >
                  <i class="fa-solid fa-bullhorn text-amber-300"></i>
                  <span>Thông báo mới</span>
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
                <span class="font-mono text-amber-300"><i class="fa-solid fa-fire mr-1"></i>${this.state.user.streak || 14}d</span>
              </div>
            </div>
          </div>
        </section>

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

          <div onclick="App.switchTab('it_esp')" class="academic-card academic-card-interactive p-5 cursor-pointer flex flex-col justify-between gap-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-slate-500">Thuật ngữ CNTT</span>
              <span class="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm">
                <i class="fa-solid fa-laptop-code"></i>
              </span>
            </div>
            <div>
              <p class="text-2xl font-display font-extrabold text-slate-900">
                ${totalMastered} <span class="text-sm font-sans font-medium text-slate-400">/ ${totalVocabCount} từ</span>
              </p>
              <p class="text-xs text-indigo-600 font-medium mt-1">Trọn bộ 8 chuyên đề IT (Unit 1–8)</p>
            </div>
          </div>

          <div onclick="App.openEspUnitDirect('unit1', 'step3_practice')" class="academic-card academic-card-interactive p-5 cursor-pointer flex flex-col justify-between gap-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-slate-500">Bài tập chuyên ngành</span>
              <span class="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-sm">
                <i class="fa-solid fa-circle-check"></i>
              </span>
            </div>
            <div>
              <p class="text-2xl font-display font-extrabold text-slate-900">
                ${totalMcq} <span class="text-sm font-sans font-medium text-slate-400">/ ${totalMcqCount} câu</span>
              </p>
              <p class="text-xs text-blue-600 font-medium mt-1">Trắc nghiệm, đọc hiểu & dịch câu</p>
            </div>
          </div>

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

        <!-- FEATURED EXAM HUB: ÔN THI CUỐI KỲ TIẾNG ANH CHUYÊN NGÀNH 1 -->
        <section
          onclick="App.switchTab('tacn1_final')"
          class="academic-card academic-card-interactive p-5 sm:p-6 cursor-pointer border-amber-200 bg-gradient-to-r from-amber-50/70 via-white to-indigo-50/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div class="flex items-start gap-4 min-w-0">
            <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white flex items-center justify-center text-lg shadow-sm shrink-0">
              <i class="fa-solid fa-graduation-cap"></i>
            </div>
            <div class="space-y-1 min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full ${espUnlocked ? "bg-emerald-100 text-emerald-800 border-emerald-200" : "bg-slate-900 text-amber-300 border-slate-800"} border text-[11px] font-extrabold">
                  ${espUnlocked ? "✓ Đã mở khóa Key API" : "🔒 Inbox Admin nhận Key mở khóa"}
                </span>
                <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-extrabold">
                  Gộp đủ 100% câu hỏi • Xáo trộn tự động
                </span>
              </div>
              <h2 class="text-base sm:text-lg font-display font-extrabold text-slate-900">
                Ôn Tập Tổng Hợp & Thi Thử Cuối Kỳ — Tiếng Anh Chuyên Ngành 1 (CNTT)
              </h2>
              <p class="text-xs text-slate-600 leading-relaxed">
                Gộp đầy đủ toàn bộ bài tập thực hành và câu dịch của Unit 1–8 cùng Đề cương cuối khóa thành 1 mục duy nhất; tự động đảo mới thứ tự câu và đáp án A/B/C/D sau mỗi lần ôn.
              </p>
            </div>
          </div>

          <div class="flex items-center gap-2.5 shrink-0">
            <span class="px-4 py-2.5 rounded-xl ${espUnlocked ? "bg-indigo-600 hover:bg-indigo-700" : "bg-slate-900 hover:bg-indigo-700"} text-white text-xs font-display font-extrabold shadow-sm inline-flex items-center gap-2">
              <i class="fa-solid ${espUnlocked ? "fa-graduation-cap" : "fa-key text-amber-300"} text-[11px]"></i>
              <span>${espUnlocked ? "Vào Phòng Ôn Thi" : "Nhập Key Mở Khóa"}</span>
            </span>
          </div>
        </section>

        <!-- MAIN LEARNING HUB (2 COLUMNS) -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- Left: IT ESP Units -->
          <div class="lg:col-span-8 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <h2 class="text-base sm:text-lg font-display font-extrabold text-slate-900">Học Phần Tiếng Anh Chuyên Ngành CNTT</h2>
                  ${!espUnlocked ? `<span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-extrabold"><i class="fa-solid fa-lock text-[9px] mr-1"></i>Yêu cầu Key API</span>` : ""}
                </div>
                <p class="text-xs text-slate-500 mt-0.5">Lộ trình 5 bước từ Từ vựng, Luyện gõ, Thực hành, Dịch thuật đến Kiểm tra tổng hợp</p>
              </div>
              <button type="button" onclick="App.switchTab('it_esp')" class="text-xs font-bold text-indigo-600 hover:text-indigo-700 whitespace-nowrap">
                ${espUnlocked ? 'Xem tất cả <i class="fa-solid fa-arrow-right ml-1 text-[10px]"></i>' : '<i class="fa-solid fa-key mr-1 text-[10px]"></i>Mở khóa'}
              </button>
            </div>

            <div class="space-y-3.5">
              ${espUnits.map(u => `
                <div
                  onclick="App.openEspUnitDirect('${u.id}', '${u.isRevision ? 'step3_practice' : 'step1_vocab'}')"
                  class="academic-card academic-card-interactive p-5 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${u.isRevision ? 'border-amber-200 bg-gradient-to-r from-amber-50/40 via-white to-indigo-50/30' : ''}"
                >
                  <div class="space-y-1.5 min-w-0 flex-1">
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="px-2.5 py-0.5 rounded-lg ${u.isRevision ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-indigo-50 text-indigo-700 border-indigo-100'} font-bold text-[11px] border">
                        ${u.badge}
                      </span>
                      <span class="text-xs text-slate-500 font-medium">
                        ${u.isRevision ? `50 trắc nghiệm • 4 bài đọc • 30 câu nối • 20 câu dịch` : `${u.metrics.vocabTotal} từ vựng • ${u.metrics.mcqTotal} câu trắc nghiệm`}
                      </span>
                      ${u.bestExam !== undefined ? `
                        <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-mono font-bold">
                          Điểm thi: ${u.bestExam}%
                        </span>
                      ` : ""}
                    </div>
                    <h3 class="text-sm sm:text-base font-display font-extrabold text-slate-900">${u.title}</h3>
                    <p class="text-xs text-slate-500 leading-relaxed">${u.desc}</p>
                  </div>

                  <div class="sm:w-44 shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    <div class="w-32 sm:w-full space-y-1">
                      <div class="flex items-center justify-between text-[11px]">
                        <span class="text-slate-400 font-medium">Hoàn thành</span>
                        <span class="font-mono font-bold text-slate-700">${u.metrics.overallPercent}%</span>
                      </div>
                      <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div class="h-full bg-indigo-600 rounded-full transition-all" style="width: ${u.metrics.overallPercent}%"></div>
                      </div>
                    </div>
                    <span class="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600">
                      <span>Vào học</span>
                      <i class="fa-solid fa-chevron-right text-[10px]"></i>
                    </span>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Right: Practice & Skill Rooms -->
          <div class="lg:col-span-4 space-y-4">
            <div>
              <h2 class="text-base sm:text-lg font-display font-extrabold text-slate-900">Phòng Luyện Kỹ Năng</h2>
              <p class="text-xs text-slate-500 mt-0.5">Phản xạ giao tiếp, ôn thẻ nhớ & giải đề</p>
            </div>

            <!-- AI Speaking Card -->
            <div onclick="App.switchTab('ai_speaking')" class="academic-card academic-card-interactive p-5 cursor-pointer space-y-3 border-rose-100 bg-gradient-to-br from-white to-rose-50/40">
              <div class="flex items-center justify-between">
                <div class="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center text-sm shadow-sm">
                  <i class="fa-solid fa-microphone-lines"></i>
                </div>
                <span class="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[11px] font-bold">Đối thoại trực tiếp</span>
              </div>
              <div>
                <h3 class="text-sm font-display font-extrabold text-slate-900">Luyện Nói Tiếng Anh 1-1 Cùng AI</h3>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                  Thực hành 4 tình huống thực tế (Đời thường, Họp dự án IT, Phỏng vấn xin việc, Du lịch) kèm sửa lỗi tự nhiên.
                </p>
              </div>
              <div class="text-xs font-bold text-rose-600 flex items-center gap-1.5">
                <span>Bắt đầu hội thoại</span>
                <i class="fa-solid fa-arrow-right text-[10px]"></i>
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

            <!-- TACN 1 Mock Exam Shortcut Card -->
            <div onclick="App.switchTab('tacn1_final'); App.setTacn1SubTab && App.setTacn1SubTab('mock_exam')" class="academic-card academic-card-interactive p-5 cursor-pointer space-y-3 border-amber-100 bg-gradient-to-br from-white to-amber-50/40">
              <div class="flex items-center justify-between">
                <div class="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center text-sm shadow-sm">
                  <i class="fa-solid fa-file-pen"></i>
                </div>
                <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">70 câu • 60 phút</span>
              </div>
              <div>
                <h3 class="text-sm font-display font-extrabold text-slate-900">Kiểm Tra Thử Cuối Kỳ TACN 1</h3>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                  Đề thi chuẩn mẫu trường thang điểm 10.00 gồm Listening, Grammar & Vocab, Reading và 10 câu Dịch song ngữ.
                </p>
              </div>
              <div class="text-xs font-bold text-amber-700 flex items-center gap-1.5">
                <span>Làm đề thi thử</span>
                <i class="fa-solid fa-arrow-right text-[10px]"></i>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }
};
