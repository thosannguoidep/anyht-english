Object.assign(window.App, {
  // ============================================================================
  // ÔN TẬP TỔNG HỢP & THI THỬ CUỐI KỲ — TIẾNG ANH CHUYÊN NGÀNH 1
  // - ĐÃ LOẠI BỎ HOÀN TOÀN PHẦN TỪ VỰNG & GÕ TỪ
  // - GỘP CHUNG TOÀN BỘ UNIT 1 -> UNIT 8 + ĐỀ CƯƠNG CUỐI KHÓA (TRANG 54–66)
  // - HIỂN THỊ ĐẦY ĐỦ 100% CÁC CÂU HỎI (KHÔNG CHIA LÔ ẨN BỚT CÂU)
  // - XÁO TRỘN LẠI TOÀN BỘ THỨ TỰ CÂU HỎI & VỊ TRÍ ĐÁP ÁN SAU MỖI LẦN ÔN
  // ============================================================================

  tacn1UnitRegistry: [
    { id: "unit1", badge: "Unit 1", title: "Working in IT" },
    { id: "unit2", badge: "Unit 2", title: "IT Systems" },
    { id: "unit3", badge: "Unit 3", title: "Data Communication" },
    { id: "unit4", badge: "Unit 4", title: "Databases" },
    { id: "unit5", badge: "Unit 5", title: "Choice & Costs" },
    { id: "unit6", badge: "Unit 6", title: "Interactions" },
    { id: "unit7", badge: "Unit 7", title: "Development" },
    { id: "unit8", badge: "Unit 8", title: "IT Solutions" },
    { id: "revision", badge: "Đề cương", title: "End-of-Course Revision" }
  ],

  renderTacn1KeepScroll() {
    const y = window.scrollY;
    this.render();
    window.scrollTo({ top: y, behavior: "instant" });
  },

  stripOptionPrefix(optText) {
    return String(optText || "").replace(/^([A-D][\.\)]\s*)+/i, "").trim();
  },

  stripQuestionNumber(qText) {
    return String(qText || "").replace(/^(Question\s*\d+[\.:]|\d+[\.:])\s*/i, "").trim();
  },

  shuffleMcqOptionsSmart(rawOptions, rawCorrectIdx) {
    const labels = ["A", "B", "C", "D"];
    const bodies = (rawOptions || []).map(o => this.stripOptionPrefix(o));
    if (bodies.length < 2) {
      return { options: rawOptions || [], correct: rawCorrectIdx || 0 };
    }

    const hasPositionalRef = bodies.some(txt =>
      /\b(all of the above|none of the above|both a and b|both b and c|a and b|a & b|cả a và b|tất cả các đáp án)\b/i.test(txt)
    );

    const indices = bodies.map((_, idx) => idx);
    const perm = hasPositionalRef ? indices : this.shuffleArray(indices);
    const newOptions = perm.map((oldIdx, newIdx) => `${labels[newIdx]}. ${bodies[oldIdx]}`);
    const newCorrect = Math.max(0, perm.indexOf(rawCorrectIdx));

    return {
      options: newOptions,
      correct: newCorrect
    };
  },

  // 1. GỘP ĐẦY ĐỦ PART 1: MULTIPLE CHOICE CỦA UNIT 1 -> 8 + ĐỀ CƯƠNG
  getMergedTacn1McqPool() {
    const seen = new Set();
    const pool = [];

    // Đưa Đề cương lên trước để giữ nhãn Đề cương cho các câu trọng tâm, sau đó gộp hết toàn bộ câu của Unit 1 -> 8
    const orderedUnits = [
      this.tacn1UnitRegistry[8],
      ...this.tacn1UnitRegistry.slice(0, 8)
    ];

    orderedUnits.forEach(uMeta => {
      const unitObj = this.getUnitById(uMeta.id);
      (unitObj?.mcqs || []).forEach(m => {
        const cleanQ = this.stripQuestionNumber(m.q);
        const dedupeKey = `${cleanQ.toLowerCase()}__${(m.options || []).map(o => this.stripOptionPrefix(o).toLowerCase()).join("|")}`;
        if (!cleanQ || seen.has(dedupeKey)) return;
        seen.add(dedupeKey);

        pool.push({
          uid: `mcq-${uMeta.id}-${m.id}`,
          unitId: uMeta.id,
          unitBadge: uMeta.badge,
          origId: m.id,
          q: cleanQ,
          rawOptions: m.options || [],
          rawCorrect: m.correct,
          explanation: m.explanation || "Đối chiếu ngữ cảnh câu và thuật ngữ chuyên ngành CNTT để chọn đáp án chính xác."
        });
      });
    });

    // Gộp thêm toàn bộ câu Ngữ pháp & Từ vựng lọc từ giáo trình gốc Pearson (Language & Vocabulary-in-context)
    (window.Tacn1ExamBank?.textbookGrammarMcqs || []).forEach(gm => {
      const cleanQ = this.stripQuestionNumber(gm.q);
      const dedupeKey = `${cleanQ.toLowerCase()}__${(gm.options || []).map(o => this.stripOptionPrefix(o).toLowerCase()).join("|")}`;
      if (!cleanQ || seen.has(dedupeKey)) return;
      seen.add(dedupeKey);

      pool.push({
        uid: `mcq-pearson-${gm.id}`,
        unitId: "pearson_textbook",
        unitBadge: gm.unitBadge || "Pearson Giáo trình",
        origId: gm.id,
        q: cleanQ,
        rawOptions: gm.options || [],
        rawCorrect: gm.correct,
        explanation: gm.explanation || ""
      });
    });

    return pool;
  },

  // 2. PHÂN LOẠI RÕ BÀI ĐỌC CLOZE: SÁCH GIÁO TRÌNH PEARSON vs BÀI TẬP & ĐỀ CƯƠNG
  getMergedTacn1ClozePassagesPool(sourceCategory = "ALL") {
    const configs = [
      // Nhóm 1: Sách giáo trình Pearson gốc (English for Information Technology 2)
      { key: "unit1_pds", isTextbook: true, unitBadge: "Sách Giáo Trình • Unit 1 Trang 11", label: "PDS (Pacific Digital Solutions) & Technical Officer" },
      { key: "unit2_os_projector", isTextbook: true, unitBadge: "Sách Giáo Trình • Unit 2 Trang 16 & 18", label: "Connecting a Projector & Reinstalling an OS" },

      // Nhóm 2: Tờ Bài tập thực hành các Unit & Đề cương cuối khóa (Trang 59–61)
      { key: "unit1", isTextbook: false, unitBadge: "Bài Tập Unit 1 • Đề cương P1", label: "Apple Inc." },
      { key: "unit2", isTextbook: false, unitBadge: "Bài Tập Unit 2", label: "IT Systems" },
      { key: "unit3", isTextbook: false, unitBadge: "Bài Tập Unit 3", label: "Introduction to Data Communication" },
      { key: "unit4", isTextbook: false, unitBadge: "Bài Tập Unit 4", label: "Database Concepts & Document Stores" },
      { key: "unit5", isTextbook: false, unitBadge: "Bài Tập Unit 5", label: "Web Hosting Services / IT Costs" },
      { key: "unit6", isTextbook: false, unitBadge: "Bài Tập Unit 6", label: "E-Commerce and Online Transactions" },
      { key: "unit7", isTextbook: false, unitBadge: "Bài Tập Unit 7 • Đề cương P2", label: "Software Development" },
      { key: "unit8", isTextbook: false, unitBadge: "Bài Tập Unit 8 • Đề cương P3", label: "Help Desk Technician Job" },
      { key: "revision_p4", isTextbook: false, unitBadge: "Bài Tập Đề cương P4 • Trang 61", label: "Introduction to Databases" }
    ];

    return configs
      .filter(cfg => {
        if (sourceCategory === "TEXTBOOK") return cfg.isTextbook === true;
        if (sourceCategory === "EXERCISE") return cfg.isTextbook === false;
        return true;
      })
      .map(cfg => {
        const data = this.espClozePassages?.[cfg.key];
        if (!data) return null;
        return {
          ...cfg,
          passageData: data
        };
      })
      .filter(Boolean);
  },

  // 3. GỘP ĐẦY ĐỦ PART 3: TOÀN BỘ CẶP NỐI THUẬT NGỮ CỦA UNIT 1 -> 8 + 3 BẢNG ĐỀ CƯƠNG
  getMergedTacn1MatchingPool(strictRevisionOnly = false) {
    const pool = [];
    const rev = window.RevisionData;

    if (Array.isArray(rev?.matchingSets)) {
      rev.matchingSets.forEach((setObj, sIdx) => {
        (setObj.items || []).forEach(item => {
          const cleanTerm = String(item.term || "").replace(/^\d+\.\s*/, "").trim();
          const cleanDef = String(item.definition || "").replace(/^[A-Z]\.\s*/i, "").trim();
          if (cleanTerm && cleanDef) {
            pool.push({
              uid: `mat-rev-${sIdx}-${item.id}`,
              unitBadge: `Đề cương M${sIdx + 1}`,
              unitRef: rev,
              cleanTerm,
              cleanDef
            });
          }
        });
      });
    }

    if (!strictRevisionOnly) {
      ["unit1", "unit2", "unit3", "unit4", "unit5", "unit6", "unit7", "unit8"].forEach((uid, idx) => {
        const u = this.getUnitById(uid);
        (u?.matching || []).forEach(item => {
          const cleanTerm = String(item.term || "").replace(/^\d+\.\s*/, "").trim();
          const cleanDef = String(item.definition || "").replace(/^[A-Z]\.\s*/i, "").trim();
          if (cleanTerm && cleanDef) {
            pool.push({
              uid: `mat-${uid}-${item.id}`,
              unitBadge: `Unit ${idx + 1}`,
              unitRef: u,
              cleanTerm,
              cleanDef
            });
          }
        });
      });
    }

    const seenTerms = new Set();
    return pool.filter(item => {
      const k = item.cleanTerm.toLowerCase();
      if (seenTerms.has(k)) return false;
      seenTerms.add(k);
      return true;
    });
  },

  // Chia ĐẦY ĐỦ 100% các cặp nối đã xáo trộn thành các bảng A–J liên tiếp (không bỏ sót bất kỳ cặp nào)
  buildAllShuffledMatchingBoards(allPairs) {
    const shuffled = this.shuffleArray(allPairs);
    const letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
    const boards = [];

    for (let offset = 0; offset < shuffled.length; offset += 10) {
      const chunk = shuffled.slice(offset, offset + 10);
      const boardIdx = boards.length;
      const shuffledDefsSource = this.shuffleArray(chunk);
      const letterByUid = {};

      const defs = shuffledDefsSource.map((item, idx) => {
        const letter = letters[idx];
        letterByUid[item.uid] = letter;
        return {
          letter,
          uid: item.uid,
          cleanDef: item.cleanDef,
          ownerTerm: item.cleanTerm
        };
      });

      const terms = this.shuffleArray(chunk).map((item, idx) => ({
        globalNumber: offset + idx + 1,
        number: idx + 1,
        uid: item.uid,
        unitBadge: item.unitBadge,
        unitRef: item.unitRef,
        cleanTerm: item.cleanTerm,
        correctLetter: letterByUid[item.uid]
      }));

      boards.push({
        boardId: `board-${boardIdx + 1}`,
        boardNumber: boardIdx + 1,
        rangeLabel: `Câu ${offset + 1} – ${offset + chunk.length}`,
        lettersRange: `A–${letters[chunk.length - 1]}`,
        terms,
        defs,
        activeTermUid: terms[0]?.uid || null
      });
    }

    return boards;
  },

  // 4. GỘP ĐẦY ĐỦ PART 4: TOÀN BỘ CÂU DỊCH ANH ⇄ VIỆT CỦA UNIT 1 -> 8 + ĐỀ CƯƠNG
  getMergedTacn1TranslationPool(strictRevisionOnly = false) {
    const seen = new Set();
    const pool = [];

    const addFromUnit = (uObj, badge) => {
      if (!uObj) return;
      const cat = this.getCategorizedTranslations(uObj);
      [...(cat.enToVi || []), ...(cat.viToEn || [])].forEach(tr => {
        const cleanSrc = String(tr.source || "").replace(/^\d+\.\s*/, "").trim();
        const key = cleanSrc.toLowerCase();
        if (!cleanSrc || seen.has(key)) return;
        seen.add(key);

        pool.push({
          uid: `tr-${uObj.id}-${tr.id}`,
          origId: tr.id,
          unitId: uObj.id,
          unitBadge: badge,
          direction: tr.direction || (this.isVietnameseText?.(cleanSrc) ? "VI_TO_EN" : "EN_TO_VI"),
          source: cleanSrc,
          modelAnswer: tr.modelAnswer,
          keywords: tr.keywords || []
        });
      });
    };

    addFromUnit(window.RevisionData, "Đề cương");
    if (!strictRevisionOnly) {
      ["unit1", "unit2", "unit3", "unit4", "unit5", "unit6", "unit7", "unit8"].forEach((uid, idx) => {
        addFromUnit(this.getUnitById(uid), `Unit ${idx + 1}`);
      });
    }

    return pool;
  },

  // ============================================================================
  // KHỞI TẠO STATE & XÁO TRỘN TOÀN BỘ CÂU HỎI SAU MỖI LẦN ÔN
  // ============================================================================
  ensureTacn1FinalState() {
    if (!this.state.tacn1Final || this.state.tacn1Final.schemaVersion !== 7) {
      let savedHistory = [];
      try {
        savedHistory = JSON.parse(localStorage.getItem("anyht_tacn1_final_history") || "[]");
        if (!Array.isArray(savedHistory)) savedHistory = [];
      } catch (e) {
        savedHistory = [];
      }

      this.state.tacn1Final = {
        schemaVersion: 7,
        subTab: "part1_listening", // part1_listening | part1_mcq | part3_reading_textbook | part3_reading_exercise | part3_matching | part4_translation | mock_exam
        roundNo: 1,

        // Part 1 Listening (Giáo trình Pearson Tracks + Gap-fill talks, xáo trộn mỗi lượt)
        fullListeningTracks: [],
        fullListeningMcqAnswers: {},
        fullListeningShowScript: {},
        fullListeningTalks: [],
        fullListeningTalkAnswers: {},

        // Part 2 Grammar & Vocab MCQ (Đầy đủ câu MCQ gộp 8 Unit + Đề cương + Giáo trình Pearson)
        fullMcqItems: [],
        fullMcqAnswers: {},
        fullMcqFilter: "ALL", // ALL | UNANSWERED | WRONG | CORRECT
        fullMcqSearch: "",

        // Part 3A — READING SÁCH GIÁO TRÌNH PEARSON (TÁCH RIÊNG 100%, KHÔNG ĐỂ CHUNG BÀI TẬP)
        textbookReadingFilter: "ALL", // ALL | COMP | CLOZE
        textbookReadingCompSets: [],
        textbookClozePassages: [],

        // Part 3B — READING TỜ BÀI TẬP & ĐỀ CƯƠNG (TÁCH RIÊNG 100%, KHÔNG ĐỂ CHUNG GIÁO TRÌNH)
        exerciseReadingFilter: "ALL", // ALL | CLOZE | COMP
        exerciseClozePassages: [],
        exerciseReadingCompSets: [],

        // Bản đồ lưu đáp án Reading chung theo ID bài đọc
        fullReadingCompAnswers: {},
        fullReadingCompShowVi: {},
        fullClozeWordBanks: {},
        fullClozeAnswers: {},
        fullClozeShowVi: {},

        // Matching: Đầy đủ tất cả các cặp nối từ chia thành toàn bộ các bảng A–J đã xáo trộn
        fullMatchTotalPairs: 0,
        fullMatchBoards: [],
        fullMatchAnswers: {},

        // Part 4 Translation: Đầy đủ tất cả các câu dịch Anh -> Việt & Việt -> Anh đã xáo trộn
        fullTransItems: [],
        fullTransResults: {},
        fullTransDirection: "ALL", // ALL | EN_TO_VI | VI_TO_EN
        fullTransShowModels: false,

        // Phòng Kiểm Tra Thử 70 Câu Chuẩn Mẫu Đề Thi Trường (60 phút • Thang điểm 10.00)
        examSourceMode: "revision_focus",
        paper: null,
        paperNo: savedHistory.length + 1,
        ansMap: {},
        translationInputs: {},
        flaggedMap: {},
        submitted: false,
        showExamBilingual: false,
        durationSeconds: 60 * 60,
        timeLeft: 60 * 60,
        timerRunning: false,
        timerId: null,
        mobileNavOpen: false,
        lastResult: null,
        history: savedHistory
      };

      this.reshuffleAllTacn1Review(false);
    }
    return this.state.tacn1Final;
  },

  reshuffleAllTacn1Review(notify = true, targetPart = "ALL") {
    const st = this.state.tacn1Final;
    if (!st) return;
    const bank = window.Tacn1ExamBank || {};

    if (targetPart === "ALL" || targetPart === "LISTENING") {
      this.stopTacn1Audio?.();
      st.fullListeningTracks = this.shuffleArray([...(bank.textbookListeningTracks || [])]).map(tr => ({
        ...tr,
        questions: this.shuffleArray([...(tr.questions || [])]).map(q => {
          const sh = this.shuffleMcqOptionsSmart(q.options, q.correct);
          return { ...q, options: sh.options, correct: sh.correct };
        })
      }));
      st.fullListeningTalks = this.shuffleArray([...(bank.listeningGapTalks || [])]).map(tk => ({
        ...tk,
        wordBank: this.shuffleArray([...(tk.wordBank || [])])
      }));
      st.fullListeningMcqAnswers = {};
      st.fullListeningTalkAnswers = {};
      st.fullListeningShowScript = {};
    }

    if (targetPart === "ALL" || targetPart === "MCQ") {
      st.fullMcqItems = this.shuffleArray(this.getMergedTacn1McqPool()).map(item => {
        const sh = this.shuffleMcqOptionsSmart(item.rawOptions, item.rawCorrect);
        return {
          ...item,
          options: sh.options,
          correct: sh.correct
        };
      });
      st.fullMcqAnswers = {};
    }

    const mapReadingCompList = list =>
      this.shuffleArray([...list]).map(rc => ({
        ...rc,
        questions: this.shuffleArray((rc.questions || []).map((q, origIdx) => ({ ...q, _origIdx: origIdx }))).map(q => {
          const sh = this.shuffleMcqOptionsSmart(q.options, q.correct);
          return {
            ...q,
            uid: `${rc.id}-q-${q.id || q._origIdx + 1}`,
            cleanQ: q.q.replace(/^\[[^\]]+\]\s*/, ""),
            tag: (q.q.match(/^\[([^\]]+)\]/) || [])[1] || rc.unitBadge,
            options: sh.options,
            correct: sh.correct
          };
        })
      }));

    // Tách biệt hoàn toàn làm mới Reading Sách Giáo Trình vs Reading Bài Tập
    if (targetPart === "ALL" || targetPart === "READING_TEXTBOOK") {
      const textbookRcs = (bank.readingComprehensionSets || []).filter(rc => rc.isPearsonOriginal === true);
      st.textbookReadingCompSets = mapReadingCompList(textbookRcs);
      st.textbookReadingCompSets.forEach(rc => {
        delete st.fullReadingCompShowVi[rc.id];
        rc.questions.forEach(q => { delete st.fullReadingCompAnswers[q.uid]; });
      });

      const tbPassages = this.shuffleArray(this.getMergedTacn1ClozePassagesPool("TEXTBOOK"));
      if (!st.fullClozeWordBanks) st.fullClozeWordBanks = {};
      tbPassages.forEach(p => {
        st.fullClozeWordBanks[p.key] = this.shuffleArray([...(p.passageData.wordBank || [])]);
        delete st.fullClozeAnswers[p.key];
        delete st.fullClozeShowVi[p.key];
      });
      st.textbookClozePassages = tbPassages;
    }

    if (targetPart === "ALL" || targetPart === "READING_EXERCISE" || targetPart === "CLOZE") {
      const exerciseRcs = (bank.readingComprehensionSets || []).filter(rc => rc.isPearsonOriginal !== true);
      st.exerciseReadingCompSets = mapReadingCompList(exerciseRcs);
      st.exerciseReadingCompSets.forEach(rc => {
        delete st.fullReadingCompShowVi[rc.id];
        rc.questions.forEach(q => { delete st.fullReadingCompAnswers[q.uid]; });
      });

      const exPassages = this.shuffleArray(this.getMergedTacn1ClozePassagesPool("EXERCISE"));
      if (!st.fullClozeWordBanks) st.fullClozeWordBanks = {};
      exPassages.forEach(p => {
        st.fullClozeWordBanks[p.key] = this.shuffleArray([...(p.passageData.wordBank || [])]);
        delete st.fullClozeAnswers[p.key];
        delete st.fullClozeShowVi[p.key];
      });
      st.exerciseClozePassages = exPassages;
    }

    if (targetPart === "ALL" || targetPart === "MATCHING") {
      const allPairs = this.getMergedTacn1MatchingPool(false);
      st.fullMatchTotalPairs = allPairs.length;
      st.fullMatchBoards = this.buildAllShuffledMatchingBoards(allPairs);
      st.fullMatchAnswers = {};
    }

    if (targetPart === "ALL" || targetPart === "TRANSLATION") {
      st.fullTransItems = this.shuffleArray(this.getMergedTacn1TranslationPool(false));
      st.fullTransResults = {};
    }

    if (notify) {
      st.roundNo = (st.roundNo || 1) + 1;
      this.render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      const labelMap = {
        ALL: "toàn bộ các mục ôn tập (Listening • Trắc nghiệm • Reading Giáo trình • Reading Bài tập • Nối từ • Dịch câu)",
        LISTENING: "toàn bộ các Track Nghe giáo trình Pearson & vị trí đáp án",
        MCQ: `toàn bộ ${st.fullMcqItems.length} câu Trắc nghiệm & vị trí đáp án A/B/C/D`,
        READING_TEXTBOOK: `phần Reading trong Sách Giáo Trình Pearson (${st.textbookReadingCompSets.length} bài đọc hiểu & ${st.textbookClozePassages.length} bài khóa điền từ)`,
        READING_EXERCISE: `phần Reading Bài Tập & Đề Cương (${st.exerciseClozePassages.length} bài tập điền từ & ${st.exerciseReadingCompSets.length} bài đọc hiểu thực hành)`,
        CLOZE: `phần Bài tập Điền từ đoạn văn (${st.exerciseClozePassages.length} bài)`,
        MATCHING: `toàn bộ ${st.fullMatchTotalPairs} câu Nối thuật ngữ & cột A–J`,
        TRANSLATION: `toàn bộ ${st.fullTransItems.length} câu Dịch song ngữ`
      };
      this.toast(
        `Đã làm mới & xáo trộn ngẫu nhiên <strong>${labelMap[targetPart] || labelMap.ALL}</strong> (Lượt ôn #${st.roundNo})!`,
        "success"
      );
    }
  },

  switchTacn1SubTab(subTab) {
    const st = this.ensureTacn1FinalState();
    if (subTab !== "mock_exam") {
      this.stopTacn1FinalTimer(true);
      this.stopTacn1Audio();
    }
    st.subTab = subTab;
    this.render();
  },

  scrollToTacn1Section(domId) {
    const el = document.getElementById(domId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  },

  // ============================================================================
  // TƯƠNG TÁC PHẦN 1: FULL MULTIPLE CHOICE (ĐẦY ĐỦ 220 CÂU XÁO TRỘN)
  // ============================================================================
  answerFullTacn1Mcq(uid, choiceIdx) {
    const st = this.ensureTacn1FinalState();
    const item = (st.fullMcqItems || []).find(x => x.uid === uid);
    if (!item) return;
    st.fullMcqAnswers[uid] = choiceIdx;
    if (choiceIdx === item.correct) {
      window.AudioEngine?.playTone?.("success");
      this.awardXpOnce?.(`tacn1_mcq:${item.uid}`, 3);
    } else {
      window.AudioEngine?.playTone?.("error");
      this.recordMistake?.({
        id: `tacn1_mcq:${item.uid}`,
        source: "tacn1",
        sourceLabel: "Ôn Thi TACN 1",
        category: "mcq",
        categoryLabel: "Trắc nghiệm",
        unitBadge: item.unitBadge || "",
        question: item.q,
        options: item.options || [],
        correctIndex: item.correct,
        correctAnswer: this.stripOptionPrefix(item.options?.[item.correct] || ""),
        userWrongAnswer: this.stripOptionPrefix(item.options?.[choiceIdx] || ""),
        explanation: item.explanation || ""
      });
    }
    this.renderTacn1KeepScroll();
  },

  setFullTacn1McqFilter(filter) {
    const st = this.ensureTacn1FinalState();
    st.fullMcqFilter = filter;
    this.renderTacn1KeepScroll();
  },

  setFullTacn1McqSearch(val) {
    const st = this.ensureTacn1FinalState();
    st.fullMcqSearch = val;
    this.renderTacn1KeepScroll();
    const el = document.getElementById("tacn1FullMcqSearchInput");
    if (el) {
      el.focus({ preventScroll: true });
      el.setSelectionRange(el.value.length, el.value.length);
    }
  },

  renderFullMcqSectionHtml() {
    const st = this.ensureTacn1FinalState();
    const allItems = st.fullMcqItems || [];

    let answeredCount = 0;
    let correctCount = 0;
    allItems.forEach(it => {
      const c = st.fullMcqAnswers[it.uid];
      if (c !== undefined) {
        answeredCount++;
        if (c === it.correct) correctCount++;
      }
    });
    const wrongCount = answeredCount - correctCount;

    const qSearch = String(st.fullMcqSearch || "").trim().toLowerCase();
    const visibleItems = allItems.filter(it => {
      const c = st.fullMcqAnswers[it.uid];
      if (st.fullMcqFilter === "UNANSWERED" && c !== undefined) return false;
      if (st.fullMcqFilter === "WRONG" && (c === undefined || c === it.correct)) return false;
      if (st.fullMcqFilter === "CORRECT" && c !== it.correct) return false;
      if (qSearch) {
        const hay = `${it.q} ${(it.options || []).join(" ")} ${it.unitBadge}`.toLowerCase();
        if (!hay.includes(qSearch)) return false;
      }
      return true;
    });

    return `
      <section id="tacn1-sec-part1" class="space-y-4">
        <div class="academic-card p-5 space-y-4 border-indigo-100 bg-gradient-to-r from-indigo-50/50 via-white to-white">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <span class="text-[11px] font-mono font-bold uppercase text-indigo-600 block">
                PART 1: MULTIPLE CHOICE — ĐẦY ĐỦ ${allItems.length} CÂU GỘP UNIT 1–8 & ĐỀ CƯƠNG
              </span>
              <h2 class="text-base sm:text-lg font-display font-extrabold text-slate-900">
                Phần I: Trắc Nghiệm Tổng Hợp (Đã làm ${answeredCount}/${allItems.length} • Đúng ${correctCount} • Sai ${wrongCount})
              </h2>
            </div>

            <button
              type="button"
              onclick="App.reshuffleAllTacn1Review(true, 'MCQ')"
              class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition inline-flex items-center gap-1.5 self-start lg:self-auto shrink-0"
            >
              <i class="fa-solid fa-shuffle text-amber-300"></i>
              <span>Làm Mới & Xáo Trộn ${allItems.length} Câu</span>
            </button>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div class="flex flex-wrap gap-1.5">
              ${[
                { id: "ALL", label: `Đầy đủ tất cả (${allItems.length})` },
                { id: "UNANSWERED", label: `Chưa làm (${allItems.length - answeredCount})` },
                { id: "WRONG", label: `Làm sai (${wrongCount})` },
                { id: "CORRECT", label: `Đã đúng (${correctCount})` }
              ].map(f => `
                <button
                  type="button"
                  onclick="App.setFullTacn1McqFilter('${f.id}')"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                    st.fullMcqFilter === f.id
                      ? "bg-indigo-600 border-indigo-600 text-white"
                      : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                  }"
                >
                  ${f.label}
                </button>
              `).join("")}
            </div>

            <div class="relative sm:w-64">
              <i class="fa-solid fa-magnifying-glass text-slate-400 text-xs absolute left-3 top-1/2 -translate-y-1/2"></i>
              <input
                id="tacn1FullMcqSearchInput"
                type="text"
                value="${st.fullMcqSearch || ""}"
                oninput="App.setFullTacn1McqSearch(this.value)"
                placeholder="Tìm nhanh câu hỏi..."
                class="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:outline-none text-xs text-slate-800"
              />
            </div>
          </div>
        </div>

        ${visibleItems.length === 0 ? `
          <div class="academic-card p-6 text-center text-xs text-slate-500">
            Không có câu trắc nghiệm nào trong bộ lọc hiện tại. Nhấn <strong>Đầy đủ tất cả (${allItems.length})</strong> để hiện toàn bộ câu hỏi.
          </div>
        ` : `
          <div class="space-y-3.5">
            ${visibleItems.map((item, idx) => {
              const chosen = st.fullMcqAnswers[item.uid];
              const answered = chosen !== undefined;
              const ok = chosen === item.correct;
              const origOrderNum = allItems.indexOf(item) + 1;
              return `
                <div class="academic-card p-5 border-2 ${
                  answered ? (ok ? "border-emerald-500" : "border-rose-400") : "border-slate-200"
                } space-y-3">
                  <div class="flex items-start justify-between gap-3">
                    <p class="font-bold text-sm text-slate-900 leading-relaxed">
                      <span class="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white font-mono text-xs mr-2">
                        Câu ${origOrderNum || idx + 1}
                      </span>
                      ${item.q}
                    </p>
                    <span class="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold shrink-0">
                      ${item.unitBadge}
                    </span>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    ${item.options.map((opt, oIdx) => {
                      let cls = "bg-slate-50 border-slate-200 text-slate-700 hover:border-indigo-400";
                      if (answered) {
                        if (oIdx === item.correct) cls = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold";
                        else if (oIdx === chosen) cls = "bg-rose-50 border-rose-500 text-rose-800 font-semibold";
                      }
                      return `
                        <button
                          type="button"
                          onclick="App.answerFullTacn1Mcq('${item.uid}', ${oIdx})"
                          class="text-left px-4 py-3 rounded-xl border text-xs sm:text-[13px] transition ${cls}"
                        >
                          ${opt}
                        </button>
                      `;
                    }).join("")}
                  </div>

                  ${answered ? `
                    <div class="p-3.5 rounded-xl text-xs ${
                      ok ? "bg-emerald-50/70 border border-emerald-200" : "bg-rose-50/70 border border-rose-200"
                    } space-y-1">
                      <p class="font-extrabold ${ok ? "text-emerald-700" : "text-rose-700"}">
                        ${ok ? "✓ Chính xác!" : `✗ Chưa đúng — Đáp án đúng: ${item.options[item.correct] || ""}`}
                      </p>
                      <p class="text-slate-700 leading-relaxed">${item.explanation}</p>
                    </div>
                  ` : ""}
                </div>
              `;
            }).join("")}
          </div>
        `}
      </section>
    `;
  },

  // ============================================================================
  // TƯƠNG TÁC PHẦN 2: FULL READING CLOZE (ĐẦY ĐỦ TẤT CẢ 9 BÀI ĐỌC = 90 CHỖ TRỐNG)
  // ============================================================================
  chooseFullTacn1Cloze(passageKey, blankIdx, val) {
    const st = this.ensureTacn1FinalState();
    if (!st.fullClozeAnswers[passageKey]) st.fullClozeAnswers[passageKey] = {};
    st.fullClozeAnswers[passageKey][blankIdx] = val;
    const allCloze = [...(st.textbookClozePassages || []), ...(st.exerciseClozePassages || [])];
    const pWrap = allCloze.find(p => p.key === passageKey);
    const blankObj = (pWrap?.passageData?.blanks || []).find(b => b.index === blankIdx);
    if (blankObj && val) {
      if (val.toLowerCase() === blankObj.answer.toLowerCase()) {
        // Tự động gỡ từ đã trả lời đúng khỏi các ô khác đang chọn sai trùng từ trong cùng bài đọc
        const pData = pWrap?.passageData || {};
        const wordBank = st.fullClozeWordBanks[passageKey] || pData.wordBank || [];
        const totalSameInBank = wordBank.filter(w => String(w).toLowerCase() === val.toLowerCase()).length || 1;
        const solvedSameCount = (pData.blanks || []).filter(b => {
          const v = st.fullClozeAnswers[passageKey]?.[b.index] || "";
          return v.toLowerCase() === val.toLowerCase() && b.answer.toLowerCase() === val.toLowerCase();
        }).length;
        if (solvedSameCount >= totalSameInBank) {
          (pData.blanks || []).forEach(b => {
            if (b.index === blankIdx) return;
            const otherVal = st.fullClozeAnswers[passageKey]?.[b.index] || "";
            if (otherVal.toLowerCase() === val.toLowerCase() && b.answer.toLowerCase() !== val.toLowerCase()) {
              delete st.fullClozeAnswers[passageKey][b.index];
            }
          });
        }
        window.AudioEngine?.playTone?.("success");
        this.awardXpOnce?.(`tacn1_cloze:${passageKey}:${blankIdx}`, 3);
      } else {
        window.AudioEngine?.playTone?.("error");
        const pData = pWrap?.passageData || {};
        const optInfo = this.buildMistakeMcqOptions?.(blankObj.answer, st.fullClozeWordBanks[passageKey] || pData.wordBank || [], val) || { options: [], correctIndex: -1 };
        const snippet = this.extractClozeSnippet?.(pData.paragraphs || [], blankIdx) || "";
        this.recordMistake?.({
          id: `tacn1_cloze:${passageKey}:${blankIdx}`,
          source: "tacn1",
          sourceLabel: "Ôn Thi TACN 1",
          category: "cloze",
          categoryLabel: "Điền từ đoạn văn",
          unitBadge: pWrap?.unitBadge || pWrap?.label || "",
          question: `Điền từ thích hợp vào chỗ trống (${blankIdx}) trong bài đọc "${pWrap?.label || passageKey}":`,
          context: snippet,
          options: optInfo.options,
          correctIndex: optInfo.correctIndex,
          correctAnswer: blankObj.answer,
          userWrongAnswer: val,
          explanation: blankObj.hint || blankObj.explanation || `Từ cần điền cho chỗ trống (${blankIdx}) là "${blankObj.answer}".`
        });
      }
    }
    this.renderTacn1KeepScroll();
  },

  toggleFullTacn1ClozeVi(passageKey) {
    const st = this.ensureTacn1FinalState();
    st.fullClozeShowVi[passageKey] = !st.fullClozeShowVi[passageKey];
    this.renderTacn1KeepScroll();
  },

  renderTacn1ClozeListHtml(passages, categoryMeta) {
    const st = this.ensureTacn1FinalState();
    let totalBlanks = 0;
    let totalCorrect = 0;
    passages.forEach(p => {
      const ansMap = st.fullClozeAnswers[p.key] || {};
      (p.passageData.blanks || []).forEach(b => {
        totalBlanks++;
        if (String(ansMap[b.index] || "").toLowerCase() === b.answer.toLowerCase()) {
          totalCorrect++;
        }
      });
    });

    const isTb = categoryMeta.isTextbook;

    return `
      <section class="space-y-4">
        <div class="academic-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          isTb
            ? "border-amber-200 bg-gradient-to-r from-amber-50/60 via-white to-white"
            : "border-emerald-200 bg-gradient-to-r from-emerald-50/60 via-white to-white"
        }">
          <div>
            <span class="text-[11px] font-mono font-bold uppercase ${isTb ? "text-amber-700" : "text-emerald-700"} block">
              ${categoryMeta.tagLabel}
            </span>
            <h3 class="text-sm sm:text-base font-display font-extrabold text-slate-900">
              ${categoryMeta.heading} — Đúng ${totalCorrect}/${totalBlanks} vị trí (${passages.length} bài)
            </h3>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold self-start sm:self-auto ${
            isTb ? "bg-amber-100 text-amber-900" : "bg-emerald-100 text-emerald-800"
          }">
            ${isTb ? "📘 Trích từ Sách Giáo Trình" : "📝 Trích từ Bài Tập & Đề Cương"}
          </span>
        </div>

        <div class="space-y-6">
          ${passages.map((pWrap, pIdx) => {
            const wordBank = st.fullClozeWordBanks[pWrap.key] || pWrap.passageData.wordBank || [];
            const ansMap = st.fullClozeAnswers[pWrap.key] || {};
            const showVi = Boolean(st.fullClozeShowVi[pWrap.key]);
            const solvedLower = (pWrap.passageData.blanks || [])
              .filter(b => String(ansMap[b.index] || "").toLowerCase() === b.answer.toLowerCase())
              .map(b => b.answer.toLowerCase());
            const pTotalBlanks = (pWrap.passageData.blanks || []).length || 10;
            const pCorrect = solvedLower.length;

            return `
              <div class="academic-card p-5 sm:p-6 space-y-4 border-2 ${isTb ? "border-amber-200/90" : "border-slate-200"}">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold">
                      Bài điền từ ${pIdx + 1}/${passages.length}
                    </span>
                    <span class="px-2.5 py-0.5 rounded-md ${
                      isTb ? "bg-amber-100 text-amber-900" : "bg-indigo-50 text-indigo-700"
                    } text-xs font-bold">
                      ${pWrap.unitBadge}
                    </span>
                    <h4 class="font-display font-extrabold text-sm sm:text-base text-slate-900">
                      ${pWrap.passageData.title}
                    </h4>
                  </div>

                  <div class="flex items-center gap-2">
                    <span class="text-xs font-mono font-bold text-emerald-700">Đúng ${pCorrect}/${pTotalBlanks}</span>
                    <button
                      type="button"
                      onclick="App.toggleFullTacn1ClozeVi('${pWrap.key}')"
                      class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                        showVi
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100"
                      }"
                    >
                      <i class="fa-solid fa-language mr-1"></i>
                      ${showVi ? "Ẩn dịch song ngữ" : "Dịch song ngữ 2 cột"}
                    </button>
                  </div>
                </div>

                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center gap-2">
                  <span class="text-[11px] font-bold uppercase text-slate-500 mr-1">Word Box:</span>
                  ${wordBank.map(w => {
                    const used = solvedLower.includes(String(w).toLowerCase());
                    return `
                      <span class="px-2.5 py-1 rounded-lg font-mono text-xs font-bold border ${
                        used ? "bg-emerald-50 text-emerald-700 border-emerald-300 line-through opacity-60" : "bg-white text-slate-800 border-slate-300"
                      }">
                        ${w}${used ? " ✓" : ""}
                      </span>
                    `;
                  }).join("")}
                </div>

                ${this.renderClozePassageWithSideTranslation(
                  pWrap.key,
                  { ...pWrap.passageData, wordBank },
                  ansMap,
                  "App.chooseFullTacn1Cloze",
                  false,
                  true,
                  showVi,
                  null
                )}
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;
  },

  // ============================================================================
  // TƯƠNG TÁC PHẦN 3: FULL MATCHING (ĐẦY ĐỦ TẤT CẢ 83 CẶP TRÊN CÁC BẢNG A–J XÁO TRỘN)
  // ============================================================================
  selectFullTacn1MatchTerm(boardIdx, termUid) {
    const st = this.ensureTacn1FinalState();
    const board = st.fullMatchBoards?.[boardIdx];
    if (!board) return;
    board.activeTermUid = termUid;
    this.renderTacn1KeepScroll();
  },

  assignFullTacn1MatchLetter(boardIdx, termUid, letter) {
    const st = this.ensureTacn1FinalState();
    const board = st.fullMatchBoards?.[boardIdx];
    if (!board || !termUid) return;

    st.fullMatchAnswers[termUid] = letter;
    const termObj = board.terms.find(t => t.uid === termUid);
    if (termObj && letter) {
      if (letter === termObj.correctLetter) {
        window.AudioEngine?.playTone?.("success");
        this.awardXpOnce?.(`tacn1_match:${termObj.uid || String(termObj.cleanTerm || "").toLowerCase()}`, 3);
        const nextUnfinished = board.terms.find(t => st.fullMatchAnswers[t.uid] !== t.correctLetter);
        board.activeTermUid = nextUnfinished ? nextUnfinished.uid : null;
      } else {
        window.AudioEngine?.playTone?.("error");
        board.activeTermUid = termUid;
        const correctDefObj = (board.defs || []).find(d => d.letter === termObj.correctLetter);
        const wrongDefObj = (board.defs || []).find(d => d.letter === letter);
        if (correctDefObj) {
          const optInfo = this.buildMistakeMcqOptions?.(
            correctDefObj.cleanDef,
            (board.defs || []).map(d => d.cleanDef),
            wrongDefObj?.cleanDef || ""
          ) || { options: [], correctIndex: -1 };
          this.recordMistake?.({
            id: `tacn1_match:${termObj.uid}`,
            source: "tacn1",
            sourceLabel: "Ôn Thi TACN 1",
            category: "matching",
            categoryLabel: "Nối thuật ngữ",
            unitBadge: termObj.unitBadge || "",
            question: `Chọn định nghĩa đúng cho thuật ngữ: "${termObj.cleanTerm}"`,
            options: optInfo.options,
            correctIndex: optInfo.correctIndex,
            correctAnswer: correctDefObj.cleanDef,
            userWrongAnswer: wrongDefObj?.cleanDef || letter,
            explanation: `Thuật ngữ "${termObj.cleanTerm}" tương ứng với định nghĩa: "${correctDefObj.cleanDef}".`
          });
        }
      }
    }
    this.renderTacn1KeepScroll();
  },

  renderFullMatchingSectionHtml() {
    const st = this.ensureTacn1FinalState();
    const boards = st.fullMatchBoards || [];
    const totalPairs = st.fullMatchTotalPairs || 0;

    let totalCorrect = 0;
    boards.forEach(b => {
      b.terms.forEach(t => {
        if (st.fullMatchAnswers[t.uid] === t.correctLetter) totalCorrect++;
      });
    });

    return `
      <section id="tacn1-sec-part3" class="space-y-4">
        <div class="academic-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-amber-200/80 bg-gradient-to-r from-amber-50/50 via-white to-white">
          <div>
            <span class="text-[11px] font-mono font-bold uppercase text-amber-700 block">
              PART 3: MATCHING — ĐẦY ĐỦ ${totalPairs} CÂU NỐI THUẬT NGỮ (${boards.length} BẢNG XÁO TRỘN XUYÊN SUỐT 8 UNIT & ĐỀ CƯƠNG)
            </span>
            <h2 class="text-base sm:text-lg font-display font-extrabold text-slate-900">
              Phần III: Nối Thuật Ngữ Với Định Nghĩa (Đúng ${totalCorrect}/${totalPairs} cặp)
            </h2>
          </div>

          <button
            type="button"
            onclick="App.reshuffleAllTacn1Review(true, 'MATCHING')"
            class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold shadow-sm transition inline-flex items-center gap-1.5 self-start lg:self-auto shrink-0"
          >
            <i class="fa-solid fa-shuffle"></i>
            <span>Làm Mới & Xáo Trộn ${totalPairs} Câu Nối</span>
          </button>
        </div>

        <div class="space-y-6">
          ${boards.map((board, bIdx) => {
            const letters = board.defs.map(d => d.letter);
            const bCorrect = board.terms.filter(t => st.fullMatchAnswers[t.uid] === t.correctLetter).length;

            return `
              <div class="academic-card p-5 space-y-4 border-2 border-slate-200">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div class="flex items-center gap-2">
                    <span class="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold">
                      Bảng nối ${board.boardNumber}/${boards.length}
                    </span>
                    <span class="text-xs font-bold text-slate-700">
                      ${board.rangeLabel} (Nối với cột ${board.lettersRange})
                    </span>
                  </div>
                  <span class="text-xs font-mono font-bold text-emerald-700">
                    Đúng ${bCorrect}/${board.terms.length}
                  </span>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                  <div class="lg:col-span-5 space-y-2">
                    ${board.terms.map(t => {
                      const chosen = st.fullMatchAnswers[t.uid] || "";
                      const isSelected = board.activeTermUid === t.uid;
                      const isOk = chosen === t.correctLetter;
                      const vnInfo = this.getVietnameseInfoForTerm(t.unitRef, t.cleanTerm);
                      return `
                        <div
                          onclick="App.selectFullTacn1MatchTerm(${bIdx}, '${t.uid}')"
                          class="p-3 rounded-xl bg-white cursor-pointer border-2 transition ${
                            chosen
                              ? isOk
                                ? "border-emerald-500 bg-emerald-50/30"
                                : "border-rose-400 bg-rose-50/30"
                              : isSelected
                              ? "border-indigo-600 ring-2 ring-indigo-500/15 bg-indigo-50/20"
                              : "border-slate-200 hover:border-indigo-300"
                          } space-y-1.5"
                        >
                          <div class="flex items-center justify-between gap-2">
                            <div class="min-w-0">
                              <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 mr-1">${t.unitBadge}</span>
                              <span class="font-bold text-xs sm:text-sm text-slate-900">${t.globalNumber}. ${t.cleanTerm}</span>
                            </div>
                            <select
                              onclick="event.stopPropagation()"
                              onchange="App.assignFullTacn1MatchLetter(${bIdx}, '${t.uid}', this.value)"
                              class="px-2 py-1 rounded-lg border font-mono text-xs font-extrabold ${
                                chosen
                                  ? isOk
                                    ? "bg-emerald-600 text-white border-emerald-600"
                                    : "bg-rose-600 text-white border-rose-600"
                                  : "bg-white text-slate-700 border-slate-300"
                              }"
                            >
                              ${isOk
                                ? `<option value="${chosen}" selected>${chosen}</option>`
                                : `<option value="">--</option>` +
                                  letters
                                    .filter(L => {
                                      const solvedElsewhere = board.terms.some(
                                        otherT => otherT.uid !== t.uid && otherT.correctLetter === L && st.fullMatchAnswers[otherT.uid] === L
                                      );
                                      return !solvedElsewhere || chosen === L;
                                    })
                                    .map(L => `<option value="${L}" ${chosen === L ? "selected" : ""}>${L}</option>`)
                                    .join("")}
                            </select>
                          </div>
                          ${chosen && !isOk ? `
                            <p class="text-[11px] text-rose-700 bg-white p-2 rounded-lg border border-rose-200 leading-relaxed">
                              <strong>✗ Gợi ý:</strong> "${t.cleanTerm}" nghĩa là <strong>${vnInfo.vnTerm}</strong>. Hãy đối chiếu lại định nghĩa ở cột phải!
                            </p>
                          ` : ""}
                        </div>
                      `;
                    }).join("")}
                  </div>

                  <div class="lg:col-span-7 space-y-2">
                    ${board.defs.map(d => {
                      const matchedByTerm = board.terms.find(
                        t => st.fullMatchAnswers[t.uid] === d.letter && t.correctLetter === d.letter
                      );
                      return `
                        <div
                          onclick="App.assignFullTacn1MatchLetter(${bIdx}, '${board.activeTermUid || ""}', '${d.letter}')"
                          class="p-3 rounded-xl bg-slate-50/80 cursor-pointer border-2 transition flex items-start gap-2.5 ${
                            matchedByTerm
                              ? "border-emerald-500 bg-emerald-50/40"
                              : "border-slate-200 hover:border-indigo-400 hover:bg-white"
                          }"
                        >
                          <span class="w-7 h-7 rounded-lg font-mono text-xs font-extrabold flex items-center justify-center shrink-0 ${
                            matchedByTerm ? "bg-emerald-600 text-white" : "bg-slate-900 text-white"
                          }">
                            ${d.letter}
                          </span>
                          <div class="text-xs sm:text-[13px] text-slate-800 leading-relaxed flex-1">
                            ${d.cleanDef}
                            ${matchedByTerm ? `
                              <span class="ml-1.5 inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                                ✓ ${matchedByTerm.globalNumber}. ${matchedByTerm.cleanTerm}
                              </span>
                            ` : ""}
                          </div>
                        </div>
                      `;
                    }).join("")}
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;
  },

  // ============================================================================
  // TƯƠNG TÁC PHẦN 4: FULL TRANSLATION (ĐẦY ĐỦ TẤT CẢ 80 CÂU DỊCH XÁO TRỘN)
  // ============================================================================
  setFullTacn1TransDirection(dir) {
    const st = this.ensureTacn1FinalState();
    st.fullTransDirection = dir;
    this.renderTacn1KeepScroll();
  },

  toggleFullTacn1TransModels() {
    const st = this.ensureTacn1FinalState();
    st.fullTransShowModels = !st.fullTransShowModels;
    this.renderTacn1KeepScroll();
  },

  gradeFullTacn1Translation(uid) {
    const st = this.ensureTacn1FinalState();
    const item = (st.fullTransItems || []).find(x => x.uid === uid);
    const el = document.getElementById(`ftr-input-${uid}`);
    if (!item || !el) return;
    const userText = el.value.trim();
    const graded = this.gradeExamTranslationItem(item, userText);
    st.fullTransResults[uid] = { userText, graded };
    if (graded.passed) {
      window.AudioEngine?.playTone?.("success");
      this.awardXpOnce?.(`tacn1_trans:${item.uid}`, 6);
    } else {
      window.AudioEngine?.playTone?.("error");
    }
    this.renderTacn1KeepScroll();
  },

  renderFullTranslationSectionHtml() {
    const st = this.ensureTacn1FinalState();
    const allItems = st.fullTransItems || [];
    const visible = allItems.filter(it =>
      st.fullTransDirection === "ALL" ? true : it.direction === st.fullTransDirection
    );

    const doneCount = allItems.filter(it => st.fullTransResults[it.uid]?.graded?.passed).length;

    return `
      <section id="tacn1-sec-part4" class="space-y-4">
        <div class="academic-card p-5 space-y-3 border-blue-100 bg-gradient-to-r from-blue-50/50 via-white to-white">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <span class="text-[11px] font-mono font-bold uppercase text-blue-600 block">
                PART 4: TRANSLATION — ĐẦY ĐỦ ${allItems.length} CÂU DỊCH SONG NGỮ GỘP UNIT 1–8 & ĐỀ CƯƠNG
              </span>
              <h2 class="text-base sm:text-lg font-display font-extrabold text-slate-900">
                Phần IV: Dịch Câu Chuyên Ngành Anh ⇄ Việt (Đạt ${doneCount}/${allItems.length} câu)
              </h2>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onclick="App.toggleFullTacn1TransModels()"
                class="px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                  st.fullTransShowModels
                    ? "bg-amber-500 border-amber-500 text-white"
                    : "bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100"
                }"
              >
                <i class="fa-solid ${st.fullTransShowModels ? "fa-eye-slash" : "fa-eye"} mr-1"></i>
                ${st.fullTransShowModels ? "Ẩn toàn bộ đáp án mẫu" : "Hiện toàn bộ đáp án mẫu"}
              </button>

              <button
                type="button"
                onclick="App.reshuffleAllTacn1Review(true, 'TRANSLATION')"
                class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-sm transition inline-flex items-center gap-1.5"
              >
                <i class="fa-solid fa-shuffle text-amber-200"></i>
                <span>Làm Mới & Xáo Trộn ${allItems.length} Câu Dịch</span>
              </button>
            </div>
          </div>

          <div class="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
            ${[
              { id: "ALL", label: `Đầy đủ cả 2 chiều (${allItems.length} câu)` },
              { id: "EN_TO_VI", label: `Anh → Việt (${allItems.filter(x => x.direction === "EN_TO_VI").length} câu)` },
              { id: "VI_TO_EN", label: `Việt → Anh (${allItems.filter(x => x.direction === "VI_TO_EN").length} câu)` }
            ].map(f => `
              <button
                type="button"
                onclick="App.setFullTacn1TransDirection('${f.id}')"
                class="px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                  st.fullTransDirection === f.id
                    ? "bg-slate-900 border-slate-900 text-white"
                    : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                }"
              >
                ${f.label}
              </button>
            `).join("")}
          </div>
        </div>

        <div class="space-y-3.5">
          ${visible.map((item, idx) => {
            const res = st.fullTransResults[item.uid];
            const isEnToVi = item.direction === "EN_TO_VI";
            const origNum = allItems.indexOf(item) + 1;
            return `
              <div class="academic-card p-5 border-2 ${
                res ? (res.graded.passed ? "border-emerald-500" : "border-rose-400") : "border-slate-200"
              } space-y-3">
                <div class="flex items-start justify-between gap-3">
                  <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold">
                        Câu ${origNum || idx + 1}
                      </span>
                      <span class="px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                        isEnToVi ? "bg-blue-50 text-blue-700" : "bg-emerald-50 text-emerald-700"
                      }">
                        ${isEnToVi ? "Dịch Anh → Việt" : "Dịch Việt → Anh"}
                      </span>
                      <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold">
                        ${item.unitBadge}
                      </span>
                    </div>
                    <p class="font-bold text-sm text-slate-900 leading-relaxed pt-1">${item.source}</p>
                  </div>
                  ${isEnToVi ? `
                    <button
                      type="button"
                      onclick="AudioEngine.speak('${item.source.replace(/'/g, "\\'")}')"
                      class="w-8 h-8 rounded-lg bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-600 text-xs shrink-0 transition flex items-center justify-center"
                    >
                      <i class="fa-solid fa-volume-high"></i>
                    </button>
                  ` : ""}
                </div>

                <textarea
                  id="ftr-input-${item.uid}"
                  rows="2"
                  placeholder="${isEnToVi ? "Nhập bản dịch Tiếng Việt của bạn..." : "Nhập câu dịch Tiếng Anh của bạn..."}"
                  class="w-full p-3 rounded-xl bg-slate-50 border border-slate-300 focus:bg-white focus:border-indigo-600 focus:outline-none text-xs sm:text-sm text-slate-900"
                >${res?.userText || ""}</textarea>

                <div class="flex items-center justify-between">
                  <button
                    type="button"
                    onclick="App.gradeFullTacn1Translation('${item.uid}')"
                    class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
                  >
                    Chấm điểm từ khóa
                  </button>
                  ${res ? `
                    <span class="text-xs font-mono font-extrabold ${res.graded.passed ? "text-emerald-700" : "text-rose-600"}">
                      Khớp từ khóa: ${res.graded.scorePercent}%
                    </span>
                  ` : ""}
                </div>

                ${(res || st.fullTransShowModels) ? `
                  <div class="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 text-xs space-y-1.5">
                    <p class="font-extrabold text-indigo-800">✓ Đáp án chuẩn:</p>
                    <p class="font-semibold text-slate-900 leading-relaxed">"${item.modelAnswer}"</p>
                    <div class="flex flex-wrap gap-1.5 pt-0.5">
                      ${(item.keywords || []).map(kw => {
                        const hit = res ? (res.graded.matchedKeywords || []).includes(kw) : false;
                        return `
                          <span class="px-2 py-0.5 rounded font-mono text-[11px] font-bold border ${
                            res
                              ? hit
                                ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                                : "bg-rose-50 text-rose-700 border-rose-300"
                              : "bg-white text-amber-800 border-amber-200"
                          }">
                            ${res ? (hit ? "✓ " : "✗ ") : ""}${kw}
                          </span>
                        `;
                      }).join("")}
                    </div>
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;
  },

  // ============================================================================
  // PHÒNG KIỂM TRA THỬ 70 CÂU CHUẨN MẪU ĐỀ THI TRƯỜNG (THANG ĐIỂM 10.00 • 60 PHÚT)
  // - PART 1: LISTENING (Câu 1–20 • 2.0pts - 0.1pt/câu)
  // - PART 2: GRAMMAR AND VOCABULARY (Câu 21–40 • 3.0pts - 0.15pt/câu)
  // - PART 3: READING (Câu 41–60 • 3.0pts - 0.15pt/câu)
  // - PART 4: TRANSLATION (Câu 61–70: 5 Anh->Việt + 5 Việt->Anh • 2.0pts - 0.2pt/câu)
  // ============================================================================
  stopTacn1Audio() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  },

  playTacn1ListeningMcq(qNum, rate = 1.0) {
    const st = this.ensureTacn1FinalState();
    if (!st.submitted && !st.timerRunning) this.startTacn1FinalTimer(true);
    const item = (st.paper?.part1ListeningMcqs || []).find(x => x.num === qNum);
    if (item?.audioScript) {
      window.AudioEngine?.speak?.(item.audioScript, rate);
    }
  },

  playTacn1ListeningTalk(rate = 1.0) {
    const st = this.ensureTacn1FinalState();
    if (!st.submitted && !st.timerRunning) this.startTacn1FinalTimer(true);
    const script = st.paper?.part1ListeningTalk?.fullAudioText;
    if (script) {
      window.AudioEngine?.speak?.(script, rate);
    }
  },

  startTacn1FinalTimer(autoStart = false) {
    const st = this.ensureTacn1FinalState();
    if (st.submitted) {
      this.stopTacn1FinalTimer();
      return;
    }
    if (autoStart) st.timerRunning = true;
    if (!st.timerRunning || st.timerId) return;

    st.timerId = setInterval(() => {
      if (this.state.activeTab !== "tacn1_final" || st.subTab !== "mock_exam") {
        this.stopTacn1FinalTimer();
        this.stopTacn1Audio();
        return;
      }
      if (!st.timerRunning || st.submitted) return;
      if (st.timeLeft > 0) {
        st.timeLeft -= 1;
        const formattedClock = this.formatTacn1Clock(st.timeLeft);
        const el = document.getElementById("tacn1FinalTimerText");
        if (el) el.textContent = formattedClock;
        const mobEl = document.getElementById("tacn1MobileTimerText");
        if (mobEl) mobEl.textContent = formattedClock;
        if (st.timeLeft === 0) this.submitTacn1FinalExam(true);
      }
    }, 1000);
  },

  stopTacn1FinalTimer(pauseState = true) {
    const st = this.state.tacn1Final;
    if (!st) return;
    if (st.timerId) {
      clearInterval(st.timerId);
      st.timerId = null;
    }
    if (pauseState) st.timerRunning = false;
  },

  toggleTacn1FinalTimer() {
    const st = this.ensureTacn1FinalState();
    if (st.submitted) return;
    if (st.timerRunning) this.stopTacn1FinalTimer(true);
    else this.startTacn1FinalTimer(true);
    this.renderTacn1KeepScroll();
  },

  formatTacn1Clock(totalSeconds) {
    const sec = Math.max(0, Number(totalSeconds) || 0);
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  },

  setTacn1ExamSourceMode(mode) {
    const st = this.ensureTacn1FinalState();
    if (st.examSourceMode === mode) return;
    st.examSourceMode = mode;
    this.generateTacn1FinalPaper(true);
  },

  generateTacn1FinalPaper(forceNew = false) {
    const st = this.ensureTacn1FinalState();
    if (st.paper && !forceNew) return st.paper;

    this.stopTacn1FinalTimer(true);
    this.stopTacn1Audio();
    const strict = st.examSourceMode === "revision_strict";
    const labels = ["A", "B", "C", "D"];
    const bank = window.Tacn1ExamBank || { listeningMcqs: [], listeningGapTalks: [], readingComprehensionSets: [] };

    // 1. PART 1: LISTENING (20 CÂU: 1–10 NGHE TRẮC NGHIỆM + 11–20 NGHE ĐIỀN TỪ • 2.0pts - 0.1pt/câu)
    const part1ListeningMcqs = this.shuffleArray([...(bank.listeningMcqs || [])])
      .slice(0, 10)
      .map((item, idx) => {
        const sh = this.shuffleMcqOptionsSmart(item.options, item.correct);
        return {
          num: idx + 1,
          unitBadge: item.unitBadge,
          audioScript: item.audioScript,
          viTranscript: item.viTranscript,
          q: item.q,
          options: sh.options,
          correct: sh.correct,
          explanation: item.explanation
        };
      });

    const chosenTalk = this.shuffleArray([...(bank.listeningGapTalks || [])])[0] || {
      title: "IT Security Briefing",
      unitBadge: "Listening",
      wordBank: [],
      fullAudioText: "",
      paragraphs: [],
      vnTranscript: "",
      blanks: []
    };
    const part1ListeningTalk = {
      ...chosenTalk,
      wordBank: this.shuffleArray([...(chosenTalk.wordBank || [])]),
      blanks: (chosenTalk.blanks || []).map((b, idx) => ({
        num: 11 + idx,
        answer: b.answer,
        vnMeaning: b.vnMeaning
      }))
    };

    // 2. PART 2: GRAMMAR AND VOCABULARY (20 CÂU: 21–40 • 3.0pts - 0.15pt/câu)
    // Rút 15 câu Multiple Choice + 5 câu Định nghĩa thuật ngữ CNTT, xáo trộn chung từ câu 21 -> 40
    const allMcqs = this.getMergedTacn1McqPool();
    const sourceMcqs = strict ? allMcqs.filter(m => m.unitId === "revision") : allMcqs;
    const picked15Mcq = this.shuffleArray(sourceMcqs).slice(0, 15).map(m => {
      const sh = this.shuffleMcqOptionsSmart(m.rawOptions, m.rawCorrect);
      return {
        unitLabel: m.unitBadge,
        q: m.q,
        options: sh.options,
        correct: sh.correct,
        explanation: m.explanation
      };
    });

    const matchPool = this.getMergedTacn1MatchingPool(strict);
    const picked5Def = this.shuffleArray(matchPool).slice(0, 5).map(item => {
      const distractors = this.shuffleArray(
        matchPool.filter(x => x.cleanTerm.toLowerCase() !== item.cleanTerm.toLowerCase()).map(x => x.cleanTerm)
      ).slice(0, 3);
      const rawOpts = this.shuffleArray([item.cleanTerm, ...distractors]);
      const correctIdx = rawOpts.findIndex(t => t.toLowerCase() === item.cleanTerm.toLowerCase());
      const vnGuide = this.getVietnameseInfoForTerm(item.unitRef, item.cleanTerm);
      return {
        unitLabel: item.unitBadge,
        q: `Which IT term matches the definition: "${item.cleanDef}"?`,
        options: rawOpts.map((t, i) => `${labels[i]}. ${t}`),
        correct: Math.max(0, correctIdx),
        explanation: `Thuật ngữ đúng là "${item.cleanTerm}" (${vnGuide.vnTerm}). ${vnGuide.vnDef}`
      };
    });

    const part2GrammarVocab = this.shuffleArray([...picked15Mcq, ...picked5Def]).map((item, idx) => ({
      ...item,
      num: 21 + idx
    }));

    // 3. PART 3: READING (20 CÂU: 41–50 READING CLOZE + 51–60 READING COMPREHENSION • 3.0pts - 0.15pt/câu)
    const allPassages = this.getMergedTacn1ClozePassagesPool();
    const revKeys = new Set(["unit1", "unit7", "unit8", "revision_p4"]);
    const candidatePassages = strict ? allPassages.filter(p => revKeys.has(p.key)) : allPassages;
    const chosenCloze = this.shuffleArray(candidatePassages)[0] || allPassages[0];

    const part3ReadingCloze = {
      passageKey: chosenCloze.key,
      badge: chosenCloze.unitBadge,
      title: chosenCloze.passageData.title,
      wordBank: this.shuffleArray([...(chosenCloze.passageData.wordBank || [])]),
      paragraphs: chosenCloze.passageData.paragraphs || [],
      vnParagraphs: chosenCloze.passageData.vnParagraphs || [],
      blanks: (chosenCloze.passageData.blanks || []).map((b, idx) => ({
        num: 41 + idx,
        origIndex: b.index,
        answer: b.answer,
        vnMeaning: b.vnMeaning,
        explain: b.explain
      }))
    };

    const pickedRcSets = this.shuffleArray([...(bank.readingComprehensionSets || [])]).slice(0, 2);
    let rcRunningNum = 51;
    const part3ReadingComp = pickedRcSets.map(rc => ({
      id: rc.id,
      title: rc.title,
      unitBadge: rc.unitBadge,
      paragraphs: rc.paragraphs || [],
      viTranslation: rc.viTranslation || "",
      questions: (rc.questions || []).map(qItem => {
        const sh = this.shuffleMcqOptionsSmart(qItem.options, qItem.correct);
        const qNum = rcRunningNum++;
        return {
          num: qNum,
          q: qItem.q,
          options: sh.options,
          correct: sh.correct,
          explanation: qItem.explanation
        };
      })
    }));

    // 4. PART 4: TRANSLATION (10 CÂU: 61–65 DỊCH TIẾNG ANH -> VIỆT + 66–70 DỊCH TIẾNG VIỆT -> ANH • 2.0pts - 0.2pt/câu)
    const transPool = this.getMergedTacn1TranslationPool(strict);
    const en5 = this.shuffleArray(transPool.filter(t => t.direction === "EN_TO_VI")).slice(0, 5);
    const vi5 = this.shuffleArray(transPool.filter(t => t.direction === "VI_TO_EN")).slice(0, 5);

    const part4EnToVi = en5.map((tr, idx) => ({
      num: 61 + idx,
      direction: "EN_TO_VI",
      unitBadge: tr.unitBadge,
      source: tr.source,
      modelAnswer: tr.modelAnswer,
      keywords: tr.keywords || []
    }));

    const part4ViToEn = vi5.map((tr, idx) => ({
      num: 66 + idx,
      direction: "VI_TO_EN",
      unitBadge: tr.unitBadge,
      source: tr.source,
      modelAnswer: tr.modelAnswer,
      keywords: tr.keywords || []
    }));

    if (forceNew && st.paper) st.paperNo = (st.paperNo || 1) + 1;
    const phachCode = `TACN1-${String(st.paperNo || 1).padStart(3, "0")}`;

    st.paper = {
      id: "tacn1-paper-" + Date.now(),
      phachCode,
      part1ListeningMcqs,
      part1ListeningTalk,
      part2GrammarVocab,
      part3ReadingCloze,
      part3ReadingComp,
      part4EnToVi,
      part4ViToEn
    };
    st.ansMap = {};
    st.translationInputs = {};
    st.flaggedMap = {};
    st.submitted = false;
    st.showExamBilingual = false;
    st.lastResult = null;
    st.timeLeft = st.durationSeconds;
    st.timerRunning = false;

    if (forceNew) {
      this.render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      this.toast(`Đã tạo <strong>Đề kiểm tra thử 70 câu mới (${phachCode})</strong> theo đúng mẫu trường!`, "success");
    }
    return st.paper;
  },

  retryCurrentTacn1Paper() {
    const st = this.ensureTacn1FinalState();
    if (!st.paper) return;
    this.stopTacn1FinalTimer(true);
    this.stopTacn1Audio();

    // Đảo lại vị trí A/B/C/D & Word Box khi làm lại đề hiện tại
    st.paper.part1ListeningMcqs = this.shuffleArray(st.paper.part1ListeningMcqs).map((m, idx) => {
      const sh = this.shuffleMcqOptionsSmart(m.options, m.correct);
      return { ...m, num: idx + 1, options: sh.options, correct: sh.correct };
    });
    st.paper.part1ListeningTalk.wordBank = this.shuffleArray([...st.paper.part1ListeningTalk.wordBank]);
    st.paper.part2GrammarVocab = this.shuffleArray(st.paper.part2GrammarVocab).map((m, idx) => {
      const sh = this.shuffleMcqOptionsSmart(m.options, m.correct);
      return { ...m, num: 21 + idx, options: sh.options, correct: sh.correct };
    });
    st.paper.part3ReadingCloze.wordBank = this.shuffleArray([...st.paper.part3ReadingCloze.wordBank]);

    st.ansMap = {};
    st.translationInputs = {};
    st.flaggedMap = {};
    st.submitted = false;
    st.showExamBilingual = false;
    st.lastResult = null;
    st.timeLeft = st.durationSeconds;
    this.render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    this.toast("Đã làm mới phiếu trả lời 70 câu và đảo mới vị trí các đáp án A/B/C/D!", "info");
  },

  setTacn1ExamObjectiveAns(qNum, val) {
    const st = this.ensureTacn1FinalState();
    if (st.submitted) return;
    if (!st.timerRunning) this.startTacn1FinalTimer(true);
    st.ansMap[qNum] = val;
    this.renderTacn1KeepScroll();
  },

  inputTacn1ExamTranslation(qNum, value) {
    const st = this.ensureTacn1FinalState();
    if (st.submitted) return;
    if (!st.timerRunning && String(value || "").trim().length > 0) {
      this.startTacn1FinalTimer(true);
    }
    st.translationInputs[qNum] = value;
  },

  toggleTacn1ExamFlag(qNum) {
    const st = this.ensureTacn1FinalState();
    st.flaggedMap[qNum] = !st.flaggedMap[qNum];
    this.renderTacn1KeepScroll();
  },

  toggleTacn1ExamBilingual() {
    const st = this.ensureTacn1FinalState();
    st.showExamBilingual = !st.showExamBilingual;
    this.renderTacn1KeepScroll();
  },

  toggleTacn1MobileNavSheet() {
    const st = this.ensureTacn1FinalState();
    st.mobileNavOpen = !st.mobileNavOpen;
    this.renderTacn1KeepScroll();
  },

  scrollToTacn1Question(qNum) {
    const st = this.state.tacn1Final;
    if (st && st.mobileNavOpen) {
      st.mobileNavOpen = false;
      this.renderTacn1KeepScroll();
    }
    requestAnimationFrame(() => {
      const el = document.getElementById(`tacn1-q-${qNum}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  },

  countTacn1AnsweredItems() {
    const st = this.ensureTacn1FinalState();
    if (!st.paper) return 0;
    let count = 0;
    for (let n = 1; n <= 60; n++) {
      const v = st.ansMap[n];
      if (v !== undefined && String(v).trim() !== "") count++;
    }
    for (let n = 61; n <= 70; n++) {
      if (String(st.translationInputs[n] || "").trim() !== "") count++;
    }
    return count;
  },

  evaluateTacn1FinalPaper() {
    const st = this.ensureTacn1FinalState();
    const p = st.paper;
    if (!p) return null;

    const itemStatus = {}; // num (1..70) -> { answered, correct, displayAns, expectedAns, pts, maxPts }
    const letters = ["A", "B", "C", "D"];

    // PART 1: LISTENING (1..20 -> 0.1pt each = 2.0pts)
    let p1Correct = 0;
    p.part1ListeningMcqs.forEach(item => {
      const chosen = st.ansMap[item.num];
      const answered = chosen !== undefined;
      const ok = chosen === item.correct;
      if (ok) p1Correct++;
      itemStatus[item.num] = {
        answered,
        correct: ok,
        displayAns: answered ? letters[chosen] : "",
        expectedAns: letters[item.correct],
        pts: ok ? 0.1 : 0,
        maxPts: 0.1
      };
    });
    p.part1ListeningTalk.blanks.forEach(b => {
      const val = String(st.ansMap[b.num] || "").trim();
      const answered = val.length > 0;
      const ok = answered && val.toLowerCase() === b.answer.toLowerCase();
      if (ok) p1Correct++;
      itemStatus[b.num] = {
        answered,
        correct: ok,
        displayAns: val,
        expectedAns: b.answer,
        pts: ok ? 0.1 : 0,
        maxPts: 0.1
      };
    });
    const p1Score = Math.round(p1Correct * 0.1 * 100) / 100;

    // PART 2: GRAMMAR & VOCABULARY (21..40 -> 0.15pt each = 3.0pts)
    let p2Correct = 0;
    p.part2GrammarVocab.forEach(item => {
      const chosen = st.ansMap[item.num];
      const answered = chosen !== undefined;
      const ok = chosen === item.correct;
      if (ok) p2Correct++;
      itemStatus[item.num] = {
        answered,
        correct: ok,
        displayAns: answered ? letters[chosen] : "",
        expectedAns: letters[item.correct],
        pts: ok ? 0.15 : 0,
        maxPts: 0.15
      };
    });
    const p2Score = Math.round(p2Correct * 0.15 * 100) / 100;

    // PART 3: READING (41..60 -> 0.15pt each = 3.0pts)
    let p3Correct = 0;
    p.part3ReadingCloze.blanks.forEach(b => {
      const val = String(st.ansMap[b.num] || "").trim();
      const answered = val.length > 0;
      const ok = answered && val.toLowerCase() === b.answer.toLowerCase();
      if (ok) p3Correct++;
      itemStatus[b.num] = {
        answered,
        correct: ok,
        displayAns: val,
        expectedAns: b.answer,
        pts: ok ? 0.15 : 0,
        maxPts: 0.15
      };
    });
    p.part3ReadingComp.forEach(rc => {
      rc.questions.forEach(qItem => {
        const chosen = st.ansMap[qItem.num];
        const answered = chosen !== undefined;
        const ok = chosen === qItem.correct;
        if (ok) p3Correct++;
        itemStatus[qItem.num] = {
          answered,
          correct: ok,
          displayAns: answered ? letters[chosen] : "",
          expectedAns: letters[qItem.correct],
          pts: ok ? 0.15 : 0,
          maxPts: 0.15
        };
      });
    });
    const p3Score = Math.round(p3Correct * 0.15 * 100) / 100;

    // PART 4: TRANSLATION (61..65 EN->VI & 66..70 VI->EN -> 0.2pt each = 2.0pts)
    let p4Passed = 0;
    let p4RawPoints = 0;
    const p4Details = {};
    [...p.part4EnToVi, ...p.part4ViToEn].forEach(tr => {
      const rawText = st.translationInputs[tr.num] || "";
      const graded = this.gradeExamTranslationItem(tr, rawText);
      let itemPts = 0;
      if (graded.scorePercent >= 85) itemPts = 0.2;
      else if (graded.scorePercent >= 60) itemPts = 0.15;
      else if (graded.scorePercent >= 40) itemPts = 0.1;
      else if (graded.scorePercent >= 20) itemPts = 0.05;

      if (graded.passed) p4Passed++;
      p4RawPoints += itemPts;
      p4Details[tr.num] = { ...graded, itemPts };
      itemStatus[tr.num] = {
        answered: graded.answered,
        correct: graded.passed,
        displayAns: graded.answered ? (st.submitted ? `${graded.scorePercent}%` : "Đã viết") : "",
        expectedAns: "Đạt ≥60%",
        pts: itemPts,
        maxPts: 0.2
      };
    });
    const p4Score = Math.round(p4RawPoints * 100) / 100;

    const totalScore10 = Math.min(10, Math.round((p1Score + p2Score + p3Score + p4Score) * 100) / 100);
    const totalExactItems = p1Correct + p2Correct + p3Correct + p4Passed;

    let letterGrade = "F";
    let rankLabel = "Chưa đạt — Hãy ôn kỹ lại kho câu hỏi tổng hợp 8 Unit";
    let theme = "rose";
    if (totalScore10 >= 8.5) { letterGrade = "A"; rankLabel = "Xuất sắc — Đạt chuẩn điểm A học phần!"; theme = "emerald"; }
    else if (totalScore10 >= 7.0) { letterGrade = "B"; rankLabel = "Khá giỏi — Nắm chắc kiến thức chuyên ngành"; theme = "indigo"; }
    else if (totalScore10 >= 5.5) { letterGrade = "C"; rankLabel = "Đạt yêu cầu — Ôn thêm các câu sai để bứt điểm"; theme = "amber"; }
    else if (totalScore10 >= 4.0) { letterGrade = "D"; rankLabel = "Đạt mức tối thiểu — Cần luyện kỹ từ khóa dịch & đọc"; theme = "amber"; }

    return {
      totalScore10,
      letterGrade,
      rankLabel,
      theme,
      totalExactItems,
      totalItems: 70,
      p1Correct,
      p1Score,
      p2Correct,
      p2Score,
      p3Correct,
      p3Score,
      p4Passed,
      p4Score,
      p4Details,
      itemStatus,
      timeSpentSeconds: Math.max(0, st.durationSeconds - st.timeLeft)
    };
  },

  submitTacn1FinalExam(isAutoTimeout = false) {
    const st = this.ensureTacn1FinalState();
    if (!st.paper || st.submitted) return;

    [...st.paper.part4EnToVi, ...st.paper.part4ViToEn].forEach(tr => {
      const domEl = document.getElementById(`tacn1-trans-${tr.num}`);
      if (domEl) st.translationInputs[tr.num] = domEl.value;
    });

    this.stopTacn1FinalTimer(true);
    this.stopTacn1Audio();
    const result = this.evaluateTacn1FinalPaper();
    st.submitted = true;
    st.lastResult = result;

    // Tự động lưu toàn bộ câu sai của bài thi thử 70 câu vào Sổ Tay Câu Sai
    let recordedExamMistakes = 0;
    const p = st.paper;
    if (p && typeof this.recordMistake === "function") {
      // Part 1: Listening MCQ
      (p.part1ListeningMcqs || []).forEach(item => {
        const chosen = st.ansMap[item.num];
        if (chosen !== item.correct) {
          recordedExamMistakes++;
          this.recordMistake({
            id: `mock_exam:lis_mcq:${item.id || item.num}`,
            source: "mock_exam",
            sourceLabel: "Thi Thử 70 Câu",
            category: "listening",
            categoryLabel: "Nghe hiểu",
            unitBadge: item.unitLabel || "Part 1 Listening",
            question: item.q,
            audioText: item.audioText || "",
            options: item.options || [],
            correctIndex: item.correct,
            correctAnswer: this.stripOptionPrefix(item.options?.[item.correct] || ""),
            userWrongAnswer: chosen !== undefined ? this.stripOptionPrefix(item.options?.[chosen] || "") : "(Bỏ trống)",
            explanation: item.explanation || ""
          });
        }
      });

      // Part 1: Listening Talk Gap-fill
      if (p.part1ListeningTalk) {
        const tk = p.part1ListeningTalk;
        (tk.blanks || []).forEach(b => {
          const val = String(st.ansMap[b.num] || "").trim();
          if (val.toLowerCase() !== String(b.answer || "").toLowerCase()) {
            recordedExamMistakes++;
            const optInfo = this.buildMistakeMcqOptions?.(b.answer, tk.wordBank || [], val) || { options: [], correctIndex: -1 };
            this.recordMistake({
              id: `mock_exam:lis_gap:${tk.id || "talk"}:${b.num}`,
              source: "mock_exam",
              sourceLabel: "Thi Thử 70 Câu",
              category: "listening",
              categoryLabel: "Nghe điền từ",
              unitBadge: tk.title || "Part 1 Talk",
              question: `Nghe và điền từ vào chỗ trống (${b.num}) trong bài "${tk.title || "Listening Talk"}":`,
              audioText: tk.fullAudioText || "",
              options: optInfo.options,
              correctIndex: optInfo.correctIndex,
              correctAnswer: b.answer,
              userWrongAnswer: val || "(Bỏ trống)",
              explanation: `Đáp án nghe đúng tại vị trí (${b.num}) là "${b.answer}".`
            });
          }
        });
      }

      // Part 2: Grammar & Vocab MCQ
      (p.part2GrammarVocab || []).forEach(item => {
        const chosen = st.ansMap[item.num];
        if (chosen !== item.correct) {
          recordedExamMistakes++;
          this.recordMistake({
            id: `mock_exam:mcq:${item.uid || item.num}`,
            source: "mock_exam",
            sourceLabel: "Thi Thử 70 Câu",
            category: "mcq",
            categoryLabel: "Trắc nghiệm",
            unitBadge: item.unitLabel || "Part 2 Grammar & Vocab",
            question: item.q,
            options: item.options || [],
            correctIndex: item.correct,
            correctAnswer: this.stripOptionPrefix(item.options?.[item.correct] || ""),
            userWrongAnswer: chosen !== undefined ? this.stripOptionPrefix(item.options?.[chosen] || "") : "(Bỏ trống)",
            explanation: item.explanation || ""
          });
        }
      });

      // Part 3: Reading Cloze
      if (p.part3ReadingCloze) {
        const rcCloze = p.part3ReadingCloze;
        (rcCloze.blanks || []).forEach(b => {
          const val = String(st.ansMap[b.num] || "").trim();
          if (val.toLowerCase() !== String(b.answer || "").toLowerCase()) {
            recordedExamMistakes++;
            const optInfo = this.buildMistakeMcqOptions?.(b.answer, rcCloze.wordBank || [], val) || { options: [], correctIndex: -1 };
            const snippet = this.extractClozeSnippet?.(rcCloze.paragraphs || [], b.origIndex || b.num) || "";
            this.recordMistake({
              id: `mock_exam:cloze:${rcCloze.passageKey || "p3"}:${b.origIndex || b.num}`,
              source: "mock_exam",
              sourceLabel: "Thi Thử 70 Câu",
              category: "cloze",
              categoryLabel: "Điền từ đoạn văn",
              unitBadge: rcCloze.unitBadge || rcCloze.title || "Part 3 Cloze",
              question: `Điền từ thích hợp cho câu ${b.num} trong bài đọc "${rcCloze.title || "Reading Cloze"}":`,
              context: snippet,
              options: optInfo.options,
              correctIndex: optInfo.correctIndex,
              correctAnswer: b.answer,
              userWrongAnswer: val || "(Bỏ trống)",
              explanation: b.hint || `Từ cần điền chính xác là "${b.answer}".`
            });
          }
        });
      }

      // Part 3: Reading Comprehension
      (p.part3ReadingComp || []).forEach(rc => {
        const snippet = (rc.paragraphs || []).join(" ").slice(0, 320);
        (rc.questions || []).forEach(qItem => {
          const chosen = st.ansMap[qItem.num];
          if (chosen !== qItem.correct) {
            recordedExamMistakes++;
            this.recordMistake({
              id: `mock_exam:rc:${rc.id || "rc"}:${qItem.id || qItem.num}`,
              source: "mock_exam",
              sourceLabel: "Thi Thử 70 Câu",
              category: "reading",
              categoryLabel: "Đọc hiểu",
              unitBadge: rc.unitBadge || rc.title || "Part 3 Reading",
              question: String(qItem.q || "").replace(/^\[[^\]]+\]\s*/, ""),
              context: snippet ? `${snippet}...` : "",
              options: qItem.options || [],
              correctIndex: qItem.correct,
              correctAnswer: this.stripOptionPrefix(qItem.options?.[qItem.correct] || ""),
              userWrongAnswer: chosen !== undefined ? this.stripOptionPrefix(qItem.options?.[chosen] || "") : "(Bỏ trống)",
              explanation: qItem.explanation || ""
            });
          }
        });
      });
    }
    st.lastRecordedMistakeCount = recordedExamMistakes;

    const record = {
      id: st.paper.id,
      paperNo: st.paperNo || 1,
      phachCode: st.paper.phachCode,
      mode: st.examSourceMode === "revision_strict" ? "Đề cương" : "8 Unit + Đề cương",
      score10: result.totalScore10,
      letterGrade: result.letterGrade,
      timeSpent: this.formatTacn1Clock(result.timeSpentSeconds),
      submittedAt: new Date().toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })
    };

    st.history = [record, ...(st.history || [])].slice(0, 10);
    try {
      localStorage.setItem("anyht_tacn1_final_history", JSON.stringify(st.history));
    } catch (e) {}

    const answeredItemsCount = this.countTacn1AnsweredItems();
    let awardedExamXp = 0;
    const paperClaimKey = `tacn1_paper:${st.paper.id}`;

    if (result.totalScore10 >= 5.5) {
      window.AudioEngine?.playTone?.("success");
    } else {
      window.AudioEngine?.playTone?.("error");
    }

    if (answeredItemsCount >= 15 && result.totalScore10 >= 2.5 && !this.hasClaimedXp?.(paperClaimKey)) {
      const targetXp = result.totalScore10 >= 8.0 ? 60 : result.totalScore10 >= 5.5 ? 35 : 15;
      awardedExamXp = this.awardDailyCappedXp ? this.awardDailyCappedXp("tacn1_mock_exam", 3, targetXp) : 0;
      if (awardedExamXp > 0 && this._claimedXpSet) {
        this._claimedXpSet.add(paperClaimKey);
        this.saveAttendanceState?.();
      }
    }

    this.render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    const xpSuffix = awardedExamXp > 0
      ? ` (+${awardedExamXp} XP)`
      : (answeredItemsCount < 15 ? " (Cần làm tối thiểu 15/70 câu để nhận thưởng XP)" : "");
    this.toast(
      isAutoTimeout
        ? `Hết giờ làm bài! Điểm bài thi 70 câu của bạn: <strong>${result.totalScore10}/10 (${result.letterGrade})</strong>${xpSuffix}.`
        : `Đã chấm xong bài thi 70 câu! Điểm đạt được: <strong>${result.totalScore10}/10 (Xếp loại ${result.letterGrade})</strong>${xpSuffix}.`,
      result.totalScore10 >= 5.5 ? "success" : "info"
    );
  },

  clearTacn1ExamHistory() {
    const st = this.ensureTacn1FinalState();
    st.history = [];
    st.paperNo = 1;
    try {
      localStorage.removeItem("anyht_tacn1_final_history");
    } catch (e) {}
    this.renderTacn1KeepScroll();
    this.toast("Đã xóa lịch sử các lượt kiểm tra thử.", "info");
  },

  // Render bảng điền đáp án chuẩn 5 cột giống hệt mẫu giấy thi đại học trên máy chiếu
  renderOfficialSheetGridTable(startNum, endNum, liveEval, submitted) {
    const cells = [];
    for (let n = startNum; n <= endNum; n++) {
      const info = liveEval?.itemStatus?.[n] || { answered: false, displayAns: "" };
      let cellBg = "bg-white hover:bg-indigo-50/60";
      let ansColor = "text-indigo-700";
      if (submitted) {
        cellBg = info.correct ? "bg-emerald-50/80 hover:bg-emerald-100/70" : "bg-rose-50/80 hover:bg-rose-100/70";
        ansColor = info.correct ? "text-emerald-700" : "text-rose-600";
      } else if (info.answered) {
        cellBg = "bg-indigo-50/40 hover:bg-indigo-50";
      }

      cells.push(`
        <button
          type="button"
          onclick="App.scrollToTacn1Question(${n})"
          class="border border-slate-400 px-2.5 py-2 text-left flex items-center justify-between gap-1.5 transition ${cellBg}"
          title="Nhấn để chuyển tới Câu ${n}"
        >
          <span class="font-sans font-bold text-xs text-slate-900 shrink-0">${n}.</span>
          <span class="font-mono text-xs font-extrabold truncate ${ansColor}">
            ${info.displayAns || ""}
          </span>
          ${submitted ? `
            <span class="text-[10px] font-mono font-bold shrink-0 ${info.correct ? "text-emerald-600" : "text-rose-600"}">
              ${info.correct ? "✓" : `→${info.expectedAns}`}
            </span>
          ` : ""}
        </button>
      `);
    }

    return `
      <div class="grid grid-cols-2 sm:grid-cols-5 border border-slate-500 bg-slate-300">
        ${cells.join("")}
      </div>
    `;
  },

  renderNumberedInlineDropdownParagraph(paragraphText, blanksList, wordBank, ansMap, submitted) {
    const html = String(paragraphText || "").replace(/\{\{(\d+)\}\}/g, (_m, rawNum) => {
      const numOrOrig = Number(rawNum);
      const bObj = blanksList.find(b => b.num === numOrOrig || b.origIndex === numOrOrig) || { num: numOrOrig, answer: "" };
      const qNum = bObj.num;
      const val = String(ansMap[qNum] || "");
      const answered = val.length > 0;
      const isOk = answered && val.toLowerCase() === String(bObj.answer || "").toLowerCase();

      let selCls = "bg-amber-50/90 border-amber-400 text-slate-900";
      let badgeCls = "bg-slate-900 text-white";
      if (answered && !submitted) {
        selCls = "bg-indigo-50 border-indigo-500 text-indigo-900 font-extrabold";
        badgeCls = "bg-indigo-600 text-white";
      } else if (submitted) {
        selCls = isOk
          ? "bg-emerald-50 border-emerald-500 text-emerald-900 font-extrabold"
          : "bg-rose-50 border-rose-500 text-rose-900 font-extrabold";
        badgeCls = isOk ? "bg-emerald-600 text-white" : "bg-rose-600 text-white";
      }

      return `
        <span id="tacn1-q-${qNum}" class="inline-flex items-center gap-1 mx-1 my-0.5 align-baseline">
          <span class="px-1.5 py-0.5 rounded text-[11px] font-mono font-extrabold ${badgeCls}">${qNum}</span>
          <select
            ${submitted ? "disabled" : ""}
            onchange="App.setTacn1ExamObjectiveAns(${qNum}, this.value)"
            class="px-2 py-1 rounded-lg border-2 text-xs sm:text-sm font-bold focus:outline-none ${selCls}"
          >
            <option value="">--- (${qNum}) ---</option>
            ${wordBank.map(w => `<option value="${w}" ${val.toLowerCase() === String(w).toLowerCase() ? "selected" : ""}>${w}</option>`).join("")}
          </select>
          ${submitted && !isOk ? `<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono text-[11px] font-bold">✓ ${bObj.answer}</span>` : ""}
        </span>
      `;
    });

    return `<p class="text-sm sm:text-[15px] text-slate-800 leading-8 text-left sm:text-justify">${html}</p>`;
  },

  // ============================================================================
  // CHUYÊN MỤC ÔN TẬP PART 1: LISTENING (GIÁO TRÌNH PEARSON TRACK 02–06 + GAP-FILL)
  // ============================================================================
  playFullTacn1Track(trackId, rate = 1.0) {
    const st = this.ensureTacn1FinalState();
    const tr = (st.fullListeningTracks || []).find(t => t.id === trackId);
    if (tr?.audioScript) {
      window.AudioEngine?.speak?.(tr.audioScript.replace(/\n+/g, " "), rate);
    }
  },

  playFullTacn1GapTalk(talkId, rate = 1.0) {
    const st = this.ensureTacn1FinalState();
    const tk = (st.fullListeningTalks || []).find(t => t.id === talkId);
    if (tk?.fullAudioText) {
      window.AudioEngine?.speak?.(tk.fullAudioText, rate);
    }
  },

  toggleFullTacn1TrackScript(trackId) {
    const st = this.ensureTacn1FinalState();
    st.fullListeningShowScript[trackId] = !st.fullListeningShowScript[trackId];
    this.renderTacn1KeepScroll();
  },

  answerFullTacn1ListeningMcq(qId, choiceIdx, correctIdx) {
    const st = this.ensureTacn1FinalState();
    st.fullListeningMcqAnswers[qId] = choiceIdx;
    if (choiceIdx === correctIdx) {
      window.AudioEngine?.playTone?.("success");
      this.awardXpOnce?.(`tacn1_lis_mcq:${qId}`, 3);
    } else {
      window.AudioEngine?.playTone?.("error");
      let foundQ = null;
      let foundTrack = null;
      for (const trk of st.fullListeningTracks || []) {
        const hit = (trk.questions || []).find(x => x.id === qId);
        if (hit) { foundQ = hit; foundTrack = trk; break; }
      }
      if (foundQ) {
        this.recordMistake?.({
          id: `tacn1_lis_mcq:${qId}`,
          source: "tacn1",
          sourceLabel: "Ôn Thi TACN 1",
          category: "listening",
          categoryLabel: "Nghe hiểu",
          unitBadge: foundTrack?.unitBadge || foundTrack?.title || "Listening",
          question: foundQ.q,
          audioText: foundTrack?.audioText || foundTrack?.fullAudioText || "",
          options: foundQ.options || [],
          correctIndex: correctIdx,
          correctAnswer: this.stripOptionPrefix(foundQ.options?.[correctIdx] || ""),
          userWrongAnswer: this.stripOptionPrefix(foundQ.options?.[choiceIdx] || ""),
          explanation: foundQ.explanation || ""
        });
      }
    }
    this.renderTacn1KeepScroll();
  },

  chooseFullTacn1ListeningGap(talkId, blankNum, val, expected) {
    const st = this.ensureTacn1FinalState();
    if (!st.fullListeningTalkAnswers[talkId]) st.fullListeningTalkAnswers[talkId] = {};
    st.fullListeningTalkAnswers[talkId][blankNum] = val;
    if (val) {
      if (val.toLowerCase() === String(expected || "").toLowerCase()) {
        const tk = (st.fullListeningTalks || []).find(t => t.id === talkId);
        if (tk) {
          (tk.blanks || []).forEach(b => {
            if (b.num === blankNum) return;
            const otherVal = st.fullListeningTalkAnswers[talkId][b.num] || "";
            if (otherVal.toLowerCase() === val.toLowerCase() && b.answer.toLowerCase() !== val.toLowerCase()) {
              delete st.fullListeningTalkAnswers[talkId][b.num];
            }
          });
        }
        window.AudioEngine?.playTone?.("success");
        this.awardXpOnce?.(`tacn1_lis_gap:${talkId}:${blankNum}`, 3);
      } else {
        window.AudioEngine?.playTone?.("error");
        const tk = (st.fullListeningTalks || []).find(t => t.id === talkId);
        if (tk) {
          const optInfo = this.buildMistakeMcqOptions?.(expected, tk.wordBank || [], val) || { options: [], correctIndex: -1 };
          this.recordMistake?.({
            id: `tacn1_lis_gap:${talkId}:${blankNum}`,
            source: "tacn1",
            sourceLabel: "Ôn Thi TACN 1",
            category: "listening",
            categoryLabel: "Nghe điền từ",
            unitBadge: tk.unitBadge || tk.title || "Listening Talk",
            question: `Nghe và điền từ vào chỗ trống (${blankNum}) trong bài "${tk.title || talkId}":`,
            audioText: tk.fullAudioText || "",
            options: optInfo.options,
            correctIndex: optInfo.correctIndex,
            correctAnswer: expected,
            userWrongAnswer: val,
            explanation: `Từ đúng nghe được tại vị trí (${blankNum}) là "${expected}".`
          });
        }
      }
    }
    this.renderTacn1KeepScroll();
  },

  renderFullListeningSectionHtml() {
    const st = this.ensureTacn1FinalState();
    const tracks = st.fullListeningTracks || [];
    const talks = st.fullListeningTalks || [];

    const totalMcq = tracks.reduce((sum, t) => sum + (t.questions?.length || 0), 0);
    const totalBlanks = talks.reduce((sum, t) => sum + (t.blanks?.length || 0), 0);

    return `
      <section class="space-y-6">
        <div class="academic-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-indigo-100 bg-gradient-to-r from-indigo-50/50 via-white to-white">
          <div>
            <span class="text-[11px] font-mono font-bold uppercase text-indigo-600 block">
              PART 1: LISTENING — TRÍCH XUẤT NGUYÊN VĂN TỪ GIÁO TRÌNH PEARSON (AUDIO SCRIPT TRANG 72–73)
            </span>
            <h2 class="text-base sm:text-lg font-display font-extrabold text-slate-900">
              Ôn Tập Nghe Chuyên Ngành: ${tracks.length} Audio Tracks (${totalMcq} câu hỏi) & ${talks.length} Bài Nghe Điền Từ (${totalBlanks} chỗ trống)
            </h2>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onclick="App.stopTacn1Audio()"
              class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
            >
              <i class="fa-solid fa-stop text-rose-500 mr-1"></i> Dừng đọc
            </button>
            <button
              type="button"
              onclick="App.reshuffleAllTacn1Review(true, 'LISTENING')"
              class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition inline-flex items-center gap-1.5"
            >
              <i class="fa-solid fa-shuffle text-amber-300"></i>
              <span>Làm Mới & Xáo Trộn Bài Nghe</span>
            </button>
          </div>
        </div>

        <!-- 1. CÁC AUDIO TRACK TRẮC NGHIỆM THEO SÁCH PEARSON -->
        <div class="space-y-6">
          ${tracks.map(tr => {
            const showScript = Boolean(st.fullListeningShowScript[tr.id]);
            return `
              <div class="academic-card p-5 sm:p-6 space-y-4 border-2 border-slate-200">
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
                  <div>
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold">${tr.trackCode}</span>
                      <span class="px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold">${tr.unitBadge}</span>
                    </div>
                    <h3 class="font-display font-extrabold text-sm sm:text-base text-slate-900 mt-1">${tr.title}</h3>
                  </div>

                  <div class="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onclick="App.playFullTacn1Track('${tr.id}', 1.0)"
                      class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition inline-flex items-center gap-1.5"
                    >
                      <i class="fa-solid fa-volume-high"></i>
                      <span>Nghe ${tr.trackCode} (1.0x)</span>
                    </button>
                    <button
                      type="button"
                      onclick="App.playFullTacn1Track('${tr.id}', 0.82)"
                      class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                    >
                      Nghe chậm (0.8x)
                    </button>
                    <button
                      type="button"
                      onclick="App.toggleFullTacn1TrackScript('${tr.id}')"
                      class="px-3 py-2 rounded-xl text-xs font-bold border transition ${
                        showScript
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100"
                      }"
                    >
                      <i class="fa-solid fa-file-audio mr-1"></i>
                      ${showScript ? "Ẩn Audio Script" : "Xem Audio Script & Dịch"}
                    </button>
                  </div>
                </div>

                ${showScript ? `
                  <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                    <div class="space-y-1.5">
                      <span class="font-extrabold uppercase text-indigo-700 block">Audio Script (Nguyên văn Trang 72–73):</span>
                      <p class="whitespace-pre-line text-slate-800 leading-relaxed">${tr.audioScript}</p>
                    </div>
                    <div class="space-y-1.5 lg:border-l lg:border-slate-200 lg:pl-4">
                      <span class="font-extrabold uppercase text-emerald-700 block">Bản dịch Tiếng Việt:</span>
                      <p class="whitespace-pre-line text-slate-700 leading-relaxed">${tr.viTranscript}</p>
                    </div>
                  </div>
                ` : ""}

                <div class="space-y-3">
                  ${(tr.questions || []).map((qItem, qIdx) => {
                    const chosen = st.fullListeningMcqAnswers[qItem.id];
                    const answered = chosen !== undefined;
                    const ok = chosen === qItem.correct;
                    return `
                      <div class="p-4 rounded-2xl border-2 ${
                        answered ? (ok ? "border-emerald-500 bg-emerald-50/20" : "border-rose-400 bg-rose-50/20") : "border-slate-200 bg-slate-50/40"
                      } space-y-2.5">
                        <p class="font-bold text-xs sm:text-sm text-slate-900">
                          <span class="px-2 py-0.5 rounded bg-slate-900 text-white font-mono text-[11px] mr-1.5">Câu ${qIdx + 1}</span>
                          ${qItem.q.replace(/^\[[^\]]+\]\s*/, "")}
                        </p>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          ${qItem.options.map((opt, oIdx) => {
                            let cls = "bg-white border-slate-200 text-slate-700 hover:border-indigo-400";
                            if (answered) {
                              if (oIdx === qItem.correct) cls = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold";
                              else if (oIdx === chosen) cls = "bg-rose-50 border-rose-500 text-rose-800 font-semibold";
                            }
                            return `
                              <button
                                type="button"
                                onclick="App.answerFullTacn1ListeningMcq('${qItem.id}', ${oIdx}, ${qItem.correct})"
                                class="text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-[13px] transition ${cls}"
                              >
                                ${opt}
                              </button>
                            `;
                          }).join("")}
                        </div>
                        ${answered ? `
                          <p class="text-xs ${ok ? "text-emerald-800" : "text-rose-700"} font-medium pt-0.5">
                            <strong>${ok ? "✓ Đúng:" : "✗ Giải thích:"}</strong> ${qItem.explanation}
                          </p>
                        ` : ""}
                      </div>
                    `;
                  }).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <!-- 2. BÀI NGHE ĐIỀN TỪ GAP-FILL TỪ TRACK GIÁO TRÌNH -->
        <div class="space-y-5">
          <h3 class="text-sm sm:text-base font-display font-extrabold text-slate-900">
            Luyện Nghe Điền Từ Trực Tiếp Vào Lời Thoại (Listening Gap-Fill — Chuẩn Dạng Câu 11–20 Đề Thi Trường)
          </h3>

          ${talks.map(tk => {
            const ansMap = st.fullListeningTalkAnswers[tk.id] || {};
            const solvedLower = (tk.blanks || [])
              .filter(b => String(ansMap[b.num] || "").toLowerCase() === String(b.answer || "").toLowerCase())
              .map(b => String(b.answer || "").toLowerCase());
            return `
              <div class="academic-card p-5 sm:p-6 space-y-4 border-2 border-slate-200">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <span class="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-800 text-xs font-bold">${tk.unitBadge}</span>
                    <h4 class="font-display font-extrabold text-sm sm:text-base text-slate-900 mt-1">${tk.title}</h4>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onclick="App.playFullTacn1GapTalk('${tk.id}', 1.0)"
                      class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition inline-flex items-center gap-1.5"
                    >
                      <i class="fa-solid fa-play"></i>
                      <span>Phát bài nghe (1.0x)</span>
                    </button>
                    <button
                      type="button"
                      onclick="App.playFullTacn1GapTalk('${tk.id}', 0.82)"
                      class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                    >
                      Chậm (0.8x)
                    </button>
                  </div>
                </div>

                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center gap-2">
                  <span class="text-[11px] font-bold uppercase text-slate-500 mr-1">Word Box:</span>
                  ${tk.wordBank.map(w => {
                    const isSolved = solvedLower.includes(String(w).toLowerCase());
                    return `
                      <span class="px-2.5 py-1 rounded-lg font-mono text-xs font-bold border ${
                        isSolved
                          ? "bg-emerald-50 text-emerald-700 border-emerald-300 line-through opacity-60"
                          : "bg-white text-slate-800 border-slate-300"
                      }">${w}${isSolved ? " ✓" : ""}</span>
                    `;
                  }).join("")}
                </div>

                <div class="p-5 rounded-2xl bg-white border border-slate-200 space-y-3.5">
                  ${tk.paragraphs.map(pText => {
                    const html = pText.replace(/\{\{(\d+)\}\}/g, (_m, numStr) => {
                      const bNum = Number(numStr);
                      const bObj = (tk.blanks || []).find(b => b.num === bNum) || { num: bNum, answer: "" };
                      const val = ansMap[bNum] || "";
                      const answered = Boolean(val);
                      const ok = answered && val.toLowerCase() === bObj.answer.toLowerCase();
                      const selCls = !answered
                        ? "bg-amber-50 border-amber-400 text-slate-900"
                        : ok
                        ? "bg-emerald-50 border-emerald-500 text-emerald-900 font-extrabold"
                        : "bg-rose-50 border-rose-500 text-rose-900 font-extrabold";

                      const otherSolvedCounts = {};
                      (tk.blanks || []).forEach(otherB => {
                        if (otherB.num === bNum) return;
                        const otherVal = String(ansMap[otherB.num] || "").trim().toLowerCase();
                        const otherAns = String(otherB.answer || "").trim().toLowerCase();
                        if (otherVal && otherVal === otherAns) {
                          otherSolvedCounts[otherVal] = (otherSolvedCounts[otherVal] || 0) + 1;
                        }
                      });

                      let optsHtml = "";
                      if (ok) {
                        optsHtml = `<option value="${val}" selected>${val}</option>`;
                      } else {
                        const seenInBank = {};
                        const availableWords = (tk.wordBank || []).filter(w => {
                          const lw = String(w || "").trim().toLowerCase();
                          seenInBank[lw] = (seenInBank[lw] || 0) + 1;
                          if (seenInBank[lw] <= (otherSolvedCounts[lw] || 0) && val.toLowerCase() !== lw) {
                            return false;
                          }
                          return true;
                        });
                        optsHtml = `<option value="">--- (${bNum - 10}) ---</option>` +
                          availableWords.map(w => `<option value="${w}" ${val.toLowerCase() === String(w).toLowerCase() ? "selected" : ""}>${w}</option>`).join("");
                      }

                      return `
                        <span class="inline-flex items-center gap-1 mx-1 my-0.5 align-baseline">
                          <select
                            onchange="App.chooseFullTacn1ListeningGap('${tk.id}', ${bNum}, this.value, '${bObj.answer.replace(/'/g, "\\'")}')"
                            class="px-2 py-1 rounded-lg border-2 text-xs sm:text-sm font-bold focus:outline-none ${selCls} ${ok ? "cursor-default" : "cursor-pointer"}"
                          >
                            ${optsHtml}
                          </select>
                        </span>
                      `;
                    });
                    return `<p class="text-sm text-slate-800 leading-8 text-left sm:text-justify">${html}</p>`;
                  }).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;
  },

  // ============================================================================
  // CHUYÊN MỤC ÔN TẬP PART 3: TÁCH RÕ READING SÁCH GIÁO TRÌNH vs READING BÀI TẬP
  // ============================================================================
  setTacn1TextbookReadingFilter(filter) {
    const st = this.ensureTacn1FinalState();
    st.textbookReadingFilter = filter;
    this.renderTacn1KeepScroll();
  },

  setTacn1ExerciseReadingFilter(filter) {
    const st = this.ensureTacn1FinalState();
    st.exerciseReadingFilter = filter;
    this.renderTacn1KeepScroll();
  },

  answerFullTacn1ReadingComp(uid, choiceIdx, correctIdx) {
    const st = this.ensureTacn1FinalState();
    st.fullReadingCompAnswers[uid] = choiceIdx;
    if (choiceIdx === correctIdx) {
      window.AudioEngine?.playTone?.("success");
      this.awardXpOnce?.(`tacn1_rc:${uid}`, 3);
    } else {
      window.AudioEngine?.playTone?.("error");
      const allSets = [...(st.textbookReadingCompSets || []), ...(st.exerciseReadingCompSets || [])];
      let foundQ = null;
      let foundSet = null;
      for (const rc of allSets) {
        const hit = (rc.questions || []).find(x => x.uid === uid);
        if (hit) { foundQ = hit; foundSet = rc; break; }
      }
      if (foundQ) {
        const passageSnippet = (foundSet?.paragraphs || []).join(" ").slice(0, 320);
        this.recordMistake?.({
          id: `tacn1_rc:${uid}`,
          source: "tacn1",
          sourceLabel: "Ôn Thi TACN 1",
          category: "reading",
          categoryLabel: "Đọc hiểu",
          unitBadge: foundSet?.unitBadge || foundSet?.title || "Reading",
          question: String(foundQ.q || "").replace(/^\[[^\]]+\]\s*/, ""),
          context: passageSnippet ? `${passageSnippet}...` : "",
          options: foundQ.options || [],
          correctIndex: correctIdx,
          correctAnswer: this.stripOptionPrefix(foundQ.options?.[correctIdx] || ""),
          userWrongAnswer: this.stripOptionPrefix(foundQ.options?.[choiceIdx] || ""),
          explanation: foundQ.explanation || ""
        });
      }
    }
    this.renderTacn1KeepScroll();
  },

  toggleFullTacn1ReadingCompVi(rcId) {
    const st = this.ensureTacn1FinalState();
    st.fullReadingCompShowVi[rcId] = !st.fullReadingCompShowVi[rcId];
    this.renderTacn1KeepScroll();
  },

  renderReadingCompCardsListHtml(rcSets, isTextbookSource) {
    const st = this.ensureTacn1FinalState();
    if (!rcSets.length) return "";

    return `
      <section class="space-y-5">
        ${rcSets.map((rc, idx) => {
          const showVi = Boolean(st.fullReadingCompShowVi[rc.id]);
          return `
            <div class="academic-card p-5 sm:p-6 space-y-4 border-2 ${isTextbookSource ? "border-amber-200/90" : "border-slate-200"}">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold">
                      Bài đọc hiểu ${idx + 1}/${rcSets.length}
                    </span>
                    <span class="px-2.5 py-0.5 rounded-md ${
                      isTextbookSource ? "bg-amber-100 text-amber-900" : "bg-indigo-50 text-indigo-700"
                    } text-xs font-bold">
                      ${rc.unitBadge}
                    </span>
                  </div>
                  <h3 class="font-display font-extrabold text-sm sm:text-base text-slate-900 mt-1">${rc.title}</h3>
                </div>

                <button
                  type="button"
                  onclick="App.toggleFullTacn1ReadingCompVi('${rc.id}')"
                  class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                    showVi ? "bg-emerald-600 border-emerald-600 text-white" : "bg-emerald-50 border-emerald-200 text-emerald-700"
                  }"
                >
                  <i class="fa-solid fa-language mr-1"></i>
                  ${showVi ? "Ẩn dịch Tiếng Việt" : "Dịch bài đọc"}
                </button>
              </div>

              <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                ${rc.paragraphs.map(p => `<p class="text-sm text-slate-800 leading-7 text-left sm:text-justify">${p}</p>`).join("")}
                ${showVi ? `
                  <div class="pt-3 border-t border-emerald-200 text-xs text-slate-700 space-y-1">
                    <span class="font-extrabold text-emerald-800 block">Bản dịch Tiếng Việt:</span>
                    <p class="whitespace-pre-line leading-relaxed">${rc.viTranslation}</p>
                  </div>
                ` : ""}
              </div>

              <div class="space-y-3">
                ${rc.questions.map((qItem, qIdx) => {
                  const chosen = st.fullReadingCompAnswers[qItem.uid];
                  const answered = chosen !== undefined;
                  const ok = chosen === qItem.correct;
                  return `
                    <div class="p-4 rounded-2xl border-2 ${
                      answered ? (ok ? "border-emerald-500 bg-emerald-50/20" : "border-rose-400 bg-rose-50/20") : "border-slate-200"
                    } space-y-2.5">
                      <div class="flex items-start justify-between gap-2">
                        <p class="font-bold text-xs sm:text-sm text-slate-900">
                          <span class="px-2 py-0.5 rounded bg-slate-900 text-white font-mono text-[11px] mr-1.5">Câu ${qIdx + 1}</span>
                          ${qItem.cleanQ}
                        </p>
                        <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-500 text-[10px] font-semibold shrink-0">${qItem.tag}</span>
                      </div>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        ${qItem.options.map((opt, oIdx) => {
                          let cls = "bg-slate-50 border-slate-200 text-slate-700 hover:border-indigo-400";
                          if (answered) {
                            if (oIdx === qItem.correct) cls = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold";
                            else if (oIdx === chosen) cls = "bg-rose-50 border-rose-500 text-rose-800 font-semibold";
                          }
                          return `
                            <button
                              type="button"
                              onclick="App.answerFullTacn1ReadingComp('${qItem.uid}', ${oIdx}, ${qItem.correct})"
                              class="text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-[13px] transition ${cls}"
                            >
                              ${opt}
                            </button>
                          `;
                        }).join("")}
                      </div>
                      ${answered ? `
                        <p class="text-xs ${ok ? "text-emerald-800" : "text-rose-700"} font-medium">
                          <strong>${ok ? "✓ Đúng:" : "✗ Giải thích:"}</strong> ${qItem.explanation}
                        </p>
                      ` : ""}
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </section>
    `;
  },

  // MỤC 3A: CHỈ CHỨA READING TRONG SÁCH GIÁO TRÌNH PEARSON GỐC (KHÔNG TRỘN BÀI TẬP)
  renderTextbookReadingSectionHtml() {
    const st = this.ensureTacn1FinalState();
    const rcSets = st.textbookReadingCompSets || [];
    const tbCloze = st.textbookClozePassages || [];
    const filter = st.textbookReadingFilter || "ALL";

    return `
      <div class="space-y-6">
        <!-- Banner phân định rõ Sách Giáo Trình Pearson -->
        <div class="academic-card p-5 space-y-4 border-2 border-amber-200 bg-gradient-to-r from-amber-50/70 via-white to-indigo-50/30">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div class="space-y-1">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-extrabold">
                <i class="fa-solid fa-book-open"></i>
                <span>PHẦN 1 — READING TRONG SÁCH GIÁO TRÌNH (PEARSON COURSE BOOK)</span>
              </span>
              <h2 class="text-base sm:text-lg font-display font-extrabold text-slate-900">
                Bài Đọc Nguyên Văn Sách Giáo Trình English for IT 2 (Trang 6, 8, 11, 16, 18, 19)
              </h2>
              <p class="text-xs text-slate-600">
                Tách riêng hoàn toàn các bài khóa trong sách giáo trình gốc trên lớp — <strong>không để lẫn</strong> với các bài đọc trong tờ bài tập và đề cương.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onclick="App.switchTacn1SubTab('part3_reading_exercise')"
                class="px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-300 text-xs font-bold transition inline-flex items-center gap-1.5"
              >
                <i class="fa-solid fa-file-pen"></i>
                <span>Sang Reading Bài Tập & Đề Cương →</span>
              </button>
              <button
                type="button"
                onclick="App.reshuffleAllTacn1Review(true, 'READING_TEXTBOOK')"
                class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold shadow-sm transition inline-flex items-center gap-1.5"
              >
                <i class="fa-solid fa-shuffle"></i>
                <span>Xáo Trộn Riêng Reading Giáo Trình</span>
              </button>
            </div>
          </div>

          <div class="flex flex-wrap gap-1.5 pt-1 border-t border-amber-200/60">
            ${[
              { id: "ALL", label: `Tất cả bài Sách giáo trình (${rcSets.length + tbCloze.length} bài)` },
              { id: "COMP", label: `Đọc hiểu trả lời câu hỏi Sách (${rcSets.length} bài — Futachiba, XBM Digital, Projector, OS...)` },
              { id: "CLOZE", label: `Điền từ bài khóa Sách (${tbCloze.length} bài — PDS Trang 11 & Unit 2 Trang 16, 18)` }
            ].map(f => `
              <button
                type="button"
                onclick="App.setTacn1TextbookReadingFilter('${f.id}')"
                class="px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  filter === f.id
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-amber-400"
                }"
              >
                ${f.label}
              </button>
            `).join("")}
          </div>
        </div>

        ${filter !== "CLOZE" ? this.renderReadingCompCardsListHtml(rcSets, true) : ""}

        ${filter !== "COMP"
          ? this.renderTacn1ClozeListHtml(tbCloze, {
              isTextbook: true,
              tagLabel: "SÁCH GIÁO TRÌNH PEARSON — GAP-FILL BÀI KHÓA TRÊN LỚP",
              heading: "Điền Từ Vào Bài Khóa Sách Giáo Trình (Unit 1 Trang 11 & Unit 2 Trang 16, 18)"
            })
          : ""}
      </div>
    `;
  },

  // MỤC 3B: CHỈ CHỨA READING TRONG TỜ BÀI TẬP & ĐỀ CƯƠNG (KHÔNG TRỘN SÁCH GIÁO TRÌNH)
  renderExerciseReadingSectionHtml() {
    const st = this.ensureTacn1FinalState();
    const exCloze = st.exerciseClozePassages || [];
    const exRcSets = st.exerciseReadingCompSets || [];
    const filter = st.exerciseReadingFilter || "ALL";

    return `
      <div class="space-y-6">
        <!-- Banner phân định rõ Tờ Bài Tập & Đề Cương -->
        <div class="academic-card p-5 space-y-4 border-2 border-emerald-200 bg-gradient-to-r from-emerald-50/70 via-white to-indigo-50/30">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div class="space-y-1">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-[11px] font-extrabold">
                <i class="fa-solid fa-file-pen"></i>
                <span>PHẦN 2 — READING BÀI TẬP & ĐỀ CƯƠNG ÔN TẬP (UNIT 1–8 & TRANG 59–61)</span>
              </span>
              <h2 class="text-base sm:text-lg font-display font-extrabold text-slate-900">
                Bài Tập Đọc Điền Từ (Cloze) & Đọc Hiểu Thực Hành Ngoài Phiếu Bài Tập / Đề Cương
              </h2>
              <p class="text-xs text-slate-600">
                Tách riêng trọn bộ các bài tập đọc của Unit 1–8 (Apple Inc., IT Systems, Data Communication, Databases...) và 4 bài Đề cương cuối khóa — <strong>không trộn chung</strong> bài khóa sách giáo trình.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onclick="App.switchTacn1SubTab('part3_reading_textbook')"
                class="px-3.5 py-2 rounded-xl bg-white hover:bg-amber-50 text-amber-800 border border-amber-300 text-xs font-bold transition inline-flex items-center gap-1.5"
              >
                <i class="fa-solid fa-book-open"></i>
                <span>← Sang Reading Sách Giáo Trình</span>
              </button>
              <button
                type="button"
                onclick="App.reshuffleAllTacn1Review(true, 'READING_EXERCISE')"
                class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition inline-flex items-center gap-1.5"
              >
                <i class="fa-solid fa-shuffle text-amber-200"></i>
                <span>Xáo Trộn Riêng Reading Bài Tập</span>
              </button>
            </div>
          </div>

          <div class="flex flex-wrap gap-1.5 pt-1 border-t border-emerald-200/60">
            ${[
              { id: "ALL", label: `Tất cả Reading Bài tập (${exCloze.length + exRcSets.length} bài)` },
              { id: "CLOZE", label: `Bài tập Điền từ đoạn văn Unit 1–8 & Đề cương (${exCloze.length} bài — 90 câu)` },
              { id: "COMP", label: `Bài tập Đọc hiểu thực hành (${exRcSets.length} bài — Mạng LAN/WAN & SDLC)` }
            ].map(f => `
              <button
                type="button"
                onclick="App.setTacn1ExerciseReadingFilter('${f.id}')"
                class="px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  filter === f.id
                    ? "bg-emerald-700 text-white shadow-sm"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-emerald-400"
                }"
              >
                ${f.label}
              </button>
            `).join("")}
          </div>
        </div>

        ${filter !== "COMP"
          ? this.renderTacn1ClozeListHtml(exCloze, {
              isTextbook: false,
              tagLabel: "PHIẾU BÀI TẬP UNIT 1–8 & ĐỀ CƯƠNG ÔN TẬP (TRANG 59–61)",
              heading: "Bài Tập Điền Từ Vào Đoạn Văn (Apple Inc., IT Systems, Databases, Software Development...)"
            })
          : ""}

        ${filter !== "CLOZE" ? this.renderReadingCompCardsListHtml(exRcSets, false) : ""}
      </div>
    `;
  },

  // ============================================================================
  // SHELL GIAO DIỆN CHÍNH: ĐÃ XÓA "TỔNG ÔN ĐẦY ĐỦ (GỘP 4 PHẦN)" & TÁCH 6 TAB RÕ RÀNG
  // ============================================================================
  renderTacn1Final() {
    const st = this.ensureTacn1FinalState();
    if (!st.paper) this.generateTacn1FinalPaper(false);
    if (st.subTab === "all_full" || st.subTab === "part2_cloze") {
      st.subTab = "part1_listening";
    }
    if (st.subTab === "part3_reading") {
      st.subTab = "part3_reading_textbook";
    }

    const lisTrackCount = st.fullListeningTracks.length;
    const lisMcqCount = st.fullListeningTracks.reduce((s, t) => s + (t.questions?.length || 0), 0);
    const mcqTotal = st.fullMcqItems.length;
    const tbRcCount = st.textbookReadingCompSets.length;
    const tbClozeCount = st.textbookClozePassages.length;
    const exClozeCount = st.exerciseClozePassages.length;
    const exRcCount = st.exerciseReadingCompSets.length;
    const totalReadingCount = tbRcCount + tbClozeCount + exClozeCount + exRcCount;
    const matchTotal = st.fullMatchTotalPairs;
    const transTotal = st.fullTransItems.length;
    const bestScore10 = (st.history || []).reduce((max, h) => Math.max(max, Number(h.score10) || 0), 0);

    const subTabs = [
      {
        id: "part1_listening",
        icon: "fa-headphones-simple",
        label: "Part 1: Listening (Giáo Trình)",
        badge: `${lisTrackCount} Track (${lisMcqCount} câu) & Gap-fill`
      },
      {
        id: "part1_mcq",
        icon: "fa-list-check",
        label: "Part 2: Trắc Nghiệm (MCQ)",
        badge: `Đầy đủ ${mcqTotal} câu xáo trộn`
      },
      {
        id: "part3_reading_textbook",
        icon: "fa-book-open",
        label: "Reading: Sách Giáo Trình",
        badge: `Pearson gốc: ${tbRcCount} Đọc hiểu • ${tbClozeCount} Điền từ`
      },
      {
        id: "part3_reading_exercise",
        icon: "fa-file-pen",
        label: "Reading: Bài Tập & Đề Cương",
        badge: `Bài tập: ${exClozeCount} Điền từ • ${exRcCount} Đọc hiểu`
      },
      {
        id: "part3_matching",
        icon: "fa-link",
        label: "Nối Thuật Ngữ (Matching)",
        badge: `Đầy đủ ${matchTotal} câu xáo trộn`
      },
      {
        id: "part4_translation",
        icon: "fa-language",
        label: "Part 4: Dịch Câu Song Ngữ",
        badge: `Đầy đủ ${transTotal} câu Anh ⇄ Việt`
      },
      {
        id: "mock_exam",
        icon: "fa-file-signature",
        label: "Kiểm Tra Thử (Mẫu Trường)",
        badge: "70 câu • 60p • Hệ 10"
      }
    ];

    return `
      <div class="space-y-6">
        <!-- HERO BANNER -->
        <section class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 text-white p-6 sm:p-7 shadow-lg">
          <div class="absolute -right-12 -top-12 w-60 h-60 rounded-full bg-amber-400/10 blur-2xl pointer-events-none"></div>
          <div class="absolute left-1/3 -bottom-16 w-56 h-56 rounded-full bg-indigo-400/15 blur-2xl pointer-events-none"></div>

          <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div class="space-y-2.5 max-w-2xl">
              <div class="inline-flex flex-wrap items-center gap-2">
                <span class="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/30 text-amber-200 text-xs font-bold inline-flex items-center gap-1.5">
                  <i class="fa-solid fa-graduation-cap"></i>
                  <span>English for Information Technology 2 (Pearson) & Đề cương</span>
                </span>
                <span class="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-100 text-[11px] font-semibold">
                  Lượt xáo trộn #${st.roundNo}
                </span>
              </div>

              <h1 class="text-xl sm:text-2xl font-display font-extrabold tracking-tight text-white">
                Ôn Tập & Thi Thử Cuối Kỳ — Tiếng Anh Chuyên Ngành 1
              </h1>
              <p class="text-xs sm:text-sm text-indigo-100/90 leading-relaxed">
                Tách riêng rõ ràng theo từng nguồn học liệu: <strong>Listening Giáo trình</strong> • <strong>${mcqTotal} câu Trắc nghiệm</strong> • <strong>Reading Sách Giáo Trình (${tbRcCount + tbClozeCount} bài)</strong> tách rời khỏi <strong>Reading Bài Tập & Đề Cương (${exClozeCount + exRcCount} bài)</strong> • <strong>${matchTotal} câu Nối từ</strong> • <strong>${transTotal} câu Dịch</strong> & <strong>Đề Kiểm Tra Thử 70 câu</strong>.
              </p>

              <div class="pt-1 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onclick="App.reshuffleAllTacn1Review(true, 'ALL')"
                  class="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-display font-extrabold text-xs sm:text-sm shadow-md transition inline-flex items-center gap-2"
                >
                  <i class="fa-solid fa-shuffle"></i>
                  <span>Xáo Trộn Lại Toàn Bộ Các Mục (Lượt Mới)</span>
                </button>

                <button
                  type="button"
                  onclick="App.switchTacn1SubTab('mock_exam')"
                  class="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-display font-bold text-xs sm:text-sm transition inline-flex items-center gap-2"
                >
                  <i class="fa-solid fa-file-signature text-amber-300"></i>
                  <span>Kiểm Tra Thử 70 Câu (Mẫu Trường)</span>
                </button>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-2.5 sm:gap-3 lg:w-[360px] shrink-0">
              <div class="p-3.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm text-center">
                <span class="text-[11px] text-indigo-200 font-medium block">Audio & Đọc</span>
                <span class="text-lg sm:text-xl font-display font-extrabold text-emerald-300 mt-0.5 block">
                  ${lisTrackCount}T • ${totalReadingCount}R
                </span>
                <span class="text-[10px] text-indigo-200/80 font-mono">Sách & Bài tập</span>
              </div>

              <div class="p-3.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm text-center">
                <span class="text-[11px] text-indigo-200 font-medium block">Lượt ôn</span>
                <span class="text-lg sm:text-xl font-display font-extrabold text-cyan-300 mt-0.5 block">
                  #${st.roundNo}
                </span>
                <span class="text-[10px] text-indigo-200/80 font-mono">Đảo câu & A-D</span>
              </div>

              <div class="p-3.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm text-center">
                <span class="text-[11px] text-indigo-200 font-medium block">Thi thử 70 câu</span>
                <span class="text-lg sm:text-xl font-display font-extrabold text-amber-300 mt-0.5 block">
                  ${st.history.length > 0 ? `${bestScore10}/10` : "--/10"}
                </span>
                <span class="text-[10px] text-indigo-200/80 font-mono">${st.history.length} lần thi</span>
              </div>
            </div>
          </div>
        </section>

        <!-- LƯỚI 2 CỘT TRÊN MOBILE / 3 CỘT TRÊN DESKTOP -->
        <div class="academic-card p-2 sm:p-2.5 grid grid-cols-2 lg:grid-cols-3 gap-1.5 sm:gap-2">
          ${subTabs.map(t => {
            const active = st.subTab === t.id;
            return `
              <button
                type="button"
                onclick="App.switchTacn1SubTab('${t.id}')"
                class="p-2.5 sm:px-3.5 sm:py-3 rounded-xl text-left transition flex items-center gap-2 sm:gap-3 min-w-0 border ${
                  active
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                    : "bg-slate-50/70 border-slate-200/70 text-slate-700 hover:bg-white hover:border-indigo-300"
                }"
              >
                <span class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center text-xs shrink-0 ${
                  active ? "bg-white/15 text-amber-300" : "bg-indigo-50 text-indigo-600"
                }">
                  <i class="fa-solid ${t.icon}"></i>
                </span>
                <span class="min-w-0 flex-1">
                  <span class="block text-[11px] sm:text-[13px] font-extrabold leading-snug truncate">${t.label}</span>
                  <span class="block text-[10px] sm:text-[11px] font-mono mt-0.5 truncate ${
                    active ? "text-indigo-100" : "text-slate-500"
                  }">${t.badge}</span>
                </span>
              </button>
            `;
          }).join("")}
        </div>

        ${st.subTab === "part1_listening" ? this.renderFullListeningSectionHtml() : ""}
        ${st.subTab === "part1_mcq" ? this.renderFullMcqSectionHtml() : ""}
        ${st.subTab === "part3_reading_textbook" ? this.renderTextbookReadingSectionHtml() : ""}
        ${st.subTab === "part3_reading_exercise" ? this.renderExerciseReadingSectionHtml() : ""}
        ${st.subTab === "part3_matching" ? this.renderFullMatchingSectionHtml() : ""}
        ${st.subTab === "part4_translation" ? this.renderFullTranslationSectionHtml() : ""}
        ${st.subTab === "mock_exam" ? this.renderTacn1MockExamView() : ""}
      </div>
    `;
  },

  renderTacn1MockExamView() {
    const st = this.ensureTacn1FinalState();
    const paper = st.paper;
    const answeredCount = this.countTacn1AnsweredItems();
    const liveEval = st.submitted ? (st.lastResult || this.evaluateTacn1FinalPaper()) : this.evaluateTacn1FinalPaper();
    const res = st.submitted ? liveEval : null;

    const usedTalkWords = paper.part1ListeningTalk.blanks
      .map(b => String(st.ansMap[b.num] || "").toLowerCase())
      .filter(Boolean);
    const usedClozeWords = paper.part3ReadingCloze.blanks
      .map(b => String(st.ansMap[b.num] || "").toLowerCase())
      .filter(Boolean);

    const renderMcqCard = (item, ptsLabel) => {
      const chosen = st.ansMap[item.num];
      const isCorrect = chosen === item.correct;
      const isFlagged = Boolean(st.flaggedMap[item.num]);

      return `
        <div id="tacn1-q-${item.num}" class="p-4 sm:p-5 rounded-2xl border-2 ${
          st.submitted
            ? isCorrect
              ? "border-emerald-500 bg-emerald-50/20"
              : "border-rose-400 bg-rose-50/20"
            : chosen !== undefined
            ? "border-indigo-300 bg-white"
            : "border-slate-200 bg-slate-50/50"
        } space-y-3">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-start gap-2.5">
              <span class="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold shrink-0 mt-0.5">
                Câu ${item.num}
              </span>
              <p class="font-bold text-sm text-slate-900 leading-relaxed">${item.q}</p>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              ${item.unitLabel ? `<span class="hidden sm:inline px-2 py-0.5 rounded bg-slate-100 text-slate-500 text-[10px] font-semibold">${item.unitLabel}</span>` : ""}
              <span class="hidden md:inline px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-mono text-[10px] font-bold">${ptsLabel}</span>
              <button
                type="button"
                onclick="App.toggleTacn1ExamFlag(${item.num})"
                class="w-7 h-7 rounded-lg border text-xs flex items-center justify-center ${
                  isFlagged ? "bg-amber-100 border-amber-400 text-amber-600" : "bg-white border-slate-200 text-slate-400"
                }"
                title="Đánh dấu xem lại"
              >
                <i class="fa-solid fa-flag"></i>
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${item.options.map((opt, oIdx) => {
              let optCls = "bg-white border-slate-200 text-slate-700 hover:border-indigo-400";
              if (!st.submitted && chosen === oIdx) {
                optCls = "bg-indigo-600 border-indigo-600 text-white font-bold shadow-sm";
              } else if (st.submitted) {
                if (oIdx === item.correct) optCls = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold";
                else if (oIdx === chosen) optCls = "bg-rose-50 border-rose-500 text-rose-800 font-semibold";
                else optCls = "bg-white/70 border-slate-200 text-slate-400";
              }
              return `
                <button
                  type="button"
                  ${st.submitted ? "disabled" : ""}
                  onclick="App.setTacn1ExamObjectiveAns(${item.num}, ${oIdx})"
                  class="text-left px-4 py-3 rounded-xl border text-xs sm:text-[13px] transition ${optCls}"
                >
                  ${opt}
                </button>
              `;
            }).join("")}
          </div>

          ${st.submitted ? `
            <div class="p-3 rounded-xl text-xs ${
              isCorrect ? "bg-emerald-50 border border-emerald-200" : "bg-rose-50 border border-rose-200"
            } space-y-1">
              <p class="font-extrabold ${isCorrect ? "text-emerald-700" : "text-rose-700"}">
                ${isCorrect ? "✓ Chính xác!" : `✗ Đáp án đúng: ${item.options[item.correct] || ""}`}
              </p>
              <p class="text-slate-700 leading-relaxed">${item.explanation}</p>
            </div>
          ` : ""}
        </div>
      `;
    };

    const renderTransCard = (item) => {
      const isEnToVi = item.direction === "EN_TO_VI";
      const detail = res ? res.p4Details[item.num] : null;
      const isFlagged = Boolean(st.flaggedMap[item.num]);

      return `
        <div id="tacn1-q-${item.num}" class="p-4 sm:p-5 rounded-2xl border-2 ${
          st.submitted
            ? detail?.passed
              ? "border-emerald-500 bg-emerald-50/20"
              : "border-rose-400 bg-rose-50/20"
            : "border-slate-200 bg-slate-50/50"
        } space-y-3">
          <div class="flex items-start justify-between gap-3">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold">
                  Câu ${item.num}
                </span>
                <span class="px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                  isEnToVi ? "bg-blue-100 text-blue-800" : "bg-emerald-100 text-emerald-800"
                }">
                  ${isEnToVi ? "Dịch Tiếng Anh → Tiếng Việt" : "Dịch Tiếng Việt → Tiếng Anh"}
                </span>
                <span class="text-[11px] text-slate-500 font-semibold">${item.unitBadge} • 0.2pt</span>
              </div>
              <p class="font-bold text-sm text-slate-900 leading-relaxed pt-1">${item.source}</p>
            </div>

            <button
              type="button"
              onclick="App.toggleTacn1ExamFlag(${item.num})"
              class="w-7 h-7 rounded-lg border text-xs flex items-center justify-center shrink-0 ${
                isFlagged ? "bg-amber-100 border-amber-400 text-amber-600" : "bg-white border-slate-200 text-slate-400"
              }"
            >
              <i class="fa-solid fa-flag"></i>
            </button>
          </div>

          <textarea
            id="tacn1-trans-${item.num}"
            rows="2"
            ${st.submitted ? "disabled" : ""}
            oninput="App.inputTacn1ExamTranslation(${item.num}, this.value)"
            onblur="App.renderTacn1KeepScroll()"
            placeholder="${isEnToVi ? "Nhập bản dịch Tiếng Việt của bạn..." : "Nhập câu dịch Tiếng Anh của bạn..."}"
            class="w-full p-3 rounded-xl bg-white border border-slate-300 focus:border-indigo-600 focus:outline-none text-xs sm:text-sm text-slate-900"
          >${st.translationInputs[item.num] || ""}</textarea>

          ${st.submitted && detail ? `
            <div class="p-3.5 rounded-xl bg-white border border-slate-200 text-xs space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="font-extrabold text-indigo-700">✓ Đáp án chuẩn giáo trình:</span>
                <span class="font-mono font-extrabold ${detail.passed ? "text-emerald-700" : "text-rose-600"}">
                  +${detail.itemPts}/0.2pt (${detail.scorePercent}% từ khóa)
                </span>
              </div>
              <p class="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 text-slate-900 font-semibold leading-relaxed">
                "${item.modelAnswer}"
              </p>
              <div class="flex flex-wrap gap-1.5">
                ${(item.keywords || []).map(kw => {
                  const hit = (detail.matchedKeywords || []).includes(kw);
                  return `<span class="px-2 py-0.5 rounded font-mono text-[11px] font-bold border ${hit ? "bg-emerald-100 text-emerald-800 border-emerald-300" : "bg-rose-50 text-rose-700 border-rose-300"}">${hit ? "✓" : "✗"} ${kw}</span>`;
                }).join("")}
              </div>
            </div>
          ` : ""}
        </div>
      `;
    };

    return `
      <div class="space-y-6">
        <!-- THANH ĐIỀU KHIỂN PHÒNG THI 70 CÂU -->
        <div class="academic-card p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-indigo-100 bg-gradient-to-r from-white via-indigo-50/30 to-white">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white font-mono text-xs font-extrabold">
                ĐỀ KIỂM TRA THỬ #${st.paperNo || 1} (${paper.phachCode})
              </span>
              <span class="text-xs font-semibold text-slate-600">
                70 câu chuẩn mẫu trường • 60 phút • Thang điểm 10.00 (2.0 + 3.0 + 3.0 + 2.0)
              </span>
            </div>
            <div class="flex flex-wrap items-center gap-2 pt-1">
              <span class="text-xs font-bold text-slate-700">Nguồn câu hỏi:</span>
              <button
                type="button"
                onclick="App.setTacn1ExamSourceMode('revision_focus')"
                class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  st.examSourceMode === "revision_focus"
                    ? "bg-indigo-50 border-indigo-500 text-indigo-700"
                    : "bg-white border-slate-200 text-slate-600"
                }"
              >
                Gộp toàn bộ 8 Unit + Đề cương
              </button>
              <button
                type="button"
                onclick="App.setTacn1ExamSourceMode('revision_strict')"
                class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  st.examSourceMode === "revision_strict"
                    ? "bg-amber-50 border-amber-500 text-amber-800"
                    : "bg-white border-slate-200 text-slate-600"
                }"
              >
                Ưu tiên Đề cương cuối khóa (Tr.54–66)
              </button>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2.5 shrink-0">
            <div class="px-3.5 py-2 rounded-xl border ${
              st.timeLeft <= 300 && !st.submitted ? "bg-rose-50 border-rose-300 text-rose-700" : "bg-slate-900 border-slate-800 text-white"
            } flex items-center gap-2.5">
              <i class="fa-solid fa-clock ${st.timerRunning ? "text-amber-400 animate-pulse" : "text-slate-400"} text-xs"></i>
              <span id="tacn1FinalTimerText" class="font-mono font-extrabold text-sm tracking-wider">
                ${this.formatTacn1Clock(st.timeLeft)}
              </span>
              ${!st.submitted ? `
                <button
                  type="button"
                  onclick="App.toggleTacn1FinalTimer()"
                  class="px-2 py-0.5 rounded-md text-[11px] font-bold ${
                    st.timerRunning ? "bg-white/15 text-amber-200" : "bg-emerald-500 text-white"
                  } transition"
                >
                  ${st.timerRunning ? "Tạm dừng" : "Bắt đầu giờ"}
                </button>
              ` : ""}
            </div>

            <button
              type="button"
              onclick="App.retryCurrentTacn1Paper()"
              class="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition inline-flex items-center gap-1.5"
            >
              <i class="fa-solid fa-rotate-left"></i>
              <span>Làm lại đề</span>
            </button>

            <button
              type="button"
              onclick="App.generateTacn1FinalPaper(true)"
              class="px-3.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition inline-flex items-center gap-1.5"
            >
              <i class="fa-solid fa-shuffle text-amber-300"></i>
              <span>Tạo đề 70 câu mới</span>
            </button>
          </div>
        </div>

        <!-- THANH NỔI CỐ ĐỊNH TRÊN ĐIỆN THOẠI KHI LÀM ĐỀ 70 CÂU (< xl) -->
        <div class="xl:hidden sticky top-14 sm:top-16 z-30 -mx-1 px-1">
          <div class="rounded-2xl bg-slate-900/95 backdrop-blur-md text-white border border-slate-700 shadow-lg p-2.5 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl ${
                  st.timeLeft <= 300 && !st.submitted ? "bg-rose-600 text-white" : "bg-white/10 text-amber-300"
                } font-mono font-extrabold text-xs shrink-0">
                  <i class="fa-solid fa-clock text-[10px]"></i>
                  <span id="tacn1MobileTimerText">${this.formatTacn1Clock(st.timeLeft)}</span>
                </span>
                ${!st.submitted ? `
                  <button
                    type="button"
                    onclick="App.toggleTacn1FinalTimer()"
                    class="w-7 h-7 rounded-lg ${st.timerRunning ? "bg-white/15 text-amber-200" : "bg-emerald-500 text-white"} flex items-center justify-center text-[11px] shrink-0"
                    title="${st.timerRunning ? "Tạm dừng đồng hồ" : "Bắt đầu tính giờ"}"
                  >
                    <i class="fa-solid ${st.timerRunning ? "fa-pause" : "fa-play"}"></i>
                  </button>
                ` : ""}
              </div>

              <div class="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onclick="App.toggleTacn1MobileNavSheet()"
                  class="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold inline-flex items-center gap-1.5"
                >
                  <i class="fa-solid fa-table-cells text-[10px] text-indigo-300"></i>
                  <span>${answeredCount}/70 câu</span>
                  <i class="fa-solid ${st.mobileNavOpen ? "fa-chevron-up" : "fa-chevron-down"} text-[9px]"></i>
                </button>

                ${!st.submitted ? `
                  <button
                    type="button"
                    onclick="App.submitTacn1FinalExam(false)"
                    class="px-3 py-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-[11px] font-extrabold shadow-sm"
                  >
                    Nộp bài
                  </button>
                ` : `
                  <span class="px-2.5 py-1 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono text-xs font-extrabold">
                    ${res ? `${res.totalScore10}/10` : "Đã nộp"}
                  </span>
                `}
              </div>
            </div>

            ${st.mobileNavOpen ? `
              <div class="pt-2 border-t border-slate-700/80 max-h-[48dvh] overflow-y-auto space-y-2">
                <div class="grid grid-cols-10 gap-1">
                  ${Array.from({ length: 70 }, (_, idx) => {
                    const n = idx + 1;
                    const info = liveEval?.itemStatus?.[n] || {};
                    const flagged = Boolean(st.flaggedMap[n]);
                    let cls = "bg-slate-800 text-slate-300 border-slate-700";
                    if (st.submitted) {
                      cls = info.correct ? "bg-emerald-600 text-white border-emerald-500" : "bg-rose-600 text-white border-rose-500";
                    } else if (info.answered) {
                      cls = "bg-indigo-600 text-white border-indigo-500";
                    }
                    return `
                      <button
                        type="button"
                        onclick="App.scrollToTacn1Question(${n})"
                        class="relative h-7 rounded-md border font-mono text-[10px] font-bold flex items-center justify-center ${cls}"
                      >
                        ${n}
                        ${flagged ? `<span class="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-amber-400"></span>` : ""}
                      </button>
                    `;
                  }).join("")}
                </div>
              </div>
            ` : ""}
          </div>
        </div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <!-- CỘT CHÍNH: TỜ GIẤY CHẤM & PHIẾU TRẢ LỜI CHUẨN MẪU TRƯỜNG + 4 PHẦN ĐỀ BÀI -->
          <div class="xl:col-span-9 space-y-6">
            <!-- TỜ PHIẾU TRẢ LỜI & KHUNG PHÁCH CHUẨN MẪU TRÊN BẢNG CHIẾU -->
            <section class="bg-white rounded-2xl border-2 border-slate-700 p-5 sm:p-6 shadow-md space-y-4">
              <!-- Khung phách 4 ô trên cùng giống hệt mẫu giấy thi -->
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                <div class="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 border border-slate-600">
                  <div class="border-b sm:border-b-0 sm:border-r border-slate-600 p-3 text-center flex flex-col justify-between min-h-[86px]">
                    <span class="font-sans font-extrabold text-xs text-slate-900 underline underline-offset-2">Điểm của bài thi</span>
                    ${st.submitted && res ? `
                      <div>
                        <span class="text-2xl sm:text-3xl font-display font-extrabold text-rose-600">${res.totalScore10}</span>
                        <span class="text-xs font-bold text-slate-500"> / 10</span>
                        <span class="block text-[11px] font-bold text-emerald-700">Xếp loại: ${res.letterGrade} (${res.totalExactItems}/70 câu)</span>
                        ${st.lastRecordedMistakeCount > 0 ? `
                          <button
                            type="button"
                            onclick="App.setMistakeBankFilter('sourceFilter', 'mock_exam'); App.setMistakeBankFilter('statusFilter', 'PENDING'); App.switchTab('mistake_bank')"
                            class="mt-1.5 px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-extrabold shadow-sm transition inline-flex items-center gap-1"
                          >
                            <i class="fa-solid fa-rotate text-[10px]"></i>
                            <span>Ôn ngay ${st.lastRecordedMistakeCount} câu sai</span>
                          </button>
                        ` : ""}
                      </div>
                    ` : `
                      <span class="text-xs text-slate-400 italic py-2">(Chấm tự động khi nộp bài)</span>
                    `}
                  </div>

                  <div class="border-b sm:border-b-0 sm:border-r border-slate-600 p-3 text-center flex flex-col justify-between min-h-[86px]">
                    <span class="font-sans font-extrabold text-xs text-slate-900">Cán bộ chấm thi thứ 1</span>
                    <span class="text-[11px] text-slate-600 font-medium">
                      ${st.submitted && res ? `P1: ${res.p1Score}đ • P2: ${res.p2Score}đ` : "Hệ thống Anyht Auto-Grader"}
                    </span>
                  </div>

                  <div class="p-3 text-center flex flex-col justify-between min-h-[86px]">
                    <span class="font-sans font-extrabold text-xs text-slate-900">Cán bộ chấm thi thứ 2</span>
                    <span class="text-[11px] text-slate-600 font-medium">
                      ${st.submitted && res ? `P3: ${res.p3Score}đ • P4: ${res.p4Score}đ` : "Đối chiếu Đề cương TACN 1"}
                    </span>
                  </div>
                </div>

                <div class="lg:col-span-3 border border-slate-600 p-3 text-center flex flex-col justify-between min-h-[86px]">
                  <span class="font-sans font-extrabold text-xs text-slate-900 underline underline-offset-2">Số phách:</span>
                  <span class="font-mono font-extrabold text-sm text-indigo-800 py-1">${paper.phachCode}</span>
                </div>
              </div>

              <!-- BẢNG 1..20: PART 1 LISTENING -->
              <div class="space-y-1.5 pt-1">
                <div class="flex items-center justify-between">
                  <h3 class="font-sans font-extrabold text-xs sm:text-sm text-slate-900 underline underline-offset-2">
                    PART 1: LISTENING (2.0pts - 0.1pt for each correct answer)
                  </h3>
                  ${st.submitted && res ? `<span class="font-mono text-xs font-extrabold text-indigo-700">${res.p1Correct}/20 câu = ${res.p1Score}/2.0pts</span>` : ""}
                </div>
                ${this.renderOfficialSheetGridTable(1, 20, liveEval, st.submitted)}
              </div>

              <!-- BẢNG 21..40: PART 2 GRAMMAR AND VOCABULARY -->
              <div class="space-y-1.5 pt-1">
                <div class="flex items-center justify-between">
                  <h3 class="font-sans font-extrabold text-xs sm:text-sm text-slate-900 underline underline-offset-2">
                    PART 2: GRAMMAR AND VOCABULARY (3.0pts - 0.15pt for each correct answer)
                  </h3>
                  ${st.submitted && res ? `<span class="font-mono text-xs font-extrabold text-indigo-700">${res.p2Correct}/20 câu = ${res.p2Score}/3.0pts</span>` : ""}
                </div>
                ${this.renderOfficialSheetGridTable(21, 40, liveEval, st.submitted)}
              </div>

              <!-- BẢNG 41..60: PART 3 READING -->
              <div class="space-y-1.5 pt-1">
                <div class="flex items-center justify-between">
                  <h3 class="font-sans font-extrabold text-xs sm:text-sm text-slate-900 underline underline-offset-2">
                    PART 3: READING (3.0pts - 0.15pt for each correct answer)
                  </h3>
                  ${st.submitted && res ? `<span class="font-mono text-xs font-extrabold text-indigo-700">${res.p3Correct}/20 câu = ${res.p3Score}/3.0pts</span>` : ""}
                </div>
                ${this.renderOfficialSheetGridTable(41, 60, liveEval, st.submitted)}
              </div>

              <!-- BẢNG 61..70: PART 4 TRANSLATION (5 ANH->VIỆT + 5 VIỆT->ANH) -->
              <div class="space-y-1.5 pt-1">
                <div class="flex items-center justify-between">
                  <h3 class="font-sans font-extrabold text-xs sm:text-sm text-slate-900 underline underline-offset-2">
                    PART 4: TRANSLATION (2.0pts - 0.2pt for each correct answer: 5 EN→VI & 5 VI→EN)
                  </h3>
                  ${st.submitted && res ? `<span class="font-mono text-xs font-extrabold text-indigo-700">${res.p4Passed}/10 câu đạt = ${res.p4Score}/2.0pts</span>` : ""}
                </div>
                ${this.renderOfficialSheetGridTable(61, 70, liveEval, st.submitted)}
              </div>
            </section>

            <!-- ========================================================= -->
            <!-- NỘI DUNG ĐỀ THI PART 1: LISTENING (CÂU 1 – CÂU 20)        -->
            <!-- ========================================================= -->
            <section class="academic-card p-5 sm:p-6 space-y-5">
              <div class="border-b border-slate-200 pb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span class="text-[11px] font-mono font-bold uppercase text-indigo-600 block">
                    PART 1: LISTENING (2.0pts — 0.1pt for each correct answer)
                  </span>
                  <h3 class="text-base font-display font-extrabold text-slate-900">
                    Section 1A (Câu 1 – 10): Nghe thông báo / tình huống CNTT và chọn đáp án đúng A, B, C hoặc D
                  </h3>
                </div>
                <button
                  type="button"
                  onclick="App.stopTacn1Audio()"
                  class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                >
                  <i class="fa-solid fa-stop mr-1 text-rose-500"></i> Dừng âm thanh
                </button>
              </div>

              <div class="space-y-4">
                ${paper.part1ListeningMcqs.map(item => {
                  const chosen = st.ansMap[item.num];
                  const isCorrect = chosen === item.correct;
                  const isFlagged = Boolean(st.flaggedMap[item.num]);

                  return `
                    <div id="tacn1-q-${item.num}" class="p-4 sm:p-5 rounded-2xl border-2 ${
                      st.submitted
                        ? isCorrect
                          ? "border-emerald-500 bg-emerald-50/20"
                          : "border-rose-400 bg-rose-50/20"
                        : chosen !== undefined
                        ? "border-indigo-300 bg-white"
                        : "border-slate-200 bg-slate-50/50"
                    } space-y-3">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex flex-wrap items-center gap-2">
                          <span class="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold">
                            Câu ${item.num}
                          </span>
                          <button
                            type="button"
                            onclick="App.playTacn1ListeningMcq(${item.num}, 1.0)"
                            class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition inline-flex items-center gap-1.5"
                          >
                            <i class="fa-solid fa-volume-high"></i>
                            <span>Nghe câu #${item.num} (1.0x)</span>
                          </button>
                          <button
                            type="button"
                            onclick="App.playTacn1ListeningMcq(${item.num}, 0.82)"
                            class="px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold transition"
                          >
                            Nghe chậm (0.8x)
                          </button>
                        </div>

                        <div class="flex items-center gap-1.5">
                          <span class="text-[11px] font-mono font-bold text-indigo-600">0.1pt</span>
                          <button
                            type="button"
                            onclick="App.toggleTacn1ExamFlag(${item.num})"
                            class="w-7 h-7 rounded-lg border text-xs flex items-center justify-center ${
                              isFlagged ? "bg-amber-100 border-amber-400 text-amber-600" : "bg-white border-slate-200 text-slate-400"
                            }"
                          >
                            <i class="fa-solid fa-flag"></i>
                          </button>
                        </div>
                      </div>

                      <p class="font-bold text-sm text-slate-900 leading-relaxed">${item.q}</p>

                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        ${item.options.map((opt, oIdx) => {
                          let optCls = "bg-white border-slate-200 text-slate-700 hover:border-indigo-400";
                          if (!st.submitted && chosen === oIdx) optCls = "bg-indigo-600 border-indigo-600 text-white font-bold";
                          else if (st.submitted) {
                            if (oIdx === item.correct) optCls = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold";
                            else if (oIdx === chosen) optCls = "bg-rose-50 border-rose-500 text-rose-800 font-semibold";
                            else optCls = "bg-white/70 border-slate-200 text-slate-400";
                          }
                          return `
                            <button
                              type="button"
                              ${st.submitted ? "disabled" : ""}
                              onclick="App.setTacn1ExamObjectiveAns(${item.num}, ${oIdx})"
                              class="text-left px-4 py-3 rounded-xl border text-xs sm:text-[13px] transition ${optCls}"
                            >
                              ${opt}
                            </button>
                          `;
                        }).join("")}
                      </div>

                      ${st.submitted ? `
                        <div class="p-3.5 rounded-xl bg-white border border-slate-200 text-xs space-y-1.5">
                          <p class="font-extrabold ${isCorrect ? "text-emerald-700" : "text-rose-700"}">
                            ${isCorrect ? "✓ Chính xác!" : `✗ Đáp án đúng: ${item.options[item.correct] || ""}`}
                          </p>
                          <p class="text-slate-800"><strong>Transcript:</strong> "${item.audioScript}"</p>
                          <p class="text-slate-600 italic"><strong>Tạm dịch:</strong> "${item.viTranscript}"</p>
                          <p class="text-indigo-700 font-medium">${item.explanation}</p>
                        </div>
                      ` : ""}
                    </div>
                  `;
                }).join("")}
              </div>

              <!-- Section 1B: Câu 11 - 20 Listening Gap-Fill -->
              <div class="pt-4 border-t border-slate-200 space-y-4">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span class="text-[11px] font-mono font-bold uppercase text-indigo-600 block">
                      SECTION 1B (CÂU 11 – 20 • 0.1pt / câu)
                    </span>
                    <h4 class="text-sm sm:text-base font-display font-extrabold text-slate-900">
                      Nghe bài phổ biến "${paper.part1ListeningTalk.title}" và chọn từ nghe được cho ô (11) – (20)
                    </h4>
                  </div>

                  <div class="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onclick="App.playTacn1ListeningTalk(1.0)"
                      class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition inline-flex items-center gap-1.5"
                    >
                      <i class="fa-solid fa-play"></i>
                      <span>Phát bài nghe 11–20 (1.0x)</span>
                    </button>
                    <button
                      type="button"
                      onclick="App.playTacn1ListeningTalk(0.84)"
                      class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                    >
                      Nghe chậm (0.85x)
                    </button>
                  </div>
                </div>

                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center gap-2">
                  <span class="text-[11px] font-bold uppercase text-slate-500 mr-1">Word Box (11–20):</span>
                  ${paper.part1ListeningTalk.wordBank.map(w => `
                    <span class="px-2.5 py-1 rounded-lg font-mono text-xs font-bold border ${
                      usedTalkWords.includes(String(w).toLowerCase())
                        ? "bg-indigo-50 text-indigo-400 border-indigo-200 line-through"
                        : "bg-white text-slate-800 border-slate-300"
                    }">${w}</span>
                  `).join("")}
                </div>

                <div class="p-5 sm:p-6 rounded-2xl bg-white border-2 border-slate-200 space-y-4">
                  ${paper.part1ListeningTalk.paragraphs.map(pText =>
                    this.renderNumberedInlineDropdownParagraph(
                      pText,
                      paper.part1ListeningTalk.blanks,
                      paper.part1ListeningTalk.wordBank,
                      st.ansMap,
                      st.submitted
                    )
                  ).join("")}
                </div>

                ${st.submitted ? `
                  <div class="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 text-xs space-y-1.5">
                    <p class="font-extrabold text-emerald-800">✓ Bản dịch bài nghe (Câu 11 – 20):</p>
                    <p class="text-slate-700 leading-relaxed">${paper.part1ListeningTalk.vnTranscript}</p>
                  </div>
                ` : ""}
              </div>
            </section>

            <!-- ========================================================= -->
            <!-- NỘI DUNG ĐỀ THI PART 2: GRAMMAR & VOCABULARY (CÂU 21–40)  -->
            <!-- ========================================================= -->
            <section class="academic-card p-5 sm:p-6 space-y-4">
              <div class="border-b border-slate-200 pb-3 flex items-center justify-between gap-2">
                <div>
                  <span class="text-[11px] font-mono font-bold uppercase text-indigo-600 block">
                    PART 2: GRAMMAR AND VOCABULARY (3.0pts — 0.15pt for each correct answer)
                  </span>
                  <h3 class="text-base font-display font-extrabold text-slate-900">
                    Câu 21 đến Câu 40: Chọn đáp án đúng nhất hoàn thành câu ngữ pháp & thuật ngữ chuyên ngành CNTT
                  </h3>
                </div>
                <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-mono text-xs font-bold shrink-0">0.15pt / câu</span>
              </div>

              <div class="space-y-4">
                ${paper.part2GrammarVocab.map(item => renderMcqCard(item, "0.15pt")).join("")}
              </div>
            </section>

            <!-- ========================================================= -->
            <!-- NỘI DUNG ĐỀ THI PART 3: READING (CÂU 41 – CÂU 60)         -->
            <!-- ========================================================= -->
            <section class="academic-card p-5 sm:p-6 space-y-6">
              <div class="border-b border-slate-200 pb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span class="text-[11px] font-mono font-bold uppercase text-emerald-700 block">
                    PART 3: READING (3.0pts — 0.15pt for each correct answer)
                  </span>
                  <h3 class="text-base font-display font-extrabold text-slate-900">
                    Section 3A (Câu 41 – 50): Điền từ hoàn thành bài đọc "${paper.part3ReadingCloze.title}" (${paper.part3ReadingCloze.badge})
                  </h3>
                </div>
                ${st.submitted ? `
                  <button
                    type="button"
                    onclick="App.toggleTacn1ExamBilingual()"
                    class="px-3 py-1.5 rounded-xl text-xs font-bold ${
                      st.showExamBilingual ? "bg-emerald-600 text-white" : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    }"
                  >
                    ${st.showExamBilingual ? "Ẩn bản dịch bài đọc" : "Xem bản dịch tiếng Việt"}
                  </button>
                ` : ""}
              </div>

              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center gap-2">
                <span class="text-[11px] font-bold uppercase text-slate-500 mr-1">Word Box (41–50):</span>
                ${paper.part3ReadingCloze.wordBank.map(w => `
                  <span class="px-2.5 py-1 rounded-lg font-mono text-xs font-bold border ${
                    usedClozeWords.includes(String(w).toLowerCase())
                      ? "bg-indigo-50 text-indigo-400 border-indigo-200 line-through"
                      : "bg-white text-slate-800 border-slate-300"
                  }">${w}</span>
                `).join("")}
              </div>

              <div class="p-5 sm:p-6 rounded-2xl bg-white border-2 border-slate-200 space-y-4">
                <h4 class="text-center font-display font-extrabold text-base text-slate-900 underline decoration-indigo-500 underline-offset-4">
                  ${paper.part3ReadingCloze.title}
                </h4>
                ${paper.part3ReadingCloze.paragraphs.map(pText =>
                  this.renderNumberedInlineDropdownParagraph(
                    pText,
                    paper.part3ReadingCloze.blanks,
                    paper.part3ReadingCloze.wordBank,
                    st.ansMap,
                    st.submitted
                  )
                ).join("")}
              </div>

              ${st.submitted && st.showExamBilingual ? `
                <div class="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 text-xs space-y-2">
                  <p class="font-extrabold text-emerald-800">✓ Bản dịch tiếng Việt (${paper.part3ReadingCloze.title}):</p>
                  ${(paper.part3ReadingCloze.vnParagraphs || []).map(vp => `<p class="text-slate-700 leading-relaxed">${typeof vp === "string" ? vp : (vp?.text || "")}</p>`).join("")}
                </div>
              ` : ""}

              <!-- Section 3B: Câu 51 - 60 Reading Comprehension (2 bài đọc x 5 câu) -->
              ${paper.part3ReadingComp.map((rc, rcIdx) => {
                const firstQ = rc.questions[0]?.num || (51 + rcIdx * 5);
                const lastQ = rc.questions[rc.questions.length - 1]?.num || (55 + rcIdx * 5);
                return `
                  <div class="pt-5 border-t border-slate-200 space-y-4">
                    <div>
                      <span class="text-[11px] font-mono font-bold uppercase text-emerald-700 block">
                        READING PASSAGE ${rcIdx + 2} (CÂU ${firstQ} – CÂU ${lastQ} • 0.15pt / câu)
                      </span>
                      <h4 class="text-sm sm:text-base font-display font-extrabold text-slate-900">
                        Đọc bài khóa "${rc.title}" và trả lời các câu hỏi từ ${firstQ} đến ${lastQ}
                      </h4>
                    </div>

                    <div class="p-5 sm:p-6 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-3.5">
                      <h5 class="font-display font-extrabold text-sm sm:text-base text-indigo-950">${rc.title}</h5>
                      ${rc.paragraphs.map(para => `<p class="text-sm text-slate-800 leading-7 text-left sm:text-justify">${para}</p>`).join("")}
                      ${st.submitted && st.showExamBilingual ? `
                        <div class="pt-3 border-t border-emerald-200 text-xs text-emerald-950 space-y-1.5">
                          <p class="font-extrabold text-emerald-800">✓ Bản dịch tiếng Việt:</p>
                          <p class="whitespace-pre-line leading-relaxed">${rc.viTranslation}</p>
                        </div>
                      ` : ""}
                    </div>

                    <div class="space-y-3.5">
                      ${rc.questions.map(qItem => renderMcqCard(qItem, "0.15pt")).join("")}
                    </div>
                  </div>
                `;
              }).join("")}
            </section>

            <!-- ========================================================= -->
            <!-- NỘI DUNG ĐỀ THI PART 4: TRANSLATION (CÂU 61 – CÂU 70)     -->
            <!-- 5 CÂU DỊCH TIẾNG ANH -> VIỆT & 5 CÂU DỊCH TIẾNG VIỆT -> ANH -->
            <!-- ========================================================= -->
            <section class="academic-card p-5 sm:p-6 space-y-5">
              <div class="border-b border-slate-200 pb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span class="text-[11px] font-mono font-bold uppercase text-blue-600 block">
                    PART 4: TRANSLATION (2.0pts — 0.2pt for each correct answer)
                  </span>
                  <h3 class="text-base font-display font-extrabold text-slate-900">
                    Phần Tự Luận Dịch Thuật: 5 câu dịch Tiếng Anh sang Tiếng Việt & 5 câu dịch Tiếng Việt sang Tiếng Anh
                  </h3>
                </div>
                <span class="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-mono text-xs font-bold">10 câu × 0.2pt = 2.0pts</span>
              </div>

              <div class="space-y-3.5">
                <h4 class="text-xs sm:text-sm font-display font-extrabold uppercase tracking-wider text-blue-800 bg-blue-50/80 px-3.5 py-2 rounded-xl border border-blue-100">
                  I. Translate the following English sentences into Vietnamese (Câu 61 – Câu 65 • 1.0pt)
                </h4>
                ${paper.part4EnToVi.map(item => renderTransCard(item)).join("")}
              </div>

              <div class="space-y-3.5 pt-3 border-t border-slate-200">
                <h4 class="text-xs sm:text-sm font-display font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50/80 px-3.5 py-2 rounded-xl border border-emerald-100">
                  II. Translate the following Vietnamese sentences into English (Câu 66 – Câu 70 • 1.0pt)
                </h4>
                ${paper.part4ViToEn.map(item => renderTransCard(item)).join("")}
              </div>
            </section>

            ${!st.submitted ? `
              <div class="academic-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-indigo-50/60 border-indigo-200">
                <div class="text-xs text-slate-700">
                  Đã hoàn thành <strong class="text-indigo-700 font-mono">${answeredCount}/70</strong> câu hỏi. Nhấn nộp bài để hệ thống điền điểm tổng kết vào khung phách đầu trang!
                </div>
                <button
                  type="button"
                  onclick="App.submitTacn1FinalExam(false)"
                  class="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-display font-extrabold text-xs sm:text-sm shadow-md transition inline-flex items-center justify-center gap-2 shrink-0"
                >
                  <i class="fa-solid fa-paper-plane"></i>
                  <span>Nộp Bài & Chấm Điểm Thang 10.00</span>
                </button>
              </div>
            ` : ""}
          </div>

          <!-- CỘT PHẢI: PHIẾU ĐIỀU HƯỚNG NHANH 70 CÂU & LỊCH SỬ ĐIỂM THI -->
          <aside class="xl:col-span-3 space-y-4 xl:sticky xl:top-20">
            <div class="academic-card p-4 space-y-3.5">
              <div class="flex items-center justify-between">
                <h4 class="text-xs font-display font-extrabold uppercase tracking-wider text-slate-800">
                  Điều Hướng 70 Câu
                </h4>
                <span class="text-xs font-mono font-bold text-indigo-600">${answeredCount}/70</span>
              </div>

              <div class="space-y-2.5 max-h-[390px] overflow-y-auto pr-1">
                ${[
                  { label: "P1: Listening (1–20 • 2.0đ)", start: 1, end: 20 },
                  { label: "P2: Grammar & Vocab (21–40 • 3.0đ)", start: 21, end: 40 },
                  { label: "P3: Reading (41–60 • 3.0đ)", start: 41, end: 60 },
                  { label: "P4: Translation (61–70 • 2.0đ)", start: 61, end: 70 }
                ].map(grp => {
                  const btns = [];
                  for (let n = grp.start; n <= grp.end; n++) {
                    const info = liveEval?.itemStatus?.[n] || {};
                    const flagged = Boolean(st.flaggedMap[n]);
                    let cls = "bg-slate-100 text-slate-600 border-slate-200 hover:border-indigo-400";
                    if (st.submitted) {
                      cls = info.correct ? "bg-emerald-600 text-white border-emerald-600" : "bg-rose-500 text-white border-rose-500";
                    } else if (info.answered) {
                      cls = "bg-indigo-600 text-white border-indigo-600";
                    }
                    btns.push(`
                      <button
                        type="button"
                        onclick="App.scrollToTacn1Question(${n})"
                        class="relative h-7 rounded-md border font-mono text-[11px] font-bold flex items-center justify-center ${cls}"
                      >
                        ${n}
                        ${flagged ? `<span class="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400 ring-1 ring-white"></span>` : ""}
                      </button>
                    `);
                  }
                  return `
                    <div class="space-y-1">
                      <span class="text-[10px] font-bold uppercase text-slate-400 block">${grp.label}</span>
                      <div class="grid grid-cols-5 gap-1">${btns.join("")}</div>
                    </div>
                  `;
                }).join("")}
              </div>

              ${!st.submitted ? `
                <button
                  type="button"
                  onclick="App.submitTacn1FinalExam(false)"
                  class="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition"
                >
                  Nộp bài & Chấm hệ 10 (${answeredCount}/70)
                </button>
              ` : `
                <button
                  type="button"
                  onclick="App.generateTacn1FinalPaper(true)"
                  class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition"
                >
                  Tạo đề 70 câu mới
                </button>
              `}
            </div>

            <div class="academic-card p-4 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <h4 class="text-xs font-display font-extrabold uppercase tracking-wider text-slate-800">Lịch Sử Kiểm Tra</h4>
                ${(st.history || []).length > 0 ? `<button type="button" onclick="App.clearTacn1ExamHistory()" class="text-[11px] font-semibold text-slate-400 hover:text-rose-600">Xóa</button>` : ""}
              </div>
              ${(st.history || []).length === 0 ? `<p class="text-xs text-slate-500">Chưa có lượt nộp bài nào.</p>` : `
                <div class="space-y-2 max-h-56 overflow-y-auto pr-1">
                  ${st.history.map(h => `
                    <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2 text-xs">
                      <div class="min-w-0">
                        <p class="font-bold text-slate-800 truncate">${h.phachCode || `Đề #${h.paperNo}`} • ${h.mode}</p>
                        <p class="text-[11px] text-slate-400">${h.submittedAt} • ${h.timeSpent}</p>
                      </div>
                      <span class="px-2 py-0.5 rounded-lg font-mono font-extrabold shrink-0 ${h.score10 >= 7 ? "bg-emerald-100 text-emerald-800" : h.score10 >= 5.5 ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-700"}">${h.score10}/10 (${h.letterGrade})</span>
                    </div>
                  `).join("")}
                </div>
              `}
            </div>
          </aside>
        </div>
      </div>
    `;
  }
});
