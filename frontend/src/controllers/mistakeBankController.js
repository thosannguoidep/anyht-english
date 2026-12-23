// ============================================================================
// SỔ TAY ÔN TẬP CÂU SAI (MISTAKE BANK CONTROLLER)
// Tự động lưu các câu trả lời sai từ:
//   - Ôn Thi TACN 1 (Listening, MCQ, Reading, Cloze, Matching)
//   - Phòng Thi Thử 70 Câu (tự động gom câu sai sau khi nộp bài)
//   - Tiếng Anh CNTT (Unit 1-8 + Đề cương)
//   - Lộ Trình 48 Ngày Lấy Gốc (Phòng thi viết & Nghe)
// Hỗ trợ 2 chế độ: "Làm Lại Từng Câu" (Focus Quiz) & "Danh Sách & Giải Thích".
// ============================================================================

Object.assign(window.App, {
  getMistakeBankStorageKey(authUserOverride) {
    const u = authUserOverride !== undefined ? authUserOverride : this.getAuthenticatedUser?.();
    return `anyht_mistake_bank_v1_${u && u.id ? u.id : "guest"}`;
  },

  ensureMistakeBankState() {
    if (!this.state.mistakeBank) {
      this.state.mistakeBank = {
        loadedKey: null,
        items: [],
        mode: "QUIZ", // QUIZ | LIST
        sourceFilter: "ALL", // ALL | tacn1 | mock_exam | it_esp | roadmap48
        statusFilter: "PENDING", // PENDING | MASTERED | ALL
        categoryFilter: "ALL", // ALL | mcq | reading | listening | cloze | matching | grammar
        searchQuery: "",
        quizQueueIds: [],
        quizIndex: 0,
        quizOptionOrders: {}, // { [mistakeId]: { options: [...], correctIndex: number } }
        quizAnswered: {}, // { [mistakeId]: { chosenIdx, typedVal, isCorrect } }
        quizSessionCorrect: 0,
        quizSessionWrong: 0
      };
    }

    const expectedKey = this.getMistakeBankStorageKey();
    if (this.state.mistakeBank.loadedKey !== expectedKey) {
      this.loadMistakeBank(expectedKey);
    }
    return this.state.mistakeBank;
  },

  loadMistakeBank(storageKeyOverride) {
    const u = this.getAuthenticatedUser?.();
    const key = storageKeyOverride || this.getMistakeBankStorageKey(u);
    let parsed = [];
    if (u && u.id) {
      try {
        const raw = localStorage.getItem(key);
        if (raw) {
          const arr = JSON.parse(raw);
          if (Array.isArray(arr)) parsed = arr;
        }
      } catch (e) {
        parsed = [];
      }

      const cloudItems = u.learningStats?.studyProgress?.mistakeBank;
      if (Array.isArray(cloudItems) && cloudItems.length > 0) {
        const byId = new Map();
        parsed.forEach(it => { if (it && it.id) byId.set(it.id, it); });
        cloudItems.forEach(it => {
          if (!it || !it.id) return;
          if (!byId.has(it.id)) {
            byId.set(it.id, it);
          } else if (it.mastered && !byId.get(it.id).mastered) {
            byId.get(it.id).mastered = true;
          }
        });
        parsed = Array.from(byId.values()).slice(0, 600);
        try { localStorage.setItem(key, JSON.stringify(parsed)); } catch (e) {}
      }
    }

    if (!this.state.mistakeBank) {
      this.state.mistakeBank = {
        loadedKey: key,
        items: parsed,
        mode: "QUIZ",
        sourceFilter: "ALL",
        statusFilter: "PENDING",
        categoryFilter: "ALL",
        searchQuery: "",
        quizQueueIds: [],
        quizIndex: 0,
        quizOptionOrders: {},
        quizAnswered: {},
        quizSessionCorrect: 0,
        quizSessionWrong: 0
      };
    } else {
      this.state.mistakeBank.loadedKey = key;
      this.state.mistakeBank.items = parsed;
      this.state.mistakeBank.quizQueueIds = [];
      this.state.mistakeBank.quizIndex = 0;
      this.state.mistakeBank.quizAnswered = {};
      this.state.mistakeBank.quizOptionOrders = {};
    }

    this.updateMistakeBankBadge();
    return this.state.mistakeBank;
  },

  saveMistakeBank() {
    const st = this.state.mistakeBank;
    if (!st) return;
    const u = this.getAuthenticatedUser?.();
    const key = st.loadedKey || this.getMistakeBankStorageKey(u);
    try {
      const trimmed = (st.items || []).slice(0, 600);
      st.items = trimmed;
      if (u && u.id) {
        localStorage.setItem(key, JSON.stringify(trimmed));
      }
    } catch (e) {}
    this.updateMistakeBankBadge();
    this.scheduleProgressSync?.();
  },

  getPendingMistakesCount() {
    const st = this.ensureMistakeBankState();
    return (st.items || []).filter(it => !it.mastered).length;
  },

  updateMistakeBankBadge() {
    const badge = document.getElementById("mistakeBankBadge");
    if (!badge) return;
    if (typeof this.hasKeyScope === "function" && !this.hasKeyScope("mistake_bank")) {
      badge.className = "text-[9.5px] font-mono font-extrabold px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 shrink-0 inline-flex items-center gap-0.5";
      badge.innerHTML = '<i class="fa-solid fa-lock text-[8px]"></i><span>Key</span>';
      return;
    }
    const st = this.state.mistakeBank;
    const pending = st && Array.isArray(st.items)
      ? st.items.filter(it => !it.mastered).length
      : 0;
    badge.textContent = String(pending);
    if (pending > 0) {
      badge.className = "text-[10.5px] font-mono font-bold px-2 py-0.5 rounded-full bg-rose-500 text-white shadow-sm shrink-0";
    } else {
      badge.className = "text-[10.5px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 shrink-0";
    }
  },

  escapeMistakeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  },

  stripMistakeOptionLabel(opt) {
    return String(opt || "").replace(/^([A-D][\.\)]\s*)+/i, "").trim();
  },

  // Tạo bộ 4 đáp án gọn gàng cho câu điền từ / nối thuật ngữ từ ngân hàng từ sẵn có
  buildMistakeMcqOptions(correctText, poolTexts = [], wrongText = "") {
    const cleanCorrect = String(correctText || "").trim();
    if (!cleanCorrect) return { options: [], correctIndex: -1 };

    const unique = [];
    const seen = new Set();
    const pushIfNew = (txt) => {
      const t = String(txt || "").trim();
      if (!t) return;
      const k = t.toLowerCase();
      if (seen.has(k)) return;
      seen.add(k);
      unique.push(t);
    };

    pushIfNew(cleanCorrect);
    if (wrongText && String(wrongText).trim().toLowerCase() !== cleanCorrect.toLowerCase()) {
      pushIfNew(wrongText);
    }

    const shuffledPool = this.shuffleArray ? this.shuffleArray(poolTexts || []) : [...(poolTexts || [])];
    for (let i = 0; i < shuffledPool.length && unique.length < 4; i++) {
      pushIfNew(shuffledPool[i]);
    }

    if (unique.length < 2) {
      return { options: [], correctIndex: -1 };
    }

    const finalList = this.shuffleArray ? this.shuffleArray(unique) : unique;
    const labels = ["A", "B", "C", "D"];
    const correctIndex = finalList.findIndex(x => x.toLowerCase() === cleanCorrect.toLowerCase());
    return {
      options: finalList.map((txt, idx) => `${labels[idx]}. ${txt}`),
      correctIndex: Math.max(0, correctIndex)
    };
  },

  // Trích 1 đoạn câu chứa chỗ trống {{blankIdx}} để hiển thị ngữ cảnh gọn khi ôn lại câu sai
  extractClozeSnippet(paragraphs, blankIdx) {
    const list = Array.isArray(paragraphs) ? paragraphs : [String(paragraphs || "")];
    const token = `{{${blankIdx}}}`;
    for (let i = 0; i < list.length; i++) {
      const p = String(list[i] || "");
      if (p.includes(token)) {
        const replaced = p
          .replace(new RegExp(`\\{\\{${blankIdx}\\}\\}`, "g"), " [ _____ ] ")
          .replace(/\{\{\d+\}\}/g, " (...) ");
        return replaced.length > 320 ? `${replaced.slice(0, 320)}...` : replaced;
      }
    }
    return "";
  },

  // Ghi nhận 1 câu trả lời SAI vào Sổ Tay Câu Sai
  recordMistake(payload) {
    if (!payload || !payload.id || !payload.question) return;
    const st = this.ensureMistakeBankState();
    const nowIso = new Date().toISOString();
    const id = String(payload.id).trim();

    const cleanOptions = Array.isArray(payload.options)
      ? payload.options.map(o => String(o || "").trim()).filter(Boolean)
      : [];
    const correctIndex =
      typeof payload.correctIndex === "number" && payload.correctIndex >= 0 && payload.correctIndex < cleanOptions.length
        ? payload.correctIndex
        : -1;
    const correctAnswer =
      String(payload.correctAnswer || "").trim() ||
      (correctIndex >= 0 ? this.stripMistakeOptionLabel(cleanOptions[correctIndex]) : "");

    const existingIdx = st.items.findIndex(it => it.id === id);
    if (existingIdx >= 0) {
      const prev = st.items[existingIdx];
      const updated = {
        ...prev,
        source: payload.source || prev.source || "tacn1",
        sourceLabel: payload.sourceLabel || prev.sourceLabel || "Ôn Thi TACN 1",
        category: payload.category || prev.category || "mcq",
        categoryLabel: payload.categoryLabel || prev.categoryLabel || "Trắc nghiệm",
        unitBadge: payload.unitBadge || prev.unitBadge || "",
        question: String(payload.question).trim(),
        context: payload.context !== undefined ? String(payload.context || "").trim() : (prev.context || ""),
        audioText: payload.audioText !== undefined ? String(payload.audioText || "").trim() : (prev.audioText || ""),
        options: cleanOptions.length ? cleanOptions : (prev.options || []),
        correctIndex: cleanOptions.length ? correctIndex : prev.correctIndex,
        correctAnswer: correctAnswer || prev.correctAnswer || "",
        userWrongAnswer: String(payload.userWrongAnswer || "").trim() || prev.userWrongAnswer || "",
        explanation: String(payload.explanation || "").trim() || prev.explanation || "",
        wrongCount: (Number(prev.wrongCount) || 1) + 1,
        streakCorrect: 0,
        mastered: false,
        lastWrongAt: nowIso
      };
      // Đưa câu vừa sai lên đầu danh sách
      st.items.splice(existingIdx, 1);
      st.items.unshift(updated);
    } else {
      st.items.unshift({
        id,
        source: payload.source || "tacn1",
        sourceLabel: payload.sourceLabel || "Ôn Thi TACN 1",
        category: payload.category || "mcq",
        categoryLabel: payload.categoryLabel || "Trắc nghiệm",
        unitBadge: payload.unitBadge || "",
        question: String(payload.question).trim(),
        context: String(payload.context || "").trim(),
        audioText: String(payload.audioText || "").trim(),
        options: cleanOptions,
        correctIndex,
        correctAnswer,
        userWrongAnswer: String(payload.userWrongAnswer || "").trim(),
        explanation: String(payload.explanation || "").trim(),
        wrongCount: 1,
        streakCorrect: 0,
        mastered: false,
        lastWrongAt: nowIso,
        lastReviewedAt: null
      });
    }

    // Xóa trạng thái quiz cũ của câu này nếu đang nằm trong phiên ôn
    delete st.quizAnswered[id];
    delete st.quizOptionOrders[id];
    this.saveMistakeBank();
  },

  // Lọc danh sách câu sai theo bộ lọc hiện tại
  getFilteredMistakes(overrides = {}) {
    const st = this.ensureMistakeBankState();
    const sourceFilter = overrides.sourceFilter ?? st.sourceFilter;
    const statusFilter = overrides.statusFilter ?? st.statusFilter;
    const categoryFilter = overrides.categoryFilter ?? st.categoryFilter;
    const searchQuery = String(overrides.searchQuery ?? st.searchQuery ?? "").trim().toLowerCase();

    return (st.items || []).filter(it => {
      if (statusFilter === "PENDING" && it.mastered) return false;
      if (statusFilter === "MASTERED" && !it.mastered) return false;
      if (sourceFilter !== "ALL" && it.source !== sourceFilter) return false;
      if (categoryFilter !== "ALL" && it.category !== categoryFilter) return false;
      if (searchQuery) {
        const hay = `${it.question} ${it.context} ${it.correctAnswer} ${it.unitBadge} ${it.sourceLabel} ${it.explanation}`.toLowerCase();
        if (!hay.includes(searchQuery)) return false;
      }
      return true;
    });
  },

  // Khởi tạo / làm mới hàng đợi ôn tập từng câu
  startMistakeQuizSession(shouldShuffle = false, singleId = null) {
    const st = this.ensureMistakeBankState();
    let list;
    if (singleId) {
      const found = st.items.find(x => x.id === singleId);
      list = found ? [found] : [];
    } else {
      list = this.getFilteredMistakes({ statusFilter: st.statusFilter === "MASTERED" ? "MASTERED" : "PENDING" });
      if (!list.length && st.statusFilter === "PENDING") {
        list = this.getFilteredMistakes({ statusFilter: "ALL" });
      }
    }

    const ids = list.map(x => x.id);
    st.quizQueueIds = shouldShuffle && this.shuffleArray ? this.shuffleArray(ids) : ids;
    st.quizIndex = 0;
    st.quizAnswered = {};
    st.quizOptionOrders = {};
    st.quizSessionCorrect = 0;
    st.quizSessionWrong = 0;
    st.mode = "QUIZ";

    this.render();
    if (shouldShuffle && ids.length > 1) {
      this.toast(`🔀 Đã xáo trộn <strong>${ids.length} câu sai</strong> để ôn tập lại!`, "info");
    }
  },

  ensureMistakeQuizQueueReady() {
    const st = this.ensureMistakeBankState();
    const validIdsSet = new Set(st.items.map(x => x.id));
    st.quizQueueIds = (st.quizQueueIds || []).filter(id => validIdsSet.has(id));

    if (!st.quizQueueIds.length) {
      const filtered = this.getFilteredMistakes();
      st.quizQueueIds = filtered.map(x => x.id);
      st.quizIndex = 0;
    }
    if (st.quizIndex >= st.quizQueueIds.length) {
      st.quizIndex = Math.max(0, st.quizQueueIds.length - 1);
    }
    return st.quizQueueIds;
  },

  getShuffledOptionsForMistake(item) {
    const st = this.ensureMistakeBankState();
    if (!Array.isArray(item.options) || item.options.length < 2 || item.correctIndex < 0) {
      return null;
    }
    if (!st.quizOptionOrders[item.id]) {
      const bodies = item.options.map(o => this.stripMistakeOptionLabel(o));
      const hasPosRef = bodies.some(txt =>
        /\b(all of the above|none of the above|both a and b|both b and c|a and b|cả a và b|tất cả các đáp án)\b/i.test(txt)
      );
      const idxs = bodies.map((_, i) => i);
      const perm = hasPosRef || !this.shuffleArray ? idxs : this.shuffleArray(idxs);
      const labels = ["A", "B", "C", "D"];
      st.quizOptionOrders[item.id] = {
        options: perm.map((oldIdx, newIdx) => `${labels[newIdx]}. ${bodies[oldIdx]}`),
        correctIndex: Math.max(0, perm.indexOf(item.correctIndex))
      };
    }
    return st.quizOptionOrders[item.id];
  },

  setMistakeBankMode(mode) {
    const st = this.ensureMistakeBankState();
    st.mode = mode;
    if (mode === "QUIZ") {
      const filtered = this.getFilteredMistakes();
      st.quizQueueIds = filtered.map(x => x.id);
      st.quizIndex = 0;
    }
    this.render();
  },

  setMistakeBankFilter(field, value) {
    const st = this.ensureMistakeBankState();
    st[field] = value;
    const filtered = this.getFilteredMistakes();
    st.quizQueueIds = filtered.map(x => x.id);
    st.quizIndex = 0;
    this.render();
    if (field === "searchQuery") {
      const el = document.getElementById("mistakeBankSearchInput");
      if (el) {
        el.focus({ preventScroll: true });
        el.setSelectionRange(el.value.length, el.value.length);
      }
    }
  },

  answerMistakeQuizMcq(mistakeId, chosenIdx) {
    const st = this.ensureMistakeBankState();
    const item = st.items.find(x => x.id === mistakeId);
    if (!item || st.quizAnswered[mistakeId]) return;

    const shuffled = this.getShuffledOptionsForMistake(item);
    if (!shuffled) return;

    const isCorrect = chosenIdx === shuffled.correctIndex;
    st.quizAnswered[mistakeId] = { chosenIdx, isCorrect };
    item.lastReviewedAt = new Date().toISOString();

    if (isCorrect) {
      st.quizSessionCorrect += 1;
      item.streakCorrect = (Number(item.streakCorrect) || 0) + 1;
      item.mastered = true;
      window.AudioEngine?.playTone?.("success");
      const gained = this.awardDailyCappedXp ? this.awardDailyCappedXp("mistake_review", 20, 2) : 0;
      if (gained > 0) {
        this.toast(`✅ Đã khắc phục câu sai! <strong>+${gained} XP</strong>`, "success");
      }
    } else {
      st.quizSessionWrong += 1;
      item.wrongCount = (Number(item.wrongCount) || 1) + 1;
      item.streakCorrect = 0;
      item.mastered = false;
      item.userWrongAnswer = this.stripMistakeOptionLabel(shuffled.options[chosenIdx]);
      window.AudioEngine?.playTone?.("error");
    }

    this.saveMistakeBank();
    this.render();
  },

  submitMistakeQuizText(mistakeId) {
    const st = this.ensureMistakeBankState();
    const item = st.items.find(x => x.id === mistakeId);
    if (!item || st.quizAnswered[mistakeId]) return;

    const inputEl = document.getElementById("mistakeQuizTextInput");
    const typed = String(inputEl?.value || "").trim();
    if (!typed) {
      this.toast("Vui lòng nhập đáp án trước khi kiểm tra!", "info");
      return;
    }

    const norm = s => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
    const isCorrect = norm(typed) === norm(item.correctAnswer);
    st.quizAnswered[mistakeId] = { typedVal: typed, isCorrect };
    item.lastReviewedAt = new Date().toISOString();

    if (isCorrect) {
      st.quizSessionCorrect += 1;
      item.streakCorrect = (Number(item.streakCorrect) || 0) + 1;
      item.mastered = true;
      window.AudioEngine?.playTone?.("success");
      const gained = this.awardDailyCappedXp ? this.awardDailyCappedXp("mistake_review", 20, 2) : 0;
      if (gained > 0) {
        this.toast(`✅ Chính xác! Đã khắc phục câu sai <strong>+${gained} XP</strong>`, "success");
      }
    } else {
      st.quizSessionWrong += 1;
      item.wrongCount = (Number(item.wrongCount) || 1) + 1;
      item.streakCorrect = 0;
      item.mastered = false;
      item.userWrongAnswer = typed;
      window.AudioEngine?.playTone?.("error");
    }

    this.saveMistakeBank();
    this.render();
  },

  nextMistakeQuizItem(step = 1) {
    const st = this.ensureMistakeBankState();
    const total = st.quizQueueIds.length;
    if (!total) return;
    const nextIdx = st.quizIndex + step;
    if (nextIdx >= 0 && nextIdx < total) {
      st.quizIndex = nextIdx;
    } else if (nextIdx >= total) {
      st.quizIndex = total; // Màn hình tổng kết phiên ôn
    }
    this.render();
  },

  retryCurrentMistakeQuizItem(mistakeId) {
    const st = this.ensureMistakeBankState();
    delete st.quizAnswered[mistakeId];
    delete st.quizOptionOrders[mistakeId];
    this.render();
  },

  toggleMistakeMastered(mistakeId) {
    const st = this.ensureMistakeBankState();
    const item = st.items.find(x => x.id === mistakeId);
    if (!item) return;
    item.mastered = !item.mastered;
    item.lastReviewedAt = new Date().toISOString();
    this.saveMistakeBank();
    this.render();
    this.toast(
      item.mastered ? "✅ Đã đánh dấu <strong>Đã khắc phục</strong>!" : "🔁 Đã đưa câu hỏi trở lại danh sách <strong>Cần ôn lại</strong>.",
      "info"
    );
  },

  deleteMistakeItem(mistakeId) {
    const st = this.ensureMistakeBankState();
    st.items = st.items.filter(x => x.id !== mistakeId);
    st.quizQueueIds = st.quizQueueIds.filter(id => id !== mistakeId);
    delete st.quizAnswered[mistakeId];
    delete st.quizOptionOrders[mistakeId];
    this.saveMistakeBank();
    this.render();
    this.toast("Đã xóa câu hỏi khỏi Sổ tay câu sai.", "info");
  },

  clearMasteredMistakes() {
    const st = this.ensureMistakeBankState();
    const masteredCount = st.items.filter(x => x.mastered).length;
    if (!masteredCount) {
      this.toast("Chưa có câu nào ở trạng thái Đã khắc phục để dọn.", "info");
      return;
    }
    st.items = st.items.filter(x => !x.mastered);
    st.quizQueueIds = [];
    st.quizIndex = 0;
    st.quizAnswered = {};
    this.saveMistakeBank();
    this.render();
    this.toast(`🧹 Đã dọn sạch <strong>${masteredCount} câu</strong> đã khắc phục!`, "success");
  },

  clearAllMistakesConfirm() {
    const st = this.ensureMistakeBankState();
    if (!st.items.length) return;
    const mount = document.getElementById("appModalContainer");
    if (!mount) return;
    mount.innerHTML = `
      <div class="fixed inset-0 z-[10008] bg-slate-900/55 backdrop-blur-[2px] flex items-center justify-center p-4" onclick="if(event.target === this) App.closeAppModal()">
        <div class="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-slate-200 space-y-4">
          <div class="flex items-start gap-3">
            <div class="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
              <i class="fa-solid fa-trash-can"></i>
            </div>
            <div>
              <h3 class="font-display font-extrabold text-slate-900 text-base">Xóa toàn bộ Sổ tay câu sai?</h3>
              <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                Thao tác này sẽ xóa tất cả <strong>${st.items.length} câu hỏi</strong> đang lưu trong sổ tay câu sai của tài khoản hiện tại và không thể hoàn tác.
              </p>
            </div>
          </div>
          <div class="flex items-center justify-end gap-2 pt-2">
            <button type="button" onclick="App.closeAppModal()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition">
              Hủy
            </button>
            <button type="button" onclick="App.executeClearAllMistakes()" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm transition">
              Xóa toàn bộ
            </button>
          </div>
        </div>
      </div>
    `;
  },

  executeClearAllMistakes() {
    const st = this.ensureMistakeBankState();
    st.items = [];
    st.quizQueueIds = [];
    st.quizIndex = 0;
    st.quizAnswered = {};
    st.quizOptionOrders = {};
    this.saveMistakeBank();
    this.closeAppModal();
    this.render();
    this.toast("Đã xóa sạch Sổ tay câu sai.", "info");
  },

  // ============================================================================
  // RENDER GIAO DIỆN CHÍNH: SỔ TAY ÔN TẬP CÂU SAI
  // ============================================================================
  renderMistakeBank() {
    const st = this.ensureMistakeBankState();
    const allItems = st.items || [];
    const pendingCount = allItems.filter(x => !x.mastered).length;
    const masteredCount = allItems.length - pendingCount;
    const totalCount = allItems.length;
    const masteryPct = totalCount ? Math.round((masteredCount / totalCount) * 100) : 100;

    const filteredItems = this.getFilteredMistakes();

    const sourceTabs = [
      { id: "ALL", label: "Tất cả nguồn", count: allItems.length },
      { id: "roadmap48", label: "48 Ngày Lấy Gốc", count: allItems.filter(x => x.source === "roadmap48").length },
      { id: "japanese_n5", label: "Tiếng Nhật N5", count: allItems.filter(x => x.source === "japanese_n5").length },
      { id: "japanese_n4", label: "Tiếng Nhật N4", count: allItems.filter(x => x.source === "japanese_n4").length },
      { id: "japanese_n3", label: "Tiếng Nhật N3", count: allItems.filter(x => x.source === "japanese_n3").length },
      { id: "japanese_n2", label: "Tiếng Nhật N2", count: allItems.filter(x => x.source === "japanese_n2").length },
      { id: "japanese_n1", label: "Tiếng Nhật N1", count: allItems.filter(x => x.source === "japanese_n1").length },
      { id: "tacn1", label: "Ôn Thi TACN 1", count: allItems.filter(x => x.source === "tacn1").length },
      { id: "mock_exam", label: "Thi Thử 70 Câu", count: allItems.filter(x => x.source === "mock_exam").length },
      { id: "it_esp", label: "Tiếng Anh CNTT", count: allItems.filter(x => x.source === "it_esp").length }
    ];

    return `
      <div class="space-y-5 sm:space-y-6">
        <!-- HERO HEADER -->
        <section class="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-rose-600 via-rose-700 to-slate-900 text-white p-5 sm:p-7 shadow-xl relative overflow-hidden">
          <div class="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10 blur-3xl pointer-events-none"></div>
          <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div class="space-y-2">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold tracking-wide">
                <i class="fa-solid fa-rotate text-amber-300"></i>
                <span>TỰ ĐỘNG GHI NHẬN TỪ MỌI BÀI LUYỆN & ĐỀ THI THỬ</span>
              </span>
              <h1 class="text-xl sm:text-2xl font-display font-extrabold tracking-tight">
                Sổ Tay Ôn Tập Câu Sai
              </h1>
              <p class="text-xs sm:text-sm text-rose-100/90 max-w-2xl leading-relaxed">
                Mỗi khi bạn chọn nhầm câu hỏi ở <strong>Ôn Thi TACN 1</strong>, <strong>Thi Thử 70 Câu</strong>, <strong>Tiếng Anh CNTT</strong> hoặc <strong>48 Ngày Lấy Gốc</strong>, hệ thống tự động lưu lại tại đây để bạn ôn đúng chỗ yếu và không sai lại lần 2.
              </p>
            </div>

            <!-- Stats Pills -->
            <div class="grid grid-cols-3 gap-2 sm:gap-3 shrink-0">
              <div class="rounded-2xl bg-white/10 border border-white/15 px-3 py-2.5 text-center backdrop-blur-sm">
                <div class="text-lg sm:text-2xl font-display font-extrabold text-amber-300">${pendingCount}</div>
                <div class="text-[10px] sm:text-[11px] text-rose-100 font-semibold">Cần ôn lại</div>
              </div>
              <div class="rounded-2xl bg-white/10 border border-white/15 px-3 py-2.5 text-center backdrop-blur-sm">
                <div class="text-lg sm:text-2xl font-display font-extrabold text-emerald-300">${masteredCount}</div>
                <div class="text-[10px] sm:text-[11px] text-rose-100 font-semibold">Đã khắc phục</div>
              </div>
              <div class="rounded-2xl bg-white/10 border border-white/15 px-3 py-2.5 text-center backdrop-blur-sm">
                <div class="text-lg sm:text-2xl font-display font-extrabold text-white">${masteryPct}%</div>
                <div class="text-[10px] sm:text-[11px] text-rose-100 font-semibold">Tỷ lệ sửa lỗi</div>
              </div>
            </div>
          </div>
        </section>

        ${totalCount === 0 ? this.renderEmptyMistakeBankHtml() : `
          <!-- CONTROL BAR: MODE SWITCH + FILTERS -->
          <section class="academic-card p-3.5 sm:p-4 space-y-3.5">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <!-- Mode Switch -->
              <div class="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200/80 self-start">
                <button
                  type="button"
                  onclick="App.setMistakeBankMode('QUIZ')"
                  class="px-3.5 py-2 rounded-lg text-xs font-extrabold transition flex items-center gap-1.5 ${
                    st.mode === "QUIZ" ? "bg-rose-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                  }"
                >
                  <i class="fa-solid fa-play"></i>
                  <span>Làm Lại Từng Câu</span>
                </button>
                <button
                  type="button"
                  onclick="App.setMistakeBankMode('LIST')"
                  class="px-3.5 py-2 rounded-lg text-xs font-extrabold transition flex items-center gap-1.5 ${
                    st.mode === "LIST" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                  }"
                >
                  <i class="fa-solid fa-list-ul"></i>
                  <span>Danh Sách & Giải Thích (${filteredItems.length})</span>
                </button>
              </div>

              <!-- Quick Bulk Actions -->
              <div class="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onclick="App.startMistakeQuizSession(true)"
                  class="px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold transition inline-flex items-center gap-1.5"
                >
                  <i class="fa-solid fa-shuffle"></i>
                  <span>Xáo trộn ôn lại</span>
                </button>
                ${masteredCount > 0 ? `
                  <button
                    type="button"
                    onclick="App.clearMasteredMistakes()"
                    class="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold transition inline-flex items-center gap-1.5"
                  >
                    <i class="fa-solid fa-broom"></i>
                    <span>Dọn ${masteredCount} câu đã sửa</span>
                  </button>
                ` : ""}
                <button
                  type="button"
                  onclick="App.clearAllMistakesConfirm()"
                  class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-600 text-xs font-bold transition inline-flex items-center gap-1.5"
                  title="Xóa toàn bộ sổ tay câu sai"
                >
                  <i class="fa-solid fa-trash-can"></i>
                  <span class="hidden sm:inline">Xóa hết</span>
                </button>
              </div>
            </div>

            <!-- Source Filter Pills -->
            <div class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
              ${sourceTabs.map(tab => `
                <button
                  type="button"
                  onclick="App.setMistakeBankFilter('sourceFilter', '${tab.id}')"
                  class="px-3 py-1.5 rounded-xl text-xs font-bold transition inline-flex items-center gap-1.5 ${
                    st.sourceFilter === tab.id
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }"
                >
                  <span>${tab.label}</span>
                  <span class="px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                    st.sourceFilter === tab.id ? "bg-white/20 text-white" : "bg-white text-slate-600"
                  }">${tab.count}</span>
                </button>
              `).join("")}
            </div>

            <!-- Status + Category + Search -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div class="flex rounded-xl bg-slate-100 p-1">
                ${[
                  { id: "PENDING", label: `Cần ôn (${pendingCount})` },
                  { id: "MASTERED", label: `Đã sửa (${masteredCount})` },
                  { id: "ALL", label: "Tất cả" }
                ].map(opt => `
                  <button
                    type="button"
                    onclick="App.setMistakeBankFilter('statusFilter', '${opt.id}')"
                    class="flex-1 px-2 py-1.5 rounded-lg text-[11px] font-bold transition ${
                      st.statusFilter === opt.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
                    }"
                  >${opt.label}</button>
                `).join("")}
              </div>

              <select
                onchange="App.setMistakeBankFilter('categoryFilter', this.value)"
                class="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 focus:outline-none focus:border-indigo-500"
              >
                <option value="ALL" ${st.categoryFilter === "ALL" ? "selected" : ""}>Tất cả dạng bài</option>
                <option value="mcq" ${st.categoryFilter === "mcq" ? "selected" : ""}>Trắc nghiệm (MCQ)</option>
                <option value="reading" ${st.categoryFilter === "reading" ? "selected" : ""}>Đọc hiểu (Reading)</option>
                <option value="cloze" ${st.categoryFilter === "cloze" ? "selected" : ""}>Điền từ đoạn văn (Cloze)</option>
                <option value="listening" ${st.categoryFilter === "listening" ? "selected" : ""}>Nghe hiểu (Listening)</option>
                <option value="matching" ${st.categoryFilter === "matching" ? "selected" : ""}>Nối thuật ngữ (Matching)</option>
                <option value="grammar" ${st.categoryFilter === "grammar" ? "selected" : ""}>Ngữ pháp / 48 Ngày</option>
              </select>

              <div class="relative">
                <i class="fa-solid fa-magnifying-glass text-slate-400 text-xs absolute left-3 top-1/2 -translate-y-1/2"></i>
                <input
                  id="mistakeBankSearchInput"
                  type="text"
                  value="${this.escapeMistakeHtml(st.searchQuery || "")}"
                  oninput="App.setMistakeBankFilter('searchQuery', this.value)"
                  placeholder="Tìm nhanh từ khóa câu sai..."
                  class="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </section>

          <!-- MAIN CONTENT AREA -->
          ${st.mode === "QUIZ" ? this.renderMistakeQuizModeHtml(filteredItems) : this.renderMistakeListModeHtml(filteredItems)}
        `}
      </div>
    `;
  },

  renderEmptyMistakeBankHtml() {
    return `
      <section class="academic-card p-8 sm:p-12 text-center space-y-4">
        <div class="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center text-2xl mx-auto">
          <i class="fa-solid fa-shield-check"></i>
        </div>
        <div class="space-y-1.5 max-w-md mx-auto">
          <h2 class="text-lg font-display font-extrabold text-slate-900">
            Tuyệt vời! Bạn chưa có câu sai nào cần ôn
          </h2>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Bất cứ khi nào bạn làm sai một câu trong <strong>Ôn Thi TACN 1</strong>, <strong>Thi Thử 70 Câu</strong>, <strong>Tiếng Anh CNTT</strong> hay <strong>48 Ngày Lấy Gốc</strong>, câu hỏi đó sẽ tự động được gom về đây kèm đáp án & giải thích để bạn luyện lại siêu nhanh.
          </p>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          ${this.isArchivedTacn1Visible?.() ? `
            <button type="button" onclick="App.switchTab('tacn1_final')" class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition inline-flex items-center gap-1.5">
              <i class="fa-solid fa-graduation-cap"></i>
              <span>Vào Ôn Thi TACN 1</span>
            </button>
            <button type="button" onclick="App.switchTab('it_esp')" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition inline-flex items-center gap-1.5">
              <i class="fa-solid fa-laptop-code"></i>
              <span>Học Tiếng Anh CNTT 1</span>
            </button>
          ` : `
            <button type="button" onclick="App.switchTab('it_esp_2')" class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition inline-flex items-center gap-1.5">
              <i class="fa-solid fa-rocket"></i>
              <span>Xem Tiếng Anh CNTT 2</span>
            </button>
          `}
          <button type="button" onclick="App.switchTab('roadmap48')" class="px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition inline-flex items-center gap-1.5">
            <i class="fa-solid fa-layer-group"></i>
            <span>Lộ Trình 48 Ngày</span>
          </button>
        </div>
      </section>
    `;
  },

  renderMistakeQuizModeHtml(filteredItems) {
    const st = this.ensureMistakeBankState();
    const queueIds = this.ensureMistakeQuizQueueReady();

    if (!filteredItems.length && !queueIds.length) {
      return `
        <section class="academic-card p-8 text-center space-y-3">
          <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl mx-auto">
            <i class="fa-solid fa-circle-check"></i>
          </div>
          <h3 class="font-display font-extrabold text-slate-900 text-base">
            Không còn câu sai nào trong bộ lọc này!
          </h3>
          <p class="text-xs text-slate-500">
            Bạn có thể chuyển bộ lọc sang <strong>Tất cả</strong> hoặc <strong>Đã sửa</strong> để xem lại lịch sử các câu đã khắc phục.
          </p>
          <div class="flex justify-center gap-2 pt-1">
            <button type="button" onclick="App.setMistakeBankFilter('statusFilter', 'ALL')" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition">
              Xem tất cả câu đã lưu
            </button>
          </div>
        </section>
      `;
    }

    // Màn hình hoàn thành 1 vòng ôn
    if (st.quizIndex >= queueIds.length) {
      const totalReviewed = st.quizSessionCorrect + st.quizSessionWrong;
      const acc = totalReviewed ? Math.round((st.quizSessionCorrect / totalReviewed) * 100) : 100;
      const remainingPending = this.getPendingMistakesCount();

      return `
        <section class="academic-card p-7 sm:p-10 text-center space-y-5 border-2 border-emerald-200 bg-gradient-to-b from-emerald-50/50 to-white">
          <div class="w-16 h-16 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-2xl mx-auto shadow-lg shadow-emerald-500/25">
            <i class="fa-solid fa-trophy"></i>
          </div>
          <div class="space-y-1">
            <h2 class="text-xl font-display font-extrabold text-slate-900">Hoàn thành lượt ôn câu sai!</h2>
            <p class="text-xs sm:text-sm text-slate-600">
              Đúng <strong class="text-emerald-700">${st.quizSessionCorrect}</strong> câu • Sai lại <strong class="text-rose-600">${st.quizSessionWrong}</strong> câu • Độ chính xác <strong>${acc}%</strong>
            </p>
          </div>
          <div class="flex flex-wrap items-center justify-center gap-2.5">
            ${remainingPending > 0 ? `
              <button type="button" onclick="App.startMistakeQuizSession(true)" class="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-md transition inline-flex items-center gap-1.5">
                <i class="fa-solid fa-rotate"></i>
                <span>Ôn tiếp ${remainingPending} câu còn sai</span>
              </button>
            ` : `
              <span class="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                🎉 Bạn đã khắc phục toàn bộ câu sai!
              </span>
            `}
            <button type="button" onclick="App.setMistakeBankMode('LIST')" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition">
              Xem dạng danh sách
            </button>
          </div>
        </section>
      `;
    }

    const currentId = queueIds[st.quizIndex];
    const item = st.items.find(x => x.id === currentId);
    if (!item) {
      return this.renderEmptyMistakeBankHtml();
    }

    const shuffled = this.getShuffledOptionsForMistake(item);
    const ansState = st.quizAnswered[item.id];
    const isAnswered = Boolean(ansState);
    const progressPct = Math.round(((st.quizIndex + 1) / queueIds.length) * 100);

    return `
      <section class="academic-card p-5 sm:p-7 space-y-5 border-2 ${
        isAnswered
          ? (ansState.isCorrect ? "border-emerald-500" : "border-rose-400")
          : "border-slate-200"
      }">
        <!-- Progress & Badges -->
        <div class="space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold">
                Câu ${st.quizIndex + 1} / ${queueIds.length}
              </span>
              <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200/80 text-[11px] font-bold">
                ${this.escapeMistakeHtml(item.sourceLabel)}
              </span>
              ${item.unitBadge ? `
                <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-bold">
                  ${this.escapeMistakeHtml(item.unitBadge)}
                </span>
              ` : ""}
              <span class="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold">
                ${this.escapeMistakeHtml(item.categoryLabel)}
              </span>
            </div>

            <div class="flex items-center gap-2">
              <span class="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-extrabold">
                <i class="fa-solid fa-circle-exclamation mr-1"></i>Đã sai ${item.wrongCount || 1} lần
              </span>
              ${item.mastered ? `
                <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-extrabold">
                  ✓ Đã khắc phục
                </span>
              ` : ""}
            </div>
          </div>

          <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-rose-500 to-indigo-600 transition-all duration-300" style="width:${progressPct}%"></div>
          </div>
        </div>

        <!-- Optional Audio Player for Listening Mistakes -->
        ${item.audioText ? `
          <div class="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-200 flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2.5 text-xs font-bold text-indigo-900">
              <span class="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                <i class="fa-solid fa-headphones"></i>
              </span>
              <span>Câu hỏi Nghe hiểu — Bấm nghe lại đoạn âm thanh trước khi chọn:</span>
            </div>
            <div class="flex items-center gap-1.5">
              <button
                type="button"
                onclick="AudioEngine.speak(${JSON.stringify(item.audioText)}, 0.95)"
                class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition inline-flex items-center gap-1.5"
              >
                <i class="fa-solid fa-volume-high"></i>
                <span>Nghe chuẩn</span>
              </button>
              <button
                type="button"
                onclick="AudioEngine.speak(${JSON.stringify(item.audioText)}, 0.78)"
                class="px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold transition"
              >
                0.78x Chậm
              </button>
            </div>
          </div>
        ` : ""}

        <!-- Optional Context Passage Snippet -->
        ${item.context ? `
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
            <span class="text-[10px] font-mono font-bold uppercase text-slate-400 block mb-1">Ngữ cảnh câu hỏi</span>
            ${this.escapeMistakeHtml(item.context)}
          </div>
        ` : ""}

        <!-- Question Text -->
        <div class="space-y-1.5">
          <h2 class="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
            ${this.escapeMistakeHtml(item.question)}
          </h2>
          ${!isAnswered && item.userWrongAnswer ? `
            <p class="text-[11px] text-rose-600 font-medium">
              <i class="fa-solid fa-clock-rotate-left mr-1"></i>Lần trước bạn chọn nhầm: <strong class="underline">${this.escapeMistakeHtml(item.userWrongAnswer)}</strong>
            </p>
          ` : ""}
        </div>

        <!-- Answer Area: MCQ or Text Input -->
        ${shuffled ? `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${shuffled.options.map((opt, oIdx) => {
              let cls = "bg-slate-50 border-slate-200 text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40";
              if (isAnswered) {
                if (oIdx === shuffled.correctIndex) {
                  cls = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold ring-2 ring-emerald-200";
                } else if (oIdx === ansState.chosenIdx) {
                  cls = "bg-rose-50 border-rose-500 text-rose-800 font-semibold";
                } else {
                  cls = "bg-slate-50/60 border-slate-200 text-slate-400";
                }
              }
              return `
                <button
                  type="button"
                  ${isAnswered ? "disabled" : ""}
                  onclick="App.answerMistakeQuizMcq('${this.escapeMistakeHtml(item.id)}', ${oIdx})"
                  class="text-left px-4 py-3 rounded-xl border-2 text-xs sm:text-[13px] transition ${cls}"
                >
                  ${this.escapeMistakeHtml(opt)}
                </button>
              `;
            }).join("")}
          </div>
        ` : `
          <div class="flex flex-col sm:flex-row gap-2.5">
            <input
              id="mistakeQuizTextInput"
              type="text"
              ${isAnswered ? "disabled" : ""}
              value="${isAnswered ? this.escapeMistakeHtml(ansState.typedVal || "") : ""}"
              onkeydown="if(event.key === 'Enter') App.submitMistakeQuizText('${this.escapeMistakeHtml(item.id)}')"
              placeholder="Gõ đáp án chính xác vào đây..."
              class="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:border-indigo-500"
            />
            ${!isAnswered ? `
              <button
                type="button"
                onclick="App.submitMistakeQuizText('${this.escapeMistakeHtml(item.id)}')"
                class="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition shrink-0"
              >
                Kiểm tra đáp án
              </button>
            ` : ""}
          </div>
        `}

        <!-- Feedback & Explanation -->
        ${isAnswered ? `
          <div class="p-4 rounded-2xl border ${
            ansState.isCorrect
              ? "bg-emerald-50/80 border-emerald-200 text-emerald-950"
              : "bg-rose-50/80 border-rose-200 text-rose-950"
          } space-y-1.5">
            <p class="text-xs sm:text-sm font-extrabold ${ansState.isCorrect ? "text-emerald-700" : "text-rose-700"}">
              ${ansState.isCorrect
                ? "✓ Chính xác! Câu này đã được đánh dấu Đã khắc phục."
                : `✗ Vẫn chưa đúng! Đáp án chính xác là: "${this.escapeMistakeHtml(item.correctAnswer)}"`}
            </p>
            ${item.explanation ? `
              <p class="text-xs text-slate-700 leading-relaxed">
                <strong>Giải thích:</strong> ${this.escapeMistakeHtml(item.explanation)}
              </p>
            ` : ""}
          </div>
        ` : ""}

        <!-- Footer Controls -->
        <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
          <div class="flex items-center gap-2">
            <button
              type="button"
              onclick="App.nextMistakeQuizItem(-1)"
              ${st.quizIndex === 0 ? "disabled" : ""}
              class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 text-xs font-bold transition"
            >
              <i class="fa-solid fa-arrow-left mr-1"></i>Câu trước
            </button>
            ${isAnswered && !ansState.isCorrect ? `
              <button
                type="button"
                onclick="App.retryCurrentMistakeQuizItem('${this.escapeMistakeHtml(item.id)}')"
                class="px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold transition"
              >
                <i class="fa-solid fa-rotate-right mr-1"></i>Thử lại ngay
              </button>
            ` : ""}
            <button
              type="button"
              onclick="App.toggleMistakeMastered('${this.escapeMistakeHtml(item.id)}')"
              class="px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold transition"
              title="Đánh dấu đã thuộc hoặc cần ôn lại"
            >
              <i class="fa-solid ${item.mastered ? "fa-rotate-left" : "fa-check-double"} mr-1"></i>
              <span>${item.mastered ? "Đưa lại cần ôn" : "Đánh dấu đã thuộc"}</span>
            </button>
          </div>

          <button
            type="button"
            onclick="App.nextMistakeQuizItem(1)"
            class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition inline-flex items-center gap-1.5"
          >
            <span>${st.quizIndex + 1 >= queueIds.length ? "Xem tổng kết lượt ôn" : "Câu tiếp theo"}</span>
            <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </section>
    `;
  },

  renderMistakeListModeHtml(filteredItems) {
    if (!filteredItems.length) {
      return `
        <section class="academic-card p-8 text-center space-y-2">
          <p class="text-sm font-bold text-slate-800">Không tìm thấy câu sai nào khớp với bộ lọc hiện tại.</p>
          <button type="button" onclick="App.setMistakeBankFilter('statusFilter', 'ALL'); App.setMistakeBankFilter('sourceFilter', 'ALL'); App.setMistakeBankFilter('categoryFilter', 'ALL'); App.setMistakeBankFilter('searchQuery', '')" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition">
            Đặt lại bộ lọc
          </button>
        </section>
      `;
    }

    return `
      <section class="space-y-3.5">
        ${filteredItems.map((item, idx) => `
          <div class="academic-card p-4 sm:p-5 border-2 ${item.mastered ? "border-emerald-200 bg-emerald-50/15" : "border-rose-200/90"} space-y-3">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-2 py-0.5 rounded bg-slate-900 text-white font-mono text-[11px] font-bold">#${idx + 1}</span>
                <span class="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[11px] font-bold">${this.escapeMistakeHtml(item.sourceLabel)}</span>
                ${item.unitBadge ? `<span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-bold">${this.escapeMistakeHtml(item.unitBadge)}</span>` : ""}
                <span class="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[11px] font-bold">${this.escapeMistakeHtml(item.categoryLabel)}</span>
                <span class="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-extrabold">Sai ${item.wrongCount || 1} lần</span>
                ${item.mastered ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">✓ Đã khắc phục</span>` : ""}
              </div>

              <div class="flex items-center gap-1.5 shrink-0">
                ${item.audioText ? `
                  <button type="button" onclick="AudioEngine.speak(${JSON.stringify(item.audioText)}, 0.92)" class="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11px] font-bold transition" title="Nghe lại âm thanh">
                    <i class="fa-solid fa-volume-high"></i>
                  </button>
                ` : ""}
                <button type="button" onclick="App.startMistakeQuizSession(false, '${this.escapeMistakeHtml(item.id)}')" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold transition">
                  <i class="fa-solid fa-play mr-1"></i>Làm lại
                </button>
                <button type="button" onclick="App.toggleMistakeMastered('${this.escapeMistakeHtml(item.id)}')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold transition">
                  ${item.mastered ? "Ôn lại" : "Đã thuộc"}
                </button>
                <button type="button" onclick="App.deleteMistakeItem('${this.escapeMistakeHtml(item.id)}')" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-rose-100 text-slate-500 hover:text-rose-600 flex items-center justify-center text-[11px] transition" title="Xóa câu này">
                  <i class="fa-solid fa-xmark"></i>
                </button>
              </div>
            </div>

            ${item.context ? `
              <p class="text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl p-3 leading-relaxed">
                ${this.escapeMistakeHtml(item.context)}
              </p>
            ` : ""}

            <p class="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
              ${this.escapeMistakeHtml(item.question)}
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div class="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900">
                <span class="font-extrabold text-rose-700 block text-[11px]">✗ Bạn từng chọn sai:</span>
                <span>${this.escapeMistakeHtml(item.userWrongAnswer || "(Bỏ trống)")}</span>
              </div>
              <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                <span class="font-extrabold text-emerald-700 block text-[11px]">✓ Đáp án chính xác:</span>
                <span class="font-bold">${this.escapeMistakeHtml(item.correctAnswer)}</span>
              </div>
            </div>

            ${item.explanation ? `
              <div class="text-xs text-slate-700 bg-amber-50/60 border border-amber-200/80 rounded-xl p-3 leading-relaxed">
                <strong class="text-amber-900"><i class="fa-solid fa-lightbulb mr-1 text-amber-500"></i>Giải thích:</strong>
                ${this.escapeMistakeHtml(item.explanation)}
              </div>
            ` : ""}
          </div>
        `).join("")}
      </section>
    `;
  }
});
