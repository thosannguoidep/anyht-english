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

  var JP_LEGACY_STORAGE_KEY = "anyht_japanese_n5_progress_v1";
  var JP_SCOPED_STORAGE_PREFIX = "anyht_jp_progress_v2_";
  var JP_LEGACY_CLAIMED_KEY = "anyht_legacy_jp_claimed_by";

  var JP_LEVEL_THEME = {
    N5: {
      code: "N5",
      jpRank: "入門・初級Ⅰ",
      viRank: "Sơ cấp nền tảng (Minna I)",
      seal: "初級 N5",
      dokkaiHex: "#E11D48",
      ringStroke: "#FB7185",
      heroGrad: "bg-gradient-to-br from-slate-950 via-rose-950 to-slate-900",
      heroGlow: "bg-rose-500/20",
      heroBadge: "bg-rose-500/20 border-rose-300/35 text-rose-100",
      lvlBtnAct: "bg-rose-600 text-white shadow-md shadow-rose-950/40 ring-1 ring-rose-300/40",
      btnSolid: "bg-rose-600 hover:bg-rose-700 text-white",
      btnSoft: "bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200",
      badgeSolid: "bg-rose-600 text-white",
      badgeSoft: "bg-rose-50 text-rose-700 border border-rose-200/90",
      textStrong: "text-rose-700",
      textAccent: "text-rose-600",
      textLight: "text-rose-200",
      borderSoft: "border-rose-200/90",
      borderHover: "hover:border-rose-300",
      surfaceTint: "bg-rose-50/50",
      barFill: "bg-rose-500",
      tabActBg: "bg-rose-50/70",
      tabActBar: "bg-rose-600",
      stepActCls: "bg-white text-rose-700 shadow-sm ring-1 ring-rose-200/90"
    },
    N4: {
      code: "N4",
      jpRank: "初級Ⅱ・準中級",
      viRank: "Sơ trung cấp (Minna II)",
      seal: "初級 N4",
      dokkaiHex: "#4F46E5",
      ringStroke: "#818CF8",
      heroGrad: "bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900",
      heroGlow: "bg-indigo-500/20",
      heroBadge: "bg-indigo-500/20 border-indigo-300/35 text-indigo-100",
      lvlBtnAct: "bg-indigo-600 text-white shadow-md shadow-indigo-950/40 ring-1 ring-indigo-300/40",
      btnSolid: "bg-indigo-600 hover:bg-indigo-700 text-white",
      btnSoft: "bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200",
      badgeSolid: "bg-indigo-600 text-white",
      badgeSoft: "bg-indigo-50 text-indigo-700 border border-indigo-200/90",
      textStrong: "text-indigo-700",
      textAccent: "text-indigo-600",
      textLight: "text-indigo-200",
      borderSoft: "border-indigo-200/90",
      borderHover: "hover:border-indigo-300",
      surfaceTint: "bg-indigo-50/50",
      barFill: "bg-indigo-500",
      tabActBg: "bg-indigo-50/70",
      tabActBar: "bg-indigo-600",
      stepActCls: "bg-white text-indigo-700 shadow-sm ring-1 ring-indigo-200/90"
    },
    N3: {
      code: "N3",
      jpRank: "中級・実践",
      viRank: "Trung cấp thực chiến (Mimikara)",
      seal: "中級 N3",
      dokkaiHex: "#059669",
      ringStroke: "#34D399",
      heroGrad: "bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900",
      heroGlow: "bg-emerald-500/20",
      heroBadge: "bg-emerald-500/20 border-emerald-300/35 text-emerald-100",
      lvlBtnAct: "bg-emerald-600 text-white shadow-md shadow-emerald-950/40 ring-1 ring-emerald-300/40",
      btnSolid: "bg-emerald-600 hover:bg-emerald-700 text-white",
      btnSoft: "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200",
      badgeSolid: "bg-emerald-600 text-white",
      badgeSoft: "bg-emerald-50 text-emerald-700 border border-emerald-200/90",
      textStrong: "text-emerald-700",
      textAccent: "text-emerald-600",
      textLight: "text-emerald-200",
      borderSoft: "border-emerald-200/90",
      borderHover: "hover:border-emerald-300",
      surfaceTint: "bg-emerald-50/50",
      barFill: "bg-emerald-500",
      tabActBg: "bg-emerald-50/70",
      tabActBar: "bg-emerald-600",
      stepActCls: "bg-white text-emerald-700 shadow-sm ring-1 ring-emerald-200/90"
    },
    N2: {
      code: "N2",
      jpRank: "準上級・ビジネス",
      viRank: "Thượng trung cấp & Thương mại",
      seal: "準上級 N2",
      dokkaiHex: "#7C3AED",
      ringStroke: "#A78BFA",
      heroGrad: "bg-gradient-to-br from-slate-950 via-violet-950 to-slate-900",
      heroGlow: "bg-violet-500/20",
      heroBadge: "bg-violet-500/20 border-violet-300/35 text-violet-100",
      lvlBtnAct: "bg-violet-600 text-white shadow-md shadow-violet-950/40 ring-1 ring-violet-300/40",
      btnSolid: "bg-violet-600 hover:bg-violet-700 text-white",
      btnSoft: "bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200",
      badgeSolid: "bg-violet-600 text-white",
      badgeSoft: "bg-violet-50 text-violet-700 border border-violet-200/90",
      textStrong: "text-violet-700",
      textAccent: "text-violet-600",
      textLight: "text-violet-200",
      borderSoft: "border-violet-200/90",
      borderHover: "hover:border-violet-300",
      surfaceTint: "bg-violet-50/50",
      barFill: "bg-violet-500",
      tabActBg: "bg-violet-50/70",
      tabActBar: "bg-violet-600",
      stepActCls: "bg-white text-violet-700 shadow-sm ring-1 ring-violet-200/90"
    },
    N1: {
      code: "N1",
      jpRank: "最上級・学術論説",
      viRank: "Thượng cấp học thuật & Nghị luận",
      seal: "最上級 N1",
      dokkaiHex: "#D97706",
      ringStroke: "#FBBF24",
      heroGrad: "bg-gradient-to-br from-slate-950 via-amber-950 to-stone-950",
      heroGlow: "bg-amber-500/20",
      heroBadge: "bg-amber-500/20 border-amber-300/35 text-amber-100",
      lvlBtnAct: "bg-amber-600 text-white shadow-md shadow-amber-950/40 ring-1 ring-amber-300/40",
      btnSolid: "bg-amber-600 hover:bg-amber-700 text-white",
      btnSoft: "bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200",
      badgeSolid: "bg-amber-600 text-white",
      badgeSoft: "bg-amber-50 text-amber-800 border border-amber-200/90",
      textStrong: "text-amber-700",
      textAccent: "text-amber-600",
      textLight: "text-amber-200",
      borderSoft: "border-amber-200/90",
      borderHover: "hover:border-amber-300",
      surfaceTint: "bg-amber-50/50",
      barFill: "bg-amber-500",
      tabActBg: "bg-amber-50/70",
      tabActBar: "bg-amber-600",
      stepActCls: "bg-white text-amber-700 shadow-sm ring-1 ring-amber-200/90"
    }
  };

  function getJpTheme(lvl) {
    return JP_LEVEL_THEME[lvl] || JP_LEVEL_THEME.N5;
  }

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
      if (this.state.activeJpLevel === "N1" && window.JapaneseN1Data) return "N1";
      if (this.state.activeJpLevel === "N2" && window.JapaneseN2Data) return "N2";
      if (this.state.activeJpLevel === "N3" && window.JapaneseN3Data) return "N3";
      if (this.state.activeJpLevel === "N4" && window.JapaneseN4Data) return "N4";
      return "N5";
    },

    getJpLevelForLesson(lessonNum) {
      if (lessonNum >= 91) return "N1";
      if (lessonNum >= 71) return "N2";
      if (lessonNum >= 51) return "N3";
      if (lessonNum >= 26) return "N4";
      return "N5";
    },

    getJpLessonLabel(lessonNum, pad) {
      if (lessonNum >= 91) {
        var ch1 = lessonNum - 90;
        return "Chương " + (pad ? String(ch1).padStart(2, "0") : ch1);
      }
      if (lessonNum >= 71) {
        var ch2 = lessonNum - 70;
        return "Chương " + (pad ? String(ch2).padStart(2, "0") : ch2);
      }
      if (lessonNum >= 51) {
        var ch = lessonNum - 50;
        return "Chương " + (pad ? String(ch).padStart(2, "0") : ch);
      }
      return "Bài " + (pad ? String(lessonNum).padStart(2, "0") : lessonNum);
    },

    getActiveJpData() {
      var lvl = this.getActiveJpLevel();
      if (lvl === "N1" && window.JapaneseN1Data) return window.JapaneseN1Data;
      if (lvl === "N2" && window.JapaneseN2Data) return window.JapaneseN2Data;
      if (lvl === "N3" && window.JapaneseN3Data) return window.JapaneseN3Data;
      if (lvl === "N4" && window.JapaneseN4Data) return window.JapaneseN4Data;
      return window.JapaneseN5Data;
    },

    getActiveJpDriveMedia() {
      var lvl = this.getActiveJpLevel();
      if (lvl === "N1") return window.JapaneseN1DriveMedia || null;
      if (lvl === "N2") return window.JapaneseN2DriveMedia || null;
      if (lvl === "N3") return window.JapaneseN3DriveMedia || null;
      if (lvl === "N4") return window.JapaneseN4DriveMedia || null;
      return window.JapaneseN5DriveMedia || null;
    },

    getActiveJpPractice() {
      var lvl = this.getActiveJpLevel();
      if (lvl === "N1") return window.JapaneseN1Practice || null;
      if (lvl === "N2") return window.JapaneseN2Practice || null;
      if (lvl === "N3") return window.JapaneseN3Practice || null;
      if (lvl === "N4") return window.JapaneseN4Practice || null;
      return null;
    },

    ensureJpState() {
      if (this.state.jpInitialized) return;
      this.state.jpInitialized = true;
      this.state.activeJpLevel = "N5"; // "N5" | "N4" | "N3" | "N2" | "N1"
      this.state.jpLastLessonByLevel = { N5: 1, N4: 26, N3: 51, N2: 71, N1: 91 };
      this.state.activeJpSection = "lessons"; // "kana" | "lessons" | "kanji" | "jlpt" | "library"
      this.state.jpN4RefMode = "CONJUGATION"; // "CONJUGATION" | "LIVESTREAM" | "KANA"
      this.state.jpN3HubTab = "READING"; // "READING" | "LISTENING" | "VOCAB" | "KIKUTAN" | "CONFUSING"
      this.state.jpN3MondaiIdx = 0;
      this.state.jpN2HubTab = "READING"; // "READING" | "LISTENING" | "SPECIAL" | "VOCAB" | "KIKUTAN" | "CONFUSING"
      this.state.jpN2MondaiIdx = 0;
      this.state.jpN1HubTab = "READING"; // "READING" | "LISTENING" | "SPECIAL" | "VOCAB" | "CONFUSING"
      this.state.jpN1MondaiIdx = 0;
      this.state.jpShowRomaji = true;
      this.state.jpMaskVocabMeaning = false;
      this.state.jpMaskVocabReading = false;
      this.state.jpDokkaiSerif = true;
      this.state.jpShowDialogueReading = true;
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

    getJpStorageKey(authUserOverride) {
      var u = authUserOverride !== undefined ? authUserOverride : (typeof this.getAuthenticatedUser === "function" ? this.getAuthenticatedUser() : null);
      return u && u.id ? (JP_SCOPED_STORAGE_PREFIX + u.id) : "";
    },

    exportJpCloudPayload() {
      this.ensureJpState();
      return {
        activeLevel: this.state.activeJpLevel || "N5",
        lastLesson: this.state.activeJpLesson || 1,
        lastLessonByLevel: Object.assign({ N5: 1, N4: 26, N3: 51, N2: 71, N1: 91 }, this.state.jpLastLessonByLevel || {}),
        completedLessons: Object.assign({}, this.state.jpCompletedLessons || {}),
        lessonBestScores: Object.assign({}, this.state.jpLessonBestScores || {}),
        masteredKanji: Object.assign({}, this.state.jpMasteredKanji || {}),
        mockBestScores: Object.assign({}, this.state.jpMockBestScores || {}),
        showRomaji: Boolean(this.state.jpShowRomaji)
      };
    },

    loadJpProgress(authUserOverride) {
      try {
        var u = authUserOverride !== undefined ? authUserOverride : (typeof this.getAuthenticatedUser === "function" ? this.getAuthenticatedUser() : null);
        if (!u || !u.id) {
          // Chưa đăng nhập -> không nạp dữ liệu cá nhân của tài khoản trước lên giao diện khách
          this.state.jpCompletedLessons = {};
          this.state.jpLessonBestScores = {};
          this.state.jpMasteredKanji = {};
          this.state.jpMockBestScores = {};
          this.state.jpLastLessonByLevel = { N5: 1, N4: 26, N3: 51, N2: 71, N1: 91 };
          this.syncJpLevelDefaults(this.state.activeJpLevel || "N5", this.state.jpLastLessonByLevel[this.state.activeJpLevel || "N5"]);
          return;
        }

        var scopedKey = JP_SCOPED_STORAGE_PREFIX + u.id;
        var localParsed = {};
        var rawScoped = localStorage.getItem(scopedKey);
        if (rawScoped) {
          try { localParsed = JSON.parse(rawScoped) || {}; } catch (e) { localParsed = {}; }
        } else {
          // Di chuyển an toàn dữ liệu cũ trước nâng cấp cho tài khoản đầu tiên đăng nhập trên trình duyệt này
          var claimedBy = localStorage.getItem(JP_LEGACY_CLAIMED_KEY);
          var rawLegacy = localStorage.getItem(JP_LEGACY_STORAGE_KEY);
          if ((!claimedBy || claimedBy === u.id) && rawLegacy) {
            try {
              localParsed = JSON.parse(rawLegacy) || {};
              localStorage.setItem(JP_LEGACY_CLAIMED_KEY, u.id);
            } catch (e) { localParsed = {}; }
          }
        }

        var cloudJp = (u.learningStats && u.learningStats.studyProgress && u.learningStats.studyProgress.japanese) || {};
        var mergedCompleted = {};
        Object.keys(cloudJp.completedLessons || {}).forEach(function (k) { if (cloudJp.completedLessons[k]) mergedCompleted[k] = true; });
        Object.keys(localParsed.completedLessons || {}).forEach(function (k) { if (localParsed.completedLessons[k]) mergedCompleted[k] = true; });

        var mergedLessonScores = {};
        Object.keys(cloudJp.lessonBestScores || {}).forEach(function (k) {
          var v = Number(cloudJp.lessonBestScores[k]) || 0;
          if (v > 0) mergedLessonScores[k] = v;
        });
        Object.keys(localParsed.lessonBestScores || {}).forEach(function (k) {
          var v = Number(localParsed.lessonBestScores[k]) || 0;
          if (v > (mergedLessonScores[k] || 0)) mergedLessonScores[k] = v;
        });

        var mergedKanji = {};
        Object.keys(cloudJp.masteredKanji || {}).forEach(function (k) { if (cloudJp.masteredKanji[k]) mergedKanji[k] = true; });
        Object.keys(localParsed.masteredKanji || {}).forEach(function (k) { if (localParsed.masteredKanji[k]) mergedKanji[k] = true; });

        var mergedMockScores = {};
        Object.keys(cloudJp.mockBestScores || {}).forEach(function (k) {
          var v = Number(cloudJp.mockBestScores[k]) || 0;
          if (v > 0) mergedMockScores[k] = v;
        });
        Object.keys(localParsed.mockBestScores || {}).forEach(function (k) {
          var v = Number(localParsed.mockBestScores[k]) || 0;
          if (v > (mergedMockScores[k] || 0)) mergedMockScores[k] = v;
        });

        this.state.jpCompletedLessons = mergedCompleted;
        this.state.jpLessonBestScores = mergedLessonScores;
        this.state.jpMasteredKanji = mergedKanji;
        this.state.jpMockBestScores = mergedMockScores;

        var showRom = typeof localParsed.showRomaji === "boolean"
          ? localParsed.showRomaji
          : (typeof cloudJp.showRomaji === "boolean" ? cloudJp.showRomaji : true);
        this.state.jpShowRomaji = showRom;

        this.state.jpLastLessonByLevel = Object.assign(
          { N5: 1, N4: 26, N3: 51, N2: 71, N1: 91 },
          cloudJp.lastLessonByLevel || {},
          localParsed.lastLessonByLevel || {}
        );

        var prefLvl = localParsed.activeLevel || cloudJp.activeLevel || this.state.activeJpLevel || "N5";
        if (prefLvl === "N1" && window.JapaneseN1Data) this.state.activeJpLevel = "N1";
        else if (prefLvl === "N2" && window.JapaneseN2Data) this.state.activeJpLevel = "N2";
        else if (prefLvl === "N3" && window.JapaneseN3Data) this.state.activeJpLevel = "N3";
        else if (prefLvl === "N4" && window.JapaneseN4Data) this.state.activeJpLevel = "N4";
        else this.state.activeJpLevel = "N5";

        var defStart = this.state.activeJpLevel === "N1" ? 91 : (this.state.activeJpLevel === "N2" ? 71 : (this.state.activeJpLevel === "N3" ? 51 : (this.state.activeJpLevel === "N4" ? 26 : 1)));
        var targetLesson = localParsed.lastLesson || cloudJp.lastLesson || this.state.jpLastLessonByLevel[this.state.activeJpLevel] || defStart;
        if (this.state.activeJpLevel === "N1" && targetLesson < 91) targetLesson = this.state.jpLastLessonByLevel.N1 || 91;
        if (this.state.activeJpLevel === "N2" && (targetLesson < 71 || targetLesson > 90)) targetLesson = this.state.jpLastLessonByLevel.N2 || 71;
        if (this.state.activeJpLevel === "N3" && (targetLesson < 51 || targetLesson > 70)) targetLesson = this.state.jpLastLessonByLevel.N3 || 51;
        if (this.state.activeJpLevel === "N4" && (targetLesson < 26 || targetLesson > 50)) targetLesson = this.state.jpLastLessonByLevel.N4 || 26;
        if (this.state.activeJpLevel === "N5" && targetLesson > 25) targetLesson = this.state.jpLastLessonByLevel.N5 || 1;
        this.syncJpLevelDefaults(this.state.activeJpLevel, targetLesson);
        this.saveJpProgress(true);
      } catch (e) {}
    },

    syncJpLevelDefaults(lvl, preferredLesson) {
      var data = lvl === "N1" && window.JapaneseN1Data
        ? window.JapaneseN1Data
        : (lvl === "N2" && window.JapaneseN2Data
            ? window.JapaneseN2Data
            : (lvl === "N3" && window.JapaneseN3Data
                ? window.JapaneseN3Data
                : (lvl === "N4" && window.JapaneseN4Data ? window.JapaneseN4Data : window.JapaneseN5Data)));
      if (!data) return;
      var lessons = data.lessons || [];
      var fallbackL = lvl === "N1" ? 91 : (lvl === "N2" ? 71 : (lvl === "N3" ? 51 : (lvl === "N4" ? 26 : 1)));
      var defLesson = preferredLesson || this.state.jpLastLessonByLevel[lvl] || fallbackL;
      var lObj = lessons.find(function (x) { return x.lesson === defLesson; }) || lessons[0];
      if (lObj) {
        this.state.activeJpLesson = lObj.lesson;
        this.state.activeJpPhase = lObj.phaseId;
        this.state.jpLastLessonByLevel[lvl] = lObj.lesson;
        this.state.activeJpStep = (this.getJpDriveLessonVideos(lObj.lesson).length || (lObj.videos || []).length) ? "video" : "vocab";
      } else {
        this.state.activeJpLesson = fallbackL;
        this.state.activeJpPhase = (data.phases && data.phases[0] && data.phases[0].id) || (lvl === "N1" ? "jp1_p1" : (lvl === "N2" ? "jp2_p1" : (lvl === "N3" ? "jp3_p1" : (lvl === "N4" ? "jp4_p1" : "jp_p1"))));
      }

      var kChaps = data.kanjiChapters || [];
      this.state.jpKanjiChapter = kChaps.length ? kChaps[0].chapter : (lvl === "N4" ? 26 : 1);
      this.state.jpSelectedKanjiId = (kChaps[0] && kChaps[0].items && kChaps[0].items[0] && kChaps[0].items[0].id) || (lvl === "N1" ? "k1-1-1" : (lvl === "N2" ? "k2-1-1" : (lvl === "N3" ? "k3-1-1" : (lvl === "N4" ? "k4-26-1" : "k-1-1"))));
      this.state.jpKanjiQuizActive = false;
      this.state.jpKanjiQuizQ = null;

      var exams = data.mockExams || [];
      var firstEx = exams[0];
      this.state.activeJpExamId = (firstEx && firstEx.id) || (lvl === "N1" ? "jlpt_n1_1" : (lvl === "N2" ? "jlpt_n2_1" : (lvl === "N3" ? "jlpt_n3_1" : (lvl === "N4" ? "jlpt_n4_1" : "jlpt_n5_1"))));
      this.state.jpExamTimeLeft = ((firstEx && firstEx.durationMinutes) || (lvl === "N1" ? 110 : (lvl === "N2" ? 105 : (lvl === "N3" ? 70 : (lvl === "N4" ? 60 : 50))))) * 60;
      this.state.jpExamFilter = "ALL";
      this.state.jpPracticeTestId = "";
    },

    switchJpLevel(lvl) {
      this.ensureJpState();
      var target = lvl === "N1" ? "N1" : (lvl === "N2" ? "N2" : (lvl === "N3" ? "N3" : (lvl === "N4" ? "N4" : "N5")));
      if (target === "N1" && !window.JapaneseN1Data) {
        this.toast("Đang tải dữ liệu học phần JLPT N1...", "info");
        return;
      }
      if (target === "N2" && !window.JapaneseN2Data) {
        this.toast("Đang tải dữ liệu học phần JLPT N2...", "info");
        return;
      }
      if (target === "N3" && !window.JapaneseN3Data) {
        this.toast("Đang tải dữ liệu học phần JLPT N3...", "info");
        return;
      }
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
      this.state.jpPracticeTestId = "";
      this.syncJpLevelDefaults(target, this.state.jpLastLessonByLevel[target]);
      this.saveJpProgress();
      this.render();
    },

    openJpLevel(lvl) {
      this.ensureJpState();
      var target = lvl === "N1" ? "N1" : (lvl === "N2" ? "N2" : (lvl === "N3" ? "N3" : (lvl === "N4" ? "N4" : "N5")));
      this.state.activeJpSection = "lessons";
      if (this.state.activeTab !== "japanese_n5") {
        if (this.getActiveJpLevel() !== target) {
          this.state.jpLastLessonByLevel[this.state.activeJpLevel] = this.state.activeJpLesson;
          this.state.activeJpLevel = target;
          this.syncJpLevelDefaults(this.state.activeJpLevel, this.state.jpLastLessonByLevel[this.state.activeJpLevel]);
          this.saveJpProgress();
        }
        this.switchTab("japanese_n5");
      } else {
        this.switchJpLevel(target);
      }
      if (typeof this.closeMobileSidebar === "function") this.closeMobileSidebar();
    },

    syncJpSidebar() {
      if (typeof document === "undefined") return;
      var n5 = this.getJpCompletedCount("N5");
      var n4 = this.getJpCompletedCount("N4");
      var n3 = this.getJpCompletedCount("N3");
      var n2 = this.getJpCompletedCount("N2");
      var n1 = this.getJpCompletedCount("N1");
      var b5 = document.getElementById("jpN5Badge");
      var b4 = document.getElementById("jpN4Badge");
      var b3 = document.getElementById("jpN3Badge");
      var b2 = document.getElementById("jpN2Badge");
      var b1 = document.getElementById("jpN1Badge");
      var u5 = typeof this.hasKeyScope === "function" ? this.hasKeyScope("jp_n5") : true;
      var u4 = typeof this.hasKeyScope === "function" ? this.hasKeyScope("jp_n4") : true;
      var u3 = typeof this.hasKeyScope === "function" ? this.hasKeyScope("jp_n3") : true;
      var u2 = typeof this.hasKeyScope === "function" ? this.hasKeyScope("jp_n2") : true;
      var u1 = typeof this.hasKeyScope === "function" ? this.hasKeyScope("jp_n1") : true;
      if (b5) b5.innerHTML = u5 ? (n5 + "/25") : '<i class="fa-solid fa-lock text-[8.5px] text-amber-600 mr-0.5"></i>Key';
      if (b4) b4.innerHTML = u4 ? (n4 + "/" + ((window.JapaneseN4Data && window.JapaneseN4Data.lessons.length) || 25)) : '<i class="fa-solid fa-lock text-[8.5px] text-amber-600 mr-0.5"></i>Key';
      if (b3) b3.innerHTML = u3 ? (n3 + "/" + ((window.JapaneseN3Data && window.JapaneseN3Data.lessons.length) || 20)) : '<i class="fa-solid fa-lock text-[8.5px] text-amber-600 mr-0.5"></i>Key';
      if (b2) b2.innerHTML = u2 ? (n2 + "/" + ((window.JapaneseN2Data && window.JapaneseN2Data.lessons.length) || 20)) : '<i class="fa-solid fa-lock text-[8.5px] text-amber-600 mr-0.5"></i>Key';
      if (b1) b1.innerHTML = u1 ? (n1 + "/" + ((window.JapaneseN1Data && window.JapaneseN1Data.lessons.length) || 21)) : '<i class="fa-solid fa-lock text-[8.5px] text-amber-600 mr-0.5"></i>Key';
      var onJp = this.state.activeTab === "japanese_n5";
      var onJpAi = this.state.activeTab === "ai_speaking" && window.AiSpeakingCoach && window.AiSpeakingCoach.lang === "ja";
      var lvl = this.getActiveJpLevel();
      var unlockedFlags = [u5, u4, u3, u2, u1];
      var sideCfg = [
        ["jpSideN5", "N5", "font-bold text-rose-800 bg-rose-50/90 ring-1 ring-rose-200/80", "text-rose-700 font-extrabold"],
        ["jpSideN4", "N4", "font-bold text-indigo-800 bg-indigo-50/90 ring-1 ring-indigo-200/80", "text-indigo-700 font-extrabold"],
        ["jpSideN3", "N3", "font-bold text-emerald-800 bg-emerald-50/90 ring-1 ring-emerald-200/80", "text-emerald-700 font-extrabold"],
        ["jpSideN2", "N2", "font-bold text-violet-800 bg-violet-50/90 ring-1 ring-violet-200/80", "text-violet-700 font-extrabold"],
        ["jpSideN1", "N1", "font-bold text-amber-900 bg-amber-50/90 ring-1 ring-amber-200/80", "text-amber-800 font-extrabold"]
      ];
      sideCfg.forEach(function (cfg, idx) {
        var el = document.getElementById(cfg[0]);
        if (!el) return;
        var act = onJp && lvl === cfg[1];
        el.className = "jp-side-sub w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-[12px] transition " +
          (act ? cfg[2] : "font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50");
        var badgeEl = [b5, b4, b3, b2, b1][idx];
        if (badgeEl) {
          badgeEl.className = "text-[10px] font-mono shrink-0 " +
            (!unlockedFlags[idx] ? "font-extrabold text-amber-700" : (act ? cfg[3] : "font-bold text-slate-400"));
        }
      });
      var aiEl = document.getElementById("jpSideAi");
      if (aiEl) {
        aiEl.className = "jp-side-sub w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-[12px] font-bold transition " +
          (onJpAi ? "text-white bg-rose-600 shadow-sm" : "text-rose-700 bg-rose-50/50 hover:bg-rose-100/70");
      }
      if (typeof this.syncJpSidebarAccordion === "function") {
        this.syncJpSidebarAccordion();
      }
    },

    saveJpProgress(skipCloudSync) {
      try {
        if (this.state.activeJpLevel) {
          this.state.jpLastLessonByLevel[this.state.activeJpLevel] = this.state.activeJpLesson;
        }
        var key = this.getJpStorageKey();
        if (key) {
          localStorage.setItem(key, JSON.stringify(this.exportJpCloudPayload()));
        }
      } catch (e) {}
      if (typeof this.updateSidebarStats === "function") {
        this.updateSidebarStats();
      }
      if (!skipCloudSync && typeof this.scheduleProgressSync === "function") {
        this.scheduleProgressSync();
      }
    },

    resetJpProgressForCurrentUser() {
      this.ensureJpState();
      var key = this.getJpStorageKey();
      if (key) {
        try { localStorage.removeItem(key); } catch (e) {}
      }
      this.state.jpCompletedLessons = {};
      this.state.jpLessonBestScores = {};
      this.state.jpMasteredKanji = {};
      this.state.jpMockBestScores = {};
      this.state.jpPracticeChoices = {};
      this.state.jpExamChoices = {};
      this.state.jpExamSubmitted = {};
      this.state.jpLessonQuizChoices = {};
      this.state.jpLessonQuizSubmitted = {};
      this.state.jpLastLessonByLevel = { N5: 1, N4: 26, N3: 51, N2: 71, N1: 91 };
      this.syncJpLevelDefaults(this.state.activeJpLevel || "N5", this.state.jpLastLessonByLevel[this.state.activeJpLevel || "N5"]);
    },

    getNextRecommendedJpLesson(lvlOverride) {
      var lvl = lvlOverride || this.getActiveJpLevel();
      var data = lvl === "N1" ? window.JapaneseN1Data : (lvl === "N2" ? window.JapaneseN2Data : (lvl === "N3" ? window.JapaneseN3Data : (lvl === "N4" ? window.JapaneseN4Data : window.JapaneseN5Data)));
      var lessons = (data && data.lessons) || [];
      var doneMap = this.state.jpCompletedLessons || {};
      for (var i = 0; i < lessons.length; i++) {
        if (!doneMap[lessons[i].lesson]) return lessons[i];
      }
      return lessons[lessons.length - 1] || null;
    },

    resumeNextJpLesson() {
      this.ensureJpState();
      var nextL = this.getNextRecommendedJpLesson();
      this.state.activeJpSection = "lessons";
      if (nextL) {
        this.selectJpLesson(nextL.lesson);
      } else {
        this.renderJpKeepScroll();
      }
    },

    openJpAiSpeaking(lessonNum, targetMode) {
      this.ensureJpState();
      var lvl = this.getActiveJpLevel();
      var lNum = parseInt(lessonNum, 10) || this.state.activeJpLesson || 1;
      if (window.AiSpeakingCoach && typeof window.AiSpeakingCoach.openForJapaneseLesson === "function") {
        window.AiSpeakingCoach.openForJapaneseLesson(lNum, lvl, targetMode || "CHAT");
      } else {
        this.switchTab("ai_speaking");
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
        if (levelFilter === "N3" && (k < 51 || k > 70)) continue;
        if (levelFilter === "N2" && (k < 71 || k > 90)) continue;
        if (levelFilter === "N1" && (k < 91 || k > 111)) continue;
        count++;
      }
      return count;
    },

    getJpTotalLessonsCount() {
      var n5 = (window.JapaneseN5Data && Array.isArray(window.JapaneseN5Data.lessons)) ? window.JapaneseN5Data.lessons.length : 25;
      var n4 = (window.JapaneseN4Data && Array.isArray(window.JapaneseN4Data.lessons)) ? window.JapaneseN4Data.lessons.length : 0;
      var n3 = (window.JapaneseN3Data && Array.isArray(window.JapaneseN3Data.lessons)) ? window.JapaneseN3Data.lessons.length : 0;
      var n2 = (window.JapaneseN2Data && Array.isArray(window.JapaneseN2Data.lessons)) ? window.JapaneseN2Data.lessons.length : 0;
      var n1 = (window.JapaneseN1Data && Array.isArray(window.JapaneseN1Data.lessons)) ? window.JapaneseN1Data.lessons.length : 0;
      return (n5 || 25) + n4 + n3 + n2 + n1;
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
      var dm = (lessonNum >= 91 ? window.JapaneseN1DriveMedia : (lessonNum >= 71 ? window.JapaneseN2DriveMedia : (lessonNum >= 51 ? window.JapaneseN3DriveMedia : (lessonNum >= 26 ? window.JapaneseN4DriveMedia : window.JapaneseN5DriveMedia)))) || this.getActiveJpDriveMedia();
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
      var lvl = this.getJpLevelForLesson(curLesson.lesson);
      var isN1 = lvl === "N1";
      var isN2 = lvl === "N2";
      var isN3 = lvl === "N3";
      var isN4 = lvl === "N4";
      var unitLbl = this.getJpLessonLabel(curLesson.lesson, false);
      var driveL = this.getJpDriveLesson(curLesson.lesson);
      var dVideos = (driveL && driveL.videos) || [];
      var dDocs = (driveL && driveL.docs) || [];
      var localNames = curLesson.videos || [];
      var folderName = isN1 ? "N1 Dũng Mori 2024" : (isN2 ? "N2 Dũng Mori 2024" : (isN3 ? "N3 Dũng Mori 2024" : (isN4 ? "N4 Dũng Mori 2024" : "N5 Dũng Mori 2024")));
      var badgeBg = isN1 ? "bg-amber-600" : (isN2 ? "bg-violet-600" : (isN3 ? "bg-emerald-600" : (isN4 ? "bg-indigo-600" : "bg-rose-600")));
      var badgeTxt = isN1 ? "text-amber-300" : (isN2 ? "text-violet-300" : (isN3 ? "text-emerald-300" : (isN4 ? "text-indigo-300" : "text-rose-300")));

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
              '<span><i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i>Đã nhận diện trọn bộ <strong>' + linkedCount + '/' + localNames.length + ' Video ' + unitLbl + '</strong> trên máy — Bấm vào bài giảng bên dưới để phát ngay!</span>' +
            '</div>'
          ) : (
            '<div class="p-3.5 rounded-2xl bg-indigo-50/80 border border-indigo-200 text-xs text-indigo-950 flex flex-wrap items-center justify-between gap-2 leading-relaxed">' +
              '<span><i class="fa-solid fa-bolt text-indigo-600 mr-1.5"></i>Kết nối thư mục <strong>' + folderName + '</strong> trên máy tính để phát trực tiếp <strong>' + localNames.length + ' video 1080p</strong> của ' + unitLbl + '.</span>' +
              '<button type="button" onclick="App.triggerJpLocalVideoPicker()" class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold shrink-0 transition"><i class="fa-solid fa-folder-open mr-1"></i>Chọn thư mục ' + lvl + '</button>' +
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
              '<span class="w-10 h-10 rounded-xl ' + badgeBg + ' flex items-center justify-center text-sm shadow-md shrink-0"><i class="fa-solid fa-play"></i></span>' +
              '<div class="min-w-0">' +
                '<span class="text-[10px] font-mono font-bold uppercase tracking-wider ' + badgeTxt + ' block">BƯỚC 0 • VIDEO BÀI GIẢNG GỐC DŨNG MORI (JLPT ' + lvl + ')</span>' +
                '<h4 class="text-sm sm:text-base font-display font-extrabold truncate">' + unitLbl + ': ' + (dVideos.length || localNames.length) + ' video bài giảng' + (dDocs.length ? (' • ' + dDocs.length + ' tài liệu PDF') : "") + '</h4>' +
              '</div>' +
            '</div>' +
            '<div class="flex flex-wrap items-center gap-2">' +
              (!this.state.jpActiveVideoUrl && firstVideo ? '<button type="button" onclick=\'App.openJpDriveMedia(' + JSON.stringify(firstVideo.id) + ', ' + JSON.stringify(firstVideo.title) + ', "video")\' class="px-3.5 py-1.5 rounded-xl ' + badgeBg + ' hover:opacity-95 text-white text-xs font-extrabold transition"><i class="fa-solid fa-play mr-1"></i>Xem video đầu tiên</button>' : "") +
            '</div>' +
          '</div>' +
          '<div class="p-4 sm:p-5 space-y-4">' +
            this.renderJpActiveCinemaBox() +
            (listHtml ? '<div class="space-y-2"><span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block"><i class="fa-solid fa-list-ol mr-1"></i>Danh sách video bài giảng (học theo thứ tự)</span>' + listHtml + '</div>' : "") +
            (dDocs.length ? (
              '<div class="space-y-2">' +
                '<span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block"><i class="fa-solid fa-paperclip mr-1"></i>Tài liệu PDF đi kèm</span>' +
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
    // MODULE 1C (JLPT N3): CHUYÊN ĐỀ ĐỌC HIỂU • NGHE HIỂU MONDAI 1–5 • TỪ VỰNG & KIKUTAN
    // ========================================================================
    renderJpN3MasteryHub() {
      var self = this;
      var dm = window.JapaneseN3DriveMedia || {};
      var tab = this.state.jpN3HubTab || "READING";
      var rStudio = dm.readingStudio || [];
      var lStudio = dm.listeningStudio || [];
      var vTopics = dm.vocabTopics || [];
      var kTopics = dm.kikutanTopics || [];

      var N3_CONFUSING_PAIRS = [
        {
          badge: "Chương 01",
          title: "1. Bộ tứ Phỏng đoán & Truyền đạt: ～そう vs ～よう／みたい vs ～らしい",
          diff: "• Vます／A bỏ い・な ＋ そう: Nhìn trực quan bằng mắt thấy sắp xảy ra (雨が降りそうだ).\n• Thể thông thường ＋ よう（văn viết）／みたい（văn nói）: Suy đoán chủ quan từ cảm giác/bối cảnh.\n• Thể thông thường（N／Aな bỏ だ）＋ らしい: Phỏng đoán khách quan dựa trên tin đồn, thông tin đáng tin cậy nghe được.",
          ex: { jp: "天気予報によると、明日は大雨が降るらしい。", reading: "てんきよほうによると、あしたはおおあめがふるらしい。", vi: "Theo dự báo thời tiết (nguồn tin khách quan) thì nghe nói ngày mai sẽ có mưa to." }
        },
        {
          badge: "Chương 06",
          title: "2. Trục Thời gian dễ bẫy: ～うちに vs ～間に vs ～最中に",
          diff: "• ～うちに: Tranh thủ làm trước khi trạng thái biến đổi (温かいうちに食べてください).\n• ～間に: Một sự việc khoảnh khắc xảy ra lọt vào trong khoảng thời gian sự việc khác kéo dài (留守の間に荷物が届いた).\n• ～最中に: Đang đúng lúc cao trào làm gì thì sự cố bất ngờ ập tới cản trở (会議の最中に停電した).",
          ex: { jp: "忘れないうちに、メモを取っておこう。", reading: "わすれないうちに、メモをとっておこう。", vi: "Nhân lúc còn chưa quên, hãy ghi chú sẵn lại nào." }
        },
        {
          badge: "Chương 08",
          title: "3. Nguyên nhân tích cực & tiêu cực: ～おかげで vs ～せいで",
          diff: "• ～おかげで: Nhờ có ~ (mang lại kết quả tốt đẹp, biết ơn).\n• ～せいで: Tại vì / Do lỗi của ~ (dẫn đến kết quả xấu, đổ lỗi hoặc tiếc nuối).",
          ex: { jp: "先生のおかげで、N3に合格することができました。", reading: "せんせいのおかげで、N3にごうかくすることができました。", vi: "Nhờ có thầy cô mà em đã có thể thi đỗ JLPT N3." }
        },
        {
          badge: "Chương 11–12",
          title: "4. Giới từ học thuật: ～について vs ～に対して vs ～によって vs ～にとって",
          diff: "• N＋について／に関して: Về chủ đề N (bàn luận, nghiên cứu).\n• N＋に対して: Hướng thái độ/hành động tới đối tượng N, hoặc tương phản với N.\n• N＋によって: Tùy thuộc vào N / Do nguyên nhân N / Bằng phương tiện N / Bởi tác giả N (câu bị động).\n• N＋にとって: Đứng trên lập trường/quan điểm đánh giá của N (私にとって大切だ).",
          ex: { jp: "国によって、生活習慣や文化が大きく違う。", reading: "くにによって、せいかつしゅうかんやぶんかがおおきくちがう。", vi: "Tùy theo từng quốc gia mà thói quen sinh hoạt và văn hóa rất khác nhau." }
        },
        {
          badge: "Chương 15",
          title: "5. Phủ định bộ phận: ～わけではない vs ～とは限らない",
          diff: "• ～わけではない: Không hẳn là / Không có nghĩa là (phủ định kết luận cực đoan từ một sự thật).\n• ～とは限らない: Chưa chắc đã luôn luôn là ~ (luôn có ngoại lệ: 高い物がいいとは限らない).",
          ex: { jp: "甘い物が嫌いなわけではないが、ダイエット中なんです。", reading: "あまいものがきらいなわけではないが、ダイエットちゅうなんです。", vi: "Không hẳn là tôi ghét đồ ngọt đâu, chỉ là tôi đang ăn kiêng thôi." }
        },
        {
          badge: "Chương 16",
          title: "6. Ba cấp độ suy luận logic: ～はずだ vs ～わけだ vs ～に違いない",
          diff: "• ～はずだ: Chắc chắn phải thế (dựa trên lịch trình, căn cứ logic khách quan; trái với kỳ vọng dùng はずだった).\n• ～わけだ: Thảo nào / Tất yếu dẫn đến kết quả đó (hiểu ra sự tình hợp lý: 暑いわけだ).\n• ～に違いない: Chắc chắn không sai vào đâu được (khẳng định niềm tin mạnh của người nói).",
          ex: { jp: "エアコンが壊れているんだから、部屋が暑いわけだ。", reading: "エアコンがこわれているんだから、へやがあついわけだ。", vi: "Điều hòa bị hỏng nên hèn chi căn phòng nóng thế là phải." }
        },
        {
          badge: "Chương 05 & 18",
          title: "7. Trạng thái giữ nguyên & tràn ngập: ～まま vs ～っぱなし • ～ばかり vs ～だらけ",
          diff: "• ～まま: Giữ nguyên trạng thái (trung tính: 靴を履いたまま入る).\n• Vます＋っぱなし: Bỏ mặc trạng thái lẽ ra phải tắt/dọn (phê phán: テレビをつけっぱなしで寝る).\n• N＋だらけ: Đầy rẫy thứ bẩn/lỗi tiêu cực (間違いだらけ・泥だらけ) ↔ ～ばかり: Toàn là (lặp đi lặp lại một thứ).",
          ex: { jp: "窓を開けっぱなしで出かけたせいで、部屋が雨でぬれてしまった。", reading: "まどをあけっぱなしででかけたせいで、へやがあめでぬれてしまった。", vi: "Tại đi ra ngoài mà cứ để cửa sổ mở toang nên căn phòng bị ướt hết vì mưa." }
        },
        {
          badge: "Chương 19–20",
          title: "8. Khó làm vs Có nguy cơ: Vます＋かねる vs Vます＋かねない",
          diff: "• Vます＋かねる: Khó lòng mà thực hiện được (cách từ chối lịch sự trong công sở: 賛成しかねます).\n• Vます＋かねない: Rất có nguy cơ xảy ra chuyện xấu (事故を起こしかねない).",
          ex: { jp: "そんなスピードで運転したら、大事故を起こしかねない。", reading: "そんなスピードでうんてんしたら、だいじこをおこしかねない。", vi: "Nếu lái xe với tốc độ như thế thì rất có nguy cơ gây ra tai nạn nghiêm trọng." }
        }
      ];

      var renderTopicCards = function (arr, badgePrefix) {
        if (!arr || !arr.length) return '<p class="text-xs text-slate-500 py-4">Đang cập nhật danh mục video...</p>';
        return '<div class="space-y-3">' + arr.map(function (grp, gi) {
          var vids = grp.videos || [];
          var docs = grp.docs || [];
          return (
            '<details class="rounded-2xl border border-slate-200/90 bg-white overflow-hidden group"' + (gi === 0 ? " open" : "") + '>' +
              '<summary class="list-none cursor-pointer p-3.5 sm:p-4 flex items-center justify-between gap-3 hover:bg-slate-50 transition">' +
                '<div class="flex items-center gap-3 min-w-0">' +
                  '<span class="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 font-mono text-xs font-extrabold flex items-center justify-center shrink-0">' + (gi + 1) + '</span>' +
                  '<div class="min-w-0">' +
                    '<p class="text-xs sm:text-sm font-display font-extrabold text-slate-900 truncate">' + escJp(grp.title) + '</p>' +
                    '<p class="text-[11px] text-slate-500">' + vids.length + ' video bài giảng' + (docs.length ? (' • ' + docs.length + ' tài liệu PDF') : "") + '</p>' +
                  '</div>' +
                '</div>' +
                '<i class="fa-solid fa-chevron-down text-xs text-slate-400 transition group-open:rotate-180"></i>' +
              '</summary>' +
              '<div class="px-4 pb-4 space-y-3 border-t border-slate-100 pt-3">' +
                (vids.length ? '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">' + vids.map(function (v, vi) { return self.renderJpMediaButton(v, "video", badgePrefix + " " + (vi + 1)); }).join("") + '</div>' : "") +
                (docs.length ? '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' + docs.map(function (d) { return self.renderJpMediaButton(d, "pdf", "TÀI LIỆU PDF"); }).join("") + '</div>' : "") +
              '</div>' +
            '</details>'
          );
        }).join("") + '</div>';
      };

      var bodyHtml = "";
      if (tab === "READING") {
        bodyHtml =
          '<div class="space-y-4">' +
            '<div class="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-950">' +
              '<span><i class="fa-solid fa-book-open-reader text-emerald-600 mr-1.5"></i><strong>Chặng 2 • Chiến thuật Đọc hiểu N3:</strong> Xem video chữa đề chi tiết từ Đoạn ngắn (短文) → Đoạn trung (中文) → Đoạn dài (長文) → Tìm kiếm thông tin (情報検索).</span>' +
              '<button type="button" onclick="App.openJpLibraryAction(\'practice\',\'n3p_jlpt_reading_1\',\'\')" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold shrink-0">Làm đề Đọc hiểu tương tác →</button>' +
            '</div>' +
            renderTopicCards(rStudio, "ĐỌC HIỂU") +
          '</div>';
      } else if (tab === "LISTENING") {
        var mIdx = Math.min(this.state.jpN3MondaiIdx || 0, Math.max(0, lStudio.length - 1));
        var curM = lStudio[mIdx] || { title: "Nghe hiểu N3", videos: [], audio: [] };
        bodyHtml =
          '<div class="space-y-4">' +
            '<div class="flex flex-wrap gap-1.5">' +
              lStudio.map(function (m, idx) {
                var act = idx === mIdx;
                return '<button type="button" onclick="App.state.jpN3MondaiIdx=' + idx + ';App.renderJpKeepScroll()" class="px-3.5 py-2 rounded-xl border text-xs font-extrabold transition ' + (act ? "bg-emerald-600 border-emerald-600 text-white shadow-sm" : "bg-white border-slate-200 text-slate-700 hover:border-emerald-300") + '">' + escJp(m.title) + ' (' + (m.videos.length + m.audio.length) + ')</button>';
              }).join("") +
            '</div>' +
            '<div class="rounded-2xl border border-slate-200 p-4 space-y-4 bg-slate-50/50">' +
              ((curM.videos || []).length ? (
                '<div class="space-y-2">' +
                  '<span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block"><i class="fa-solid fa-film mr-1"></i>Video hướng dẫn & chữa đề chi tiết (' + curM.videos.length + ' video)</span>' +
                  '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">' +
                    curM.videos.map(function (v, vi) { return self.renderJpMediaButton(v, "video", "VIDEO " + (vi + 1)); }).join("") +
                  '</div>' +
                '</div>'
              ) : "") +
              ((curM.audio || []).length ? (
                '<div class="space-y-2">' +
                  '<span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block"><i class="fa-solid fa-headphones mr-1"></i>File nghe MP3 thực chiến (' + curM.audio.length + ' track)</span>' +
                  '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">' +
                    curM.audio.map(function (a, ai) { return self.renderJpMediaButton(a, "audio", "TRACK " + (ai + 1)); }).join("") +
                  '</div>' +
                '</div>'
              ) : "") +
            '</div>' +
          '</div>';
      } else if (tab === "VOCAB") {
        bodyHtml = renderTopicCards(vTopics, "TỪ VỰNG");
      } else if (tab === "KIKUTAN") {
        bodyHtml = renderTopicCards(kTopics, "KIKUTAN");
      } else {
        bodyHtml =
          '<div class="grid grid-cols-1 gap-3.5">' +
            N3_CONFUSING_PAIRS.map(function (item, idx) {
              var shKey = "n3pair-" + idx;
              var sh = self.state.jpShadowResults[shKey];
              return (
                '<div class="rounded-2xl border border-slate-200/90 overflow-hidden bg-white">' +
                  '<div class="px-4 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">' +
                    '<h4 class="text-xs sm:text-sm font-display font-extrabold text-white">' + escJp(item.title) + '</h4>' +
                    '<span class="px-2.5 py-0.5 rounded-full bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-[10px] font-mono font-extrabold">' + escJp(item.badge) + '</span>' +
                  '</div>' +
                  '<div class="p-4 space-y-3 text-xs">' +
                    '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 whitespace-pre-line leading-relaxed font-medium">' + escJp(item.diff) + '</div>' +
                    '<div class="p-3 rounded-xl bg-emerald-50/50 border border-emerald-200/80 flex items-start justify-between gap-2">' +
                      '<div>' +
                        '<p class="text-xs sm:text-sm font-extrabold text-slate-900">' + escJp(item.ex.jp) + '</p>' +
                        '<p class="text-[11px] text-emerald-800">' + escJp(item.ex.reading) + '</p>' +
                        '<p class="text-xs text-slate-600 mt-0.5">' + escJp(item.ex.vi) + '</p>' +
                      '</div>' +
                      '<div class="flex items-center gap-1 shrink-0">' +
                        '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(item.ex.reading || item.ex.jp) + ', 0.92)\' class="w-8 h-8 rounded-xl bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition"><i class="fa-solid fa-volume-high"></i></button>' +
                        '<button type="button" onclick=\'App.practiceJpShadow(' + JSON.stringify(shKey) + ', ' + JSON.stringify(item.ex.jp) + ', ' + JSON.stringify(item.ex.reading || item.ex.jp) + ')\' class="w-8 h-8 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-600 hover:text-white flex items-center justify-center transition"><i class="fa-solid fa-microphone"></i></button>' +
                      '</div>' +
                    '</div>' +
                    (sh ? (sh.listening ? '<span class="text-[11px] font-bold text-rose-600 animate-pulse block">🎙️ Đang nghe bạn phát âm...</span>' : '<span class="text-[11px] font-bold ' + (sh.passed ? "text-emerald-700" : "text-amber-800") + ' block">Độ khớp ' + sh.score + '%: "' + escJp(sh.spoken) + '"</span>') : "") +
                  '</div>' +
                '</div>'
              );
            }).join("") +
          '</div>';
      }

      return (
        '<div class="space-y-4">' +
          '<div class="academic-card p-4 sm:p-5 space-y-4">' +
            '<div class="flex flex-col xl:flex-row xl:items-center justify-between gap-3 border-b border-slate-100 pb-3.5">' +
              '<div>' +
                '<span class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 block">TRUNG TÂM CHUYÊN ĐỀ CHẶNG 2 & PHÂN BIỆT TRỌNG TÂM JLPT N3</span>' +
                '<h3 class="text-base sm:text-lg font-display font-extrabold text-slate-900">Đọc Hiểu (短文・中文・長文・情報検索) • Nghe Hiểu Mondai 1–5 • Mimikara & Kikutan</h3>' +
              '</div>' +
              '<div class="inline-flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-2xl self-start">' +
                [
                  { id: "READING", lbl: "📖 Đọc hiểu (65 Video)" },
                  { id: "LISTENING", lbl: "🎧 Nghe Mondai 1–5 (116)" },
                  { id: "VOCAB", lbl: "🧠 Video Từ vựng (46)" },
                  { id: "KIKUTAN", lbl: "🔁 Kikutan 12 Chủ đề (64)" },
                  { id: "CONFUSING", lbl: "⚡ Phân biệt Ngữ pháp" }
                ].map(function (m) {
                  var act = tab === m.id;
                  return '<button type="button" onclick="App.state.jpN3HubTab=\'' + m.id + '\';App.renderJpKeepScroll()" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ' + (act ? "bg-white text-emerald-700 shadow-sm" : "text-slate-600 hover:text-slate-900") + '">' + m.lbl + '</button>';
                }).join("") +
              '</div>' +
            '</div>' +
            this.renderJpActiveCinemaBox() +
            bodyHtml +
          '</div>' +
        '</div>'
      );
    },

    // ========================================================================
    // MODULE 1D (JLPT N2): CHUYÊN ĐỀ ĐỌC HIỂU 5 DẠNG • NGHE HIỂU • GÓC CHUYÊN SÂU • PHỎNG VẤN & KIKUTAN
    // ========================================================================
    renderJpN2MasteryHub() {
      var self = this;
      var dm = window.JapaneseN2DriveMedia || {};
      var tab = this.state.jpN2HubTab || "READING";
      var rStudio = dm.readingStudio || [];
      var lStudio = dm.listeningStudio || [];
      var sStudio = dm.specialStudio || [];
      var vTopics = dm.vocabTopics || [];
      var kTopics = dm.kikutanTopics || [];

      var N2_CONFUSING_PAIRS = [
        {
          badge: "Chương 02 • Góc chuyên sâu #6",
          title: "1. Tương xứng kỳ vọng vs Hệ quả đáng tiếc: ～だけに vs ～ばかりに vs ～だけあって",
          diff: "• ～だけあって: Đúng là không hổ danh ~ (chỉ dùng cho lời khen tích cực: 一流ホテルだけあってサービスが最高だ).\n• ～だけに: Chính vì ~ nên càng ~ (có thể dẫn đến cả kết quả tốt lẫn xấu do mức độ tương xứng).\n• ～ばかりに: Chỉ tại trót / chỉ vì ~ mà dẫn đến hậu quả đáng tiếc ngoài ý muốn (うそをついたばかりに信用を失った).",
          ex: { jp: "期待していただけに、不合格だと知って本当にショックだった。", reading: "きたいしていただけに、ふごうかくだとしってほんとうにショックだった。", vi: "Chính vì đã kỳ vọng nhiều nên khi biết tin trượt tôi thực sự rất sốc." }
        },
        {
          badge: "Chương 05 • Góc chuyên sâu #3 & #15",
          title: "2. Điều kiện tiên quyết & Suy đoán cá tính: ～ないことには vs ～をぬきにしては • ～ことだから",
          diff: "• ～ないことには＋(phủ định): Nếu không làm X trước thì không thể Y (実際に見てみないことには決められない).\n• N＋をぬきにしては: Nếu thiếu đi nhân vật/yếu tố N thì không thể thành công (彼の協力をぬきにしては完成しなかった).\n• Danh từ chỉ người＋のことだから: Vì tính cách quen thuộc của người đó nên chắc chắn là ~ (真面目な彼のことだから).",
          ex: { jp: "一度自分でやってみないことには、難しさは分からない。", reading: "いちどじぶんでやってみないことには、むずかしさはわからない。", vi: "Nếu chưa tự mình làm thử một lần thì không thể hiểu được độ khó của nó." }
        },
        {
          badge: "Chương 07 • Góc chuyên sâu #7",
          title: "3. Mở rộng phạm vi: ～に限らず vs ～のみならず vs ～はもとより",
          diff: "• N＋に限らず: Không chỉ giới hạn ở N mà rộng ra mọi đối tượng cùng loại (男性に限らず女性にも人気だ).\n• ～のみならず（văn viết trang trọng）: Không những ~ mà còn ~ (đi được với cả N, V, A).\n• N＋はもとより: N thì đương nhiên không cần bàn, mà ngay cả vế sau cũng ~.",
          ex: { jp: "このアニメは子どもに限らず、大人にも人気がある。", reading: "このアニメはこどもにかぎらず、おとなにもにんきがある。", vi: "Bộ anime này không chỉ giới hạn ở trẻ em mà còn được cả người lớn yêu thích." }
        },
        {
          badge: "Chương 10 & 11 • Góc chuyên sâu #5",
          title: "4. Tỷ lệ biến đổi & Tuân thủ: ～にしたがって vs ～にともない vs ～に基づいて",
          diff: "• ～にしたがって: ① Càng ~ thì càng biến đổi song song; ② Tuân theo chỉ thị/quy tắc/luật lệ.\n• ～にともない／にともなって: Kéo theo sự kiện/xu hướng quy mô lớn (経済発展にともない).\n• N＋に基づいて: Dựa trên nền tảng dữ liệu/luật/sự thật có thật (調査結果に基づいて計画を立てる).",
          ex: { jp: "アンケートの結果に基づいて、新商品の企画を見直した。", reading: "アンケートのけっかにもとづいて、しんしょうひんのきかくをみなおした。", vi: "Dựa trên kết quả khảo sát, chúng tôi đã rà soát lại kế hoạch sản phẩm mới." }
        },
        {
          badge: "Chương 10 & 17",
          title: "5. Thời điểm trang trọng: ～に際して vs ～にあたって vs ～に先立って",
          diff: "• ～に際して: Nhân dịp / Khi đứng trước cột mốc quan trọng (お申し込みに際しての注意事項).\n• ～にあたって: Khi bước vào khởi đầu mới mang tính tích cực, chủ động chuẩn bị (新事業を始めるにあたって).\n• ～に先立って: Trước khi sự kiện lớn diễn ra thì làm bước chuẩn bị tiền đề trước (開会に先立って挨拶する).",
          ex: { jp: "留学するにあたって、家族や先生に相談した。", reading: "りゅうがくするにあたって、かぞくやせんせいにそうだんした。", vi: "Trước thềm đi du học, tôi đã trao đổi xin lời khuyên từ gia đình và thầy cô." }
        },
        {
          badge: "Chương 16 • Góc chuyên sâu #12 & #14",
          title: "6. Sau quá trình dài & Trên cơ sở: ～あげく vs ～末に • Vた上で vs Nの上では",
          diff: "• Vた／Nの＋あげく: Sau bao phen vất vả/rắc rối lại dẫn đến kết cục XẤU, thất vọng (口論のあげく別れた).\n• Vた／Nの＋末（に）: Sau quá trình suy nghĩ/nỗ lực dài dẫn đến quyết định lớn (có thể tốt hoặc trung tính: 悩んだ末に決心した).\n• Vた上で: Sau khi hoàn thành bước X mới làm Y ↔ Nの上では: Xét trên mặt lý thuyết/sổ sách N (計算の上では).",
          ex: { jp: "いろいろ悩んだ末に、自分の会社を立ち上げることに決めた。", reading: "いろいろなやんだすえに、じぶんのかいしゃをたちあげることにきめた。", vi: "Sau bao trăn trở suy nghĩ, tôi đã quyết định thành lập công ty riêng." }
        },
        {
          badge: "Chương 18",
          title: "7. Nghịch tiếp & Biến đổi một chiều: ～つつ（も） vs ～わりに（は） • ～つつある vs ～一方だ",
          diff: "• Vます＋つつ（も）: Tuy biết rõ trong lòng là không nên nhưng vẫn làm (体に悪いと知りつつタバコを吸う).\n• ～わりに（は）: So với tiêu chuẩn/giá tiền/tuổi tác thì đáng ngạc nhiên là ~ (値段のわりにおいしい).\n• Vます＋つつある: Đang dần dần chuyển biến (回復しつつある) ↔ Vる＋一方だ: Ngày càng tăng/xấu đi theo một chiều.",
          ex: { jp: "甘いものを控えようと思いつつ、ついケーキを食べてしまった。", reading: "あまいものをひかえようとおもいつつ、ついケーキをたべてしまった。", vi: "Tuy trong bụng nghĩ là sẽ hạn chế đồ ngọt nhưng lại lỡ ăn bánh kem mất." }
        },
        {
          badge: "Chương 19 • Góc chuyên sâu #10",
          title: "8. Bắt buộc & Trách nhiệm đạo lý: ～ざるをえない vs ～わけにはいかない vs ～わけがない",
          diff: "• Vない(bỏ ない)＋ざるをえない（する→せざるをえない）: Dù không muốn nhưng hoàn cảnh ép buộc đành phải làm.\n• Vる＋わけにはいかない: Xét về trách nhiệm/lương tâm/quy tắc xã hội thì KHÔNG ĐƯỢC PHÉP làm (明日試験だから遊ぶわけにはいかない).\n• ～わけがない: Tuyệt đối không đời nào có chuyện đó (phủ định 100% khả năng).",
          ex: { jp: "大事な会議があるから、少しくらい熱があっても休むわけにはいかない。", reading: "だいじなかいぎがあるから、すこしくらいねつがあってもやすむわけにはいかない。", vi: "Vì có cuộc họp quan trọng nên dù hơi sốt một chút tôi cũng không thể nghỉ được." }
        }
      ];

      var renderTopicCards = function (arr, badgePrefix) {
        if (!arr || !arr.length) return '<p class="text-xs text-slate-500 py-4">Đang cập nhật danh mục video...</p>';
        return '<div class="space-y-3">' + arr.map(function (grp, gi) {
          var vids = grp.videos || [];
          var docs = grp.docs || [];
          return (
            '<details class="rounded-2xl border border-slate-200/90 bg-white overflow-hidden group"' + (gi === 0 ? " open" : "") + '>' +
              '<summary class="list-none cursor-pointer p-3.5 sm:p-4 flex items-center justify-between gap-3 hover:bg-slate-50 transition">' +
                '<div class="flex items-center gap-3 min-w-0">' +
                  '<span class="w-9 h-9 rounded-xl bg-violet-50 text-violet-700 font-mono text-xs font-extrabold flex items-center justify-center shrink-0">' + (gi + 1) + '</span>' +
                  '<div class="min-w-0">' +
                    '<p class="text-xs sm:text-sm font-display font-extrabold text-slate-900 truncate">' + escJp(grp.title) + '</p>' +
                    '<p class="text-[11px] text-slate-500">' + vids.length + ' video bài giảng' + (docs.length ? (' • ' + docs.length + ' tài liệu PDF') : "") + '</p>' +
                  '</div>' +
                '</div>' +
                '<i class="fa-solid fa-chevron-down text-xs text-slate-400 transition group-open:rotate-180"></i>' +
              '</summary>' +
              '<div class="px-4 pb-4 space-y-3 border-t border-slate-100 pt-3">' +
                (vids.length ? '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">' + vids.map(function (v, vi) { return self.renderJpMediaButton(v, "video", badgePrefix + " " + (vi + 1)); }).join("") + '</div>' : "") +
                (docs.length ? '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' + docs.map(function (d) { return self.renderJpMediaButton(d, "pdf", "TÀI LIỆU PDF"); }).join("") + '</div>' : "") +
              '</div>' +
            '</details>'
          );
        }).join("") + '</div>';
      };

      var bodyHtml = "";
      if (tab === "READING") {
        bodyHtml =
          '<div class="space-y-4">' +
            '<div class="p-3.5 rounded-2xl bg-violet-50/80 border border-violet-200 flex flex-wrap items-center justify-between gap-2 text-xs text-violet-950">' +
              '<span><i class="fa-solid fa-book-open-reader text-violet-600 mr-1.5"></i><strong>Chặng 2 • Chiến thuật Đọc hiểu 5 dạng JLPT N2:</strong> Đoạn ngắn (短文) → Đoạn trung (中文) → Đoạn dài (長文) → So sánh 2 văn bản A/B (比較読解) → Tìm kiếm thông tin (情報検索).</span>' +
              '<button type="button" onclick="App.openJpLibraryAction(\'practice\',\'n2p_jlpt_rd_1\',\'\')" class="px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-extrabold shrink-0">Làm đề Đọc hiểu N2 tương tác →</button>' +
            '</div>' +
            renderTopicCards(rStudio, "ĐỌC HIỂU N2") +
          '</div>';
      } else if (tab === "LISTENING") {
        var mIdx = Math.min(this.state.jpN2MondaiIdx || 0, Math.max(0, lStudio.length - 1));
        var curM = lStudio[mIdx] || { title: "Nghe hiểu N2", videos: [], audio: [] };
        bodyHtml =
          '<div class="space-y-4">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<div class="flex flex-wrap gap-1.5">' +
                lStudio.map(function (m, idx) {
                  var act = idx === mIdx;
                  return '<button type="button" onclick="App.state.jpN2MondaiIdx=' + idx + ';App.renderJpKeepScroll()" class="px-3.5 py-2 rounded-xl border text-xs font-extrabold transition ' + (act ? "bg-violet-600 border-violet-600 text-white shadow-sm" : "bg-white border-slate-200 text-slate-700 hover:border-violet-300") + '">' + escJp(m.title) + '</button>';
                }).join("") +
              '</div>' +
              '<button type="button" onclick="App.openJpLibraryAction(\'practice\',\'n2p_listen_ch_1\',\'\')" class="px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-extrabold shrink-0">Luyện trắc nghiệm Nghe N2 →</button>' +
            '</div>' +
            '<div class="rounded-2xl border border-slate-200 p-4 space-y-4 bg-slate-50/50">' +
              ((curM.audio || []).length ? (
                '<div class="space-y-2">' +
                  '<span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block"><i class="fa-solid fa-headphones mr-1"></i>File nghe MP3 chuẩn JLPT N2 (' + curM.audio.length + ' track)</span>' +
                  '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">' +
                    curM.audio.map(function (a, ai) { return self.renderJpMediaButton(a, "audio", "TRACK " + (ai + 1)); }).join("") +
                  '</div>' +
                '</div>'
              ) : "") +
            '</div>' +
          '</div>';
      } else if (tab === "SPECIAL") {
        bodyHtml = renderTopicCards(sStudio, "CHUYÊN SÂU");
      } else if (tab === "VOCAB") {
        bodyHtml = renderTopicCards(vTopics, "TỪ VỰNG N2");
      } else if (tab === "KIKUTAN") {
        bodyHtml = renderTopicCards(kTopics, "KIKUTAN N2");
      } else {
        bodyHtml =
          '<div class="grid grid-cols-1 gap-3.5">' +
            N2_CONFUSING_PAIRS.map(function (item, idx) {
              var shKey = "n2pair-" + idx;
              var sh = self.state.jpShadowResults[shKey];
              return (
                '<div class="rounded-2xl border border-slate-200/90 overflow-hidden bg-white">' +
                  '<div class="px-4 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">' +
                    '<h4 class="text-xs sm:text-sm font-display font-extrabold text-white">' + escJp(item.title) + '</h4>' +
                    '<span class="px-2.5 py-0.5 rounded-full bg-violet-500/30 border border-violet-400/40 text-violet-200 text-[10px] font-mono font-extrabold">' + escJp(item.badge) + '</span>' +
                  '</div>' +
                  '<div class="p-4 space-y-3 text-xs">' +
                    '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 whitespace-pre-line leading-relaxed font-medium">' + escJp(item.diff) + '</div>' +
                    '<div class="p-3 rounded-xl bg-violet-50/50 border border-violet-200/80 flex items-start justify-between gap-2">' +
                      '<div>' +
                        '<p class="text-xs sm:text-sm font-extrabold text-slate-900">' + escJp(item.ex.jp) + '</p>' +
                        '<p class="text-[11px] text-violet-800">' + escJp(item.ex.reading) + '</p>' +
                        '<p class="text-xs text-slate-600 mt-0.5">' + escJp(item.ex.vi) + '</p>' +
                      '</div>' +
                      '<div class="flex items-center gap-1 shrink-0">' +
                        '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(item.ex.reading || item.ex.jp) + ', 0.92)\' class="w-8 h-8 rounded-xl bg-white border border-violet-200 text-violet-700 hover:bg-violet-600 hover:text-white flex items-center justify-center transition"><i class="fa-solid fa-volume-high"></i></button>' +
                        '<button type="button" onclick=\'App.practiceJpShadow(' + JSON.stringify(shKey) + ', ' + JSON.stringify(item.ex.jp) + ', ' + JSON.stringify(item.ex.reading || item.ex.jp) + ')\' class="w-8 h-8 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-600 hover:text-white flex items-center justify-center transition"><i class="fa-solid fa-microphone"></i></button>' +
                      '</div>' +
                    '</div>' +
                    (sh ? (sh.listening ? '<span class="text-[11px] font-bold text-rose-600 animate-pulse block">🎙️ Đang nghe bạn phát âm...</span>' : '<span class="text-[11px] font-bold ' + (sh.passed ? "text-emerald-700" : "text-amber-800") + ' block">Độ khớp ' + sh.score + '%: "' + escJp(sh.spoken) + '"</span>') : "") +
                  '</div>' +
                '</div>'
              );
            }).join("") +
          '</div>';
      }

      return (
        '<div class="space-y-4">' +
          '<div class="academic-card p-4 sm:p-5 space-y-4">' +
            '<div class="flex flex-col xl:flex-row xl:items-center justify-between gap-3 border-b border-slate-100 pb-3.5">' +
              '<div>' +
                '<span class="text-[11px] font-extrabold uppercase tracking-wider text-violet-600 block">TRUNG TÂM CHUYÊN ĐỀ MỞ RỘNG & CHẶNG 2 JLPT N2</span>' +
                '<h3 class="text-base sm:text-lg font-display font-extrabold text-slate-900">Đọc Hiểu 5 Dạng (比較読解) • Nghe Hiểu • Góc Chuyên Sâu • Phỏng Vấn & Kikutan N2</h3>' +
              '</div>' +
              '<div class="inline-flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-2xl self-start">' +
                [
                  { id: "READING", lbl: "📖 Đọc hiểu 5 dạng (42)" },
                  { id: "LISTENING", lbl: "🎧 Nghe hiểu (188 MP3)" },
                  { id: "SPECIAL", lbl: "💼 Chuyên sâu & Phỏng vấn (35)" },
                  { id: "VOCAB", lbl: "🧠 Từ vựng & Kaiwa (43)" },
                  { id: "KIKUTAN", lbl: "🔁 Kikutan N2 (77)" },
                  { id: "CONFUSING", lbl: "⚡ 8 Cặp Ngữ pháp bẫy" }
                ].map(function (m) {
                  var act = tab === m.id;
                  return '<button type="button" onclick="App.state.jpN2HubTab=\'' + m.id + '\';App.renderJpKeepScroll()" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ' + (act ? "bg-white text-violet-700 shadow-sm" : "text-slate-600 hover:text-slate-900") + '">' + m.lbl + '</button>';
                }).join("") +
              '</div>' +
            '</div>' +
            this.renderJpActiveCinemaBox() +
            bodyHtml +
          '</div>' +
        '</div>'
      );
    },

    // ========================================================================
    // MODULE 1E (JLPT N1): TRUNG TÂM ĐỌC HIỂU 5 DẠNG • NGHE HIỂU • GÓC CHUYÊN GIA • DỊCH NÓI & TỪ VỰNG MONDAI N1
    // ========================================================================
    renderJpN1MasteryHub() {
      var self = this;
      var dm = window.JapaneseN1DriveMedia || {};
      var tab = this.state.jpN1HubTab || "READING";
      var rStudio = dm.readingStudio || [];
      var lStudio = dm.listeningStudio || [];
      var sStudio = dm.specialStudio || [];
      var vTopics = dm.vocabTopics || [];

      var N1_CONFUSING_PAIRS = [
        {
          badge: "Chương 01 • Nhượng bộ thượng cấp",
          title: "1. Nhượng bộ & Vô ích: ～とはいえ vs ～といえども vs ～たところで",
          diff: "• ～とはいえ: Tuy nói là X nhưng thực tế lại chưa hẳn như hình dung (春とはいえまだ寒い).\n• N／普通形＋といえども: Dẫu là bậc chuyên gia / người có vị thế đặc biệt cũng không ngoại lệ (N1合格者といえども読めない漢字がある).\n• Vた＋ところで～ない: Cho dù có làm V đi nữa thì kết quả cũng chẳng giải quyết được gì (今さら急いだところで間に合わない).",
          ex: { jp: "たとえ世界的な専門家といえども、未来を完全に予測することはできない。", reading: "たとえせかいてきなせんもんかといえども、みらいをかんぜんによそくすることはできない。", vi: "Dẫu có là chuyên gia tầm cỡ thế giới đi chăng nữa cũng không thể dự đoán hoàn toàn tương lai." }
        },
        {
          badge: "Chương 09 & 10 • Kết hợp hành động",
          title: "2. Tiện thể kết hợp vs Song song nghề nghiệp: ～がてら vs ～かたがた vs ～かたわら",
          diff: "• ～がてら: Nhân tiện đi làm hành động có di chuyển X thì kết hợp làm Y (散歩がてら買い物に行く).\n• N＋かたがた: Trang trọng trong thư từ/công việc, kết hợp 2 mục đích lễ nghi (お礼かたがたご挨拶に伺う).\n• V辞書形／Nの＋かたわら: Bên cạnh công việc chính ổn định X thì còn làm thêm nghề/hoạt động Y (会社で働くかたわら小説を書いている).",
          ex: { jp: "退院のお礼かたがた、担当の先生にご挨拶に伺った。", reading: "たいいんのおれいかたがた、たんとうのせんせいにごあいさつにうかがった。", vi: "Nhân tiện bày tỏ lòng cảm ơn khi xuất viện, tôi đã ghé thăm chào hỏi bác sĩ phụ trách." }
        },
        {
          badge: "Chương 10, 13 & 18 • Tức thì nối tiếp",
          title: "3. Vừa mới dứt thì lập tức: ～が早いか vs ～や否や vs ～なり",
          diff: "• V辞書形＋が早いか / ～や否や: Khoảnh khắc V1 vừa xảy ra thì V2 nối tiếp tức khắc (ベルが鳴るや否や飛び出した — chủ ngữ 2 vế có thể khác nhau).\n• V辞書形＋なり: Cùng MỘT chủ ngữ vừa làm V1 xong là làm ngay V2 bất ngờ (父は帰宅するなりソファに倒れ込んだ — không dùng cho ngôi thứ nhất hiện tại).",
          ex: { jp: "授業終了のベルが鳴るや否や、学生たちは一斉に教室を飛び出した。", reading: "じゅぎょうしゅうりょうのベルがなるやいなや、がくせいたちはいっせいにきょうしつをとびだした。", vi: "Chuông hết giờ vừa mới reo lên là các sinh viên đồng loạt lao ra khỏi lớp." }
        },
        {
          badge: "Chương 13 & 20 • Cảm xúc tột độ",
          title: "4. Hai sắc thái trái ngược của ～にたえない①② vs ～を禁じ得ない",
          diff: "• V辞書形＋にたえない①: Tệ/bi thương đến mức không nỡ nhìn, không chịu nổi khi nghe (見るにたえない残酷な映像).\n• Danh từ cảm xúc（感謝・遺憾・同情）＋にたえない②: Cảm thấy biết ơn / tiếc nuối vô hạn (感謝にたえません).\n• Danh từ cảm xúc（涙・驚き・怒り）＋を禁じ得ない: Không thể kìm nén nổi cảm xúc trào dâng.",
          ex: { jp: "長年にわたる皆様の温かいご支援には、感謝にたえません。", reading: "ながねんにわたるみなさまのあたたかいごしえんには、かんしゃにたえません。", vi: "Trước sự ủng hộ nồng hậu suốt nhiều năm qua của quý vị, tôi vô cùng biết ơn khôn xiết." }
        },
        {
          badge: "Chương 14 & 15 • Mở rộng cấp tiến",
          title: "5. Mở rộng & Đối sánh mức độ: ～はおろか vs ～にとどまらず vs ～にもまして",
          diff: "• N＋はおろか: Đừng nói chi đến mức cao N1, ngay cả mức cơ bản N2 cũng không đạt (漢字はおろかひらがなも読めない).\n• ～にとどまらず: Không chỉ dừng lại trong phạm vi X mà còn lan rộng ra Y (国内にとどまらず海外でも活躍する).\n• ～にもまして: Hơn cả mức vốn đã cao của trước đây / đối tượng khác (以前にもまして元気になった).",
          ex: { jp: "この技術は医療分野にとどまらず、農業や教育にも応用されている。", reading: "このぎじゅつはいりょうぶんやにとどまらず、のうぎょうやきょういくにもおうようされている。", vi: "Công nghệ này không chỉ dừng lại ở lĩnh vực y tế mà còn được ứng dụng vào cả nông nghiệp và giáo dục." }
        },
        {
          badge: "Chương 16 & 17 • Chuẩn mực đạo lý",
          title: "6. Phê phán đạo đức nghề nghiệp & Cấm chỉ: ～まじき vs ～べからず vs ～にはあたらない",
          diff: "• V辞書形（する→す／する）＋まじき＋N: Hành vi tuyệt đối không được phép có đối với tư cách/đạo đức nghề nghiệp (教育者にあるまじき行為).\n• V辞書形＋べからず: Biển báo / quy tắc cấm nghiêm ngặt bằng văn viết cổ (芝生に入るべからず).\n• V辞書形／N＋にはあたらない: Chuyện bình thường hợp lý, không đáng phải ngạc nhiên hay khen quá lời (驚くにはあたらない).",
          ex: { jp: "顧客情報を漏らすなど、社会人としてあるまじき行為だ。", reading: "こきゃくじょうほうをもらすなど、しゃかいじんとしてあるまじきこういだ。", vi: "Làm rò rỉ thông tin khách hàng là hành vi tuyệt đối không thể chấp nhận ở một người đi làm." }
        },
        {
          badge: "Chương 18 • Bất lực & Tiếc nuối",
          title: "7. Muốn mà không thể vs Giá mà: ～ようにも～ない vs ～ものを",
          diff: "• V意向形＋にも＋V（可能）ない: Muốn làm lắm nhưng vướng hoàn cảnh nên đành chịu (連絡しようにも番号が分からない).\n• 普通形＋ものを: Giá như làm X thì đã tốt rồi, đằng này lại... (一言言ってくれれば手伝ったものを — tiếc nuối / trách nhẹ).",
          ex: { jp: "タクシーを呼ぼうにも電波が届かず、歩いて帰るしかなかった。", reading: "タクシーをよぼうにもでんぱがとどかず、あるいてかえるしかなかった。", vi: "Muốn gọi taxi lắm mà sóng điện thoại không tới nên đành phải đi bộ về." }
        },
        {
          badge: "Chương 21 • Văn phong nghị luận đỉnh cao",
          title: "8. Bất đắc dĩ vs Bất chấp hiểm nguy & Phớt lờ: ～を余儀なくされる vs ～をものともせず vs ～をよそに",
          diff: "• N（変更・閉鎖・撤退）＋を余儀なくされる: Bị hoàn cảnh khách quan ép buộc đành phải đưa ra quyết định bất đắc dĩ.\n• N（危険・障害・批判）＋をものともせず: Coi thường mọi nghịch cảnh/khó khăn để dũng cảm tiến lên.\n• N（心配・反対）＋をよそに: Phớt lờ, mặc kệ nỗi lo lắng hay phản đối của xung quanh để làm theo ý mình.",
          ex: { jp: "台風の影響により、イベントは中止を余儀なくされた。", reading: "たいふうのえいきょうにより、イベントはちゅうしをよぎなくされた。", vi: "Do ảnh hưởng của cơn bão, sự kiện đã buộc phải hủy bỏ trong thế bất đắc dĩ." }
        }
      ];

      var renderTopicCards = function (arr, badgePrefix) {
        if (!arr || !arr.length) return '<p class="text-xs text-slate-500 py-4">Đang cập nhật danh mục video...</p>';
        return '<div class="space-y-3">' + arr.map(function (grp, gi) {
          var vids = grp.videos || [];
          var docs = grp.docs || [];
          return (
            '<details class="rounded-2xl border border-slate-200/90 bg-white overflow-hidden group"' + (gi === 0 ? " open" : "") + '>' +
              '<summary class="list-none cursor-pointer p-3.5 sm:p-4 flex items-center justify-between gap-3 hover:bg-slate-50 transition">' +
                '<div class="flex items-center gap-3 min-w-0">' +
                  '<span class="w-9 h-9 rounded-xl bg-amber-50 text-amber-800 font-mono text-xs font-extrabold flex items-center justify-center shrink-0">' + (gi + 1) + '</span>' +
                  '<div class="min-w-0">' +
                    '<p class="text-xs sm:text-sm font-display font-extrabold text-slate-900 truncate">' + escJp(grp.title) + '</p>' +
                    '<p class="text-[11px] text-slate-500">' + vids.length + ' video bài giảng' + (docs.length ? (' • ' + docs.length + ' giáo trình PDF') : "") + '</p>' +
                  '</div>' +
                '</div>' +
                '<i class="fa-solid fa-chevron-down text-xs text-slate-400 transition group-open:rotate-180"></i>' +
              '</summary>' +
              '<div class="px-4 pb-4 space-y-3 border-t border-slate-100 pt-3">' +
                (docs.length ? '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' + docs.map(function (d) { return self.renderJpMediaButton(d, "pdf", "GIÁO TRÌNH PDF"); }).join("") + '</div>' : "") +
                (vids.length ? '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">' + vids.map(function (v, vi) { return self.renderJpMediaButton(v, "video", badgePrefix + " " + (vi + 1)); }).join("") + '</div>' : "") +
              '</div>' +
            '</details>'
          );
        }).join("") + '</div>';
      };

      var bodyHtml = "";
      if (tab === "READING") {
        bodyHtml =
          '<div class="space-y-4">' +
            '<div class="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950">' +
              '<span><i class="fa-solid fa-book-open-reader text-amber-600 mr-1.5"></i><strong>Chặng 2 • Chiến thuật Đọc hiểu Nghị luận 5 dạng JLPT N1:</strong> Đoạn ngắn (短文 20 bài) → Đoạn trung (中文 15 bài) → Đoạn dài (長文 10 bài) → Đối chiếu A/B (比較 5 bài) → Tìm thông tin (検索 5 bài).</span>' +
              '<button type="button" onclick="App.openJpLibraryAction(\'practice\',\'n1p_jlpt_rd_1\',\'\')" class="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-extrabold shrink-0">Làm 22 Đề Đọc hiểu N1 tương tác →</button>' +
            '</div>' +
            renderTopicCards(rStudio, "ĐỌC HIỂU N1") +
          '</div>';
      } else if (tab === "LISTENING") {
        var mIdx = Math.min(this.state.jpN1MondaiIdx || 0, Math.max(0, lStudio.length - 1));
        var curM = lStudio[mIdx] || { title: "Nghe hiểu N1", videos: [], audio: [] };
        bodyHtml =
          '<div class="space-y-4">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<div class="flex flex-wrap gap-1.5">' +
                lStudio.map(function (m, idx) {
                  var act = idx === mIdx;
                  return '<button type="button" onclick="App.state.jpN1MondaiIdx=' + idx + ';App.renderJpKeepScroll()" class="px-3.5 py-2 rounded-xl border text-xs font-extrabold transition ' + (act ? "bg-amber-600 border-amber-600 text-white shadow-sm" : "bg-white border-slate-200 text-slate-700 hover:border-amber-300") + '">' + escJp(m.title) + '</button>';
                }).join("") +
              '</div>' +
              '<button type="button" onclick="App.openJpLibraryAction(\'practice\',\'n1p_ls_c2_1\',\'\')" class="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold shrink-0">Luyện trắc nghiệm Nghe N1 →</button>' +
            '</div>' +
            '<div class="rounded-2xl border border-slate-200 p-4 space-y-4 bg-slate-50/50">' +
              ((curM.audio || []).length ? (
                '<div class="space-y-2">' +
                  '<span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block"><i class="fa-solid fa-headphones mr-1"></i>File nghe MP3 chuẩn JLPT N1 (' + curM.audio.length + ' track)</span>' +
                  '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">' +
                    curM.audio.map(function (a, ai) { return self.renderJpMediaButton(a, "audio", "TRACK " + (ai + 1)); }).join("") +
                  '</div>' +
                '</div>'
              ) : "") +
            '</div>' +
          '</div>';
      } else if (tab === "SPECIAL") {
        bodyHtml = renderTopicCards(sStudio, "CHUYÊN GIA N1");
      } else if (tab === "VOCAB") {
        bodyHtml = renderTopicCards(vTopics, "TỪ VỰNG MONDAI");
      } else {
        bodyHtml =
          '<div class="grid grid-cols-1 gap-3.5">' +
            N1_CONFUSING_PAIRS.map(function (item, idx) {
              var shKey = "n1pair-" + idx;
              var sh = self.state.jpShadowResults[shKey];
              return (
                '<div class="rounded-2xl border border-slate-200/90 overflow-hidden bg-white">' +
                  '<div class="px-4 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">' +
                    '<h4 class="text-xs sm:text-sm font-display font-extrabold text-white">' + escJp(item.title) + '</h4>' +
                    '<span class="px-2.5 py-0.5 rounded-full bg-amber-500/30 border border-amber-400/40 text-amber-200 text-[10px] font-mono font-extrabold">' + escJp(item.badge) + '</span>' +
                  '</div>' +
                  '<div class="p-4 space-y-3 text-xs">' +
                    '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 whitespace-pre-line leading-relaxed font-medium">' + escJp(item.diff) + '</div>' +
                    '<div class="p-3 rounded-xl bg-amber-50/50 border border-amber-200/80 flex items-start justify-between gap-2">' +
                      '<div>' +
                        '<p class="text-xs sm:text-sm font-extrabold text-slate-900">' + escJp(item.ex.jp) + '</p>' +
                        '<p class="text-[11px] text-amber-900">' + escJp(item.ex.reading) + '</p>' +
                        '<p class="text-xs text-slate-600 mt-0.5">' + escJp(item.ex.vi) + '</p>' +
                      '</div>' +
                      '<div class="flex items-center gap-1 shrink-0">' +
                        '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(item.ex.reading || item.ex.jp) + ', 0.92)\' class="w-8 h-8 rounded-xl bg-white border border-amber-200 text-amber-700 hover:bg-amber-600 hover:text-white flex items-center justify-center transition"><i class="fa-solid fa-volume-high"></i></button>' +
                        '<button type="button" onclick=\'App.practiceJpShadow(' + JSON.stringify(shKey) + ', ' + JSON.stringify(item.ex.jp) + ', ' + JSON.stringify(item.ex.reading || item.ex.jp) + ')\' class="w-8 h-8 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-600 hover:text-white flex items-center justify-center transition"><i class="fa-solid fa-microphone"></i></button>' +
                      '</div>' +
                    '</div>' +
                    (sh ? (sh.listening ? '<span class="text-[11px] font-bold text-rose-600 animate-pulse block">🎙️ Đang nghe bạn phát âm...</span>' : '<span class="text-[11px] font-bold ' + (sh.passed ? "text-emerald-700" : "text-amber-800") + ' block">Độ khớp ' + sh.score + '%: "' + escJp(sh.spoken) + '"</span>') : "") +
                  '</div>' +
                '</div>'
              );
            }).join("") +
          '</div>';
      }

      return (
        '<div class="space-y-4">' +
          '<div class="academic-card p-4 sm:p-5 space-y-4">' +
            '<div class="flex flex-col xl:flex-row xl:items-center justify-between gap-3 border-b border-slate-100 pb-3.5">' +
              '<div>' +
                '<span class="text-[11px] font-extrabold uppercase tracking-wider text-amber-600 block">TRUNG TÂM CHUYÊN ĐỀ THƯỢNG CẤP & CHẶNG 2 JLPT N1</span>' +
                '<h3 class="text-base sm:text-lg font-display font-extrabold text-slate-900">Đọc Hiểu Nghị Luận 5 Dạng • Nghe Hiểu 30 Ngày • Góc Chuyên Gia • Dịch Nói Việt–Nhật & Từ Vựng Mondai</h3>' +
              '</div>' +
              '<div class="inline-flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-2xl self-start">' +
                [
                  { id: "READING", lbl: "📖 Đọc hiểu 5 dạng (55)" },
                  { id: "LISTENING", lbl: "🎧 Nghe hiểu (97 MP3)" },
                  { id: "SPECIAL", lbl: "🎓 Chuyên gia & Dịch nói (37)" },
                  { id: "VOCAB", lbl: "🧠 Từ vựng Mondai 1–4 (188)" },
                  { id: "CONFUSING", lbl: "⚡ 8 Cặp Ngữ pháp bẫy N1" }
                ].map(function (m) {
                  var act = tab === m.id;
                  return '<button type="button" onclick="App.state.jpN1HubTab=\'' + m.id + '\';App.renderJpKeepScroll()" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ' + (act ? "bg-white text-amber-700 shadow-sm" : "text-slate-600 hover:text-slate-900") + '">' + m.lbl + '</button>';
                }).join("") +
              '</div>' +
            '</div>' +
            this.renderJpActiveCinemaBox() +
            bodyHtml +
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
    // MODULE 2: LỘ TRÌNH BÀI HỌC (N5: 01–25 • N4: 26–50 • N3: Chương 01–20)
    // ========================================================================
    findJpLessonByNum(lessonNum) {
      var data = (lessonNum >= 91 && window.JapaneseN1Data)
        ? window.JapaneseN1Data
        : ((lessonNum >= 71 && window.JapaneseN2Data)
            ? window.JapaneseN2Data
            : ((lessonNum >= 51 && window.JapaneseN3Data)
                ? window.JapaneseN3Data
                : ((lessonNum >= 26 && window.JapaneseN4Data) ? window.JapaneseN4Data : this.getActiveJpData())));
      var found = (data?.lessons || []).find(function (l) { return l.lesson === lessonNum; });
      if (found) return found;
      var alt = [].concat(window.JapaneseN5Data?.lessons || [], window.JapaneseN4Data?.lessons || [], window.JapaneseN3Data?.lessons || [], window.JapaneseN2Data?.lessons || [], window.JapaneseN1Data?.lessons || []);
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
      if (lessonNum >= 91 && this.state.activeJpLevel !== "N1" && window.JapaneseN1Data) {
        this.state.activeJpLevel = "N1";
      } else if (lessonNum >= 71 && lessonNum <= 90 && this.state.activeJpLevel !== "N2" && window.JapaneseN2Data) {
        this.state.activeJpLevel = "N2";
      } else if (lessonNum >= 51 && lessonNum <= 70 && this.state.activeJpLevel !== "N3" && window.JapaneseN3Data) {
        this.state.activeJpLevel = "N3";
      } else if (lessonNum >= 26 && lessonNum <= 50 && this.state.activeJpLevel !== "N4" && window.JapaneseN4Data) {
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
      var lvl = this.getJpLevelForLesson(lessonNum);
      var lvlTag = "Tiếng Nhật " + lvl + " • " + this.getJpLessonLabel(lessonNum, false);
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
      var lvl = this.getJpLevelForLesson(lessonNum);
      var unitLbl = this.getJpLessonLabel(lessonNum, true);
      var self = this;
      var correct = 0;
      lObj.quiz.forEach(function (q) {
        var chosen = self.state.jpLessonQuizChoices[q.id];
        if (chosen === q.correct) {
          correct++;
        } else {
          self.recordMistake?.({
            id: "jp_l" + lessonNum + ":" + q.id,
            source: lvl === "N1" ? "japanese_n1" : (lvl === "N2" ? "japanese_n2" : (lvl === "N3" ? "japanese_n3" : (lvl === "N4" ? "japanese_n4" : "japanese_n5"))),
            sourceLabel: "Tiếng Nhật " + lvl,
            category: "mcq",
            categoryLabel: "Từ vựng & Ngữ pháp Nhật",
            unitBadge: unitLbl,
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
        this.toast("🎉 Tuyệt vời! Bạn đạt <strong>" + pct + "% (" + correct + "/" + lObj.quiz.length + ")</strong> — Hoàn thành <strong>" + unitLbl + " (+40 XP)</strong>!", "success");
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
      var th = getJpTheme(lvl);
      var isN1 = lvl === "N1";
      var isN2 = lvl === "N2";
      var isN3 = lvl === "N3";
      var isChap = isN1 || isN2 || isN3;
      var unitWord = isChap ? "第・章" : "第・課";
      var dispNum = function (l) { return l.lesson >= 91 ? (l.lesson - 90) : (l.lesson >= 71 ? (l.lesson - 70) : (l.lesson >= 51 ? (l.lesson - 50) : l.lesson)); };
      var dispLbl = function (l) { return self.getJpLessonLabel(l.lesson, false); };
      var idx = lessons.findIndex(function (l) { return l.lesson === curLesson.lesson; });
      var prev = lessons[idx - 1];
      var next = lessons[idx + 1];
      var doneCount = this.getJpCompletedCount(lvl);
      var pct = Math.round((doneCount / Math.max(1, lessons.length)) * 100);
      var curPhase = jp.phases.find(function (p) { return p.id === curLesson.phaseId; }) || jp.phases[0];
      var shortT = function (l) { return String(l.title || "").replace(/^(?:Bài|Chương)\s*\d+:\s*/i, ""); };
      var norm = function (s) {
        return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d").toLowerCase();
      };
      var open = Boolean(this.state.jpPickerOpen);

      var navBtn = function (l, dir) {
        if (!l) return '<span class="hidden sm:block w-28"></span>';
        return (
          '<button type="button" onclick="App.selectJpLesson(' + l.lesson + ')" title="' + escJp(l.title) + '" class="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white ' + th.borderHover + ' text-xs font-bold text-slate-600 hover:text-slate-900 transition">' +
            (dir < 0 ? '<i class="fa-solid fa-chevron-left text-[10px]"></i><span class="hidden sm:inline">' + dispLbl(l) + '</span>' : '<span class="hidden sm:inline">' + dispLbl(l) + '</span><i class="fa-solid fa-chevron-right text-[10px]"></i>') +
          '</button>'
        );
      };

      var panel = "";
      if (open) {
        panel =
          '<div id="jpLessonFinder" class="border-t border-slate-100 p-4 sm:p-5 space-y-4 bg-slate-50/70">' +
            '<div class="relative">' +
              '<i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>' +
              '<input id="jpLessonFinderInput" type="text" autocomplete="off" placeholder="Tra cứu nhanh theo số bài/chương, chủ đề hoặc mẫu câu (vd: 12, によって, kính ngữ)..." oninput="App.filterJpLessonPicker(this.value)" onkeydown="if(event.key===\'Escape\')App.toggleJpLessonPicker(false)" class="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-slate-500 focus:outline-none text-sm font-jp" />' +
            '</div>' +
            jp.phases.map(function (p, pIdx) {
              var pLs = lessons.filter(function (l) { return l.phaseId === p.id; });
              if (!pLs.length) return "";
              var pDone = pLs.filter(function (l) { return self.state.jpCompletedLessons[l.lesson]; }).length;
              return (
                '<div data-jp-phase-row class="space-y-2">' +
                  '<div class="flex items-center gap-2">' +
                    '<span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Chặng ' + (pIdx + 1) + ' · ' + (isChap ? "Chương " : "Bài ") + dispNum(pLs[0]) + '–' + dispNum(pLs[pLs.length - 1]) + '</span>' +
                    '<span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">' + pDone + '/' + pLs.length + '</span>' +
                    '<span class="flex-1 h-px bg-slate-200"></span>' +
                  '</div>' +
                  '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">' +
                    pLs.map(function (l) {
                      var d = Boolean(self.state.jpCompletedLessons[l.lesson]);
                      var c = l.lesson === curLesson.lesson;
                      var dn = dispNum(l);
                      var hay = norm(["bai " + dn, "chuong " + dn, l.title, l.summary, (l.grammar || []).map(function (g) { return g.pattern + " " + g.title; }).join(" ")].join(" "));
                      return (
                        '<button type="button" data-jp-lesson-item data-num="' + dn + '" data-search="' + escJp(hay) + '" onclick="App.selectJpLesson(' + l.lesson + ')" class="flex items-center gap-2.5 px-2.5 py-2 rounded-xl border text-left transition ' +
                          (c ? (th.badgeSolid + " border-transparent shadow-sm") : ("bg-white border-slate-200 " + th.borderHover + " text-slate-800")) + '">' +
                          '<span class="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-mono font-extrabold shrink-0 ' +
                            (c ? "bg-white/20 text-white" : (d ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600")) + '">' + (d && !c ? '<i class="fa-solid fa-check"></i>' : String(dn).padStart(2, "0")) + '</span>' +
                          '<span class="text-xs font-semibold truncate font-jp">' + escJp(shortT(l)) + '</span>' +
                        '</button>'
                      );
                    }).join("") +
                  '</div>' +
                '</div>'
              );
            }).join("") +
            '<p id="jpLessonFinderEmpty" style="display:none" class="text-center text-xs text-slate-500 py-4">Không tìm thấy bài phù hợp. Thử gõ số hoặc từ khóa ngắn hơn.</p>' +
          '</div>';
      }

      return (
        '<div class="academic-card overflow-hidden">' +
          '<div class="p-3 sm:p-4 flex items-center gap-2 sm:gap-3">' +
            navBtn(prev, -1) +
            '<button type="button" onclick="App.toggleJpLessonPicker()" class="flex-1 min-w-0 flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-50 text-left transition">' +
              '<span class="w-12 h-11 rounded-xl ' + th.badgeSolid + ' flex flex-col items-center justify-center shrink-0 leading-none shadow-sm">' +
                '<span class="text-[9px] font-jp font-bold opacity-85">' + unitWord + '</span><span class="text-sm font-mono font-black mt-0.5">' + String(dispNum(curLesson)).padStart(2, "0") + '</span>' +
              '</span>' +
              '<span class="min-w-0 flex-1">' +
                '<span class="block text-[11px] font-semibold text-slate-500 truncate">JLPT ' + lvl + ' (' + th.jpRank + ') · ' + escJp(curPhase.name || "") + ' · ' + doneCount + '/' + lessons.length + ' hoàn thành</span>' +
                '<span class="block text-sm sm:text-base font-display font-extrabold text-slate-900 truncate font-jp">' + escJp(shortT(curLesson)) + '</span>' +
              '</span>' +
              '<span class="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl ' + th.badgeSoft + ' text-[11px] font-extrabold">' +
                '<i class="fa-solid ' + (open ? "fa-xmark" : "fa-table-cells-large") + '"></i><span class="hidden sm:inline">' + (open ? "Thu gọn" : ("Mục lục " + lessons.length + (isChap ? " chương" : " bài"))) + '</span>' +
              '</span>' +
            '</button>' +
            navBtn(next, 1) +
          '</div>' +
          '<div class="h-1 bg-slate-100"><div class="h-full ' + th.barFill + ' transition-all duration-300" style="width:' + pct + '%"></div></div>' +
          panel +
        '</div>'
      );
    },

    renderJpLessonsWorkspace() {
      var lvl = this.getActiveJpLevel();
      var th = getJpTheme(lvl);
      var isN1 = lvl === "N1";
      var isN2 = lvl === "N2";
      var isN3 = lvl === "N3";
      var isN4 = lvl === "N4";
      var isChap = isN1 || isN2 || isN3;
      var jp = this.getActiveJpData();
      var lessons = (jp && jp.lessons) || [];
      if (!lessons.length) {
        return '<div class="academic-card p-8 text-center text-xs text-slate-500">Đang nạp học liệu Tiếng Nhật ' + lvl + '...</div>';
      }
      var curPhase = jp.phases.find(function (p) { return p.id === window.App.state.activeJpPhase; }) || jp.phases[0];
      var phaseLessons = lessons.filter(function (l) { return l.phaseId === curPhase.id; });
      var curLesson = lessons.find(function (l) { return l.lesson === window.App.state.activeJpLesson; }) || phaseLessons[0] || lessons[0];
      var self = this;
      var step = this.state.activeJpStep;
      var bestScore = this.state.jpLessonBestScores[curLesson.lesson] || 0;
      var isLessonDone = Boolean(this.state.jpCompletedLessons[curLesson.lesson]);
      var maxLessonInLevel = isN1 ? 111 : (isN2 ? 90 : (isN3 ? 70 : (isN4 ? 50 : 25)));
      var unitLbl = this.getJpLessonLabel(curLesson.lesson, false);
      var unitLblPad = this.getJpLessonLabel(curLesson.lesson, true);
      var srsSourceTag = "Tiếng Nhật " + lvl + " • " + unitLbl;

      var stepHtml = "";
      if (step === "video") {
        stepHtml = this.renderJpLectureStudio(curLesson);
      } else if (step === "vocab") {
        var vocabArr = curLesson.vocab || [];
        var groups = [...new Set(vocabArr.map(function (v) { return v.group || ("Từ vựng " + unitLbl); }))];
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
          : vocabArr.filter(function (v) { return (v.group || ("Từ vựng " + unitLbl)) === activeGroup; });

        stepHtml =
          '<div class="academic-card overflow-hidden">' +
            '<div class="p-4 sm:p-5 bg-slate-50/70 border-b border-slate-100 space-y-3">' +
              '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<div>' +
                  '<span class="text-[11px] font-extrabold uppercase tracking-wider ' + th.textAccent + ' block">単語帳 • Từ vựng & Âm Hán Việt (' + vocabArr.length + ' mục từ)</span>' +
                  '<h4 class="text-sm sm:text-base font-display font-extrabold text-slate-900">' + escJp(qStr ? ("Kết quả tra cứu (" + filtered.length + ")") : activeGroup) + '</h4>' +
                '</div>' +
                '<div class="flex flex-wrap items-center gap-1.5">' +
                  '<button type="button" onclick="App.state.jpMaskVocabReading=!App.state.jpMaskVocabReading;App.state.jpPeekedVocab={};App.renderJpKeepScroll()" class="px-3 py-1.5 rounded-xl border text-xs font-bold transition ' + (this.state.jpMaskVocabReading ? "bg-slate-900 border-slate-900 text-white" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50") + '" title="Che cách đọc Hiragana để luyện phản xạ đọc chữ Hán Mondai 1">' +
                    '<i class="fa-solid ' + (this.state.jpMaskVocabReading ? "fa-eye-slash" : "fa-language") + ' mr-1"></i>' + (this.state.jpMaskVocabReading ? "Đang che Kana" : "Dò cách đọc") +
                  '</button>' +
                  '<button type="button" onclick="App.state.jpMaskVocabMeaning=!App.state.jpMaskVocabMeaning;App.state.jpPeekedVocab={};App.renderJpKeepScroll()" class="px-3 py-1.5 rounded-xl border text-xs font-bold transition ' + (this.state.jpMaskVocabMeaning ? "bg-amber-500 border-amber-500 text-slate-950" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50") + '" title="Che nghĩa Tiếng Việt để tự nhẩm lại nghĩa">' +
                    '<i class="fa-solid ' + (this.state.jpMaskVocabMeaning ? "fa-eye-slash" : "fa-eye") + ' mr-1"></i>' + (this.state.jpMaskVocabMeaning ? "Đang che nghĩa" : "Dò nghĩa Việt") +
                  '</button>' +
                  '<button type="button" onclick="App.addJpLessonVocabToSrs(' + curLesson.lesson + ')" class="px-3 py-1.5 rounded-xl ' + th.btnSolid + ' text-xs font-extrabold shadow-sm transition">' +
                    '<i class="fa-solid fa-bolt-lightning mr-1"></i>+ Lưu vào Flashcard' +
                  '</button>' +
                '</div>' +
              '</div>' +

              '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
                '<div class="flex flex-wrap gap-1.5">' +
                  groups.map(function (g, i) {
                    var isCur = !qStr && i === gIdx;
                    return '<button type="button" onclick="App.state.jpVocabGroupIdx=' + i + ';App.state.jpVocabSearch=\'\';App.renderJpKeepScroll()" class="px-3 py-1 rounded-xl border text-xs font-bold transition ' + (isCur ? "bg-slate-900 border-slate-900 text-white" : ("bg-white border-slate-200 text-slate-600 " + th.borderHover)) + '">' + escJp(g) + '</button>';
                  }).join("") +
                '</div>' +
                '<div class="relative sm:w-64">' +
                  '<i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[11px]"></i>' +
                  '<input type="text" value="' + escJp(this.state.jpVocabSearch) + '" placeholder="Tìm Kanji, Kana, Hán Việt, nghĩa..." oninput="App.state.jpVocabSearch=this.value;App.renderJpKeepScroll()" class="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white border border-slate-200 focus:border-slate-500 focus:outline-none text-xs font-jp" />' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-3">' +
              filtered.map(function (v) {
                var hasDistinctKanji = Boolean(v.kanji && v.kanji !== v.kana);
                var primaryWord = hasDistinctKanji ? v.kanji : v.kana;
                var headForSrs = hasDistinctKanji ? (v.kanji + " (" + v.kana + ")") : v.kana;
                var inSrs = self.isWordInSrs ? self.isWordInSrs(headForSrs) : false;
                var isPeeking = Boolean(self.state.jpPeekedVocab[v.id]);
                var anyMask = self.state.jpMaskVocabMeaning || self.state.jpMaskVocabReading;
                var safeHead = String(headForSrs).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
                var safeRom = String(v.romaji ? ("/" + v.romaji + "/") : "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
                var safeMean = String((v.hanViet ? ("[" + v.hanViet + "] ") : "") + v.meaning).replace(/\\/g, "\\\\").replace(/'/g, "\\'");

                return (
                  '<div onclick="App.state.jpPeekedVocab[\'' + v.id + '\']=!App.state.jpPeekedVocab[\'' + v.id + '\'];if(App.state.jpMaskVocabMeaning||App.state.jpMaskVocabReading)App.renderJpKeepScroll()" ' +
                    'class="rm48-vocab-card ' + (isPeeking ? "is-peeking" : "") + ' p-3.5 rounded-2xl border border-slate-200/90 bg-white ' + th.borderHover + ' transition flex items-start justify-between gap-3 ' + (anyMask ? "cursor-pointer" : "") + '">' +
                    '<div class="min-w-0 space-y-1 flex-1">' +
                      (hasDistinctKanji ? (
                        '<span lang="ja" class="block text-[11.5px] font-jp font-semibold ' + th.textStrong + ' leading-none ' + (self.state.jpMaskVocabReading ? "jp-reading-masked" : "") + '">' + escJp(v.kana) + '</span>'
                      ) : "") +
                      '<div class="flex flex-wrap items-center gap-2">' +
                        '<span lang="ja" class="text-lg font-jp font-black text-slate-900 tracking-tight leading-snug">' + escJp(primaryWord) + '</span>' +
                        (v.hanViet ? '<span class="px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-900 border border-amber-200/90 text-[10px] font-extrabold uppercase tracking-wide">' + escJp(v.hanViet) + '</span>' : "") +
                      '</div>' +
                      (self.state.jpShowRomaji && v.romaji ? '<span class="text-[11px] font-mono text-slate-400 font-semibold block ' + (self.state.jpMaskVocabReading ? "jp-reading-masked" : "") + '">' + escJp(v.romaji) + '</span>' : "") +
                      '<p class="text-xs text-slate-700 font-medium leading-relaxed ' + (self.state.jpMaskVocabMeaning ? "rm48-vocab-masked" : "") + '">' + escJp(v.meaning) + '</p>' +
                    '</div>' +
                    '<div class="flex items-center gap-1 shrink-0 pt-0.5" onclick="event.stopPropagation()">' +
                      '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(v.kana) + ', 1.0)\' class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white text-xs flex items-center justify-center transition" title="Nghe phát âm chuẩn 1.0x"><i class="fa-solid fa-volume-high"></i></button>' +
                      '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(v.kana) + ', 0.72)\' class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-900 text-slate-500 hover:text-white text-[10px] font-mono font-extrabold flex items-center justify-center transition" title="Nghe chậm 0.72x">.7x</button>' +
                      '<button type="button" onclick="App.toggleWordInSrs(\'' + safeHead + '\', \'' + safeRom + '\', \'' + safeMean + '\', \'' + srsSourceTag + '\')" class="w-8 h-8 rounded-xl border ' + (inSrs ? "bg-violet-50 border-violet-300 text-violet-600" : "bg-white border-slate-200 text-slate-400 hover:text-violet-600") + ' text-xs flex items-center justify-center transition" title="Lưu vào Flashcard SM-2"><i class="' + (inSrs ? "fa-solid" : "fa-regular") + ' fa-bookmark"></i></button>' +
                    '</div>' +
                  '</div>'
                );
              }).join("") +
            '</div>' +

            '<div class="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex justify-end">' +
              '<button type="button" onclick="App.setJpLessonStep(\'grammar\')" class="px-4 py-2 rounded-xl ' + th.btnSolid + ' text-xs font-extrabold shadow-sm transition">Sang Bước 2: Ngữ pháp ' + unitLbl + ' <i class="fa-solid fa-arrow-right ml-1"></i></button>' +
            '</div>' +
          '</div>';
      } else if (step === "grammar") {
        stepHtml =
          '<div class="space-y-4">' +
            (curLesson.grammar || []).map(function (g, gIdx) {
              return (
                '<div id="jp-gram-card-' + gIdx + '" class="academic-card overflow-hidden border ' + th.borderSoft + '">' +
                  '<div class="p-4 sm:p-5 ' + th.surfaceTint + ' border-b border-slate-200/80 space-y-2.5">' +
                    '<div class="flex flex-wrap items-center justify-between gap-2">' +
                      '<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg ' + th.badgeSolid + ' text-[11px] font-mono font-extrabold">文法 ' + String(gIdx + 1).padStart(2, "0") + '/' + String(curLesson.grammar.length).padStart(2, "0") + '</span>' +
                      '<span class="text-[11px] font-bold text-slate-500">JLPT ' + lvl + ' • ' + unitLbl + '</span>' +
                    '</div>' +
                    '<h4 lang="ja" class="text-sm sm:text-base font-jp font-black text-slate-900 leading-snug">' + escJp(g.title) + '</h4>' +
                    '<div class="p-3 rounded-xl bg-white border border-slate-200/90 shadow-sm flex items-start gap-2.5">' +
                      '<span class="px-2 py-0.5 rounded bg-slate-900 text-amber-300 text-[10px] font-jp font-bold shrink-0 mt-0.5">接続</span>' +
                      '<span lang="ja" class="font-jp text-xs sm:text-sm font-extrabold text-slate-900 leading-relaxed">' + escJp(g.pattern) + '</span>' +
                    '</div>' +
                  '</div>' +
                  '<div class="p-4 sm:p-5 space-y-3.5 bg-white">' +
                    '<div class="text-xs sm:text-[13.5px] text-slate-700 leading-relaxed bg-slate-50/90 p-3.5 rounded-2xl border border-slate-200/80">' +
                      '<span class="font-extrabold text-slate-900 mr-1.5">解説 • Ý nghĩa & Cách dùng:</span>' + escJp(g.explain) +
                    '</div>' +
                    (Array.isArray(g.notes) && g.notes.length ? (
                      '<div class="space-y-1.5">' +
                        g.notes.map(function (nt) {
                          return '<div class="text-xs text-amber-950 bg-amber-50/80 border border-amber-200/80 px-3.5 py-2.5 rounded-xl flex items-start gap-2"><i class="fa-solid fa-triangle-exclamation text-amber-600 mt-0.5 shrink-0"></i><span>' + escJp(nt) + '</span></div>';
                        }).join("") +
                      '</div>'
                    ) : "") +
                    '<div class="space-y-2">' +
                      '<span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block"><i class="fa-solid fa-quote-left mr-1"></i>例文 • Câu mẫu thực chiến (Nghe Loa & Nhại giọng AI)</span>' +
                      (g.examples || []).map(function (ex, eIdx) {
                        var shKey = g.id + "-ex-" + eIdx;
                        var sh = self.state.jpShadowResults[shKey];
                        return (
                          '<div class="p-3.5 rounded-2xl bg-[#FFFEFA] border border-stone-200/90 space-y-1.5">' +
                            '<div class="flex items-start justify-between gap-3">' +
                              '<div class="space-y-1 flex-1 min-w-0">' +
                                (ex.reading && ex.reading !== ex.jp ? '<p lang="ja" class="text-[11.5px] font-jp ' + th.textStrong + ' font-medium leading-snug">' + escJp(ex.reading) + '</p>' : "") +
                                '<p lang="ja" class="text-sm sm:text-[15px] font-jp font-bold text-slate-900 leading-relaxed">' + escJp(ex.jp) + '</p>' +
                                (self.state.jpShowRomaji && ex.romaji ? '<p class="text-[11px] font-mono text-slate-400">' + escJp(ex.romaji) + '</p>' : "") +
                                '<p class="text-xs text-slate-600 pt-0.5 border-t border-stone-100">' + escJp(ex.vi) + '</p>' +
                              '</div>' +
                              '<div class="flex items-center gap-1 shrink-0">' +
                                '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(ex.reading || ex.jp) + ', 0.92)\' class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white text-xs flex items-center justify-center transition" title="Nghe câu mẫu"><i class="fa-solid fa-volume-high"></i></button>' +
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
              '<button type="button" onclick="App.setJpLessonStep(\'dialogue\')" class="px-4 py-2.5 rounded-xl ' + th.btnSolid + ' text-xs font-extrabold shadow-sm transition">Sang Bước 3: ' + ((isChap || isN4) ? "Đọc hiểu Dokkai / Kaiwa" : "Hội thoại Kaiwa") + ' <i class="fa-solid fa-arrow-right ml-1"></i></button>' +
            '</div>' +
          '</div>';
      } else if (step === "dialogue") {
        var dlg = curLesson.dialogue || { title: "Hội thoại & Đọc hiểu " + unitLbl, lines: [] };
        var ctxText = dlg.contextVi || dlg.context || "";
        var fontCls = this.state.jpDokkaiSerif ? "font-jp-serif" : "font-jp";
        stepHtml =
          '<div class="academic-card overflow-hidden">' +
            '<div class="p-4 sm:p-5 bg-slate-50 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">' +
              '<div>' +
                '<span class="text-[11px] font-extrabold uppercase tracking-wider ' + th.textAccent + ' block">' + (isChap ? "読解演習 • Văn bản Đọc hiểu Nghị luận JLPT " + lvl : (isN4 ? "読解・会話 • Đọc hiểu & Hội thoại N4" : "会話 • Hội thoại Kaiwa & Văn hóa Nhật Bản")) + '</span>' +
                '<h4 lang="ja" class="text-sm sm:text-base font-display font-extrabold text-slate-900 font-jp">' + escJp(dlg.title) + '</h4>' +
                (ctxText ? '<p class="text-xs text-slate-500 mt-0.5">' + escJp(ctxText) + '</p>' : "") +
              '</div>' +
              '<div class="flex flex-wrap items-center gap-1.5">' +
                '<button type="button" onclick="App.speakJpDialogueAll(' + curLesson.lesson + ')" class="px-3.5 py-1.5 rounded-xl ' + th.btnSolid + ' text-xs font-extrabold shadow-sm transition"><i class="fa-solid fa-circle-play mr-1"></i>Nghe toàn bài</button>' +
                '<button type="button" onclick="App.openJpAiSpeaking(' + curLesson.lesson + ', \'ROLEPLAY\')" class="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold shadow-sm transition" title="Mở phòng Luyện Nói 1-1 với AI Sensei theo bài này"><i class="fa-solid fa-microphone-lines text-rose-400 mr-1"></i>Luyện Kaiwa AI</button>' +
                '<button type="button" onclick="App.state.jpDokkaiSerif=!App.state.jpDokkaiSerif;App.renderJpKeepScroll()" class="px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold" title="Chuyển đổi font sách in Mincho (明朝) và Gothic hiện đại">' + (this.state.jpDokkaiSerif ? "明朝 Sách in" : "ゴシック Hiện đại") + '</button>' +
                '<button type="button" onclick="App.state.jpShowDialogueReading=!App.state.jpShowDialogueReading;App.renderJpKeepScroll()" class="px-2.5 py-1.5 rounded-xl border text-xs font-bold ' + (this.state.jpShowDialogueReading ? "bg-white border-slate-200 text-slate-700" : "bg-slate-900 border-slate-900 text-white") + '">' + (this.state.jpShowDialogueReading ? "Ẩn Hiragana" : "Hiện Hiragana") + '</button>' +
                '<button type="button" onclick="App.state.jpShowDialogueVi=!App.state.jpShowDialogueVi;App.renderJpKeepScroll()" class="px-2.5 py-1.5 rounded-xl border text-xs font-bold ' + (this.state.jpShowDialogueVi ? "bg-white border-slate-200 text-slate-700" : "bg-amber-500 border-amber-500 text-slate-950") + '">' + (this.state.jpShowDialogueVi ? "Ẩn dịch Việt" : "Hiện dịch Việt") + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="p-4 sm:p-5 space-y-3">' +
              (dlg.lines || []).map(function (ln, lIdx) {
                var shKey = "dlg-" + curLesson.lesson + "-" + lIdx;
                var sh = self.state.jpShadowResults[shKey];
                return (
                  '<div class="jp-dokkai-sheet p-4 rounded-2xl space-y-2" style="--jp-dokkai-accent:' + th.dokkaiHex + '">' +
                    '<div class="flex items-start justify-between gap-3">' +
                      '<div class="flex items-start gap-3 flex-1 min-w-0">' +
                        '<span class="px-2.5 py-1 rounded-lg ' + th.badgeSoft + ' text-[11px] font-jp font-extrabold shrink-0 mt-0.5">' + escJp(ln.speaker) + '</span>' +
                        '<div class="space-y-1 flex-1 min-w-0">' +
                          (self.state.jpShowDialogueReading && ln.reading && ln.reading !== ln.jp ? '<p lang="ja" class="text-xs font-jp ' + th.textStrong + ' leading-relaxed">' + escJp(ln.reading) + '</p>' : "") +
                          '<p lang="ja" class="text-sm sm:text-[15.5px] ' + fontCls + ' font-bold text-slate-900 leading-[1.95]">' + escJp(ln.jp) + '</p>' +
                          (self.state.jpShowRomaji && ln.romaji ? '<p class="text-[11px] font-mono text-slate-400">' + escJp(ln.romaji) + '</p>' : "") +
                          (self.state.jpShowDialogueVi ? '<p class="text-xs text-slate-600 pt-1.5 border-t border-stone-200/70 leading-relaxed">' + escJp(ln.vi) + '</p>' : "") +
                        '</div>' +
                      '</div>' +
                      '<div class="flex items-center gap-1 shrink-0">' +
                        '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(ln.reading || ln.jp) + ', 0.92)\' class="w-8 h-8 rounded-xl bg-white border border-stone-200 hover:bg-slate-900 hover:text-white text-slate-700 text-xs flex items-center justify-center transition"><i class="fa-solid fa-volume-high"></i></button>' +
                        '<button type="button" onclick=\'App.practiceJpShadow(' + JSON.stringify(shKey) + ', ' + JSON.stringify(ln.jp) + ', ' + JSON.stringify(ln.reading || ln.jp) + ')\' class="w-8 h-8 rounded-xl bg-rose-50 border border-rose-200 hover:bg-rose-600 hover:text-white text-rose-600 text-xs flex items-center justify-center transition"><i class="fa-solid fa-microphone"></i></button>' +
                      '</div>' +
                    '</div>' +
                    (sh ? (
                      sh.listening
                        ? '<div class="text-xs font-bold text-rose-600 animate-pulse pl-12">🎙️ Đang nghe bạn đọc đoạn văn...</div>'
                        : '<div class="text-xs font-bold ml-12 px-2.5 py-1 rounded-lg inline-block ' + (sh.passed ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900") + '">Độ khớp ' + sh.score + '% ("' + escJp(sh.spoken) + '")</div>'
                    ) : "") +
                  '</div>'
                );
              }).join("") +
            '</div>' +
            '<div class="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex justify-end">' +
              '<button type="button" onclick="App.setJpLessonStep(\'drills\')" class="px-4 py-2 rounded-xl ' + th.btnSolid + ' text-xs font-extrabold shadow-sm transition">Sang Bước 4: Luyện dịch & đặt câu <i class="fa-solid fa-arrow-right ml-1"></i></button>' +
            '</div>' +
          '</div>';
      } else if (step === "drills") {
        stepHtml =
          '<div class="academic-card overflow-hidden">' +
            '<div class="p-4 sm:p-5 bg-slate-50 border-b border-slate-100">' +
              '<span class="text-[11px] font-extrabold uppercase tracking-wider ' + th.textAccent + ' block">作文・翻訳 • Luyện Dịch & Đặt Câu Chuẩn Giáo Trình</span>' +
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
                      '<p class="text-xs sm:text-sm font-extrabold text-slate-900">問題 ' + (dIdx + 1) + ': ' + escJp(dr.viPrompt) + '</p>' +
                      '<button type="button" onclick="App.state.jpDrillHints[\'' + dr.id + '\']=!App.state.jpDrillHints[\'' + dr.id + '\'];App.renderJpKeepScroll()" class="text-xs font-bold ' + th.textStrong + ' hover:underline"><i class="fa-regular fa-lightbulb mr-1"></i>' + (showHint ? "Ẩn gợi ý" : "Gợi ý khung câu") + '</button>' +
                    '</div>' +
                    (showHint && dr.hint ? '<div lang="ja" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-jp text-slate-800">💡 ' + escJp(dr.hint) + '</div>' : "") +
                    '<div class="flex flex-col sm:flex-row gap-2">' +
                      '<input lang="ja" type="text" value="' + escJp(val) + '" placeholder="Nhập câu tiếng Nhật (漢字 / ひらがな / Romaji)..." oninput="App.state.jpDrillInputs[\'' + dr.id + '\']=this.value" onkeydown="if(event.key===\'Enter\')App.checkJpDrillItem(\'' + dr.id + '\', ' + curLesson.lesson + ')" class="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-slate-600 focus:outline-none text-xs sm:text-sm font-jp font-medium" />' +
                      '<button type="button" onclick="App.checkJpDrillItem(\'' + dr.id + '\', ' + curLesson.lesson + ')" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold shrink-0">Đối chiếu</button>' +
                    '</div>' +
                    (checked ? (
                      '<div class="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1 text-xs">' +
                        '<div class="flex items-center justify-between gap-2">' +
                          '<span class="font-extrabold ' + (ok ? "text-emerald-700" : "text-amber-800") + '">' + (ok ? "✓ Chính xác tuyệt đối!" : "⚡ Đáp án mẫu chuẩn giáo trình:") + '</span>' +
                          '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(dr.readingAnswer || dr.jpAnswer) + ', 0.92)\' class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white font-bold transition"><i class="fa-solid fa-volume-high mr-1"></i>Nghe câu mẫu</button>' +
                        '</div>' +
                        '<p lang="ja" class="text-sm sm:text-[15px] font-jp font-extrabold text-slate-900">' + escJp(dr.jpAnswer) + '</p>' +
                        (dr.readingAnswer && dr.readingAnswer !== dr.jpAnswer ? '<p lang="ja" class="font-jp ' + th.textStrong + ' font-semibold">' + escJp(dr.readingAnswer) + '</p>' : "") +
                        (self.state.jpShowRomaji && dr.romajiAnswer ? '<p class="font-mono text-slate-400">' + escJp(dr.romajiAnswer) + '</p>' : "") +
                        (dr.explain ? '<p class="text-slate-600 pt-0.5">' + escJp(dr.explain) + '</p>' : "") +
                      '</div>'
                    ) : "") +
                  '</div>'
                );
              }).join("") +
            '</div>' +
            '<div class="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex justify-end">' +
              '<button type="button" onclick="App.setJpLessonStep(\'test\')" class="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-extrabold shadow-sm transition"><i class="fa-solid fa-trophy mr-1"></i>Sang Bước 5: ' + (isChap ? "Thi qua chương" : "Thi qua bài") + ' <i class="fa-solid fa-arrow-right ml-1"></i></button>' +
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
                  '<span class="text-[11px] font-extrabold uppercase tracking-wider ' + th.textAccent + ' block">確認テスト • SÁT HẠCH ' + unitLbl.toUpperCase() + ' (ĐẠT ≥ 80% • +40 XP)</span>' +
                  '<h4 class="text-sm sm:text-base font-display font-extrabold text-slate-900">Kiểm Tra Từ Vựng, Chữ Hán & Ngữ Pháp JLPT ' + lvl + ' (' + qList.length + ' câu)</h4>' +
                '</div>' +
                (isSub ? (
                  '<button type="button" onclick="App.resetJpLessonQuiz(' + curLesson.lesson + ')" class="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"><i class="fa-solid fa-rotate-left mr-1"></i>Làm lại</button>'
                ) : "") +
              '</div>' +

              '<div class="space-y-3.5">' +
                qList.map(function (q, qIdx) {
                  var ch = self.state.jpLessonQuizChoices[q.id];
                  var isOk = ch === q.correct;
                  return (
                    '<div class="p-4 rounded-2xl border-2 ' + (isSub ? (isOk ? "border-emerald-400 bg-emerald-50/20" : "border-rose-400 bg-rose-50/20") : "border-slate-200/80 bg-[#FFFEFA]") + ' space-y-3">' +
                      '<div class="flex items-start gap-2.5">' +
                        '<span class="px-2 py-0.5 rounded-md bg-slate-900 text-white font-mono text-[11px] font-extrabold shrink-0 mt-0.5">問' + (qIdx + 1) + '</span>' +
                        '<p lang="ja" class="text-xs sm:text-[14.5px] font-jp font-bold text-slate-900 leading-relaxed flex-1">' + escJp(q.q) + '</p>' +
                      '</div>' +
                      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' +
                        q.options.map(function (opt, oIdx) {
                          var cleanOpt = String(opt || "").replace(/^[1-4A-D][\.\)]\s*/, "");
                          var cls = "bg-white border-slate-200 text-slate-800 " + th.borderHover;
                          var ovalCls = "text-slate-400 border-slate-300";
                          if (!isSub && ch === oIdx) {
                            cls = "bg-slate-900 border-slate-900 text-white font-bold shadow-sm";
                            ovalCls = "bg-amber-400 text-slate-950 border-amber-400";
                          } else if (isSub) {
                            if (oIdx === q.correct) {
                              cls = "bg-emerald-100 border-emerald-500 text-emerald-950 font-bold";
                              ovalCls = "bg-emerald-600 text-white border-emerald-600";
                            } else if (oIdx === ch) {
                              cls = "bg-rose-100 border-rose-500 text-rose-900 font-semibold";
                              ovalCls = "bg-rose-600 text-white border-rose-600";
                            }
                          }
                          return '<button type="button" ' + (isSub ? "disabled" : "") + ' onclick="App.state.jpLessonQuizChoices[\'' + q.id + '\']=' + oIdx + ';App.renderJpKeepScroll()" class="text-left px-3 py-2.5 rounded-xl border text-xs sm:text-[13.5px] font-jp transition flex items-center gap-2.5 ' + cls + '"><span class="jp-jlpt-oval ' + ovalCls + '">' + (oIdx + 1) + '</span><span lang="ja" class="min-w-0">' + escJp(cleanOpt) + '</span></button>';
                        }).join("") +
                      '</div>' +
                      (isSub && q.explain ? '<div class="p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 leading-relaxed"><strong>解説 • Giải thích:</strong> ' + escJp(q.explain) + '</div>' : "") +
                    '</div>'
                  );
                }).join("") +
              '</div>' +

              (!isSub ? (
                '<button type="button" onclick="App.submitJpLessonQuiz(' + curLesson.lesson + ')" class="w-full py-3 rounded-2xl ' + th.btnSolid + ' text-xs sm:text-sm font-extrabold shadow-md transition"><i class="fa-solid fa-check-double mr-1.5"></i>Nộp Bài Sát Hạch ' + unitLbl + ' (Đạt ≥ 80% để hoàn thành)</button>'
              ) : (curLesson.lesson < maxLessonInLevel ? (
                '<button type="button" onclick="App.selectJpLesson(' + (curLesson.lesson + 1) + ')" class="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-md transition">Học Tiếp ' + self.getJpLessonLabel(curLesson.lesson + 1, false) + ' <i class="fa-solid fa-arrow-right ml-1"></i></button>'
              ) : (lvl === "N5" && window.JapaneseN4Data ? (
                '<button type="button" onclick="App.switchJpLevel(\'N4\')" class="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-md transition">🎉 Hoàn thành trọn bộ N5! Chuyển Lên Cấp Độ JLPT N4 (Bài 26) <i class="fa-solid fa-arrow-right ml-1"></i></button>'
              ) : (lvl === "N4" && window.JapaneseN3Data ? (
                '<button type="button" onclick="App.switchJpLevel(\'N3\')" class="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-md transition">🎉 Hoàn thành trọn bộ N4! Chuyển Lên Cấp Độ JLPT N3 (Chương 01) <i class="fa-solid fa-arrow-right ml-1"></i></button>'
              ) : (lvl === "N3" && window.JapaneseN2Data ? (
                '<button type="button" onclick="App.switchJpLevel(\'N2\')" class="w-full py-3 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-extrabold shadow-md transition">🎉 Hoàn thành trọn bộ N3! Chuyển Lên Cấp Độ JLPT N2 (Chương 01) <i class="fa-solid fa-arrow-right ml-1"></i></button>'
              ) : (lvl === "N2" && window.JapaneseN1Data ? (
                '<button type="button" onclick="App.switchJpLevel(\'N1\')" class="w-full py-3 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-extrabold shadow-md transition">🎉 Hoàn thành trọn bộ N2! Chinh Phục Đỉnh Cao JLPT N1 (Chương 01) <i class="fa-solid fa-arrow-right ml-1"></i></button>'
              ) : (
                '<button type="button" onclick="App.switchJpSection(\'jlpt\')" class="w-full py-3 rounded-2xl ' + th.btnSolid + ' text-xs sm:text-sm font-extrabold shadow-md transition">🏆 Thử Sức Với Bộ Đề Thi Thử JLPT ' + lvl + ' <i class="fa-solid fa-arrow-right ml-1"></i></button>'
              ))))))) +
            '</div>' +
          '</div>';
      }

      var lessonGrammarOutlineHtml = (curLesson.grammar && curLesson.grammar.length)
        ? (
          '<div class="academic-card p-4 space-y-2.5">' +
            '<div class="flex items-center justify-between">' +
              '<span class="text-[10px] font-extrabold uppercase tracking-wider ' + th.textStrong + '">MẪU NGỮ PHÁP ' + unitLbl.toUpperCase() + ' (' + curLesson.grammar.length + ')</span>' +
              '<button type="button" onclick="App.setJpLessonStep(\'grammar\')" class="text-[10px] font-bold text-slate-500 hover:text-slate-900">Xem chi tiết →</button>' +
            '</div>' +
            '<div class="space-y-1.5">' +
              curLesson.grammar.map(function (g, gi) {
                return (
                  '<button type="button" onclick="App.setJpLessonStep(\'grammar\');setTimeout(function(){var el=document.getElementById(\'jp-gram-card-' + gi + '\');if(el)el.scrollIntoView({behavior:\'smooth\',block:\'start\'});},40)" class="w-full text-left p-2 rounded-xl bg-slate-50 hover:bg-white border border-slate-200/80 ' + th.borderHover + ' transition flex items-start gap-2">' +
                    '<span class="px-1.5 py-0.5 rounded bg-slate-900 text-white font-mono text-[10px] font-bold shrink-0">' + (gi + 1) + '</span>' +
                    '<span lang="ja" class="text-[11.5px] font-jp font-bold text-slate-800 leading-snug line-clamp-2">' + escJp(g.title) + '</span>' +
                  '</button>'
                );
              }).join("") +
            '</div>' +
          '</div>'
        )
        : "";

      var cheatSheetHtml = isN1
        ? (
          '<div class="academic-card p-4 space-y-2.5 bg-gradient-to-br from-white to-amber-50/50">' +
            '<div class="flex items-center justify-between">' +
              '<span class="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 block">BẢN ĐỒ NGỮ PHÁP THƯỢNG CẤP N1</span>' +
              '<button type="button" onclick="App.state.jpN1HubTab=\'CONFUSING\';App.switchJpSection(\'kana\')" class="text-[10px] font-extrabold text-amber-700 hover:underline">8 Cặp dễ bẫy N1 →</button>' +
            '</div>' +
            '<div class="space-y-1.5 text-[11px]">' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Nhượng bộ (C1):</strong> ～あっての • ～とはいえ • ～といえども</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Cực độ (C4):</strong> ～ときたら • ～といったらない • ～極まりない</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Cộng hưởng (C5–7):</strong> ～なくして • ～いかん • ～と相まって</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Tiện thể (C9–10):</strong> ～がてら • ～かたがた • ～かたわら</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Tức thì (C10–18):</strong> ～が早いか • ～なり • ～や否や</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Mở rộng (C14–15):</strong> ～にとどまらず • ～はおろか • ～にもまして</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Đạo lý (C16–17):</strong> ～べからず • ～べく • ～まじき</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Văn cứng (C20–21):</strong> ～を禁じ得ない • ～を余儀なくされる • ～んがため</div>' +
            '</div>' +
            '<button type="button" onclick="App.state.jpExamMode=\'PRACTICE\';App.state.jpPracticeTestId=\'\';App.switchJpSection(\'jlpt\')" class="w-full py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold transition"><i class="fa-solid fa-pen-to-square mr-1"></i>Luyện 76 Đề Kỹ Năng N1 →</button>' +
          '</div>'
        )
        : isN2
        ? (
          '<div class="academic-card p-4 space-y-2.5 bg-gradient-to-br from-white to-violet-50/50">' +
            '<div class="flex items-center justify-between">' +
              '<span class="text-[10px] font-extrabold uppercase tracking-wider text-violet-700 block">BẢN ĐỒ NGỮ PHÁP TRỌNG TÂM N2</span>' +
              '<button type="button" onclick="App.state.jpN2HubTab=\'CONFUSING\';App.switchJpSection(\'kana\')" class="text-[10px] font-extrabold text-violet-700 hover:underline">8 Cặp dễ bẫy →</button>' +
            '</div>' +
            '<div class="space-y-1.5 text-[11px]">' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Nhân quả (C2):</strong> ～だけあって (+) • ～だけに • ～ばかりに (-)</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Bản chất (C3–4):</strong> ～ものだ • ～ものの • ～ものなら</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Quy định (C5–6):</strong> ～ことになる • ～ないことには • ～ことだ</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Giới hạn (C7):</strong> ～かぎり • ～に限らず • ～に限って</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Căn cứ & Dịp (C10):</strong> ～に基づいて • ～に際して • ～にあたって</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Báo chí (C12–13):</strong> ～を問わず • ～をめぐって • ～のみならず</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Trình tự (C16–17):</strong> ～上で • ～次第 • ～あげく (-) ↔ ～末に</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Cưỡng chế (C19):</strong> ～ざるをえない • ～わけにはいかない</div>' +
            '</div>' +
            '<button type="button" onclick="App.state.jpExamMode=\'PRACTICE\';App.state.jpPracticeTestId=\'\';App.switchJpSection(\'jlpt\')" class="w-full py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-extrabold transition"><i class="fa-solid fa-pen-to-square mr-1"></i>Luyện 60 Đề Kỹ Năng N2 →</button>' +
          '</div>'
        )
        : isN3
        ? (
          '<div class="academic-card p-4 space-y-2.5 bg-gradient-to-br from-white to-emerald-50/50">' +
            '<div class="flex items-center justify-between">' +
              '<span class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 block">BẢN ĐỒ NGỮ PHÁP TRỌNG TÂM N3</span>' +
              '<button type="button" onclick="App.state.jpN3HubTab=\'CONFUSING\';App.switchJpSection(\'kana\')" class="text-[10px] font-extrabold text-emerald-700 hover:underline">8 Cặp dễ nhầm →</button>' +
            '</div>' +
            '<div class="space-y-1.5 text-[11px]">' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Phỏng đoán (C1):</strong> ～そう • ～よう／みたい • ～らしい</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Động từ phức (C4):</strong> Vます＋始める／続ける／きる／かける</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Thời gian (C6):</strong> ～うちに • ～間に • ～最中に • ～て以来</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Nhân quả (C8):</strong> ～おかげで (+) ↔ ～せいで (-) • ～くせに</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Giới từ (C11–12):</strong> ～について／によって／に対して／にとって</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Phủ định 1 phần (C15):</strong> ～とは限らない • ～わけではない</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Suy luận (C16):</strong> ～はずだ • ～わけだ • ～に違いない</div>' +
              '<div class="p-2 rounded-xl bg-white border border-slate-200/80"><strong>Kính ngữ (C20):</strong> おVになる (Tôn) ↔ おVいたす (Khiêm)</div>' +
            '</div>' +
            '<button type="button" onclick="App.state.jpExamMode=\'PRACTICE\';App.state.jpPracticeTestId=\'\';App.switchJpSection(\'jlpt\')" class="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition"><i class="fa-solid fa-pen-to-square mr-1"></i>Luyện 177 Đề Kỹ Năng N3 →</button>' +
          '</div>'
        )
        : isN4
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
                      '<span class="jp-hanko-seal px-2 py-0.5 text-[10.5px] ' + th.textStrong + ' bg-white">' + th.seal + '</span>' +
                      '<span class="px-2.5 py-0.5 rounded-lg ' + th.badgeSolid + ' font-mono font-extrabold text-xs">' + (isN1 ? ("第" + (curLesson.lesson - 90) + "章 • " + unitLblPad.toUpperCase()) : (isN2 ? ("第" + (curLesson.lesson - 70) + "章 • " + unitLblPad.toUpperCase()) : (isN3 ? ("第" + (curLesson.lesson - 50) + "章 • " + unitLblPad.toUpperCase()) : ("第" + curLesson.lesson + "課 • " + unitLblPad.toUpperCase())))) + '</span>' +
                      (isLessonDone ? '<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">合格 • Đã đạt (' + bestScore + '%)</span>' : "") +
                    '</div>' +
                    '<h3 lang="ja" class="text-base sm:text-xl font-display font-extrabold text-slate-900 mt-1.5 font-jp">' + escJp(curLesson.title) + '</h3>' +
                  '</div>' +
                  '<button type="button" onclick="App.openJpAiSpeaking(' + curLesson.lesson + ', \'DRILL\')" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-display font-extrabold shadow-sm transition inline-flex items-center gap-1.5 shrink-0" title="Luyện phát âm & đối thoại AI 1-1 theo đúng bài này (Kết hợp Key API)">' +
                    '<i class="fa-solid fa-microphone-lines text-rose-400"></i>' +
                    '<span>Luyện nói AI bài này</span>' +
                  '</button>' +
                '</div>' +

                (curLesson.summary ? (
                  '<div lang="ja" class="p-3 rounded-2xl ' + th.surfaceTint + ' border ' + th.borderSoft + ' font-jp text-xs text-slate-800 font-semibold leading-relaxed">' +
                    '<span class="' + th.textStrong + ' font-extrabold uppercase mr-1.5">文型要旨 • Trọng tâm:</span>' + escJp(curLesson.summary) +
                  '</div>'
                ) : "") +

                '<!-- 6-Step Pipeline (Responsive Grid: 100% visible, no clipped horizontal scroll) -->' +
                '<div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5 bg-slate-100 p-1.5 rounded-2xl">' +
                  [
                    { id: "video", lbl: "🎬 Bài giảng (" + (self.getJpDriveLessonVideos(curLesson.lesson).length || (curLesson.videos || []).length) + ")" },
                    { id: "vocab", lbl: "1. 単語 Từ vựng (" + (curLesson.vocab || []).length + ")" },
                    { id: "grammar", lbl: "2. 文法 Ngữ pháp (" + (curLesson.grammar || []).length + ")" },
                    { id: "dialogue", lbl: (isChap || isN4) ? "3. 読解 Đọc hiểu" : "3. 会話 Kaiwa" },
                    { id: "drills", lbl: "4. 作文 Đặt câu (" + (curLesson.drills || []).length + ")" },
                    { id: "test", lbl: isChap ? "🏆 5. Sát hạch chương" : "🏆 5. Sát hạch bài" }
                  ].map(function (st) {
                    var act = step === st.id;
                    return '<button type="button" onclick="App.setJpLessonStep(\'' + st.id + '\')" class="w-full px-3 py-2.5 rounded-xl text-xs font-extrabold text-center truncate transition ' + (act ? th.stepActCls : "text-slate-600 hover:text-slate-900 hover:bg-white/60") + '">' + st.lbl + '</button>';
                  }).join("") +
                '</div>' +
              '</div>' +

              stepHtml +
            '</div>' +

            '<!-- Right Sticky Quick-Jump & Level Cheat-Sheet -->' +
            '<aside class="lg:col-span-4 space-y-4 lg:sticky lg:top-20">' +
              lessonGrammarOutlineHtml +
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
      var data = levelOverride === "N1"
        ? window.JapaneseN1Data
        : (levelOverride === "N2"
            ? window.JapaneseN2Data
            : (levelOverride === "N3"
                ? window.JapaneseN3Data
                : (levelOverride === "N4"
                    ? window.JapaneseN4Data
                    : (levelOverride === "N5" ? window.JapaneseN5Data : this.getActiveJpData()))));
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

    addKanjiToSrs(kanjiId) {
      this.ensureJpState();
      var lvl = this.getActiveJpLevel();
      var all = this.getAllKanjiItems(lvl);
      var item = all.find(function (x) { return x.id === kanjiId; });
      if (!item || typeof this.toggleWordInSrs !== "function") return;
      var head = item.kanji + " 【" + item.hanViet + "】";
      var readingInfo = [item.onyomi ? ("On: " + item.onyomi) : "", item.kunyomi ? ("Kun: " + item.kunyomi) : ""].filter(Boolean).join(" • ");
      var exLine = (item.examples && item.examples[0])
        ? (item.examples[0].word + " (" + item.examples[0].reading + "): " + item.examples[0].meaning)
        : (item.tip || "");
      this.toggleWordInSrs(head, readingInfo, item.meaning, "Chữ Hán JLPT " + lvl, exLine);
    },

    renderJpKanjiWorkspace() {
      var lvl = this.getActiveJpLevel();
      var th = getJpTheme(lvl);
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
            '<div class="py-4 space-y-3">' +
              '<span class="text-xs font-extrabold uppercase tracking-wider ' + th.textAccent + ' block">' + escJp(kq.promptBadge) + '</span>' +
              '<div lang="ja" class="inline-flex items-center justify-center min-w-[128px] h-32 px-5 rounded-3xl jp-kanji-genko text-5xl sm:text-6xl font-jp-serif font-black text-slate-900">' + escJp(kq.bigDisplay) + '</div>' +
            '</div>' +
            (this.state.jpKanjiQuizFeedback ? '<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 font-jp">' + escJp(this.state.jpKanjiQuizFeedback) + '</div>' : "") +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
              kq.options.map(function (opt, oi) {
                var safeOpt = String(opt).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
                return '<button type="button" onclick="App.answerKanjiQuiz(\'' + safeOpt + '\')" class="p-3.5 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-200 ' + th.borderHover + ' text-xs sm:text-sm font-jp font-extrabold text-slate-800 transition flex items-center gap-2.5 text-left"><span class="jp-jlpt-oval text-slate-400 border-slate-300">' + (oi + 1) + '</span><span>' + escJp(opt) + '</span></button>';
              }).join("") +
            '</div>' +
          '</div>'
        );
      }

      var isSelMastered = Boolean(this.state.jpMasteredKanji[selected.kanji]);
      var kanjiSrsHead = selected.kanji + " 【" + selected.hanViet + "】";
      var isSelInSrs = this.isWordInSrs ? this.isWordInSrs(kanjiSrsHead) : false;
      var isChapK = lvl === "N1" || lvl === "N2" || lvl === "N3";
      var kChapPrefix = isChapK ? "Chương " : "Bài ";
      var dm = this.getActiveJpDriveMedia();
      var activeKanjiMedia = (!search && this.state.jpKanjiChapter !== 0 && dm && dm.kanjiChapters && dm.kanjiChapters[String(this.state.jpKanjiChapter)]) || null;
      var kMediaHtml = "";
      if (activeKanjiMedia && ((activeKanjiMedia.videos || []).length || (activeKanjiMedia.docs || []).length)) {
        var kv = activeKanjiMedia.videos || [];
        var kd = activeKanjiMedia.docs || [];
        kMediaHtml =
          '<details class="academic-card overflow-hidden group">' +
            '<summary class="list-none cursor-pointer p-3.5 sm:p-4 flex items-center justify-between gap-3 hover:bg-slate-50 transition">' +
              '<div class="flex items-center gap-3 min-w-0">' +
                '<span class="w-9 h-9 rounded-xl ' + th.badgeSoft + ' flex items-center justify-center text-sm shrink-0"><i class="fa-solid fa-film"></i></span>' +
                '<div class="min-w-0">' +
                  '<p class="text-xs sm:text-sm font-display font-extrabold text-slate-900 truncate">Video bài giảng & Giáo trình Chữ Hán ' + kChapPrefix + String(this.state.jpKanjiChapter).padStart(2, "0") + '</p>' +
                  '<p class="text-[11px] text-slate-500">' + kv.length + ' video bài giảng chiết tự • ' + kd.length + ' file PDF sách gốc</p>' +
                '</div>' +
              '</div>' +
              '<span class="text-xs font-bold ' + th.textStrong + ' shrink-0">Mở bài giảng <i class="fa-solid fa-chevron-down ml-1 transition group-open:rotate-180"></i></span>' +
            '</summary>' +
            '<div class="px-4 pb-4 pt-3 border-t border-slate-100 space-y-3">' +
              this.renderJpActiveCinemaBox() +
              (kv.length ? '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">' + kv.map(function (v, vi) { return self.renderJpMediaButton(v, "video", "VIDEO " + (vi + 1)); }).join("") + '</div>' : "") +
              (kd.length ? '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' + kd.map(function (d) { return self.renderJpMediaButton(d, "pdf", "GIÁO TRÌNH PDF"); }).join("") + '</div>' : "") +
            '</div>' +
          '</details>';
      }

      return (
        '<div class="space-y-4">' +
          '<div class="academic-card p-4 sm:p-5 space-y-3.5">' +
            '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
              '<div>' +
                '<span class="text-[11px] font-extrabold uppercase tracking-wider ' + th.textAccent + ' block">漢字道場 • SỔ TAY CHỮ HÁN JLPT ' + lvl + ' (' + chapters.length + (isChapK ? ' CHƯƠNG • ' : ' BÀI • ') + allKanji.length + ' CHỮ)</span>' +
                '<h3 class="text-base font-display font-extrabold text-slate-900">Đã thuộc mặt chữ & Âm Hán Việt: ' + masteredCount + ' / ' + allKanji.length + ' Kanji ' + lvl + '</h3>' +
              '</div>' +
              '<div class="flex flex-wrap items-center gap-2">' +
                '<div class="relative">' +
                  '<i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[11px]"></i>' +
                  '<input type="text" value="' + escJp(this.state.jpKanjiSearch) + '" placeholder="Tìm Kanji, Hán Việt, Kun/On..." oninput="App.state.jpKanjiSearch=this.value;App.renderJpKeepScroll()" class="pl-8 pr-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-slate-500 focus:outline-none text-xs w-56 font-jp" />' +
                '</div>' +
                '<button type="button" onclick="App.state.jpKanjiQuizActive=true;App.generateNextKanjiQuizQ();App.renderJpKeepScroll()" class="px-4 py-2 rounded-xl ' + th.btnSolid + ' text-xs font-extrabold shadow-sm transition"><i class="fa-solid fa-bolt mr-1"></i>Phản xạ Hán Việt ' + lvl + '</button>' +
              '</div>' +
            '</div>' +

            '<div class="flex flex-wrap items-center gap-1.5">' +
              '<button type="button" onclick="App.state.jpKanjiChapter=0;App.state.jpKanjiSearch=\'\';App.renderJpKeepScroll()" class="px-3 py-1.5 rounded-xl border text-xs font-bold shrink-0 ' + (!search && this.state.jpKanjiChapter === 0 ? "bg-slate-900 border-slate-900 text-white" : "bg-white border-slate-200 text-slate-600") + '">Tất cả (' + allKanji.length + ')</button>' +
              chapters.map(function (ch) {
                var act = !search && self.state.jpKanjiChapter === ch.chapter;
                return '<button type="button" onclick="App.state.jpKanjiChapter=' + ch.chapter + ';App.state.jpKanjiSearch=\'\';App.renderJpKeepScroll()" class="px-3 py-1.5 rounded-xl border text-xs font-bold shrink-0 transition ' + (act ? (th.badgeSolid + " border-transparent shadow-sm") : ("bg-white border-slate-200 text-slate-600 " + th.borderHover)) + '">' + kChapPrefix + String(ch.chapter).padStart(2, "0") + '</button>';
              }).join("") +
            '</div>' +
          '</div>' +

          kMediaHtml +

          '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
            '<div class="lg:col-span-7 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5">' +
              visible.map(function (k) {
                var isCur = k.id === selected.id;
                var isM = Boolean(self.state.jpMasteredKanji[k.kanji]);
                return (
                  '<button type="button" onclick="App.state.jpSelectedKanjiId=\'' + k.id + '\';AudioEngine.speakJapanese(\'' + k.kanji + '\', 0.9);App.renderJpKeepScroll()" ' +
                    'class="p-3 rounded-2xl border text-center transition relative flex flex-col items-center justify-center gap-1 ' +
                    (isCur ? "bg-slate-900 border-slate-900 text-white shadow-md -translate-y-0.5" : (isM ? "bg-emerald-50/70 border-emerald-300 text-slate-900" : ("bg-white " + th.borderHover + " border-slate-200 text-slate-900"))) + '">' +
                    (isM ? '<i class="fa-solid fa-circle-check text-[10px] text-emerald-500 absolute top-1.5 right-1.5"></i>' : "") +
                    '<span lang="ja" class="text-3xl font-jp font-black leading-none py-1">' + escJp(k.kanji) + '</span>' +
                    '<span class="text-[10px] font-extrabold uppercase tracking-wide ' + (isCur ? "text-amber-300" : th.textStrong) + '">' + escJp(k.hanViet) + '</span>' +
                    '<span class="text-[10px] truncate max-w-full ' + (isCur ? "text-slate-300" : "text-slate-500") + '">' + escJp(k.meaning) + '</span>' +
                  '</button>'
                );
              }).join("") +
            '</div>' +

            '<!-- Right Sticky Kanji Genko Yoshi Inspector -->' +
            '<aside class="lg:col-span-5 lg:sticky lg:top-20 academic-card overflow-hidden border-2 ' + th.borderSoft + '">' +
              '<div class="p-5 ' + th.heroGrad + ' jp-hero-pattern text-white space-y-4">' +
                '<div class="flex items-center justify-between gap-4">' +
                  '<div class="flex items-center gap-4">' +
                    '<div lang="ja" onclick="AudioEngine.speakJapanese(\'' + selected.kanji + '\', 0.85)" title="Bấm để nghe phát âm" class="w-24 h-24 rounded-2xl jp-kanji-genko flex items-center justify-center text-5xl font-jp-serif font-black text-slate-900 cursor-pointer shrink-0 select-none">' +
                      escJp(selected.kanji) +
                    '</div>' +
                    '<div class="space-y-1.5">' +
                      '<div class="flex flex-wrap items-center gap-1.5">' +
                        '<span class="px-2.5 py-0.5 rounded-md bg-amber-400 text-slate-950 text-xs font-extrabold uppercase tracking-wide">' + escJp(selected.hanViet) + '</span>' +
                        '<span class="px-2 py-0.5 rounded bg-white/15 text-[10px] font-mono font-bold text-white">JLPT ' + lvl + ' • ' + kChapPrefix + selected.chapter + '</span>' +
                      '</div>' +
                      '<h4 class="text-base sm:text-lg font-display font-extrabold text-white leading-snug">' + escJp(selected.meaning) + '</h4>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
                '<div class="flex flex-wrap items-center gap-2 pt-1 border-t border-white/10">' +
                  '<button type="button" onclick="App.toggleMasteredKanji(\'' + selected.kanji + '\')" class="flex-1 py-2 px-3 rounded-xl text-xs font-extrabold transition flex items-center justify-center gap-1.5 ' + (isSelMastered ? "bg-emerald-500 text-white shadow-sm" : "bg-white/15 hover:bg-white/25 text-white") + '">' +
                    '<i class="fa-solid ' + (isSelMastered ? "fa-circle-check" : "fa-check") + '"></i><span>' + (isSelMastered ? "Đã thuộc chữ Hán này" : "Đánh dấu đã thuộc (+3 XP)") + '</span>' +
                  '</button>' +
                  '<button type="button" onclick="App.addKanjiToSrs(\'' + selected.id + '\')" class="py-2 px-3 rounded-xl text-xs font-extrabold transition flex items-center justify-center gap-1.5 ' + (isSelInSrs ? "bg-violet-500 text-white" : "bg-white/10 hover:bg-white/20 text-white border border-white/15") + '">' +
                    '<i class="' + (isSelInSrs ? "fa-solid" : "fa-regular") + ' fa-bookmark"></i><span>' + (isSelInSrs ? "Đã lưu SRS" : "+ Flashcard") + '</span>' +
                  '</button>' +
                '</div>' +
              '</div>' +

              '<div class="p-5 space-y-4 text-xs bg-white">' +
                '<div class="grid grid-cols-2 gap-2.5">' +
                  '<div class="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100"><span class="text-[10px] font-extrabold uppercase text-indigo-700 block">訓読み • Âm Kun (Thuần Nhật)</span><span lang="ja" class="text-sm font-jp font-extrabold text-slate-900 mt-1 block">' + escJp(selected.kunyomi || "—") + '</span></div>' +
                  '<div class="p-3 rounded-xl bg-rose-50/70 border border-rose-100"><span class="text-[10px] font-extrabold uppercase text-rose-700 block">音読み • Âm On (Ghép Hán)</span><span lang="ja" class="text-sm font-jp font-extrabold text-slate-900 mt-1 block">' + escJp(selected.onyomi || "—") + '</span></div>' +
                '</div>' +

                (selected.tip ? '<div class="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/80 text-amber-950 leading-relaxed"><strong>💡 覚え方 • Chiết tự & Mẹo nhớ:</strong> ' + escJp(selected.tip) + '</div>' : "") +

                '<div class="space-y-2">' +
                  '<span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block">熟語 • Từ ghép trọng tâm thường ra đề JLPT ' + lvl + ':</span>' +
                  (selected.examples || []).map(function (ex) {
                    return (
                      '<div class="p-3 rounded-xl bg-[#FFFEFA] border border-stone-200/90 flex items-center justify-between gap-2">' +
                        '<div class="min-w-0">' +
                          '<div class="flex flex-wrap items-baseline gap-1.5">' +
                            '<span lang="ja" class="text-sm sm:text-[15px] font-jp font-black text-slate-900">' + escJp(ex.word) + '</span>' +
                            '<span lang="ja" class="text-xs font-jp font-bold ' + th.textStrong + '">（' + escJp(ex.reading) + '）</span>' +
                          '</div>' +
                          '<p class="text-xs text-slate-600 mt-0.5">' + escJp(ex.meaning) + '</p>' +
                        '</div>' +
                        '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(ex.reading || ex.word) + ', 0.92)\' class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white flex items-center justify-center shrink-0 transition"><i class="fa-solid fa-volume-high"></i></button>' +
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
            source: lvl === "N1" ? "japanese_n1" : (lvl === "N2" ? "japanese_n2" : (lvl === "N3" ? "japanese_n3" : (lvl === "N4" ? "japanese_n4" : "japanese_n5"))),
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
    // MODULE 4B: LUYỆN ĐỀ THEO KỸ NĂNG JLPT N4 & N3 (CHẤM NGAY TỪNG CÂU)
    // ========================================================================
    findJpPracticeTest(testId) {
      var pools = [this.getActiveJpPractice(), window.JapaneseN1Practice, window.JapaneseN2Practice, window.JapaneseN3Practice, window.JapaneseN4Practice];
      for (var p = 0; p < pools.length; p++) {
        var P = pools[p];
        if (!P || !Array.isArray(P.groups)) continue;
        for (var i = 0; i < P.groups.length; i++) {
          var g = P.groups[i];
          for (var j = 0; j < g.tests.length; j++) {
            if (g.tests[j].id === testId) return { group: g, test: g.tests[j], index: j };
          }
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
      if (testId && testId.indexOf("n1p_") === 0 && this.state.activeJpLevel !== "N1" && window.JapaneseN1Data) {
        this.state.activeJpLevel = "N1";
      } else if (testId && testId.indexOf("n2p_") === 0 && this.state.activeJpLevel !== "N2" && window.JapaneseN2Data) {
        this.state.activeJpLevel = "N2";
      } else if (testId && testId.indexOf("n3p_") === 0 && this.state.activeJpLevel !== "N3" && window.JapaneseN3Data) {
        this.state.activeJpLevel = "N3";
      } else if (testId && testId.indexOf("n4p_") === 0 && this.state.activeJpLevel !== "N4" && window.JapaneseN4Data) {
        this.state.activeJpLevel = "N4";
      }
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
      var lvl = testId.indexOf("n1p_") === 0 ? "N1" : (testId.indexOf("n2p_") === 0 ? "N2" : (testId.indexOf("n3p_") === 0 ? "N3" : "N4"));
      var map = this.state.jpPracticeChoices[testId] = this.state.jpPracticeChoices[testId] || {};
      if (map[q.id] !== undefined) return;
      map[q.id] = optIdx;
      var ok = optIdx === q.correct;
      window.AudioEngine?.playTone?.(ok ? "success" : "error");
      if (!ok) {
        this.recordMistake?.({
          id: "jp_prac:" + q.id,
          source: lvl === "N1" ? "japanese_n1" : (lvl === "N2" ? "japanese_n2" : (lvl === "N3" ? "japanese_n3" : "japanese_n4")),
          sourceLabel: "Luyện đề JLPT " + lvl,
          category: q.passage ? "reading" : "mcq",
          categoryLabel: hit.group.title,
          unitBadge: hit.group.title + " · " + hit.test.title,
          question: (q.instr ? "【" + q.instr + "】 " : "") + q.q,
          context: q.passage || "",
          options: q.options,
          correctIndex: q.correct,
          userWrongAnswer: q.options[optIdx],
          explanation: q.explain || ("Đáp án đúng: " + q.options[q.correct])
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
      var lvl = this.getActiveJpLevel();
      var th = getJpTheme(lvl);
      var P = this.getActiveJpPractice();
      if (!P) return '<div class="academic-card p-8 text-center text-xs text-slate-500">Chưa có dữ liệu luyện đề cho cấp ' + lvl + '.</div>';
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
                    '<span class="w-10 h-10 rounded-xl ' + th.badgeSoft + ' flex items-center justify-center shrink-0"><i class="fa-solid ' + g.icon + '"></i></span>' +
                    '<div class="flex-1 min-w-0">' +
                      '<h4 class="text-sm sm:text-base font-display font-extrabold text-slate-900">' + escJp(g.title) + '</h4>' +
                      '<p class="text-[11px] text-slate-500">' + escJp(g.desc) + ' · ' + g.tests.length + ' đề · ' + qCount + ' câu</p>' +
                    '</div>' +
                    '<span class="text-[11px] font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">' + doneTests + '/' + g.tests.length + '</span>' +
                  '</div>' +
                  '<div class="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2">' +
                    g.tests.map(function (t) {
                      var best = self.state.jpMockBestScores[t.id];
                      var cls = best >= 80 ? "border-emerald-300 bg-emerald-50 text-emerald-800" : (best ? "border-amber-300 bg-amber-50 text-amber-900" : ("border-slate-200 bg-white text-slate-700 " + th.borderHover));
                      return (
                        '<button type="button" onclick="App.openJpPracticeTest(\'' + t.id + '\')" class="px-2 py-2.5 rounded-xl border text-center transition ' + cls + '">' +
                          '<span class="block text-xs font-extrabold truncate">' + escJp(t.title) + '</span>' +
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
      var lastPassage = "";
      var dokkaiFont = this.state.jpDokkaiSerif ? "font-jp-serif" : "font-jp";

      var body = t.questions.map(function (q, qi) {
        var head = "";
        if ((q.instr && (q.part !== lastPart || (qi > 0 && q.instr !== t.questions[qi - 1].instr)))) {
          head += '<div class="pt-2"><span lang="ja" class="inline-block px-3.5 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-jp font-bold">' + (q.part ? "問題 " + q.part + " · " : "") + escJp(q.instr) + '</span></div>';
          lastPart = q.part;
        }
        if (q.passage && q.passage !== lastPassage) {
          head += '<div lang="ja" class="jp-dokkai-sheet p-4 sm:p-5 rounded-2xl text-xs sm:text-[15px] text-slate-900 whitespace-pre-line ' + dokkaiFont + ' font-medium" style="--jp-dokkai-accent:' + th.dokkaiHex + '">' + escJp(q.passage) + '</div>';
          lastPassage = q.passage;
        }
        var ch = map[q.id];
        var isAns = ch !== undefined;
        return head + (
          '<div class="p-4 rounded-2xl border-2 space-y-3 ' + (!isAns ? "border-slate-200/80 bg-white" : (ch === q.correct ? "border-emerald-300 bg-emerald-50/30" : "border-rose-300 bg-rose-50/30")) + '">' +
            '<div class="flex items-start gap-2.5">' +
              '<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-mono font-extrabold shrink-0 mt-0.5">問' + (qi + 1) + '</span>' +
              '<p lang="ja" class="flex-1 text-sm sm:text-[15px] font-jp font-bold text-slate-900 leading-relaxed whitespace-pre-line">' + escJp(q.q) + '</p>' +
              '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(q.q.replace(/[（()）　_＿★【】]/g, "")) + ', 0.9)\' class="w-7 h-7 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 text-xs flex items-center justify-center shrink-0" title="Nghe câu"><i class="fa-solid fa-volume-high"></i></button>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:pl-9">' +
              q.options.map(function (opt, oi) {
                var cleanOpt = String(opt || "").replace(/^[1-4A-D][\.\)]\s*/, "");
                var cls = "bg-white border-slate-200 " + th.borderHover + " hover:bg-slate-50 text-slate-800";
                var ovalCls = "text-slate-400 border-slate-300";
                if (isAns) {
                  if (oi === q.correct) {
                    cls = "bg-emerald-100 border-emerald-500 text-emerald-950 font-bold";
                    ovalCls = "bg-emerald-600 text-white border-emerald-600";
                  } else if (oi === ch) {
                    cls = "bg-rose-100 border-rose-400 text-rose-800 line-through";
                    ovalCls = "bg-rose-600 text-white border-rose-600";
                  } else {
                    cls = "bg-white border-slate-200 text-slate-400";
                  }
                }
                return '<button type="button" ' + (isAns ? "disabled" : "") + ' onclick="App.answerJpPractice(\'' + t.id + '\',' + qi + ',' + oi + ')" class="px-3 py-2.5 rounded-xl border text-left text-sm font-jp transition flex items-center gap-2.5 ' + cls + '"><span class="jp-jlpt-oval ' + ovalCls + '">' + (oi + 1) + '</span><span lang="ja" class="min-w-0">' + escJp(cleanOpt) + '</span></button>';
              }).join("") +
            '</div>' +
            (isAns && q.explain ? '<div class="sm:ml-9 p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 leading-relaxed"><strong>解説 • Giải thích:</strong> ' + escJp(q.explain) + '</div>' : "") +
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
            (t.driveId ? '<button type="button" onclick=\'App.openJpDriveMedia(' + JSON.stringify(t.driveId) + ', ' + JSON.stringify(g.title + " · " + t.title) + ', "pdf")\' class="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-600"><i class="fa-solid fa-file-lines text-rose-500 mr-1"></i>Đề gốc</button>' : "") +
            '<div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full ' + th.barFill + '" style="width:' + Math.round(answered / t.questions.length * 100) + '%"></div></div>' +
          '</div>' +
          this.renderJpActiveCinemaBox() +
          '<div class="academic-card p-4 sm:p-5 space-y-3">' + body + '</div>' +
          (done ? (
            '<div class="academic-card p-5 flex flex-wrap items-center justify-between gap-3 border-2 ' + (pct >= 80 ? "border-emerald-400 bg-emerald-50/40" : "border-amber-300 bg-amber-50/40") + '">' +
              '<div><p class="text-xs font-bold ' + (pct >= 80 ? "text-emerald-700" : "text-amber-800") + '">' + (pct >= 80 ? "🎉 合格 • Xuất sắc!" : "Cố lên — câu sai đã được gom vào mục Ôn Tập Câu Sai") + '</p>' +
              '<p class="text-lg font-display font-extrabold text-slate-900">' + right + '/' + t.questions.length + ' câu đúng (' + pct + '%)</p></div>' +
              '<div class="flex gap-2">' +
                '<button type="button" onclick="App.resetJpPractice(\'' + t.id + '\')" class="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700"><i class="fa-solid fa-rotate-left mr-1"></i>Làm lại</button>' +
                (nextT ? '<button type="button" onclick="App.openJpPracticeTest(\'' + nextT.id + '\')" class="px-4 py-2 rounded-xl ' + th.btnSolid + ' text-xs font-extrabold">' + escJp(nextT.title) + ' <i class="fa-solid fa-arrow-right ml-1"></i></button>' : "") +
              '</div>' +
            '</div>'
          ) : "") +
        '</div>'
      );
    },

    renderJpMockExamWorkspace() {
      var P = this.getActiveJpPractice();
      if (P && Array.isArray(P.groups) && P.groups.length) {
        var lvl = this.getActiveJpLevel();
        var th = getJpTheme(lvl);
        var nP = P.groups.reduce(function (s, g) { return s + g.tests.length; }, 0);
        var nQ = P.groups.reduce(function (s, g) { return s + g.tests.reduce(function (ss, t) { return ss + t.questions.length; }, 0); }, 0);
        var mode = this.state.jpExamMode === "PRACTICE" ? "PRACTICE" : "MOCK";
        var switcher =
          '<div class="inline-flex flex-wrap rounded-2xl bg-slate-100 p-1 gap-1">' +
            '<button type="button" onclick="App.setJpExamMode(\'MOCK\')" class="px-4 py-2 rounded-xl text-xs font-extrabold transition ' + (mode === "MOCK" ? ("bg-white " + th.textStrong + " shadow-sm") : "text-slate-600 hover:text-slate-900") + '">🏆 模擬試験 • Đề thi thử tổng khóa JLPT ' + lvl + '</button>' +
            '<button type="button" onclick="App.setJpExamMode(\'PRACTICE\')" class="px-4 py-2 rounded-xl text-xs font-extrabold transition ' + (mode === "PRACTICE" ? ("bg-white " + th.textStrong + " shadow-sm") : "text-slate-600 hover:text-slate-900") + '">✍️ 問題演習 • Luyện đề theo kỹ năng (' + nP + ' đề · ' + nQ + ' câu)</button>' +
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
      var th = getJpTheme(lvl);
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
      var dokkaiFont = this.state.jpDokkaiSerif ? "font-jp-serif" : "font-jp";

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
              '<span class="text-[11px] font-extrabold uppercase tracking-wider ' + th.textAccent + ' block">問題用紙・聴解音源 • ĐỀ GỐC & FILE NGHE MP3</span>' +
              '<h4 class="text-sm font-display font-extrabold text-slate-900">' + (dmE.docs || []).length + ' file PDF đề/đáp án • ' + (dmE.audio || []).length + ' track nghe (聴解)</h4>' +
            '</div>' +
            this.renderJpActiveCinemaBox() +
            ((dmE.docs || []).length ? '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' + dmE.docs.map(function (d) { return self.renderJpMediaButton(d, "pdf", ""); }).join("") + '</div>' : "") +
            ((dmE.audio || []).length ? '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' + dmE.audio.map(function (a, i) { return self.renderJpMediaButton(a, "audio", "聴解 TRACK " + (i + 1)); }).join("") + '</div>' : "") +
          '</div>';
      }

      return (
        '<div class="space-y-5">' +
          '<!-- Exam Selector Cards -->' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">' +
            exams.map(function (ex) {
              var act = ex.id === exam.id;
              var best = self.state.jpMockBestScores[ex.id] || 0;
              return (
                '<button type="button" onclick="App.selectJpMockExam(\'' + ex.id + '\')" class="p-4 rounded-2xl border text-left transition space-y-1.5 ' + (act ? "bg-slate-900 border-slate-900 text-white shadow-md" : ("bg-white border-slate-200 " + th.borderHover + " text-slate-800")) + '">' +
                  '<div class="flex items-center justify-between gap-2">' +
                    '<span class="text-[10px] font-mono font-extrabold uppercase ' + (act ? "text-amber-300" : th.textStrong) + '">JLPT ' + lvl + ' • ' + (ex.questions || []).length + ' câu • ' + (ex.durationMinutes || 50) + ' phút</span>' +
                    (best ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-mono font-extrabold bg-emerald-500 text-white shrink-0">Kỷ lục ' + best + '%</span>' : "") +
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
                  '<span class="text-xs font-extrabold uppercase ' + (passed ? "text-emerald-700" : "text-rose-700") + '">' + (passed ? ("🏆 合格 (GOUKAKU) • ĐẠT CHUẨN JLPT " + lvl) : "⚡ 不合格 • CHƯA ĐẠT MỐC 70% — HÃY ÔN LẠI CÂU SAI") + '</span>' +
                  '<h4 class="text-base font-display font-extrabold text-slate-900">Đúng ' + correct + ' / ' + qs.length + ' câu</h4>' +
                '</div>' +
              '</div>' +
              '<div class="flex items-center gap-2">' +
                '<button type="button" onclick="App.state.jpExamFilter=(App.state.jpExamFilter===\'WRONG\'?\'ALL\':\'WRONG\');App.renderJpKeepScroll()" class="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-extrabold text-slate-800">' + (this.state.jpExamFilter === "WRONG" ? "Xem tất cả câu" : "Chỉ xem câu sai") + '</button>' +
                '<button type="button" onclick="App.resetJpMockExam(\'' + exam.id + '\')" class="px-4 py-2 rounded-xl ' + th.btnSolid + ' text-xs font-extrabold">Thi lại đề này</button>' +
              '</div>' +
            '</div>'
          ) : "") +

          '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
            '<div class="lg:col-span-8 space-y-5">' +
              sections.map(function (sec) {
                var secQs = visibleQs.filter(function (q) { return q.section === sec; });
                return (
                  '<div class="academic-card p-4 sm:p-6 space-y-4">' +
                    '<h4 class="text-xs sm:text-sm font-display font-extrabold ' + th.textStrong + ' uppercase tracking-wider border-b border-slate-100 pb-2.5">' + escJp(sec) + ' (' + secQs.length + ' câu)</h4>' +
                    '<div class="space-y-4">' +
                      secQs.map(function (q) {
                        var ch = self.state.jpExamChoices[q.id];
                        var ok = ch === q.correct;
                        return (
                          '<div id="jp-ex-' + q.id + '" class="p-4 rounded-2xl border-2 ' + (isSub ? (ok ? "border-emerald-400 bg-emerald-50/20" : "border-rose-400 bg-rose-50/20") : "border-slate-200/80 bg-[#FFFEFA]") + ' space-y-3">' +
                            (q.passage ? '<div lang="ja" class="jp-dokkai-sheet p-4 rounded-xl text-xs sm:text-[15px] text-slate-900 whitespace-pre-line ' + dokkaiFont + ' font-medium" style="--jp-dokkai-accent:' + th.dokkaiHex + '">' + escJp(q.passage) + '</div>' : "") +
                            '<div class="flex items-start justify-between gap-2">' +
                              '<p lang="ja" class="text-xs sm:text-[14.5px] font-jp font-bold text-slate-900 leading-relaxed flex-1">' + escJp(q.q) + '</p>' +
                              '<button type="button" onclick=\'AudioEngine.speakJapanese(' + JSON.stringify(q.q.replace(/^問\d+[:.]\s*/, "")) + ', 0.92)\' class="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 text-xs flex items-center justify-center shrink-0" title="Nghe đọc câu tiếng Nhật"><i class="fa-solid fa-volume-high"></i></button>' +
                            '</div>' +
                            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' +
                              q.options.map(function (opt, oIdx) {
                                var cleanOpt = String(opt || "").replace(/^[1-4A-D][\.\)]\s*/, "");
                                var cls = "bg-white border-slate-200 text-slate-800 " + th.borderHover;
                                var ovalCls = "text-slate-400 border-slate-300";
                                if (!isSub && ch === oIdx) {
                                  cls = "bg-slate-900 border-slate-900 text-white font-bold shadow-sm";
                                  ovalCls = "bg-amber-400 text-slate-950 border-amber-400";
                                } else if (isSub) {
                                  if (oIdx === q.correct) {
                                    cls = "bg-emerald-100 border-emerald-500 text-emerald-950 font-bold";
                                    ovalCls = "bg-emerald-600 text-white border-emerald-600";
                                  } else if (oIdx === ch) {
                                    cls = "bg-rose-100 border-rose-500 text-rose-900 font-semibold";
                                    ovalCls = "bg-rose-600 text-white border-rose-600";
                                  }
                                }
                                return '<button type="button" ' + (isSub ? "disabled" : "") + ' onclick="App.state.jpExamChoices[\'' + q.id + '\']=' + oIdx + ';App.renderJpKeepScroll()" class="text-left px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-jp transition flex items-center gap-2.5 ' + cls + '"><span class="jp-jlpt-oval ' + ovalCls + '">' + (oIdx + 1) + '</span><span lang="ja" class="min-w-0">' + escJp(cleanOpt) + '</span></button>';
                              }).join("") +
                            '</div>' +
                            (isSub && q.explain ? '<div class="p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 leading-relaxed"><strong>解説 • Giải thích:</strong> ' + escJp(q.explain) + '</div>' : "") +
                          '</div>'
                        );
                      }).join("") +
                    '</div>' +
                  '</div>'
                );
              }).join("") +
            '</div>' +

            '<!-- Right Sticky JLPT Answer Sheet (解答用紙) & Timer -->' +
            '<aside class="lg:col-span-4 lg:sticky lg:top-20 academic-card p-5 space-y-4 border-2 ' + th.borderSoft + '">' +
              '<div class="flex items-center justify-between border-b border-slate-100 pb-3">' +
                '<div>' +
                  '<span class="text-[10px] font-extrabold uppercase text-slate-400 block">解答用紙 • PHIẾU BẤM GIỜ</span>' +
                  '<span id="jpExamTimerDisplay" class="text-xl font-mono font-black text-slate-900">' + mins + ':' + secs + '</span>' +
                '</div>' +
                (!isSub ? (
                  '<button type="button" onclick="App.toggleJpExamTimer()" class="px-3 py-1.5 rounded-xl text-xs font-extrabold ' + (this.state.jpExamTimerRunning ? "bg-amber-100 text-amber-900" : th.badgeSoft) + '">' +
                    (this.state.jpExamTimerRunning ? "⏸ Tạm dừng" : "▶ Bấm giờ thi") +
                  '</button>'
                ) : "") +
              '</div>' +

              '<div class="text-xs text-slate-600 flex justify-between">' +
                '<span>Đã điền: <strong>' + answered + '/' + qs.length + '</strong></span>' +
                '<span>Chuẩn đỗ ' + lvl + ': <strong>≥ ' + (exam.passPercent || 70) + '%</strong></span>' +
              '</div>' +

              '<div class="grid grid-cols-6 gap-1.5 max-h-[42vh] overflow-y-auto pr-0.5">' +
                qs.map(function (q, idx) {
                  var done = self.state.jpExamChoices[q.id] !== undefined;
                  var ok = self.state.jpExamChoices[q.id] === q.correct;
                  var cls = "bg-slate-100 border-slate-200 text-slate-600";
                  if (!isSub && done) cls = "bg-slate-900 border-slate-900 text-white font-bold";
                  else if (isSub) cls = ok ? "bg-emerald-500 border-emerald-600 text-white font-bold" : "bg-rose-500 border-rose-600 text-white font-bold";
                  return '<a href="#jp-ex-' + q.id + '" class="h-8 rounded-lg border text-xs font-mono flex items-center justify-center ' + cls + '">' + (idx + 1) + '</a>';
                }).join("") +
              '</div>' +

              (!isSub ? (
                '<button type="button" onclick="App.submitJpMockExam()" class="w-full py-3 rounded-2xl ' + th.btnSolid + ' text-xs font-extrabold shadow-md transition"><i class="fa-solid fa-paper-plane mr-1.5"></i>Nộp Phiếu Trả Lời JLPT ' + lvl + '</button>'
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
      push("books", "Sách giáo trình gốc Dũng Mori " + lvl, "fa-book", [].concat(dm.books || [], dm.rootDocs || []), "Sách giáo khoa, Từ vựng & Ngữ pháp, Đọc hiểu, Kikutan, Lộ trình");

      var P = this.getActiveJpPractice();
      if ((lvl === "N1" || lvl === "N2" || lvl === "N3") && P && Array.isArray(P.groups)) {
        P.groups.forEach(function (pg) {
          var items = pg.tests.map(function (t) {
            return {
              id: t.driveId || t.id,
              name: t.title,
              title: t.title,
              action: { type: "practice", arg: t.id, label: "Làm bài", qn: t.questions.length }
            };
          });
          push("p_" + pg.id, "Luyện đề " + lvl + " — " + pg.title, pg.icon || "fa-pen-to-square", items, pg.desc + " · chấm ngay từng câu");
        });
      } else {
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
      }

      var examDocs = [];
      (jp && jp.mockExams || []).forEach(function (ex, i) {
        var e = dm.exams && dm.exams[ex.id];
        (e && e.docs || []).forEach(function (d) {
          examDocs.push({ id: d.id, name: d.name, title: "Đề " + (i + 1) + " · " + d.title.replace(/^Dungmori - Khóa học N\d\s*_\s*/i, ""), action: { type: "exam", arg: ex.id, label: "Thi online", qn: (ex.questions || []).length } });
        });
      });
      push("exams", "Đề thi thử JLPT " + lvl, "fa-file-circle-check", examDocs, "Thi online có bấm giờ & chấm điểm · kèm đề gốc");
      var lessonDocs = [];
      Object.keys(dm.lessons || {}).sort(function (a, b) { return Number(a) - Number(b); }).forEach(function (n) {
        var lNum = Number(n);
        var uLbl = self.getJpLessonLabel(lNum, false);
        (dm.lessons[n].docs || []).forEach(function (d) {
          var t = /(?:bài|chương)\s*\d+/i.test(d.title) ? d.title : (d.title + " – " + uLbl);
          var low = t.toLowerCase();
          var step = /kiểm tra|test/.test(low) ? "test" : (/ngữ pháp/.test(low) ? "grammar" : (/đọc hiểu|hội thoại|nghe/.test(low) ? "dialogue" : (/minna|từ vựng/.test(low) ? "vocab" : (/chữ hán|kanji|bộ thủ/.test(low) ? "kanji" : "test"))));
          var lbl = { grammar: "Học ngữ pháp", dialogue: "Đọc hiểu", vocab: "Học từ vựng", kanji: "Học chữ Hán", test: "Làm bài" }[step];
          lessonDocs.push({ id: d.id, name: d.name, title: t, lesson: lNum, action: { type: "lesson", arg: lNum, step: step, label: lbl } });
        });
      });
      var isChapLib = lvl === "N1" || lvl === "N2" || lvl === "N3";
      var rangeTitle = lvl === "N1" ? "Chương 1–21" : (isChapLib ? "Chương 1–20" : (lvl === "N4" ? "Bài 26–50" : "Bài 1–25"));
      push("lessons", "Tài liệu theo từng " + (isChapLib ? "chương" : "bài") + " (" + rangeTitle + ")", "fa-folder-open", lessonDocs, "Bấm để học & làm bài tương tác ngay · kèm PDF gốc");
      return groups;
    },

    openJpLibraryAction(type, arg, step) {
      this.ensureJpState();
      this.state.jpActiveVideoUrl = "";
      this.state.jpActiveMediaId = "";
      if (type === "practice") {
        if (String(arg).indexOf("n1p_") === 0 && this.state.activeJpLevel !== "N1" && window.JapaneseN1Data) this.state.activeJpLevel = "N1";
        if (String(arg).indexOf("n2p_") === 0 && this.state.activeJpLevel !== "N2" && window.JapaneseN2Data) this.state.activeJpLevel = "N2";
        if (String(arg).indexOf("n3p_") === 0 && this.state.activeJpLevel !== "N3" && window.JapaneseN3Data) this.state.activeJpLevel = "N3";
        if (String(arg).indexOf("n4p_") === 0 && this.state.activeJpLevel !== "N4" && window.JapaneseN4Data) this.state.activeJpLevel = "N4";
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
          var kNum = n >= 91 ? (Math.floor((n - 91) / 3) + 1) : (n >= 71 ? (n - 70) : (n >= 51 ? (n - 50) : n));
          this.state.activeJpSection = "kanji";
          this.state.jpKanjiChapter = kNum;
          this.state.jpKanjiSearch = "";
          this.state.jpKanjiQuizActive = false;
          var ch = (this.getActiveJpData().kanjiChapters || []).find(function (c) { return c.chapter === kNum; });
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
      var th = getJpTheme(lvl);
      var groups = this.getJpLibraryGroups();
      var P = this.getActiveJpPractice();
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
                '<span class="text-[11px] font-extrabold uppercase tracking-wider ' + th.textAccent + ' block">教材書庫 • Thư viện tài liệu JLPT ' + lvl + '</span>' +
                '<h3 class="text-base font-display font-extrabold text-slate-900">' + total + ' học liệu · ' + groups.length + ' chuyên mục · Bấm để học tương tác hoặc xem PDF gốc</h3>' +
              '</div>' +
              '<div class="flex flex-wrap gap-2">' +
                (P ? '<button type="button" onclick="App.state.jpExamMode=\'PRACTICE\';App.state.jpPracticeTestId=\'\';App.switchJpSection(\'jlpt\')" class="px-3.5 py-1.5 rounded-xl ' + th.btnSolid + ' text-xs font-extrabold shadow-sm transition"><i class="fa-solid fa-pen-to-square mr-1"></i>Luyện đề tương tác trên web</button>' : "") +
              '</div>' +
            '</div>' +
            '<div class="relative">' +
              '<i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>' +
              '<input type="text" autocomplete="off" placeholder="Tìm tài liệu (vd: sách giáo khoa, kanji, chương 12, đọc hiểu, đề 3)..." oninput="App.filterJpLibrary(this.value)" class="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-slate-500 focus:outline-none text-sm font-jp" />' +
            '</div>' +
          '</div>' +
          this.renderJpActiveCinemaBox() +
          groups.map(function (g, gi) {
            var openAttr = (self.state.jpLibOpenGroup ? self.state.jpLibOpenGroup === g.id : gi === 0) ? " open" : "";
            return (
              '<details data-lib-group class="academic-card overflow-hidden group"' + openAttr + '>' +
                '<summary class="list-none cursor-pointer p-4 flex items-center gap-3 hover:bg-slate-50 transition">' +
                  '<span class="w-9 h-9 rounded-xl ' + th.badgeSoft + ' flex items-center justify-center text-sm shrink-0"><i class="fa-solid ' + g.icon + '"></i></span>' +
                  '<span class="flex-1 min-w-0">' +
                    '<span class="block text-sm font-display font-extrabold text-slate-900 truncate">' + escJp(g.title) + '</span>' +
                    '<span class="block text-[11px] text-slate-500 truncate">' + escJp(g.desc) + '</span>' +
                  '</span>' +
                  '<span class="text-[11px] font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">' + g.items.length + '</span>' +
                  '<i class="fa-solid fa-chevron-down text-xs text-slate-400 transition group-open:rotate-180"></i>' +
                '</summary>' +
                '<div class="px-4 pb-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">' +
                  g.items.map(function (it) {
                    var isOpen = self.state.jpActiveMediaId === it.id;
                    var a = it.action;
                    var search = escJp(norm(g.title + " " + it.title + " " + (it.lesson ? self.getJpLessonLabel(it.lesson, false) : "")));
                    var hasDriveDoc = Boolean(it.id && it.id.indexOf("n3p_") !== 0 && it.id.indexOf("n2p_") !== 0 && it.id.indexOf("n1p_") !== 0);
                    var pdfClick = 'App.state.jpLibOpenGroup="' + g.id + '";App.openJpDriveMedia(' + JSON.stringify(it.id) + ', ' + JSON.stringify(it.title) + ', "pdf")';
                    if (!a) {
                      return (
                        '<button type="button" data-lib-item data-search="' + search + '" onclick=\'' + pdfClick + '\' class="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left transition ' +
                          (isOpen ? (th.badgeSolid + " border-transparent") : ("bg-white border-slate-200 " + th.borderHover + " text-slate-800")) + '">' +
                          '<i class="fa-solid fa-book-open ' + (isOpen ? "text-white" : th.textAccent) + ' shrink-0"></i>' +
                          '<span class="text-xs font-semibold truncate flex-1">' + escJp(it.title) + '</span>' +
                          '<span class="text-[10px] font-bold ' + (isOpen ? "text-white/80" : "text-slate-400") + '">PDF</span>' +
                        '</button>'
                      );
                    }
                    var best = a.type === "practice" ? self.state.jpMockBestScores[a.arg] : (a.type === "exam" ? self.state.jpMockBestScores[a.arg] : (a.type === "lesson" && self.state.jpCompletedLessons[a.arg] ? 100 : 0));
                    var meta = a.type === "lesson" ? self.getJpLessonLabel(a.arg, false) : (a.qn ? a.qn + " câu" : "");
                    return (
                      '<div data-lib-item data-search="' + search + '" class="flex items-stretch rounded-xl border overflow-hidden transition ' + (best >= 80 ? "border-emerald-300 bg-emerald-50/40" : ("border-slate-200 bg-white " + th.borderHover)) + '">' +
                        '<button type="button" onclick="App.openJpLibraryAction(\'' + a.type + '\',\'' + a.arg + '\',\'' + (a.step || "") + '\')" class="flex-1 min-w-0 flex items-center gap-2.5 px-3 py-2.5 text-left">' +
                          '<span class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ' + (best >= 80 ? "bg-emerald-500 text-white" : th.badgeSoft) + '"><i class="fa-solid ' + (best >= 80 ? "fa-check" : "fa-pen-to-square") + ' text-xs"></i></span>' +
                          '<span class="min-w-0 flex-1">' +
                            '<span class="block text-xs font-bold text-slate-900 truncate">' + escJp(it.title) + '</span>' +
                            '<span class="block text-[10.5px] text-slate-500">' + escJp(meta) + (best && a.type !== "lesson" ? ' · cao nhất ' + best + '%' : "") + '</span>' +
                          '</span>' +
                          '<span class="shrink-0 px-2 py-1 rounded-lg ' + th.badgeSolid + ' text-[10.5px] font-extrabold">' + escJp(a.label) + '</span>' +
                        '</button>' +
                        (hasDriveDoc ? '<button type="button" onclick=\'' + pdfClick + '\' title="Xem đề/PDF gốc trên Drive" class="w-10 shrink-0 border-l ' + (isOpen ? "bg-rose-500 text-white border-rose-500" : "border-slate-200 text-rose-500 hover:bg-rose-50") + ' flex items-center justify-center"><i class="fa-solid fa-file-pdf text-sm"></i></button>' : "") +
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

    renderJpLevelGateSwitcherHtml() {
      this.ensureJpState();
      var lvl = this.getActiveJpLevel();
      var self = this;
      var pills = [
        { code: "N5", jp: "初級Ⅰ", scope: "jp_n5", actCls: "bg-rose-600 text-white border-rose-600" },
        { code: "N4", jp: "初級Ⅱ", scope: "jp_n4", actCls: "bg-indigo-600 text-white border-indigo-600" },
        { code: "N3", jp: "中級", scope: "jp_n3", actCls: "bg-emerald-600 text-white border-emerald-600" },
        { code: "N2", jp: "準上級", scope: "jp_n2", actCls: "bg-violet-600 text-white border-violet-600" },
        { code: "N1", jp: "最上級", scope: "jp_n1", actCls: "bg-amber-600 text-white border-amber-600" }
      ];
      return (
        '<div class="academic-card p-3 sm:p-3.5 flex flex-wrap items-center justify-between gap-2 border-slate-200/90 max-w-xl mx-auto">' +
          '<span class="text-xs font-extrabold text-slate-700 flex items-center gap-1.5"><span class="jp-hanko-seal px-1.5 py-0.5 text-[10px] text-rose-600">日本語</span><span>Chọn cấp độ JLPT:</span></span>' +
          '<div class="flex flex-wrap items-center gap-1.5">' +
            pills.map(function (p) {
              var isAct = lvl === p.code;
              var unlocked = typeof self.hasKeyScope === "function" ? self.hasKeyScope(p.scope) : false;
              return (
                '<button type="button" onclick="App.switchJpLevel(\'' + p.code + '\')" class="px-2.5 py-1.5 rounded-xl border text-xs font-extrabold transition inline-flex items-center gap-1.5 ' +
                  (isAct ? p.actCls : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700") + '">' +
                  '<span class="font-mono">' + p.code + '</span>' +
                  '<span class="text-[10px] ' + (isAct ? "text-white/90" : (unlocked ? "text-emerald-600" : "text-amber-600")) + '">' + (unlocked ? "✓" : "🔒") + '</span>' +
                '</button>'
              );
            }).join("") +
          '</div>' +
        '</div>'
      );
    },

    renderJapaneseN5() {
      this.ensureJpState();
      var lvl = this.getActiveJpLevel();
      var th = getJpTheme(lvl);
      var isN1 = lvl === "N1";
      var isN2 = lvl === "N2";
      var isN3 = lvl === "N3";
      var isN4 = lvl === "N4";
      var isChap = isN1 || isN2 || isN3;
      var jp = this.getActiveJpData();
      if (!jp) return '<div class="academic-card p-8 text-center">Đang tải chuyên mục Tiếng Nhật JLPT...</div>';

      var doneN5 = this.getJpCompletedCount("N5");
      var doneN4 = this.getJpCompletedCount("N4");
      var doneN3 = this.getJpCompletedCount("N3");
      var doneN2 = this.getJpCompletedCount("N2");
      var doneN1 = this.getJpCompletedCount("N1");
      var doneLessons = isN1 ? doneN1 : (isN2 ? doneN2 : (isN3 ? doneN3 : (isN4 ? doneN4 : doneN5)));
      var totalLessonsInLevel = (jp.lessons && jp.lessons.length) || (isN1 ? 21 : (isChap ? 20 : 25));
      var pctLevel = Math.round((doneLessons / Math.max(1, totalLessonsInLevel)) * 100);
      var masteredKanjiCount = this.getMasteredKanjiCountForLevel(lvl);
      var totalKanjiCount = this.getAllKanjiItems(lvl).length || (isN1 ? 315 : (isN2 ? 455 : (isN3 ? 390 : (isN4 ? 209 : 130))));
      var kanjiChapCount = (jp.kanjiChapters && jp.kanjiChapters.length) || (isN1 ? 7 : (isChap ? 18 : (isN4 ? 25 : 20)));
      var examCount = (jp.mockExams && jp.mockExams.length) || (isN1 ? 6 : (isN2 ? 4 : 3));
      var sec = this.state.activeJpSection;

      var ringR = 22;
      var ringC = 2 * Math.PI * ringR;
      var ringOff = ringC - (pctLevel / 100) * ringC;

      var nextRec = this.getNextRecommendedJpLesson(lvl);
      var nextRecLabel = nextRec ? this.getJpLessonLabel(nextRec.lesson, false) : (isChap ? "Chương 1" : "Bài 1");
      var authUser = typeof this.getAuthenticatedUser === "function" ? this.getAuthenticatedUser() : null;

      var libCount = this.getJpLibraryGroups().reduce(function (s, g) { return s + g.items.length; }, 0);
      var pillarTabs = [
        {
          id: "lessons",
          jpTag: "本課",
          badge: doneLessons + "/" + totalLessonsInLevel + (isChap ? " Chương" : " Bài"),
          title: isN1 ? "1. Lộ trình 21 Chương N1" : (isChap ? ("1. Lộ trình 20 Chương " + lvl) : ("1. Lộ trình 25 Bài " + lvl)),
          desc: isN1 ? "107 Ngữ pháp • 1.603 Từ vựng" : (isN2 ? "117 Ngữ pháp • Từ vựng & Đọc" : (isN3 ? "130 Ngữ pháp • Mimikara" : "Video • Từ vựng • Ngữ pháp • Thi"))
        },
        {
          id: "kanji",
          jpTag: "漢字",
          badge: masteredKanjiCount + "/" + totalKanjiCount + " Kanji",
          title: "2. Sổ tay Chữ Hán (" + kanjiChapCount + (isChap ? " chương)" : " bài)"),
          desc: "Ô luyện Genkō • Âm Hán Việt • Phản xạ"
        },
        isN1
          ? { id: "kana", jpTag: "専科", badge: "Chặng 2 • Thượng cấp", title: "3. Đọc – Nghe & Chuyên gia", desc: "55 Đọc hiểu • 97 MP3 • Dịch nói" }
          : isN2
          ? { id: "kana", jpTag: "専科", badge: "Chặng 2 • Chuyên sâu", title: "3. Đọc – Nghe & Phỏng vấn", desc: "Đọc hiểu 5 dạng • Kikutan • Chuyên sâu" }
          : isN3
          ? { id: "kana", jpTag: "専科", badge: "Chặng 2 • Thực chiến", title: "3. Đọc – Nghe & Phân biệt", desc: "Đọc hiểu • Nghe Mondai • Kikutan" }
          : isN4
          ? { id: "kana", jpTag: "活用", badge: "Cẩm nang N4", title: "3. 7 Thể động từ & Kính ngữ", desc: "Bảng chia thể • Livestream • Kana" }
          : { id: "kana", jpTag: "仮名", badge: "Nhập môn", title: "3. Bảng chữ cái Kana", desc: "Hiragana • Katakana • Luyện gõ" },
        {
          id: "jlpt",
          jpTag: "模試",
          badge: isN1 ? "82 Đề • 1.232 Câu" : (isN2 ? "64 Đề • 988 Câu" : (isN3 ? "180 Đề • 1.611 Câu" : (examCount + " Đề chuẩn"))),
          title: "4. Phòng thi JLPT " + lvl,
          desc: (isN1 || isN2 || isN3 || isN4) ? "Đề tổng khóa bấm giờ & Đề kỹ năng" : "Thi thử bấm giờ & Giải thích chi tiết"
        },
        {
          id: "library",
          jpTag: "書庫",
          badge: libCount + " Học liệu",
          title: "5. Giáo trình & Đề gốc",
          desc: "Sách PDF Dũng Mori & Đề luyện thi"
        },
        {
          id: "ai_kaiwa",
          isAiLink: true,
          jpTag: "会話AI",
          badge: (this.hasKeyScope && this.hasKeyScope("ai_jp")) ? "✓ Đã mở Key" : "🔑 Key API",
          title: "6. Luyện nói AI 1-1",
          desc: "Kaiwa giọng Nhật & chấm sửa trợ từ"
        }
      ];

      var selfRef = this;
      var levelPills = [
        { code: "N5", scope: "jp_n5", jp: "初級Ⅰ", done: doneN5, total: 25, actCls: JP_LEVEL_THEME.N5.lvlBtnAct },
        { code: "N4", scope: "jp_n4", jp: "初級Ⅱ", done: doneN4, total: 25, actCls: JP_LEVEL_THEME.N4.lvlBtnAct },
        { code: "N3", scope: "jp_n3", jp: "中級", done: doneN3, total: 20, actCls: JP_LEVEL_THEME.N3.lvlBtnAct },
        { code: "N2", scope: "jp_n2", jp: "準上級", done: doneN2, total: 20, actCls: JP_LEVEL_THEME.N2.lvlBtnAct },
        { code: "N1", scope: "jp_n1", jp: "最上級", done: doneN1, total: 21, actCls: JP_LEVEL_THEME.N1.lvlBtnAct }
      ];

      return (
        '<div class="space-y-5 view-animate">' +
          '<input id="jpLocalFolderInput" type="file" webkitdirectory multiple class="hidden" onchange="App.handleJpLocalFolderFiles(this.files)" />' +

          '<!-- 1. SENSEI STUDIO JAPANESE N5–N1 COMMAND HEADER -->' +
          '<section class="academic-card overflow-hidden border-slate-200/90">' +
            '<div class="' + th.heroGrad + ' jp-hero-pattern text-white p-4 sm:p-6 relative overflow-hidden">' +
              '<div class="absolute -right-12 -top-12 w-60 h-60 rounded-full ' + th.heroGlow + ' blur-3xl pointer-events-none"></div>' +
              '<div class="relative z-10 space-y-4">' +
                '<!-- Top 5-Level Segmented Bar & Cloud Sync Indicator -->' +
                '<div class="flex flex-wrap items-center justify-between gap-2.5 pb-3.5 border-b border-white/10">' +
                  '<div class="inline-flex flex-wrap items-center rounded-2xl bg-black/35 border border-white/15 p-1 gap-1">' +
                    levelPills.map(function (lp) {
                      var isAct = lvl === lp.code;
                      var lvlUnlocked = !selfRef.hasKeyScope || selfRef.hasKeyScope(lp.scope);
                      return (
                        '<button type="button" onclick="App.switchJpLevel(\'' + lp.code + '\')" class="px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 ' + (isAct ? lp.actCls : "text-slate-300 hover:text-white hover:bg-white/5") + '">' +
                          '<span class="font-mono">' + lp.code + '</span>' +
                          '<span lang="ja" class="hidden md:inline text-[10px] font-jp opacity-85">' + lp.jp + '</span>' +
                          '<span class="px-1.5 py-0.2 rounded-md text-[10px] font-mono ' + (isAct ? "bg-black/25 text-white" : (lvlUnlocked ? "bg-white/10 text-slate-300" : "bg-amber-400/20 text-amber-300")) + '">' + (lvlUnlocked ? (lp.done + '/' + lp.total) : "🔒Key") + '</span>' +
                        '</button>'
                      );
                    }).join("") +
                  '</div>' +

                  '<div class="flex flex-wrap items-center gap-2">' +
                    (authUser ? (
                      '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-semibold text-emerald-200" title="Tiến độ bài học, Kanji và điểm thi JLPT được lưu tự động vào tài khoản">' +
                        '<i class="fa-solid fa-cloud-arrow-up text-emerald-300 text-[10px]"></i>' +
                        '<span class="truncate max-w-[180px]">Đã lưu đám mây: ' + escJp(authUser.fullName || authUser.email) + '</span>' +
                      '</span>'
                    ) : "") +
                    '<button type="button" onclick="App.toggleJpRomaji()" class="px-2.5 py-1 rounded-full border text-[11px] font-extrabold transition ' + (this.state.jpShowRomaji ? "bg-amber-400 border-amber-300 text-slate-950" : "bg-white/10 hover:bg-white/20 border-white/15 text-slate-200") + '" title="Bật Romaji khi mới làm quen; tắt đi khi muốn rèn phản xạ đọc mặt chữ Nhật thuần túy">' +
                      '<span>あ/A Romaji: ' + (this.state.jpShowRomaji ? "BẬT" : "TẮT") + '</span>' +
                    '</button>' +
                  '</div>' +
                '</div>' +

                '<!-- Middle Sensei Title, Quick Resume & Mastery Ring -->' +
                '<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">' +
                  '<div class="space-y-1.5 max-w-2xl">' +
                    '<div class="flex flex-wrap items-center gap-2">' +
                      '<span lang="ja" class="jp-hanko-seal px-2 py-0.5 text-[10.5px] bg-white/10 text-amber-300 border-amber-300/60">日本語能力試験</span>' +
                      '<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full ' + th.heroBadge + ' border text-[11px] font-extrabold">' +
                        '<span>JLPT ' + lvl + ' (' + th.jpRank + ') • ' + th.viRank + '</span>' +
                      '</span>' +
                    '</div>' +
                    '<h1 class="text-lg sm:text-2xl font-display font-extrabold tracking-tight text-white leading-snug">' + escJp(jp.title) + '</h1>' +
                    '<p class="text-[11.5px] text-slate-300 flex flex-wrap items-center gap-x-3 gap-y-1">' +
                      '<span><i class="fa-solid fa-volume-high text-amber-300 mr-1"></i>Phát âm chuẩn Tokyo (ja-JP)</span>' +
                      '<span><i class="fa-solid fa-microphone text-rose-300 mr-1"></i>AI chấm phát âm Shadowing</span>' +
                      '<span><i class="fa-solid fa-rotate text-emerald-300 mr-1"></i>Tự động gom lỗi vào Sổ tay câu sai</span>' +
                    '</p>' +
                  '</div>' +

                  '<div class="flex flex-wrap items-center gap-2.5 shrink-0">' +
                    '<button type="button" onclick="App.resumeNextJpLesson()" class="px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-100 text-slate-950 text-xs font-display font-extrabold shadow-md transition inline-flex items-center gap-2">' +
                      '<i class="fa-solid fa-play text-[10px]"></i>' +
                      '<span>Học tiếp ' + escJp(nextRecLabel) + '</span>' +
                    '</button>' +

                    '<button type="button" onclick="App.openJpAiSpeaking(' + (this.state.activeJpLesson || 1) + ', \'CHAT\')" class="px-3.5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-500 border border-rose-400/50 text-white text-xs font-display font-extrabold shadow-md transition inline-flex items-center gap-2">' +
                      '<i class="fa-solid fa-microphone-lines text-[11px]"></i>' +
                      '<span>Luyện nói AI</span>' +
                      '<span class="px-1.5 py-0.2 rounded bg-amber-300 text-slate-950 text-[9.5px] font-mono font-black">' + ((this.hasKeyScope && this.hasKeyScope("ai_jp")) ? "✓KEY" : "KEY") + '</span>' +
                    '</button>' +

                    '<div class="flex items-center gap-2.5 px-3.5 py-1.5 rounded-2xl bg-black/25 border border-white/15">' +
                      '<div class="relative w-11 h-11 flex items-center justify-center shrink-0">' +
                        '<svg class="w-11 h-11 -rotate-90" viewBox="0 0 52 52">' +
                          '<circle cx="26" cy="26" r="' + ringR + '" stroke="rgba(255,255,255,0.14)" stroke-width="4.5" fill="none"></circle>' +
                          '<circle cx="26" cy="26" r="' + ringR + '" stroke="' + th.ringStroke + '" stroke-width="4.5" stroke-linecap="round" fill="none" stroke-dasharray="' + ringC.toFixed(1) + '" stroke-dashoffset="' + ringOff.toFixed(1) + '"></circle>' +
                        '</svg>' +
                        '<span class="absolute font-mono font-extrabold text-[10.5px] ' + th.textLight + '">' + pctLevel + '%</span>' +
                      '</div>' +
                      '<div>' +
                        '<span class="text-xs font-display font-extrabold text-white block">' + doneLessons + '/' + totalLessonsInLevel + (isChap ? ' Chương ' : ' Bài ') + lvl + '</span>' +
                        '<span class="text-[10.5px] ' + th.textLight + ' font-semibold block">' + masteredKanjiCount + '/' + totalKanjiCount + ' Chữ Hán</span>' +
                      '</div>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<!-- 6 Pedagogical Pillar Dock -->' +
            '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 bg-white">' +
              pillarTabs.map((t) => {
                var act = !t.isAiLink && sec === t.id;
                var clickExpr = t.isAiLink
                  ? ("App.openJpAiSpeaking(" + (this.state.activeJpLesson || 1) + ", 'CHAT')")
                  : ("App.switchJpSection('" + t.id + "')");
                return (
                  '<button type="button" onclick="' + clickExpr + '" class="p-3.5 sm:p-4 text-left transition relative space-y-1 ' + (t.spanCls || "") + ' ' + (act ? th.tabActBg : (t.isAiLink ? "bg-rose-50/35 hover:bg-rose-50/80" : "hover:bg-slate-50")) + '">' +
                    (act ? '<span class="absolute inset-x-0 bottom-0 h-[3px] ' + th.tabActBar + '"></span>' : "") +
                    '<div class="flex items-center justify-between gap-1.5">' +
                      '<span lang="ja" class="px-1.5 py-0.5 rounded text-[10px] font-jp font-black ' + (t.isAiLink ? "bg-rose-600 text-white" : (act ? th.badgeSolid : "bg-slate-100 text-slate-600")) + '">' + t.jpTag + '</span>' +
                      '<span class="text-[10px] font-mono font-extrabold truncate ' + (t.isAiLink ? "text-rose-700" : (act ? th.textStrong : "text-slate-400")) + '">' + t.badge + '</span>' +
                    '</div>' +
                    '<span class="text-xs sm:text-[13px] font-display font-extrabold text-slate-900 block truncate">' + t.title + '</span>' +
                    '<span class="text-[11px] text-slate-500 block truncate">' + t.desc + '</span>' +
                  '</button>'
                );
              }).join("") +
            '</div>' +
          '</section>' +

          (sec === "kana" ? (isN1 ? this.renderJpN1MasteryHub() : (isN2 ? this.renderJpN2MasteryHub() : (isN3 ? this.renderJpN3MasteryHub() : (isN4 ? this.renderJpN4FoundationHub() : this.renderJpKanaDojo())))) : "") +
          (sec === "lessons" ? this.renderJpLessonsWorkspace() : "") +
          (sec === "kanji" ? this.renderJpKanjiWorkspace() : "") +
          (sec === "jlpt" ? this.renderJpMockExamWorkspace() : "") +
          (sec === "library" ? this.renderJpLibrary() : "") +
        '</div>'
      );
    }
  });
})();
