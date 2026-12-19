// ============================================================================
// TIẾNG NHẬT JLPT SONG CẤP N5 & N4 TOÀN DIỆN (CHUẨN LỘ TRÌNH DŨNG MORI)
// Kiến trúc EdTech Studio 2 Cấp độ × 4 Trụ cột Logic:
//   [JLPT N5 • Bài 01–25]:
//     1. あア Bảng Chữ Cái Kana (Hiragana & Katakana Gojuon + Quy tắc + Phản xạ)
//     2. 📚 Lộ Trình 25 Bài N5 (5 Chặng × 6 Bước: Video, Từ vựng, Ngữ pháp, Kaiwa, Đặt câu, Thi)
//     3. 🉐 Sổ Tay Chữ Hán N5 (20 Bài Kanji × Âm Hán Việt × Từ ghép × Phản xạ)
//     4. 🏆 Phòng Thi Thử JLPT N5 (3 Đề chuẩn Dũng Mori + Audio Google Drive)
//   [JLPT N4 • Bài 26–50]:
//     1. ⚡ Cẩm Nang Chia Thể & Kính Ngữ N4 (+ Livestream Đọc hiểu & Ôn nhanh Kana)
//     2. 📚 Lộ Trình 25 Bài N4 (Bài 26–50 • 5 Chặng × 6 Bước: Video, Từ vựng, Ngữ pháp, Đọc hiểu/Kaiwa, Đặt câu, Thi)
//     3. 🉐 Sổ Tay Chữ Hán N4 (25 Bài Kanji 26–50 • ~210 Chữ Hán × Âm Hán Việt × Phản xạ)
//     4. 🏆 Phòng Thi Thử JLPT N4 (3 Đề chuẩn Dũng Mori 60 phút có bấm giờ & giải thích)
// ============================================================================

(function () {
  "use strict";

  var JP_STORAGE_KEY = "anyht_japanese_n5_progress_v1";

  var N4_CONJUGATION_GUIDE = [
    {
      badge: "Bài 27",
      name: "1. Thể Khả Năng (可能形 — Có thể làm V)",
      ruleI: "Nhóm I: Cột う → Cột え + ます (書く → 書けます, 話す → 話せます)",
      ruleII: "Nhóm II: Bỏ ます + られます (食べる → 食べられます, 見る → 見られます)",
      ruleIII: "Nhóm III: します → できます • 来ます(きます) → 来られます(こられます)",
      note: "Động từ khả năng không đi với tân ngữ を mà đổi「を」thành trợ từ「が」!",
      examples: [
        { jp: "わたしは 漢字が 200字ぐらい 読めます。", reading: "わたしは かんじが にひゃくじぐらい よめます。", romaji: "Watashi wa kanji ga nihyaku-ji gurai yomemasu.", vi: "Tôi có thể đọc được khoảng 200 chữ Hán." },
        { jp: "このホテルから 富士山が 見られますか。", reading: "このホテルから ふじさんが みられますか。", romaji: "Kono hoteru kara Fujisan ga miraremasu ka.", vi: "Từ khách sạn này có thể ngắm núi Phú Sĩ được không?" }
      ]
    },
    {
      badge: "Bài 31",
      name: "2. Thể Ý Chí (意向形 — Rủ rê thân mật & Dự định ～ようと思っています)",
      ruleI: "Nhóm I: Cột う → Cột お + う (行く → 行こう, 待つ → 待とう, 話す → 話そう)",
      ruleII: "Nhóm II: Bỏ ます + よう (食べる → 食べよう, 寝る → 寝よう)",
      ruleIII: "Nhóm III: します → しよう • 来ます(きます) → 来よう(こよう)",
      note: "Vよう = Vましょう (thân mật). Ghép「Vようと思っています」diễn tả dự định đã nung nấu từ trước.",
      examples: [
        { jp: "少し 疲れたから、あそこで 休もう。", reading: "すこし つかれたから、あそこで やすもう。", romaji: "Sukoshi tsukareta kara, asoko de yasumou.", vi: "Hơi mệt rồi nên chúng mình nghỉ ở đằng kia đi." },
        { jp: "来年 日本で 働こうと 思っています。", reading: "らいねん にほんで はたらこうと おもっています。", romaji: "Rainen Nihon de hatarakou to omotte imasu.", vi: "Tôi đang dự định sang năm sẽ làm việc tại Nhật Bản." }
      ]
    },
    {
      badge: "Bài 33",
      name: "3. Thể Mệnh Lệnh & Cấm Chỉ (命令形・禁止形)",
      ruleI: "Mệnh lệnh I: Cột う → Cột え (急ぐ → 急げ) • Cấm chỉ: V辞書 + な (入るな)",
      ruleII: "Mệnh lệnh II: Bỏ ます + ろ (見る → 見ろ, 起きる → 起きろ) • Cấm chỉ: Vる + な",
      ruleIII: "Mệnh lệnh III: します → しろ • 来ます → 来い(こい) • Cấm chỉ: するな / 来るな(くるな)",
      note: "Thường gặp trên biển báo giao thông, khẩu hiệu cổ vũ thể thao, dẫn lại lời nói『～と書いてあります』.",
      examples: [
        { jp: "もっと 速く 走れ！ 頑張れ！", reading: "もっと はやく はしれ！ がんばれ！", romaji: "Motto hayaku hashire! Ganbare!", vi: "Chạy nhanh hơn nữa lên! Cố lên!" },
        { jp: "あそこに「立入禁止・入るな」と 書いてあります。", reading: "あそこに「たちいりきんし・はいるな」と かいてあります。", romaji: "Asoko ni 'Tachiiri kinshi - Hairu na' to kaite arimasu.", vi: "Ở đằng kia có ghi là 'Cấm vào - Không được bước vào'." }
      ]
    },
    {
      badge: "Bài 35",
      name: "4. Thể Điều Kiện (仮定形 ～ば — Nếu... thì...)",
      ruleI: "Nhóm I: Cột う → Cột え + ば (行く → 行けば, 買う → 買えば)",
      ruleII: "Nhóm II: Bỏ る + れば (食べる → 食べれば) • Tính từ い: Bỏ い + ければ (安ければ)",
      ruleIII: "Nhóm III: する → すれば • 来る(くる) → 来れば(くれば) • Phủ định: ～なければ",
      note: "Dùng cho điều kiện tất yếu, tục ngữ, hoặc mẫu「Càng... càng...: Vば Vるほど」.",
      examples: [
        { jp: "春に なれば、桜が 咲きます。", reading: "はるに なれば、さくらが さきます。", romaji: "Haru ni nareba, sakura ga sakimasu.", vi: "Hễ mùa xuân đến thì hoa anh đào nở." },
        { jp: "日本語は 勉強すれば するほど 面白いです。", reading: "にほんごは べんきょうすれば するほど おもしろいです。", romaji: "Nihongo wa benkyou sureba suru hodo omoshiroi desu.", vi: "Tiếng Nhật càng học càng thấy thú vị." }
      ]
    },
    {
      badge: "Bài 37",
      name: "5. Thể Bị Động (受身形 — Được / Bị ai đó làm gì)",
      ruleI: "Nhóm I: Cột う → Cột あ + れます (叱る → 叱られます, 買う → 買われます [う→わ])",
      ruleII: "Nhóm II: Bỏ ます + られます (褒める → 褒められます, 見る → 見られます)",
      ruleIII: "Nhóm III: します → されます • 来ます(きます) → 来られます(こられます)",
      note: "Người gây ra hành động đi với trợ từ「に」; phát minh/sáng tác lớn trong lịch sử dùng「によって」.",
      examples: [
        { jp: "わたしは 課長に 褒められました。", reading: "わたしは かちょうに ほめられました。", romaji: "Watashi wa kachou ni homeraremashita.", vi: "Tôi đã được trưởng phòng khen." },
        { jp: "電車の中で 誰かに 足を 踏まれました。", reading: "でんしゃのなかで だれかに あしを ふまれました。", romaji: "Densha no naka de dareka ni ashi o fumaremashita.", vi: "Tôi bị ai đó giẫm vào chân ở trên tàu điện." }
      ]
    },
    {
      badge: "Bài 48",
      name: "6. Thể Sai Khiến (使役形 — Bắt / Cho phép ai làm gì)",
      ruleI: "Nhóm I: Cột う → Cột あ + せます (行く → 行かせます, 使う → 使わせます [う→わ])",
      ruleII: "Nhóm II: Bỏ ます + させます (食べる → 食べさせます, 調べる → 調べさせます)",
      ruleIII: "Nhóm III: します → させます • 来ます(きます) → 来させます(こさせます)",
      note: "Tự động từ: Người thực hiện đi với「を」. Tha động từ (đã có を): Người thực hiện đi với「に」! Xin phép lịch sự:「Vさせていただけませんか」.",
      examples: [
        { jp: "母は 妹に 野菜を 食べさせました。", reading: "ははは いもうとに やさいを たべさせました。", romaji: "Haha wa imouto ni yasai o tabesasemashita.", vi: "Mẹ bắt em gái ăn rau." },
        { jp: "きょうは 少し 早く 帰らせて いただけませんか。", reading: "きょうは すこし はやく かえらせて いただけませんか。", romaji: "Kyou wa sukoshi hayaku kaerasete itadakemasen ka.", vi: "Hôm nay anh/chị cho phép em về sớm một chút có được không ạ?" }
      ]
    },
    {
      badge: "Bài 49–50",
      name: "7. Tôn Kính Ngữ (尊敬語) & Khiêm Nhường Ngữ (謙譲語)",
      ruleI: "Tôn kính ngữ (nâng người nghe/cấp trên): お + Vます + になります • いらっしゃいます / 召し上がります / おっしゃいます / ご覧になります",
      ruleII: "Khiêm nhường ngữ (hạ mình khi làm cho cấp trên): お + Vます + します (ご + Danh động từ Hán + します)",
      ruleIII: "Đặc biệt Khiêm nhường: 参ります(đi/đến) • 伺います(hỏi/thăm) • 申します(tên là/nói) • 拝見します(xem) • いたします(làm)",
      note: "Điểm phân biệt vàng trong đề thi JLPT N4: Xem chủ ngữ của hành động là『社長・先生・お客様』(Tôn kính) hay『わたし』(Khiêm nhường)!",
      examples: [
        { jp: "社長は もう 会議室へ いらっしゃいました。", reading: "しゃちょうは もう かいぎしつへ いらっしゃいました。", romaji: "Shachou wa mou kaigishitsu e irasshaimashita.", vi: "Giám đốc đã sang phòng họp rồi ạ. (Tôn kính ngữ)" },
        { jp: "お荷物は わたしが お持ちします。", reading: "おにもつは わたしが おもちします。", romaji: "Onimotsu wa watashi ga omochi shimasu.", vi: "Hành lý để em xin phép xách giúp ạ. (Khiêm nhường ngữ)" }
      ]
    }
  ];

  function escJp(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normJpCompare(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[。、．，！？!?「」『』（）()【】［］\s・〜～\-]/g, "")
      .trim();
  }

  function normFileNameKey(name) {
    return String(name || "")
      .toLowerCase()
      .replace(/^bản sao của\s*/i, "")
      .replace(/\.mp4|_2/g, "")
      .replace(/[^a-z0-9àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/gi, "");
  }

  Object.assign(window.App, {
    getActiveJpLevel() {
      this.ensureJpState();
      return this.state.activeJpLevel === "N4" ? "N4" : "N5";
    },

    getActiveJpData() {
      var lvl = this.getActiveJpLevel();
      if (lvl === "N4" && window.JapaneseN4Data) return window.JapaneseN4Data;
      return window.JapaneseN5Data;
    },

    getActiveJpDriveMedia() {
      var lvl = this.getActiveJpLevel();
      if (lvl === "N4") return window.JapaneseN4DriveMedia || null;
      return window.JapaneseN5DriveMedia || null;
    },

    ensureJpState() {
      if (this.state.jpInitialized) return;
      this.state.jpInitialized = true;
      this.state.activeJpLevel = "N5"; // "N5" | "N4"
      this.state.jpLastLessonByLevel = { N5: 1, N4: 26 };
      this.state.activeJpSection = "lessons"; // "kana" | "lessons" | "kanji" | "jlpt"
      this.state.jpN4RefMode = "CONJUGATION"; // "CONJUGATION" | "LIVESTREAM" | "KANA"
      this.state.jpShowRomaji = true;
      this.state.jpMaskVocabMeaning = false;
      this.state.jpPeekedVocab = {};

      // Kana Dojo state
      this.state.jpKanaScript = "HIRAGANA"; // "HIRAGANA" | "KATAKANA" | "BOTH"
      this.state.jpKanaTab = "SEION"; // "SEION" | "DAKUON" | "YOON" | "RULES" | "REFLEX" | "VIDEOS"
      this.state.jpSelectedKana = { h: "あ", k: "ア", r: "a", tip: "Giống chữ A có nét vòng mềm bên dưới" };
      this.state.jpKanaQuizMode = "TYPING"; // "TYPING" | "MCQ"
      this.state.jpKanaCombo = 0;
      this.state.jpKanaTotalRight = 0;
      this.state.jpKanaCurrentQ = null;
      this.state.jpKanaInput = "";
      this.state.jpKanaFeedback = null;

      // Lessons state (1..25 for N5, 26..50 for N4)
      this.state.activeJpPhase = "jp_p1";
      this.state.activeJpLesson = 1;
      this.state.activeJpStep = "video"; // "video" | "vocab" | "grammar" | "dialogue" | "drills" | "test"
      this.state.jpActiveVideoIsDrive = false;
      this.state.jpActiveMediaKind = "video";
      this.state.jpActiveMediaId = "";
      this.state.jpVocabGroupIdx = 0;
      this.state.jpVocabSearch = "";
      this.state.jpDrillInputs = {};
      this.state.jpDrillChecked = {};
      this.state.jpDrillHints = {};
      this.state.jpLessonQuizChoices = {};
      this.state.jpLessonQuizSubmitted = {};
      this.state.jpShadowResults = {};
      this.state.jpShowDialogueVi = true;

      // Progress persisted in localStorage
      this.state.jpCompletedLessons = {};
      this.state.jpLessonBestScores = {};
      this.state.jpMasteredKanji = {};
      this.state.jpMockBestScores = {};

      // Kanji Dojo state
      this.state.jpKanjiChapter = 1; // 0 = All, 1..20 (N5) or 26..50 (N4)
      this.state.jpKanjiSearch = "";
      this.state.jpSelectedKanjiId = "k-1-1";
      this.state.jpKanjiQuizActive = false;
      this.state.jpKanjiQuizQ = null;
      this.state.jpKanjiQuizCombo = 0;
      this.state.jpKanjiQuizFeedback = null;

      // JLPT Mock Exam state
      this.state.activeJpExamId = "jlpt_n5_1";
      this.state.jpExamMode = "MOCK"; // "MOCK" | "PRACTICE"
      this.state.jpPracticeTestId = "";
      this.state.jpPracticeChoices = {};
      this.state.jpExamChoices = {};
      this.state.jpExamSubmitted = {};
      this.state.jpExamFilter = "ALL";
      this.state.jpExamTimeLeft = 50 * 60;
      this.state.jpExamTimerRunning = false;

      // Local Offline Video Map (0GB upload — merges N5 & N4 folders seamlessly)
      this.state.jpLocalVideos = {}; // key -> { name, url, relPath }
      this.state.jpLocalVideoCount = 0;
      this.state.jpActiveVideoUrl = "";
      this.state.jpActiveVideoTitle = "";

      this.loadJpProgress();
    },

    loadJpProgress() {
      try {
        var raw = localStorage.getItem(JP_STORAGE_KEY);
        if (!raw) return;
        var parsed = JSON.parse(raw) || {};
        this.state.jpCompletedLessons = parsed.completedLessons || {};
        this.state.jpLessonBestScores = parsed.lessonBestScores || {};
        this.state.jpMasteredKanji = parsed.masteredKanji || {};
        this.state.jpMockBestScores = parsed.mockBestScores || {};
        if (typeof parsed.showRomaji === "boolean") this.state.jpShowRomaji = parsed.showRomaji;
        if (parsed.lastLessonByLevel && typeof parsed.lastLessonByLevel === "object") {
          this.state.jpLastLessonByLevel = Object.assign({ N5: 1, N4: 26 }, parsed.lastLessonByLevel);
        }
        if (parsed.activeLevel === "N4" && window.JapaneseN4Data) {
          this.state.activeJpLevel = "N4";
        }
        var targetLesson = parsed.lastLesson || this.state.jpLastLessonByLevel[this.state.activeJpLevel] || (this.state.activeJpLevel === "N4" ? 26 : 1);
        if (this.state.activeJpLevel === "N4" && targetLesson < 26) targetLesson = this.state.jpLastLessonByLevel.N4 || 26;
        if (this.state.activeJpLevel === "N5" && targetLesson > 25) targetLesson = this.state.jpLastLessonByLevel.N5 || 1;
        this.syncJpLevelDefaults(this.state.activeJpLevel, targetLesson);
      } catch (e) {}
    },

    syncJpLevelDefaults(lvl, preferredLesson) {
      var data = lvl === "N4" && window.JapaneseN4Data ? window.JapaneseN4Data : window.JapaneseN5Data;
      if (!data) return;
      var lessons = data.lessons || [];
      var defLesson = preferredLesson || this.state.jpLastLessonByLevel[lvl] || (lvl === "N4" ? 26 : 1);
      var lObj = lessons.find(function (x) { return x.lesson === defLesson; }) || lessons[0];
      if (lObj) {
        this.state.activeJpLesson = lObj.lesson;
        this.state.activeJpPhase = lObj.phaseId;
        this.state.jpLastLessonByLevel[lvl] = lObj.lesson;
        this.state.activeJpStep = (this.getJpDriveLessonVideos(lObj.lesson).length || (lObj.videos || []).length) ? "video" : "vocab";
      } else {
        this.state.activeJpLesson = lvl === "N4" ? 26 : 1;
        this.state.activeJpPhase = (data.phases && data.phases[0] && data.phases[0].id) || (lvl === "N4" ? "jp4_p1" : "jp_p1");
      }

      var kChaps = data.kanjiChapters || [];
      this.state.jpKanjiChapter = kChaps.length ? kChaps[0].chapter : (lvl === "N4" ? 26 : 1);
      this.state.jpSelectedKanjiId = (kChaps[0] && kChaps[0].items && kChaps[0].items[0] && kChaps[0].items[0].id) || (lvl === "N4" ? "k4-26-1" : "k-1-1");
      this.state.jpKanjiQuizActive = false;
      this.state.jpKanjiQuizQ = null;

      var exams = data.mockExams || [];
      var firstEx = exams[0];
      this.state.activeJpExamId = (firstEx && firstEx.id) || (lvl === "N4" ? "jlpt_n4_1" : "jlpt_n5_1");
      this.state.jpExamTimeLeft = ((firstEx && firstEx.durationMinutes) || (lvl === "N4" ? 60 : 50)) * 60;
      this.state.jpExamFilter = "ALL";
    },

    switchJpLevel(lvl) {
      this.ensureJpState();
      var target = lvl === "N4" ? "N4" : "N5";
      if (target === "N4" && !window.JapaneseN4Data) {
        this.toast("Đang tải dữ liệu học phần JLPT N4...", "info");
        return;
      }
      this.stopJpExamTimer();
      this.state.jpLastLessonByLevel[this.state.activeJpLevel] = this.state.activeJpLesson;
      this.state.activeJpLevel = target;
      this.state.jpActiveVideoUrl = "";
      this.state.jpActiveVideoIsDrive = false;
      this.state.jpActiveMediaId = "";
      this.state.jpVocabGroupIdx = 0;
      this.state.jpVocabSearch = "";
      this.state.jpKanjiSearch = "";
      this.syncJpLevelDefaults(target, this.state.jpLastLessonByLevel[target]);
      this.saveJpProgress();
      this.render();
    },

    openJpLevel(lvl) {
      this.ensureJpState();
      this.state.activeJpSection = "lessons";
      if (this.state.activeTab !== "japanese_n5") {
        if (this.getActiveJpLevel() !== lvl) {
          this.state.jpLastLessonByLevel[this.state.activeJpLevel] = this.state.activeJpLesson;
          this.state.activeJpLevel = lvl === "N4" ? "N4" : "N5";
          this.syncJpLevelDefaults(this.state.activeJpLevel, this.state.jpLastLessonByLevel[this.state.activeJpLevel]);
          this.saveJpProgress();
        }
        this.switchTab("japanese_n5");
      } else {
        this.switchJpLevel(lvl);
      }
      if (typeof this.closeMobileSidebar === "function") this.closeMobileSidebar();
    },

    syncJpSidebar() {
      if (typeof document === "undefined") return;
      var n5 = this.getJpCompletedCount("N5");
      var n4 = this.getJpCompletedCount("N4");
      var b5 = document.getElementById("jpN5Badge");
      var b4 = document.getElementById("jpN4Badge");
      if (b5) b5.textContent = n5 + "/25";
      if (b4) b4.textContent = n4 + "/" + ((window.JapaneseN4Data && window.JapaneseN4Data.lessons.length) || 25);
      var onJp = this.state.activeTab === "japanese_n5";
      var lvl = this.state.activeJpLevel === "N4" ? "N4" : "N5";
      [["jpSideN5", "N5", "rose"], ["jpSideN4", "N4", "indigo"]].forEach(function (cfg) {
        var el = document.getElementById(cfg[0]);
        if (!el) return;
        var act = onJp && lvl === cfg[1];
        el.className = "jp-side-sub w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[12.5px] transition " +
          (act ? "font-bold text-" + cfg[2] + "-700 bg-" + cfg[2] + "-50" : "font-semibold text-slate-500 hover:text-slate-900 hover:bg-slate-50");
      });
    },

    saveJpProgress() {
      try {
        if (this.state.activeJpLevel) {
          this.state.jpLastLessonByLevel[this.state.activeJpLevel] = this.state.activeJpLesson;
        }
        localStorage.setItem(
          JP_STORAGE_KEY,
          JSON.stringify({
            activeLevel: this.state.activeJpLevel,
            lastLessonByLevel: this.state.jpLastLessonByLevel,
            completedLessons: this.state.jpCompletedLessons,
            lessonBestScores: this.state.jpLessonBestScores,
            masteredKanji: this.state.jpMasteredKanji,
            mockBestScores: this.state.jpMockBestScores,
            showRomaji: this.state.jpShowRomaji,
            lastLesson: this.state.activeJpLesson
          })
        );
      } catch (e) {}
      if (typeof this.updateSidebarStats === "function") {
        this.updateSidebarStats();
      }
    },

    getJpCompletedCount(levelFilter) {
      this.ensureJpState();
      var map = this.state.jpCompletedLessons || {};
      var keys = Object.keys(map);
      var count = 0;
      for (var i = 0; i < keys.length; i++) {
        var k = Number(keys[i]);
        if (!map[keys[i]]) continue;
        if (levelFilter === "N5" && (k < 1 || k > 25)) continue;
        if (levelFilter === "N4" && (k < 26 || k > 50)) continue;
        count++;
      }
      return count;
    },

    getJpTotalLessonsCount() {
      var n5 = (window.JapaneseN5Data && Array.isArray(window.JapaneseN5Data.lessons)) ? window.JapaneseN5Data.lessons.length : 25;
      var n4 = (window.JapaneseN4Data && Array.isArray(window.JapaneseN4Data.lessons)) ? window.JapaneseN4Data.lessons.length : 0;
      return (n5 || 25) + n4;
    },

    renderJpKeepScroll() {
      var y = typeof window !== "undefined" ? window.scrollY : 0;
      this.render();
      if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
        window.scrollTo({ top: y, behavior: "instant" });
      }
    },

    // ========================================================================
    // GLOBAL HEADER ACTIONS & OFFLINE VIDEO FOLDER CONNECTOR
    // ========================================================================
    switchJpSection(sec) {
      this.ensureJpState();
      if (sec !== "jlpt") this.stopJpExamTimer();
      this.state.activeJpSection = sec;
      if (sec === "kana" && this.state.jpKanaTab === "REFLEX" && !this.state.jpKanaCurrentQ) {
        this.generateNextKanaReflexQ();
      }
      this.render();
    },

    toggleJpRomaji() {
      this.ensureJpState();
      this.state.jpShowRomaji = !this.state.jpShowRomaji;
      this.saveJpProgress();
      this.renderJpKeepScroll();
    },

    triggerJpLocalVideoPicker() {
      var inp = document.getElementById("jpLocalFolderInput");
      if (inp) inp.click();
    },

    handleJpLocalFolderFiles(fileList) {
      this.ensureJpState();
      if (!fileList || !fileList.length) return;
      var map = Object.assign({}, this.state.jpLocalVideos || {});
      var added = 0;
      for (var i = 0; i < fileList.length; i++) {
        var f = fileList[i];
        var nm = String(f.name || "");
        if (!/\.(mp4|webm|mkv|mp3|wav)$/i.test(nm)) continue;
        var relPath = f.webkitRelativePath || nm;
        var url = URL.createObjectURL(f);
        map[relPath] = { name: nm, url: url, relPath: relPath };
        if (!map[nm]) map[nm] = { name: nm, url: url, relPath: relPath };
        added++;
      }
      // Count distinct relPaths
      var uniquePaths = {};
      Object.keys(map).forEach(function (k) {
        if (map[k] && map[k].relPath) uniquePaths[map[k].relPath] = true;
      });
      this.state.jpLocalVideos = map;
      this.state.jpLocalVideoCount = Object.keys(uniquePaths).length;
      this.toast("🎬 Đã kết nối <strong>" + added + " file Video/Audio</strong> (Tổng: " + this.state.jpLocalVideoCount + " file sẵn sàng phát 1080p 0GB upload)!", "success");
      this.renderJpKeepScroll();
    },

    resolveJpLocalVideo(lessonNum, fileName) {
      var map = this.state.jpLocalVideos || {};
      var keys = Object.keys(map);
      if (!keys.length) return null;
      var targetNorm = normFileNameKey(fileName);

      if (lessonNum) {
        var pad2 = String(lessonNum).padStart(2, "0");
        var tagA = "bài " + pad2;
        var tagB = "bài " + lessonNum;
        for (var i = 0; i < keys.length; i++) {
          var item = map[keys[i]];
          var relLower = String(item.relPath || "").toLowerCase();
          var inLessonFolder =
            relLower.indexOf(tagA + "/") !== -1 ||
            relLower.indexOf(tagA + "\\") !== -1 ||
            relLower.indexOf(tagA + ".") !== -1 ||
            relLower.indexOf(tagA + " ") !== -1 ||
            relLower.indexOf(tagB + "/") !== -1 ||
            relLower.indexOf(tagB + "\\") !== -1 ||
            relLower.indexOf(tagB + ".") !== -1;
          if (!inLessonFolder) continue;
          if (item.name === fileName || normFileNameKey(item.name) === targetNorm) return item;
        }
      }

      if (map[fileName]) return map[fileName];
      for (var j = 0; j < keys.length; j++) {
        if (normFileNameKey(map[keys[j]].name) === targetNorm) return map[keys[j]];
      }
      return null;
    },

    // ---- GOOGLE DRIVE MEDIA (video bài giảng, PDF tài liệu, audio nghe) ----
    getJpDriveLesson(lessonNum) {
      var dm = (lessonNum >= 26 ? window.JapaneseN4DriveMedia : window.JapaneseN5DriveMedia) || this.getActiveJpDriveMedia();
      return (dm && dm.lessons && dm.lessons[String(lessonNum)]) || null;
    },

    getJpDriveLessonVideos(lessonNum) {
      var l = this.getJpDriveLesson(lessonNum);
      return (l && Array.isArray(l.videos)) ? l.videos : [];
    },

    findJpDriveVideo(lessonNum, fileName) {
      var d5 = window.JapaneseN5DriveMedia || {};
      var d4 = window.JapaneseN4DriveMedia || {};
      var pool = lessonNum
        ? this.getJpDriveLessonVideos(lessonNum)
        : [].concat(d5.kanaVideos || [], d5.katakanaVideos || [], d5.funVideos || [], d4.livestreamVideos || []);
      if (!pool.length) return null;
      var target = normFileNameKey(fileName);
      for (var i = 0; i < pool.length; i++) {
        if (pool[i].name === fileName || normFileNameKey(pool[i].name) === target) return pool[i];
      }
      return null;
    },

    openJpDriveMedia(id, title, kind) {
      this.ensureJpState();
      if (!id) return;
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      this.state.jpActiveVideoUrl = "https://drive.google.com/file/d/" + id + "/preview";
      this.state.jpActiveVideoTitle = title || "";
      this.state.jpActiveVideoIsDrive = true;
      this.state.jpActiveMediaKind = kind || "video";
      this.state.jpActiveMediaId = id;
      this.renderJpKeepScroll();
      setTimeout(function () {
        var box = document.getElementById("jpCinemaBox");
        if (box && typeof box.scrollIntoView === "function") box.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    },

    playJpVideo(lessonNum, fileName) {
      this.ensureJpState();
      var driveHit = this.findJpDriveVideo(lessonNum, fileName);
      if (driveHit) {
        this.openJpDriveMedia(driveHit.id, driveHit.title, "video");
        return;
      }
      var found = this.resolveJpLocalVideo(lessonNum, fileName);
      var folderHint = (lessonNum >= 26 || this.getActiveJpLevel() === "N4") ? "N4 Dũng Mori 2024" : "N5 Dũng Mori 2024";
      if (!found) {
        this.toast("Hãy chọn thư mục <strong>" + folderHint + "</strong> trên máy tính để phát trực tiếp Video bài giảng 1080p không tốn dung lượng mạng!", "info");
        this.triggerJpLocalVideoPicker();
        return;
      }
      this.state.jpActiveVideoUrl = found.url;
      this.state.jpActiveVideoIsDrive = false;
      this.state.jpActiveMediaKind = "video";
      this.state.jpActiveMediaId = "";
      this.state.jpActiveVideoTitle = String(fileName || "").replace(/^Bản sao của\s*/i, "").replace(/\.mp4.*$/i, "");
      this.renderJpKeepScroll();
    },

    closeJpVideoPlayer() {
      this.state.jpActiveVideoUrl = "";
      this.state.jpActiveVideoTitle = "";
      this.state.jpActiveVideoIsDrive = false;
      this.state.jpActiveMediaId = "";
      this.renderJpKeepScroll();
    },

    renderJpMediaButton(it, kind, idxLabel) {
      var isOpen = this.state.jpActiveMediaId === it.id;
      var icon = kind === "pdf" ? "fa-file-pdf" : (kind === "audio" ? "fa-headphones" : "fa-circle-play");
      var baseCls = kind === "pdf"
        ? (isOpen ? "bg-indigo-600 border-indigo-600 text-white" : "bg-white border-slate-200 hover:border-indigo-300 text-slate-800")
        : (isOpen ? "bg-rose-600 border-rose-600 text-white shadow-sm" : "bg-white border-slate-200 hover:border-rose-300 hover:bg-rose-50/40 text-slate-800");
      return (
        '<button type="button" onclick=\'App.openJpDriveMedia(' + JSON.stringify(it.id) + ', ' + JSON.stringify(it.title) + ', ' + JSON.stringify(kind) + ')\' class="p-3 rounded-xl border text-left flex items-center gap-2.5 transition ' + baseCls + '">' +
          '<span class="w-8 h-8 rounded-lg flex items-center justify-center text-xs shrink-0 ' + (isOpen ? "bg-white/20 text-white" : (kind === "pdf" ? "bg-indigo-50 text-indigo-600" : "bg-rose-50 text-rose-600")) + '">' +
            '<i class="fa-solid ' + (isOpen && kind !== "pdf" ? "fa-volume-high" : icon) + '"></i>' +
          '</span>' +
          '<span class="min-w-0">' +
            (idxLabel ? '<span class="block text-[10px] font-mono font-bold ' + (isOpen ? "text-rose-100" : "text-slate-400") + '">' + escJp(idxLabel) + '</span>' : "") +
            '<span class="block text-xs font-bold truncate">' + escJp(it.title) + '</span>' +
          '</span>' +
        '</button>'
      );
    },

    renderJpLectureStudio(curLesson) {
      var self = this;
      var isN4 = curLesson.lesson >= 26 || this.getActiveJpLevel() === "N4";
      var driveL = this.getJpDriveLesson(curLesson.lesson);
      var dVideos = (driveL && driveL.videos) || [];
      var dDocs = (driveL && driveL.docs) || [];
      var localNames = curLesson.videos || [];
      var dm = this.getActiveJpDriveMedia();
      var rootUrl = (dm && dm.rootFolderUrl) || "";
      var folderName = isN4 ? "N4 Dũng Mori 2024" : "N5 Dũng Mori 2024";

      var listHtml = "";
      if (dVideos.length) {
        listHtml =
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' +
            dVideos.map(function (v, i) { return self.renderJpMediaButton(v, "video", "VIDEO " + (i + 1) + "/" + dVideos.length); }).join("") +
          '</div>';
      } else if (localNames.length) {
        var linkedCount = localNames.filter(function (vf) { return Boolean(self.resolveJpLocalVideo(curLesson.lesson, vf)); }).length;
        listHtml =
          (linkedCount === localNames.length ? (
            '<div class="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between gap-2">' +
              '<span><i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i>Đã nhận diện trọn bộ <strong>' + linkedCount + '/' + localNames.length + ' Video Bài ' + curLesson.lesson + '</strong> trên máy — Bấm vào bài giảng bên dưới để phát ngay!</span>' +
            '</div>'
          ) : (
            '<div class="p-3.5 rounded-2xl bg-indigo-50/80 border border-indigo-200 text-xs text-indigo-950 flex flex-wrap items-center justify-between gap-2 leading-relaxed">' +
              '<span><i class="fa-solid fa-bolt text-indigo-600 mr-1.5"></i>Kết nối thư mục <strong>' + folderName + '</strong> trên máy tính (0GB upload) để mở khóa tức thì <strong>' + localNames.length + ' video 1080p</strong> của Bài ' + curLesson.lesson + '.</span>' +
              '<button type="button" onclick="App.triggerJpLocalVideoPicker()" class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold shrink-0 transition"><i class="fa-solid fa-folder-open mr-1"></i>Chọn thư mục ' + (isN4 ? "N4" : "N5") + '</button>' +
            '</div>'
          )) +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' +
            localNames.map(function (vf, idx) {
              var cleanT = vf.replace(/^Bản sao của\s*/i, "").replace(/\.mp4.*$/i, "").replace(/\s*-\s*Google Drive$/i, "");
              var linked = Boolean(self.resolveJpLocalVideo(curLesson.lesson, vf));
              return (
                '<button type="button" onclick=\'App.playJpVideo(' + curLesson.lesson + ', ' + JSON.stringify(vf) + ')\' class="p-3 rounded-xl border text-left flex items-center gap-2.5 transition ' + (linked ? "bg-rose-50/60 border-rose-300 hover:bg-rose-100/60" : "bg-slate-50 border-slate-200 hover:border-rose-300") + '">' +
                  '<span class="w-8 h-8 rounded-lg flex items-center justify-center text-xs shrink-0 ' + (linked ? "bg-rose-600 text-white" : "bg-white border border-slate-200 text-slate-500") + '"><i class="fa-solid fa-play"></i></span>' +
                  '<span class="min-w-0">' +
                    '<span class="block text-[10px] font-mono font-bold ' + (linked ? "text-rose-600" : "text-slate-400") + '">VIDEO ' + (idx + 1) + '/' + localNames.length + (linked ? " • SẴN SÀNG" : "") + '</span>' +
                    '<span class="block text-xs font-bold text-slate-800 truncate">' + escJp(cleanT) + '</span>' +
                  '</span>' +
                '</button>'
              );
            }).join("") +
          '</div>';
      }

      var firstVideo = dVideos[0];
      return (
        '<div class="academic-card overflow-hidden">' +
          '<div class="p-4 sm:p-5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">' +
            '<div class="flex items-start gap-3 min-w-0">' +
              '<span class="w-10 h-10 rounded-xl ' + (isN4 ? "bg-indigo-600" : "bg-rose-600") + ' flex items-center justify-center text-sm shadow-md shrink-0"><i class="fa-solid fa-play"></i></span>' +
              '<div class="min-w-0">' +
                '<span class="text-[10px] font-mono font-bold uppercase tracking-wider ' + (isN4 ? "text-indigo-300" : "text-rose-300") + ' block">BƯỚC 0 • VIDEO BÀI GIẢNG GỐC DŨNG MORI (' + (isN4 ? "JLPT N4" : "JLPT N5") + ')</span>' +
                '<h4 class="text-sm sm:text-base font-display font-extrabold truncate">Bài ' + curLesson.lesson + ': ' + (dVideos.length || localNames.length) + ' video bài giảng' + (dDocs.length ? (' • ' + dDocs.length + ' tài liệu PDF') : "") + '</h4>' +
              '</div>' +
            '</div>' +
            '<div class="flex flex-wrap items-center gap-2">' +
              (!this.state.jpActiveVideoUrl && firstVideo ? '<button type="button" onclick=\'App.openJpDriveMedia(' + JSON.stringify(firstVideo.id) + ', ' + JSON.stringify(firstVideo.title) + ', "video")\' class="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold transition"><i class="fa-solid fa-play mr-1"></i>Xem video đầu tiên</button>' : "") +
              (rootUrl ? '<a href="' + escJp(rootUrl) + '" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold"><i class="fa-brands fa-google-drive text-emerald-400 mr-1"></i>Thư mục Drive</a>' : "") +
              '<button type="button" onclick="App.triggerJpLocalVideoPicker()" class="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold"><i class="fa-solid fa-folder-open mr-1"></i>' + (this.state.jpLocalVideoCount ? ("Offline: " + this.state.jpLocalVideoCount + " file") : "Chọn thư mục trên máy") + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="p-4 sm:p-5 space-y-4">' +
            this.renderJpActiveCinemaBox() +
            (listHtml ? '<div class="space-y-2"><span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block"><i class="fa-solid fa-list-ol mr-1"></i>Danh sách video bài giảng (học theo thứ tự)</span>' + listHtml + '</div>' : "") +
            (dDocs.length ? (
              '<div class="space-y-2">' +
                '<span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block"><i class="fa-solid fa-paperclip mr-1"></i>Tài liệu PDF đi kèm bài</span>' +
                '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' +
                  dDocs.map(function (d) { return self.renderJpMediaButton(d, "pdf", ""); }).join("") +
                '</div>' +
              '</div>'
            ) : "") +
          '</div>' +
          '<div class="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex justify-end">' +
            '<button type="button" onclick="App.setJpLessonStep(\'vocab\')" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition">Xem xong? Sang Bước 1: Từ vựng (' + (curLesson.vocab || []).length + ') <i class="fa-solid fa-arrow-right ml-1"></i></button>' +
          '</div>' +
        '</div>'
      );
    },

    // ========================================================================
    // JAPANESE MICROPHONE SHADOWING HELPER
    // ========================================================================
    practiceJpShadow(slotKey, targetJp, readingJp) {
      this.ensureJpState();
      var self = this;
      if (!window.AudioEngine || typeof window.AudioEngine.listenJapanese !== "function") return;
      this.state.jpShadowResults[slotKey] = { listening: true };
      this.renderJpKeepScroll();

      window.AudioEngine.listenJapanese({
        onResult: function (spoken) {
          var graded = window.AudioEngine.gradeJapanese(targetJp, spoken, readingJp);
          self.state.jpShadowResults[slotKey] = {
            listening: false,
            spoken: spoken,
            score: graded.score,
            passed: graded.passed
          };
          if (graded.passed) {
            window.AudioEngine.playTone("success");
            self.awardDailyCappedXp?.("jp_shadowing", 5, 10);
          } else {
            window.AudioEngine.playTone("error");
          }
          self.renderJpKeepScroll();
        },
        onError: function (msg) {
          delete self.state.jpShadowResults[slotKey];
          self.toast(msg, "error");
          self.renderJpKeepScroll();
        },
        onEnd: function () {
          if (self.state.jpShadowResults[slotKey] && self.state.jpShadowResults[slotKey].listening) {
            delete self.state.jpShadowResults[slotKey];
            self.renderJpKeepScroll();
          }
        }
      });
    },

    // ========================================================================
    // MODULE 1B (JLPT N4): BẢNG CHIA 7 THỂ ĐỘNG TỪ & KÍNH NGỮ N4 + LIVESTREAM
    // ========================================================================
    renderJpN4FoundationHub() {
      var self = this;
      var mode = this.state.jpN4RefMode || "CONJUGATION";
      var liveVids = (window.JapaneseN4DriveMedia && window.JapaneseN4DriveMedia.livestreamVideos && window.JapaneseN4DriveMedia.livestreamVideos.length)
        ? window.JapaneseN4DriveMedia.livestreamVideos.map(function (v) { return v.name; })
        : ((window.JapaneseN4Data && window.JapaneseN4Data.livestreamVideos) || []);

      if (mode === "KANA") {
        return (
          '<div class="space-y-3">' +
            '<div class="flex items-center justify-between bg-indigo-50 border border-indigo-200 px-4 py-2.5 rounded-2xl text-xs">' +
              '<span class="font-bold text-indigo-950"><i class="fa-solid fa-rotate-left mr-1.5"></i>Đang mở Bảng chữ cái Kana để tra cứu nhanh trong lúc học N4</span>' +
              '<button type="button" onclick="App.state.jpN4RefMode=\'CONJUGATION\';App.renderJpKeepScroll()" class="px-3 py-1 rounded-xl bg-indigo-600 text-white font-extrabold">← Về Bảng Chia Thể & Kính Ngữ N4</button>' +
            '</div>' +
            this.renderJpKanaDojo() +
          '</div>'
        );
      }

      return (
        '<div class="space-y-4">' +
          '<div class="academic-card p-4 sm:p-5 space-y-4">' +
            '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3.5">' +
              '<div>' +
                '<span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 block">NỀN TẢNG XƯƠNG SỐNG JLPT N4 • BÀI 26 – 50</span>' +
                '<h3 class="text-base sm:text-lg font-display font-extrabold text-slate-900">Sơ Đồ Chia 7 Thể Động Từ, Kính Ngữ & Livestream Đọc Hiểu N4</h3>' +
              '</div>' +
              '<div class="inline-flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-2xl self-start">' +
                '<button type="button" onclick="App.state.jpN4RefMode=\'CONJUGATION\';App.renderJpKeepScroll()" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ' + (mode === "CONJUGATION" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600") + '">⚡ 7 Thể & Kính ngữ N4</button>' +
                '<button type="button" onclick="App.state.jpN4RefMode=\'LIVESTREAM\';App.renderJpKeepScroll()" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ' + (mode === "LIVESTREAM" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600") + '">🎬 Livestream Đọc hiểu (' + liveVids.length + ')</button>' +
                '<button type="button" onclick="App.state.jpN4RefMode=\'KANA\';App.renderJpKeepScroll()" class="px-3 py-1.5 rounded-xl text-xs font-extrabold text-slate-600 hover:text-slate-900 transition">あア Ôn Kana</button>' +
              '</div>' +
            '</div>' +

            (mode === "LIVESTREAM" && window.JapaneseN4DriveMedia ? (function () {
              var d4 = window.JapaneseN4DriveMedia;
              var sec = function (label, arr, kind) {
                if (!arr || !arr.length) return "";
                return '<div class="space-y-2"><span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block">' + escJp(label) + ' (' + arr.length + ')</span>' +
                  '<div class="grid grid-cols-1 md:grid-cols-2 gap-2">' +
                    arr.map(function (v, i) { return self.renderJpMediaButton(v, kind, kind === "pdf" ? "" : ("LIVESTREAM " + (i + 1))); }).join("") +
                  '</div></div>';
              };
              return '<div class="space-y-4">' +
                self.renderJpActiveCinemaBox() +
                sec("1. Livestream Đọc hiểu & Chữa đề JLPT N4", d4.livestreamVideos, "video") +
                '<button type="button" onclick="App.switchJpSection(\'library\')" class="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:underline"><i class="fa-solid fa-book-open"></i>Sách giáo trình & tài liệu PDF đã chuyển sang tab “📖 Thư viện tài liệu” →</button>' +
                '<a href="' + escJp(d4.rootFolderUrl) + '" target="_blank" rel="noopener noreferrer" class="inline-flex text-xs font-bold text-indigo-600 hover:underline"><i class="fa-brands fa-google-drive mr-1"></i>Mở toàn bộ thư mục N4 trên Google Drive ↗</a>' +
              '</div>';
            })() : mode === "LIVESTREAM" ? (
              '<div class="space-y-4">' +
                this.renderJpActiveCinemaBox() +
                '<div class="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-200 text-xs text-indigo-950 flex flex-wrap items-center justify-between gap-2">' +
                  '<span><i class="fa-solid fa-chalkboard-user text-indigo-600 mr-1.5"></i><strong>4 Buổi Livestream Chuyên Đề Đọc Hiểu & Tổng Ôn Chữa Đề JLPT N4</strong> (trong thư mục <code>02. Đề thi/02. Tài Liệu Livestream</code>).</span>' +
                  '<button type="button" onclick="App.triggerJpLocalVideoPicker()" class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold">Chọn thư mục N4</button>' +
                '</div>' +
                '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' +
                  liveVids.map(function (vf, idx) {
                    var cleanT = vf.replace(/^Bản sao của\s*/i, "").replace(/\.mp4.*$/i, "");
                    var linked = Boolean(self.resolveJpLocalVideo(0, vf));
                    return (
                      '<button type="button" onclick=\'App.playJpVideo(0, ' + JSON.stringify(vf) + ')\' class="p-4 rounded-2xl border text-left flex items-center gap-3 transition ' + (linked ? "bg-indigo-50/60 border-indigo-300" : "bg-white border-slate-200 hover:border-indigo-300") + '">' +
                        '<span class="w-10 h-10 rounded-xl flex items-center justify-center text-sm shrink-0 ' + (linked ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600") + '"><i class="fa-solid fa-play"></i></span>' +
                        '<div class="min-w-0">' +
                          '<span class="text-[10px] font-mono font-extrabold text-indigo-600 block">CHUYÊN ĐỀ LIVESTREAM ' + (idx + 1) + '</span>' +
                          '<p class="text-xs sm:text-sm font-extrabold text-slate-900 truncate">' + escJp(cleanT) + '</p>' +
                          '<p class="text-[11px] text-slate-500">' + (linked ? "✓ Đã nhận diện trên máy — Bấm để xem" : "Bấm để kết nối thư mục N4 Dũng Mori") + '</p>' +
                        '</div>' +
                      '</button>'
                    );
                  }).join("") +
                '</div>' +
              '</div>'
            ) : (
              '<div class="grid grid-cols-1 gap-4">' +
                N4_CONJUGATION_GUIDE.map(function (item, idx) {
                  return (
                    '<div class="rounded-2xl border border-slate-200/90 overflow-hidden bg-white">' +
                      '<div class="px-4 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">' +
                        '<h4 class="text-xs sm:text-sm font-display font-extrabold text-white">' + escJp(item.name) + '</h4>' +
                        '<span class="px-2.5 py-0.5 rounded-full bg-indigo-500/30 border border-indigo-400/40 text-indigo-200 text-[10px] font-mono font-extrabold">' + escJp(item.badge) + '</span>' +
                      '</div>' +
                      '<div class="p-4 space-y-3 text-xs">' +
                        '<div class="grid grid-cols-1 md:grid-cols-3 gap-2">' +
                          '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 font-medium text-slate-800">' + escJp(item.ruleI) + '</div>' +
                          '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 font-medium text-slate-800">' + escJp(item.ruleII) + '</div>' +
                          '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 font-medium text-slate-800">' + escJp(item.ruleIII) + '</div>' +
                        '</div>' +
                        '<div class="px-3 py-2 rounded-xl bg-amber-50/80 border border-amber-200/80 text-amber-950"><i class="fa-solid fa-lightbulb text-amber-500 mr-1.5"></i><strong>Điểm nhớ cốt lõi:</strong> ' + escJp(item.note) + '</div>' +
                        '<div class="grid grid-cols-1 md:grid-cols-2 gap-2">' +
                          item.examples.map(function (ex, eIdx) {
                            var shKey = "n4conj-" + idx + "-" + eIdx;
                            var sh = self.state.jpShadowResults[shKey];
                            return (
                              '<div class="p-3 rounded-xl bg-indigo-50/40 border border-indigo-100 space-y-1">' +
                                '<div class="flex items-start justify-between gap-2">' +
                                  '<div>' +
                                    '<p class="text-xs sm:text-sm font-extrabold text-slate-900">' + escJp(ex.jp) + '</p>' +
                                    '<p class="text-[11px] text-indigo-700">' + escJp(ex.reading) + '</p>' +
                                    (self.state.jpShowRomaji ? '<p class="text-[11px] font-mono text-rose-600">' + escJp(ex.romaji) + '</p>' : "") +
                                    '<p class="text-xs text-slate-600 mt-0.5">' + escJp(ex.vi) + '</p>' +
                                  '</div>' +
                                  '<div class="flex items-center gap-1 shrink-0">' +
                                    '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(ex.reading || ex.jp) + ', 0.92)\' class="w-8 h-8 rounded-xl bg-white border border-indigo-200 text-indigo-600 hover:bg-indigo-600 hover:text-white flex items-center justify-center transition"><i class="fa-solid fa-volume-high"></i></button>' +
                                    '<button type="button" onclick=\'App.practiceJpShadow(' + JSON.stringify(shKey) + ', ' + JSON.stringify(ex.jp) + ', ' + JSON.stringify(ex.reading || ex.jp) + ')\' class="w-8 h-8 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-600 hover:text-white flex items-center justify-center transition"><i class="fa-solid fa-microphone"></i></button>' +
                                  '</div>' +
                                '</div>' +
                                (sh ? (
                                  sh.listening
                                    ? '<span class="text-[11px] font-bold text-rose-600 animate-pulse block">🎙️ Đang nghe bạn phát âm...</span>'
                                    : '<span class="text-[11px] font-bold ' + (sh.passed ? "text-emerald-700" : "text-amber-800") + ' block">Độ khớp ' + sh.score + '%: "' + escJp(sh.spoken) + '"</span>'
                                ) : "") +
                              '</div>'
                            );
                          }).join("") +
                        '</div>' +
                      '</div>' +
                    '</div>'
                  );
                }).join("") +
              '</div>'
            )) +
          '</div>' +
        '</div>'
      );
    },

    // ========================================================================
    // MODULE 1: BẢNG CHỮ CÁI KANA (HIRAGANA & KATAKANA DOJO)
    // ========================================================================
    setJpKanaScript(scriptMode) {
      this.state.jpKanaScript = scriptMode;
      if (this.state.jpKanaTab === "REFLEX") this.generateNextKanaReflexQ();
      this.renderJpKeepScroll();
    },

    setJpKanaTab(tab) {
      this.state.jpKanaTab = tab;
      if (tab === "REFLEX" && !this.state.jpKanaCurrentQ) {
        this.generateNextKanaReflexQ();
      }
      this.renderJpKeepScroll();
    },

    inspectKanaCell(h, k, r, tip) {
      this.state.jpSelectedKana = { h: h, k: k, r: r, tip: tip || "" };
      window.AudioEngine?.speakJapanese?.(h, 0.95);
      this.renderJpKeepScroll();
    },

    getAllKanaPool() {
      var kanaData = window.JapaneseN5Data?.kana;
      if (!kanaData) return [];
      var list = [];
      [...(kanaData.seionRows || []), ...(kanaData.dakuonRows || []), ...(kanaData.yoonRows || [])].forEach(function (row) {
        (row.cells || []).forEach(function (c) {
          if (c && c.h && c.r) list.push(c);
        });
      });
      return list;
    },

    generateNextKanaReflexQ() {
      var pool = this.getAllKanaPool();
      if (!pool.length) return;
      var picked = pool[Math.floor(Math.random() * pool.length)];
      var useKatakana =
        this.state.jpKanaScript === "KATAKANA" ||
        (this.state.jpKanaScript === "BOTH" && Math.random() >= 0.5);
      var displayChar = useKatakana ? picked.k : picked.h;
      var distractors = this.shuffleArray(pool.filter(function (x) { return x.r !== picked.r; }).map(function (x) { return x.r; }));
      var uniqueDist = [...new Set(distractors)].slice(0, 3);
      var options = this.shuffleArray([picked.r, ...uniqueDist]);

      this.state.jpKanaCurrentQ = {
        char: displayChar,
        scriptLabel: useKatakana ? "Katakana" : "Hiragana",
        romaji: picked.r,
        pairText: picked.h + " / " + picked.k,
        options: options
      };
      this.state.jpKanaInput = "";
      this.state.jpKanaFeedback = null;
    },

    submitKanaReflexAnswer(rawAns) {
      var q = this.state.jpKanaCurrentQ;
      if (!q) return;
      var clean = String(rawAns || "").trim().toLowerCase();
      if (!clean) return;

      var accepted = [q.romaji];
      if (q.romaji === "shi") accepted.push("si");
      if (q.romaji === "chi") accepted.push("ti");
      if (q.romaji === "tsu") accepted.push("tu");
      if (q.romaji === "fu") accepted.push("hu");
      if (q.romaji === "ji") accepted.push("zi", "di");
      if (q.romaji === "wo") accepted.push("o");

      var isOk = accepted.indexOf(clean) !== -1;
      window.AudioEngine?.speakJapanese?.(q.char, 1.0);

      if (isOk) {
        this.state.jpKanaCombo += 1;
        this.state.jpKanaTotalRight += 1;
        window.AudioEngine?.playTone?.("success");
        if (this.state.jpKanaTotalRight % 5 === 0) {
          this.awardDailyCappedXp?.("jp_kana_reflex", 10, 5);
        }
        this.generateNextKanaReflexQ();
      } else {
        this.state.jpKanaCombo = 0;
        window.AudioEngine?.playTone?.("error");
        this.state.jpKanaFeedback = {
          ok: false,
          msg: "Chưa đúng! Chữ「" + q.char + "」(" + q.pairText + ") đọc là '" + q.romaji + "'."
        };
      }
      this.renderJpKeepScroll();
      setTimeout(function () {
        var inp = document.getElementById("jpKanaTypingInput");
        if (inp) inp.focus();
      }, 30);
    },

    renderJpKanaDojo() {
      var kana = window.JapaneseN5Data.kana;
      var script = this.state.jpKanaScript;
      var tab = this.state.jpKanaTab;
      var sel = this.state.jpSelectedKana || { h: "あ", k: "ア", r: "a", tip: "" };
      var self = this;

      var renderMatrix = function (rows, colsCount) {
        return (
          '<div class="space-y-2.5">' +
            rows.map(function (row) {
              return (
                '<div class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">' +
                  '<div class="sm:col-span-2 text-xs font-extrabold text-slate-500 px-2">' + escJp(row.row) + '</div>' +
                  '<div class="sm:col-span-10 grid grid-cols-' + colsCount + ' gap-2">' +
                    row.cells.map(function (c) {
                      if (!c) {
                        return '<div class="h-16 sm:h-20 rounded-2xl bg-slate-50/50 border border-dashed border-slate-200/70"></div>';
                      }
                      var isPicked = sel.h === c.h;
                      var mainChar = script === "KATAKANA" ? c.k : (script === "BOTH" ? (c.h + " " + c.k) : c.h);
                      var subChar = script === "BOTH" ? "" : (script === "KATAKANA" ? c.h : c.k);
                      var safeTip = String(c.tip || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
                      return (
                        '<button type="button" onclick="App.inspectKanaCell(\'' + c.h + '\', \'' + c.k + '\', \'' + c.r + '\', \'' + safeTip + '\')" ' +
                          'class="h-16 sm:h-20 rounded-2xl border transition flex flex-col items-center justify-center relative group ' +
                          (isPicked
                            ? "bg-rose-600 border-rose-600 text-white shadow-md -translate-y-0.5"
                            : "bg-white hover:bg-rose-50/60 border-slate-200/90 hover:border-rose-300 text-slate-900") + '">' +
                          (subChar ? '<span class="absolute top-1.5 right-2 text-[10px] font-bold ' + (isPicked ? "text-rose-200" : "text-slate-400") + '">' + escJp(subChar) + '</span>' : "") +
                          '<span class="' + (script === "BOTH" ? "text-base sm:text-xl" : "text-xl sm:text-2xl") + ' font-extrabold tracking-tight">' + escJp(mainChar) + '</span>' +
                          (self.state.jpShowRomaji ? '<span class="text-[11px] font-mono font-bold mt-0.5 ' + (isPicked ? "text-amber-200" : "text-rose-600") + '">' + escJp(c.r) + '</span>' : "") +
                        '</button>'
                      );
                    }).join("") +
                  '</div>' +
                '</div>'
              );
            }).join("") +
          '</div>'
        );
      };

      var bodyHtml = "";
      if (tab === "SEION") bodyHtml = renderMatrix(kana.seionRows, 5);
      else if (tab === "DAKUON") bodyHtml = renderMatrix(kana.dakuonRows, 5);
      else if (tab === "YOON") bodyHtml = renderMatrix(kana.yoonRows, 3);
      else if (tab === "RULES") {
        bodyHtml =
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
            kana.pronunciationRules.map(function (rule) {
              return (
                '<div class="p-4 sm:p-5 rounded-2xl bg-slate-50/90 border border-slate-200/90 space-y-3">' +
                  '<h4 class="text-sm font-display font-extrabold text-slate-900">' + escJp(rule.title) + '</h4>' +
                  '<p class="text-xs text-slate-600 leading-relaxed">' + escJp(rule.desc) + '</p>' +
                  '<div class="space-y-2">' +
                    rule.examples.map(function (ex) {
                      return (
                        '<div class="p-2.5 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between gap-2">' +
                          '<div>' +
                            '<span class="text-sm font-extrabold text-slate-900 mr-2">' + escJp(ex.jp) + '</span>' +
                            (self.state.jpShowRomaji ? '<span class="text-xs font-mono text-rose-600">' + escJp(ex.romaji) + '</span>' : "") +
                            '<p class="text-xs text-slate-500 mt-0.5">' + escJp(ex.vi) + '</p>' +
                          '</div>' +
                          '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(ex.jp) + ', 0.9)\' class="w-8 h-8 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white text-xs flex items-center justify-center shrink-0 transition">' +
                            '<i class="fa-solid fa-volume-high"></i>' +
                          '</button>' +
                        '</div>'
                      );
                    }).join("") +
                  '</div>' +
                '</div>'
              );
            }).join("") +
          '</div>';
      } else if (tab === "VIDEOS" && window.JapaneseN5DriveMedia) {
        var dmK = window.JapaneseN5DriveMedia;
        var kSection = function (label, arr, kind) {
          if (!arr || !arr.length) return "";
          return (
            '<div class="space-y-2">' +
              '<span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block">' + escJp(label) + ' (' + arr.length + ')</span>' +
              '<div class="grid grid-cols-1 md:grid-cols-2 gap-2">' +
                arr.map(function (v, i) { return self.renderJpMediaButton(v, kind, kind === "pdf" ? "" : ("VIDEO " + (i + 1))); }).join("") +
              '</div>' +
            '</div>'
          );
        };
        bodyHtml =
          '<div class="space-y-4">' +
            this.renderJpActiveCinemaBox() +
            kSection("1. Bảng chữ cái Hiragana", dmK.kanaVideos, "video") +
            kSection("2. Bảng chữ cái Katakana", dmK.katakanaVideos, "video") +
            kSection("3. Các bài học thú vị", dmK.funVideos, "video") +
            kSection("4. Sách & Tài liệu học tập gốc", [].concat(dmK.rootDocs || [], dmK.books || []), "pdf") +
          '</div>';
      } else if (tab === "VIDEOS") {
        bodyHtml =
          '<div class="space-y-3">' +
            (this.state.jpActiveVideoUrl ? this.renderJpActiveCinemaBox() : "") +
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">' +
              (kana.videos || []).map(function (vf, idx) {
                var cleanTitle = vf.replace(/^Bản sao của\s*/i, "").replace(/\.mp4.*$/i, "");
                var isLinked = Boolean(self.resolveJpLocalVideo(0, vf));
                return (
                  '<button type="button" onclick=\'App.playJpVideo(0, ' + JSON.stringify(vf) + ')\' class="p-3.5 rounded-2xl bg-white hover:bg-rose-50/50 border border-slate-200 hover:border-rose-300 text-left flex items-center justify-between gap-3 transition">' +
                    '<div class="flex items-center gap-3 min-w-0">' +
                      '<span class="w-9 h-9 rounded-xl ' + (isLinked ? "bg-rose-600 text-white" : "bg-slate-100 text-slate-600") + ' flex items-center justify-center text-xs font-bold shrink-0">' +
                        '<i class="fa-solid fa-play"></i>' +
                      '</span>' +
                      '<div class="min-w-0">' +
                        '<p class="text-xs font-extrabold text-slate-900 truncate">Video ' + (idx + 1) + ': ' + escJp(cleanTitle) + '</p>' +
                        '<p class="text-[11px] text-slate-500">' + (isLinked ? "✓ Đã nhận diện file trên máy — Bấm để phát" : "Bấm để kết nối thư mục N5 Dũng Mori trên máy") + '</p>' +
                      '</div>' +
                    '</div>' +
                  '</button>'
                );
              }).join("") +
            '</div>' +
          '</div>';
      } else if (tab === "REFLEX") {
        if (!this.state.jpKanaCurrentQ) this.generateNextKanaReflexQ();
        var q = this.state.jpKanaCurrentQ;
        bodyHtml =
          '<div class="max-w-xl mx-auto p-6 rounded-3xl bg-gradient-to-b from-slate-50 to-white border-2 border-rose-100 text-center space-y-5 shadow-sm">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<div class="inline-flex rounded-xl bg-slate-200/80 p-1">' +
                '<button type="button" onclick="App.state.jpKanaQuizMode=\'TYPING\';App.renderJpKeepScroll()" class="px-3 py-1 rounded-lg text-xs font-extrabold ' + (this.state.jpKanaQuizMode === "TYPING" ? "bg-white text-rose-700 shadow-sm" : "text-slate-600") + '">Gõ Romaji tốc độ</button>' +
                '<button type="button" onclick="App.state.jpKanaQuizMode=\'MCQ\';App.renderJpKeepScroll()" class="px-3 py-1 rounded-lg text-xs font-extrabold ' + (this.state.jpKanaQuizMode === "MCQ" ? "bg-white text-rose-700 shadow-sm" : "text-slate-600") + '">Chọn 4 đáp án</button>' +
              '</div>' +
              '<div class="flex items-center gap-2 text-xs font-mono font-extrabold">' +
                '<span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900">🔥 Combo ' + this.state.jpKanaCombo + '</span>' +
                '<span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">✓ Đúng ' + this.state.jpKanaTotalRight + '</span>' +
              '</div>' +
            '</div>' +

            '<div class="py-4 space-y-2">' +
              '<span class="text-[11px] font-extrabold uppercase tracking-wider text-rose-600 block">Mặt chữ ' + escJp(q.scriptLabel) + '</span>' +
              '<div class="text-6xl sm:text-7xl font-black text-slate-900 select-none">' + escJp(q.char) + '</div>' +
              '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(q.char) + ', 1.0)\' class="text-xs font-bold text-indigo-600 hover:underline"><i class="fa-solid fa-volume-high mr-1"></i>Nghe gợi ý phát âm</button>' +
            '</div>' +

            (this.state.jpKanaFeedback ? (
              '<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">' + escJp(this.state.jpKanaFeedback.msg) + '</div>'
            ) : "") +

            (this.state.jpKanaQuizMode === "TYPING" ? (
              '<div class="flex gap-2 max-w-sm mx-auto">' +
                '<input id="jpKanaTypingInput" type="text" placeholder="Gõ phiên âm (vd: ka, shi, tsu)..." ' +
                  'onkeydown="if(event.key===\'Enter\'){App.submitKanaReflexAnswer(this.value)}" ' +
                  'class="flex-1 px-4 py-3 rounded-2xl bg-white border-2 border-slate-200 focus:border-rose-500 focus:outline-none text-center font-mono font-extrabold text-sm" />' +
                '<button type="button" onclick="App.submitKanaReflexAnswer(document.getElementById(\'jpKanaTypingInput\').value)" class="px-5 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-sm">Chấm ↵</button>' +
              '</div>'
            ) : (
              '<div class="grid grid-cols-2 gap-2.5 max-w-sm mx-auto">' +
                q.options.map(function (opt) {
                  return '<button type="button" onclick="App.submitKanaReflexAnswer(\'' + opt + '\')" class="py-3 rounded-2xl bg-white hover:bg-rose-50 border-2 border-slate-200 hover:border-rose-400 font-mono font-extrabold text-sm text-slate-800 transition">' + escJp(opt) + '</button>';
                }).join("") +
              '</div>'
            )) +
          '</div>';
      }

      var shadowSlot = this.state.jpShadowResults["kana-" + sel.h];

      return (
        '<div class="space-y-4">' +
          '<div class="academic-card p-4 sm:p-5 space-y-4">' +
            '<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-100 pb-4">' +
              '<div class="flex items-center gap-4">' +
                '<div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-600 to-indigo-700 text-white flex flex-col items-center justify-center shadow-md shrink-0">' +
                  '<span class="text-2xl font-black leading-none">' + escJp(sel.h) + ' <span class="text-base font-bold text-rose-200">' + escJp(sel.k) + '</span></span>' +
                  '<span class="text-[11px] font-mono font-bold text-amber-200 mt-1">/' + escJp(sel.r) + '/</span>' +
                '</div>' +
                '<div class="space-y-1">' +
                  '<div class="flex flex-wrap items-center gap-2">' +
                    '<span class="text-xs font-extrabold text-slate-900">Hiragana:「' + escJp(sel.h) + '」• Katakana:「' + escJp(sel.k) + '」</span>' +
                    '<button type="button" onclick="AudioEngine.speakJapanese(\'' + sel.h + '\', 0.9)" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white text-xs font-bold transition"><i class="fa-solid fa-volume-high mr-1"></i>Nghe chuẩn</button>' +
                    '<button type="button" onclick="App.practiceJpShadow(\'kana-' + sel.h + '\', \'' + sel.h + '\', \'' + sel.k + '\')" class="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white text-xs font-bold transition"><i class="fa-solid fa-microphone mr-1"></i>Đọc thử</button>' +
                  '</div>' +
                  '<p class="text-xs text-slate-600">' + escJp(sel.tip || "Chạm vào ô chữ bất kỳ bên dưới để nghe phát âm tiếng Nhật bản xứ.") + '</p>' +
                  (shadowSlot ? (
                    shadowSlot.listening
                      ? '<span class="text-xs font-bold text-rose-600 animate-pulse">🎙️ Đang nghe bạn phát âm...</span>'
                      : '<span class="text-xs font-bold ' + (shadowSlot.passed ? "text-emerald-700" : "text-amber-700") + '">AI nhận diện: "' + escJp(shadowSlot.spoken) + '" (' + shadowSlot.score + '%)</span>'
                  ) : "") +
                '</div>' +
              '</div>' +

              '<div class="inline-flex rounded-2xl bg-slate-100 p-1 self-start">' +
                [
                  { id: "HIRAGANA", lbl: "あ Hiragana" },
                  { id: "KATAKANA", lbl: "ア Katakana" },
                  { id: "BOTH", lbl: "あ/ア Song song" }
                ].map(function (m) {
                  var isCur = script === m.id;
                  return '<button type="button" onclick="App.setJpKanaScript(\'' + m.id + '\')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ' + (isCur ? "bg-white text-rose-700 shadow-sm" : "text-slate-600 hover:text-slate-900") + '">' + m.lbl + '</button>';
                }).join("") +
              '</div>' +
            '</div>' +

            '<div class="flex flex-wrap gap-1.5">' +
              [
                { id: "SEION", lbl: "1. 46 Âm cơ bản (Seion)" },
                { id: "DAKUON", lbl: "2. 25 Âm đục & Bán đục (゛/゜)" },
                { id: "YOON", lbl: "3. 33 Âm ghép (ゃゅょ)" },
                { id: "RULES", lbl: "4. Trường âm & Âm ngắt (っ)" },
                { id: "REFLEX", lbl: "⚡ 5. Phản xạ mặt chữ Kana" },
                { id: "VIDEOS", lbl: "🎬 6. Video Bảng chữ cái" }
              ].map(function (t) {
                var isAct = tab === t.id;
                return '<button type="button" onclick="App.setJpKanaTab(\'' + t.id + '\')" class="px-3.5 py-1.5 rounded-xl border text-xs font-bold transition ' + (isAct ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white border-slate-200 text-slate-700 hover:border-rose-300") + '">' + t.lbl + '</button>';
              }).join("") +
            '</div>' +

            bodyHtml +
          '</div>' +
        '</div>'
      );
    },

    // ========================================================================
    // MODULE 2: LỘ TRÌNH 25 BÀI MINNA × DŨNG MORI (N5: 01–25 • N4: 26–50)
    // ========================================================================
    findJpLessonByNum(lessonNum) {
      var data = (lessonNum >= 26 && window.JapaneseN4Data) ? window.JapaneseN4Data : this.getActiveJpData();
      var found = (data?.lessons || []).find(function (l) { return l.lesson === lessonNum; });
      if (found) return found;
      var alt = (window.JapaneseN5Data?.lessons || []).concat(window.JapaneseN4Data?.lessons || []);
      return alt.find(function (l) { return l.lesson === lessonNum; }) || null;
    },

    selectJpPhase(phaseId) {
      this.ensureJpState();
      this.state.activeJpPhase = phaseId;
      var jp = this.getActiveJpData();
      var lessons = (jp?.lessons || []).filter(function (l) { return l.phaseId === phaseId; });
      if (lessons.length) {
        var nextInPhase = lessons.find(function (l) { return !window.App.state.jpCompletedLessons[l.lesson]; }) || lessons[0];
        this.selectJpLesson(nextInPhase.lesson);
      } else {
        this.renderJpKeepScroll();
      }
    },

    selectJpLesson(lessonNum) {
      this.ensureJpState();
      if (lessonNum >= 26 && this.state.activeJpLevel !== "N4" && window.JapaneseN4Data) {
        this.state.activeJpLevel = "N4";
      } else if (lessonNum >= 1 && lessonNum <= 25 && this.state.activeJpLevel !== "N5") {
        this.state.activeJpLevel = "N5";
      }
      var lObj = this.findJpLessonByNum(lessonNum);
      if (!lObj) return;
      this.state.activeJpLesson = lessonNum;
      this.state.activeJpPhase = lObj.phaseId;
      this.state.jpPickerOpen = false;
      this.state.jpVocabGroupIdx = 0;
      this.state.jpVocabSearch = "";
      this.state.jpActiveVideoUrl = "";
      this.state.jpActiveVideoIsDrive = false;
      this.state.jpActiveMediaId = "";
      this.state.activeJpStep = (this.getJpDriveLessonVideos(lessonNum).length || (lObj.videos || []).length) ? "video" : "vocab";
      this.saveJpProgress();
      this.renderJpKeepScroll();
    },

    setJpLessonStep(step) {
      this.ensureJpState();
      this.state.activeJpStep = step;
      this.renderJpKeepScroll();
    },

    addJpLessonVocabToSrs(lessonNum) {
      var lObj = this.findJpLessonByNum(lessonNum);
      if (!lObj || !Array.isArray(lObj.vocab)) return;
      var lvlTag = lessonNum >= 26 ? "Tiếng Nhật N4 • Bài " + lessonNum : "Tiếng Nhật N5 • Bài " + lessonNum;
      var added = 0;
      var self = this;
      lObj.vocab.forEach(function (v) {
        var head = v.kanji && v.kanji !== v.kana ? (v.kanji + " (" + v.kana + ")") : v.kana;
        if (!self.isWordInSrs(head)) {
          self.toggleWordInSrs(head, v.romaji ? ("/" + v.romaji + "/") : "", (v.hanViet ? ("[" + v.hanViet + "] ") : "") + v.meaning, lvlTag);
          added++;
        }
      });
      this.toast(added ? ("⚡ Đã nạp <strong>" + added + " từ vựng " + lvlTag + "</strong> vào Flashcard Nhớ Lâu!") : "Toàn bộ từ vựng bài này đã có trong Flashcard!", "success");
      this.renderJpKeepScroll();
    },

    speakJpDialogueAll(lessonNum) {
      var lObj = this.findJpLessonByNum(lessonNum);
      if (!lObj || !lObj.dialogue || !Array.isArray(lObj.dialogue.lines)) return;
      var joined = lObj.dialogue.lines.map(function (ln) { return ln.reading || ln.jp; }).join("。 ");
      window.AudioEngine?.speakJapanese?.(joined, 0.92);
    },

    checkJpDrillItem(drillId, lessonNum) {
      var lObj = this.findJpLessonByNum(lessonNum);
      if (!lObj) return;
      var d = (lObj.drills || []).find(function (x) { return x.id === drillId; });
      if (!d) return;
      this.state.jpDrillChecked[drillId] = true;
      var ok = this.isJpDrillCorrect(d, this.state.jpDrillInputs[drillId] || "");
      window.AudioEngine?.playTone?.(ok ? "success" : "error");
      if (ok) this.awardXpOnce?.("jp_drill:" + drillId, 5);
      this.renderJpKeepScroll();
    },

    isJpDrillCorrect(drillObj, rawUser) {
      var u = normJpCompare(rawUser);
      if (!u) return false;
      var targets = [
        drillObj.jpAnswer,
        drillObj.readingAnswer,
        drillObj.romajiAnswer,
        ...(drillObj.acceptedAnswers || [])
      ].filter(Boolean).map(normJpCompare);
      return targets.indexOf(u) !== -1;
    },

    submitJpLessonQuiz(lessonNum) {
      var lObj = this.findJpLessonByNum(lessonNum);
      if (!lObj || !Array.isArray(lObj.quiz) || !lObj.quiz.length) return;
      var isN4 = lessonNum >= 26;
      var self = this;
      var correct = 0;
      lObj.quiz.forEach(function (q) {
        var chosen = self.state.jpLessonQuizChoices[q.id];
        if (chosen === q.correct) {
          correct++;
        } else {
          self.recordMistake?.({
            id: "jp_l" + lessonNum + ":" + q.id,
            source: isN4 ? "japanese_n4" : "japanese_n5",
            sourceLabel: isN4 ? "Tiếng Nhật N4" : "Tiếng Nhật N5",
            category: "mcq",
            categoryLabel: "Từ vựng & Ngữ pháp Nhật",
            unitBadge: "Bài " + String(lessonNum).padStart(2, "0"),
            question: q.q,
            options: q.options,
            correctIndex: q.correct,
            userWrongAnswer: chosen !== undefined ? q.options[chosen] : "(Bỏ trống)",
            explanation: q.explain || ""
          });
        }
      });

      var pct = Math.round((correct / lObj.quiz.length) * 100);
      this.state.jpLessonQuizSubmitted[lessonNum] = true;
      if (pct > (this.state.jpLessonBestScores[lessonNum] || 0)) {
        this.state.jpLessonBestScores[lessonNum] = pct;
      }
      if (pct >= 80) {
        this.state.jpCompletedLessons[lessonNum] = true;
        this.awardXpOnce?.("jp_lesson_pass:" + lessonNum, 40);
        window.AudioEngine?.playTone?.("success");
        this.toast("🎉 Tuyệt vời! Bạn đạt <strong>" + pct + "% (" + correct + "/" + lObj.quiz.length + ")</strong> — Hoàn thành <strong>Bài " + lessonNum + " (+40 XP)</strong>!", "success");
      } else {
        window.AudioEngine?.playTone?.("error");
        this.toast("Bạn đạt <strong>" + pct + "% (" + correct + "/" + lObj.quiz.length + ")</strong>. Hãy ôn lại các câu sai (đã lưu vào Sổ Tay Câu Sai) để đạt ≥ 80% nhé!", "error");
      }
      this.saveJpProgress();
      this.renderJpKeepScroll();
    },

    resetJpLessonQuiz(lessonNum) {
      var lObj = this.findJpLessonByNum(lessonNum);
      if (!lObj) return;
      var self = this;
      (lObj.quiz || []).forEach(function (q) {
        delete self.state.jpLessonQuizChoices[q.id];
      });
      this.state.jpLessonQuizSubmitted[lessonNum] = false;
      this.renderJpKeepScroll();
    },

    renderJpActiveCinemaBox() {
      if (!this.state.jpActiveVideoUrl) return "";
      var isDrive = Boolean(this.state.jpActiveVideoIsDrive);
      var kind = this.state.jpActiveMediaKind || "video";
      var label = kind === "pdf" ? "Đang mở tài liệu" : (kind === "audio" ? "Đang phát audio" : "Đang phát");
      var viewUrl = isDrive && this.state.jpActiveMediaId ? ("https://drive.google.com/file/d/" + this.state.jpActiveMediaId + "/view") : "";
      var frameCls = kind === "pdf" ? "w-full h-[70vh] min-h-[420px] bg-white" : (kind === "audio" ? "w-full h-24 bg-slate-950" : "w-full aspect-video bg-black");
      var body = isDrive
        ? '<iframe src="' + escJp(this.state.jpActiveVideoUrl) + '" class="' + frameCls + ' border-0" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>'
        : '<video src="' + escJp(this.state.jpActiveVideoUrl) + '" controls autoplay class="w-full aspect-video bg-black"></video>';
      return (
        '<div id="jpCinemaBox" class="rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-lg">' +
          '<div class="px-4 py-2.5 bg-slate-900 text-white flex items-center justify-between gap-2 text-xs">' +
            '<span class="font-extrabold truncate"><i class="fa-solid ' + (kind === "pdf" ? "fa-file-pdf" : "fa-film") + ' text-rose-400 mr-1.5"></i>' + label + ': ' + escJp(this.state.jpActiveVideoTitle) + '</span>' +
            '<span class="flex items-center gap-3 shrink-0">' +
              (viewUrl ? '<a href="' + escJp(viewUrl) + '" target="_blank" rel="noopener noreferrer" class="text-cyan-300 hover:underline font-bold">Mở trên Drive ↗</a>' : "") +
              '<button type="button" onclick="App.closeJpVideoPlayer()" class="text-slate-400 hover:text-rose-400 font-bold">Đóng ✕</button>' +
            '</span>' +
          '</div>' +
          body +
        '</div>'
      );
    },

    // ---- Bộ chọn bài học gọn gàng: Bài trước / Bài hiện tại ▾ / Bài sau + bảng tìm nhanh ----
    toggleJpLessonPicker(force) {
      this.ensureJpState();
      this.state.jpPickerOpen = typeof force === "boolean" ? force : !this.state.jpPickerOpen;
      this.renderJpKeepScroll();
      if (this.state.jpPickerOpen) {
        setTimeout(function () {
          var inp = document.getElementById("jpLessonFinderInput");
          if (inp) inp.focus();
        }, 30);
      }
    },

    filterJpLessonPicker(raw) {
      var norm = function (s) {
        return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d").toLowerCase().trim();
      };
      var q = norm(raw);
      var box = document.getElementById("jpLessonFinder");
      if (!box) return;
      var shown = 0;
      box.querySelectorAll("[data-jp-lesson-item]").forEach(function (el) {
        var hay = el.getAttribute("data-search") || "";
        var num = el.getAttribute("data-num") || "";
        var ok = !q || hay.indexOf(q) !== -1 || num === q.replace(/^bai\s*/, "");
        el.style.display = ok ? "" : "none";
        if (ok) shown++;
      });
      box.querySelectorAll("[data-jp-phase-row]").forEach(function (row) {
        var any = Array.prototype.some.call(row.querySelectorAll("[data-jp-lesson-item]"), function (el) { return el.style.display !== "none"; });
        row.style.display = any ? "" : "none";
      });
      var empty = document.getElementById("jpLessonFinderEmpty");
      if (empty) empty.style.display = shown ? "none" : "";
    },

    renderJpLessonPicker(jp, lessons, curLesson) {
      var self = this;
      var lvl = this.getActiveJpLevel();
      var isN4 = lvl === "N4";
      var accent = isN4 ? "indigo" : "rose";
      var idx = lessons.findIndex(function (l) { return l.lesson === curLesson.lesson; });
      var prev = lessons[idx - 1];
      var next = lessons[idx + 1];
      var doneCount = this.getJpCompletedCount(lvl);
      var pct = Math.round((doneCount / Math.max(1, lessons.length)) * 100);
      var curPhase = jp.phases.find(function (p) { return p.id === curLesson.phaseId; }) || jp.phases[0];
      var shortT = function (l) { return String(l.title || "").replace(/^Bài\s*\d+:\s*/i, ""); };
      var norm = function (s) {
        return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d").toLowerCase();
      };
      var open = Boolean(this.state.jpPickerOpen);

      var navBtn = function (l, dir) {
        if (!l) return '<span class="hidden sm:block w-28"></span>';
        return (
          '<button type="button" onclick="App.selectJpLesson(' + l.lesson + ')" title="' + escJp(l.title) + '" class="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:border-' + accent + '-300 hover:text-' + accent + '-700 text-xs font-bold text-slate-600 transition">' +
            (dir < 0 ? '<i class="fa-solid fa-chevron-left text-[10px]"></i><span class="hidden sm:inline">Bài ' + l.lesson + '</span>' : '<span class="hidden sm:inline">Bài ' + l.lesson + '</span><i class="fa-solid fa-chevron-right text-[10px]"></i>') +
          '</button>'
        );
      };

      var panel = "";
      if (open) {
        panel =
          '<div id="jpLessonFinder" class="border-t border-slate-100 p-4 sm:p-5 space-y-4 bg-slate-50/60">' +
            '<div class="relative">' +
              '<i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>' +
              '<input id="jpLessonFinderInput" type="text" autocomplete="off" placeholder="Tìm theo số bài, chủ đề hoặc mẫu ngữ pháp (vd: 37, bị động, てあります)..." oninput="App.filterJpLessonPicker(this.value)" onkeydown="if(event.key===\'Escape\')App.toggleJpLessonPicker(false)" class="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-' + accent + '-500 focus:outline-none text-sm" />' +
            '</div>' +
            jp.phases.map(function (p, pIdx) {
              var pLs = lessons.filter(function (l) { return l.phaseId === p.id; });
              if (!pLs.length) return "";
              var pDone = pLs.filter(function (l) { return self.state.jpCompletedLessons[l.lesson]; }).length;
              return (
                '<div data-jp-phase-row class="space-y-2">' +
                  '<div class="flex items-center gap-2">' +
                    '<span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Chặng ' + (pIdx + 1) + ' · Bài ' + pLs[0].lesson + '–' + pLs[pLs.length - 1].lesson + '</span>' +
                    '<span class="text-[10px] font-mono font-bold text-slate-400">' + pDone + '/' + pLs.length + '</span>' +
                    '<span class="flex-1 h-px bg-slate-200"></span>' +
                  '</div>' +
                  '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">' +
                    pLs.map(function (l) {
                      var d = Boolean(self.state.jpCompletedLessons[l.lesson]);
                      var c = l.lesson === curLesson.lesson;
                      var hay = norm(["bai " + l.lesson, l.title, l.summary, (l.grammar || []).map(function (g) { return g.pattern + " " + g.title; }).join(" ")].join(" "));
                      return (
                        '<button type="button" data-jp-lesson-item data-num="' + l.lesson + '" data-search="' + escJp(hay) + '" onclick="App.selectJpLesson(' + l.lesson + ')" class="flex items-center gap-2.5 px-2.5 py-2 rounded-xl border text-left transition ' +
                          (c ? "bg-" + accent + "-600 border-" + accent + "-600 text-white" : "bg-white border-slate-200 hover:border-" + accent + "-300 text-slate-800") + '">' +
                          '<span class="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-mono font-extrabold shrink-0 ' +
                            (c ? "bg-white/20 text-white" : (d ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600")) + '">' + (d && !c ? '<i class="fa-solid fa-check"></i>' : l.lesson) + '</span>' +
                          '<span class="text-xs font-semibold truncate">' + escJp(shortT(l)) + '</span>' +
                        '</button>'
                      );
                    }).join("") +
                  '</div>' +
                '</div>'
              );
            }).join("") +
            '<p id="jpLessonFinderEmpty" style="display:none" class="text-center text-xs text-slate-500 py-4">Không tìm thấy bài phù hợp. Thử gõ số bài hoặc từ khóa ngắn hơn.</p>' +
          '</div>';
      }

      return (
        '<div class="academic-card overflow-hidden">' +
          '<div class="p-3 sm:p-4 flex items-center gap-2 sm:gap-3">' +
            navBtn(prev, -1) +
            '<button type="button" onclick="App.toggleJpLessonPicker()" class="flex-1 min-w-0 flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-50 text-left transition">' +
              '<span class="w-10 h-10 rounded-xl bg-' + accent + '-600 text-white flex flex-col items-center justify-center shrink-0 leading-none">' +
                '<span class="text-[9px] font-bold opacity-80">BÀI</span><span class="text-sm font-mono font-black">' + curLesson.lesson + '</span>' +
              '</span>' +
              '<span class="min-w-0 flex-1">' +
                '<span class="block text-[11px] font-semibold text-slate-500 truncate">JLPT ' + lvl + ' · ' + escJp(curPhase.name || "") + ' · ' + doneCount + '/' + lessons.length + ' bài xong</span>' +
                '<span class="block text-sm sm:text-base font-display font-extrabold text-slate-900 truncate">' + escJp(shortT(curLesson)) + '</span>' +
              '</span>' +
              '<span class="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 text-[11px] font-bold text-slate-600">' +
                '<i class="fa-solid ' + (open ? "fa-xmark" : "fa-list-ul") + '"></i><span class="hidden sm:inline">' + (open ? "Đóng" : "Tất cả bài") + '</span>' +
              '</span>' +
            '</button>' +
            navBtn(next, 1) +
          '</div>' +
          '<div class="h-1 bg-slate-100"><div class="h-full bg-' + accent + '-500 transition-all" style="width:' + pct + '%"></div></div>' +
          panel +
        '</div>'
      );
    },

    renderJpLessonsWorkspace() {
      var lvl = this.getActiveJpLevel();
      var isN4 = lvl === "N4";
      var jp = this.getActiveJpData();
      var lessons = (jp && jp.lessons) || [];
      if (!lessons.length) {
        return '<div class="academic-card p-8 text-center text-xs text-slate-500">Đang nạp học liệu 25 Bài Tiếng Nhật ' + lvl + '...</div>';
      }
      var curPhase = jp.phases.find(function (p) { return p.id === window.App.state.activeJpPhase; }) || jp.phases[0];
      var phaseLessons = lessons.filter(function (l) { return l.phaseId === curPhase.id; });
      var curLesson = lessons.find(function (l) { return l.lesson === window.App.state.activeJpLesson; }) || phaseLessons[0] || lessons[0];
      var self = this;
      var step = this.state.activeJpStep;
      var bestScore = this.state.jpLessonBestScores[curLesson.lesson] || 0;
      var isLessonDone = Boolean(this.state.jpCompletedLessons[curLesson.lesson]);
      var maxLessonInLevel = isN4 ? 50 : 25;
      var srsSourceTag = "Tiếng Nhật " + lvl + " • Bài " + curLesson.lesson;

      var stepHtml = "";
      if (step === "video") {
        stepHtml = this.renderJpLectureStudio(curLesson);
      } else if (step === "vocab") {
        var vocabArr = curLesson.vocab || [];
        var groups = [...new Set(vocabArr.map(function (v) { return v.group || ("Từ vựng Bài " + curLesson.lesson); }))];
        var gIdx = Math.min(this.state.jpVocabGroupIdx, Math.max(0, groups.length - 1));
        var activeGroup = groups[gIdx];
        var qStr = String(this.state.jpVocabSearch || "").trim().toLowerCase();
        var filtered = qStr
          ? vocabArr.filter(function (v) {
              return (
                String(v.kana || "").toLowerCase().indexOf(qStr) !== -1 ||
                String(v.kanji || "").toLowerCase().indexOf(qStr) !== -1 ||
                String(v.romaji || "").toLowerCase().indexOf(qStr) !== -1 ||
                String(v.meaning || "").toLowerCase().indexOf(qStr) !== -1 ||
                String(v.hanViet || "").toLowerCase().indexOf(qStr) !== -1
              );
            })
          : vocabArr.filter(function (v) { return (v.group || ("Từ vựng Bài " + curLesson.lesson)) === activeGroup; });

        stepHtml =
          '<div class="academic-card overflow-hidden">' +
            '<div class="p-4 sm:p-5 bg-slate-50/70 border-b border-slate-100 space-y-3">' +
              '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<div>' +
                  '<span class="text-[11px] font-extrabold uppercase tracking-wider text-rose-600 block">Bước 1 • Từ vựng & Âm Hán Việt (' + vocabArr.length + ' từ)</span>' +
                  '<h4 class="text-sm sm:text-base font-display font-extrabold text-slate-900">' + escJp(qStr ? ("Kết quả tìm kiếm (" + filtered.length + ")") : activeGroup) + '</h4>' +
                '</div>' +
                '<div class="flex flex-wrap items-center gap-1.5">' +
                  '<button type="button" onclick="App.state.jpMaskVocabMeaning=!App.state.jpMaskVocabMeaning;App.state.jpPeekedVocab={};App.renderJpKeepScroll()" class="px-3 py-1.5 rounded-xl border text-xs font-bold transition ' + (this.state.jpMaskVocabMeaning ? "bg-amber-500 border-amber-500 text-slate-950" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50") + '">' +
                    '<i class="fa-solid ' + (this.state.jpMaskVocabMeaning ? "fa-eye-slash" : "fa-eye") + ' mr-1"></i>' + (this.state.jpMaskVocabMeaning ? "Đang che nghĩa" : "Tự dò nghĩa") +
                  '</button>' +
                  '<button type="button" onclick="App.addJpLessonVocabToSrs(' + curLesson.lesson + ')" class="px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-extrabold shadow-sm transition">' +
                    '<i class="fa-solid fa-bolt-lightning mr-1"></i>+ Lưu cả bài vào Flashcard' +
                  '</button>' +
                '</div>' +
              '</div>' +

              '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
                '<div class="flex flex-wrap gap-1.5">' +
                  groups.map(function (g, i) {
                    var isCur = !qStr && i === gIdx;
                    return '<button type="button" onclick="App.state.jpVocabGroupIdx=' + i + ';App.state.jpVocabSearch=\'\';App.renderJpKeepScroll()" class="px-3 py-1 rounded-xl border text-xs font-bold transition ' + (isCur ? "bg-slate-900 border-slate-900 text-white" : "bg-white border-slate-200 text-slate-600 hover:border-rose-300") + '">' + escJp(g) + '</button>';
                  }).join("") +
                '</div>' +
                '<input type="text" value="' + escJp(this.state.jpVocabSearch) + '" placeholder="Tìm Kana, Kanji, Hán Việt, nghĩa..." oninput="App.state.jpVocabSearch=this.value;App.renderJpKeepScroll()" class="sm:w-60 px-3 py-1.5 rounded-xl bg-white border border-slate-200 focus:border-rose-500 focus:outline-none text-xs" />' +
              '</div>' +
            '</div>' +

            '<div class="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-3">' +
              filtered.map(function (v) {
                var headForSrs = v.kanji && v.kanji !== v.kana ? (v.kanji + " (" + v.kana + ")") : v.kana;
                var inSrs = self.isWordInSrs ? self.isWordInSrs(headForSrs) : false;
                var isPeeking = Boolean(self.state.jpPeekedVocab[v.id]);
                var safeHead = String(headForSrs).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
                var safeRom = String(v.romaji ? ("/" + v.romaji + "/") : "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
                var safeMean = String((v.hanViet ? ("[" + v.hanViet + "] ") : "") + v.meaning).replace(/\\/g, "\\\\").replace(/'/g, "\\'");

                return (
                  '<div onclick="App.state.jpPeekedVocab[\'' + v.id + '\']=!App.state.jpPeekedVocab[\'' + v.id + '\'];if(App.state.jpMaskVocabMeaning)App.renderJpKeepScroll()" ' +
                    'class="rm48-vocab-card ' + (isPeeking ? "is-peeking" : "") + ' p-3.5 rounded-2xl border border-slate-200/90 bg-white hover:border-rose-300 transition flex items-center justify-between gap-3 ' + (self.state.jpMaskVocabMeaning ? "cursor-pointer" : "") + '">' +
                    '<div class="min-w-0 space-y-0.5">' +
                      '<div class="flex flex-wrap items-baseline gap-2">' +
                        '<span class="text-base font-extrabold text-slate-900">' + escJp(v.kana) + '</span>' +
                        (v.kanji && v.kanji !== v.kana ? '<span class="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200/80">' + escJp(v.kanji) + '</span>' : "") +
                        (v.hanViet ? '<span class="px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200/80 text-[10px] font-extrabold uppercase">' + escJp(v.hanViet) + '</span>' : "") +
                      '</div>' +
                      (self.state.jpShowRomaji && v.romaji ? '<span class="text-[11px] font-mono text-rose-600 font-semibold block">' + escJp(v.romaji) + '</span>' : "") +
                      '<p class="text-xs text-slate-600 leading-relaxed ' + (self.state.jpMaskVocabMeaning ? "rm48-vocab-masked" : "") + '">' + escJp(v.meaning) + '</p>' +
                    '</div>' +
                    '<div class="flex items-center gap-1 shrink-0" onclick="event.stopPropagation()">' +
                      '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(v.kana) + ', 1.0)\' class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-rose-600 text-slate-700 hover:text-white text-xs flex items-center justify-center transition" title="Nghe chuẩn 1.0x"><i class="fa-solid fa-volume-high"></i></button>' +
                      '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(v.kana) + ', 0.7)\' class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-rose-600 text-slate-500 hover:text-white text-[10px] font-mono font-extrabold flex items-center justify-center transition" title="Nghe chậm 0.7x">.7x</button>' +
                      '<button type="button" onclick="App.toggleWordInSrs(\'' + safeHead + '\', \'' + safeRom + '\', \'' + safeMean + '\', \'' + srsSourceTag + '\')" class="w-8 h-8 rounded-xl border ' + (inSrs ? "bg-violet-50 border-violet-300 text-violet-600" : "bg-white border-slate-200 text-slate-400 hover:text-violet-600") + ' text-xs flex items-center justify-center transition"><i class="' + (inSrs ? "fa-solid" : "fa-regular") + ' fa-bookmark"></i></button>' +
                    '</div>' +
                  '</div>'
                );
              }).join("") +
            '</div>' +

            '<div class="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex justify-end">' +
              '<button type="button" onclick="App.setJpLessonStep(\'grammar\')" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition">Sang Bước 2: Ngữ pháp Bài ' + curLesson.lesson + ' <i class="fa-solid fa-arrow-right ml-1"></i></button>' +
            '</div>' +
          '</div>';
      } else if (step === "grammar") {
        stepHtml =
          '<div class="space-y-4">' +
            (curLesson.grammar || []).map(function (g, gIdx) {
              return (
                '<div class="academic-card overflow-hidden">' +
                  '<div class="p-4 sm:p-5 bg-slate-900 text-white space-y-1.5">' +
                    '<span class="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-300 block">CHỦ ĐIỂM NGỮ PHÁP ' + (gIdx + 1) + '/' + curLesson.grammar.length + '</span>' +
                    '<h4 class="text-sm sm:text-base font-display font-extrabold text-white">' + escJp(g.title) + '</h4>' +
                    '<div class="inline-block px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 font-mono text-xs sm:text-sm font-extrabold text-amber-300 mt-1">' +
                      escJp(g.pattern) +
                    '</div>' +
                  '</div>' +
                  '<div class="p-4 sm:p-5 space-y-3.5">' +
                    '<p class="text-xs sm:text-[13.5px] text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">' + escJp(g.explain) + '</p>' +
                    (Array.isArray(g.notes) && g.notes.length ? (
                      '<div class="space-y-1.5">' +
                        g.notes.map(function (nt) {
                          return '<div class="text-xs text-amber-900 bg-amber-50/70 border border-amber-200/70 px-3 py-2 rounded-xl flex items-start gap-2"><i class="fa-solid fa-lightbulb text-amber-500 mt-0.5"></i><span>' + escJp(nt) + '</span></div>';
                        }).join("") +
                      '</div>'
                    ) : "") +
                    '<div class="space-y-2">' +
                      '<span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 block">Ví dụ thực tế (Bấm Loa để nghe & Mic để nhại giọng Nhật)</span>' +
                      (g.examples || []).map(function (ex, eIdx) {
                        var shKey = g.id + "-ex-" + eIdx;
                        var sh = self.state.jpShadowResults[shKey];
                        return (
                          '<div class="p-3 rounded-2xl bg-indigo-50/40 border border-indigo-100 space-y-1.5">' +
                            '<div class="flex items-start justify-between gap-2">' +
                              '<div class="space-y-0.5">' +
                                '<p class="text-sm font-extrabold text-slate-900">' + escJp(ex.jp) + '</p>' +
                                (ex.reading && ex.reading !== ex.jp ? '<p class="text-xs text-indigo-700 font-medium">' + escJp(ex.reading) + '</p>' : "") +
                                (self.state.jpShowRomaji && ex.romaji ? '<p class="text-[11px] font-mono text-rose-600">' + escJp(ex.romaji) + '</p>' : "") +
                                '<p class="text-xs text-slate-600">' + escJp(ex.vi) + '</p>' +
                              '</div>' +
                              '<div class="flex items-center gap-1 shrink-0">' +
                                '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(ex.reading || ex.jp) + ', 0.92)\' class="w-8 h-8 rounded-xl bg-white hover:bg-indigo-600 text-indigo-600 hover:text-white border border-indigo-200 text-xs flex items-center justify-center transition" title="Nghe câu mẫu"><i class="fa-solid fa-volume-high"></i></button>' +
                                '<button type="button" onclick=\'App.practiceJpShadow(' + JSON.stringify(shKey) + ', ' + JSON.stringify(ex.jp) + ', ' + JSON.stringify(ex.reading || ex.jp) + ')\' class="w-8 h-8 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white border border-rose-200 text-xs flex items-center justify-center transition" title="Thu âm chấm phát âm câu này"><i class="fa-solid fa-microphone"></i></button>' +
                              '</div>' +
                            '</div>' +
                            (sh ? (
                              sh.listening
                                ? '<div class="text-xs font-bold text-rose-600 animate-pulse">🎙️ Đang lắng nghe bạn đọc câu tiếng Nhật...</div>'
                                : '<div class="text-xs font-bold px-2.5 py-1.5 rounded-xl ' + (sh.passed ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900") + '">' + (sh.passed ? "✓ Phát âm chuẩn" : "⚡ Thử lại rõ hơn") + ' (' + sh.score + '%): "' + escJp(sh.spoken) + '"</div>'
                            ) : "") +
                          '</div>'
                        );
                      }).join("") +
                    '</div>' +
                  '</div>' +
                '</div>'
              );
            }).join("") +
            '<div class="flex justify-end">' +
              '<button type="button" onclick="App.setJpLessonStep(\'dialogue\')" class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition">Sang Bước 3: ' + (isN4 ? "Đọc hiểu & Hội thoại" : "Hội thoại Kaiwa") + ' <i class="fa-solid fa-arrow-right ml-1"></i></button>' +
            '</div>' +
          '</div>';
      } else if (step === "dialogue") {
        var dlg = curLesson.dialogue || { title: "Hội thoại & Đọc hiểu Bài " + curLesson.lesson, lines: [] };
        var ctxText = dlg.contextVi || dlg.context || "";
        stepHtml =
          '<div class="academic-card overflow-hidden">' +
            '<div class="p-4 sm:p-5 bg-slate-50 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">' +
              '<div>' +
                '<span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 block">Bước 3 • ' + (isN4 ? "Đọc hiểu & Hội thoại Thực tế N4" : "Hội thoại Kaiwa & Văn hóa Nhật Bản") + '</span>' +
                '<h4 class="text-sm sm:text-base font-display font-extrabold text-slate-900">' + escJp(dlg.title) + '</h4>' +
                (ctxText ? '<p class="text-xs text-slate-500 mt-0.5">' + escJp(ctxText) + '</p>' : "") +
              '</div>' +
              '<div class="flex items-center gap-2">' +
                '<button type="button" onclick="App.speakJpDialogueAll(' + curLesson.lesson + ')" class="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-sm transition"><i class="fa-solid fa-circle-play mr-1"></i>Nghe toàn bộ</button>' +
                '<button type="button" onclick="App.state.jpShowDialogueVi=!App.state.jpShowDialogueVi;App.renderJpKeepScroll()" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold">' + (this.state.jpShowDialogueVi ? "Ẩn dịch Việt" : "Hiện dịch Việt") + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="p-4 sm:p-5 space-y-3">' +
              (dlg.lines || []).map(function (ln, lIdx) {
                var shKey = "dlg-" + curLesson.lesson + "-" + lIdx;
                var sh = self.state.jpShadowResults[shKey];
                return (
                  '<div class="p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200/80 space-y-1.5">' +
                    '<div class="flex items-start justify-between gap-3">' +
                      '<div class="flex items-start gap-3">' +
                        '<span class="px-2.5 py-1 rounded-xl bg-indigo-100 text-indigo-800 text-xs font-extrabold shrink-0">' + escJp(ln.speaker) + '</span>' +
                        '<div class="space-y-0.5">' +
                          '<p class="text-sm font-extrabold text-slate-900">' + escJp(ln.jp) + '</p>' +
                          (ln.reading && ln.reading !== ln.jp ? '<p class="text-xs text-indigo-700">' + escJp(ln.reading) + '</p>' : "") +
                          (self.state.jpShowRomaji && ln.romaji ? '<p class="text-[11px] font-mono text-rose-600">' + escJp(ln.romaji) + '</p>' : "") +
                          (self.state.jpShowDialogueVi ? '<p class="text-xs text-slate-600 pt-0.5">' + escJp(ln.vi) + '</p>' : "") +
                        '</div>' +
                      '</div>' +
                      '<div class="flex items-center gap-1 shrink-0">' +
                        '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(ln.reading || ln.jp) + ', 0.92)\' class="w-8 h-8 rounded-xl bg-white border border-slate-200 hover:bg-indigo-600 hover:text-white text-slate-700 text-xs flex items-center justify-center transition"><i class="fa-solid fa-volume-high"></i></button>' +
                        '<button type="button" onclick=\'App.practiceJpShadow(' + JSON.stringify(shKey) + ', ' + JSON.stringify(ln.jp) + ', ' + JSON.stringify(ln.reading || ln.jp) + ')\' class="w-8 h-8 rounded-xl bg-rose-50 border border-rose-200 hover:bg-rose-600 hover:text-white text-rose-600 text-xs flex items-center justify-center transition"><i class="fa-solid fa-microphone"></i></button>' +
                      '</div>' +
                    '</div>' +
                    (sh ? (
                      sh.listening
                        ? '<div class="text-xs font-bold text-rose-600 animate-pulse pl-12">🎙️ Đang nghe bạn đóng vai ' + escJp(ln.speaker) + '...</div>'
                        : '<div class="text-xs font-bold ml-12 px-2.5 py-1 rounded-lg inline-block ' + (sh.passed ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900") + '">Độ khớp ' + sh.score + '% ("' + escJp(sh.spoken) + '")</div>'
                    ) : "") +
                  '</div>'
                );
              }).join("") +
            '</div>' +
            '<div class="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex justify-end">' +
              '<button type="button" onclick="App.setJpLessonStep(\'drills\')" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition">Sang Bước 4: Luyện đặt câu Dũng Mori <i class="fa-solid fa-arrow-right ml-1"></i></button>' +
            '</div>' +
          '</div>';
      } else if (step === "drills") {
        stepHtml =
          '<div class="academic-card overflow-hidden">' +
            '<div class="p-4 sm:p-5 bg-slate-50 border-b border-slate-100">' +
              '<span class="text-[11px] font-extrabold uppercase tracking-wider text-amber-700 block">Bước 4 • Luyện Dịch & Đặt Câu Chuẩn Sách Dũng Mori (Có Đáp Án Gốc)</span>' +
              '<h4 class="text-sm sm:text-base font-display font-extrabold text-slate-900">Dịch các câu sau sang Tiếng Nhật (Chấp nhận gõ Kanji, Hiragana hoặc Romaji)</h4>' +
            '</div>' +
            '<div class="p-4 sm:p-5 space-y-4">' +
              (curLesson.drills || []).map(function (dr, dIdx) {
                var val = self.state.jpDrillInputs[dr.id] || "";
                var checked = Boolean(self.state.jpDrillChecked[dr.id]);
                var showHint = Boolean(self.state.jpDrillHints[dr.id]);
                var ok = self.isJpDrillCorrect(dr, val);
                return (
                  '<div class="p-4 rounded-2xl border-2 ' + (checked ? (ok ? "border-emerald-400 bg-emerald-50/30" : "border-amber-300 bg-amber-50/30") : "border-slate-200/90 bg-slate-50/70") + ' space-y-2.5">' +
                    '<div class="flex flex-wrap items-center justify-between gap-2">' +
                      '<p class="text-xs sm:text-sm font-extrabold text-slate-900">Câu ' + (dIdx + 1) + ': ' + escJp(dr.viPrompt) + '</p>' +
                      '<button type="button" onclick="App.state.jpDrillHints[\'' + dr.id + '\']=!App.state.jpDrillHints[\'' + dr.id + '\'];App.renderJpKeepScroll()" class="text-xs font-bold text-indigo-600 hover:underline"><i class="fa-regular fa-lightbulb mr-1"></i>' + (showHint ? "Ẩn gợi ý" : "Gợi ý khung câu") + '</button>' +
                    '</div>' +
                    (showHint && dr.hint ? '<div class="px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-100 text-xs font-mono text-indigo-900">💡 ' + escJp(dr.hint) + '</div>' : "") +
                    '<div class="flex flex-col sm:flex-row gap-2">' +
                      '<input type="text" value="' + escJp(val) + '" placeholder="Nhập câu tiếng Nhật (Hiragana / Kanji / Romaji)..." oninput="App.state.jpDrillInputs[\'' + dr.id + '\']=this.value" onkeydown="if(event.key===\'Enter\')App.checkJpDrillItem(\'' + dr.id + '\', ' + curLesson.lesson + ')" class="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-indigo-500 focus:outline-none text-xs sm:text-sm font-medium" />' +
                      '<button type="button" onclick="App.checkJpDrillItem(\'' + dr.id + '\', ' + curLesson.lesson + ')" class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shrink-0">Kiểm tra</button>' +
                    '</div>' +
                    (checked ? (
                      '<div class="p-3 rounded-xl bg-white border border-slate-200 space-y-1 text-xs">' +
                        '<div class="flex items-center justify-between gap-2">' +
                          '<span class="font-extrabold ' + (ok ? "text-emerald-700" : "text-amber-800") + '">' + (ok ? "✓ Chính xác tuyệt đối!" : "⚡ Đối chiếu đáp án chuẩn Dũng Mori:") + '</span>' +
                          '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(dr.readingAnswer || dr.jpAnswer) + ', 0.92)\' class="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 font-bold hover:bg-rose-600 hover:text-white transition"><i class="fa-solid fa-volume-high mr-1"></i>Nghe đáp án</button>' +
                        '</div>' +
                        '<p class="text-sm font-extrabold text-slate-900">' + escJp(dr.jpAnswer) + '</p>' +
                        (dr.readingAnswer && dr.readingAnswer !== dr.jpAnswer ? '<p class="text-indigo-700 font-semibold">' + escJp(dr.readingAnswer) + '</p>' : "") +
                        (self.state.jpShowRomaji && dr.romajiAnswer ? '<p class="font-mono text-rose-600">' + escJp(dr.romajiAnswer) + '</p>' : "") +
                        (dr.explain ? '<p class="text-slate-600 pt-0.5">' + escJp(dr.explain) + '</p>' : "") +
                      '</div>'
                    ) : "") +
                  '</div>'
                );
              }).join("") +
            '</div>' +
            '<div class="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex justify-end">' +
              '<button type="button" onclick="App.setJpLessonStep(\'test\')" class="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-extrabold shadow-sm transition"><i class="fa-solid fa-trophy mr-1"></i>Sang Bước 5: Thi Qua Bài <i class="fa-solid fa-arrow-right ml-1"></i></button>' +
            '</div>' +
          '</div>';
      } else {
        var qList = curLesson.quiz || [];
        var isSub = Boolean(this.state.jpLessonQuizSubmitted[curLesson.lesson]);
        stepHtml =
          '<div class="space-y-4">' +
            '<div class="academic-card p-4 sm:p-6 space-y-4">' +
              '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">' +
                '<div>' +
                  '<span class="text-[11px] font-extrabold uppercase tracking-wider text-amber-600 block">BÀI KIỂM TRA QUA BÀI ' + curLesson.lesson + ' (ĐẠT ≥ 80% • +40 XP)</span>' +
                  '<h4 class="text-sm sm:text-base font-display font-extrabold text-slate-900">Sát Hạch Từ Vựng, Chữ Hán & Ngữ Pháp ' + lvl + ' (' + qList.length + ' câu)</h4>' +
                '</div>' +
                (isSub ? (
                  '<button type="button" onclick="App.resetJpLessonQuiz(' + curLesson.lesson + ')" class="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"><i class="fa-solid fa-rotate-left mr-1"></i>Làm lại</button>'
                ) : "") +
              '</div>' +

              '<div class="space-y-3.5">' +
                qList.map(function (q) {
                  var ch = self.state.jpLessonQuizChoices[q.id];
                  var isOk = ch === q.correct;
                  return (
                    '<div class="p-4 rounded-2xl border-2 ' + (isSub ? (isOk ? "border-emerald-400 bg-emerald-50/20" : "border-rose-400 bg-rose-50/20") : "border-slate-200/80 bg-slate-50/70") + ' space-y-2.5">' +
                      '<p class="text-xs sm:text-sm font-extrabold text-slate-900">' + escJp(q.q) + '</p>' +
                      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' +
                        q.options.map(function (opt, oIdx) {
                          var cls = "bg-white border-slate-200 text-slate-700 hover:border-indigo-400";
                          if (!isSub && ch === oIdx) cls = "bg-indigo-600 border-indigo-600 text-white font-bold shadow-sm";
                          else if (isSub) {
                            if (oIdx === q.correct) cls = "bg-emerald-100 border-emerald-500 text-emerald-950 font-bold";
                            else if (oIdx === ch) cls = "bg-rose-100 border-rose-500 text-rose-900 font-semibold";
                          }
                          return '<button type="button" ' + (isSub ? "disabled" : "") + ' onclick="App.state.jpLessonQuizChoices[\'' + q.id + '\']=' + oIdx + ';App.renderJpKeepScroll()" class="text-left px-3.5 py-2.5 rounded-xl border text-xs transition ' + cls + '">' + escJp(opt) + '</button>';
                        }).join("") +
                      '</div>' +
                      (isSub && q.explain ? '<div class="p-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-700"><strong>Giải thích:</strong> ' + escJp(q.explain) + '</div>' : "") +
                    '</div>'
                  );
                }).join("") +
              '</div>' +

              (!isSub ? (
                '<button type="button" onclick="App.submitJpLessonQuiz(' + curLesson.lesson + ')" class="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-md transition"><i class="fa-solid fa-check-double mr-1.5"></i>Nộp Bài Sát Hạch Bài ' + curLesson.lesson + ' (≥ 80%)</button>'
              ) : (curLesson.lesson < maxLessonInLevel ? (
                '<button type="button" onclick="App.selectJpLesson(' + (curLesson.lesson + 1) + ')" class="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-md transition">Học Tiếp Bài ' + (curLesson.lesson + 1) + ' <i class="fa-solid fa-arrow-right ml-1"></i></button>'
              ) : (!isN4 && window.JapaneseN4Data ? (
                '<button type="button" onclick="App.switchJpLevel(\'N4\')" class="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-md transition">🎉 Hoàn thành trọn bộ N5! Chuyển Lên Cấp Độ JLPT N4 (Bài 26) <i class="fa-solid fa-arrow-right ml-1"></i></button>'
              ) : (
                '<button type="button" onclick="App.switchJpSection(\'jlpt\')" class="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold shadow-md transition">🏆 Thử Sức Với Bộ Đề Thi Thử JLPT ' + lvl + ' <i class="fa-solid fa-arrow-right ml-1"></i></button>'
              )))) +
            '</div>' +
          '</div>';
      }

      var cheatSheetHtml = isN4
        ? (
          '<div class="academic-card p-4 space-y-2 bg-gradient-to-br from-white to-indigo-50/50">' +
            '<div class="flex items-center justify-between">' +
              '<span class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 block">CÔNG THỨC CHIA NHANH N4</span>' +
              '<button type="button" onclick="App.switchJpSection(\'kana\')" class="text-[10px] font-extrabold text-rose-600 hover:underline">Xem bảng đầy đủ →</button>' +
            '</div>' +
            '<div class="space-y-1.5 text-[11px]">' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Khả năng (27):</strong> I う→える • II られる</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Ý chí (31):</strong> I う→おう • II よう</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Mệnh lệnh (33):</strong> I う→え • II ろ • Cấm: Vるな</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Điều kiện (35):</strong> う→えば • Aい→ければ</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Bị động (37):</strong> I う→あれる • II られる</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Sai khiến (48):</strong> I う→あせる • II させる</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Tôn kính (49):</strong> お + Vます + になります</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Khiêm nhường (50):</strong> お + Vます + します</div>' +
            '</div>' +
          '</div>'
        )
        : (
          '<div class="academic-card p-4 space-y-2 bg-gradient-to-br from-white to-indigo-50/40">' +
            '<span class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 block">BẢNG NHỚ NHANH 8 TRỢ TỪ N5</span>' +
            '<div class="grid grid-cols-2 gap-1.5 text-[11px]">' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>は (wa):</strong> Chủ đề câu</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>の (no):</strong> Sở hữu (của)</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>を (o):</strong> Tân ngữ hành động</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>に (ni):</strong> Giờ cụ thể / Đích</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>で (de):</strong> Nơi làm / Phương tiện</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>へ (e):</strong> Hướng di chuyển</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>と (to):</strong> Và / Cùng với ai</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>も (mo):</strong> Cũng</div>' +
            '</div>' +
          '</div>'
        );

      return (
        '<div class="space-y-4">' +
          this.renderJpLessonPicker(jp, lessons, curLesson) +

          '<!-- 8 + 4 Main Lesson Grid -->' +
          '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
            '<div class="lg:col-span-8 space-y-4">' +
              '<div class="academic-card p-4 sm:p-5 space-y-3.5">' +
                '<div class="flex flex-wrap items-center justify-between gap-2">' +
                  '<div>' +
                    '<div class="flex flex-wrap items-center gap-2">' +
                      '<span class="px-2.5 py-0.5 rounded-lg ' + (isN4 ? "bg-indigo-600" : "bg-rose-600") + ' text-white font-mono font-extrabold text-xs">JLPT ' + lvl + ' • 第' + curLesson.lesson + '課 (BÀI ' + String(curLesson.lesson).padStart(2, "0") + ')</span>' +
                      (isLessonDone ? '<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">✓ Đã hoàn thành (' + bestScore + '%)</span>' : "") +
                    '</div>' +
                    '<h3 class="text-base sm:text-xl font-display font-extrabold text-slate-900 mt-1">' + escJp(curLesson.title) + '</h3>' +
                  '</div>' +
                '</div>' +

                (curLesson.summary ? (
                  '<div class="p-3 rounded-2xl bg-rose-50/50 border border-rose-100 font-mono text-xs text-slate-800 font-semibold leading-relaxed">' +
                    '<span class="text-rose-700 font-extrabold uppercase mr-1.5">Mẫu câu cốt lõi:</span>' + escJp(curLesson.summary) +
                  '</div>'
                ) : "") +

                '<!-- 6-Step Pipeline -->' +
                '<div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar bg-slate-100 p-1.5 rounded-2xl">' +
                  [
                    { id: "video", lbl: "🎬 Bài giảng (" + (self.getJpDriveLessonVideos(curLesson.lesson).length || (curLesson.videos || []).length) + ")" },
                    { id: "vocab", lbl: "1. Từ vựng (" + (curLesson.vocab || []).length + ")" },
                    { id: "grammar", lbl: "2. Ngữ pháp (" + (curLesson.grammar || []).length + ")" },
                    { id: "dialogue", lbl: isN4 ? "3. Đọc hiểu / Kaiwa" : "3. Hội thoại Kaiwa" },
                    { id: "drills", lbl: "4. Đặt câu (" + (curLesson.drills || []).length + ")" },
                    { id: "test", lbl: "🏆 5. Thi qua bài" }
                  ].map(function (st) {
                    var act = step === st.id;
                    return '<button type="button" onclick="App.setJpLessonStep(\'' + st.id + '\')" class="flex-1 min-w-fit px-3 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition ' + (act ? "bg-white text-rose-700 shadow-sm" : "text-slate-600 hover:text-slate-900") + '">' + st.lbl + '</button>';
                  }).join("") +
                '</div>' +
              '</div>' +

              stepHtml +
            '</div>' +

            '<!-- Right Sticky Quick-Jump & Level Cheat-Sheet -->' +
            '<aside class="lg:col-span-4 space-y-4 lg:sticky lg:top-20">' +
              cheatSheetHtml +
            '</aside>' +
          '</div>' +
        '</div>'
      );
    },

    // ========================================================================
    // MODULE 3: SỔ TAY CHỮ HÁN N5 & N4 (KANJI MASTER • ÂM HÁN VIỆT)
    // ========================================================================
    getAllKanjiItems(levelOverride) {
      var data = levelOverride === "N4"
        ? window.JapaneseN4Data
        : (levelOverride === "N5" ? window.JapaneseN5Data : this.getActiveJpData());
      var chapters = (data && data.kanjiChapters) || [];
      var all = [];
      chapters.forEach(function (ch) {
        (ch.items || []).forEach(function (it) {
          all.push(Object.assign({}, it, { chapter: ch.chapter, chapterTitle: ch.title }));
        });
      });
      return all;
    },

    getMasteredKanjiCountForLevel(levelOverride) {
      var items = this.getAllKanjiItems(levelOverride);
      var map = this.state.jpMasteredKanji || {};
      return items.filter(function (k) { return Boolean(map[k.kanji]); }).length;
    },

    toggleMasteredKanji(kanjiChar) {
      this.ensureJpState();
      this.state.jpMasteredKanji[kanjiChar] = !this.state.jpMasteredKanji[kanjiChar];
      if (this.state.jpMasteredKanji[kanjiChar]) {
        window.AudioEngine?.playTone?.("success");
        this.awardXpOnce?.("jp_kanji:" + kanjiChar, 3);
      }
      this.saveJpProgress();
      this.renderJpKeepScroll();
    },

    generateNextKanjiQuizQ() {
      var all = this.getAllKanjiItems();
      if (all.length < 4) return;
      var picked = all[Math.floor(Math.random() * all.length)];
      var askReading = Math.random() >= 0.5 && Array.isArray(picked.examples) && picked.examples.length > 0;

      if (askReading) {
        var ex = picked.examples[0];
        var distEx = this.shuffleArray(
          all.filter(function (x) { return x.kanji !== picked.kanji && x.examples && x.examples[0]; })
             .map(function (x) { return x.examples[0].reading + " (" + x.examples[0].meaning + ")"; })
        ).slice(0, 3);
        var ansText = ex.reading + " (" + ex.meaning + ")";
        var opts = this.shuffleArray([ansText, ...distEx]);
        this.state.jpKanjiQuizQ = {
          promptBadge: "Cách đọc & Nghĩa từ ghép " + this.getActiveJpLevel(),
          bigDisplay: ex.word,
          speakText: ex.reading,
          correctText: ansText,
          options: opts,
          explain: ex.word + " (" + picked.hanViet + ") đọc là「" + ex.reading + "」— nghĩa: " + ex.meaning
        };
      } else {
        var ansHv = picked.hanViet + " — " + picked.meaning;
        var distHv = this.shuffleArray(
          all.filter(function (x) { return x.kanji !== picked.kanji; })
             .map(function (x) { return x.hanViet + " — " + x.meaning; })
        ).slice(0, 3);
        var optsHv = this.shuffleArray([ansHv, ...distHv]);
        this.state.jpKanjiQuizQ = {
          promptBadge: "Âm Hán Việt & Ý nghĩa Chữ Hán " + this.getActiveJpLevel(),
          bigDisplay: picked.kanji,
          speakText: picked.kanji,
          correctText: ansHv,
          options: optsHv,
          explain: "Chữ「" + picked.kanji + "」có Âm Hán Việt là【" + picked.hanViet + "】(" + picked.meaning + ")."
        };
      }
      this.state.jpKanjiQuizFeedback = null;
    },

    answerKanjiQuiz(chosenText) {
      var q = this.state.jpKanjiQuizQ;
      if (!q) return;
      window.AudioEngine?.speakJapanese?.(q.speakText, 0.95);
      if (chosenText === q.correctText) {
        this.state.jpKanjiQuizCombo += 1;
        window.AudioEngine?.playTone?.("success");
        this.awardDailyCappedXp?.("jp_kanji_quiz", 5, 10);
        this.generateNextKanjiQuizQ();
      } else {
        this.state.jpKanjiQuizCombo = 0;
        window.AudioEngine?.playTone?.("error");
        this.state.jpKanjiQuizFeedback = q.explain;
      }
      this.renderJpKeepScroll();
    },

    renderJpKanjiWorkspace() {
      var lvl = this.getActiveJpLevel();
      var jp = this.getActiveJpData();
      var chapters = (jp && jp.kanjiChapters) || [];
      var allKanji = this.getAllKanjiItems();
      if (!allKanji.length) {
        return '<div class="academic-card p-8 text-center text-xs text-slate-500">Đang nạp Sách Chữ Hán ' + lvl + ' Dũng Mori...</div>';
      }
      var self = this;
      var masteredCount = this.getMasteredKanjiCountForLevel(lvl);
      var search = String(this.state.jpKanjiSearch || "").trim().toLowerCase();

      if (this.state.jpKanjiChapter !== 0 && !chapters.some(function (c) { return c.chapter === self.state.jpKanjiChapter; })) {
        this.state.jpKanjiChapter = chapters[0].chapter;
      }

      var visible = search
        ? allKanji.filter(function (k) {
            return (
              String(k.kanji || "").toLowerCase().indexOf(search) !== -1 ||
              String(k.hanViet || "").toLowerCase().indexOf(search) !== -1 ||
              String(k.meaning || "").toLowerCase().indexOf(search) !== -1 ||
              String(k.kunyomi || "").toLowerCase().indexOf(search) !== -1 ||
              String(k.onyomi || "").toLowerCase().indexOf(search) !== -1
            );
          })
        : (this.state.jpKanjiChapter === 0
            ? allKanji
            : allKanji.filter(function (k) { return k.chapter === self.state.jpKanjiChapter; }));

      var selected = visible.find(function (k) { return k.id === self.state.jpSelectedKanjiId; })
        || allKanji.find(function (k) { return k.id === self.state.jpSelectedKanjiId; })
        || visible[0]
        || allKanji[0];

      if (this.state.jpKanjiQuizActive) {
        if (!this.state.jpKanjiQuizQ) this.generateNextKanjiQuizQ();
        var kq = this.state.jpKanjiQuizQ;
        return (
          '<div class="academic-card p-6 sm:p-8 max-w-2xl mx-auto text-center space-y-5">' +
            '<div class="flex items-center justify-between">' +
              '<button type="button" onclick="App.state.jpKanjiQuizActive=false;App.renderJpKeepScroll()" class="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"><i class="fa-solid fa-arrow-left mr-1"></i>Quay lại Sổ tay Kanji ' + lvl + '</button>' +
              '<span class="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-mono text-xs font-extrabold">🔥 Chuỗi thắng: ' + this.state.jpKanjiQuizCombo + '</span>' +
            '</div>' +
            '<div class="py-4 space-y-2">' +
              '<span class="text-xs font-extrabold uppercase tracking-wider text-rose-600 block">' + escJp(kq.promptBadge) + '</span>' +
              '<div class="text-6xl sm:text-7xl font-black text-slate-900">' + escJp(kq.bigDisplay) + '</div>' +
            '</div>' +
            (this.state.jpKanjiQuizFeedback ? '<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">' + escJp(this.state.jpKanjiQuizFeedback) + '</div>' : "") +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
              kq.options.map(function (opt) {
                var safeOpt = String(opt).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
                return '<button type="button" onclick="App.answerKanjiQuiz(\'' + safeOpt + '\')" class="p-3.5 rounded-2xl bg-white hover:bg-rose-50 border-2 border-slate-200 hover:border-rose-400 text-xs sm:text-sm font-extrabold text-slate-800 transition">' + escJp(opt) + '</button>';
              }).join("") +
            '</div>' +
          '</div>'
        );
      }

      var isSelMastered = Boolean(this.state.jpMasteredKanji[selected.kanji]);

      return (
        '<div class="space-y-4">' +
          '<div class="academic-card p-4 sm:p-5 space-y-3.5">' +
            '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
              '<div>' +
                '<span class="text-[11px] font-extrabold uppercase tracking-wider text-rose-600 block">SÁCH CHỮ HÁN ' + lvl + ' DŨNG MORI • ' + chapters.length + ' BÀI (' + allKanji.length + ' CHỮ HÁN)</span>' +
                '<h3 class="text-base font-display font-extrabold text-slate-900">Đã thuộc lòng: ' + masteredCount + ' / ' + allKanji.length + ' Chữ Hán ' + lvl + '</h3>' +
              '</div>' +
              '<div class="flex flex-wrap items-center gap-2">' +
                '<input type="text" value="' + escJp(this.state.jpKanjiSearch) + '" placeholder="Tìm Kanji, Hán Việt (vd: ĐỘNG, NGHIỆM)..." oninput="App.state.jpKanjiSearch=this.value;App.renderJpKeepScroll()" class="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-rose-500 focus:outline-none text-xs w-56" />' +
                '<button type="button" onclick="App.state.jpKanjiQuizActive=true;App.generateNextKanjiQuizQ();App.renderJpKeepScroll()" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-sm transition"><i class="fa-solid fa-bolt mr-1"></i>Phản xạ Hán Việt ' + lvl + '</button>' +
              '</div>' +
            '</div>' +

            '<div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">' +
              '<button type="button" onclick="App.state.jpKanjiChapter=0;App.state.jpKanjiSearch=\'\';App.renderJpKeepScroll()" class="px-3 py-1.5 rounded-xl border text-xs font-bold shrink-0 ' + (!search && this.state.jpKanjiChapter === 0 ? "bg-slate-900 border-slate-900 text-white" : "bg-white border-slate-200 text-slate-600") + '">Tất cả (' + allKanji.length + ')</button>' +
              chapters.map(function (ch) {
                var act = !search && self.state.jpKanjiChapter === ch.chapter;
                return '<button type="button" onclick="App.state.jpKanjiChapter=' + ch.chapter + ';App.state.jpKanjiSearch=\'\';App.renderJpKeepScroll()" class="px-3 py-1.5 rounded-xl border text-xs font-bold shrink-0 transition ' + (act ? "bg-rose-600 border-rose-600 text-white shadow-sm" : "bg-white border-slate-200 text-slate-600 hover:border-rose-300") + '">Bài ' + String(ch.chapter).padStart(2, "0") + '</button>';
              }).join("") +
            '</div>' +
          '</div>' +

          '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
            '<div class="lg:col-span-7 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5">' +
              visible.map(function (k) {
                var isCur = k.id === selected.id;
                var isM = Boolean(self.state.jpMasteredKanji[k.kanji]);
                return (
                  '<button type="button" onclick="App.state.jpSelectedKanjiId=\'' + k.id + '\';AudioEngine.speakJapanese(\'' + k.kanji + '\', 0.9);App.renderJpKeepScroll()" ' +
                    'class="p-3 rounded-2xl border text-center transition relative flex flex-col items-center justify-center gap-1 ' +
                    (isCur ? "bg-slate-900 border-slate-900 text-white shadow-md -translate-y-0.5" : (isM ? "bg-emerald-50/70 border-emerald-300 text-slate-900" : "bg-white hover:border-rose-300 border-slate-200 text-slate-900")) + '">' +
                    (isM ? '<i class="fa-solid fa-circle-check text-[10px] text-emerald-500 absolute top-1.5 right-1.5"></i>' : "") +
                    '<span class="text-3xl font-black leading-none py-1">' + escJp(k.kanji) + '</span>' +
                    '<span class="text-[10px] font-extrabold uppercase tracking-wide ' + (isCur ? "text-amber-300" : "text-rose-600") + '">' + escJp(k.hanViet) + '</span>' +
                    '<span class="text-[10px] truncate max-w-full ' + (isCur ? "text-slate-300" : "text-slate-500") + '">' + escJp(k.meaning) + '</span>' +
                  '</button>'
                );
              }).join("") +
            '</div>' +

            '<!-- Right Sticky Kanji Inspector -->' +
            '<aside class="lg:col-span-5 lg:sticky lg:top-20 academic-card overflow-hidden border-2 border-rose-100">' +
              '<div class="p-5 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between gap-4">' +
                '<div class="flex items-center gap-4">' +
                  '<div class="w-20 h-20 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-5xl font-black text-white shadow-inner">' +
                    escJp(selected.kanji) +
                  '</div>' +
                  '<div class="space-y-1">' +
                    '<span class="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold uppercase">' + escJp(selected.hanViet) + '</span>' +
                    '<h4 class="text-base font-display font-extrabold text-white">' + escJp(selected.meaning) + '</h4>' +
                    '<p class="text-[11px] text-slate-300">JLPT ' + lvl + ' • Bài ' + selected.chapter + '</p>' +
                  '</div>' +
                '</div>' +
                '<button type="button" onclick="App.toggleMasteredKanji(\'' + selected.kanji + '\')" class="px-3 py-2 rounded-xl text-xs font-extrabold transition ' + (isSelMastered ? "bg-emerald-500 text-white" : "bg-white/15 hover:bg-white/25 text-white") + '">' +
                  (isSelMastered ? "✓ Đã thuộc" : "Đánh dấu thuộc") +
                '</button>' +
              '</div>' +

              '<div class="p-5 space-y-4 text-xs">' +
                '<div class="grid grid-cols-2 gap-2.5">' +
                  '<div class="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100"><span class="text-[10px] font-extrabold uppercase text-indigo-700 block">Âm Kun (訓読み - Thuần Nhật)</span><span class="text-sm font-extrabold text-slate-900 mt-0.5 block">' + escJp(selected.kunyomi || "—") + '</span></div>' +
                  '<div class="p-3 rounded-xl bg-rose-50/70 border border-rose-100"><span class="text-[10px] font-extrabold uppercase text-rose-700 block">Âm On (音読み - Ghép Hán)</span><span class="text-sm font-extrabold text-slate-900 mt-0.5 block">' + escJp(selected.onyomi || "—") + '</span></div>' +
                '</div>' +

                (selected.tip ? '<div class="p-3 rounded-xl bg-amber-50/70 border border-amber-200/70 text-amber-950"><strong>💡 Mẹo ghi nhớ:</strong> ' + escJp(selected.tip) + '</div>' : "") +

                '<div class="space-y-2">' +
                  '<span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block">Từ vựng ghép thực tế thường thi JLPT ' + lvl + ':</span>' +
                  (selected.examples || []).map(function (ex) {
                    return (
                      '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">' +
                        '<div>' +
                          '<span class="text-sm font-extrabold text-slate-900 mr-2">' + escJp(ex.word) + '</span>' +
                          '<span class="text-xs font-bold text-indigo-700">（' + escJp(ex.reading) + '）</span>' +
                          '<p class="text-xs text-slate-600 mt-0.5">' + escJp(ex.meaning) + '</p>' +
                        '</div>' +
                        '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(ex.reading || ex.word) + ', 0.92)\' class="w-8 h-8 rounded-xl bg-white hover:bg-rose-600 border border-slate-200 text-slate-700 hover:text-white flex items-center justify-center transition"><i class="fa-solid fa-volume-high"></i></button>' +
                      '</div>'
                    );
                  }).join("") +
                '</div>' +
              '</div>' +
            '</aside>' +
          '</div>' +
        '</div>'
      );
    },

    // ========================================================================
    // MODULE 4: PHÒNG THI THỬ JLPT N5 & N4 (ĐỀ CHÍNH THỨC DŨNG MORI)
    // ========================================================================
    selectJpMockExam(examId) {
      this.ensureJpState();
      this.stopJpExamTimer();
      this.state.activeJpExamId = examId;
      var jp = this.getActiveJpData();
      var ex = (jp?.mockExams || []).find(function (e) { return e.id === examId; });
      this.state.jpExamTimeLeft = ((ex && ex.durationMinutes) || 50) * 60;
      this.state.jpExamFilter = "ALL";
      this.renderJpKeepScroll();
    },

    toggleJpExamTimer() {
      var self = this;
      if (this.state.jpExamTimerRunning) {
        this.stopJpExamTimer();
        this.renderJpKeepScroll();
        return;
      }
      this.state.jpExamTimerRunning = true;
      this._jpTimerHandle = setInterval(function () {
        if (self.state.jpExamTimeLeft <= 1) {
          self.stopJpExamTimer();
          self.submitJpMockExam();
          return;
        }
        self.state.jpExamTimeLeft -= 1;
        var el = document.getElementById("jpExamTimerDisplay");
        if (el) {
          var m = String(Math.floor(self.state.jpExamTimeLeft / 60)).padStart(2, "0");
          var s = String(self.state.jpExamTimeLeft % 60).padStart(2, "0");
          el.textContent = m + ":" + s;
        }
      }, 1000);
      this.renderJpKeepScroll();
    },

    stopJpExamTimer() {
      if (this._jpTimerHandle) clearInterval(this._jpTimerHandle);
      this._jpTimerHandle = null;
      if (this.state) this.state.jpExamTimerRunning = false;
    },

    submitJpMockExam() {
      this.stopJpExamTimer();
      var lvl = this.getActiveJpLevel();
      var isN4 = lvl === "N4";
      var jp = this.getActiveJpData();
      var exams = (jp && jp.mockExams) || [];
      var exam = exams.find(function (e) { return e.id === window.App.state.activeJpExamId; }) || exams[0];
      if (!exam) return;
      var self = this;
      var correct = 0;
      (exam.questions || []).forEach(function (q) {
        var ch = self.state.jpExamChoices[q.id];
        if (ch === q.correct) {
          correct++;
        } else {
          self.recordMistake?.({
            id: "jp_exam_" + exam.id + ":" + q.id,
            source: isN4 ? "japanese_n4" : "japanese_n5",
            sourceLabel: "Thi Thử JLPT " + lvl,
            category: q.passage ? "reading" : "mcq",
            categoryLabel: q.passage ? ("Đọc hiểu JLPT " + lvl) : ("Từ vựng – Ngữ pháp JLPT " + lvl),
            unitBadge: exam.title,
            question: q.q,
            context: q.passage || "",
            options: q.options,
            correctIndex: q.correct,
            userWrongAnswer: ch !== undefined ? q.options[ch] : "(Bỏ trống)",
            explanation: q.explain || ""
          });
        }
      });

      var total = exam.questions.length || 1;
      var pct = Math.round((correct / total) * 100);
      this.state.jpExamSubmitted[exam.id] = true;
      if (pct > (this.state.jpMockBestScores[exam.id] || 0)) {
        this.state.jpMockBestScores[exam.id] = pct;
      }
      if (pct >= (exam.passPercent || 70)) {
        this.awardXpOnce?.("jp_mock_pass:" + exam.id, 60);
        window.AudioEngine?.playTone?.("success");
        this.toast("🏆 ĐỖ ĐỀ THI THỬ JLPT " + lvl + "! Đạt <strong>" + pct + "% (" + correct + "/" + total + ")</strong> • +60 XP!", "success");
      } else {
        window.AudioEngine?.playTone?.("error");
        this.toast("Kết quả: <strong>" + pct + "% (" + correct + "/" + total + ")</strong>. Các câu sai đã được lưu vào Sổ Tay Câu Sai để ôn tập!", "error");
      }
      this.saveJpProgress();
      this.render();
    },

    resetJpMockExam(examId) {
      var jp = this.getActiveJpData();
      var exam = (jp?.mockExams || []).find(function (e) { return e.id === examId; });
      if (!exam) return;
      this.stopJpExamTimer();
      var self = this;
      (exam.questions || []).forEach(function (q) { delete self.state.jpExamChoices[q.id]; });
      this.state.jpExamSubmitted[examId] = false;
      this.state.jpExamTimeLeft = (exam.durationMinutes || 50) * 60;
      this.state.jpExamFilter = "ALL";
      this.renderJpKeepScroll();
    },

    // ========================================================================
    // MODULE 4B: LUYỆN ĐỀ THEO KỸ NĂNG JLPT N4 (37 ĐỀ • CHẤM NGAY TỪNG CÂU)
    // ========================================================================
    findJpPracticeTest(testId) {
      var P = window.JapaneseN4Practice;
      if (!P) return null;
      for (var i = 0; i < P.groups.length; i++) {
        var g = P.groups[i];
        for (var j = 0; j < g.tests.length; j++) {
          if (g.tests[j].id === testId) return { group: g, test: g.tests[j], index: j };
        }
      }
      return null;
    },

    setJpExamMode(mode) {
      this.ensureJpState();
      this.stopJpExamTimer();
      this.state.jpExamMode = mode;
      this.renderJpKeepScroll();
    },

    openJpPracticeTest(testId) {
      this.ensureJpState();
      this.state.jpPracticeTestId = testId || "";
      this.state.jpActiveVideoUrl = "";
      this.state.jpActiveMediaId = "";
      this.render();
      if (typeof window !== "undefined" && typeof window.scrollTo === "function") window.scrollTo({ top: 0, behavior: "instant" });
    },

    answerJpPractice(testId, qIdx, optIdx) {
      this.ensureJpState();
      var hit = this.findJpPracticeTest(testId);
      if (!hit) return;
      var q = hit.test.questions[qIdx];
      if (!q) return;
      var map = this.state.jpPracticeChoices[testId] = this.state.jpPracticeChoices[testId] || {};
      if (map[q.id] !== undefined) return;
      map[q.id] = optIdx;
      var ok = optIdx === q.correct;
      window.AudioEngine?.playTone?.(ok ? "success" : "error");
      if (!ok) {
        this.recordMistake?.({
          id: "jp_prac:" + q.id,
          source: "japanese_n4",
          sourceLabel: "Luyện đề JLPT N4",
          category: "mcq",
          categoryLabel: hit.group.title,
          unitBadge: hit.group.title + " · " + hit.test.title,
          question: (q.instr ? "【" + q.instr + "】 " : "") + q.q,
          options: q.options,
          correctIndex: q.correct,
          userWrongAnswer: q.options[optIdx],
          explanation: "Đáp án đúng: " + q.options[q.correct]
        });
      }
      var answered = Object.keys(map).length;
      if (answered === hit.test.questions.length) {
        var right = hit.test.questions.filter(function (x) { return map[x.id] === x.correct; }).length;
        var pct = Math.round((right / hit.test.questions.length) * 100);
        if (pct > (this.state.jpMockBestScores[testId] || 0)) this.state.jpMockBestScores[testId] = pct;
        if (pct >= 80) this.awardXpOnce?.("jp_prac_pass:" + testId, 20);
        this.toast((pct >= 80 ? "🎉 " : "") + "Hoàn thành " + hit.group.title + " · " + hit.test.title + ": <strong>" + right + "/" + hit.test.questions.length + " (" + pct + "%)</strong>" + (pct >= 80 ? " • +20 XP" : " — câu sai đã lưu vào Ôn Tập Câu Sai"), pct >= 80 ? "success" : "info");
        this.saveJpProgress();
      }
      this.renderJpKeepScroll();
    },

    resetJpPractice(testId) {
      this.ensureJpState();
      delete this.state.jpPracticeChoices[testId];
      this.renderJpKeepScroll();
    },

    renderJpPracticeWorkspace() {
      var self = this;
      var P = window.JapaneseN4Practice;
      if (!P) return '<div class="academic-card p-8 text-center text-xs text-slate-500">Chưa có dữ liệu luyện đề.</div>';
      var active = this.state.jpPracticeTestId ? this.findJpPracticeTest(this.state.jpPracticeTestId) : null;

      if (!active) {
        return (
          '<div class="space-y-4">' +
            P.groups.map(function (g) {
              var qCount = g.tests.reduce(function (s, t) { return s + t.questions.length; }, 0);
              var doneTests = g.tests.filter(function (t) { return self.state.jpMockBestScores[t.id]; }).length;
              return (
                '<div class="academic-card p-4 sm:p-5 space-y-3">' +
                  '<div class="flex items-center gap-3">' +
                    '<span class="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0"><i class="fa-solid ' + g.icon + '"></i></span>' +
                    '<div class="flex-1 min-w-0">' +
                      '<h4 class="text-sm sm:text-base font-display font-extrabold text-slate-900">' + escJp(g.title) + '</h4>' +
                      '<p class="text-[11px] text-slate-500">' + escJp(g.desc) + ' · ' + g.tests.length + ' đề · ' + qCount + ' câu</p>' +
                    '</div>' +
                    '<span class="text-[11px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">' + doneTests + '/' + g.tests.length + '</span>' +
                  '</div>' +
                  '<div class="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2">' +
                    g.tests.map(function (t) {
                      var best = self.state.jpMockBestScores[t.id];
                      var cls = best >= 80 ? "border-emerald-300 bg-emerald-50 text-emerald-800" : (best ? "border-amber-300 bg-amber-50 text-amber-900" : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300");
                      return (
                        '<button type="button" onclick="App.openJpPracticeTest(\'' + t.id + '\')" class="px-2 py-2.5 rounded-xl border text-center transition ' + cls + '">' +
                          '<span class="block text-xs font-extrabold">' + escJp(t.title) + '</span>' +
                          '<span class="block text-[10px] font-mono ' + (best ? "" : "text-slate-400") + '">' + (best ? best + "%" : t.questions.length + " câu") + '</span>' +
                        '</button>'
                      );
                    }).join("") +
                  '</div>' +
                '</div>'
              );
            }).join("") +
          '</div>'
        );
      }

      var g = active.group, t = active.test;
      var map = this.state.jpPracticeChoices[t.id] || {};
      var answered = t.questions.filter(function (q) { return map[q.id] !== undefined; }).length;
      var right = t.questions.filter(function (q) { return map[q.id] === q.correct; }).length;
      var done = answered === t.questions.length;
      var pct = Math.round((right / Math.max(1, t.questions.length)) * 100);
      var nextT = g.tests[active.index + 1];
      var lastPart = null;

      var body = t.questions.map(function (q, qi) {
        var head = "";
        if (q.part !== lastPart || (qi > 0 && q.instr !== t.questions[qi - 1].instr)) {
          head = '<div class="pt-2"><span class="inline-block px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold">' + (q.part ? "問題 " + q.part + " · " : "") + escJp(q.instr) + '</span></div>';
          lastPart = q.part;
        }
        var ch = map[q.id];
        var isAns = ch !== undefined;
        return head + (
          '<div class="p-4 rounded-2xl border-2 space-y-3 ' + (!isAns ? "border-slate-200/80 bg-white" : (ch === q.correct ? "border-emerald-300 bg-emerald-50/30" : "border-rose-300 bg-rose-50/30")) + '">' +
            '<div class="flex items-start gap-2.5">' +
              '<span class="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 text-xs font-mono font-extrabold flex items-center justify-center shrink-0">' + (qi + 1) + '</span>' +
              '<p class="flex-1 text-sm sm:text-[15px] font-bold text-slate-900 leading-relaxed">' + escJp(q.q) + '</p>' +
              '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(q.q.replace(/（　　）/g, "")) + ', 0.9)\' class="w-7 h-7 rounded-lg border border-slate-200 text-slate-500 hover:text-indigo-600 text-xs flex items-center justify-center shrink-0" title="Nghe câu"><i class="fa-solid fa-volume-high"></i></button>' +
            '</div>' +
            '<div class="grid grid-cols-2 gap-2 sm:pl-9">' +
              q.options.map(function (opt, oi) {
                var cls = "bg-white border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 text-slate-800";
                if (isAns) {
                  if (oi === q.correct) cls = "bg-emerald-100 border-emerald-500 text-emerald-900 font-bold";
                  else if (oi === ch) cls = "bg-rose-100 border-rose-400 text-rose-800 line-through";
                  else cls = "bg-white border-slate-200 text-slate-400";
                }
                return '<button type="button" ' + (isAns ? "disabled" : "") + ' onclick="App.answerJpPractice(\'' + t.id + '\',' + qi + ',' + oi + ')" class="px-3 py-2.5 rounded-xl border text-left text-sm transition ' + cls + '"><span class="text-[11px] font-mono text-slate-400 mr-1.5">' + (oi + 1) + '</span>' + escJp(opt) + '</button>';
              }).join("") +
            '</div>' +
          '</div>'
        );
      }).join("");

      return (
        '<div class="space-y-4">' +
          '<div class="academic-card p-3 sm:p-4 flex flex-wrap items-center gap-3 lg:sticky lg:top-16 z-10">' +
            '<button type="button" onclick="App.openJpPracticeTest(\'\')" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"><i class="fa-solid fa-arrow-left mr-1"></i>Danh sách đề</button>' +
            '<div class="flex-1 min-w-0">' +
              '<p class="text-[11px] font-semibold text-slate-500">' + escJp(g.title) + '</p>' +
              '<p class="text-sm font-display font-extrabold text-slate-900">' + escJp(t.title) + ' · ' + t.questions.length + ' câu</p>' +
            '</div>' +
            '<div class="text-right">' +
              '<p class="text-[11px] text-slate-500">Đã làm ' + answered + '/' + t.questions.length + '</p>' +
              '<p class="text-sm font-mono font-extrabold ' + (right === answered ? "text-emerald-600" : "text-slate-900") + '">✓ ' + right + ' đúng</p>' +
            '</div>' +
            (t.driveId ? '<button type="button" onclick=\'App.openJpDriveMedia(' + JSON.stringify(t.driveId) + ', ' + JSON.stringify(g.title + " · " + t.title) + ', "pdf")\' class="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-600"><i class="fa-solid fa-file-pdf text-rose-500 mr-1"></i>PDF gốc</button>' : "") +
            '<div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-indigo-500" style="width:' + Math.round(answered / t.questions.length * 100) + '%"></div></div>' +
          '</div>' +
          this.renderJpActiveCinemaBox() +
          '<div class="academic-card p-4 sm:p-5 space-y-3">' + body + '</div>' +
          (done ? (
            '<div class="academic-card p-5 flex flex-wrap items-center justify-between gap-3 border-2 ' + (pct >= 80 ? "border-emerald-400 bg-emerald-50/40" : "border-amber-300 bg-amber-50/40") + '">' +
              '<div><p class="text-xs font-bold ' + (pct >= 80 ? "text-emerald-700" : "text-amber-800") + '">' + (pct >= 80 ? "🎉 Xuất sắc!" : "Cố lên — ôn lại câu sai trong mục Ôn Tập Câu Sai") + '</p>' +
              '<p class="text-lg font-display font-extrabold text-slate-900">' + right + '/' + t.questions.length + ' câu đúng (' + pct + '%)</p></div>' +
              '<div class="flex gap-2">' +
                '<button type="button" onclick="App.resetJpPractice(\'' + t.id + '\')" class="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700"><i class="fa-solid fa-rotate-left mr-1"></i>Làm lại</button>' +
                (nextT ? '<button type="button" onclick="App.openJpPracticeTest(\'' + nextT.id + '\')" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">' + escJp(nextT.title) + ' <i class="fa-solid fa-arrow-right ml-1"></i></button>' : "") +
              '</div>' +
            '</div>'
          ) : "") +
        '</div>'
      );
    },

    renderJpMockExamWorkspace() {
      if (this.getActiveJpLevel() === "N4" && window.JapaneseN4Practice) {
        var nP = window.JapaneseN4Practice.groups.reduce(function (s, g) { return s + g.tests.length; }, 0);
        var mode = this.state.jpExamMode === "PRACTICE" ? "PRACTICE" : "MOCK";
        var switcher =
          '<div class="inline-flex rounded-2xl bg-slate-100 p-1 gap-1">' +
            '<button type="button" onclick="App.setJpExamMode(\'MOCK\')" class="px-4 py-2 rounded-xl text-xs font-extrabold transition ' + (mode === "MOCK" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-900") + '">🏆 Đề thi thử tổng hợp</button>' +
            '<button type="button" onclick="App.setJpExamMode(\'PRACTICE\')" class="px-4 py-2 rounded-xl text-xs font-extrabold transition ' + (mode === "PRACTICE" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-900") + '">✍️ Luyện đề theo kỹ năng (' + nP + ' đề)</button>' +
          '</div>';
        if (mode === "PRACTICE") {
          return '<div class="space-y-4">' + switcher + this.renderJpPracticeWorkspace() + '</div>';
        }
        return '<div class="space-y-4">' + switcher + this.renderJpMockExamCore() + '</div>';
      }
      return this.renderJpMockExamCore();
    },

    renderJpMockExamCore() {
      var lvl = this.getActiveJpLevel();
      var jp = this.getActiveJpData();
      var exams = (jp && jp.mockExams) || [];
      if (!exams.length) {
        return '<div class="academic-card p-8 text-center text-xs text-slate-500">Đang nạp bộ Đề thi thử JLPT ' + lvl + ' Dũng Mori...</div>';
      }
      var self = this;
      var exam = exams.find(function (e) { return e.id === self.state.activeJpExamId; }) || exams[0];
      this.state.activeJpExamId = exam.id;
      var isSub = Boolean(this.state.jpExamSubmitted[exam.id]);
      var qs = exam.questions || [];
      var answered = qs.filter(function (q) { return self.state.jpExamChoices[q.id] !== undefined; }).length;
      var correct = qs.filter(function (q) { return self.state.jpExamChoices[q.id] === q.correct; }).length;
      var pct = qs.length ? Math.round((correct / qs.length) * 100) : 0;
      var passed = pct >= (exam.passPercent || 70);

      var mins = String(Math.floor(this.state.jpExamTimeLeft / 60)).padStart(2, "0");
      var secs = String(this.state.jpExamTimeLeft % 60).padStart(2, "0");

      var visibleQs = (isSub && this.state.jpExamFilter === "WRONG")
        ? qs.filter(function (q) { return self.state.jpExamChoices[q.id] !== q.correct; })
        : qs;
      var sections = [...new Set(visibleQs.map(function (q) { return q.section; }))];

      var dm = this.getActiveJpDriveMedia();
      var dmE = dm && dm.exams && dm.exams[exam.id];
      var examMediaHtml = "";
      if (dmE && ((dmE.docs || []).length || (dmE.audio || []).length)) {
        examMediaHtml =
          '<div class="academic-card p-4 sm:p-5 space-y-3">' +
            '<div>' +
              '<span class="text-[11px] font-extrabold uppercase tracking-wider text-rose-600 block">ĐỀ GỐC & BÀI NGHE (聴解) TỪ GOOGLE DRIVE</span>' +
              '<h4 class="text-sm font-display font-extrabold text-slate-900">' + (dmE.docs || []).length + ' file PDF đề/đáp án • ' + (dmE.audio || []).length + ' bài nghe</h4>' +
            '</div>' +
            this.renderJpActiveCinemaBox() +
            ((dmE.docs || []).length ? '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' + dmE.docs.map(function (d) { return self.renderJpMediaButton(d, "pdf", ""); }).join("") + '</div>' : "") +
            ((dmE.audio || []).length ? '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' + dmE.audio.map(function (a, i) { return self.renderJpMediaButton(a, "audio", "BÀI NGHE " + (i + 1)); }).join("") + '</div>' : "") +
          '</div>';
      }

      return (
        '<div class="space-y-5">' +
          '<!-- Exam Selector Cards -->' +
          '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">' +
            exams.map(function (ex) {
              var act = ex.id === exam.id;
              var best = self.state.jpMockBestScores[ex.id] || 0;
              return (
                '<button type="button" onclick="App.selectJpMockExam(\'' + ex.id + '\')" class="p-4 rounded-2xl border text-left transition space-y-1.5 ' + (act ? "bg-slate-900 border-slate-900 text-white shadow-md" : "bg-white border-slate-200 hover:border-rose-300 text-slate-800") + '">' +
                  '<div class="flex items-center justify-between">' +
                    '<span class="text-[10px] font-mono font-extrabold uppercase ' + (act ? "text-amber-300" : "text-rose-600") + '">' + (ex.questions || []).length + ' câu • ' + (ex.durationMinutes || 50) + ' phút</span>' +
                    (best ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-mono font-extrabold bg-emerald-500 text-white">Kỷ lục ' + best + '%</span>' : "") +
                  '</div>' +
                  '<p class="text-xs sm:text-sm font-display font-extrabold">' + escJp(ex.title) + '</p>' +
                '</button>'
              );
            }).join("") +
          '</div>' +

          examMediaHtml +

          (isSub ? (
            '<div class="academic-card p-5 border-2 ' + (passed ? "border-emerald-500 bg-emerald-50/40" : "border-rose-400 bg-rose-50/40") + ' flex flex-wrap items-center justify-between gap-4">' +
              '<div class="flex items-center gap-4">' +
                '<div class="w-16 h-16 rounded-2xl ' + (passed ? "bg-emerald-600" : "bg-rose-600") + ' text-white flex flex-col items-center justify-center font-mono font-black">' +
                  '<span class="text-lg">' + pct + '%</span>' +
                  '<span class="text-[10px] font-normal">' + correct + '/' + qs.length + '</span>' +
                '</div>' +
                '<div>' +
                  '<span class="text-xs font-extrabold uppercase ' + (passed ? "text-emerald-700" : "text-rose-700") + '">' + (passed ? ("🏆 ĐẠT CHUẨN JLPT " + lvl + " (合格 - GOUKAKU)") : "⚡ CHƯA ĐẠT MỐC 70% — HÃY ÔN LẠI CÂU SAI") + '</span>' +
                  '<h4 class="text-base font-display font-extrabold text-slate-900">Đúng ' + correct + ' / ' + qs.length + ' câu</h4>' +
                '</div>' +
              '</div>' +
              '<div class="flex items-center gap-2">' +
                '<button type="button" onclick="App.state.jpExamFilter=(App.state.jpExamFilter===\'WRONG\'?\'ALL\':\'WRONG\');App.renderJpKeepScroll()" class="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-extrabold text-slate-800">' + (this.state.jpExamFilter === "WRONG" ? "Xem tất cả câu" : "Chỉ xem câu sai") + '</button>' +
                '<button type="button" onclick="App.resetJpMockExam(\'' + exam.id + '\')" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold">Thi lại đề này</button>' +
              '</div>' +
            '</div>'
          ) : "") +

          '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
            '<div class="lg:col-span-8 space-y-5">' +
              sections.map(function (sec) {
                var secQs = visibleQs.filter(function (q) { return q.section === sec; });
                return (
                  '<div class="academic-card p-4 sm:p-6 space-y-4">' +
                    '<h4 class="text-xs sm:text-sm font-display font-extrabold text-rose-700 uppercase tracking-wider border-b border-slate-100 pb-2.5">' + escJp(sec) + ' (' + secQs.length + ' câu)</h4>' +
                    '<div class="space-y-4">' +
                      secQs.map(function (q) {
                        var ch = self.state.jpExamChoices[q.id];
                        var ok = ch === q.correct;
                        return (
                          '<div id="jp-ex-' + q.id + '" class="p-4 rounded-2xl border-2 ' + (isSub ? (ok ? "border-emerald-400 bg-emerald-50/20" : "border-rose-400 bg-rose-50/20") : "border-slate-200/80 bg-slate-50/70") + ' space-y-3">' +
                            (q.passage ? '<div class="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/80 text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line font-medium">' + escJp(q.passage) + '</div>' : "") +
                            '<div class="flex items-start justify-between gap-2">' +
                              '<p class="text-xs sm:text-sm font-extrabold text-slate-900 leading-relaxed">' + escJp(q.q) + '</p>' +
                              '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(q.q.replace(/^問\d+[:.]\s*/, "")) + ', 0.92)\' class="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-rose-600 text-xs flex items-center justify-center shrink-0" title="Nghe đọc câu tiếng Nhật"><i class="fa-solid fa-volume-high"></i></button>' +
                            '</div>' +
                            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' +
                              q.options.map(function (opt, oIdx) {
                                var cls = "bg-white border-slate-200 text-slate-700 hover:border-indigo-400";
                                if (!isSub && ch === oIdx) cls = "bg-indigo-600 border-indigo-600 text-white font-bold shadow-sm";
                                else if (isSub) {
                                  if (oIdx === q.correct) cls = "bg-emerald-100 border-emerald-500 text-emerald-950 font-bold";
                                  else if (oIdx === ch) cls = "bg-rose-100 border-rose-500 text-rose-900 font-semibold";
                                }
                                return '<button type="button" ' + (isSub ? "disabled" : "") + ' onclick="App.state.jpExamChoices[\'' + q.id + '\']=' + oIdx + ';App.renderJpKeepScroll()" class="text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition ' + cls + '">' + escJp(opt) + '</button>';
                              }).join("") +
                            '</div>' +
                            (isSub && q.explain ? '<div class="p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 leading-relaxed"><strong>Giải thích:</strong> ' + escJp(q.explain) + '</div>' : "") +
                          '</div>'
                        );
                      }).join("") +
                    '</div>' +
                  '</div>'
                );
              }).join("") +
            '</div>' +

            '<!-- Right Sticky JLPT Answer Sheet & Timer -->' +
            '<aside class="lg:col-span-4 lg:sticky lg:top-20 academic-card p-5 space-y-4 border-2 border-indigo-100">' +
              '<div class="flex items-center justify-between border-b border-slate-100 pb-3">' +
                '<div>' +
                  '<span class="text-[10px] font-extrabold uppercase text-slate-400 block">THỜI GIAN LÀM BÀI</span>' +
                  '<span id="jpExamTimerDisplay" class="text-xl font-mono font-black text-slate-900">' + mins + ':' + secs + '</span>' +
                '</div>' +
                (!isSub ? (
                  '<button type="button" onclick="App.toggleJpExamTimer()" class="px-3 py-1.5 rounded-xl text-xs font-extrabold ' + (this.state.jpExamTimerRunning ? "bg-amber-100 text-amber-900" : "bg-indigo-50 text-indigo-700") + '">' +
                    (this.state.jpExamTimerRunning ? "⏸ Tạm dừng" : "▶ Bắt đầu bấm giờ") +
                  '</button>'
                ) : "") +
              '</div>' +

              '<div class="text-xs text-slate-600 flex justify-between">' +
                '<span>Đã trả lời: <strong>' + answered + '/' + qs.length + '</strong></span>' +
                '<span>Đỗ JLPT ' + lvl + ': <strong>≥ ' + (exam.passPercent || 70) + '%</strong></span>' +
              '</div>' +

              '<div class="grid grid-cols-6 gap-1.5">' +
                qs.map(function (q, idx) {
                  var done = self.state.jpExamChoices[q.id] !== undefined;
                  var ok = self.state.jpExamChoices[q.id] === q.correct;
                  var cls = "bg-slate-100 border-slate-200 text-slate-600";
                  if (!isSub && done) cls = "bg-indigo-600 border-indigo-600 text-white font-bold";
                  else if (isSub) cls = ok ? "bg-emerald-500 border-emerald-600 text-white font-bold" : "bg-rose-500 border-rose-600 text-white font-bold";
                  return '<a href="#jp-ex-' + q.id + '" class="h-8 rounded-lg border text-xs font-mono flex items-center justify-center ' + cls + '">' + (idx + 1) + '</a>';
                }).join("") +
              '</div>' +

              (!isSub ? (
                '<button type="button" onclick="App.submitJpMockExam()" class="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-md transition"><i class="fa-solid fa-paper-plane mr-1.5"></i>Nộp Bài Thi JLPT ' + lvl + '</button>'
              ) : "") +
            '</aside>' +
          '</div>' +
        '</div>'
      );
    },

    // ========================================================================
    // MASTER VIEW: TIẾNG NHẬT JLPT SONG CẤP N5 & N4 (DŨNG MORI)
    // ========================================================================
    // ========================================================================
    // MODULE 5: THƯ VIỆN TÀI LIỆU PDF (SÁCH GIÁO TRÌNH • PDF BÀI HỌC • LUYỆN THI)
    // ========================================================================
    getJpLibraryGroups() {
      var lvl = this.getActiveJpLevel();
      var self = this;
      var dm = this.getActiveJpDriveMedia();
      var jp = this.getActiveJpData();
      if (!dm) return [];
      var groups = [];
      var push = function (id, title, icon, items, desc) {
        if (items && items.length) groups.push({ id: id, title: title, icon: icon, items: items, desc: desc || "" });
      };
      push("books", "Sách giáo trình gốc Dũng Mori " + lvl, "fa-book", [].concat(dm.books || [], dm.rootDocs || []), "Sách giáo khoa, Từ vựng & ngữ pháp, Đọc hiểu, Nghe hiểu, Kanji");
      var pr = dm.practice || {};
      var withPractice = function (arr, gid) {
        return (arr || []).map(function (d) {
          var m = String(d.title).match(/Đề\s*(\d+)/);
          var tid = m ? ("n4p_" + gid + "_" + m[1]) : "";
          var ok = tid && self.findJpPracticeTest(tid);
          return Object.assign({}, d, ok ? { action: { type: "practice", arg: tid, label: "Làm bài", qn: ok.test.questions.length } } : {});
        });
      };
      push("p_kanji", "Luyện thi JLPT " + lvl + " — Chữ Hán", "fa-language", withPractice(pr.kanji, "kanji"), "Làm trực tiếp trên web · chấm ngay từng câu");
      push("p_vocab", "Luyện thi JLPT " + lvl + " — Từ vựng", "fa-spell-check", withPractice(pr.vocab, "vocab"), "Làm trực tiếp trên web · chấm ngay từng câu");
      push("p_gram", "Luyện thi JLPT " + lvl + " — Ngữ pháp", "fa-diagram-project", withPractice(pr.grammar, "grammar"), "Làm trực tiếp trên web · chấm ngay từng câu");
      var examDocs = [];
      (jp && jp.mockExams || []).forEach(function (ex, i) {
        var e = dm.exams && dm.exams[ex.id];
        (e && e.docs || []).forEach(function (d) {
          examDocs.push({ id: d.id, name: d.name, title: "Đề " + (i + 1) + " · " + d.title.replace(/^Dungmori - Khóa học N\d\s*_\s*/i, ""), action: { type: "exam", arg: ex.id, label: "Thi online", qn: (ex.questions || []).length } });
        });
      });
      push("exams", "Đề thi thử JLPT " + lvl, "fa-file-circle-check", examDocs, "Thi online có bấm giờ & chấm điểm · kèm PDF đề gốc");
      var lessonDocs = [];
      Object.keys(dm.lessons || {}).sort(function (a, b) { return Number(a) - Number(b); }).forEach(function (n) {
        (dm.lessons[n].docs || []).forEach(function (d) {
          var t = /bài\s*\d+/i.test(d.title) ? d.title : (d.title + " – Bài " + n);
          var low = t.toLowerCase();
          var step = /ngữ pháp/.test(low) ? "grammar" : (/đọc hiểu|hội thoại|nghe/.test(low) ? "dialogue" : (/minna|từ vựng/.test(low) ? "vocab" : (/chữ hán|kanji|bộ thủ/.test(low) ? "kanji" : "test")));
          var lbl = { grammar: "Học ngữ pháp", dialogue: "Đọc hiểu", vocab: "Học từ vựng", kanji: "Học chữ Hán", test: "Làm bài" }[step];
          lessonDocs.push({ id: d.id, name: d.name, title: t, lesson: Number(n), action: { type: "lesson", arg: Number(n), step: step, label: lbl } });
        });
      });
      push("lessons", "Tài liệu theo từng bài (" + (lvl === "N4" ? "Bài 26–50" : "Bài 1–25") + ")", "fa-folder-open", lessonDocs, "Bấm để học & làm bài tương tác ngay · kèm PDF gốc");
      return groups;
    },

    openJpLibraryAction(type, arg, step) {
      this.ensureJpState();
      this.state.jpActiveVideoUrl = "";
      this.state.jpActiveMediaId = "";
      if (type === "practice") {
        this.state.jpExamMode = "PRACTICE";
        this.state.jpPracticeTestId = arg;
        this.state.activeJpSection = "jlpt";
      } else if (type === "exam") {
        this.state.jpExamMode = "MOCK";
        this.state.activeJpSection = "jlpt";
        this.selectJpMockExam(arg);
      } else if (type === "lesson") {
        var n = Number(arg);
        if (step === "kanji" && n >= 26) {
          this.state.activeJpSection = "kanji";
          this.state.jpKanjiChapter = n;
          this.state.jpKanjiSearch = "";
          this.state.jpKanjiQuizActive = false;
          var ch = (this.getActiveJpData().kanjiChapters || []).find(function (c) { return c.chapter === n; });
          if (ch && ch.items && ch.items[0]) this.state.jpSelectedKanjiId = ch.items[0].id;
        } else {
          this.state.activeJpSection = "lessons";
          this.selectJpLesson(n);
          this.state.activeJpStep = step === "kanji" ? "vocab" : step;
        }
      }
      this.render();
      if (typeof window !== "undefined" && typeof window.scrollTo === "function") window.scrollTo({ top: 0, behavior: "instant" });
    },

    filterJpLibrary(raw) {
      var norm = function (s) {
        return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d").toLowerCase().trim();
      };
      var q = norm(raw);
      var box = document.getElementById("jpLibrary");
      if (!box) return;
      var total = 0;
      box.querySelectorAll("[data-lib-group]").forEach(function (grp) {
        var shown = 0;
        grp.querySelectorAll("[data-lib-item]").forEach(function (el) {
          var ok = !q || (el.getAttribute("data-search") || "").indexOf(q) !== -1;
          el.style.display = ok ? "" : "none";
          if (ok) shown++;
        });
        grp.style.display = shown ? "" : "none";
        if (q && shown && grp.tagName === "DETAILS") grp.open = true;
        total += shown;
      });
      var empty = document.getElementById("jpLibraryEmpty");
      if (empty) empty.style.display = total ? "none" : "";
    },

    renderJpLibrary() {
      var self = this;
      var lvl = this.getActiveJpLevel();
      var accent = lvl === "N4" ? "indigo" : "rose";
      var groups = this.getJpLibraryGroups();
      var dm = this.getActiveJpDriveMedia();
      if (!groups.length) {
        return '<div class="academic-card p-8 text-center text-xs text-slate-500">Chưa có tài liệu PDF trên Google Drive cho cấp ' + lvl + '.</div>';
      }
      var norm = function (s) {
        return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d").toLowerCase();
      };
      var total = groups.reduce(function (s, g) { return s + g.items.length; }, 0);
      return (
        '<div id="jpLibrary" class="space-y-4">' +
          '<div class="academic-card p-4 sm:p-5 space-y-3">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<div>' +
                '<span class="text-[11px] font-extrabold uppercase tracking-wider text-' + accent + '-600 block">Thư viện tài liệu JLPT ' + lvl + '</span>' +
                '<h3 class="text-base font-display font-extrabold text-slate-900">' + total + ' tài liệu · ' + groups.length + ' nhóm · bấm để học & làm bài ngay</h3>' +
              '</div>' +
              '<div class="flex flex-wrap gap-2">' +
                (lvl === "N4" && window.JapaneseN4Practice ? '<button type="button" onclick="App.state.jpExamMode=\'PRACTICE\';App.state.jpPracticeTestId=\'\';App.switchJpSection(\'jlpt\')" class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold"><i class="fa-solid fa-pen-to-square mr-1"></i>Làm đề luyện thi trực tiếp trên web</button>' : "") +
                (dm && dm.rootFolderUrl ? '<a href="' + escJp(dm.rootFolderUrl) + '" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700"><i class="fa-brands fa-google-drive text-emerald-500 mr-1"></i>Mở trên Drive</a>' : "") +
              '</div>' +
            '</div>' +
            '<div class="relative">' +
              '<i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>' +
              '<input type="text" autocomplete="off" placeholder="Tìm tài liệu (vd: sách giáo khoa, kanji, bài 37, đọc hiểu, đề 3)..." oninput="App.filterJpLibrary(this.value)" class="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-' + accent + '-500 focus:outline-none text-sm" />' +
            '</div>' +
          '</div>' +
          this.renderJpActiveCinemaBox() +
          groups.map(function (g, gi) {
            var openAttr = (self.state.jpLibOpenGroup ? self.state.jpLibOpenGroup === g.id : gi === 0) ? " open" : "";
            return (
              '<details data-lib-group class="academic-card overflow-hidden group"' + openAttr + '>' +
                '<summary class="list-none cursor-pointer p-4 flex items-center gap-3 hover:bg-slate-50 transition">' +
                  '<span class="w-9 h-9 rounded-xl bg-' + accent + '-50 text-' + accent + '-600 flex items-center justify-center text-sm shrink-0"><i class="fa-solid ' + g.icon + '"></i></span>' +
                  '<span class="flex-1 min-w-0">' +
                    '<span class="block text-sm font-display font-extrabold text-slate-900 truncate">' + escJp(g.title) + '</span>' +
                    '<span class="block text-[11px] text-slate-500 truncate">' + escJp(g.desc) + '</span>' +
                  '</span>' +
                  '<span class="text-[11px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">' + g.items.length + '</span>' +
                  '<i class="fa-solid fa-chevron-down text-xs text-slate-400 transition group-open:rotate-180"></i>' +
                '</summary>' +
                '<div class="px-4 pb-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">' +
                  g.items.map(function (it) {
                    var isOpen = self.state.jpActiveMediaId === it.id;
                    var a = it.action;
                    var search = escJp(norm(g.title + " " + it.title + " " + (it.lesson ? "bai " + it.lesson : "")));
                    var pdfClick = 'App.state.jpLibOpenGroup="' + g.id + '";App.openJpDriveMedia(' + JSON.stringify(it.id) + ', ' + JSON.stringify(it.title) + ', "pdf")';
                    if (!a) {
                      return (
                        '<button type="button" data-lib-item data-search="' + search + '" onclick=\'' + pdfClick + '\' class="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left transition ' +
                          (isOpen ? "bg-" + accent + "-600 border-" + accent + "-600 text-white" : "bg-white border-slate-200 hover:border-" + accent + "-300 text-slate-800") + '">' +
                          '<i class="fa-solid fa-book-open ' + (isOpen ? "text-white" : "text-" + accent + "-500") + ' shrink-0"></i>' +
                          '<span class="text-xs font-semibold truncate flex-1">' + escJp(it.title) + '</span>' +
                          '<span class="text-[10px] font-bold ' + (isOpen ? "text-white/80" : "text-slate-400") + '">Đọc</span>' +
                        '</button>'
                      );
                    }
                    var best = a.type === "practice" ? self.state.jpMockBestScores[a.arg] : (a.type === "exam" ? self.state.jpMockBestScores[a.arg] : (a.type === "lesson" && self.state.jpCompletedLessons[a.arg] ? 100 : 0));
                    var meta = a.type === "lesson" ? ("Bài " + a.arg) : (a.qn ? a.qn + " câu" : "");
                    return (
                      '<div data-lib-item data-search="' + search + '" class="flex items-stretch rounded-xl border overflow-hidden transition ' + (best >= 80 ? "border-emerald-300 bg-emerald-50/40" : "border-slate-200 bg-white hover:border-" + accent + "-300") + '">' +
                        '<button type="button" onclick="App.openJpLibraryAction(\'' + a.type + '\',\'' + a.arg + '\',\'' + (a.step || "") + '\')" class="flex-1 min-w-0 flex items-center gap-2.5 px-3 py-2.5 text-left">' +
                          '<span class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ' + (best >= 80 ? "bg-emerald-500 text-white" : "bg-" + accent + "-50 text-" + accent + "-600") + '"><i class="fa-solid ' + (best >= 80 ? "fa-check" : "fa-pen-to-square") + ' text-xs"></i></span>' +
                          '<span class="min-w-0 flex-1">' +
                            '<span class="block text-xs font-bold text-slate-900 truncate">' + escJp(it.title) + '</span>' +
                            '<span class="block text-[10.5px] text-slate-500">' + escJp(meta) + (best && a.type !== "lesson" ? ' · cao nhất ' + best + '%' : "") + '</span>' +
                          '</span>' +
                          '<span class="shrink-0 px-2 py-1 rounded-lg bg-' + accent + '-600 text-white text-[10.5px] font-extrabold">' + escJp(a.label) + '</span>' +
                        '</button>' +
                        '<button type="button" onclick=\'' + pdfClick + '\' title="Xem PDF gốc" class="w-10 shrink-0 border-l ' + (isOpen ? "bg-rose-500 text-white border-rose-500" : "border-slate-200 text-rose-500 hover:bg-rose-50") + ' flex items-center justify-center"><i class="fa-solid fa-file-pdf text-sm"></i></button>' +
                      '</div>'
                    );
                  }).join("") +
                '</div>' +
              '</details>'
            );
          }).join("") +
          '<p id="jpLibraryEmpty" style="display:none" class="text-center text-xs text-slate-500 py-6">Không tìm thấy tài liệu phù hợp.</p>' +
        '</div>'
      );
    },

    renderJapaneseN5() {
      this.ensureJpState();
      var lvl = this.getActiveJpLevel();
      var isN4 = lvl === "N4";
      var jp = this.getActiveJpData();
      if (!jp) return '<div class="academic-card p-8 text-center">Đang tải chuyên mục Tiếng Nhật JLPT...</div>';

      var doneN5 = this.getJpCompletedCount("N5");
      var doneN4 = this.getJpCompletedCount("N4");
      var doneLessons = isN4 ? doneN4 : doneN5;
      var totalLessonsInLevel = (jp.lessons && jp.lessons.length) || 25;
      var pctLevel = Math.round((doneLessons / Math.max(1, totalLessonsInLevel)) * 100);
      var masteredKanjiCount = this.getMasteredKanjiCountForLevel(lvl);
      var totalKanjiCount = this.getAllKanjiItems(lvl).length || (isN4 ? 209 : 130);
      var kanjiChapCount = (jp.kanjiChapters && jp.kanjiChapters.length) || (isN4 ? 25 : 20);
      var examCount = (jp.mockExams && jp.mockExams.length) || 3;
      var sec = this.state.activeJpSection;

      var ringR = 22;
      var ringC = 2 * Math.PI * ringR;
      var ringOff = ringC - (pctLevel / 100) * ringC;

      var pillarTabs = isN4
        ? [
            { id: "kana", badge: "Cẩm Nang N4", title: "⚡ 7 Thể Động Từ & Kính Ngữ", desc: "Bảng chia thể, Livestream & Ôn Kana" },
            { id: "lessons", badge: "Trọng Tâm (" + doneLessons + "/" + totalLessonsInLevel + ")", title: "📚 25 Bài N4 (Bài 26 – 50)", desc: "Video, Từ vựng, Ngữ pháp & Đọc hiểu" },
            { id: "kanji", badge: "Chữ Hán (" + masteredKanjiCount + "/" + totalKanjiCount + ")", title: "🉐 " + kanjiChapCount + " Bài Chữ Hán N4", desc: "Âm Hán Việt Bài 26–50 & Từ ghép" },
            { id: "jlpt", badge: "Sát Hạch N4", title: "🏆 Thi Thử JLPT N4 (" + examCount + " Đề)", desc: "Đề chuẩn Dũng Mori 60 phút" }
          ]
        : [
            { id: "kana", badge: "Bước Khởi Đầu", title: "あア Bảng Chữ Cái Kana", desc: "Hiragana, Katakana & Phản xạ" },
            { id: "lessons", badge: "Trọng Tâm (" + doneLessons + "/" + totalLessonsInLevel + ")", title: "📚 25 Bài N5 (Bài 01 – 25)", desc: "Từ vựng, Ngữ pháp, Kaiwa & Đặt câu" },
            { id: "kanji", badge: "Chữ Hán (" + masteredKanjiCount + "/" + totalKanjiCount + ")", title: "🉐 " + kanjiChapCount + " Bài Chữ Hán N5", desc: "Âm Hán Việt, Kun/On & Từ ghép" },
            { id: "jlpt", badge: "Sát Hạch N5", title: "🏆 Thi Thử JLPT N5 (" + examCount + " Đề)", desc: "Đề chuẩn Dũng Mori có bấm giờ" }
          ];
      var libCount = this.getJpLibraryGroups().reduce(function (s, g) { return s + g.items.length; }, 0);
      pillarTabs.push({ id: "library", badge: "Tài liệu PDF (" + libCount + ")", title: "📖 Thư viện tài liệu " + lvl, desc: "Sách giáo trình, PDF bài học & luyện thi" });

      return (
        '<div class="space-y-5 view-animate">' +
          '<input id="jpLocalFolderInput" type="file" webkitdirectory multiple class="hidden" onchange="App.handleJpLocalFolderFiles(this.files)" />' +

          '<!-- 1. ARCHITECTURAL JAPANESE N5 & N4 COMMAND HEADER -->' +
          '<section class="academic-card overflow-hidden border-slate-200/90">' +
            '<div class="' + (isN4 ? "bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-950" : "bg-gradient-to-br from-slate-900 via-rose-950 to-indigo-950") + ' text-white p-5 sm:p-6 relative overflow-hidden">' +
              '<div class="absolute -right-10 -top-10 w-56 h-56 rounded-full ' + (isN4 ? "bg-indigo-500/20" : "bg-rose-500/15") + ' blur-3xl pointer-events-none"></div>' +
              '<div class="relative z-10 space-y-4">' +
                '<!-- Top Level Switcher Bar (N5 <-> N4) -->' +
                '<div class="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-white/10">' +
                  '<div class="inline-flex items-center rounded-2xl bg-black/30 border border-white/15 p-1 gap-1">' +
                    '<button type="button" onclick="App.switchJpLevel(\'N5\')" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-2 ' + (!isN4 ? "bg-rose-600 text-white shadow-sm" : "text-slate-300 hover:text-white") + '">' +
                      '<span>🌸 JLPT N5 (Bài 01–25)</span>' +
                      '<span class="px-1.5 py-0.2 rounded-md text-[10px] font-mono ' + (!isN4 ? "bg-white/20 text-white" : "bg-white/10 text-slate-300") + '">' + doneN5 + '/25</span>' +
                    '</button>' +
                    '<button type="button" onclick="App.switchJpLevel(\'N4\')" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-2 ' + (isN4 ? "bg-indigo-600 text-white shadow-sm" : "text-slate-300 hover:text-white") + '">' +
                      '<span>⚡ JLPT N4 (Bài 26–50)</span>' +
                      '<span class="px-1.5 py-0.2 rounded-md text-[10px] font-mono ' + (isN4 ? "bg-white/20 text-white" : "bg-white/10 text-slate-300") + '">' + doneN4 + '/25</span>' +
                    '</button>' +
                  '</div>' +
                  '<span class="text-[11px] text-slate-300 font-medium"><i class="fa-solid fa-volume-high text-amber-300 mr-1"></i>Tích hợp Loa bản xứ & Chấm phát âm Mic Tiếng Nhật (ja-JP)</span>' +
                '</div>' +

                '<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">' +
                  '<div class="space-y-1 max-w-2xl">' +
                    '<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full ' + (isN4 ? "bg-indigo-400/20 border-indigo-300/30 text-indigo-200" : "bg-rose-400/20 border-rose-300/30 text-rose-200") + ' border text-[11px] font-extrabold">' +
                      '<span>🇯🇵 CẤP ĐỘ ĐANG HỌC: JLPT ' + lvl + ' • GIÁO TRÌNH DŨNG MORI × MINNA ' + (isN4 ? "II" : "I") + '</span>' +
                    '</span>' +
                    '<h1 class="text-lg sm:text-2xl font-display font-extrabold tracking-tight text-white">' + escJp(jp.title) + '</h1>' +
                  '</div>' +

                  '<div class="flex flex-wrap items-center gap-2.5 shrink-0">' +
                    '<button type="button" onclick="App.toggleJpRomaji()" class="px-3 py-2 rounded-xl border text-xs font-extrabold transition ' + (this.state.jpShowRomaji ? "bg-amber-400 border-amber-300 text-slate-950" : "bg-white/10 hover:bg-white/20 border-white/15 text-slate-200") + '" title="Bật Romaji khi mới học; tắt đi khi đã thuộc mặt chữ Hiragana">' +
                      '<span>あ/A Romaji: ' + (this.state.jpShowRomaji ? "BẬT" : "TẮT") + '</span>' +
                    '</button>' +

                    '<button type="button" onclick="App.triggerJpLocalVideoPicker()" class="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-cyan-200 transition inline-flex items-center gap-1.5" title="Liên kết thư mục N5 / N4 Dũng Mori 2024 trên máy để xem trọn bộ Video bài giảng 1080p không tốn dung lượng mạng">' +
                      '<i class="fa-solid fa-film"></i>' +
                      '<span>' + (this.state.jpLocalVideoCount ? ("Video: " + this.state.jpLocalVideoCount + " file") : ("Nối Video " + lvl)) + '</span>' +
                    '</button>' +

                    '<div class="flex items-center gap-2.5 px-3.5 py-1.5 rounded-2xl bg-white/10 border border-white/15">' +
                      '<div class="relative w-12 h-12 flex items-center justify-center shrink-0">' +
                        '<svg class="w-12 h-12 -rotate-90" viewBox="0 0 52 52">' +
                          '<circle cx="26" cy="26" r="' + ringR + '" stroke="rgba(255,255,255,0.15)" stroke-width="4.5" fill="none"></circle>' +
                          '<circle cx="26" cy="26" r="' + ringR + '" stroke="' + (isN4 ? "#818CF8" : "#FB7185") + '" stroke-width="4.5" stroke-linecap="round" fill="none" stroke-dasharray="' + ringC.toFixed(1) + '" stroke-dashoffset="' + ringOff.toFixed(1) + '"></circle>' +
                        '</svg>' +
                        '<span class="absolute font-mono font-extrabold text-[11px] ' + (isN4 ? "text-indigo-200" : "text-rose-200") + '">' + pctLevel + '%</span>' +
                      '</div>' +
                      '<div>' +
                        '<span class="text-xs font-display font-extrabold text-white block">' + doneLessons + '/' + totalLessonsInLevel + ' Bài ' + lvl + '</span>' +
                        '<span class="text-[10px] ' + (isN4 ? "text-indigo-200" : "text-rose-200") + ' font-semibold block">' + masteredKanjiCount + '/' + totalKanjiCount + ' Kanji ' + lvl + '</span>' +
                      '</div>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<!-- 4 Logical Pillar Navigation Tabs -->' +
            '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 bg-white">' +
              pillarTabs.map(function (t) {
                var act = sec === t.id;
                return (
                  '<button type="button" onclick="App.switchJpSection(\'' + t.id + '\')" class="p-4 text-left transition relative space-y-0.5 ' + (act ? (isN4 ? "bg-indigo-50/70" : "bg-rose-50/70") : "hover:bg-slate-50") + '">' +
                    (act ? '<span class="absolute inset-x-0 bottom-0 h-0.5 ' + (isN4 ? "bg-indigo-600" : "bg-rose-600") + '"></span>' : "") +
                    '<span class="text-[10px] font-extrabold uppercase tracking-wider ' + (act ? (isN4 ? "text-indigo-700" : "text-rose-700") : "text-slate-400") + ' block">' + t.badge + '</span>' +
                    '<span class="text-xs sm:text-sm font-display font-extrabold text-slate-900 block truncate">' + t.title + '</span>' +
                    '<span class="text-[11px] text-slate-500 block truncate">' + t.desc + '</span>' +
                  '</button>'
                );
              }).join("") +
            '</div>' +
          '</section>' +

          (sec === "kana" ? (isN4 ? this.renderJpN4FoundationHub() : this.renderJpKanaDojo()) : "") +
          (sec === "lessons" ? this.renderJpLessonsWorkspace() : "") +
          (sec === "kanji" ? this.renderJpKanjiWorkspace() : "") +
          (sec === "jlpt" ? this.renderJpMockExamWorkspace() : "") +
          (sec === "library" ? this.renderJpLibrary() : "") +
        '</div>'
      );
    }
  });
})();
