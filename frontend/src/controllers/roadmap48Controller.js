// ============================================================================
// LỘ TRÌNH 48 NGÀY LẤY GỐC TIẾNG ANH — SENIOR EDTECH WORKSPACE CONTROLLER
// Thiết kế tối ưu:
//   - Command Header + Vòng tròn tiến độ SVG + 4 Chặng học thuật rõ ràng
//   - Thanh Timeline 12 Ngày gọn gàng (không trùng lặp danh sách dài)
//   - Thẻ Công thức cốt lõi (Cheat-sheet Formula) ngay đầu mỗi bài học
//   - Phòng Video & PDF Google Drive hỗ trợ chế độ Xem Song Song (Split-View)
//   - Phòng Từ vựng có chế độ "Tự dò nghĩa", lưu cả nhóm vào Flashcard 1 chạm
//   - Phòng Ngữ pháp có nút nghe câu ví dụ & chấm điểm riêng từng chủ điểm
//   - Phòng Thi Sát Hạch cập nhật tiến độ thời gian thực 60fps (không mất focus)
// ============================================================================

Object.assign(window.App, {
  isRoadmapDayUnlocked(dayNumber) {
    if (this.state.publicConfig && this.state.publicConfig.isAdminViewer) return true;
    if (dayNumber <= 1 || dayNumber === 13 || dayNumber === 25 || dayNumber === 37) return true;
    return Boolean(this.state.completedRoadmapDays[dayNumber - 1]);
  },

  renderRoadmapKeepScroll() {
    const y = typeof window !== "undefined" ? window.scrollY : 0;
    this.render();
    if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
      window.scrollTo({ top: y, behavior: "instant" });
    }
  },

  escapeRmHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  },

  extractSpeakableEnglish(rawExample) {
    const cleaned = String(rawExample || "")
      .split("•")[0]
      .replace(/\([^)]*\)/g, "")
      .replace(/→/g, ". ")
      .replace(/[–—]/g, ". ")
      .replace(/^[✓+\-\s]+/, "")
      .trim();
    return cleaned.length >= 3 ? cleaned : "";
  },

  // ==========================================================================
  // DỮ LIỆU ĐỀ KIỂM TRA NGHE & NÓI AI (15 CÂU)
  // ==========================================================================
  ensureAudioExamData(dayObj) {
    if (!this.state.audioExamSets) this.state.audioExamSets = {};
    if (!this.state.audioExamMcqChoices) this.state.audioExamMcqChoices = {};
    if (!this.state.audioExamDictationInputs) this.state.audioExamDictationInputs = {};
    if (!this.state.audioExamSpeakingResults) this.state.audioExamSpeakingResults = {};
    if (!this.state.audioExamSubmitted) this.state.audioExamSubmitted = {};
    if (!this.state.audioBestScores) {
      try {
        const saved = localStorage.getItem("anyht_roadmap48_audio_scores");
        this.state.audioBestScores = saved ? JSON.parse(saved) : {};
      } catch (e) {
        this.state.audioBestScores = {};
      }
    }

    const dayNum = dayObj.day;
    if (this.state.audioExamSets[dayNum]) {
      return this.state.audioExamSets[dayNum];
    }

    const vocabList = dayObj.vocab && dayObj.vocab.length ? dayObj.vocab : [
      { id: 1, word: "student", ipa: "/ˈstjuːdnt/", meaning: "Học sinh" },
      { id: 2, word: "teacher", ipa: "/ˈtiːtʃə(r)/", meaning: "Giáo viên" },
      { id: 3, word: "computer", ipa: "/kəmˈpjuːtər/", meaning: "Máy tính" },
      { id: 4, word: "schedule", ipa: "/ˈʃedjuːl/", meaning: "Lịch trình" },
      { id: 5, word: "meeting", ipa: "/ˈmiːtɪŋ/", meaning: "Cuộc họp" },
      { id: 6, word: "important", ipa: "/ɪmˈpɔːtnt/", meaning: "Quan trọng" }
    ];

    const shuffledVocab = this.shuffleArray([...vocabList]);

    const listeningMcq = shuffledVocab.slice(0, 5).map((item, idx) => {
      const distractors = this.shuffleArray(
        vocabList.filter(v => v.word !== item.word).map(v => v.meaning)
      ).slice(0, 3);
      while (distractors.length < 3) {
        distractors.push("Đáp án nhiễu " + (distractors.length + 1));
      }
      const rawOptions = this.shuffleArray([item.meaning, ...distractors]);
      const correctIdx = rawOptions.indexOf(item.meaning);
      const labels = ["A", "B", "C", "D"];

      return {
        id: `d${dayNum}-lmcq-${idx + 1}`,
        index: idx + 1,
        audioText: item.word,
        ipa: item.ipa || "",
        meaning: item.meaning,
        options: rawOptions.map((opt, i) => `${labels[i]}. ${opt}`),
        correct: correctIdx
      };
    });

    const dictationPool = shuffledVocab.slice(5, 10).length >= 5
      ? shuffledVocab.slice(5, 10)
      : this.shuffleArray([...vocabList]).slice(0, 5);

    const listeningDictation = dictationPool.map((item, idx) => ({
      id: `d${dayNum}-ldict-${idx + 1}`,
      index: idx + 6,
      audioText: item.word,
      ipa: item.ipa || "",
      meaning: item.meaning,
      answer: item.word
    }));

    const speakingWords = this.shuffleArray([...vocabList]).slice(0, 3).map((item, idx) => ({
      id: `d${dayNum}-spk-w${idx + 1}`,
      index: idx + 11,
      mode: "WORD",
      targetText: item.word,
      ipa: item.ipa || "",
      meaning: item.meaning
    }));

    const rawExamples = [];
    (dayObj.grammarSections || []).forEach(sec => {
      (sec.examples || []).forEach(ex => {
        ex.split("•").forEach(part => {
          const cleanEn = part
            .replace(/\([^)]*\)/g, "")
            .replace(/→.*$/, "")
            .replace(/=.*$/, "")
            .replace(/^[✓\s-]+/, "")
            .trim();
          if (cleanEn.split(" ").length >= 3 && cleanEn.length <= 55 && /^[A-Za-z]/.test(cleanEn)) {
            rawExamples.push(cleanEn);
          }
        });
      });
    });

    const fallbackSentences = [
      "He is a teacher.",
      "She is in the kitchen.",
      "They are our classmates.",
      "He plays football in the afternoon."
    ];
    const sentencePool = rawExamples.length >= 2 ? rawExamples : fallbackSentences;
    const speakingSentences = sentencePool.slice(0, 2).map((sen, idx) => ({
      id: `d${dayNum}-spk-s${idx + 1}`,
      index: idx + 14,
      mode: "SENTENCE",
      targetText: sen,
      ipa: "Câu giao tiếp thực hành trong bài",
      meaning: "Hãy bấm Thu âm và đọc to cả câu tiếng Anh này"
    }));

    const examSet = {
      listeningMcq,
      listeningDictation,
      speakingItems: [...speakingWords, ...speakingSentences]
    };

    this.state.audioExamSets[dayNum] = examSet;
    return examSet;
  },

  // ==========================================================================
  // CHẤM ĐIỂM & LẤY DANH SÁCH CÂU HỎI SÁT HẠCH
  // ==========================================================================
  isGatekeeperInputCorrect(q, userRawText) {
    const cleanUser = this.normalizeAnswer(String(userRawText || "").replace(/[.!?]+$/, ""));
    if (!cleanUser) return false;
    if (Array.isArray(q.acceptedAnswers)) {
      return q.acceptedAnswers.some(ans =>
        this.normalizeAnswer(String(ans).replace(/[.!?]+$/, "")) === cleanUser
      );
    }
    const cleanTarget = this.normalizeAnswer(String(q.answer || "").replace(/[.!?]+$/, ""));
    return cleanUser === cleanTarget;
  },

  getGatekeeperQuestions(dayObj) {
    if (!dayObj) return [];
    if (dayObj.assessment && dayObj.assessment.gatekeeperExam) {
      return dayObj.assessment.gatekeeperExam;
    }
    if (dayObj.assessment) {
      const list = [];
      (dayObj.assessment.quiz1 || []).forEach(q => {
        list.push({
          id: q.id,
          type: "INPUT",
          section: "Phần I: Tự luận chuyển đổi cụm từ",
          prompt: `Câu ${list.length + 1}: ${q.prompt} (${q.hint})`,
          answer: q.answer,
          explain: `Đáp án chuẩn: ${q.answer}`
        });
      });
      [
        ...(dayObj.assessment.quiz2 || []),
        ...(dayObj.assessment.quiz3 || []),
        ...(dayObj.assessment.quiz4 || []),
        ...(dayObj.assessment.practice || [])
      ].forEach(q => {
        list.push({
          id: q.id,
          type: "MCQ",
          section: "Phần II: Trắc nghiệm sát hạch tổng hợp",
          q: `Câu ${list.length + 1}: ${q.q.replace(/^Question \d+\.\s*/i, "")}`,
          options: q.options,
          correct: q.correct,
          explain: q.explain
        });
      });
      return list;
    }
    return (dayObj.quiz || []).map((q, idx) => ({
      id: `d${dayObj.day}-q${idx}`,
      type: "MCQ",
      section: "Phần Kiểm Tra Sát Hạch",
      q: `Câu ${idx + 1}: ${q.q}`,
      options: q.options,
      correct: q.correct,
      explain: q.explain
    }));
  },

  // ==========================================================================
  // ĐIỀU HƯỚNG CHẶNG, NGÀY & BƯỚC HỌC
  // ==========================================================================
  selectRoadmapPhase(phaseId) {
    this.state.activeRoadmapPhase = phaseId;
    const rm = window.Roadmap48Data;
    const phaseDays = rm.days.filter(d => d.phaseId === phaseId);
    // Ưu tiên chọn ngày đang mở mà chưa hoàn thành, hoặc ngày đầu tiên đã mở trong chặng
    const recommendedInPhase =
      phaseDays.find(d => this.isRoadmapDayUnlocked(d.day) && !this.state.completedRoadmapDays[d.day] && !d.isPlaceholder) ||
      phaseDays.find(d => this.isRoadmapDayUnlocked(d.day)) ||
      phaseDays[0];

    if (recommendedInPhase && this.isRoadmapDayUnlocked(recommendedInPhase.day)) {
      this.state.activeRoadmapDay = recommendedInPhase.day;
      this.state.activeRoadmapSubTab = recommendedInPhase.videoLecture ? "video_lecture" : "vocab_parts";
      this.state.activeDayVocabPartIdx = 0;
      this.state.activeDayGrammarPartIdx = 0;
      this.state.typingCursor = 0;
      this.state.isExamModalOpen = false;
      this.ensureShuffledOrder(`day${recommendedInPhase.day}`);
    } else if (recommendedInPhase) {
      this.toast(
        `🔒 Chặng này đang khóa! Bạn cần vượt qua <strong>Phòng Thi Ngày ${recommendedInPhase.day - 1}</strong> với điểm số <strong>≥ 80%</strong> trước.`,
        "error"
      );
      return;
    }
    this.render();
  },

  selectRoadmapDay(dayNumber) {
    const rm = window.Roadmap48Data;
    const dayObj = rm.days.find(d => d.day === dayNumber);
    if (!dayObj) return;

    if (!this.isRoadmapDayUnlocked(dayNumber)) {
      window.AudioEngine?.playTone?.("error");
      this.toast(
        `🔒 <strong>Ngày ${dayNumber} đang khóa!</strong> Bạn phải vượt qua Phòng Thi <strong>Ngày ${dayNumber - 1} đạt tối thiểu 80%</strong> để mở khóa.`,
        "error"
      );
      return;
    }

    this.state.activeRoadmapDay = dayNumber;
    this.state.activeRoadmapPhase = dayObj.phaseId;
    this.state.activeRoadmapSubTab = dayObj.videoLecture ? "video_lecture" : "vocab_parts";
    this.state.activeDayVocabPartIdx = 0;
    this.state.activeDayGrammarPartIdx = 0;
    this.state.activeDayTypingScope = "ALL";
    this.state.typingCursor = 0;
    this.state.typingFocusedKey = null;
    this.state.isExamModalOpen = false;
    this.state.roadmapExamFilter = "ALL";
    this.state.activeRoadmapPdfDocId = null;
    this.state.activeRoadmapAudioTrackId = null;
    this.ensureShuffledOrder(`day${dayNumber}`);
    this.render();
  },

  switchRoadmapSubTab(subTab) {
    this.state.isExamModalOpen = false;
    this.state.activeRoadmapSubTab = subTab;
    if (subTab === "typing") {
      const targetUnitId = this.getActiveDayTypingUnitId();
      this.ensureShuffledOrder(targetUnitId);
    }
    this.renderRoadmapKeepScroll();
  },

  toggleRoadmapFormulaCollapse() {
    this.state.roadmapFormulaCollapsed = !this.state.roadmapFormulaCollapsed;
    this.renderRoadmapKeepScroll();
  },

  openGatekeeperExam(mode = "WRITTEN") {
    this.state.isExamModalOpen = true;
    this.state.activeExamType = mode;
    this.state.roadmapExamFilter = "ALL";
    this.render();
    if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  },

  openAiSpeakingForDay(dayNumber, mode = "DRILL") {
    const d = dayNumber || this.state.activeRoadmapDay || 1;
    if (window.AiSpeakingCoach && typeof window.AiSpeakingCoach.openForRoadmapDay === "function") {
      window.AiSpeakingCoach.openForRoadmapDay(d, mode);
    } else {
      this.switchTab("ai_speaking");
    }
  },

  switchExamMode(mode) {
    this.state.activeExamType = mode;
    this.render();
  },

  closeGatekeeperExam() {
    this.state.isExamModalOpen = false;
    this.render();
  },

  setRoadmapExamFilter(filterVal) {
    this.state.roadmapExamFilter = filterVal;
    this.renderRoadmapKeepScroll();
  },

  selectDayVocabPart(partIdx) {
    this.state.activeDayVocabPartIdx = partIdx;
    this.renderRoadmapKeepScroll();
  },

  toggleRoadmapVocabMask() {
    this.state.roadmapMaskMeaning = !this.state.roadmapMaskMeaning;
    this.state.roadmapPeekedVocabIds = {};
    this.renderRoadmapKeepScroll();
  },

  togglePeekRoadmapVocab(vocabId) {
    if (!this.state.roadmapMaskMeaning) return;
    if (!this.state.roadmapPeekedVocabIds) this.state.roadmapPeekedVocabIds = {};
    this.state.roadmapPeekedVocabIds[vocabId] = !this.state.roadmapPeekedVocabIds[vocabId];
    this.renderRoadmapKeepScroll();
  },

  addGroupVocabToSrs(dayNum, groupIdx) {
    const rm = window.Roadmap48Data;
    const dayObj = (rm?.days || []).find(d => d.day === dayNum);
    if (!dayObj || !Array.isArray(dayObj.vocab)) return;
    const groups = [...new Set(dayObj.vocab.map(v => v.group || `Từ vựng Ngày ${dayNum}`))];
    const gName = groups[groupIdx] || groups[0];
    const items = dayObj.vocab.filter(v => (v.group || `Từ vựng Ngày ${dayNum}`) === gName);

    let added = 0;
    items.forEach(v => {
      const already = this.isWordInSrs ? this.isWordInSrs(v.word) : false;
      if (!already && typeof this.toggleWordInSrs === "function") {
        this.state.srsCards.push({
          id: Date.now() + Math.floor(Math.random() * 100000) + added,
          word: v.word,
          ipa: v.ipa || "",
          meaning: v.meaning || "",
          unit: `Ngày ${dayNum}`,
          interval: 1,
          ease: 2.5,
          reps: 0,
          due: Date.now()
        });
        added++;
      }
    });

    if (added > 0) {
      try {
        localStorage.setItem("anyht_english_srs", JSON.stringify(this.state.srsCards));
      } catch (e) {}
      this.updateSidebarStats?.();
      window.AudioEngine?.playTone?.("success");
      this.toast(`⚡ Đã nạp thêm <strong>${added} từ mới</strong> của "${gName}" vào Flashcard Nhớ Lâu!`, "success");
    } else {
      this.toast(`Tất cả từ trong nhóm "${gName}" đã có sẵn trong bộ Flashcard của bạn.`, "info");
    }
    this.renderRoadmapKeepScroll();
  },

  speakGroupVocabSequence(dayNum, groupIdx) {
    const rm = window.Roadmap48Data;
    const dayObj = (rm?.days || []).find(d => d.day === dayNum);
    if (!dayObj || !Array.isArray(dayObj.vocab)) return;
    const groups = [...new Set(dayObj.vocab.map(v => v.group || `Từ vựng Ngày ${dayNum}`))];
    const gName = groups[groupIdx] || groups[0];
    const words = dayObj.vocab
      .filter(v => (v.group || `Từ vựng Ngày ${dayNum}`) === gName)
      .map(v => String(v.word || "").replace(/\s*\([^)]*\)/g, "").trim())
      .filter(Boolean);
    if (!words.length) return;
    window.AudioEngine?.speak?.(words.join(". "), 0.88);
    this.toast(`🔊 Đang đọc mẫu lần lượt <strong>${words.length} từ</strong> của "${gName}"...`, "info");
  },

  selectDayGrammarPart(partIdx) {
    this.state.activeDayGrammarPartIdx = partIdx;
    this.renderRoadmapKeepScroll();
  },

  practiceSpecificVocabPart(dayNum, partIdx) {
    this.state.activeRoadmapDay = dayNum;
    this.state.activeDayTypingScope = String(partIdx);
    this.state.activeRoadmapSubTab = "typing";
    this.state.isExamModalOpen = false;
    this.state.typingCursor = 0;
    const unitId = `day${dayNum}__part__${partIdx}`;
    this.ensureShuffledOrder(unitId, true);
    const unit = this.getUnitById(unitId);
    if (unit && unit.vocabulary.length) {
      const firstIdx = this.state.typingShuffledOrder[unitId][0];
      this.state.typingFocusedKey = `${unitId}-type-${unit.vocabulary[firstIdx].id}`;
    }
    this.render();
    if (unit) {
      this.toast(`⌨️ Đang luyện gõ riêng <strong>${unit.title} (${unit.vocabulary.length} từ)</strong>!`, "info");
    }
  },

  setDayTypingScope(scopeVal) {
    this.state.activeDayTypingScope = scopeVal;
    this.state.typingCursor = 0;
    const unitId = this.getActiveDayTypingUnitId();
    this.ensureShuffledOrder(unitId);
    this.renderRoadmapKeepScroll();
  },

  getActiveDayTypingUnitId() {
    const dayNum = this.state.activeRoadmapDay;
    if (this.state.activeDayTypingScope === "ALL") return `day${dayNum}`;
    return `day${dayNum}__part__${this.state.activeDayTypingScope}`;
  },

  getGrammarSectionCheckKey(dayNumber, secId) {
    return secId ? `${dayNumber}:${secId}` : String(dayNumber);
  },

  checkInlineGrammarQuiz(dayNumber, secId = "") {
    if (!this.state.inlineGrammarChecked) this.state.inlineGrammarChecked = {};
    const key = this.getGrammarSectionCheckKey(dayNumber, secId);
    this.state.inlineGrammarChecked[key] = true;
    // Giữ tương thích key cũ theo dayNumber
    if (!secId) this.state.inlineGrammarChecked[dayNumber] = true;
    window.AudioEngine?.playTone?.("success");
    this.renderRoadmapKeepScroll();
    this.toast("✓ Đã chấm điểm bài tập áp dụng ngữ pháp!", "success");
  },

  resetInlineGrammarQuiz(dayNumber, secId = "", quizKey = "") {
    if (!this.state.inlineGrammarChecked) this.state.inlineGrammarChecked = {};
    delete this.state.inlineGrammarChecked[this.getGrammarSectionCheckKey(dayNumber, secId)];
    const dayObj = (window.Roadmap48Data?.days || []).find(d => d.day === dayNumber);
    const items = (dayObj?.assessment && quizKey && dayObj.assessment[quizKey]) || [];
    items.forEach(q => {
      delete this.state.roadmapTestInputs[q.id];
      delete this.state.roadmapTestChoices[q.id];
    });
    this.renderRoadmapKeepScroll();
  },

  // ==========================================================================
  // PHÒNG THI NGHE & NÓI AI (15 CÂU)
  // ==========================================================================
  selectAudioExamMcq(qId, optIdx) {
    this.ensureAudioExamData({ day: this.state.activeRoadmapDay });
    this.state.audioExamMcqChoices[qId] = optIdx;
    this.renderRoadmapKeepScroll();
  },

  onAudioDictationInput(qId, val, cellIndex) {
    this.ensureAudioExamData({ day: this.state.activeRoadmapDay });
    this.state.audioExamDictationInputs[qId] = val;
    this.syncLiveAudioExamDomProgress(cellIndex, Boolean(String(val || "").trim()));
  },

  syncLiveAudioExamDomProgress(cellIndex, isFilled) {
    if (typeof document === "undefined") return;
    const dayNum = this.state.activeRoadmapDay;
    if (this.state.audioExamSubmitted?.[dayNum]) return;
    const scoreInfo = this.calculateAudioExamScore(dayNum);

    const pill = cellIndex ? document.getElementById(`rm48-audio-pill-${cellIndex}`) : null;
    if (pill) {
      pill.className = `h-9 rounded-lg border text-xs font-mono flex items-center justify-center transition ${
        isFilled ? "bg-cyan-600 text-white border-cyan-600 font-bold" : "bg-slate-100 text-slate-600 border-slate-200"
      }`;
    }
    const countEl = document.getElementById("rm48AudioAnsweredCount");
    if (countEl) countEl.textContent = `${scoreInfo.answered}/${scoreInfo.total}`;
    const mobileCountEl = document.getElementById("rm48MobileAudioCount");
    if (mobileCountEl) mobileCountEl.textContent = `${scoreInfo.answered}/${scoreInfo.total}`;
    const barEl = document.getElementById("rm48AudioProgressBar");
    if (barEl) barEl.style.width = `${Math.round((scoreInfo.answered / scoreInfo.total) * 100)}%`;
  },

  recordSpeakingItem(dayNum, itemId, targetText) {
    const rm = window.Roadmap48Data;
    const dayObj = rm.days.find(d => d.day === dayNum);
    this.ensureAudioExamData(dayObj);

    this.state.recordingItemId = itemId;
    this.renderRoadmapKeepScroll();

    window.AudioEngine.startListening({
      onStart: () => {
        this.toast(`🎤 <strong>Đang lắng nghe...</strong> Hãy đọc to: <em>"${targetText}"</em>`, "info");
      },
      onResult: (transcript) => {
        this.state.recordingItemId = null;
        const result = window.AudioEngine.gradePronunciation(targetText, transcript);
        this.state.audioExamSpeakingResults[itemId] = {
          spokenText: transcript,
          score: result.score,
          passed: result.passed,
          wordBreakdown: result.wordBreakdown
        };
        if (result.passed) {
          window.AudioEngine.playTone("success");
          this.toast(`✓ Phát âm chuẩn <strong>${result.score}%</strong>! Máy nghe được: "${transcript}"`, "success");
        } else {
          window.AudioEngine.playTone("error");
          this.toast(`Độ khớp: <strong>${result.score}%</strong>. Máy nghe được: "${transcript}". Hãy thử đọc lại rõ hơn!`, "error");
        }
        this.renderRoadmapKeepScroll();
      },
      onError: (errMsg) => {
        this.state.recordingItemId = null;
        this.toast(`⚠️ ${errMsg}`, "error");
        this.renderRoadmapKeepScroll();
      },
      onEnd: () => {
        this.state.recordingItemId = null;
        this.renderRoadmapKeepScroll();
      }
    });
  },

  resetAudioExam(dayNumber) {
    const dayObj = (window.Roadmap48Data?.days || []).find(d => d.day === dayNumber);
    if (!dayObj) return;
    delete this.state.audioExamSubmitted[dayNumber];
    delete this.state.audioExamSets[dayNumber];
    const freshSet = this.ensureAudioExamData(dayObj);

    freshSet.listeningMcq.forEach(q => delete this.state.audioExamMcqChoices[q.id]);
    freshSet.listeningDictation.forEach(q => delete this.state.audioExamDictationInputs[q.id]);
    freshSet.speakingItems.forEach(item => delete this.state.audioExamSpeakingResults[item.id]);

    this.render();
    this.toast("🔄 Đã trộn đề Kiểm tra Nghe & Nói mới!", "info");
  },

  calculateAudioExamScore(dayNumber) {
    const dayObj = (window.Roadmap48Data?.days || []).find(d => d.day === dayNumber);
    if (!dayObj) return { correct: 0, total: 15, answered: 0, minRequired: 12, percent: 0, grade10: "0.0" };

    const examSet = this.ensureAudioExamData(dayObj);
    let correct = 0;
    let answered = 0;
    const total =
      examSet.listeningMcq.length +
      examSet.listeningDictation.length +
      examSet.speakingItems.length;

    examSet.listeningMcq.forEach(q => {
      if (this.state.audioExamMcqChoices[q.id] !== undefined) answered++;
      if (this.state.audioExamMcqChoices[q.id] === q.correct) correct++;
    });

    examSet.listeningDictation.forEach(q => {
      const val = (this.state.audioExamDictationInputs[q.id] || "").trim();
      if (val.length > 0) answered++;
      if (this.normalizeAnswer(val) === this.normalizeAnswer(q.answer)) correct++;
    });

    examSet.speakingItems.forEach(item => {
      const spk = this.state.audioExamSpeakingResults[item.id];
      if (spk) {
        answered++;
        if (spk.passed) correct++;
      }
    });

    const minRequired = Math.ceil(total * 0.8);
    const percent = Math.round((correct / total) * 100);
    const grade10 = ((correct / total) * 10).toFixed(1);
    return { correct, total, answered, minRequired, percent, grade10 };
  },

  submitAudioExam(dayNumber) {
    this.state.audioExamSubmitted[dayNumber] = true;
    const scoreInfo = this.calculateAudioExamScore(dayNumber);

    const dayObjForMistakes = (window.Roadmap48Data?.days || []).find(d => d.day === dayNumber);
    if (dayObjForMistakes && typeof this.recordMistake === "function") {
      const examSet = this.ensureAudioExamData(dayObjForMistakes);
      (examSet.listeningMcq || []).forEach(q => {
        const chosen = this.state.audioExamMcqChoices[q.id];
        if (chosen !== q.correct) {
          this.recordMistake({
            id: `roadmap48_audio_mcq:d${dayNumber}:${q.id}`,
            source: "roadmap48",
            sourceLabel: "48 Ngày Lấy Gốc",
            category: "listening",
            categoryLabel: "Nghe hiểu 48 Ngày",
            unitBadge: `Ngày ${dayNumber}`,
            question: q.prompt || q.q || "Nghe âm thanh và chọn nghĩa đúng:",
            audioText: q.audioText || q.word || "",
            options: q.options || [],
            correctIndex: q.correct,
            correctAnswer: this.stripMistakeOptionLabel?.(q.options?.[q.correct] || "") || "",
            userWrongAnswer: chosen !== undefined ? this.stripMistakeOptionLabel?.(q.options?.[chosen] || "") : "(Bỏ trống)",
            explanation: q.explanation || ""
          });
        }
      });
      (examSet.listeningDictation || []).forEach(q => {
        const val = (this.state.audioExamDictationInputs[q.id] || "").trim();
        if (this.normalizeAnswer(val) !== this.normalizeAnswer(q.answer)) {
          this.recordMistake({
            id: `roadmap48_audio_dict:d${dayNumber}:${q.id}`,
            source: "roadmap48",
            sourceLabel: "48 Ngày Lấy Gốc",
            category: "listening",
            categoryLabel: "Nghe chép từ",
            unitBadge: `Ngày ${dayNumber}`,
            question: q.prompt || "Nghe và gõ lại chính xác từ/cụm từ tiếng Anh:",
            audioText: q.audioText || q.answer || "",
            options: [],
            correctIndex: -1,
            correctAnswer: q.answer,
            userWrongAnswer: val || "(Bỏ trống)",
            explanation: q.hint || q.meaning || `Đáp án đúng là "${q.answer}".`
          });
        }
      });
    }

    const prevBest = this.state.audioBestScores[dayNumber] || 0;
    if (scoreInfo.percent > prevBest) {
      this.state.audioBestScores[dayNumber] = scoreInfo.percent;
      try {
        localStorage.setItem("anyht_roadmap48_audio_scores", JSON.stringify(this.state.audioBestScores));
      } catch (e) {}
    }

    if (scoreInfo.percent >= 80) {
      this.state.completedRoadmapDays[dayNumber] = true;
      this.awardXpOnce?.(`roadmap48_day_pass:${dayNumber}`, 50);
      this.saveRoadmap48Progress();
      window.AudioEngine?.playTone?.("success");
      this.toast(
        `🎉 Xuất sắc! Bạn đạt <strong>${scoreInfo.percent}% (${scoreInfo.correct}/${scoreInfo.total} câu)</strong> bài Kiểm tra Nghe & Nói và mở khóa <strong>Ngày ${dayNumber + 1}</strong>!`,
        "success"
      );
    } else {
      window.AudioEngine?.playTone?.("error");
      this.toast(
        `⚠️ Chưa đạt! Bạn được <strong>${scoreInfo.percent}% (${scoreInfo.correct}/${scoreInfo.total} câu)</strong>. Cần đạt tối thiểu <strong>80% (${scoreInfo.minRequired}/${scoreInfo.total} câu)</strong>.`,
        "error"
      );
    }

    this.render();
    if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  },

  // ==========================================================================
  // PHÒNG THI ĐỌC & VIẾT (PDF GATEKEEPER EXAM — 60FPS REALTIME PROGRESS)
  // ==========================================================================
  onRoadmapTestInput(qId, value, navIdx) {
    this.state.roadmapTestInputs[qId] = value;
    this.syncLiveWrittenExamDomProgress(navIdx, Boolean(String(value || "").trim()));
  },

  syncLiveWrittenExamDomProgress(navIdx, isFilled) {
    if (typeof document === "undefined") return;
    const dayNum = this.state.activeRoadmapDay;
    if (this.state.roadmapTestSubmitted?.[dayNum]) return;

    const pill = navIdx !== undefined ? document.getElementById(`rm48-exam-pill-${navIdx}`) : null;
    if (pill) {
      pill.className = `h-9 rounded-lg border text-xs font-mono flex items-center justify-center transition ${
        isFilled ? "bg-indigo-600 text-white border-indigo-600 font-bold shadow-sm" : "bg-slate-100 text-slate-600 border-slate-200 hover:border-indigo-300"
      }`;
    }

    const scoreInfo = this.calculateRoadmapTestScore(dayNum);
    const countEl = document.getElementById("rm48ExamAnsweredCount");
    if (countEl) countEl.textContent = `${scoreInfo.answered}/${scoreInfo.total}`;
    const mobileCountEl = document.getElementById("rm48MobileExamCount");
    if (mobileCountEl) mobileCountEl.textContent = `${scoreInfo.answered}/${scoreInfo.total}`;
    const barEl = document.getElementById("rm48ExamProgressBar");
    if (barEl) barEl.style.width = `${Math.round((scoreInfo.answered / scoreInfo.total) * 100)}%`;
  },

  selectRoadmapTestChoice(qId, optIdx) {
    this.state.roadmapTestChoices[qId] = optIdx;
    this.renderRoadmapKeepScroll();
  },

  resetRoadmapTest(dayNumber) {
    const dayObj = (window.Roadmap48Data?.days || []).find(d => d.day === dayNumber);
    if (!dayObj) return;
    delete this.state.roadmapTestSubmitted[dayNumber];
    this.state.roadmapExamFilter = "ALL";
    const questions = this.getGatekeeperQuestions(dayObj);
    questions.forEach(q => {
      delete this.state.roadmapTestInputs[q.id];
      delete this.state.roadmapTestChoices[q.id];
    });
    this.render();
    this.toast("🔄 Đã tạo lại phiếu làm bài mới! Hãy đạt tối thiểu 80% để qua ngày.", "info");
  },

  submitRoadmapTest(dayNumber) {
    this.state.roadmapTestSubmitted[dayNumber] = true;
    const scoreInfo = this.calculateRoadmapTestScore(dayNumber);

    const dayObjForMistakes = (window.Roadmap48Data?.days || []).find(d => d.day === dayNumber);
    if (dayObjForMistakes && typeof this.recordMistake === "function") {
      const questions = this.getGatekeeperQuestions(dayObjForMistakes);
      questions.forEach(q => {
        if (q.type === "INPUT") {
          const rawVal = (this.state.roadmapTestInputs[q.id] || "").trim();
          if (!this.isGatekeeperInputCorrect(q, rawVal)) {
            this.recordMistake({
              id: `roadmap48_test:d${dayNumber}:${q.id}`,
              source: "roadmap48",
              sourceLabel: "48 Ngày Lấy Gốc",
              category: "grammar",
              categoryLabel: "Điền từ 48 Ngày",
              unitBadge: `Ngày ${dayNumber}`,
              question: q.q || q.prompt || "Điền từ đúng:",
              options: [],
              correctIndex: -1,
              correctAnswer: Array.isArray(q.answer) ? q.answer[0] : (q.answer || ""),
              userWrongAnswer: rawVal || "(Bỏ trống)",
              explanation: q.explain || q.explanation || q.hint || ""
            });
          }
        } else {
          const chosen = this.state.roadmapTestChoices[q.id];
          if (chosen !== q.correct) {
            this.recordMistake({
              id: `roadmap48_test:d${dayNumber}:${q.id}`,
              source: "roadmap48",
              sourceLabel: "48 Ngày Lấy Gốc",
              category: "grammar",
              categoryLabel: "Ngữ pháp / Từ vựng 48 Ngày",
              unitBadge: `Ngày ${dayNumber}`,
              question: q.q || q.prompt || "",
              options: q.options || [],
              correctIndex: q.correct,
              correctAnswer: this.stripMistakeOptionLabel?.(q.options?.[q.correct] || "") || "",
              userWrongAnswer: chosen !== undefined ? this.stripMistakeOptionLabel?.(q.options?.[chosen] || "") : "(Bỏ trống)",
              explanation: q.explain || q.explanation || ""
            });
          }
        }
      });
    }

    if (!this.state.roadmapBestScores) this.state.roadmapBestScores = {};
    const prevBest = this.state.roadmapBestScores[dayNumber] || 0;
    if (scoreInfo.percent > prevBest) {
      this.state.roadmapBestScores[dayNumber] = scoreInfo.percent;
      try {
        localStorage.setItem("anyht_roadmap48_scores", JSON.stringify(this.state.roadmapBestScores));
      } catch (e) {}
    }

    if (scoreInfo.percent >= 80) {
      this.state.completedRoadmapDays[dayNumber] = true;
      this.awardXpOnce?.(`roadmap48_day_pass:${dayNumber}`, 50);
      this.saveRoadmap48Progress();
      window.AudioEngine?.playTone?.("success");
      this.toast(
        `🎉 Chúc mừng! Bạn đạt <strong>${scoreInfo.percent}% (${scoreInfo.correct}/${scoreInfo.total} câu) ≥ 80%</strong>. Chính thức mở khóa <strong>Ngày ${dayNumber + 1}</strong>!`,
        "success"
      );
    } else {
      if ((this.state.roadmapBestScores[dayNumber] || 0) < 80) {
        this.state.completedRoadmapDays[dayNumber] = false;
        this.saveRoadmap48Progress();
      }
      window.AudioEngine?.playTone?.("error");
      this.toast(
        `⚠️ Chưa đạt! Bạn được <strong>${scoreInfo.percent}% (${scoreInfo.correct}/${scoreInfo.total} câu)</strong>. Cần tối thiểu <strong>80% (${scoreInfo.minRequired}/${scoreInfo.total} câu)</strong> để mở khóa Ngày ${dayNumber + 1}.`,
        "error"
      );
    }

    this.render();
    if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  },

  calculateRoadmapTestScore(dayNumber) {
    const dayObj = (window.Roadmap48Data?.days || []).find(d => d.day === dayNumber);
    if (!dayObj) return { correct: 0, total: 1, answered: 0, minRequired: 1, percent: 0, grade10: "0.0" };

    const questions = this.getGatekeeperQuestions(dayObj);
    let correct = 0;
    let answered = 0;
    const total = questions.length || 1;

    questions.forEach(q => {
      if (q.type === "INPUT") {
        const rawVal = (this.state.roadmapTestInputs[q.id] || "").trim();
        if (rawVal.length > 0) answered++;
        if (this.isGatekeeperInputCorrect(q, rawVal)) correct++;
      } else {
        if (this.state.roadmapTestChoices[q.id] !== undefined) answered++;
        if (this.state.roadmapTestChoices[q.id] === q.correct) correct++;
      }
    });

    const minRequired = Math.ceil(total * 0.8);
    const percent = Math.round((correct / total) * 100);
    const grade10 = ((correct / total) * 10).toFixed(1);
    return { correct, total, answered, minRequired, percent, grade10 };
  },

  onRoadmapVocabSearch(val) {
    this.state.roadmapVocabSearch = val;
    this.renderRoadmapKeepScroll();
    if (typeof document !== "undefined") {
      const inp = document.getElementById("roadmapVocabSearchInput");
      if (inp) {
        inp.focus({ preventScroll: true });
        const len = inp.value.length;
        inp.setSelectionRange(len, len);
      }
    }
  },

  // ==========================================================================
  // COMPONENT 1: TIMELINE 12 NGÀY GỌN GÀNG, CHUYÊN NGHIỆP (THAY CỘT BIỂU ĐỒ CŨ)
  // ==========================================================================
  renderVisualStaircaseSelector(phaseObj, phaseDays) {
    const phaseDone = phaseDays.filter(d => this.state.completedRoadmapDays[d.day]).length;

    return `
      <section class="academic-card p-4 sm:p-5 space-y-3.5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center text-xs shrink-0">
              <i class="fa-solid fa-route"></i>
            </span>
            <div class="min-w-0">
              <h3 class="text-xs sm:text-sm font-display font-extrabold text-slate-900 truncate">
                ${phaseObj.name}: ${phaseObj.title}
              </h3>
              <p class="text-[11px] text-slate-500 truncate">${phaseObj.desc}</p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-500 shrink-0">
            <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-emerald-500"></span>Qua ải (${phaseDone}/12)</span>
            <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-indigo-600"></span>Đang chọn</span>
            <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-slate-300"></span>Khóa</span>
          </div>
        </div>

        <!-- 12-Node Responsive Milestone Strip -->
        <div class="flex lg:grid lg:grid-cols-12 gap-2 overflow-x-auto no-scrollbar py-1 px-0.5">
          ${phaseDays.map(d => {
            const isDone = Boolean(this.state.completedRoadmapDays[d.day]);
            const isUnlocked = this.isRoadmapDayUnlocked(d.day);
            const isCurrent = this.state.activeRoadmapDay === d.day;
            const bestScore = Math.max(
              Number((this.state.roadmapBestScores || {})[d.day]) || 0,
              Number((this.state.audioBestScores || {})[d.day]) || 0
            );
            const hasVideo = Boolean(d.videoLecture);
            const shortTitle = d.isPlaceholder
              ? `Đang cập nhật tài liệu Ngày ${d.day}`
              : (this.formatReadableTitle ? this.formatReadableTitle(d.title) : d.title);

            let nodeCls = "is-locked bg-slate-50 border-slate-200/90 text-slate-400 cursor-not-allowed";
            let statusIcon = '<i class="fa-solid fa-lock text-[9px] text-slate-300"></i>';

            if (isUnlocked) {
              nodeCls = d.isPlaceholder
                ? "bg-white border-dashed border-slate-300 text-slate-600 hover:border-indigo-400 cursor-pointer"
                : "bg-white border-indigo-200/90 text-slate-800 hover:border-indigo-400 cursor-pointer";
              statusIcon = '<span class="w-2 h-2 rounded-full bg-indigo-400"></span>';
            }
            if (isDone) {
              nodeCls = "bg-emerald-50/80 border-emerald-300 text-emerald-950 hover:border-emerald-500 cursor-pointer";
              statusIcon = '<i class="fa-solid fa-circle-check text-[11px] text-emerald-600"></i>';
            }
            if (isCurrent) {
              nodeCls = "is-active bg-indigo-600 border-indigo-600 text-white cursor-pointer ring-2 ring-indigo-500/30 ring-offset-1";
              statusIcon = '<span class="w-2 h-2 rounded-full bg-amber-300 animate-pulse"></span>';
            }

            return `
              <button
                type="button"
                onclick="App.selectRoadmapDay(${d.day})"
                title="Ngày ${d.day}: ${this.escapeRmHtml(shortTitle)}"
                class="rm48-day-node shrink-0 w-[68px] lg:w-auto rounded-2xl border p-2.5 flex flex-col items-center justify-between gap-1.5 text-center ${nodeCls}"
              >
                <div class="w-full flex items-center justify-between gap-1">
                  <span class="text-[9px] font-bold uppercase tracking-wider ${isCurrent ? "text-indigo-200" : "opacity-65"}">N.${String(d.day).padStart(2, "0")}</span>
                  ${statusIcon}
                </div>

                <div class="text-base sm:text-lg font-display font-extrabold leading-none tracking-tight">
                  ${String(d.day).padStart(2, "0")}
                </div>

                <div class="h-4 flex items-center justify-center">
                  ${hasVideo ? `
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-extrabold ${
                      isCurrent ? "bg-rose-400/25 text-amber-200" : "bg-rose-50 text-rose-600 border border-rose-200/80"
                    }">🎬 Video</span>
                  ` : isDone ? `
                    <span class="font-mono text-[10px] font-extrabold ${isCurrent ? "text-emerald-200" : "text-emerald-700"}">${bestScore || 100}%</span>
                  ` : isUnlocked ? `
                    <span class="text-[9px] font-semibold ${isCurrent ? "text-indigo-100" : "text-indigo-600"}">${d.isPlaceholder ? "Chờ" : "Mở"}</span>
                  ` : `
                    <span class="text-[9px] text-slate-400">Khóa</span>
                  `}
                </div>
              </button>
            `;
          }).join("")}
        </div>
      </section>
    `;
  },

  // ==========================================================================
  // COMPONENT 2: STUDIO VIDEO BÀI GIẢNG & PDF SONG SONG (SPLIT-VIEW)
  // ==========================================================================
  selectRoadmapPdfDoc(docId) {
    if (this.state.activeRoadmapPdfDocId === docId) {
      this.state.activeRoadmapPdfDocId = null;
      this.state.roadmapVideoSplitView = false;
    } else {
      this.state.activeRoadmapPdfDocId = docId;
    }
    this.renderRoadmapKeepScroll();
  },

  selectRoadmapAudioTrack(trackId) {
    if (this.state.activeRoadmapAudioTrackId === trackId) {
      this.state.activeRoadmapAudioTrackId = null;
    } else {
      this.state.activeRoadmapAudioTrackId = trackId;
    }
    this.renderRoadmapKeepScroll();
  },

  renderRoadmapDriveAudioPanel(currentDayObj, isExamContext = false) {
    const tracks = currentDayObj?.videoLecture?.audioTracks || [];
    if (!tracks.length) return "";
    const activeTrack =
      tracks.find(t => t.id === this.state.activeRoadmapAudioTrackId) ||
      (isExamContext ? tracks[0] : null);

    return `
      <div class="rounded-2xl border ${isExamContext ? "border-cyan-300 bg-cyan-50/70" : "border-indigo-200/80 bg-indigo-50/40"} p-3.5 sm:p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="w-7 h-7 rounded-lg ${isExamContext ? "bg-cyan-600" : "bg-indigo-600"} text-white flex items-center justify-center text-xs shrink-0">
              <i class="fa-solid fa-headphones"></i>
            </span>
            <div>
              <span class="text-xs font-extrabold text-slate-900 block">
                Audio Bài Nghe Gốc Kèm Đề Thi (${tracks.length} file nghe)
              </span>
              <span class="text-[11px] text-slate-500">
                Chọn từng file nghe tương ứng với câu hỏi để phát trực tiếp hoặc mở trên Google Drive
              </span>
            </div>
          </div>
          ${currentDayObj?.videoLecture?.examFolderUrl ? `
            <a
              href="${currentDayObj.videoLecture.examFolderUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="text-xs font-bold text-indigo-700 hover:underline shrink-0"
            >
              Mở thư mục Audio gốc ↗
            </a>
          ` : ""}
        </div>

        <div class="flex flex-wrap gap-1.5">
          ${tracks.map((tr, idx) => {
            const isSel = activeTrack && activeTrack.id === tr.id;
            return `
              <button
                type="button"
                onclick="App.selectRoadmapAudioTrack('${tr.id}')"
                class="px-3 py-1.5 rounded-xl border text-xs font-bold transition inline-flex items-center gap-1.5 ${
                  isSel
                    ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                    : "bg-white hover:bg-indigo-50 border-slate-200 hover:border-indigo-300 text-slate-700"
                }"
              >
                <i class="fa-solid ${isSel ? "fa-circle-play text-cyan-300" : "fa-volume-high text-indigo-600"} text-[11px]"></i>
                <span>${this.escapeRmHtml(tr.label || tr.name || `Audio ${idx + 1}`)}</span>
              </button>
            `;
          }).join("")}
        </div>

        ${activeTrack ? `
          <div class="rounded-xl overflow-hidden border border-slate-300 bg-slate-950 shadow-sm">
            <div class="px-3 py-1.5 bg-slate-900 text-white flex items-center justify-between gap-2 text-xs">
              <span class="font-bold truncate">
                <i class="fa-solid fa-music text-cyan-400 mr-1.5"></i>Đang chọn: ${this.escapeRmHtml(activeTrack.label || activeTrack.name)}
              </span>
              <a
                href="${activeTrack.viewUrl || `https://drive.google.com/file/d/${activeTrack.id}/view?usp=sharing`}"
                target="_blank"
                rel="noopener noreferrer"
                class="text-cyan-300 hover:underline font-bold shrink-0"
              >
                Mở tab riêng ↗
              </a>
            </div>
            <iframe
              src="${activeTrack.embedUrl || `https://drive.google.com/file/d/${activeTrack.id}/preview`}"
              title="${this.escapeRmHtml(activeTrack.label || activeTrack.name)}"
              class="w-full h-24 sm:h-28 border-0 bg-slate-950"
              allow="autoplay; encrypted-media"
            ></iframe>
          </div>
        ` : ""}
      </div>
    `;
  },

  toggleRoadmapVideoSplitView() {
    const dayObj = (window.Roadmap48Data?.days || []).find(d => d.day === this.state.activeRoadmapDay);
    const docs = dayObj?.videoLecture?.documents || [];
    this.state.roadmapVideoSplitView = !this.state.roadmapVideoSplitView;
    if (this.state.roadmapVideoSplitView && !this.state.activeRoadmapPdfDocId && docs.length) {
      this.state.activeRoadmapPdfDocId = docs[0].id;
    }
    this.renderRoadmapKeepScroll();
  },

  renderRoadmapDayVideoLecture(currentDayObj) {
    const vid = currentDayObj.videoLecture;
    if (!vid) return "";
    const docs = Array.isArray(vid.documents) && vid.documents.length
      ? vid.documents
      : (vid.pdfEmbedUrl ? [{ id: "default_pdf", badge: "Tài liệu PDF", title: vid.pdfTitle || "Tài liệu PDF đi kèm", embedUrl: vid.pdfEmbedUrl, viewUrl: vid.pdfViewUrl }] : []);
    const activeDoc = docs.find(d => d.id === this.state.activeRoadmapPdfDocId) || null;
    const isSplit = Boolean(this.state.roadmapVideoSplitView && activeDoc);

    return `
      <div class="academic-card overflow-hidden">
        <!-- Studio Top Bar -->
        <div class="p-4 sm:p-5 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-start gap-3 min-w-0">
            <span class="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center text-sm shadow-md shrink-0">
              <i class="fa-solid fa-play"></i>
            </span>
            <div class="min-w-0">
              <span class="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-300 block">
                PHÒNG BÀI GIẢNG VIDEO & HỌC LIỆU GỐC
              </span>
              <h4 class="text-sm sm:text-base font-display font-extrabold text-white truncate mt-0.5">${vid.title}</h4>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            ${docs.length ? `
              <button
                type="button"
                onclick="App.toggleRoadmapVideoSplitView()"
                class="hidden xl:inline-flex px-3 py-1.5 rounded-xl border text-xs font-bold transition items-center gap-1.5 ${
                  isSplit
                    ? "bg-cyan-400 border-cyan-300 text-slate-950 shadow-sm"
                    : "bg-white/10 hover:bg-white/20 border-white/15 text-slate-200"
                }"
                title="Đặt Video bên trái và Tài liệu PDF bên phải để vừa xem giảng vừa đọc bài"
              >
                <i class="fa-solid fa-table-columns text-[11px]"></i>
                <span>${isSplit ? "Đang bật Song song" : "Xem Video + PDF song song"}</span>
              </button>
            ` : ""}
            <a
              href="${vid.viewUrl || vid.folderUrl || "#"}"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition inline-flex items-center gap-1.5"
              title="Mở video trực tiếp trên Google Drive nếu trình duyệt chặn cookie bên thứ 3"
            >
              <i class="fa-brands fa-google-drive text-emerald-400"></i>
              <span>Mở trên Drive</span>
            </a>
          </div>
        </div>

        <div class="p-4 sm:p-5 space-y-4">
          <!-- PDF Document Selector Strip -->
          ${docs.length ? `
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mr-1">
                  <i class="fa-solid fa-paperclip mr-1"></i>Học liệu đính kèm:
                </span>
                ${docs.map(docItem => {
                  const isOpen = activeDoc && activeDoc.id === docItem.id;
                  return `
                    <button
                      type="button"
                      onclick="App.selectRoadmapPdfDoc('${docItem.id}')"
                      class="px-3 py-1.5 rounded-xl border text-xs font-bold transition inline-flex items-center gap-1.5 ${
                        isOpen
                          ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                          : "bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 border-slate-200 text-slate-700"
                      }"
                    >
                      <i class="fa-solid fa-file-pdf ${isOpen ? "text-amber-300" : "text-rose-500"}"></i>
                      <span>${docItem.badge}</span>
                    </button>
                  `;
                }).join("")}
              </div>

              ${activeDoc ? `
                <div class="flex items-center gap-3 text-xs shrink-0">
                  <a
                    href="${activeDoc.viewUrl || activeDoc.embedUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-bold text-indigo-600 hover:underline"
                  >
                    Mở tab mới <i class="fa-solid fa-arrow-up-right-from-square text-[10px] ml-0.5"></i>
                  </a>
                  <button type="button" onclick="App.selectRoadmapPdfDoc('${activeDoc.id}')" class="font-bold text-slate-400 hover:text-rose-600">
                    Đóng PDF ✕
                  </button>
                </div>
              ` : ""}
            </div>
          ` : ""}

          <!-- Cinema Player / Split-Screen Grid -->
          <div class="grid grid-cols-1 ${isSplit ? "xl:grid-cols-12" : ""} gap-4 items-start">
            <div class="${isSplit ? "xl:col-span-7" : ""} space-y-2">
              <div class="relative w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-lg" style="aspect-ratio: 16 / 9;">
                <iframe
                  src="${vid.embedUrl}"
                  title="${vid.title}"
                  class="w-full h-full border-0"
                  allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                  allowfullscreen
                  loading="lazy"
                ></iframe>
              </div>
              <p class="text-[11px] text-slate-500 flex items-center justify-between gap-2 px-1">
                <span><i class="fa-solid fa-lightbulb text-amber-500 mr-1"></i>Nếu trình duyệt ẩn danh chặn phát khung nhúng, hãy bấm <strong>Mở trên Drive</strong> ở góc phải.</span>
                ${vid.examFolderUrl ? `<a href="${vid.examFolderUrl}" target="_blank" rel="noopener noreferrer" class="font-bold text-indigo-600 hover:underline shrink-0">Folder Đề gốc ↗</a>` : ""}
              </p>
            </div>

            ${activeDoc ? `
              <div class="${isSplit ? "xl:col-span-5" : ""} rounded-2xl overflow-hidden border-2 border-indigo-200 bg-slate-100 shadow-sm">
                <div class="px-3.5 py-2 bg-indigo-50 border-b border-indigo-100 flex items-center justify-between gap-2">
                  <span class="text-xs font-extrabold text-indigo-950 truncate">
                    <i class="fa-solid fa-file-pdf text-rose-500 mr-1.5"></i>${activeDoc.title}
                  </span>
                </div>
                <div class="w-full ${isSplit ? "h-[420px]" : "h-[560px]"} bg-white">
                  <iframe
                    src="${activeDoc.embedUrl}"
                    title="${activeDoc.title}"
                    class="w-full h-full border-0"
                    loading="lazy"
                  ></iframe>
                </div>
              </div>
            ` : ""}
          </div>

          ${this.renderRoadmapDriveAudioPanel(currentDayObj, false)}
        </div>

        <div class="px-5 py-3.5 bg-slate-50/80 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs text-slate-500 font-medium">Đã nắm ý chính từ Video bài giảng?</span>
          <button
            type="button"
            onclick="App.switchRoadmapSubTab('vocab_parts')"
            class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition inline-flex items-center gap-1.5"
          >
            <span>Tiếp tục Bước 1: Từ vựng (${(currentDayObj.vocab || []).length} từ)</span>
            <i class="fa-solid fa-arrow-right text-[10px]"></i>
          </button>
        </div>
      </div>
    `;
  },

  // ==========================================================================
  // COMPONENT 3: PHÒNG TỪ VỰNG THÔNG MINH (CHẾ ĐỘ DÒ NGHĨA + NẠP SRS 1 CHẠM)
  // ==========================================================================
  renderRoadmapDayVocabParts(currentDayObj) {
    if (currentDayObj.isPlaceholder) {
      return `
        <div class="academic-card p-10 text-center space-y-3 border-dashed border-2 border-slate-200">
          <div class="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center mx-auto text-lg">
            <i class="fa-regular fa-folder-open"></i>
          </div>
          <h4 class="font-display font-extrabold text-base text-slate-900">Học liệu Ngày ${currentDayObj.day} đang được cập nhật</h4>
          <p class="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            Nội dung từ vựng, ngữ pháp, video bài giảng và đề sát hạch của Ngày ${currentDayObj.day} sẽ sớm được nạp vào hệ thống.
          </p>
        </div>
      `;
    }

    const groups = [...new Set(currentDayObj.vocab.map(v => v.group || `Từ vựng Ngày ${currentDayObj.day}`))];
    const activeIdx = Math.min(this.state.activeDayVocabPartIdx, Math.max(0, groups.length - 1));
    const activeGroupName = groups[activeIdx] || `Từ vựng Ngày ${currentDayObj.day}`;
    const searchQ = String(this.state.roadmapVocabSearch || "").trim().toLowerCase();
    const maskMeaning = Boolean(this.state.roadmapMaskMeaning);
    const peekMap = this.state.roadmapPeekedVocabIds || {};

    const groupItems = currentDayObj.vocab.filter(v => (v.group || `Từ vựng Ngày ${currentDayObj.day}`) === activeGroupName);
    const activeItems = searchQ
      ? currentDayObj.vocab.filter(v =>
          String(v.word || "").toLowerCase().includes(searchQ) ||
          String(v.meaning || "").toLowerCase().includes(searchQ)
        )
      : groupItems;

    const allGroupInSrs = groupItems.length > 0 && groupItems.every(v => this.isWordInSrs?.(v.word));

    return `
      <div class="academic-card overflow-hidden">
        <!-- Vocab Toolbar -->
        <div class="p-4 sm:p-5 bg-slate-50/70 border-b border-slate-100 space-y-3.5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-600 block">
                Bước 1 • Từ vựng trọng tâm & Phát âm chuẩn IPA
              </span>
              <h4 class="text-sm sm:text-base font-display font-extrabold text-slate-900 mt-0.5">
                ${searchQ ? `Kết quả tìm kiếm (${activeItems.length} từ)` : `${activeGroupName}`}
              </h4>
            </div>

            <!-- Senior Study Tools -->
            <div class="flex flex-wrap items-center gap-1.5 shrink-0">
              <button
                type="button"
                onclick="App.toggleRoadmapVocabMask()"
                class="px-3 py-1.5 rounded-xl border text-xs font-bold transition inline-flex items-center gap-1.5 ${
                  maskMeaning
                    ? "bg-amber-500 border-amber-500 text-slate-950 shadow-sm"
                    : "bg-white hover:bg-slate-100 border-slate-200 text-slate-700"
                }"
                title="Làm mờ nghĩa tiếng Việt để tự nhẩm nhớ nghĩa trước khi chạm/di chuột xem"
              >
                <i class="fa-solid ${maskMeaning ? "fa-eye-slash" : "fa-eye"} text-[11px]"></i>
                <span>${maskMeaning ? "Đang che nghĩa" : "Tự dò nghĩa"}</span>
              </button>

              <button
                type="button"
                onclick="App.speakGroupVocabSequence(${currentDayObj.day}, ${activeIdx})"
                class="px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 text-xs font-bold transition inline-flex items-center gap-1.5"
                title="Nghe đọc mẫu liên tiếp cả nhóm từ"
              >
                <i class="fa-solid fa-headphones text-[11px] text-indigo-600"></i>
                <span class="hidden sm:inline">Nghe cả nhóm</span>
              </button>

              <button
                type="button"
                onclick="App.addGroupVocabToSrs(${currentDayObj.day}, ${activeIdx})"
                class="px-3 py-1.5 rounded-xl border text-xs font-bold transition inline-flex items-center gap-1.5 ${
                  allGroupInSrs
                    ? "bg-violet-50 border-violet-200 text-violet-700"
                    : "bg-white hover:bg-violet-50 border-slate-200 hover:border-violet-300 text-violet-700"
                }"
                title="Lưu toàn bộ từ trong nhóm này vào bộ thẻ Flashcard Nhớ Lâu"
              >
                <i class="fa-solid ${allGroupInSrs ? "fa-check" : "fa-bolt-lightning"} text-[11px]"></i>
                <span>${allGroupInSrs ? "Đã lưu SRS" : "+ Lưu nhóm SRS"}</span>
              </button>

              <button
                type="button"
                onclick="App.practiceSpecificVocabPart(${currentDayObj.day}, ${activeIdx})"
                class="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition inline-flex items-center gap-1.5"
              >
                <i class="fa-solid fa-keyboard text-[11px]"></i>
                <span>Luyện gõ</span>
              </button>
            </div>
          </div>

          <!-- Group Pills + Search Input -->
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            ${groups.length > 1 ? `
              <div class="flex flex-wrap gap-1.5">
                ${groups.map((gName, idx) => {
                  const count = currentDayObj.vocab.filter(v => (v.group || `Từ vựng Ngày ${currentDayObj.day}`) === gName).length;
                  const isCurrent = !searchQ && idx === activeIdx;
                  return `
                    <button
                      type="button"
                      onclick="App.selectDayVocabPart(${idx})"
                      class="px-3 py-1.5 rounded-xl border text-xs transition inline-flex items-center gap-1.5 ${
                        isCurrent
                          ? "bg-slate-900 text-white border-slate-900 font-bold shadow-sm"
                          : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300 font-semibold"
                      }"
                    >
                      <span>${gName}</span>
                      <span class="text-[10px] font-mono px-1.5 py-0.2 rounded-full ${isCurrent ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"}">${count}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            ` : "<div></div>"}

            <div class="relative sm:w-64 shrink-0">
              <i class="fa-solid fa-magnifying-glass text-xs text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
              <input
                id="roadmapVocabSearchInput"
                type="text"
                placeholder="Tìm từ trong Ngày ${currentDayObj.day}..."
                value="${(this.state.roadmapVocabSearch || "").replace(/"/g, "&quot;")}"
                oninput="App.onRoadmapVocabSearch(this.value)"
                class="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white border border-slate-200 focus:border-indigo-500 focus:outline-none text-xs text-slate-800 placeholder-slate-400"
              />
            </div>
          </div>
        </div>

        ${maskMeaning ? `
          <div class="px-5 py-2 bg-amber-50 border-b border-amber-200/70 text-[11px] text-amber-900 font-semibold flex items-center gap-2">
            <i class="fa-solid fa-hand-pointer text-amber-600"></i>
            <span>Chế độ Tự dò nghĩa đang bật: Hãy tự đọc to từ tiếng Anh và nhẩm nghĩa, sau đó di chuột hoặc chạm vào thẻ để kiểm tra!</span>
          </div>
        ` : ""}

        <!-- Vocabulary Cards Grid -->
        <div class="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-3">
          ${activeItems.length === 0 ? `
            <div class="md:col-span-2 py-8 text-center text-xs text-slate-500">
              Không tìm thấy từ vựng nào khớp với từ khóa của bạn.
            </div>
          ` : activeItems.map((v, i) => {
            const inSrs = this.isWordInSrs ? this.isWordInSrs(v.word) : false;
            const cleanSpeakWord = String(v.word || "").replace(/\s*\([^)]*\)/g, "").trim();
            const safeWord = cleanSpeakWord.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
            const safeRawWord = String(v.word || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
            const safeIpa = String(v.ipa || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
            const safeMeaning = String(v.meaning || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
            const isPeeking = Boolean(peekMap[v.id]);

            return `
              <div
                onclick="App.togglePeekRoadmapVocab(${v.id})"
                class="rm48-vocab-card ${isPeeking ? "is-peeking" : ""} p-3.5 rounded-2xl border border-slate-200/90 bg-white hover:border-indigo-300 hover:shadow-sm transition flex items-center justify-between gap-3 ${maskMeaning ? "cursor-pointer" : ""}"
              >
                <div class="flex items-start gap-3 min-w-0">
                  <span class="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-700 font-mono font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">${i + 1}</span>
                  <div class="min-w-0">
                    <div class="flex flex-wrap items-baseline gap-2">
                      <span class="font-display font-extrabold text-slate-900 text-sm sm:text-[15px]">${v.word}</span>
                      ${v.ipa ? `<span class="font-mono text-xs text-indigo-600 font-medium">${v.ipa}</span>` : ""}
                    </div>
                    <p class="text-xs text-slate-600 mt-0.5 leading-relaxed ${maskMeaning ? "rm48-vocab-masked" : ""}">${v.meaning}</p>
                  </div>
                </div>

                <div class="flex items-center gap-1 shrink-0" onclick="event.stopPropagation()">
                  <button
                    type="button"
                    onclick="AudioEngine.speak('${safeWord}', 1.0)"
                    class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-700 text-xs flex items-center justify-center transition"
                    title="Nghe phát âm chuẩn 1.0x"
                  >
                    <i class="fa-solid fa-volume-high"></i>
                  </button>
                  <button
                    type="button"
                    onclick="AudioEngine.speak('${safeWord}', 0.65)"
                    class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-500 text-[10px] font-mono font-extrabold flex items-center justify-center transition"
                    title="Nghe chậm 0.65x"
                  >
                    .7x
                  </button>
                  <button
                    type="button"
                    onclick="App.toggleWordInSrs('${safeRawWord}', '${safeIpa}', '${safeMeaning}', 'Ngày ${currentDayObj.day}')"
                    class="w-8 h-8 rounded-xl border ${inSrs ? "bg-violet-50 border-violet-300 text-violet-600" : "bg-white border-slate-200 text-slate-400 hover:text-violet-600"} text-xs flex items-center justify-center transition"
                    title="${inSrs ? "Đã lưu trong Flashcard" : "Lưu vào Flashcard"}"
                  >
                    <i class="${inSrs ? "fa-solid" : "fa-regular"} fa-bookmark"></i>
                  </button>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="px-5 py-3.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            type="button"
            onclick="App.selectDayVocabPart(${Math.max(0, activeIdx - 1)})"
            ${activeIdx === 0 ? "disabled" : ""}
            class="px-3.5 py-2 rounded-xl bg-white border border-slate-200 disabled:opacity-40 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            <i class="fa-solid fa-arrow-left mr-1"></i> Nhóm trước
          </button>
          <span class="text-xs font-mono font-semibold text-slate-500">Nhóm ${activeIdx + 1}/${Math.max(1, groups.length)} • Tổng ${currentDayObj.vocab.length} từ</span>
          ${activeIdx < groups.length - 1 ? `
            <button type="button" onclick="App.selectDayVocabPart(${activeIdx + 1})" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold transition">
              Nhóm tiếp <i class="fa-solid fa-arrow-right ml-1"></i>
            </button>
          ` : `
            <button type="button" onclick="App.switchRoadmapSubTab('grammar_parts')" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition">
              Sang Bước 2: Ngữ pháp <i class="fa-solid fa-arrow-right ml-1"></i>
            </button>
          `}
        </div>
      </div>
    `;
  },

  // ==========================================================================
  // COMPONENT 4: PHÒNG NGỮ PHÁP & VẬN DỤNG TẠI CHỖ (CÓ LOA VÍ DỤ & CHẤM RIÊNG)
  // ==========================================================================
  renderRoadmapDayGrammarParts(currentDayObj) {
    const sections = currentDayObj.grammarSections || [];
    if (!sections.length) {
      return `
        <div class="academic-card p-8 text-center text-xs text-slate-600 leading-relaxed">
          ${currentDayObj.theory}
        </div>
      `;
    }

    const activeGIdx = Math.min(this.state.activeDayGrammarPartIdx, sections.length - 1);
    const activeSec = sections[activeGIdx];
    const checkKey = this.getGrammarSectionCheckKey(currentDayObj.day, activeSec.id);
    const isInlineChecked = Boolean(
      (this.state.inlineGrammarChecked || {})[checkKey] ||
      (this.state.inlineGrammarChecked || {})[currentDayObj.day]
    );
    const quizItems = (currentDayObj.assessment && activeSec.quizKey) ? (currentDayObj.assessment[activeSec.quizKey] || []) : [];
    const isInputQuiz = quizItems.length > 0 && quizItems[0].prompt !== undefined;

    let inlineCorrect = 0;
    if (quizItems.length > 0) {
      quizItems.forEach(q => {
        if (isInputQuiz) {
          if (this.isGatekeeperInputCorrect(q, this.state.roadmapTestInputs[q.id] || "")) inlineCorrect++;
        } else if (this.state.roadmapTestChoices[q.id] === q.correct) {
          inlineCorrect++;
        }
      });
    }

    return `
      <div class="academic-card overflow-hidden">
        <!-- Grammar Section Header & Tabs -->
        <div class="p-4 sm:p-5 bg-slate-50/70 border-b border-slate-100 space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-600 block">
                Bước 2 • Lý thuyết Ngữ pháp & Bài tập áp dụng ngay
              </span>
              <h4 class="text-sm sm:text-base font-display font-extrabold text-slate-900 mt-0.5">${activeSec.title}</h4>
            </div>
            <span class="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/80 shrink-0">
              Phần ${activeGIdx + 1}/${sections.length}
            </span>
          </div>

          ${sections.length > 1 ? `
            <div class="flex flex-wrap gap-1.5">
              ${sections.map((sec, idx) => {
                const secChecked = Boolean((this.state.inlineGrammarChecked || {})[this.getGrammarSectionCheckKey(currentDayObj.day, sec.id)]);
                const isCur = idx === activeGIdx;
                return `
                  <button
                    type="button"
                    onclick="App.selectDayGrammarPart(${idx})"
                    class="px-3 py-1.5 rounded-xl border text-left text-xs transition inline-flex items-center gap-1.5 ${
                      isCur
                        ? "bg-emerald-600 text-white border-emerald-600 shadow-sm font-bold"
                        : "bg-white text-slate-700 border-slate-200 hover:border-emerald-300 font-semibold"
                    }"
                  >
                    <span>${sec.shortTab || sec.title}</span>
                    ${secChecked ? `<i class="fa-solid fa-circle-check text-[10px] ${isCur ? "text-emerald-200" : "text-emerald-500"}"></i>` : ""}
                  </button>
                `;
              }).join("")}
            </div>
          ` : ""}
        </div>

        <div class="p-4 sm:p-6 space-y-5">
          <!-- Rules Cards -->
          <div class="rounded-2xl bg-slate-50/90 border border-slate-200/90 p-4 sm:p-5 space-y-3">
            <h5 class="text-xs font-extrabold uppercase tracking-wider text-slate-600 flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-[10px]">
                <i class="fa-solid fa-graduation-cap"></i>
              </span>
              <span>Quy tắc & Công thức cần nhớ</span>
            </h5>
            <div class="space-y-2">
              ${activeSec.rules.map((r, rIdx) => `
                <div class="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200/70 text-xs sm:text-[13.5px] text-slate-800 leading-relaxed">
                  <span class="w-5 h-5 rounded-md bg-indigo-50 text-indigo-700 font-mono font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">${rIdx + 1}</span>
                  <p class="flex-1">${r}</p>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Interactive Speakable Examples -->
          <div class="rounded-2xl bg-indigo-50/50 border border-indigo-100 p-4 sm:p-5 space-y-2.5">
            <span class="text-xs font-extrabold uppercase tracking-wider text-indigo-800 flex items-center gap-2">
              <i class="fa-regular fa-comment-dots text-indigo-600"></i>
              <span>Ví dụ minh họa (Bấm loa để nghe phát âm câu)</span>
            </span>
            <div class="space-y-2">
              ${activeSec.examples.map(ex => {
                const speakEn = this.extractSpeakableEnglish(ex);
                return `
                  <div class="flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-white/90 border border-indigo-100/80">
                    <p class="text-xs sm:text-[13px] font-medium text-slate-900 leading-relaxed">${ex}</p>
                    ${speakEn ? `
                      <button
                        type="button"
                        onclick='AudioEngine.speak(${JSON.stringify(speakEn)}, 0.95)'
                        class="w-7 h-7 rounded-lg bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white text-xs flex items-center justify-center shrink-0 transition"
                        title="Nghe đọc câu ví dụ"
                      >
                        <i class="fa-solid fa-volume-high text-[11px]"></i>
                      </button>
                    ` : ""}
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <!-- Inline Practice Quiz -->
          ${quizItems.length > 0 ? `
            <div class="pt-4 border-t border-slate-100 space-y-3.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <h5 class="text-xs font-extrabold uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
                    <i class="fa-solid fa-pen-clip"></i>
                    <span>Bài tập vận dụng tại chỗ (${quizItems.length} câu)</span>
                  </h5>
                  ${isInlineChecked ? `
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                      inlineCorrect === quizItems.length
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-900"
                    }">Đúng ${inlineCorrect}/${quizItems.length}</span>
                  ` : ""}
                </div>

                <div class="flex items-center gap-2">
                  ${isInlineChecked ? `
                    <button
                      type="button"
                      onclick="App.resetInlineGrammarQuiz(${currentDayObj.day}, '${activeSec.id}', '${activeSec.quizKey}')"
                      class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                    >
                      <i class="fa-solid fa-rotate-left mr-1"></i>Làm lại
                    </button>
                  ` : ""}
                  <button
                    type="button"
                    onclick="App.checkInlineGrammarQuiz(${currentDayObj.day}, '${activeSec.id}')"
                    class="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition"
                  >
                    <i class="fa-solid fa-check-double mr-1"></i>Kiểm tra đáp án
                  </button>
                </div>
              </div>

              ${isInputQuiz ? `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${quizItems.map(q => {
                    const userVal = this.state.roadmapTestInputs[q.id] || "";
                    const isOk = this.isGatekeeperInputCorrect(q, userVal);
                    return `
                      <div class="p-3.5 rounded-2xl bg-slate-50/80 border-2 ${isInlineChecked ? (isOk ? "border-emerald-400 bg-emerald-50/30" : "border-rose-300 bg-rose-50/30") : "border-slate-200/90"} space-y-2">
                        <div class="flex justify-between gap-2 text-xs">
                          <strong class="text-slate-900">${q.prompt}</strong>
                          <span class="text-slate-400 shrink-0">${q.hint || ""}</span>
                        </div>
                        <input
                          type="text"
                          placeholder="Nhập đáp án tiếng Anh..."
                          value="${userVal.replace(/"/g, "&quot;")}"
                          oninput="App.onRoadmapTestInput('${q.id}', this.value)"
                          class="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 focus:border-indigo-500 focus:outline-none text-xs font-semibold"
                        />
                        ${isInlineChecked ? `<p class="text-xs font-bold ${isOk ? "text-emerald-700" : "text-rose-600"}">${isOk ? `✓ Chính xác (${q.answer})` : `✗ Đáp án chuẩn: ${q.answer}`}</p>` : ""}
                      </div>
                    `;
                  }).join("")}
                </div>
              ` : `
                <div class="space-y-2.5">
                  ${quizItems.map(q => this.renderAssessmentMcqItem(q, isInlineChecked)).join("")}
                </div>
              `}
            </div>
          ` : ""}
        </div>

        <div class="px-5 py-3.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            type="button"
            onclick="App.selectDayGrammarPart(${Math.max(0, activeGIdx - 1)})"
            ${activeGIdx === 0 ? "disabled" : ""}
            class="px-3.5 py-2 rounded-xl bg-white border border-slate-200 disabled:opacity-40 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            <i class="fa-solid fa-arrow-left mr-1"></i> Chủ điểm trước
          </button>
          ${activeGIdx < sections.length - 1 ? `
            <button type="button" onclick="App.selectDayGrammarPart(${activeGIdx + 1})" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition">
              Tiếp theo: ${sections[activeGIdx + 1].shortTab} <i class="fa-solid fa-arrow-right ml-1"></i>
            </button>
          ` : `
            <button type="button" onclick="App.switchRoadmapSubTab('typing')" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition">
              Sang Bước 3: Luyện gõ <i class="fa-solid fa-arrow-right ml-1"></i>
            </button>
          `}
        </div>
      </div>
    `;
  },

  // ==========================================================================
  // COMPONENT 5: PHÒNG THI SÁT HẠCH QUA NGÀY (WRITTEN & AUDIO + MOBILE BAR)
  // ==========================================================================
  renderListeningSpeakingExamView(currentDayObj) {
    const dayNum = currentDayObj.day;
    const examSet = this.ensureAudioExamData(currentDayObj);
    const isSubmitted = Boolean(this.state.audioExamSubmitted[dayNum]);
    const scoreInfo = this.calculateAudioExamScore(dayNum);
    const passed80 = scoreInfo.percent >= 80;
    const neededMore = Math.max(0, scoreInfo.minRequired - scoreInfo.correct);

    return `
      <div class="space-y-6 pb-16 lg:pb-0">
        <!-- Dark Exam Header -->
        <div class="rounded-3xl bg-slate-900 text-white p-5 sm:p-6 shadow-xl border border-slate-800 space-y-4">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div class="space-y-1.5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-md bg-cyan-400 text-slate-950 font-mono font-extrabold text-[11px] uppercase">
                  <i class="fa-solid fa-headphones-simple mr-1"></i> LISTENING & SPEAKING • NGÀY ${dayNum}
                </span>
                <span class="px-2.5 py-0.5 rounded-md bg-white/10 text-amber-300 font-mono text-xs font-semibold">
                  Điều kiện qua ải: ≥ 80% (${scoreInfo.minRequired}/${scoreInfo.total} câu)
                </span>
              </div>
              <h3 class="text-lg sm:text-xl font-display font-extrabold text-white">
                Phòng Kiểm Tra Nghe & Nói AI — Ngày ${dayNum}
              </h3>
              <p class="text-xs text-slate-300">
                5 câu Nghe phản xạ • 5 câu Nghe chép chính tả • 5 câu Thu âm chấm phát âm AI
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onclick="App.closeGatekeeperExam()"
                class="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition whitespace-nowrap"
              >
                <i class="fa-solid fa-arrow-left mr-1"></i> Quay lại bài học
              </button>
              <button
                type="button"
                onclick="App.resetAudioExam(${dayNum})"
                class="px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-bold transition whitespace-nowrap"
              >
                <i class="fa-solid fa-rotate-left mr-1"></i> Trộn đề mới
              </button>
            </div>
          </div>

          <div class="pt-3 border-t border-slate-800 flex flex-wrap gap-2">
            <button
              type="button"
              onclick="App.switchExamMode('WRITTEN')"
              class="px-4 py-2 rounded-xl text-xs font-extrabold transition flex items-center gap-2 bg-slate-800 text-slate-300 hover:bg-slate-700"
            >
              <i class="fa-solid fa-file-pen"></i> 1. Đề Thi Đọc & Viết (PDF)
            </button>
            <button
              type="button"
              onclick="App.switchExamMode('AUDIO')"
              class="px-4 py-2 rounded-xl text-xs font-extrabold transition flex items-center gap-2 bg-cyan-400 text-slate-950 shadow-md"
            >
              <i class="fa-solid fa-microphone-lines"></i> 2. Đề Kiểm Tra Nghe & Nói AI (15 câu)
            </button>
          </div>
        </div>

        ${isSubmitted ? `
          <div class="academic-card p-6 ${passed80 ? "bg-gradient-to-r from-emerald-50 via-white to-cyan-50 border-2 border-emerald-500" : "bg-gradient-to-r from-rose-50 via-white to-amber-50 border-2 border-rose-400"} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
            <div class="flex items-center gap-4">
              <div class="w-16 h-16 rounded-2xl ${passed80 ? "bg-emerald-600" : "bg-rose-600"} text-white flex flex-col items-center justify-center font-mono shadow-md shrink-0">
                <span class="text-lg font-black leading-none">${scoreInfo.percent}%</span>
                <span class="text-[10px] opacity-90 mt-0.5">${scoreInfo.grade10}/10</span>
              </div>
              <div class="space-y-1">
                <span class="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full ${passed80 ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}">
                  <i class="fa-solid ${passed80 ? "fa-award" : "fa-circle-exclamation"}"></i>
                  ${passed80 ? "ĐẠT CHUẨN NGHE & NÓI (PASSED ≥ 80%)" : "CHƯA ĐẠT 80% — HÃY LUYỆN LẠI"}
                </span>
                <h4 class="text-base font-extrabold text-slate-900">
                  Kết quả Nghe & Nói: Đúng ${scoreInfo.correct} / ${scoreInfo.total} câu (${scoreInfo.percent}%)
                </h4>
                <p class="text-xs text-slate-600">
                  ${passed80
                    ? `Chúc mừng! Bạn đã mở khóa thành công Ngày ${dayNum + 1}.`
                    : `Cần đúng thêm ${neededMore} câu nữa để chạm mốc 80% (${scoreInfo.minRequired}/${scoreInfo.total} câu).`}
                </p>
              </div>
            </div>

            ${passed80 && dayNum < 48 ? `
              <button
                type="button"
                onclick="App.selectRoadmapDay(${dayNum + 1})"
                class="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-md whitespace-nowrap transition flex items-center gap-2"
              >
                <i class="fa-solid fa-unlock"></i> Học Tiếp Ngày ${dayNum + 1} <i class="fa-solid fa-arrow-right"></i>
              </button>
            ` : ""}
          </div>
        ` : ""}

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-8 space-y-6">
            <!-- Part I: Listening MCQ -->
            <div class="academic-card p-5 sm:p-6 space-y-4">
              <div class="border-b border-slate-100 pb-3">
                <span class="text-[11px] font-bold uppercase text-blue-600 block">PHẦN I — LISTENING COMPREHENSION (5 CÂU)</span>
                <h4 class="font-extrabold text-sm text-slate-900">Bấm Loa để nghe từ tiếng Anh và chọn nghĩa đúng</h4>
              </div>

              <div class="space-y-4">
                ${examSet.listeningMcq.map(q => {
                  const chosen = this.state.audioExamMcqChoices[q.id];
                  const isOk = chosen === q.correct;
                  const cleanSpeak = String(q.audioText || "").replace(/\s*\([^)]*\)/g, "").trim();
                  return `
                    <div id="audio-q-${q.index}" class="p-4 rounded-2xl bg-slate-50/80 border-2 ${isSubmitted ? (isOk ? "border-emerald-500 bg-emerald-50/20" : "border-rose-400 bg-rose-50/20") : "border-slate-200/80"} space-y-3">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="font-extrabold text-xs sm:text-sm text-slate-900">
                          Câu ${q.index}: Nghe phát âm và chọn nghĩa đúng
                        </span>
                        <div class="flex items-center gap-1.5">
                          <button
                            type="button"
                            onclick='AudioEngine.speak(${JSON.stringify(cleanSpeak)}, 1.0)'
                            class="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition flex items-center gap-1.5"
                          >
                            <i class="fa-solid fa-volume-high"></i> Nghe (1.0x)
                          </button>
                          <button
                            type="button"
                            onclick='AudioEngine.speak(${JSON.stringify(cleanSpeak)}, 0.65)'
                            class="px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold transition"
                          >
                            🐢 .7x
                          </button>
                        </div>
                      </div>

                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        ${q.options.map((opt, optIdx) => {
                          let btnStyle = "bg-white border-slate-200 text-slate-700 hover:border-blue-400";
                          if (!isSubmitted && chosen === optIdx) btnStyle = "bg-blue-600 text-white border-blue-600 font-bold shadow-sm";
                          else if (isSubmitted) {
                            if (optIdx === q.correct) btnStyle = "bg-emerald-100 border-emerald-500 text-emerald-900 font-bold";
                            else if (optIdx === chosen) btnStyle = "bg-rose-100 border-rose-500 text-rose-900 font-semibold";
                          }
                          return `
                            <button
                              type="button"
                              onclick="App.selectAudioExamMcq('${q.id}', ${optIdx})"
                              class="text-left px-4 py-2.5 rounded-xl border text-xs transition ${btnStyle}"
                            >${opt}</button>
                          `;
                        }).join("")}
                      </div>

                      ${isSubmitted ? `
                        <div class="text-xs p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700">
                          <strong class="${isOk ? "text-emerald-600" : "text-rose-600"}">${isOk ? "✓ Chính xác:" : "✗ Đáp án âm thanh:"}</strong>
                          <span class="font-mono font-bold text-blue-700 ml-1">${q.audioText}</span> ${q.ipa} → <strong>${q.meaning}</strong>
                        </div>
                      ` : ""}
                    </div>
                  `;
                }).join("")}
              </div>
            </div>

            <!-- Part II: Audio Dictation -->
            <div class="academic-card p-5 sm:p-6 space-y-4">
              <div class="border-b border-slate-100 pb-3">
                <span class="text-[11px] font-bold uppercase text-indigo-600 block">PHẦN II — AUDIO DICTATION (5 CÂU NGHE CHÉP CHÍNH TẢ)</span>
                <h4 class="font-extrabold text-sm text-slate-900">Nghe âm thanh và gõ lại chính xác từ vựng tiếng Anh</h4>
              </div>

              <div class="space-y-4">
                ${examSet.listeningDictation.map(q => {
                  const userVal = this.state.audioExamDictationInputs[q.id] || "";
                  const isOk = this.normalizeAnswer(userVal) === this.normalizeAnswer(q.answer);
                  const cleanSpeak = String(q.audioText || "").replace(/\s*\([^)]*\)/g, "").trim();
                  return `
                    <div id="audio-q-${q.index}" class="p-4 rounded-2xl bg-slate-50/80 border-2 ${isSubmitted ? (isOk ? "border-emerald-500 bg-emerald-50/20" : "border-rose-400 bg-rose-50/20") : "border-slate-200/80"} space-y-2.5">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span class="font-extrabold text-xs sm:text-sm text-slate-900">Câu ${q.index}: Nghe và gõ lại từ tiếng Anh</span>
                          <span class="text-xs text-slate-500 ml-1.5">(Nghĩa: <strong>${q.meaning}</strong>)</span>
                        </div>
                        <div class="flex items-center gap-1.5">
                          <button
                            type="button"
                            onclick='AudioEngine.speak(${JSON.stringify(cleanSpeak)}, 1.0)'
                            class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
                          >
                            <i class="fa-solid fa-volume-high mr-1"></i> Nghe từ
                          </button>
                          <button
                            type="button"
                            onclick='AudioEngine.speak(${JSON.stringify(cleanSpeak)}, 0.65)'
                            class="px-2.5 py-1.5 rounded-xl bg-white border border-slate-300 text-xs font-bold"
                          >
                            🐢
                          </button>
                        </div>
                      </div>

                      <input
                        type="text"
                        placeholder="Gõ từ tiếng Anh bạn nghe được..."
                        value="${userVal.replace(/"/g, "&quot;")}"
                        oninput="App.onAudioDictationInput('${q.id}', this.value, ${q.index})"
                        class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-xs font-semibold text-slate-900 focus:outline-none focus:border-indigo-600"
                      />

                      ${isSubmitted ? `
                        <p class="text-xs font-bold ${isOk ? "text-emerald-600" : "text-rose-600"}">
                          ${isOk ? `✓ Chính xác (${q.answer} ${q.ipa})` : `✗ Đáp án đúng: ${q.answer} ${q.ipa}`}
                        </p>
                      ` : ""}
                    </div>
                  `;
                }).join("")}
              </div>
            </div>

            <!-- Part III: AI Speaking -->
            <div class="academic-card p-5 sm:p-6 space-y-4">
              <div class="border-b border-slate-100 pb-3">
                <span class="text-[11px] font-bold uppercase text-emerald-600 block">PHẦN III — AI SPEAKING & PRONUNCIATION (5 CÂU LUYỆN NÓI)</span>
                <h4 class="font-extrabold text-sm text-slate-900">Bấm Mic và đọc to từ/câu bên dưới (Yêu cầu độ khớp ≥ 80%)</h4>
              </div>

              <div class="space-y-4">
                ${examSet.speakingItems.map(item => {
                  const spkRes = this.state.audioExamSpeakingResults[item.id];
                  const isRecording = this.state.recordingItemId === item.id;
                  const cleanSpeak = String(item.targetText || "").replace(/\s*\([^)]*\)/g, "").trim();

                  return `
                    <div id="audio-q-${item.index}" class="p-4 rounded-2xl bg-slate-50/80 border-2 ${spkRes ? (spkRes.passed ? "border-emerald-500 bg-emerald-50/20" : "border-rose-400 bg-rose-50/20") : "border-slate-200/80"} space-y-3">
                      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded ${item.mode === "WORD" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"}">
                            Câu ${item.index} • ${item.mode === "WORD" ? "Phát âm Từ vựng" : "Nói cả câu giao tiếp"}
                          </span>
                          <h5 class="text-base font-extrabold text-slate-900 mt-1">${item.targetText}</h5>
                          <p class="text-xs text-slate-500 font-mono">${item.ipa} — <span class="font-sans text-slate-600">${item.meaning}</span></p>
                        </div>

                        <div class="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onclick='AudioEngine.speak(${JSON.stringify(cleanSpeak)}, 1.0)'
                            class="px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold transition"
                          >
                            <i class="fa-solid fa-volume-high mr-1 text-blue-600"></i> Nghe mẫu
                          </button>

                          <button
                            type="button"
                            onclick='App.recordSpeakingItem(${dayNum}, ${JSON.stringify(item.id)}, ${JSON.stringify(cleanSpeak)})'
                            class="px-4 py-2 rounded-xl text-xs font-extrabold text-white shadow-sm transition flex items-center gap-1.5 ${isRecording ? "bg-rose-600 animate-pulse" : "bg-emerald-600 hover:bg-emerald-700"}"
                          >
                            <i class="fa-solid ${isRecording ? "fa-microphone-lines" : "fa-microphone"}"></i>
                            <span>${isRecording ? "Đang nghe..." : "Bấm để Nói"}</span>
                          </button>
                        </div>
                      </div>

                      ${spkRes ? `
                        <div class="p-3 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                          <div class="space-y-1">
                            <p class="text-slate-600">
                              <strong>Nhận diện:</strong> <span class="font-mono font-bold text-slate-900">"${spkRes.spokenText}"</span>
                            </p>
                            <div class="flex flex-wrap gap-1.5 pt-0.5">
                              ${(spkRes.wordBreakdown || []).map(w => `
                                <span class="px-2 py-0.5 rounded font-mono text-[11px] font-bold ${w.ok ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}">
                                  ${w.ok ? "✓" : "✗"} ${w.word}
                                </span>
                              `).join("")}
                            </div>
                          </div>
                          <span class="px-3 py-1 rounded-lg font-mono font-extrabold text-xs shrink-0 ${spkRes.passed ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}">
                            Độ khớp: ${spkRes.score}%
                          </span>
                        </div>
                      ` : ""}
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          </div>

          <!-- Sticky Right Sheet -->
          <div class="lg:col-span-4 lg:sticky lg:top-20 space-y-4">
            <div class="academic-card p-5 space-y-4 border-2 border-cyan-200">
              <div class="border-b border-slate-200 pb-3">
                <h4 class="font-extrabold text-sm text-slate-900">Phiếu Kết Quả Nghe & Nói</h4>
                <p class="text-[11px] text-slate-500">
                  Đã làm: <strong id="rm48AudioAnsweredCount">${scoreInfo.answered}/${scoreInfo.total}</strong> câu • Cần đạt: <strong>≥ ${scoreInfo.minRequired} câu (80%)</strong>
                </p>
              </div>

              <div class="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden relative">
                <div
                  id="rm48AudioProgressBar"
                  class="h-full transition-all duration-300 ${isSubmitted ? (passed80 ? "bg-emerald-500" : "bg-rose-500") : "bg-cyan-600"}"
                  style="width: ${isSubmitted ? scoreInfo.percent : Math.round((scoreInfo.answered / scoreInfo.total) * 100)}%"
                ></div>
                <div class="absolute top-0 bottom-0 left-[80%] w-0.5 bg-slate-900"></div>
              </div>

              <div class="grid grid-cols-5 gap-2">
                ${[
                  ...examSet.listeningMcq.map(q => ({
                    idx: q.index,
                    done: this.state.audioExamMcqChoices[q.id] !== undefined,
                    ok: this.state.audioExamMcqChoices[q.id] === q.correct
                  })),
                  ...examSet.listeningDictation.map(q => ({
                    idx: q.index,
                    done: Boolean((this.state.audioExamDictationInputs[q.id] || "").trim()),
                    ok: this.normalizeAnswer(this.state.audioExamDictationInputs[q.id] || "") === this.normalizeAnswer(q.answer)
                  })),
                  ...examSet.speakingItems.map(item => ({
                    idx: item.index,
                    done: Boolean(this.state.audioExamSpeakingResults[item.id]),
                    ok: Boolean(this.state.audioExamSpeakingResults[item.id]?.passed)
                  }))
                ].map(cell => {
                  let cls = "bg-slate-100 text-slate-600 border-slate-200";
                  if (!isSubmitted && cell.done) cls = "bg-cyan-600 text-white border-cyan-600 font-bold";
                  else if (isSubmitted) {
                    cls = cell.ok
                      ? "bg-emerald-500 text-white border-emerald-600 font-bold"
                      : "bg-rose-500 text-white border-rose-600 font-bold";
                  }
                  return `<a id="rm48-audio-pill-${cell.idx}" href="#audio-q-${cell.idx}" class="h-9 rounded-lg border text-xs font-mono flex items-center justify-center transition ${cls}">${cell.idx}</a>`;
                }).join("")}
              </div>

              <button
                type="button"
                onclick="App.submitAudioExam(${dayNum})"
                class="w-full py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold shadow-md transition"
              >
                <i class="fa-solid fa-check-double mr-1.5"></i> Nộp Bài Nghe & Nói (≥ 80%)
              </button>
            </div>
          </div>
        </div>

        <!-- Mobile Sticky Submit Bar -->
        ${!isSubmitted ? `
          <div class="lg:hidden fixed bottom-14 inset-x-0 z-30 bg-slate-900/95 backdrop-blur-md border-t border-slate-700 px-4 py-2.5 flex items-center justify-between gap-3 text-white">
            <div class="text-xs">
              <span class="text-slate-400">Tiến độ:</span>
              <strong id="rm48MobileAudioCount" class="font-mono text-cyan-300 ml-1">${scoreInfo.answered}/${scoreInfo.total}</strong>
              <span class="text-[11px] text-slate-400 ml-1">(Cần ≥ ${scoreInfo.minRequired})</span>
            </div>
            <button type="button" onclick="App.submitAudioExam(${dayNum})" class="px-4 py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-extrabold shadow-sm">
              Nộp bài ngay
            </button>
          </div>
        ` : ""}
      </div>
    `;
  },

  renderDistinctGatekeeperExamView(currentDayObj) {
    if (this.state.activeExamType === "AUDIO") {
      return this.renderListeningSpeakingExamView(currentDayObj);
    }

    const dayNum = currentDayObj.day;
    const questions = this.getGatekeeperQuestions(currentDayObj);
    const isSubmitted = Boolean(this.state.roadmapTestSubmitted[dayNum]);
    const scoreInfo = this.calculateRoadmapTestScore(dayNum);
    const passed80 = scoreInfo.percent >= 80;
    const neededMore = Math.max(0, scoreInfo.minRequired - scoreInfo.correct);
    const examFilter = isSubmitted ? (this.state.roadmapExamFilter || "ALL") : "ALL";

    const indexByQId = {};
    questions.forEach((q, i) => {
      indexByQId[q.id] = i;
    });

    const isQuestionCorrect = (q) => {
      if (q.type === "INPUT") {
        return this.isGatekeeperInputCorrect(q, this.state.roadmapTestInputs[q.id] || "");
      }
      return this.state.roadmapTestChoices[q.id] === q.correct;
    };

    const visibleQuestions = examFilter === "WRONG"
      ? questions.filter(q => !isQuestionCorrect(q))
      : questions;
    const sections = [...new Set(visibleQuestions.map(q => q.section))];

    return `
      <div class="space-y-6 pb-16 lg:pb-0">
        <!-- Dark Exam Command Header -->
        <div class="rounded-3xl bg-slate-900 text-white p-5 sm:p-6 shadow-xl border border-slate-800 space-y-4">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div class="space-y-1.5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-md bg-amber-400 text-slate-950 font-mono font-extrabold text-[11px] uppercase">
                  <i class="fa-solid fa-trophy mr-1"></i> SÁT HẠCH QUA NGÀY ${dayNum}
                </span>
                <span class="px-2.5 py-0.5 rounded-md bg-white/10 text-cyan-300 font-mono text-xs font-semibold">
                  Mở khóa Ngày ${dayNum + 1}: Đạt ≥ 80% (${scoreInfo.minRequired}/${scoreInfo.total} câu) • +50 XP
                </span>
              </div>
              <h3 class="text-lg sm:text-xl font-display font-extrabold text-white">${currentDayObj.title}</h3>
              <p class="text-xs text-slate-300">
                Đề sát hạch gồm <strong>${scoreInfo.total} câu hỏi thực chiến</strong>. Các câu trả lời sai sẽ tự động được lưu vào <strong>Sổ Tay Câu Sai</strong> để bạn ôn lại.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onclick="App.closeGatekeeperExam()"
                class="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition whitespace-nowrap"
              >
                <i class="fa-solid fa-arrow-left mr-1"></i> Quay lại bài học
              </button>
              <button
                type="button"
                onclick="App.resetRoadmapTest(${dayNum})"
                class="px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-bold transition whitespace-nowrap"
              >
                <i class="fa-solid fa-rotate-left mr-1"></i> Làm lại từ đầu
              </button>
            </div>
          </div>

          <div class="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap gap-2">
              <button
                type="button"
                onclick="App.switchExamMode('WRITTEN')"
                class="px-4 py-2 rounded-xl text-xs font-extrabold transition flex items-center gap-2 bg-amber-400 text-slate-950 shadow-md"
              >
                <i class="fa-solid fa-file-pen"></i> 1. Đề Thi Đọc & Viết (PDF)
              </button>
              <button
                type="button"
                onclick="App.switchExamMode('AUDIO')"
                class="px-4 py-2 rounded-xl text-xs font-extrabold transition flex items-center gap-2 bg-slate-800 text-cyan-300 hover:bg-slate-700 border border-cyan-500/30"
              >
                <i class="fa-solid fa-microphone-lines"></i> 2. Kiểm Tra Nghe & Nói AI (15 câu)
              </button>
            </div>

            ${isSubmitted ? `
              <div class="inline-flex rounded-xl bg-slate-800 p-1">
                <button
                  type="button"
                  onclick="App.setRoadmapExamFilter('ALL')"
                  class="px-3 py-1 rounded-lg text-xs font-bold transition ${examFilter === "ALL" ? "bg-white text-slate-900" : "text-slate-300 hover:text-white"}"
                >Tất cả (${questions.length})</button>
                <button
                  type="button"
                  onclick="App.setRoadmapExamFilter('WRONG')"
                  class="px-3 py-1 rounded-lg text-xs font-bold transition ${examFilter === "WRONG" ? "bg-rose-500 text-white" : "text-slate-300 hover:text-white"}"
                >Chỉ câu sai (${questions.length - scoreInfo.correct})</button>
              </div>
            ` : ""}
          </div>
        </div>

        ${isSubmitted ? `
          <div class="academic-card p-5 sm:p-6 ${passed80 ? "bg-gradient-to-r from-emerald-50 via-white to-indigo-50 border-2 border-emerald-500" : "bg-gradient-to-r from-rose-50 via-white to-amber-50 border-2 border-rose-400"} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
            <div class="flex items-center gap-4">
              <div class="w-16 h-16 rounded-2xl ${passed80 ? "bg-emerald-600" : "bg-rose-600"} text-white flex flex-col items-center justify-center font-mono shadow-md shrink-0">
                <span class="text-lg font-black leading-none">${scoreInfo.percent}%</span>
                <span class="text-[10px] opacity-90 mt-0.5">${scoreInfo.grade10}/10</span>
              </div>
              <div class="space-y-1">
                <span class="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full ${passed80 ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}">
                  <i class="fa-solid ${passed80 ? "fa-award" : "fa-circle-exclamation"}"></i>
                  ${passed80 ? "CHỨNG NHẬN VƯỢT ẢI (PASSED ≥ 80%)" : "CHƯA ĐẠT 80% — CHƯA MỞ KHÓA NGÀY TIẾP THEO"}
                </span>
                <h4 class="text-base font-extrabold text-slate-900">
                  Bạn trả lời đúng ${scoreInfo.correct} / ${scoreInfo.total} câu (${scoreInfo.percent}%)
                </h4>
                <p class="text-xs text-slate-600">
                  ${passed80
                    ? `Xuất sắc! Bạn đã chính thức mở khóa Ngày ${dayNum + 1}.`
                    : `Bạn cần đúng thêm ${neededMore} câu nữa để chạm mốc ${scoreInfo.minRequired}/${scoreInfo.total} câu (80%).`}
                </p>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
              ${currentDayObj.videoLecture && currentDayObj.videoLecture.answerPdfViewUrl ? `
                <a
                  href="${currentDayObj.videoLecture.answerPdfViewUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-4 py-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-xs font-extrabold whitespace-nowrap transition inline-flex items-center gap-1.5"
                >
                  <i class="fa-solid fa-file-pdf text-rose-500"></i>
                  <span>Xem ĐÁP ÁN.pdf gốc</span>
                </a>
              ` : ""}
              ${passed80 && dayNum < 48 ? `
                <button
                  type="button"
                  onclick="App.selectRoadmapDay(${dayNum + 1})"
                  class="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-md whitespace-nowrap transition flex items-center gap-2"
                >
                  <i class="fa-solid fa-unlock"></i> Học Tiếp Ngày ${dayNum + 1} <i class="fa-solid fa-arrow-right"></i>
                </button>
              ` : `
                <button
                  type="button"
                  onclick="App.resetRoadmapTest(${dayNum})"
                  class="px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-md whitespace-nowrap transition"
                >
                  Làm Lại Đề Thi
                </button>
              `}
            </div>
          </div>
        ` : ""}

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-8 space-y-5">
            ${this.renderRoadmapDriveAudioPanel(currentDayObj, true)}
            ${visibleQuestions.length === 0 ? `
              <div class="academic-card p-8 text-center space-y-2">
                <p class="text-sm font-extrabold text-emerald-700">🎉 Tuyệt đối! Bạn không làm sai câu nào trong đề thi này.</p>
                <button type="button" onclick="App.setRoadmapExamFilter('ALL')" class="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold text-slate-700">
                  Xem lại toàn bộ ${questions.length} câu
                </button>
              </div>
            ` : sections.map(secTitle => {
              const secQuestions = visibleQuestions.filter(q => q.section === secTitle);
              return `
                <div class="academic-card p-5 sm:p-6 space-y-4">
                  <h4 class="font-display font-extrabold text-xs sm:text-sm text-indigo-700 uppercase tracking-wider border-b border-slate-100 pb-2.5">
                    ${secTitle} (${secQuestions.length} câu)
                  </h4>

                  <div class="space-y-4">
                    ${secQuestions.map(q => {
                      const qGlobalIdx = indexByQId[q.id];
                      if (q.type === "INPUT") {
                        const userVal = this.state.roadmapTestInputs[q.id] || "";
                        const isOk = this.isGatekeeperInputCorrect(q, userVal);
                        return `
                          <div id="exam-q-${q.id}" class="p-4 rounded-2xl bg-slate-50/80 border-2 ${isSubmitted ? (isOk ? "border-emerald-500 bg-emerald-50/30" : "border-rose-400 bg-rose-50/30") : "border-slate-200/80"} space-y-2.5">
                            ${q.imageHtml || ""}
                            <p class="font-bold text-xs sm:text-sm text-slate-900">${q.prompt}</p>
                            <input
                              type="text"
                              ${isSubmitted ? "disabled" : ""}
                              placeholder="Nhập đáp án tiếng Anh của bạn..."
                              value="${userVal.replace(/"/g, "&quot;")}"
                              oninput="App.onRoadmapTestInput('${q.id}', this.value, ${qGlobalIdx})"
                              class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-xs font-semibold text-slate-900 focus:outline-none focus:border-indigo-600 disabled:bg-slate-100"
                            />
                            ${isSubmitted ? `
                              <div class="text-xs p-3 rounded-xl bg-white border border-slate-200 leading-relaxed">
                                <strong class="${isOk ? "text-emerald-700" : "text-rose-600"}">${isOk ? "✓ Chính xác!" : `✗ Chưa đúng (Đáp án chuẩn: ${q.answer})`}</strong> — ${q.explain}
                              </div>
                            ` : ""}
                          </div>
                        `;
                      }
                      return `<div id="exam-q-${q.id}">${this.renderAssessmentMcqItem(q, isSubmitted)}</div>`;
                    }).join("")}
                  </div>
                </div>
              `;
            }).join("")}
          </div>

          <!-- Sticky Answer Sheet -->
          <div class="lg:col-span-4 lg:sticky lg:top-20 space-y-4">
            <div class="academic-card p-5 space-y-4 border-2 border-indigo-100">
              <div class="border-b border-slate-200 pb-3">
                <h4 class="font-display font-extrabold text-sm text-slate-900">Phiếu Trả Lời Sát Hạch</h4>
                <p class="text-[11px] text-slate-500 mt-0.5">
                  Đã làm: <strong id="rm48ExamAnsweredCount" class="text-indigo-700">${scoreInfo.answered}/${scoreInfo.total}</strong> câu • Đích qua ải: <strong>≥ ${scoreInfo.minRequired} câu (80%)</strong>
                </p>
              </div>

              <div class="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden relative">
                <div
                  id="rm48ExamProgressBar"
                  class="h-full transition-all duration-300 ${isSubmitted ? (passed80 ? "bg-emerald-500" : "bg-rose-500") : "bg-indigo-600"}"
                  style="width: ${isSubmitted ? scoreInfo.percent : Math.round((scoreInfo.answered / scoreInfo.total) * 100)}%"
                ></div>
                <div class="absolute top-0 bottom-0 left-[80%] w-0.5 bg-slate-900" title="Mốc đạt 80%"></div>
              </div>

              <div class="grid grid-cols-5 gap-2">
                ${questions.map((q, idx) => {
                  const isAnswered = q.type === "INPUT"
                    ? Boolean((this.state.roadmapTestInputs[q.id] || "").trim())
                    : this.state.roadmapTestChoices[q.id] !== undefined;
                  const isCorrect = isQuestionCorrect(q);

                  let boxClass = "bg-slate-100 text-slate-600 border-slate-200 hover:border-indigo-300";
                  if (!isSubmitted && isAnswered) {
                    boxClass = "bg-indigo-600 text-white border-indigo-600 font-bold shadow-sm";
                  } else if (isSubmitted) {
                    boxClass = isCorrect
                      ? "bg-emerald-500 text-white border-emerald-600 font-bold"
                      : "bg-rose-500 text-white border-rose-600 font-bold";
                  }
                  return `
                    <a id="rm48-exam-pill-${idx}" href="#exam-q-${q.id}" class="h-9 rounded-lg border text-xs font-mono flex items-center justify-center transition ${boxClass}">
                      ${idx + 1}
                    </a>
                  `;
                }).join("")}
              </div>

              ${!isSubmitted ? `
                <button
                  type="button"
                  onclick="App.submitRoadmapTest(${dayNum})"
                  class="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-md transition"
                >
                  <i class="fa-solid fa-paper-plane mr-1.5"></i> Nộp Bài & Chấm Điểm (≥ 80%)
                </button>
              ` : `
                <button
                  type="button"
                  onclick="App.resetRoadmapTest(${dayNum})"
                  class="w-full py-3 rounded-xl bg-slate-900 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition"
                >
                  <i class="fa-solid fa-rotate-right mr-1.5"></i> Làm Lại Lượt Mới
                </button>
              `}
            </div>
          </div>
        </div>

        <!-- Mobile Sticky Exam Submit Bar -->
        ${!isSubmitted ? `
          <div class="lg:hidden fixed bottom-14 inset-x-0 z-30 bg-slate-900/95 backdrop-blur-md border-t border-slate-700 px-4 py-2.5 flex items-center justify-between gap-3 text-white">
            <div class="text-xs">
              <span class="text-slate-400">Đã làm:</span>
              <strong id="rm48MobileExamCount" class="font-mono text-amber-300 ml-1">${scoreInfo.answered}/${scoreInfo.total}</strong>
              <span class="text-[11px] text-slate-400 ml-1">(Đạt ≥ ${scoreInfo.minRequired} câu)</span>
            </div>
            <button type="button" onclick="App.submitRoadmapTest(${dayNum})" class="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm">
              Nộp bài & Chấm điểm
            </button>
          </div>
        ` : ""}
      </div>
    `;
  },

  renderAssessmentMcqItem(qItem, isSubmitted) {
    const chosen = this.state.roadmapTestChoices[qItem.id];
    const isCorrect = chosen === qItem.correct;
    return `
      <div class="p-4 rounded-2xl bg-slate-50/80 border-2 ${isSubmitted ? (isCorrect ? "border-emerald-500 bg-emerald-50/20" : "border-rose-400 bg-rose-50/20") : "border-slate-200/80"} space-y-2.5">
        ${qItem.imageHtml || ""}
        <p class="font-bold text-xs sm:text-sm text-slate-900">${qItem.q}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${qItem.options.map((opt, optIdx) => {
            let btnStyle = "bg-white border-slate-200 text-slate-700 hover:border-indigo-400";
            if (!isSubmitted && chosen === optIdx) btnStyle = "bg-indigo-600 text-white border-indigo-600 font-bold shadow-sm";
            else if (isSubmitted) {
              if (optIdx === qItem.correct) btnStyle = "bg-emerald-100 border-emerald-500 text-emerald-900 font-bold";
              else if (optIdx === chosen) btnStyle = "bg-rose-100 border-rose-500 text-rose-900 font-semibold";
            }
            return `
              <button
                type="button"
                onclick="App.selectRoadmapTestChoice('${qItem.id}', ${optIdx})"
                class="text-left px-4 py-2.5 rounded-xl border text-xs transition ${btnStyle}"
              >${opt}</button>
            `;
          }).join("")}
        </div>
        ${isSubmitted ? `<div class="text-xs p-3 rounded-xl bg-white border border-slate-200 text-slate-700 leading-relaxed"><strong>Giải thích:</strong> ${qItem.explain}</div>` : ""}
      </div>
    `;
  },

  // ==========================================================================
  // GIAO DIỆN TỔNG THỂ KHÓA 48 NGÀY (SENIOR EDTECH ARCHITECTURE)
  // ==========================================================================
  renderRoadmap48() {
    const rm = window.Roadmap48Data;
    if (!rm) return `<div class="academic-card p-8 text-center">Đang tải dữ liệu lộ trình...</div>`;

    const doneCount = Object.values(this.state.completedRoadmapDays).filter(Boolean).length;
    const percent48 = Math.round((doneCount / 48) * 100);
    const currentDayObj = rm.days.find(d => d.day === this.state.activeRoadmapDay) || rm.days[0];
    const currentPhaseObj = rm.phases.find(p => p.id === this.state.activeRoadmapPhase) || rm.phases[0];
    const phaseDays = rm.days.filter(d => d.phaseId === currentPhaseObj.id);
    const groups = [...new Set((currentDayObj.vocab || []).map(v => v.group || `Từ vựng Ngày ${currentDayObj.day}`))];
    const grammarSections = currentDayObj.grammarSections || [];
    const grammarCount = grammarSections.length || 1;
    const activeTypingUnit = this.getUnitById(this.getActiveDayTypingUnitId());
    const cleanDayTitle = this.formatReadableTitle
      ? this.formatReadableTitle(currentDayObj.title)
      : String(currentDayObj.title || "").replace(/^UNIT\s*\d+:\s*/i, "");

    if (this.state.isExamModalOpen) {
      return this.renderDistinctGatekeeperExamView(currentDayObj);
    }

    // Tính chỉ số thành thạo thực tế của Ngày đang chọn (cho Right Mastery Rail)
    const dayVocab = currentDayObj.vocab || [];
    const savedSrsInDay = dayVocab.filter(v => this.isWordInSrs?.(v.word)).length;
    const checkedGrammarInDay = grammarSections.filter(sec =>
      Boolean((this.state.inlineGrammarChecked || {})[this.getGrammarSectionCheckKey(currentDayObj.day, sec.id)])
    ).length;
    const dayTypingMetrics = this.calculateUnitMetrics ? this.calculateUnitMetrics(`day${currentDayObj.day}`) : { vocabMastered: 0, vocabTotal: dayVocab.length };
    const writtenBest = Number((this.state.roadmapBestScores || {})[currentDayObj.day]) || 0;
    const audioBest = Number((this.state.audioBestScores || {})[currentDayObj.day]) || 0;
    const dayBestScore = Math.max(writtenBest, audioBest);
    const isCurrentDayDone = Boolean(this.state.completedRoadmapDays[currentDayObj.day]);
    const aiSpkSummary = (window.AiSpeakingCoach && typeof window.AiSpeakingCoach.getDaySummaryForRoadmap === "function")
      ? window.AiSpeakingCoach.getDaySummaryForRoadmap(currentDayObj.day)
      : { practicedCount: 0, bestScore: 0, roleplayDone: false };

    // Vòng tròn SVG tiến độ 48 ngày
    const ringRadius = 22;
    const ringCircumference = 2 * Math.PI * ringRadius;
    const ringOffset = ringCircumference - (percent48 / 100) * ringCircumference;

    const nextTargetDay = this.getNextRecommendedRoadmapDay ? this.getNextRecommendedRoadmapDay() : 1;
    const formulaSegments = String(currentDayObj.formula || "")
      .split(/\s*•\s*/)
      .map(s => s.trim())
      .filter(Boolean);

    const prevDayNum = currentDayObj.day > 1 ? currentDayObj.day - 1 : null;
    const nextDayNum = currentDayObj.day < 48 ? currentDayObj.day + 1 : null;
    const canGoPrev = prevDayNum && this.isRoadmapDayUnlocked(prevDayNum);
    const canGoNext = nextDayNum && this.isRoadmapDayUnlocked(nextDayNum);

    return `
      <div class="space-y-5 view-animate">
        <!-- 1. UNIFIED COURSE COMMAND HEADER & 4-PHASE CURRICULUM TRACK -->
        <section class="academic-card overflow-hidden border-slate-200/90">
          <!-- Dark Architectural Top Banner -->
          <div class="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-5 sm:p-6 relative overflow-hidden">
            <div class="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-indigo-500/15 blur-3xl pointer-events-none"></div>
            <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div class="space-y-1.5 max-w-2xl">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-300/30 text-emerald-300 text-[11px] font-extrabold">
                    <i class="fa-solid fa-shield-halved text-[10px]"></i>
                    <span>LỘ TRÌNH 48 NGÀY • CHUẨN TOEIC 550–700+</span>
                  </span>
                  <span class="text-[11px] text-slate-300 font-medium">
                    Mở khóa bậc thang khi đạt ≥ 80% sát hạch (+50 XP/ngày)
                  </span>
                </div>
                <h1 class="text-lg sm:text-2xl font-display font-extrabold tracking-tight text-white">
                  ${rm.title}
                </h1>
              </div>

              <!-- Right Mastery Widget -->
              <div class="flex flex-wrap items-center gap-3 shrink-0">
                ${currentDayObj.day !== nextTargetDay && this.isRoadmapDayUnlocked(nextTargetDay) ? `
                  <button
                    type="button"
                    onclick="App.selectRoadmapDay(${nextTargetDay})"
                    class="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-cyan-200 transition inline-flex items-center gap-1.5"
                  >
                    <i class="fa-solid fa-bolt text-amber-300"></i>
                    <span>Về Ngày ${nextTargetDay} đang học</span>
                  </button>
                ` : ""}

                <div class="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-2 rounded-2xl">
                  <div class="relative w-12 h-12 flex items-center justify-center shrink-0">
                    <svg class="w-12 h-12 -rotate-90" viewBox="0 0 52 52">
                      <circle cx="26" cy="26" r="${ringRadius}" stroke="rgba(255,255,255,0.15)" stroke-width="4.5" fill="none"></circle>
                      <circle
                        cx="26"
                        cy="26"
                        r="${ringRadius}"
                        stroke="#34D399"
                        stroke-width="4.5"
                        stroke-linecap="round"
                        fill="none"
                        stroke-dasharray="${ringCircumference.toFixed(1)}"
                        stroke-dashoffset="${ringOffset.toFixed(1)}"
                      ></circle>
                    </svg>
                    <span class="absolute font-mono font-extrabold text-[11px] text-emerald-300">${percent48}%</span>
                  </div>
                  <div>
                    <span class="text-[10px] uppercase tracking-wider text-slate-300 font-bold block">Hoàn thành</span>
                    <span class="text-sm font-display font-extrabold text-white">${doneCount} / 48 ngày</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 4-Phase Segmented Curriculum Bar -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 bg-white">
            ${rm.phases.map((p, idx) => {
              const pDays = rm.days.filter(d => d.phaseId === p.id);
              const phaseDone = pDays.filter(d => this.state.completedRoadmapDays[d.day]).length;
              const phasePct = Math.round((phaseDone / pDays.length) * 100);
              const isActive = this.state.activeRoadmapPhase === p.id;
              return `
                <button
                  type="button"
                  onclick="App.selectRoadmapPhase('${p.id}')"
                  class="p-4 text-left transition relative flex flex-col justify-between gap-2 ${
                    isActive ? "bg-indigo-50/70" : "hover:bg-slate-50/80"
                  }"
                >
                  ${isActive ? '<span class="absolute inset-x-0 bottom-0 h-0.5 bg-indigo-600"></span>' : ""}
                  <div class="flex items-center justify-between gap-2 w-full">
                    <span class="text-[10px] font-extrabold uppercase tracking-wider ${isActive ? "text-indigo-700" : "text-slate-400"}">
                      Chặng 0${idx + 1} • Ngày ${pDays[0].day}–${pDays[pDays.length - 1].day}
                    </span>
                    <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                      phaseDone === pDays.length
                        ? "bg-emerald-100 text-emerald-800"
                        : isActive
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-600"
                    }">${phaseDone}/12</span>
                  </div>
                  <p class="text-xs font-display font-extrabold text-slate-900 line-clamp-1">${p.title}</p>
                  <div class="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full ${isActive ? "bg-indigo-600" : "bg-emerald-500"} rounded-full transition-all" style="width:${phasePct}%"></div>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </section>

        <!-- 2. COMPACT 12-DAY MILESTONE STRIP -->
        ${this.renderVisualStaircaseSelector(currentPhaseObj, phaseDays)}

        <!-- 3. MAIN DAY LEARNING WORKSPACE (8 + 4 COLUMNS) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-8 space-y-4">
            <!-- Day Hero + Formula Cheat-Sheet + Connected Step Pipeline -->
            <div class="academic-card overflow-hidden">
              <div class="p-4 sm:p-5 space-y-4">
                <!-- Day Title & Prev/Next Controls -->
                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div class="space-y-1 min-w-0 flex-1">
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white font-mono font-extrabold text-xs">
                        NGÀY ${String(currentDayObj.day).padStart(2, "0")}
                      </span>
                      ${isCurrentDayDone ? `
                        <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-extrabold">
                          <i class="fa-solid fa-circle-check mr-1"></i>Đã vượt ải (${dayBestScore || 100}%)
                        </span>
                      ` : `
                        <span class="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold">
                          Đích mở khóa: ≥ 80% sát hạch
                        </span>
                      `}
                      ${currentDayObj.videoLecture ? `
                        <span class="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-bold">
                          🎬 Có Video giảng & PDF
                        </span>
                      ` : ""}
                    </div>
                    <h2 class="text-base sm:text-xl font-display font-extrabold text-slate-900 leading-snug pt-0.5">
                      ${cleanDayTitle}
                    </h2>
                  </div>

                  <!-- Quick Prev / Next Day Switcher -->
                  <div class="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      ${canGoPrev ? `onclick="App.selectRoadmapDay(${prevDayNum})"` : "disabled"}
                      class="w-8 h-8 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-35 text-slate-700 flex items-center justify-center text-xs transition"
                      title="${prevDayNum ? `Sang Ngày ${prevDayNum}` : "Đầu lộ trình"}"
                    >
                      <i class="fa-solid fa-chevron-left"></i>
                    </button>
                    <button
                      type="button"
                      ${canGoNext ? `onclick="App.selectRoadmapDay(${nextDayNum})"` : "disabled"}
                      class="w-8 h-8 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-35 text-slate-700 flex items-center justify-center text-xs transition"
                      title="${canGoNext ? `Sang Ngày ${nextDayNum}` : "Hoàn thành ≥ 80% ngày hiện tại để mở ngày kế tiếp"}"
                    >
                      <i class="fa-solid fa-chevron-right"></i>
                    </button>
                  </div>
                </div>

                <!-- Golden Formula Cheat-Sheet Callout (Visible on real lessons) -->
                ${!currentDayObj.isPlaceholder && formulaSegments.length ? `
                  <div class="rm48-formula-surface rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-3.5 sm:p-4 space-y-2">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-800 flex items-center gap-1.5">
                        <i class="fa-solid fa-wand-sparkles text-indigo-600"></i>
                        <span> Tóm tắt công thức cốt lõi trong ngày</span>
                      </span>
                      <button
                        type="button"
                        onclick="App.toggleRoadmapFormulaCollapse()"
                        class="text-[11px] font-bold text-indigo-600 hover:text-indigo-800"
                      >
                        ${this.state.roadmapFormulaCollapsed ? "Mở rộng ▾" : "Thu gọn ▴"}
                      </button>
                    </div>

                    ${!this.state.roadmapFormulaCollapsed ? `
                      <div class="space-y-1.5">
                        ${formulaSegments.map(seg => `
                          <div class="px-3 py-1.5 rounded-xl bg-white/95 border border-indigo-100 font-mono text-xs text-slate-900 font-semibold leading-relaxed shadow-[0_1px_2px_rgba(79,70,229,0.04)]">
                            ${this.escapeRmHtml(seg)}
                          </div>
                        `).join("")}
                        ${currentDayObj.theory ? `
                          <p class="text-xs text-slate-600 leading-relaxed pt-0.5 px-1">${currentDayObj.theory}</p>
                        ` : ""}
                      </div>
                    ` : ""}
                  </div>
                ` : ""}

                <!-- Connected Horizontal Step Pipeline (Zero awkward mobile wrapping!) -->
                <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar bg-slate-100/90 p-1.5 rounded-2xl">
                  ${currentDayObj.videoLecture ? `
                    <button
                      type="button"
                      onclick="App.switchRoadmapSubTab('video_lecture')"
                      class="flex-1 min-w-fit px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center justify-center gap-1.5 ${
                        this.state.activeRoadmapSubTab === "video_lecture"
                          ? "bg-rose-600 text-white shadow-sm"
                          : "text-rose-700 hover:bg-white/70"
                      }"
                    >
                      <i class="fa-solid fa-circle-play text-[11px]"></i>
                      <span>Video & PDF</span>
                    </button>
                  ` : ""}

                  <button
                    type="button"
                    onclick="App.switchRoadmapSubTab('vocab_parts')"
                    class="flex-1 min-w-fit px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center justify-center gap-1.5 ${
                      this.state.activeRoadmapSubTab === "vocab_parts" || (this.state.activeRoadmapSubTab === "video_lecture" && !currentDayObj.videoLecture)
                        ? "bg-white text-indigo-700 shadow-sm"
                        : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                    }"
                  >
                    <span>1. Từ vựng</span>
                    <span class="px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-slate-200/70 text-slate-700">${dayVocab.length}</span>
                  </button>

                  <button
                    type="button"
                    onclick="App.switchRoadmapSubTab('grammar_parts')"
                    class="flex-1 min-w-fit px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center justify-center gap-1.5 ${
                      this.state.activeRoadmapSubTab === "grammar_parts"
                        ? "bg-white text-emerald-700 shadow-sm"
                        : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                    }"
                  >
                    <span>2. Ngữ pháp</span>
                    <span class="px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-slate-200/70 text-slate-700">${grammarCount}</span>
                  </button>

                  <button
                    type="button"
                    onclick="App.switchRoadmapSubTab('typing')"
                    class="flex-1 min-w-fit px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center justify-center gap-1.5 ${
                      this.state.activeRoadmapSubTab === "typing"
                        ? "bg-white text-indigo-700 shadow-sm"
                        : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                    }"
                  >
                    <span>3. Luyện gõ</span>
                  </button>

                  <button
                    type="button"
                    onclick="App.openAiSpeakingForDay(${currentDayObj.day}, 'DRILL')"
                    class="flex-1 min-w-fit px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center justify-center gap-1.5 text-rose-700 hover:bg-white/80"
                    title="Mở phòng Luyện Nói AI (Phát âm ELSA & Nhập vai) theo đúng Ngày ${currentDayObj.day}"
                  >
                    <i class="fa-solid fa-microphone-lines text-[11px]"></i>
                    <span>4. Luyện nói AI</span>
                  </button>

                  <button
                    type="button"
                    onclick="App.openGatekeeperExam('WRITTEN')"
                    class="flex-1 min-w-fit px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition flex items-center justify-center gap-1.5 bg-amber-400/90 hover:bg-amber-400 text-slate-950 shadow-sm"
                  >
                    <i class="fa-solid fa-trophy text-[11px]"></i>
                    <span>5. Thi sát hạch</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Typing Scope Sub-Bar -->
            ${this.state.activeRoadmapSubTab === "typing" && groups.length > 1 ? `
              <div class="academic-card px-4 py-3 flex flex-wrap items-center justify-between gap-2 bg-indigo-50/40 border-indigo-100">
                <span class="text-xs font-bold text-slate-700">Phạm vi luyện gõ:</span>
                <div class="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onclick="App.setDayTypingScope('ALL')"
                    class="px-3 py-1 rounded-lg text-xs font-bold transition ${this.state.activeDayTypingScope === "ALL" ? "bg-indigo-600 text-white shadow-sm" : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300"}"
                  >Tất cả (${dayVocab.length} từ)</button>
                  ${groups.map((gName, idx) => `
                    <button
                      type="button"
                      onclick="App.setDayTypingScope('${idx}')"
                      class="px-3 py-1 rounded-lg text-xs font-bold transition ${this.state.activeDayTypingScope === String(idx) ? "bg-indigo-600 text-white shadow-sm" : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300"}"
                    >${gName}</button>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            <!-- Active Step View -->
            ${this.state.activeRoadmapSubTab === "video_lecture" && currentDayObj.videoLecture ? this.renderRoadmapDayVideoLecture(currentDayObj) : ""}
            ${(this.state.activeRoadmapSubTab === "vocab_parts" || (this.state.activeRoadmapSubTab === "video_lecture" && !currentDayObj.videoLecture)) ? this.renderRoadmapDayVocabParts(currentDayObj) : ""}
            ${this.state.activeRoadmapSubTab === "grammar_parts" ? this.renderRoadmapDayGrammarParts(currentDayObj) : ""}
            ${this.state.activeRoadmapSubTab === "typing" ? this.renderStep2Typing(activeTypingUnit) : ""}
          </div>

          <!-- RIGHT STICKY MASTERY RAIL (GENUINELY USEFUL, ZERO LONG DUPLICATE LIST!) -->
          <aside class="lg:col-span-4 space-y-4 lg:sticky lg:top-20">
            <!-- 1. Today's Mastery Checklist Card -->
            <div class="academic-card p-5 space-y-3.5">
              <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <span class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 block">TIẾN ĐỘ BÀI HỌC</span>
                  <h4 class="font-display font-extrabold text-sm text-slate-900">Checklist Ngày ${String(currentDayObj.day).padStart(2, "0")}</h4>
                </div>
                <span class="px-2.5 py-1 rounded-xl font-mono text-xs font-extrabold ${
                  isCurrentDayDone ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-700"
                }">${dayBestScore}% / 80%</span>
              </div>

              <div class="space-y-2.5 text-xs">
                ${currentDayObj.videoLecture ? `
                  <div onclick="App.switchRoadmapSubTab('video_lecture')" class="flex items-center justify-between p-2.5 rounded-xl bg-rose-50/60 hover:bg-rose-50 border border-rose-100 cursor-pointer transition">
                    <span class="font-bold text-slate-800 flex items-center gap-2">
                      <i class="fa-solid fa-circle-play text-rose-600"></i>
                      <span>Video giảng & ${(currentDayObj.videoLecture.documents || []).length || 1} PDF</span>
                    </span>
                    <span class="text-[11px] font-bold text-rose-700">Xem ngay →</span>
                  </div>
                ` : ""}

                <div onclick="App.switchRoadmapSubTab('vocab_parts')" class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50/50 border border-slate-200/70 cursor-pointer transition">
                  <span class="font-semibold text-slate-700 flex items-center gap-2">
                    <i class="fa-solid ${savedSrsInDay > 0 ? "fa-circle-check text-emerald-500" : "fa-book text-indigo-500"}"></i>
                    <span>Từ vựng lưu Flashcard</span>
                  </span>
                  <span class="font-mono font-bold text-slate-700">${savedSrsInDay}/${dayVocab.length}</span>
                </div>

                <div onclick="App.switchRoadmapSubTab('grammar_parts')" class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50/50 border border-slate-200/70 cursor-pointer transition">
                  <span class="font-semibold text-slate-700 flex items-center gap-2">
                    <i class="fa-solid ${checkedGrammarInDay >= grammarSections.length && grammarSections.length > 0 ? "fa-circle-check text-emerald-500" : "fa-pen-ruler text-emerald-600"}"></i>
                    <span>Chủ điểm Ngữ pháp đã chấm</span>
                  </span>
                  <span class="font-mono font-bold text-slate-700">${checkedGrammarInDay}/${grammarSections.length}</span>
                </div>

                <div onclick="App.switchRoadmapSubTab('typing')" class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50/50 border border-slate-200/70 cursor-pointer transition">
                  <span class="font-semibold text-slate-700 flex items-center gap-2">
                    <i class="fa-solid ${dayTypingMetrics.vocabMastered >= dayVocab.length && dayVocab.length > 0 ? "fa-circle-check text-emerald-500" : "fa-keyboard text-indigo-500"}"></i>
                    <span>Từ vựng gõ thuộc lòng</span>
                  </span>
                  <span class="font-mono font-bold text-slate-700">${dayTypingMetrics.vocabMastered}/${dayVocab.length}</span>
                </div>

                <div onclick="App.openAiSpeakingForDay(${currentDayObj.day}, 'DRILL')" class="flex items-center justify-between p-2.5 rounded-xl bg-rose-50/50 hover:bg-rose-50 border border-rose-100 cursor-pointer transition">
                  <span class="font-semibold text-slate-800 flex items-center gap-2">
                    <i class="fa-solid ${aiSpkSummary.roleplayDone ? "fa-circle-check text-emerald-500" : "fa-microphone-lines text-rose-600"}"></i>
                    <span>Luyện nói AI & Nhập vai</span>
                  </span>
                  <span class="text-[11px] font-bold ${aiSpkSummary.roleplayDone ? "text-emerald-700" : "text-rose-700"}">
                    ${aiSpkSummary.roleplayDone ? "✓ Đã xong" : (aiSpkSummary.practicedCount ? `${aiSpkSummary.practicedCount} mục • ${aiSpkSummary.bestScore}%` : "Mở App →")}
                  </span>
                </div>
              </div>
            </div>

            <!-- 2. Gatekeeper Exam Launchpad -->
            <div class="academic-card p-5 space-y-3.5 border-2 border-indigo-100 bg-gradient-to-br from-white via-indigo-50/30 to-amber-50/20">
              <div class="flex items-center justify-between">
                <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[11px]">
                  <i class="fa-solid fa-trophy text-amber-600 mr-1"></i>Phòng Sát Hạch • ≥ 80%
                </span>
                <span class="text-xs font-mono font-bold text-indigo-700">Ngày ${currentDayObj.day} → ${Math.min(48, currentDayObj.day + 1)}</span>
              </div>

              <div>
                <h4 class="font-display font-extrabold text-sm text-slate-900">Mở Khóa Ngày Tiếp Theo</h4>
                <p class="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  Đạt từ <strong>80%</strong> ở 1 trong 2 phòng thi dưới đây để nhận <strong>+50 XP</strong> và mở khóa Ngày ${Math.min(48, currentDayObj.day + 1)}:
                </p>
              </div>

              <div class="space-y-2">
                <button
                  type="button"
                  onclick="App.openGatekeeperExam('WRITTEN')"
                  class="w-full py-2.5 px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-sm transition flex items-center justify-between"
                >
                  <span class="flex items-center gap-2"><i class="fa-solid fa-file-pen"></i> Đề Đọc & Viết chuẩn PDF</span>
                  <span class="px-2 py-0.5 rounded-md bg-white/15 font-mono text-[10px]">${writtenBest ? `Kỷ lục ${writtenBest}%` : "Làm bài →"}</span>
                </button>

                <button
                  type="button"
                  onclick="App.openGatekeeperExam('AUDIO')"
                  class="w-full py-2.5 px-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 hover:border-cyan-400 font-bold text-xs transition flex items-center justify-between"
                >
                  <span class="flex items-center gap-2"><i class="fa-solid fa-microphone-lines text-rose-500"></i> Đề Nghe & Nói AI (15 câu)</span>
                  <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-mono text-[10px]">${audioBest ? `${audioBest}%` : "15 câu →"}</span>
                </button>
              </div>
            </div>

            <!-- 3. Compact 6x2 Mini-Map of Current Phase (Takes only ~110px height!) -->
            <div class="academic-card p-4 space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Chuyển nhanh (${currentPhaseObj.name})</span>
                <span class="text-[11px] font-mono font-bold text-slate-400">${phaseDays.filter(d => this.state.completedRoadmapDays[d.day]).length}/12</span>
              </div>
              <div class="grid grid-cols-6 gap-1.5">
                ${phaseDays.map(d => {
                  const isDone = Boolean(this.state.completedRoadmapDays[d.day]);
                  const isUnlocked = this.isRoadmapDayUnlocked(d.day);
                  const isCurrent = this.state.activeRoadmapDay === d.day;
                  let pillCls = "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed";
                  if (isUnlocked) pillCls = "bg-white text-slate-700 border-slate-200 hover:border-indigo-400 cursor-pointer";
                  if (isDone) pillCls = "bg-emerald-50 text-emerald-700 border-emerald-300 font-extrabold cursor-pointer";
                  if (isCurrent) pillCls = "bg-indigo-600 text-white border-indigo-600 font-extrabold shadow-sm cursor-pointer";

                  return `
                    <button
                      type="button"
                      onclick="App.selectRoadmapDay(${d.day})"
                      title="Ngày ${d.day}: ${this.escapeRmHtml(d.title)}"
                      class="h-8 rounded-lg border font-mono text-xs font-semibold flex items-center justify-center transition relative ${pillCls}"
                    >
                      ${String(d.day).padStart(2, "0")}
                      ${d.videoLecture ? `<span class="w-1.5 h-1.5 rounded-full ${isCurrent ? "bg-amber-300" : "bg-rose-500"} absolute top-0.5 right-0.5"></span>` : ""}
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          </aside>
        </div>
      </div>
    `;
  }
});
