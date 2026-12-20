Object.assign(window.App, {
  ensureSrsState() {
    if (!this.state.srsStudyMode) this.state.srsStudyMode = "flip"; // flip | quiz | typing | manage
    if (!this.state.srsStatusFilter) this.state.srsStatusFilter = "ALL"; // ALL | DUE | HARD | MASTERED
    if (!this.state.srsDirection) this.state.srsDirection = "EN_VI"; // EN_VI | VI_EN
    if (this.state.srsAutoSpeak === undefined) this.state.srsAutoSpeak = false;
    if (this.state.srsHintOpen === undefined) this.state.srsHintOpen = false;
    if (!this.state.srsManageSearch) this.state.srsManageSearch = "";
    if (!this.state.srsShuffledIds) this.state.srsShuffledIds = null;
    if (!this.state.srsQuizState) this.state.srsQuizState = null;
    if (!this.state.srsTypingState) this.state.srsTypingState = { input: "", checked: false, isCorrect: false, showHint: false };

    // Chuẩn hóa dữ liệu SM-2 cho mọi thẻ cũ và mới
    const cards = this.state.srsCards || [];
    cards.forEach((c, i) => {
      if (!c.id) c.id = `srs-init-${i}-${Date.now()}`;
      if (c.efactor === undefined) c.efactor = 2.5;
      if (c.interval === undefined) c.interval = 1;
      if (c.repetitions === undefined) c.repetitions = 0;
      if (c.lapses === undefined) c.lapses = 0;
      if (c.dueAt === undefined) c.dueAt = 0; // 0 = cần ôn ngay
    });
  },

  bindKeyboardShortcuts() {
    if (this._srsShortcutsBound) return;
    this._srsShortcutsBound = true;

    window.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === "b" || e.key === "B")) {
        e.preventDefault();
        if (typeof this.toggleSidebar === "function") this.toggleSidebar();
        return;
      }
      if (this.state.activeTab !== "srs") return;
      this.ensureSrsState();

      const activeEl = document.activeElement;
      const tag = activeEl ? activeEl.tagName : "";
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;

      const mode = this.state.srsStudyMode;
      if (mode === "flip") {
        if (e.code === "Space") {
          e.preventDefault();
          this.flipSrsCard();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          this.moveSrsCard(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          this.moveSrsCard(-1);
        } else if (e.key === "r" || e.key === "R") {
          e.preventDefault();
          this.speakCurrentSrsCard(1.0);
        } else if (e.key === "1") this.rateSrsCard(1);
        else if (e.key === "2") this.rateSrsCard(3);
        else if (e.key === "3") this.rateSrsCard(4);
        else if (e.key === "4") this.rateSrsCard(5);
      } else if (mode === "quiz") {
        const qs = this.state.srsQuizState;
        if (!qs) return;
        if (qs.answered && (e.code === "Space" || e.key === "Enter" || e.key === "ArrowRight")) {
          e.preventDefault();
          this.nextSrsQuizQuestion();
        } else if (!qs.answered) {
          const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, A: 0, b: 1, B: 1, c: 2, C: 2, d: 3, D: 3 };
          if (keyMap[e.key] !== undefined && qs.options && qs.options[keyMap[e.key]]) {
            e.preventDefault();
            this.answerSrsQuiz(keyMap[e.key]);
          }
        }
      }
    });
  },

  normalizeSrsWordKey(word) {
    return String(word || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  },

  cleanSrsCoreTerm(word) {
    // Tách phần viết tắt trong ngoặc để hỗ trợ gõ từ & phát âm chuẩn xác hơn
    const raw = String(word || "").trim();
    const withoutParen = raw.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
    return withoutParen || raw;
  },

  getSrsCardTier(card) {
    const reps = Number(card.repetitions) || 0;
    const interval = Number(card.interval) || 1;
    const lapses = Number(card.lapses) || 0;
    if (reps >= 2 && interval >= 7) return "MASTERED";
    if (reps === 0 || (lapses > 0 && reps <= 1)) return "HARD";
    return "LEARNING";
  },

  isSrsCardDue(card) {
    const dueAt = Number(card.dueAt) || 0;
    return dueAt <= Date.now();
  },

  getSrsDeckStats() {
    this.ensureSrsState();
    const all = this.state.srsCards || [];
    let due = 0;
    let hard = 0;
    let learning = 0;
    let mastered = 0;

    all.forEach(c => {
      if (this.isSrsCardDue(c)) due++;
      const tier = this.getSrsCardTier(c);
      if (tier === "MASTERED") mastered++;
      else if (tier === "HARD") hard++;
      else learning++;
    });

    return {
      total: all.length,
      due,
      hard,
      learning,
      mastered
    };
  },

  getFilteredSrsCards() {
    this.ensureSrsState();
    const all = this.state.srsCards || [];
    const unitFilter = this.state.srsUnitFilter || "ALL";
    const statusFilter = this.state.srsStatusFilter || "ALL";

    let list = all.filter(c => {
      if (unitFilter !== "ALL" && (c.unit || "Khác") !== unitFilter) return false;
      if (statusFilter === "DUE") return this.isSrsCardDue(c);
      if (statusFilter === "HARD") return this.getSrsCardTier(c) === "HARD";
      if (statusFilter === "MASTERED") return this.getSrsCardTier(c) === "MASTERED";
      return true;
    });

    if (Array.isArray(this.state.srsShuffledIds) && this.state.srsShuffledIds.length) {
      const orderMap = new Map();
      this.state.srsShuffledIds.forEach((id, idx) => orderMap.set(id, idx));
      list = [...list].sort((a, b) => {
        const ia = orderMap.has(a.id) ? orderMap.get(a.id) : 999999;
        const ib = orderMap.has(b.id) ? orderMap.get(b.id) : 999999;
        return ia - ib;
      });
    }

    return list;
  },

  setSrsStudyMode(mode) {
    this.ensureSrsState();
    this.state.srsStudyMode = mode;
    this.state.srsFlipped = false;
    this.state.srsHintOpen = false;
    if (mode === "quiz") this.prepareSrsQuizQuestion(true);
    if (mode === "typing") this.resetSrsTypingCardState();
    this.render();
    if (mode === "typing") {
      setTimeout(() => document.getElementById("srsTypingInput")?.focus(), 40);
    }
  },

  setSrsUnitFilter(unitName) {
    this.ensureSrsState();
    this.state.srsUnitFilter = unitName;
    this.state.srsIndex = 0;
    this.state.srsFlipped = false;
    this.state.srsHintOpen = false;
    this.state.srsQuizState = null;
    this.resetSrsTypingCardState();
    this.render();
  },

  setSrsStatusFilter(status) {
    this.ensureSrsState();
    this.state.srsStatusFilter = status;
    this.state.srsIndex = 0;
    this.state.srsFlipped = false;
    this.state.srsHintOpen = false;
    this.state.srsQuizState = null;
    this.resetSrsTypingCardState();
    this.render();
  },

  toggleSrsDirection() {
    this.ensureSrsState();
    this.state.srsDirection = this.state.srsDirection === "EN_VI" ? "VI_EN" : "EN_VI";
    this.state.srsFlipped = false;
    this.state.srsHintOpen = false;
    this.state.srsQuizState = null;
    this.render();
  },

  toggleSrsAutoSpeak() {
    this.ensureSrsState();
    this.state.srsAutoSpeak = !this.state.srsAutoSpeak;
    this.render();
    if (this.state.srsAutoSpeak) {
      this.speakCurrentSrsCard(1.0);
    }
  },

  shuffleSrsDeck() {
    this.ensureSrsState();
    const ids = (this.state.srsCards || []).map(c => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    this.state.srsShuffledIds = ids;
    this.state.srsIndex = 0;
    this.state.srsFlipped = false;
    this.state.srsHintOpen = false;
    this.state.srsQuizState = null;
    this.resetSrsTypingCardState();
    this.render();
    this.toast("Đã xáo trộn ngẫu nhiên thứ tự bộ thẻ Flashcard!", "info");
  },

  speakCurrentSrsCard(rate = 1.0) {
    const cards = this.getFilteredSrsCards();
    if (!cards.length) return;
    const card = cards[this.state.srsIndex % cards.length];
    if (card && window.AudioEngine) {
      window.AudioEngine.speak(this.cleanSrsCoreTerm(card.word), rate);
    }
  },

  moveSrsCard(delta) {
    const cards = this.getFilteredSrsCards();
    if (!cards.length) return;
    this.state.srsFlipped = false;
    this.state.srsHintOpen = false;
    this.state.srsIndex = (this.state.srsIndex + delta + cards.length) % cards.length;
    this.state.srsQuizState = null;
    this.resetSrsTypingCardState();
    this.render();

    if (this.state.srsAutoSpeak && (this.state.srsDirection === "EN_VI" || this.state.srsStudyMode === "typing")) {
      this.speakCurrentSrsCard(1.0);
    }
  },

  flipSrsCard() {
    this.ensureSrsState();
    this.state.srsFlipped = !this.state.srsFlipped;
    this.render();
    if (this.state.srsFlipped && this.state.srsAutoSpeak && this.state.srsDirection === "VI_EN") {
      this.speakCurrentSrsCard(1.0);
    }
  },

  toggleSrsFrontHint() {
    this.ensureSrsState();
    this.state.srsHintOpen = !this.state.srsHintOpen;
    this.render();
  },

  buildWordMaskHint(word) {
    const core = this.cleanSrsCoreTerm(word);
    return core
      .split(" ")
      .map(part => {
        if (!part) return "";
        if (part.length <= 2) return part[0] + "_";
        return part[0] + "_".repeat(Math.min(part.length - 1, 8));
      })
      .join("  ");
  },

  previewSm2Interval(card, quality) {
    const ef = Number(card.efactor) || 2.5;
    const prevInt = Number(card.interval) || 1;
    const reps = Number(card.repetitions) || 0;
    if (quality < 3) return 0; // 0 = Ôn lại ngay trong ngày
    if (reps === 0) return quality === 5 ? 4 : quality === 4 ? 2 : 1;
    if (reps === 1) return quality === 5 ? 7 : quality === 4 ? 4 : 2;
    const mult = quality === 3 ? Math.max(1.2, ef * 0.8) : quality === 5 ? ef * 1.25 : ef;
    return Math.max(2, Math.round(prevInt * mult));
  },

  applySm2Update(card, quality) {
    const nextInt = this.previewSm2Interval(card, quality);
    const prevEf = Number(card.efactor) || 2.5;
    const newEf = Math.max(1.3, prevEf + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));

    if (quality < 3) {
      card.interval = 1;
      card.repetitions = 0;
      card.lapses = (Number(card.lapses) || 0) + 1;
      card.dueAt = Date.now(); // giữ trong hàng đợi cần ôn ngay hôm nay
    } else {
      card.interval = Math.max(1, nextInt);
      card.repetitions = (Number(card.repetitions) || 0) + 1;
      card.dueAt = Date.now() + card.interval * 86400000;
    }
    card.efactor = newEf;
    card.lastReviewedAt = Date.now();
    this.state.srsSessionReviewed = (this.state.srsSessionReviewed || 0) + 1;
    if (quality >= 4 && this.awardXpOnce) {
      const dayKey = this.getLocalDateKey ? this.getLocalDateKey() : new Date().toISOString().slice(0, 10);
      this.awardXpOnce(`srs:${card.id}:${dayKey}`, 3);
    }
    this.saveSrs();
  },

  async rateSrsCard(quality) {
    const cards = this.getFilteredSrsCards();
    if (!cards.length) return;
    const idx = this.state.srsIndex % cards.length;
    const card = cards[idx];
    const prevLen = cards.length;

    this.applySm2Update(card, quality);

    this.state.srsFlipped = false;
    this.state.srsHintOpen = false;
    const updatedCards = this.getFilteredSrsCards();
    if (updatedCards.length > 0) {
      // Nếu thẻ vừa học rời khỏi bộ lọc "Đến hạn hôm nay", giữ nguyên vị trí con trỏ để không nhảy cóc qua thẻ kế tiếp
      if (updatedCards.length < prevLen) {
        this.state.srsIndex = idx % updatedCards.length;
      } else {
        this.state.srsIndex = (idx + 1) % updatedCards.length;
      }
    } else {
      this.state.srsIndex = 0;
    }

    this.render();
    if (this.state.srsAutoSpeak && updatedCards.length > 0 && this.state.srsDirection === "EN_VI") {
      this.speakCurrentSrsCard(1.0);
    }
  },

  // =========================================================================
  // CHẾ ĐỘ 2: PHẢN XẠ TRẮC NGHIỆM 4 ĐÁP ÁN (SPEED QUIZ)
  // =========================================================================
  prepareSrsQuizQuestion(forceNew = false) {
    const cards = this.getFilteredSrsCards();
    if (!cards.length) {
      this.state.srsQuizState = null;
      return null;
    }
    const currentIdx = this.state.srsIndex % cards.length;
    const card = cards[currentIdx];

    if (!forceNew && this.state.srsQuizState && this.state.srsQuizState.cardId === card.id) {
      return this.state.srsQuizState;
    }

    // Lấy pool nhiễu từ toàn bộ thẻ đã lưu + từ vựng Unit 1-8 để luôn đủ 4 đáp án chất lượng
    const allPool = [...(this.state.srsCards || [])];
    if (allPool.length < 10) {
      ["unit1", "unit2", "unit3", "unit4"].forEach(uid => {
        const u = this.getUnitById?.(uid);
        (u?.vocabulary || []).slice(0, 12).forEach(v => {
          allPool.push({ word: v.word, meaning: v.meaning });
        });
      });
    }

    const askViToEn = this.state.srsDirection === "VI_EN";
    const correctText = askViToEn ? card.word : card.meaning;
    const normCorrect = this.normalizeSrsWordKey(correctText);

    const distractorSet = [];
    const seen = new Set([normCorrect]);
    const shuffledPool = [...allPool].sort(() => Math.random() - 0.5);

    for (const item of shuffledPool) {
      const candidate = askViToEn ? item.word : item.meaning;
      const norm = this.normalizeSrsWordKey(candidate);
      if (candidate && !seen.has(norm)) {
        seen.add(norm);
        distractorSet.push(candidate);
      }
      if (distractorSet.length >= 3) break;
    }

    const options = [
      { text: correctText, isCorrect: true },
      ...distractorSet.map(t => ({ text: t, isCorrect: false }))
    ].sort(() => Math.random() - 0.5);

    this.state.srsQuizState = {
      cardId: card.id,
      lockedCard: card,
      options,
      selectedIdx: null,
      answered: false
    };
    return this.state.srsQuizState;
  },

  answerSrsQuiz(optIdx) {
    const cards = this.getFilteredSrsCards();
    if (!cards.length) return;
    const qs = this.prepareSrsQuizQuestion(false);
    if (!qs || qs.answered || !qs.options[optIdx]) return;
    const card = qs.lockedCard || cards[this.state.srsIndex % cards.length];

    const chosen = qs.options[optIdx];
    qs.selectedIdx = optIdx;
    qs.answered = true;
    qs.lockedCard = card;

    if (chosen.isCorrect) {
      window.AudioEngine?.playTone?.("success");
      this.applySm2Update(card, 4);
    } else {
      window.AudioEngine?.playTone?.("error");
      this.applySm2Update(card, 1);
    }

    if (this.state.srsAutoSpeak) {
      window.AudioEngine?.speak?.(this.cleanSrsCoreTerm(card.word), 1.0);
    }
    this.render();
  },

  nextSrsQuizQuestion() {
    const prevCardId = this.state.srsQuizState?.cardId;
    const cards = this.getFilteredSrsCards();
    if (!cards.length) {
      this.state.srsQuizState = null;
      this.render();
      return;
    }
    const stillInFilter = prevCardId && cards.some(c => c.id === prevCardId);
    if (stillInFilter) {
      this.state.srsIndex = (this.state.srsIndex + 1) % cards.length;
    } else {
      this.state.srsIndex = this.state.srsIndex % cards.length;
    }
    this.prepareSrsQuizQuestion(true);
    this.render();
    if (this.state.srsAutoSpeak && this.state.srsDirection === "EN_VI") {
      this.speakCurrentSrsCard(1.0);
    }
  },

  // =========================================================================
  // CHẾ ĐỘ 3: NGHE & GÕ CHÍNH TẢ (ACTIVE DICTATION)
  // =========================================================================
  resetSrsTypingCardState() {
    this.state.srsTypingState = {
      input: "",
      checked: false,
      isCorrect: false,
      showHint: false,
      lockedCard: null
    };
  },

  onSrsTypingInput(val) {
    this.ensureSrsState();
    this.state.srsTypingState.input = val;
  },

  toggleSrsTypingHint() {
    this.ensureSrsState();
    this.state.srsTypingState.showHint = !this.state.srsTypingState.showHint;
    this.render();
    setTimeout(() => document.getElementById("srsTypingInput")?.focus(), 30);
  },

  submitSrsTypingCheck() {
    const ts = this.state.srsTypingState;
    if (ts.checked) {
      const prevId = ts.lockedCard?.id;
      const updatedCards = this.getFilteredSrsCards();
      this.resetSrsTypingCardState();
      if (updatedCards.length > 0) {
        const stillInFilter = prevId && updatedCards.some(c => c.id === prevId);
        this.state.srsIndex = stillInFilter
          ? (this.state.srsIndex + 1) % updatedCards.length
          : this.state.srsIndex % updatedCards.length;
      } else {
        this.state.srsIndex = 0;
      }
      this.render();
      if (this.state.srsAutoSpeak && updatedCards.length > 0) {
        this.speakCurrentSrsCard(1.0);
      }
      setTimeout(() => document.getElementById("srsTypingInput")?.focus(), 40);
      return;
    }

    const cards = this.getFilteredSrsCards();
    if (!cards.length) return;
    const card = cards[this.state.srsIndex % cards.length];

    const userRaw = this.normalizeSrsWordKey(ts.input).replace(/[.,!?]/g, "");
    if (!userRaw) return;

    const fullNorm = this.normalizeSrsWordKey(card.word).replace(/[.,!?]/g, "");
    const coreNorm = this.normalizeSrsWordKey(this.cleanSrsCoreTerm(card.word)).replace(/[.,!?]/g, "");
    // Hỗ trợ từ có dấu gạch chéo như "E-wallet/digital wallet" hoặc dấu gạch nối
    const slashParts = coreNorm.split("/").map(s => s.trim()).filter(Boolean);
    const hyphenNormalized = coreNorm.replace(/-/g, " ");
    const userHyphenNormalized = userRaw.replace(/-/g, " ");

    const matched =
      userRaw === fullNorm ||
      userRaw === coreNorm ||
      userHyphenNormalized === hyphenNormalized ||
      slashParts.includes(userRaw);

    ts.checked = true;
    ts.isCorrect = matched;
    ts.lockedCard = card;

    if (matched) {
      window.AudioEngine?.playTone?.("success");
      this.applySm2Update(card, ts.showHint ? 3 : 5);
    } else {
      window.AudioEngine?.playTone?.("error");
      this.applySm2Update(card, 1);
    }

    window.AudioEngine?.speak?.(this.cleanSrsCoreTerm(card.word), 1.0);
    this.render();
    setTimeout(() => document.getElementById("srsTypingNextBtn")?.focus(), 40);
  },

  // =========================================================================
  // CHẾ ĐỘ 4: KHO BỘ THẺ 1 CHẠM & QUẢN LÝ THẺ
  // =========================================================================
  getAvailablePresetDecks() {
    const existingSet = new Set((this.state.srsCards || []).map(c => this.normalizeSrsWordKey(c.word)));
    const espDecks = [
      { id: "unit1", label: "Unit 1", subtitle: "Working in IT (Nghề nghiệp & Bảo mật)" },
      { id: "unit2", label: "Unit 2", subtitle: "IT Systems (Phần cứng & Hệ điều hành)" },
      { id: "unit3", label: "Unit 3", subtitle: "Data Communication (Mạng máy tính)" },
      { id: "unit4", label: "Unit 4", subtitle: "Databases (Cơ sở dữ liệu & NAS)" },
      { id: "unit5", label: "Unit 5", subtitle: "Choice (Lưu trữ Web, TCO & Định giá)" },
      { id: "unit6", label: "Unit 6", subtitle: "Interactions (Thương mại điện tử & Hội nghị)" },
      { id: "unit7", label: "Unit 7", subtitle: "Development (Phát triển Web & Phần mềm)" },
      { id: "unit8", label: "Unit 8", subtitle: "IT Solutions (Xử lý sự cố & Help Desk)" }
    ].map(d => {
      const unitObj = this.getUnitById?.(d.id);
      const vocab = unitObj?.vocabulary || [];
      const savedCount = vocab.filter(v => existingSet.has(this.normalizeSrsWordKey(v.word))).length;
      return {
        ...d,
        total: vocab.length,
        savedCount,
        missingCount: Math.max(0, vocab.length - savedCount)
      };
    });

    // Thống kê Lộ trình 48 Ngày (các ngày đã mở khóa)
    const maxUnlockedDay = this.getNextRecommendedRoadmapDay ? this.getNextRecommendedRoadmapDay() : 1;
    const roadmapDays = (window.Roadmap48Data?.days || []).filter(d => d.day <= maxUnlockedDay);
    let rmTotal = 0;
    let rmSaved = 0;
    roadmapDays.forEach(d => {
      (d.vocab || []).forEach(v => {
        rmTotal++;
        if (existingSet.has(this.normalizeSrsWordKey(v.word))) rmSaved++;
      });
    });

    return {
      espDecks,
      espTotalAll: espDecks.reduce((s, d) => s + d.total, 0),
      espMissingAll: espDecks.reduce((s, d) => s + d.missingCount, 0),
      roadmapSummary: {
        maxUnlockedDay,
        total: rmTotal,
        savedCount: rmSaved,
        missingCount: Math.max(0, rmTotal - rmSaved)
      }
    };
  },

  importPresetDeckToSrs(targetKey) {
    this.ensureSrsState();
    const isEspTarget = targetKey === "ALL_ESP" || String(targetKey).startsWith("unit");
    if (isEspTarget && (!this.hasEspKeyAccess || !this.hasEspKeyAccess())) {
      this.toast(
        "Bộ từ vựng <strong>Tiếng Anh CNTT</strong> đang khóa! Vui lòng đăng nhập và nhập Key API từ Admin để mở khóa.",
        "info"
      );
      this.switchTab("it_esp");
      return;
    }

    const existingSet = new Set((this.state.srsCards || []).map(c => this.normalizeSrsWordKey(c.word)));
    const addedCards = [];

    const pushVocabItems = (items, unitLabel) => {
      (items || []).forEach((v, idx) => {
        const cleanWord = String(v.word || "").trim();
        if (!cleanWord) return;
        const norm = this.normalizeSrsWordKey(cleanWord);
        if (existingSet.has(norm)) return;
        existingSet.add(norm);

        addedCards.push({
          id: `srs-${targetKey}-${Date.now()}-${idx}-${Math.floor(Math.random() * 1000)}`,
          word: cleanWord,
          ipa: v.ipa || "",
          pos: v.group || v.pos || "IT Term",
          meaning: v.meaning || "",
          example: v.example || `Thuật ngữ chuyên ngành "${this.cleanSrsCoreTerm(cleanWord)}" (${v.meaning || unitLabel}).`,
          unit: unitLabel,
          efactor: 2.5,
          interval: 1,
          repetitions: 0,
          lapses: 0,
          dueAt: 0
        });
      });
    };

    if (targetKey === "ALL_ESP") {
      ["unit1", "unit2", "unit3", "unit4", "unit5", "unit6", "unit7", "unit8"].forEach((uid, idx) => {
        const u = this.getUnitById?.(uid);
        pushVocabItems(u?.vocabulary || [], `Unit ${idx + 1}`);
      });
    } else if (targetKey === "UNLOCKED_48") {
      const maxDay = this.getNextRecommendedRoadmapDay ? this.getNextRecommendedRoadmapDay() : 1;
      (window.Roadmap48Data?.days || [])
        .filter(d => d.day <= maxDay)
        .forEach(d => {
          pushVocabItems(d.vocab || [], `48 Ngày • Ngày ${d.day}`);
        });
    } else if (targetKey.startsWith("unit")) {
      const num = targetKey.replace("unit", "");
      const u = this.getUnitById?.(targetKey);
      pushVocabItems(u?.vocabulary || [], `Unit ${num}`);
      this.state.srsUnitFilter = `Unit ${num}`;
    }

    if (!addedCards.length) {
      this.toast("Tất cả từ vựng của bộ thẻ này đã có sẵn trong Flashcard của bạn!", "info");
      return;
    }

    this.state.srsCards = [...addedCards, ...this.state.srsCards];
    this.state.srsIndex = 0;
    this.state.srsFlipped = false;
    this.state.srsQuizState = null;
    this.saveSrs();
    window.AudioEngine?.playTone?.("success");
    this.render();
    this.toast(`Đã nạp thêm <strong>${addedCards.length} thẻ từ mới</strong> vào bộ Flashcard Nhớ Lâu!`, "success");
  },

  setSrsManageSearch(query) {
    this.state.srsManageSearch = query;
    this.render();
    const input = document.getElementById("srsManageSearchInput");
    if (input) {
      input.focus({ preventScroll: true });
      const len = input.value.length;
      input.setSelectionRange(len, len);
    }
  },

  resetSingleSrsCardMastery(cardId) {
    const card = (this.state.srsCards || []).find(c => c.id === cardId);
    if (!card) return;
    card.efactor = 2.5;
    card.interval = 1;
    card.repetitions = 0;
    card.lapses = 0;
    card.dueAt = 0;
    this.saveSrs();
    this.render();
    this.toast(`Đã đặt lại chu kỳ ôn cho thẻ <strong>${card.word}</strong>.`, "info");
  },

  openAddSrsCardModal() {
    const mount = document.getElementById("appModalContainer");
    if (!mount) return;

    mount.innerHTML = `
      <div class="fixed inset-0 z-[10005] bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4" onclick="if(event.target === this) App.closeAppModal()">
        <div class="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5 view-animate max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-base font-display font-extrabold text-slate-900">Thêm Thẻ Flashcard Mới</h3>
              <p class="text-xs text-slate-500">Thêm từng thẻ chi tiết hoặc dán nhanh danh sách nhiều từ vựng</p>
            </div>
            <button type="button" onclick="App.closeAppModal()" class="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <!-- Form thêm 1 thẻ chi tiết -->
          <form onsubmit="event.preventDefault(); App.submitNewCustomSrsCard()" class="space-y-3 text-xs">
            <div>
              <label class="font-semibold text-slate-700 block mb-1">Từ hoặc thuật ngữ tiếng Anh *</label>
              <input id="newSrsWord" type="text" required placeholder="Ví dụ: Cloud architecture" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:outline-none text-slate-900 font-semibold" />
            </div>
            <div class="grid grid-cols-2 gap-2.5">
              <div>
                <label class="font-semibold text-slate-700 block mb-1">Phiên âm IPA</label>
                <input id="newSrsIpa" type="text" placeholder="/klaʊd .../" class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:outline-none font-mono text-slate-800" />
              </div>
              <div>
                <label class="font-semibold text-slate-700 block mb-1">Nhóm chủ đề</label>
                <input id="newSrsUnit" type="text" value="Từ tự thêm" class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:outline-none text-slate-800" />
              </div>
            </div>
            <div>
              <label class="font-semibold text-slate-700 block mb-1">Nghĩa tiếng Việt *</label>
              <input id="newSrsMeaning" type="text" required placeholder="Ví dụ: Kiến trúc điện toán đám mây" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:outline-none text-slate-900" />
            </div>
            <div>
              <label class="font-semibold text-slate-700 block mb-1">Câu ví dụ ngữ cảnh (tùy chọn)</label>
              <textarea id="newSrsExample" rows="2" placeholder="Ví dụ: Our team migrated the service to a modern cloud architecture." class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:outline-none text-slate-800"></textarea>
            </div>
            <div class="flex justify-end gap-2 pt-1">
              <button type="submit" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm">
                + Lưu thẻ này
              </button>
            </div>
          </form>

          <!-- Nhập nhanh hàng loạt -->
          <div class="pt-4 border-t border-slate-100 space-y-2.5 text-xs">
            <div class="flex items-center justify-between">
              <span class="font-bold text-slate-800"><i class="fa-solid fa-bolt text-amber-500 mr-1"></i> Nhập nhanh nhiều từ cùng lúc</span>
              <span class="text-[11px] text-slate-400">Mỗi dòng: Từ tiếng Anh - Nghĩa tiếng Việt</span>
            </div>
            <textarea
              id="bulkSrsLines"
              rows="3"
              placeholder="Firewall - Tường lửa bảo mật&#10;Bandwidth - Băng thông mạng&#10;Encryption - Mã hóa dữ liệu"
              class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-violet-500 focus:outline-none text-slate-800 font-mono text-[11px]"
            ></textarea>
            <div class="flex justify-end gap-2">
              <button type="button" onclick="App.closeAppModal()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold">Đóng</button>
              <button type="button" onclick="App.submitBulkCustomSrsCards()" class="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold shadow-sm">
                Nạp danh sách
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    setTimeout(() => document.getElementById("newSrsWord")?.focus(), 50);
  },

  submitNewCustomSrsCard() {
    const word = (document.getElementById("newSrsWord")?.value || "").trim();
    const ipa = (document.getElementById("newSrsIpa")?.value || "").trim();
    const unit = (document.getElementById("newSrsUnit")?.value || "Từ tự thêm").trim();
    const meaning = (document.getElementById("newSrsMeaning")?.value || "").trim();
    const example = (document.getElementById("newSrsExample")?.value || "").trim();
    if (!word || !meaning) return;

    this.state.srsCards.unshift({
      id: "srs-" + Date.now(),
      word,
      ipa,
      pos: "custom",
      meaning,
      example: example || `Hãy đặt một câu thực tế với "${word}".`,
      unit: unit || "Từ tự thêm",
      efactor: 2.5,
      interval: 1,
      repetitions: 0,
      lapses: 0,
      dueAt: 0
    });
    this.state.srsUnitFilter = "ALL";
    this.state.srsStatusFilter = "ALL";
    this.state.srsIndex = 0;
    this.state.srsFlipped = false;
    this.saveSrs();
    this.closeAppModal();
    this.render();
    this.toast(`Đã thêm thẻ <strong>${word}</strong> vào bộ ôn tập!`, "success");
  },

  submitBulkCustomSrsCards() {
    const raw = (document.getElementById("bulkSrsLines")?.value || "").trim();
    const unit = (document.getElementById("newSrsUnit")?.value || "Từ tự thêm").trim() || "Từ tự thêm";
    if (!raw) {
      this.toast("Vui lòng nhập ít nhất 1 dòng theo mẫu: Từ tiếng Anh - Nghĩa tiếng Việt.", "error");
      return;
    }

    const existingSet = new Set((this.state.srsCards || []).map(c => this.normalizeSrsWordKey(c.word)));
    const added = [];
    raw.split(/\r?\n/).forEach((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) return;
      const parts = trimmed.split(/\s*[-–:]\s*/);
      if (parts.length < 2) return;
      const word = parts[0].trim();
      const meaning = parts.slice(1).join(" - ").trim();
      if (!word || !meaning) return;
      const norm = this.normalizeSrsWordKey(word);
      if (existingSet.has(norm)) return;
      existingSet.add(norm);

      added.push({
        id: `srs-bulk-${Date.now()}-${idx}`,
        word,
        ipa: "",
        pos: "custom",
        meaning,
        example: `Hãy đặt câu thực tế với "${word}" (${meaning}).`,
        unit,
        efactor: 2.5,
        interval: 1,
        repetitions: 0,
        lapses: 0,
        dueAt: 0
      });
    });

    if (!added.length) {
      this.toast("Không tìm thấy từ mới hợp lệ hoặc các từ này đã tồn tại trong bộ thẻ.", "info");
      return;
    }

    this.state.srsCards = [...added, ...this.state.srsCards];
    this.state.srsUnitFilter = "ALL";
    this.state.srsIndex = 0;
    this.saveSrs();
    this.closeAppModal();
    this.render();
    this.toast(`Đã nạp thành công <strong>${added.length} thẻ mới</strong>!`, "success");
  },

  deleteCurrentSrsCard(cardId) {
    const idx = this.state.srsCards.findIndex(c => c.id === cardId);
    if (idx === -1) return;
    const removed = this.state.srsCards[idx];
    this.state.srsCards.splice(idx, 1);
    this.state.srsFlipped = false;
    this.state.srsIndex = 0;
    this.state.srsQuizState = null;
    this.saveSrs();
    this.render();
    this.toast(`Đã xóa thẻ <strong>${removed.word}</strong>.`, "info");
  },

  // =========================================================================
  // GIAO DIỆN CHÍNH FLASHCARD NHỚ LÂU 4 CHẾ ĐỘ
  // =========================================================================
  renderSrs() {
    this.ensureSrsState();
    const allCards = this.state.srsCards || [];
    const stats = this.getSrsDeckStats();
    const presets = this.getAvailablePresetDecks();
    const unitGroups = ["ALL", ...new Set(allCards.map(c => c.unit || "Khác"))];
    const cards = this.getFilteredSrsCards();
    const mode = this.state.srsStudyMode;

    const pctMastered = stats.total ? Math.round((stats.mastered / stats.total) * 100) : 0;
    const pctLearning = stats.total ? Math.round((stats.learning / stats.total) * 100) : 0;
    const pctHard = stats.total ? Math.max(0, 100 - pctMastered - pctLearning) : 0;

    const modeTabs = [
      { id: "flip", icon: "fa-clone", label: "Lật Thẻ 3D (SM-2)" },
      { id: "quiz", icon: "fa-bolt", label: "Phản Xạ 4 Đáp Án" },
      { id: "typing", icon: "fa-keyboard", label: "Nghe & Gõ Từ" },
      { id: "manage", icon: "fa-boxes-stacked", label: `Kho Bộ Thẻ (${stats.total})` }
    ];

    const statusFilters = [
      { id: "ALL", label: "Tất cả thẻ", count: stats.total },
      { id: "DUE", label: "Cần ôn hôm nay", count: stats.due },
      { id: "HARD", label: "Chưa thuộc / Hay quên", count: stats.hard },
      { id: "MASTERED", label: "Đã nhớ sâu", count: stats.mastered }
    ];

    return `
      <div class="max-w-4xl mx-auto space-y-5 view-animate">
        <!-- TOP OVERVIEW & MASTERY BAR -->
        <section class="academic-card p-5 sm:p-6 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-700 text-[11px] font-extrabold">
                  Spaced Repetition SM-2 • Active Recall
                </span>
                <span class="text-xs text-slate-500">
                  Đã ôn phiên này: <strong class="text-indigo-600">${this.state.srsSessionReviewed || 0} lượt</strong>
                </span>
              </div>
              <h1 class="text-lg sm:text-xl font-display font-extrabold text-slate-900">
                Hệ Thống Flashcard Ghi Nhớ Chủ Động
              </h1>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
              ${presets.espMissingAll > 0 ? `
                <button
                  type="button"
                  onclick="App.importPresetDeckToSrs('ALL_ESP')"
                  class="px-3.5 py-2 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200 text-xs font-bold transition inline-flex items-center gap-1.5"
                  title="Nạp toàn bộ thuật ngữ Unit 1–8 Tiếng Anh CNTT chưa có trong bộ thẻ"
                >
                  <i class="fa-solid ${this.hasEspKeyAccess && this.hasEspKeyAccess() ? "fa-cloud-arrow-down" : "fa-lock"} text-[11px]"></i>
                  <span>${this.hasEspKeyAccess && this.hasEspKeyAccess() ? `+ Nạp ${presets.espMissingAll} từ CNTT` : "Mở khóa từ CNTT (Key)"}</span>
                </button>
              ` : ""}
              <button
                type="button"
                onclick="App.openAddSrsCardModal()"
                class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition inline-flex items-center gap-1.5"
              >
                <i class="fa-solid fa-plus text-[10px]"></i>
                <span>Tạo thẻ mới</span>
              </button>
            </div>
          </div>

          <!-- Mastery Distribution Progress Bar -->
          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div class="flex flex-wrap items-center gap-3 sm:gap-4">
                <span class="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                  <span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                  Chưa thuộc: <strong>${stats.hard}</strong>
                </span>
                <span class="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                  <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  Đang nhớ: <strong>${stats.learning}</strong>
                </span>
                <span class="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  Đã nhớ sâu: <strong>${stats.mastered}</strong>
                </span>
              </div>
              <span class="font-mono text-[11px] font-bold text-violet-700">
                Đến hạn hôm nay: ${stats.due}/${stats.total} thẻ
              </span>
            </div>
            <div class="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden flex">
              <div class="h-full bg-emerald-500 transition-all duration-300" style="width: ${pctMastered}%"></div>
              <div class="h-full bg-amber-400 transition-all duration-300" style="width: ${pctLearning}%"></div>
              <div class="h-full bg-rose-400 transition-all duration-300" style="width: ${pctHard}%"></div>
            </div>
          </div>

          <!-- 4 Study Mode Switcher Tabs -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-2">
            ${modeTabs.map(t => {
              const active = mode === t.id;
              return `
                <button
                  type="button"
                  onclick="App.setSrsStudyMode('${t.id}')"
                  class="px-3.5 py-2.5 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-2 ${
                    active
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                      : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
                  }"
                >
                  <i class="fa-solid ${t.icon} text-[11px]"></i>
                  <span>${t.label}</span>
                </button>
              `;
            }).join("")}
          </div>

          ${mode !== "manage" ? `
            <!-- Smart Queue Filters & Study Controls -->
            <div class="pt-2 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div class="flex flex-wrap items-center gap-1.5">
                ${statusFilters.map(sf => {
                  const active = this.state.srsStatusFilter === sf.id;
                  return `
                    <button
                      type="button"
                      onclick="App.setSrsStatusFilter('${sf.id}')"
                      class="px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        active
                          ? "bg-violet-600 text-white shadow-sm"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                      }"
                    >
                      ${sf.label} (${sf.count})
                    </button>
                  `;
                }).join("")}
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <select
                  onchange="App.setSrsUnitFilter(this.value)"
                  aria-label="Lọc theo chủ đề"
                  class="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:border-indigo-500"
                >
                  ${unitGroups.map(u => {
                    const count = u === "ALL" ? allCards.length : allCards.filter(c => (c.unit || "Khác") === u).length;
                    const selected = (this.state.srsUnitFilter || "ALL") === u ? "selected" : "";
                    const label = u === "ALL" ? `Tất cả chủ đề (${count})` : `${u} (${count})`;
                    return `<option value="${u.replace(/"/g, "&quot;")}" ${selected}>${label}</option>`;
                  }).join("")}
                </select>

                ${mode !== "typing" ? `
                  <button
                    type="button"
                    onclick="App.toggleSrsDirection()"
                    class="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition inline-flex items-center gap-1.5"
                    title="Đổi chiều hỏi đáp để luyện phản xạ 2 chiều"
                  >
                    <i class="fa-solid fa-right-left text-[10px] text-indigo-600"></i>
                    <span>${this.state.srsDirection === "EN_VI" ? "Anh → Việt" : "Việt → Anh"}</span>
                  </button>
                ` : ""}

                <button
                  type="button"
                  onclick="App.shuffleSrsDeck()"
                  class="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition inline-flex items-center gap-1.5"
                  title="Xáo trộn ngẫu nhiên bộ thẻ đang ôn"
                >
                  <i class="fa-solid fa-shuffle text-[10px] text-violet-600"></i>
                  <span>Xáo trộn</span>
                </button>

                <button
                  type="button"
                  onclick="App.toggleSrsAutoSpeak()"
                  class="px-3 py-1.5 rounded-lg border text-xs font-semibold transition inline-flex items-center gap-1.5 ${
                    this.state.srsAutoSpeak
                      ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                  }"
                  title="Tự động đọc phát âm khi chuyển thẻ"
                >
                  <i class="fa-solid fa-volume-high text-[10px]"></i>
                  <span>Tự phát âm</span>
                </button>
              </div>
            </div>
          ` : ""}
        </section>

        ${allCards.length <= 10 && mode !== "manage" ? `
          <!-- Quick 1-Click Starter Banner when user only has default 6 demo cards -->
          <section class="academic-card p-4 sm:p-5 border-violet-200 bg-gradient-to-r from-violet-50/80 via-white to-indigo-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="flex items-start gap-3">
              <div class="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center text-sm shrink-0">
                <i class="fa-solid fa-wand-magic-sparkles"></i>
              </div>
              <div class="space-y-0.5">
                <h2 class="text-xs sm:text-sm font-display font-extrabold text-slate-900">
                  Bộ thẻ hiện mới có ${allCards.length} từ mẫu — Nạp ngay từ vựng học phần để ôn tập!
                </h2>
                <p class="text-xs text-slate-600">
                  Nạp nhanh từng Unit (Unit 1–8 Tiếng Anh CNTT) hoặc Lộ trình 48 Ngày chỉ với 1 cú nhấp chuột, không cần lưu thủ công từng từ.
                </p>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onclick="App.importPresetDeckToSrs('unit1')"
                class="px-3 py-2 rounded-xl bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold transition"
              >
                + Unit 1 CNTT
              </button>
              <button
                type="button"
                onclick="App.setSrsStudyMode('manage')"
                class="px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-sm transition"
              >
                Mở Kho Bộ Thẻ →
              </button>
            </div>
          </section>
        ` : ""}

        ${mode === "manage"
          ? this.renderSrsManageView(presets, allCards)
          : !cards.length && !(mode === "quiz" && this.state.srsQuizState?.answered) && !(mode === "typing" && this.state.srsTypingState?.checked)
            ? this.renderSrsEmptyFilterState()
            : mode === "quiz"
              ? this.renderSrsQuizView(cards)
              : mode === "typing"
                ? this.renderSrsTypingView(cards)
                : this.renderSrsFlipView(cards)}
      </div>
    `;
  },

  renderSrsEmptyFilterState() {
    const isDueFilter = this.state.srsStatusFilter === "DUE";
    return `
      <div class="max-w-xl mx-auto academic-card p-8 sm:p-10 text-center space-y-4">
        <div class="w-14 h-14 rounded-2xl ${isDueFilter ? "bg-emerald-50 text-emerald-600" : "bg-violet-50 text-violet-600"} flex items-center justify-center text-xl mx-auto">
          <i class="fa-solid ${isDueFilter ? "fa-circle-check" : "fa-layer-group"}"></i>
        </div>
        <div class="space-y-1">
          <h3 class="text-base font-display font-extrabold text-slate-900">
            ${isDueFilter ? "Tuyệt vời! Bạn đã hoàn thành hết thẻ cần ôn hôm nay" : "Không có thẻ nào khớp với bộ lọc hiện tại"}
          </h3>
          <p class="text-xs text-slate-500 leading-relaxed">
            ${isDueFilter
              ? "Bạn có thể chuyển sang chế độ Tất cả thẻ để ôn luyện thêm hoặc nạp thêm Unit mới từ Kho Bộ Thẻ."
              : "Hãy chọn lại bộ lọc Tất cả thẻ hoặc mở Kho Bộ Thẻ để nạp từ vựng Unit 1–8 CNTT."}
          </p>
        </div>
        <div class="flex flex-wrap justify-center gap-2 pt-1">
          <button
            type="button"
            onclick="App.setSrsStatusFilter('ALL'); App.setSrsUnitFilter('ALL')"
            class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
          >
            Xem tất cả thẻ
          </button>
          <button
            type="button"
            onclick="App.setSrsStudyMode('manage')"
            class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
          >
            Mở Kho Bộ Thẻ
          </button>
        </div>
      </div>
    `;
  },

  renderSrsCardMasteryBadge(card) {
    const tier = this.getSrsCardTier(card);
    if (tier === "MASTERED") {
      return `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">Đã nhớ sâu • ${card.interval || 7}d</span>`;
    }
    if (tier === "LEARNING") {
      return `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">Đang ghi nhớ • ${card.interval || 1}d</span>`;
    }
    return `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">Cần học kỹ</span>`;
  },

  renderSrsFlipView(cards) {
    const currentIdx = this.state.srsIndex % cards.length;
    const card = cards[currentIdx];
    const progressPct = Math.round(((currentIdx + 1) / cards.length) * 100);
    const coreSpeakWord = this.cleanSrsCoreTerm(card.word).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
    const safeExample = String(card.example || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
    const isEnFront = this.state.srsDirection === "EN_VI";

    const intHard = this.previewSm2Interval(card, 3);
    const intGood = this.previewSm2Interval(card, 4);
    const intEasy = this.previewSm2Interval(card, 5);

    return `
      <div class="max-w-2xl mx-auto space-y-4">
        <!-- Card Counter & SM-2 Info -->
        <div class="space-y-2">
          <div class="flex items-center justify-between text-xs text-slate-500">
            <span class="font-semibold text-slate-700">Thẻ ${currentIdx + 1} / ${cards.length}</span>
            <div class="flex items-center gap-2">
              ${this.renderSrsCardMasteryBadge(card)}
              <span class="font-mono text-[11px] text-slate-400 hidden sm:inline">EF ${Number(card.efactor || 2.5).toFixed(2)}</span>
            </div>
          </div>
          <div class="w-full h-1.5 bg-slate-200/80 rounded-full overflow-hidden">
            <div class="h-full bg-violet-600 rounded-full transition-all duration-300" style="width: ${progressPct}%"></div>
          </div>
        </div>

        <!-- 3D Flip Card -->
        <div onclick="App.flipSrsCard()" class="perspective-1000 cursor-pointer h-[340px] sm:h-[360px] select-none">
          <div class="w-full h-full relative transform-style-3d ${this.state.srsFlipped ? "rotate-y-180" : ""}">
            <!-- FRONT FACE -->
            <div class="absolute inset-0 backface-hidden academic-card p-5 sm:p-8 flex flex-col justify-between text-center border-slate-200 hover:border-indigo-300 overflow-hidden">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-bold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                  ${card.unit || "Từ vựng"}
                </span>
                <div class="flex items-center gap-1">
                  ${!isEnFront ? `
                    <button
                      type="button"
                      onclick="event.stopPropagation(); App.toggleSrsFrontHint()"
                      class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition"
                    >
                      <i class="fa-regular fa-lightbulb mr-1"></i>Gợi ý chữ cái
                    </button>
                  ` : ""}
                  <button
                    type="button"
                    onclick="event.stopPropagation(); App.deleteCurrentSrsCard('${card.id}')"
                    class="w-8 h-8 rounded-lg text-slate-300 hover:text-rose-600 hover:bg-rose-50 transition flex items-center justify-center text-xs"
                    title="Xóa thẻ này"
                  >
                    <i class="fa-regular fa-trash-can"></i>
                  </button>
                </div>
              </div>

              <div class="space-y-2.5 my-auto px-2">
                ${isEnFront ? `
                  <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Thuật ngữ Tiếng Anh</span>
                  <h2 class="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 tracking-tight">${card.word}</h2>
                  ${card.ipa ? `<p class="text-sm text-indigo-600 font-mono">${card.ipa}</p>` : ""}
                  <div class="pt-2 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onclick="event.stopPropagation(); AudioEngine.speak('${coreSpeakWord}', 1.0)"
                      class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-indigo-600 hover:text-white text-xs font-bold text-slate-700 transition inline-flex items-center gap-1.5"
                    >
                      <i class="fa-solid fa-volume-high"></i> Phát âm chuẩn
                    </button>
                    <button
                      type="button"
                      onclick="event.stopPropagation(); AudioEngine.speak('${coreSpeakWord}', 0.7)"
                      class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-indigo-600 hover:text-white text-xs font-semibold text-slate-600 transition"
                    >
                      0.7x
                    </button>
                  </div>
                ` : `
                  <span class="text-[11px] font-bold uppercase tracking-wider text-violet-500">Nhớ lại thuật ngữ Tiếng Anh cho nghĩa sau</span>
                  <h2 class="text-xl sm:text-2xl font-display font-extrabold text-slate-900 leading-snug">${card.meaning}</h2>
                  ${this.state.srsHintOpen ? `
                    <p class="pt-2 font-mono text-sm font-bold text-indigo-600 tracking-wider">${this.buildWordMaskHint(card.word)}</p>
                  ` : ""}
                `}
              </div>

              <p class="text-[11px] text-slate-400 font-medium">
                Nhấp vào thẻ hoặc bấm <kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[10px] text-slate-600">Space</kbd> để lật xem đáp án
              </p>
            </div>

            <!-- BACK FACE -->
            <div class="absolute inset-0 backface-hidden rotate-y-180 academic-card border-2 border-indigo-500 p-5 sm:p-8 flex flex-col justify-between text-center bg-gradient-to-b from-white to-indigo-50/40 overflow-hidden">
              <div class="flex items-center justify-between text-xs shrink-0">
                <span class="font-bold text-indigo-600 truncate max-w-[68%]">${isEnFront ? card.word : card.meaning}</span>
                <button
                  type="button"
                  onclick="event.stopPropagation(); AudioEngine.speak('${coreSpeakWord}', 1.0)"
                  class="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[11px] inline-flex items-center gap-1 shrink-0"
                >
                  <i class="fa-solid fa-volume-high"></i> Nghe từ
                </button>
              </div>

              <div class="space-y-2.5 my-auto overflow-y-auto no-scrollbar py-2">
                ${isEnFront ? `
                  <p class="text-lg sm:text-2xl font-display font-extrabold text-emerald-700 leading-snug">${card.meaning}</p>
                ` : `
                  <p class="text-xl sm:text-3xl font-display font-extrabold text-indigo-700 tracking-tight">${card.word}</p>
                  ${card.ipa ? `<p class="text-xs text-slate-500 font-mono">${card.ipa}</p>` : ""}
                `}
                ${card.example ? `
                  <div class="p-3 sm:p-3.5 rounded-xl bg-white/95 border border-slate-200/80 max-w-lg mx-auto space-y-1.5">
                    <p class="text-xs sm:text-sm text-slate-700 italic leading-relaxed">"${card.example}"</p>
                    <button
                      type="button"
                      onclick="event.stopPropagation(); AudioEngine.speak('${safeExample}', 0.95)"
                      class="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
                    >
                      <i class="fa-solid fa-volume-high"></i> Nghe câu ngữ cảnh
                    </button>
                  </div>
                ` : ""}
              </div>

              <p class="text-[11px] text-slate-500 font-medium">
                Đánh giá mức độ nhớ bên dưới (phím tắt <kbd class="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-mono text-[10px]">1</kbd> – <kbd class="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-mono text-[10px]">4</kbd>)
              </p>
            </div>
          </div>
        </div>

        <!-- 4 SM-2 Rating Buttons -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <button type="button" onclick="App.rateSrsCard(1)" class="p-3 rounded-xl bg-white hover:bg-rose-50 border border-rose-200 text-rose-700 transition text-center space-y-0.5 shadow-sm">
            <span class="text-xs font-extrabold block">1. Quên / Học lại</span>
            <span class="text-[11px] font-mono opacity-80 block">Ôn lại ngay hôm nay</span>
          </button>
          <button type="button" onclick="App.rateSrsCard(3)" class="p-3 rounded-xl bg-white hover:bg-amber-50 border border-amber-200 text-amber-700 transition text-center space-y-0.5 shadow-sm">
            <span class="text-xs font-extrabold block">2. Hơi khó</span>
            <span class="text-[11px] font-mono opacity-80 block">Sau ${intHard} ngày</span>
          </button>
          <button type="button" onclick="App.rateSrsCard(4)" class="p-3 rounded-xl bg-white hover:bg-indigo-50 border border-indigo-200 text-indigo-700 transition text-center space-y-0.5 shadow-sm">
            <span class="text-xs font-extrabold block">3. Nhớ tốt</span>
            <span class="text-[11px] font-mono opacity-80 block">Sau ${intGood} ngày (+3 XP)</span>
          </button>
          <button type="button" onclick="App.rateSrsCard(5)" class="p-3 rounded-xl bg-white hover:bg-emerald-50 border border-emerald-200 text-emerald-700 transition text-center space-y-0.5 shadow-sm">
            <span class="text-xs font-extrabold block">4. Nhớ rất sâu</span>
            <span class="text-[11px] font-mono opacity-80 block">Sau ${intEasy} ngày (+3 XP)</span>
          </button>
        </div>

        <!-- Navigation Footer -->
        <div class="flex items-center justify-between text-xs text-slate-500 pt-1">
          <button type="button" onclick="App.moveSrsCard(-1)" class="hover:text-slate-900 font-semibold inline-flex items-center gap-1.5">
            <i class="fa-solid fa-arrow-left text-[10px]"></i> Thẻ trước
          </button>
          <span class="hidden sm:inline text-[11px] text-slate-400">Phím tắt: Space lật thẻ • 1–4 chấm mức nhớ • R phát âm • ←/→ chuyển thẻ</span>
          <button type="button" onclick="App.moveSrsCard(1)" class="hover:text-slate-900 font-semibold inline-flex items-center gap-1.5">
            Thẻ tiếp <i class="fa-solid fa-arrow-right text-[10px]"></i>
          </button>
        </div>
      </div>
    `;
  },

  renderSrsQuizView(cards) {
    const qs = (this.state.srsQuizState && this.state.srsQuizState.answered && this.state.srsQuizState.lockedCard)
      ? this.state.srsQuizState
      : this.prepareSrsQuizQuestion(false);
    const currentIdx = cards.length ? (this.state.srsIndex % cards.length) : 0;
    const card = (qs && qs.answered && qs.lockedCard) ? qs.lockedCard : cards[currentIdx];
    const totalDisplay = Math.max(cards.length, currentIdx + 1);
    const askViToEn = this.state.srsDirection === "VI_EN";
    const coreSpeakWord = this.cleanSrsCoreTerm(card.word).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
    const letters = ["A", "B", "C", "D"];

    return `
      <div class="max-w-2xl mx-auto academic-card p-6 sm:p-7 space-y-5">
        <div class="flex items-center justify-between text-xs">
          <span class="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-bold border border-indigo-100">
            Câu ${currentIdx + 1}/${totalDisplay} • ${card.unit || "Từ vựng"}
          </span>
          ${this.renderSrsCardMasteryBadge(card)}
        </div>

        <div class="text-center space-y-2 py-2">
          <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            ${askViToEn ? "Chọn thuật ngữ Tiếng Anh đúng với nghĩa sau" : "Chọn nghĩa Tiếng Việt chính xác của thuật ngữ"}
          </p>
          <h2 class="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
            ${askViToEn ? card.meaning : card.word}
          </h2>
          ${!askViToEn ? `
            <div class="pt-1 flex items-center justify-center gap-2">
              ${card.ipa ? `<span class="text-xs font-mono text-indigo-600">${card.ipa}</span>` : ""}
              <button
                type="button"
                onclick="AudioEngine.speak('${coreSpeakWord}', 1.0)"
                class="px-3 py-1 rounded-lg bg-slate-100 hover:bg-indigo-600 hover:text-white text-xs font-bold text-slate-700 transition inline-flex items-center gap-1"
              >
                <i class="fa-solid fa-volume-high text-[10px]"></i> Nghe
              </button>
            </div>
          ` : ""}
        </div>

        <div class="grid grid-cols-1 gap-2.5">
          ${(qs?.options || []).map((opt, idx) => {
            let cls = "bg-slate-50/80 hover:bg-indigo-50/60 border-slate-200 text-slate-800";
            let badgeCls = "bg-white border-slate-200 text-slate-600";
            if (qs.answered) {
              if (opt.isCorrect) {
                cls = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold";
                badgeCls = "bg-emerald-600 border-emerald-600 text-white";
              } else if (qs.selectedIdx === idx) {
                cls = "bg-rose-50 border-rose-400 text-rose-900 font-semibold";
                badgeCls = "bg-rose-600 border-rose-600 text-white";
              } else {
                cls = "bg-slate-50/40 border-slate-200/70 text-slate-400";
              }
            }
            return `
              <button
                type="button"
                ${qs.answered ? "disabled" : ""}
                onclick="App.answerSrsQuiz(${idx})"
                class="w-full text-left p-3.5 rounded-xl border transition flex items-center gap-3 text-xs sm:text-sm ${cls}"
              >
                <span class="w-7 h-7 rounded-lg border font-mono text-xs font-bold flex items-center justify-center shrink-0 ${badgeCls}">
                  ${letters[idx]}
                </span>
                <span class="flex-1 leading-snug">${opt.text}</span>
              </button>
            `;
          }).join("")}
        </div>

        ${qs?.answered ? `
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="text-xs space-y-0.5">
              <p class="font-bold text-slate-900">
                ${card.word} <span class="text-slate-400 font-normal">→</span> <span class="text-emerald-700">${card.meaning}</span>
              </p>
              <p class="text-[11px] text-slate-500">Đã tự động cập nhật chu kỳ nhớ SM-2 của thẻ này.</p>
            </div>
            <button
              type="button"
              onclick="App.nextSrsQuizQuestion()"
              class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition shrink-0"
            >
              Câu tiếp theo (Enter) →
            </button>
          </div>
        ` : `
          <p class="text-center text-[11px] text-slate-400">
            Mẹo: Bấm phím <kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[10px]">1–4</kbd> hoặc <kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[10px]">A–D</kbd> để chọn nhanh đáp án
          </p>
        `}
      </div>
    `;
  },

  renderSrsTypingView(cards) {
    const ts = this.state.srsTypingState || { input: "", checked: false, isCorrect: false, showHint: false, lockedCard: null };
    const currentIdx = cards.length ? (this.state.srsIndex % cards.length) : 0;
    const card = (ts.checked && ts.lockedCard) ? ts.lockedCard : cards[currentIdx];
    const totalDisplay = Math.max(cards.length, currentIdx + 1);
    const coreSpeakWord = this.cleanSrsCoreTerm(card.word).replace(/\\/g, "\\\\").replace(/'/g, "\\'");

    return `
      <div class="max-w-2xl mx-auto academic-card p-6 sm:p-7 space-y-5">
        <div class="flex items-center justify-between text-xs">
          <span class="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-bold border border-indigo-100">
            Thẻ ${currentIdx + 1}/${totalDisplay} • ${card.unit || "Từ vựng"}
          </span>
          <div class="flex items-center gap-2">
            <button
              type="button"
              onclick="App.toggleSrsTypingHint()"
              class="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 font-bold text-[11px] transition"
            >
              <i class="fa-regular fa-lightbulb mr-1"></i>${ts.showHint ? "Ẩn gợi ý" : "Gợi ý khung chữ"}
            </button>
            ${this.renderSrsCardMasteryBadge(card)}
          </div>
        </div>

        <div class="text-center space-y-2.5 py-2">
          <span class="text-[11px] font-bold uppercase tracking-wider text-violet-600">Nghe phát âm & Gõ lại thuật ngữ Tiếng Anh</span>
          <h2 class="text-xl sm:text-2xl font-display font-extrabold text-slate-900 leading-snug">${card.meaning}</h2>
          <div class="flex items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onclick="AudioEngine.speak('${coreSpeakWord}', 1.0)"
              class="px-3.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition inline-flex items-center gap-1.5"
            >
              <i class="fa-solid fa-volume-high"></i> Nghe phát âm
            </button>
            <button
              type="button"
              onclick="AudioEngine.speak('${coreSpeakWord}', 0.7)"
              class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
            >
              0.7x
            </button>
          </div>
          ${ts.showHint ? `
            <p class="font-mono text-sm font-bold text-indigo-600 tracking-wider pt-1">${this.buildWordMaskHint(card.word)}</p>
          ` : ""}
        </div>

        <form onsubmit="event.preventDefault(); App.submitSrsTypingCheck()" class="space-y-3">
          <input
            id="srsTypingInput"
            type="text"
            autocomplete="off"
            spellcheck="false"
            ${ts.checked ? "disabled" : ""}
            value="${String(ts.input || "").replace(/"/g, "&quot;")}"
            oninput="App.onSrsTypingInput(this.value)"
            placeholder="Gõ thuật ngữ tiếng Anh rồi nhấn Enter..."
            class="w-full px-4 py-3.5 rounded-xl border text-center font-mono text-sm sm:text-base font-bold focus:outline-none transition ${
              !ts.checked
                ? "bg-slate-50 border-slate-300 focus:bg-white focus:border-indigo-500 text-slate-900"
                : ts.isCorrect
                  ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                  : "bg-rose-50 border-rose-400 text-rose-800"
            }"
          />

          ${!ts.checked ? `
            <div class="flex items-center justify-between gap-2">
              <button
                type="button"
                onclick="App.moveSrsCard(1)"
                class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition"
              >
                Bỏ qua thẻ này
              </button>
              <button
                type="submit"
                class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition"
              >
                Kiểm tra chính tả (Enter)
              </button>
            </div>
          ` : `
            <div class="p-4 rounded-xl border ${ts.isCorrect ? "bg-emerald-50/70 border-emerald-200" : "bg-rose-50/70 border-rose-200"} flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="text-xs space-y-0.5">
                <p class="font-extrabold ${ts.isCorrect ? "text-emerald-800" : "text-rose-800"}">
                  ${ts.isCorrect ? "Chính xác! Đã tăng mức ghi nhớ SM-2." : "Chưa khớp! Thẻ đã được đưa vào nhóm Cần ôn lại."}
                </p>
                <p class="text-slate-700">
                  Đáp án chuẩn: <strong class="font-mono text-slate-900">${card.word}</strong> ${card.ipa ? `<span class="font-mono text-slate-500">${card.ipa}</span>` : ""}
                </p>
              </div>
              <button
                id="srsTypingNextBtn"
                type="button"
                onclick="App.submitSrsTypingCheck()"
                class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition shrink-0"
              >
                Thẻ tiếp theo (Enter) →
              </button>
            </div>
          `}
        </form>
      </div>
    `;
  },

  renderSrsManageView(presets, allCards) {
    const q = (this.state.srsManageSearch || "").trim().toLowerCase();
    const filteredList = allCards.filter(c => {
      if (!q) return true;
      return (
        String(c.word || "").toLowerCase().includes(q) ||
        String(c.meaning || "").toLowerCase().includes(q) ||
        String(c.unit || "").toLowerCase().includes(q)
      );
    });

    return `
      <div class="space-y-5">
        <!-- KHO BỘ THẺ HỌC PHẦN NẠP 1 CHẠM -->
        <section class="academic-card p-5 sm:p-6 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 class="text-base font-display font-extrabold text-slate-900">
                Kho Bộ Thẻ Học Phần Có Sẵn (Nạp 1 Chạm)
              </h2>
              <p class="text-xs text-slate-500">
                Chọn bộ từ vựng bạn muốn ôn tập — hệ thống tự động lọc trùng và giữ nguyên lịch sử nhớ của các thẻ cũ.
              </p>
            </div>
            <div class="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onclick="App.importPresetDeckToSrs('ALL_ESP')"
                class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition"
              >
                ${presets.espMissingAll > 0 ? `+ Nạp trọn bộ 8 Unit CNTT (${presets.espMissingAll} từ mới)` : `Đã nạp đủ ${presets.espTotalAll} từ CNTT`}
              </button>
              <button
                type="button"
                onclick="App.importPresetDeckToSrs('UNLOCKED_48')"
                class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition"
              >
                ${presets.roadmapSummary.missingCount > 0
                  ? `+ Nạp từ 48 Ngày (${presets.roadmapSummary.missingCount} từ)`
                  : `Đã nạp Ngày 1–${presets.roadmapSummary.maxUnlockedDay}`}
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            ${presets.espDecks.map(d => {
              const isFull = d.missingCount === 0 && d.total > 0;
              return `
                <div class="p-3.5 rounded-2xl border ${isFull ? "bg-emerald-50/40 border-emerald-200" : "bg-slate-50/70 border-slate-200"} flex flex-col justify-between gap-3">
                  <div class="space-y-1">
                    <div class="flex items-center justify-between">
                      <span class="text-xs font-extrabold text-indigo-700">${d.label}</span>
                      <span class="font-mono text-[11px] font-bold ${isFull ? "text-emerald-700" : "text-slate-500"}">
                        ${d.savedCount}/${d.total} từ
                      </span>
                    </div>
                    <p class="text-[11px] text-slate-600 leading-snug">${d.subtitle}</p>
                  </div>
                  ${isFull ? `
                    <button
                      type="button"
                      onclick="App.setSrsUnitFilter('${d.label}'); App.setSrsStudyMode('flip')"
                      class="w-full py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition"
                    >
                      Ôn ${d.label} ngay →
                    </button>
                  ` : `
                    <button
                      type="button"
                      onclick="App.importPresetDeckToSrs('${d.id}')"
                      class="w-full py-1.5 rounded-xl bg-white hover:bg-indigo-600 hover:text-white text-indigo-700 border border-indigo-200 text-[11px] font-bold transition"
                    >
                      + Nạp ${d.missingCount} từ vào thẻ
                    </button>
                  `}
                </div>
              `;
            }).join("")}
          </div>
        </section>

        <!-- DANH SÁCH QUẢN LÝ & TÌM KIẾM THẺ ĐÃ LƯU -->
        <section class="academic-card p-5 sm:p-6 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 class="text-base font-display font-extrabold text-slate-900">
                Danh Sách Thẻ Trong Bộ Ôn Tập (${filteredList.length}/${allCards.length})
              </h2>
              <p class="text-xs text-slate-500">Tra cứu nhanh, nghe lại phát âm hoặc đặt lại chu kỳ ôn cho từng thẻ</p>
            </div>
            <div class="relative sm:w-72">
              <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
              <input
                id="srsManageSearchInput"
                type="text"
                value="${String(this.state.srsManageSearch || "").replace(/"/g, "&quot;")}"
                oninput="App.setSrsManageSearch(this.value)"
                placeholder="Tìm từ tiếng Anh, nghĩa Việt, Unit..."
                class="w-full pl-9 pr-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:outline-none text-xs text-slate-800"
              />
            </div>
          </div>

          <div class="divide-y divide-slate-100 max-h-[460px] overflow-y-auto pr-1">
            ${filteredList.slice(0, 120).map(c => {
              const safeSpeak = this.cleanSrsCoreTerm(c.word).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
              return `
                <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div class="space-y-0.5 min-w-0">
                    <div class="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onclick="AudioEngine.speak('${safeSpeak}', 1.0)"
                        class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-600 text-xs flex items-center justify-center transition shrink-0"
                        title="Nghe phát âm"
                      >
                        <i class="fa-solid fa-volume-high text-[10px]"></i>
                      </button>
                      <span class="font-display font-extrabold text-sm text-slate-900">${c.word}</span>
                      ${c.ipa ? `<span class="text-xs font-mono text-indigo-600">${c.ipa}</span>` : ""}
                      <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold">${c.unit || "Khác"}</span>
                    </div>
                    <p class="text-xs text-slate-600 pl-9">${c.meaning}</p>
                  </div>

                  <div class="flex items-center gap-2 pl-9 sm:pl-0 shrink-0">
                    ${this.renderSrsCardMasteryBadge(c)}
                    <button
                      type="button"
                      onclick="App.resetSingleSrsCardMastery('${c.id}')"
                      class="w-7 h-7 rounded-lg hover:bg-amber-50 text-slate-400 hover:text-amber-600 text-xs flex items-center justify-center transition"
                      title="Đặt lại về trạng thái cần học lại"
                    >
                      <i class="fa-solid fa-rotate-left"></i>
                    </button>
                    <button
                      type="button"
                      onclick="App.deleteCurrentSrsCard('${c.id}')"
                      class="w-7 h-7 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 text-xs flex items-center justify-center transition"
                      title="Xóa thẻ"
                    >
                      <i class="fa-regular fa-trash-can"></i>
                    </button>
                  </div>
                </div>
              `;
            }).join("")}
            ${filteredList.length > 120 ? `
              <p class="pt-3 text-center text-xs text-slate-400">
                Đang hiển thị 120/${filteredList.length} thẻ đầu tiên — sử dụng ô tìm kiếm để lọc nhanh từ cần xem.
              </p>
            ` : ""}
            ${!filteredList.length ? `
              <p class="py-8 text-center text-xs text-slate-400">Không tìm thấy thẻ nào khớp với từ khóa tìm kiếm.</p>
            ` : ""}
          </div>
        </section>
      </div>
    `;
  },

  renderAdmin() {
    return `
      <div class="academic-card p-6 space-y-4">
        <h3 class="font-display font-extrabold text-base text-slate-900">Nhật ký kết nối API hệ thống</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs font-mono">
            <thead class="text-slate-500 border-b border-slate-200 bg-slate-50">
              <tr>
                <th class="py-2.5 px-3">Thời gian</th>
                <th class="py-2.5 px-3">Method</th>
                <th class="py-2.5 px-3">Endpoint</th>
                <th class="py-2.5 px-3">Status</th>
                <th class="py-2.5 px-3">Độ trễ</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${window.ApiClient.logs.map(l => `
                <tr>
                  <td class="py-2.5 px-3 text-slate-500">${l.time}</td>
                  <td class="py-2.5 px-3 font-bold text-indigo-600">${l.method}</td>
                  <td class="py-2.5 px-3 text-slate-800">${l.endpoint}</td>
                  <td class="py-2.5 px-3 text-emerald-600 font-bold">${l.status}</td>
                  <td class="py-2.5 px-3 text-slate-500">${l.latency}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
});

window.addEventListener("DOMContentLoaded", () => window.App.init());
