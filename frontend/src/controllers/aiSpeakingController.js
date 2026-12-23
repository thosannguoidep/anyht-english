(function () {
  "use strict";

  var EN_STATS_BASE_KEY = "anyht_ai_speaking_day_stats_v2";
  var JP_STATS_BASE_KEY = "anyht_ai_jp_speaking_stats_v1";

  var EN_SCENARIOS = {
    roadmap_day: {
      id: "roadmap_day",
      name: "Emma",
      role: "Gia sư 48 Ngày",
      avatar: "fa-graduation-cap",
      badge: "Theo bài học",
      title: "Thực hành Giao tiếp theo Ngày học"
    },
    daily: {
      id: "daily",
      name: "Emma",
      role: "Bạn bản xứ",
      avatar: "fa-mug-hot",
      badge: "Đời thường",
      title: "Trò chuyện Cà phê Đời thường",
      greeting: "Hey! Good to see you! How's your day going so far—anything fun or busy happening?",
      greetingVi: "Chào bạn! Rất vui được gặp bạn! Hôm nay của bạn thế nào rồi—có chuyện gì vui hay bận rộn không?",
      starters: [
        "Pretty good! I spent most of my evening practicing my English.",
        "Honestly, I'm a little tired today because I had a busy schedule."
      ]
    },
    it_work: {
      id: "it_work",
      name: "Alex",
      role: "Đồng nghiệp IT",
      avatar: "fa-laptop-code",
      badge: "Công sở",
      title: "Giao tiếp Công sở & Dự án CNTT",
      greeting: "Hey! Quick sync before standup—what feature or lesson are you focusing on right now?",
      greetingVi: "Chào bạn! Trao đổi nhanh trước giờ họp nhé—hiện bạn đang tập trung làm tính năng hay bài học nào thế?",
      starters: [
        "Right now I'm redesigning the user interface to make it cleaner and more intuitive.",
        "I'm working on optimizing our frontend components and fixing layout bugs."
      ]
    },
    interview: {
      id: "interview",
      name: "Sarah",
      role: "Nhà tuyển dụng",
      avatar: "fa-briefcase",
      badge: "Phỏng vấn",
      title: "Phỏng vấn Xin việc & Tự giới thiệu",
      greeting: "Hi there! Thanks for joining me today. Could you tell me a bit about yourself and a goal you're working toward?",
      greetingVi: "Chào bạn! Cảm ơn bạn đã tham gia hôm nay. Bạn có thể giới thiệu đôi nét về bản thân và mục tiêu bạn đang hướng tới không?",
      starters: [
        "Sure! I study Information Technology and practice English every day to work in an international team.",
        "Thanks for having me! I enjoy building web applications with clean user experiences."
      ]
    },
    travel: {
      id: "travel",
      name: "Liam",
      role: "Bạn du lịch",
      avatar: "fa-plane-departure",
      badge: "Du lịch",
      title: "Giao tiếp Du lịch, Hỏi đường & Mua sắm",
      greeting: "Welcome! Are you traveling solo on this trip, or exploring around with friends and family?",
      greetingVi: "Chào mừng bạn! Chuyến này bạn đi một mình hay khám phá cùng bạn bè, người thân?",
      starters: [
        "I'm traveling with my friends, and we're looking for great local food.",
        "It's my first time visiting here! Could you tell me how to get to the museum?"
      ]
    }
  };

  var JP_SCENARIOS = {
    jp_lesson: {
      id: "jp_lesson",
      name: "遥先生 (Haruka)",
      role: "Gia sư JLPT N5–N1",
      avatar: "fa-torii-gate",
      badge: "Theo bài học",
      title: "Thực hành Kaiwa theo Bài / Chương JLPT"
    },
    jp_daily: {
      id: "jp_daily",
      name: "ゆき (Yuki)",
      role: "Bạn bản xứ Tokyo",
      avatar: "fa-mug-saucer",
      badge: "Đời thường",
      title: "Kaiwa Đời thường, Konbini & Quán ăn",
      greeting: "こんにちは！今日はどんな一日でしたか？何か楽しいことがありましたか？",
      greetingReading: "こんにちは！きょうは どんな いちにち でしたか？なにか たのしい ことが ありましたか？",
      greetingVi: "Xin chào! Hôm nay của bạn là một ngày thế nào? Có chuyện gì vui không?",
      starters: [
        "今日はとてもいい一日でした。毎日少しずつ日本語を勉強しています。",
        "今日は少し忙しかったですが、今リラックスしています。"
      ],
      startersReading: [
        "きょうは とても いい いちにち でした。まいにち すこしずつ にほんごを べんきょうして います。",
        "きょうは すこし いそがしかった ですが、いま リラックスして います。"
      ]
    },
    jp_work: {
      id: "jp_work",
      name: "健二先輩 (Kenji)",
      role: "Senpai Công ty Nhật",
      avatar: "fa-building-user",
      badge: "Công sở・敬語",
      title: "Giao tiếp Công sở Nhật Bản (Hō-Ren-Sō & Kính ngữ)",
      greeting: "お疲れ様です！現在のプロジェクトや勉強の進み具合はいかがでしょうか？",
      greetingReading: "おつかれさまです！げんざいの プロジェクトや べんきょうの すすみぐあいは いかが でしょうか？",
      greetingVi: "Cảm ơn bạn đã làm việc chăm chỉ! Tiến độ dự án hoặc việc học hiện tại của bạn đang diễn ra thế nào rồi?",
      starters: [
        "おかげさまで順調に進んでいます。今、新しい機能を開発しています。",
        "少し難しい問題がありますが、先輩に相談しながら頑張っています。"
      ],
      startersReading: [
        "おかげさまで じゅんちょうに すすんで います。いま、あたらしい きのうを かいはつして います。",
        "すこし むずかしい もんだいが ありますが、せんぱいに そうだんしながら がんばって います。"
      ]
    },
    jp_interview: {
      id: "jp_interview",
      name: "田中面接官",
      role: "Nhà tuyển dụng Nhật",
      avatar: "fa-user-tie",
      badge: "Phỏng vấn",
      title: "Phỏng vấn Du học, Kỹ sư IT & Doanh nghiệp Nhật",
      greeting: "本日は面接にお越しいただきありがとうございます。まず簡単に自己紹介と、日本語を勉強している理由を教えてください。",
      greetingReading: "ほんじつは めんせつに おこし いただき ありがとう ございます。まず かんたんに じこしょうかいと、にほんごを べんきょうして いる りゆうを おしえて ください。",
      greetingVi: "Cảm ơn bạn đã đến buổi phỏng vấn hôm nay. Trước tiên hãy giới thiệu ngắn gọn về bản thân và lý do bạn học tiếng Nhật nhé.",
      starters: [
        "はじめまして。将来日本のIT企業で働きたいと思って、毎日日本語を勉強しております。",
        "日本の文化と技術が大好きなので、JLPTの合格を目指して一生懸命勉強しています。"
      ],
      startersReading: [
        "はじめまして。しょうらい にほんの アイティーきぎょうで はたらきたいと おもって、まいにち にほんごを べんきょうして おります。",
        "にほんの ぶんかと ぎじゅつが だいすき なので、ジェイエルピーティーの ごうかくを めざして いっしょうけんめい べんきょうして います。"
      ]
    },
    jp_travel: {
      id: "jp_travel",
      name: "あおい (Aoi)",
      role: "Hướng dẫn viên Nhật",
      avatar: "fa-train-subway",
      badge: "Du lịch Nhật",
      title: "Du lịch Nhật Bản: Tàu Shinkansen, Hỏi đường & Mua sắm",
      greeting: "いらっしゃいませ！日本へようこそ。今回の旅行では、どの町や観光地へ行ってみたいですか？",
      greetingReading: "いらっしゃいませ！にほんへ ようこそ。こんかいの りょこうでは、どの まちや かんこうちへ いって みたい ですか？",
      greetingVi: "Xin kính chào quý khách! Chào mừng bạn đến Nhật Bản. Trong chuyến đi lần này, bạn muốn ghé thăm thành phố hay địa danh nào?",
      starters: [
        "東京と京都へ行ってみたいです。特に富士山を見て、本場のラーメンを食べたいです。",
        "新幹線に乗って大阪へ行きたいです。おすすめの場所はありますか？"
      ],
      startersReading: [
        "とうきょうと きょうとへ いって みたい です。とくに ふじさんを みて、ほんばの ラーメンを たべたい です。",
        "しんかんせんに のって おおさかへ いきたい です。おすすめの ばしょは ありますか？"
      ]
    }
  };

  var JP_LEVEL_META = {
    N5: { seal: "初級Ⅰ", range: "Bài 1–25", start: 1, end: 25, pillAct: "bg-rose-600 text-white border-rose-600", heroCls: "from-slate-950 via-rose-950 to-slate-900" },
    N4: { seal: "初級Ⅱ", range: "Bài 26–50", start: 26, end: 50, pillAct: "bg-indigo-600 text-white border-indigo-600", heroCls: "from-slate-950 via-indigo-950 to-slate-900" },
    N3: { seal: "中級", range: "Chương 1–20", start: 51, end: 70, pillAct: "bg-emerald-600 text-white border-emerald-600", heroCls: "from-slate-950 via-emerald-950 to-slate-900" },
    N2: { seal: "準上級", range: "Chương 1–20", start: 71, end: 90, pillAct: "bg-violet-600 text-white border-violet-600", heroCls: "from-slate-950 via-violet-950 to-slate-900" },
    N1: { seal: "最上級", range: "Chương 1–21", start: 91, end: 111, pillAct: "bg-amber-600 text-white border-amber-600", heroCls: "from-slate-950 via-amber-950 to-slate-900" }
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function cleanWordForSpeech(rawWord) {
    return String(rawWord || "")
      .replace(/\s*\([^)]*\)/g, "")
      .replace(/\s*\/.*$/, "")
      .trim();
  }

  function getJpDataByLevel(lvl) {
    if (lvl === "N1" && window.JapaneseN1Data) return window.JapaneseN1Data;
    if (lvl === "N2" && window.JapaneseN2Data) return window.JapaneseN2Data;
    if (lvl === "N3" && window.JapaneseN3Data) return window.JapaneseN3Data;
    if (lvl === "N4" && window.JapaneseN4Data) return window.JapaneseN4Data;
    return window.JapaneseN5Data || null;
  }

  function getLevelForJpLesson(lessonNum) {
    if (lessonNum >= 91) return "N1";
    if (lessonNum >= 71) return "N2";
    if (lessonNum >= 51) return "N3";
    if (lessonNum >= 26) return "N4";
    return "N5";
  }

  function formatJpUnitLabel(lessonNum, pad) {
    if (window.App && typeof window.App.getJpLessonLabel === "function") {
      return window.App.getJpLessonLabel(lessonNum, pad);
    }
    if (lessonNum >= 91) return "Chương " + (pad ? String(lessonNum - 90).padStart(2, "0") : (lessonNum - 90));
    if (lessonNum >= 71) return "Chương " + (pad ? String(lessonNum - 70).padStart(2, "0") : (lessonNum - 70));
    if (lessonNum >= 51) return "Chương " + (pad ? String(lessonNum - 50).padStart(2, "0") : (lessonNum - 50));
    return "Bài " + (pad ? String(lessonNum).padStart(2, "0") : lessonNum);
  }

  function findJpLessonObj(lessonNum) {
    if (window.App && typeof window.App.findJpLessonByNum === "function") {
      var found = window.App.findJpLessonByNum(lessonNum);
      if (found) return found;
    }
    var lvl = getLevelForJpLesson(lessonNum);
    var data = getJpDataByLevel(lvl);
    if (!data || !Array.isArray(data.lessons)) return null;
    return data.lessons.find(function (l) { return l.lesson === lessonNum; }) || data.lessons[0] || null;
  }

  function extractJpLessonSentences(lessonObj) {
    if (!lessonObj) return [];
    var out = [];
    var seen = {};
    (lessonObj.grammar || []).forEach(function (g) {
      (g.examples || []).forEach(function (ex) {
        var jp = String(ex.jp || "").trim();
        if (!jp || seen[jp]) return;
        seen[jp] = true;
        out.push({
          jp: jp,
          reading: String(ex.reading || jp).trim(),
          romaji: String(ex.romaji || "").trim(),
          vi: String(ex.vi || "").trim(),
          source: String(g.pattern || g.title || "例文 Ngữ pháp").trim()
        });
      });
    });
    if (lessonObj.dialogue && Array.isArray(lessonObj.dialogue.lines)) {
      lessonObj.dialogue.lines.forEach(function (ln) {
        var jp = String(ln.jp || "").trim();
        if (!jp || seen[jp] || jp.length > 90) return;
        seen[jp] = true;
        out.push({
          jp: jp,
          reading: String(ln.reading || jp).trim(),
          romaji: String(ln.romaji || "").trim(),
          vi: String(ln.vi || "").trim(),
          source: "会話・読解 (" + String(ln.speaker || "Mẫu câu") + ")"
        });
      });
    }
    return out.slice(0, 16);
  }

  function buildLocalJpGreeting(lessonObj) {
    if (!lessonObj) {
      return {
        greeting: JP_SCENARIOS.jp_daily.greeting,
        greetingReading: JP_SCENARIOS.jp_daily.greetingReading,
        greetingVi: JP_SCENARIOS.jp_daily.greetingVi,
        starters: JP_SCENARIOS.jp_daily.starters.slice(),
        startersReading: JP_SCENARIOS.jp_daily.startersReading.slice()
      };
    }
    var lvl = getLevelForJpLesson(lessonObj.lesson);
    var lbl = formatJpUnitLabel(lessonObj.lesson, false);
    var sents = extractJpLessonSentences(lessonObj);
    var s1 = sents[0] || {
      jp: "毎日日本語の単語と文法を練習しています。",
      reading: "まいにち にほんごの たんごと ぶんぽうを れんしゅうして います。"
    };
    var s2 = sents[1] || {
      jp: "この課の表現を使って、もっと自然に話したいです。",
      reading: "この かの ひょうげんを つかって、もっと しぜんに はなしたい です。"
    };
    return {
      greeting: "こんにちは！今日はJLPT " + lvl + "の「" + lbl + "」を一緒に声に出して練習しましょう。準備はいいですか？まず一文話してみてください！",
      greetingReading: "こんにちは！きょうは ジェイエルピーティー " + lvl + "の「" + lbl + "」を いっしょに こえに だして れんしゅう しましょう。じゅんびは いい ですか？まず いちぶん はなして みて ください！",
      greetingVi: "Xin chào! Hôm nay mình cùng luyện nói phản xạ JLPT " + lvl + " (" + lbl + ": " + (lessonObj.title || "") + ") nhé. Bạn sẵn sàng chưa? Hãy thử nói câu tiếng Nhật đầu tiên nào!",
      starters: [s1.jp, s2.jp],
      startersReading: [s1.reading || "", s2.reading || ""]
    };
  }

  function extractDaySentences(dayObj) {
    if (!dayObj) return [];
    var list = [];
    var seen = {};
    (dayObj.grammarSections || []).forEach(function (sec) {
      (sec.examples || []).forEach(function (rawEx) {
        String(rawEx || "").split("•").forEach(function (chunk) {
          var raw = chunk.trim();
          if (!raw) return;
          var viMatch = raw.match(/\(([^)]*[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ][^)]*)\)/i);
          var vi = viMatch ? viMatch[1].trim() : "";
          var en = raw
            .replace(/\([^)]*\)/g, "")
            .replace(/→.*$/, "")
            .replace(/=.*$/, "")
            .replace(/^[✓+\-–—\s]+/, "")
            .replace(/\s+/g, " ")
            .trim();
          var wc = en.split(" ").filter(Boolean).length;
          if (wc >= 3 && wc <= 22 && /[a-zA-Z]{2,}/.test(en) && !/[_]{2,}/.test(en)) {
            var key = en.toLowerCase();
            if (!seen[key]) {
              seen[key] = true;
              list.push({
                en: en,
                vi: vi || ("Mẫu câu thực hành • " + (sec.shortTab || sec.title || "Ngữ pháp")),
                source: sec.shortTab || sec.title || "Mẫu câu bài học"
              });
            }
          }
        });
      });
    });

    if (list.length < 4 && Array.isArray(dayObj.vocab)) {
      dayObj.vocab.slice(0, 5).forEach(function (v) {
        var w = cleanWordForSpeech(v.word);
        if (!w || w.length < 2) return;
        var sampleEn = w.split(" ").length >= 3 ? w : ("Let's practice using the word " + w + " in a clear sentence.");
        var key = sampleEn.toLowerCase();
        if (!seen[key]) {
          seen[key] = true;
          list.push({
            en: sampleEn,
            vi: "Từ khóa: " + v.word + " — " + (v.meaning || ""),
            source: v.group || "Từ vựng trọng tâm"
          });
        }
      });
    }
    return list.slice(0, 14);
  }

  function buildLocalDayGreeting(dayObj) {
    if (!dayObj) {
      return {
        greeting: EN_SCENARIOS.daily.greeting,
        greetingVi: EN_SCENARIOS.daily.greetingVi,
        starters: EN_SCENARIOS.daily.starters.slice()
      };
    }
    var d = dayObj.day;
    var cleanTitle = String(dayObj.title || "").replace(/^UNIT\s*\d+:\s*/i, "").trim();
    var sentences = extractDaySentences(dayObj);
    var s1 = sentences[0] ? sentences[0].en : "I practice English every day to become more confident.";
    var s2 = sentences[1] ? sentences[1].en : "Could you help me practice a few more sentences from today's unit?";

    var promptMap = {
      10: {
        en: "Hi! Today we're practicing Day 10 (Present Simple). What do you usually do every morning before school or work?",
        vi: "Chào bạn! Hôm nay mình thực hành Ngày 10 (Thì Hiện tại đơn). Mỗi sáng bạn thường làm gì trước giờ học hoặc đi làm?"
      },
      11: {
        en: "Hey! Let's use the Present Continuous (Day 11: am/is/are + V-ing). What are you doing right now, and how are you feeling?",
        vi: "Chào bạn! Mình luyện Thì Hiện tại tiếp diễn (Ngày 11: am/is/are + V-ing) nhé. Ngay lúc này bạn đang làm gì và cảm thấy thế nào?"
      },
      12: {
        en: "Hi there! Let's practice the Past Simple (Day 12). What did you do yesterday evening?",
        vi: "Chào bạn! Cùng luyện Thì Quá khứ đơn (Ngày 12) nhé. Tối hôm qua bạn đã làm những gì?"
      },
      13: {
        en: "Hey! For Day 13 (Past Simple Negative & Questions), tell me one thing you didn't do yesterday, and ask me a question with 'Did you...?'!",
        vi: "Chào bạn! Với Ngày 13 (Phủ định & Nghi vấn Quá khứ đơn), hãy kể 1 việc hôm qua bạn không làm và hỏi lại mình 1 câu bắt đầu bằng 'Did you...?' nhé!"
      },
      14: {
        en: "Hi! Let's practice Day 14 (Past Continuous: was/were + V-ing). What were you doing at 8:00 last night?",
        vi: "Chào bạn! Mình luyện Ngày 14 (Quá khứ tiếp diễn: was/were + V-ing) nhé. Lúc 8 giờ tối qua bạn đang làm gì?"
      },
      15: {
        en: "Hey! Let's use the Present Perfect (Day 15: have/has + V3). How long have you studied English, and what places have you visited?",
        vi: "Chào bạn! Cùng dùng Hiện tại hoàn thành (Ngày 15: have/has + V3) nhé. Bạn đã học tiếng Anh bao lâu rồi và đã từng đi những đâu?"
      },
      16: {
        en: "Hi! Let's talk about future plans with 'will' (Day 16). What will you do this weekend?",
        vi: "Chào bạn! Cùng nói về dự định tương lai với 'will' (Ngày 16) nhé. Cuối tuần này bạn sẽ làm gì?"
      },
      26: {
        en: "Hey! Let's practice First Conditional (Day 26). If you have free time this Sunday, where will you go?",
        vi: "Chào bạn! Mình luyện Câu điều kiện loại 1 (Ngày 26) nhé. Nếu Chủ nhật này rảnh, bạn sẽ đi đâu?"
      },
      27: {
        en: "Hi! Let's imagine with Second Conditional (Day 27). If you could travel anywhere right now, which country would you visit?",
        vi: "Chào bạn! Cùng tưởng tượng với Câu điều kiện loại 2 (Ngày 27) nhé. Nếu được bay tới bất kỳ đâu ngay lúc này, bạn sẽ chọn nước nào?"
      },
      37: {
        en: "Hello! Welcome to Day 37 Communication! Nice to meet you—what's the weather like in your city today?",
        vi: "Xin chào! Chào mừng đến bài Giao tiếp Ngày 37! Rất vui được gặp bạn—thời tiết ở chỗ bạn hôm nay thế nào?"
      },
      45: {
        en: "Hey! Welcome to Day 45 Daily Conversations! You did a great job reaching Phase 4—how about celebrating with a cup of coffee this weekend?",
        vi: "Chào bạn! Chào mừng đến bài Giao tiếp Ngày 45! Bạn giỏi lắm khi đi tới Chặng 4 rồi—cuối tuần này đi uống cà phê ăn mừng thì sao nhỉ?"
      },
      48: {
        en: "Welcome to Day 48 — Self-Introduction & Presentation! Please introduce yourself, your hometown, your hobbies, and your future goal!",
        vi: "Chào mừng đến Ngày 48 — Tự giới thiệu & Thuyết trình! Hãy tự tin giới thiệu tên, quê quán, sở thích và mục tiêu tương lai của bạn nhé!"
      }
    };

    if (promptMap[d]) {
      return {
        greeting: promptMap[d].en,
        greetingVi: promptMap[d].vi,
        starters: [s1, s2]
      };
    }

    return {
      greeting: "Welcome to Day " + d + " (" + cleanTitle + ")! Let's practice using today's vocabulary and sentence patterns in real speech. Ready to share your first sentence with me?",
      greetingVi: "Chào mừng bạn đến Ngày " + d + " (" + cleanTitle + ")! Mình cùng vận dụng từ vựng và cấu trúc của bài hôm nay vào hội thoại thực tế nhé. Bạn sẵn sàng nói câu đầu tiên chưa?",
      starters: [s1, s2]
    };
  }

  var Coach = {
    lang: "en", // "en" | "ja"
    mode: "DRILL", // "DRILL" | "ROLEPLAY" | "CHAT"
    selectedDay: 1,
    selectedJpLevel: "N5",
    selectedJpLesson: 1,
    jpShowFurigana: true,
    drillCategory: "VOCAB", // "VOCAB" | "SENTENCE"
    drillIndex: 0,
    drillResult: null,
    isDrillListening: false,
    lastAudioBlobUrl: "",
    mediaRecorder: null,
    mediaStream: null,
    audioChunks: [],

    // English Roleplay & Chat state
    roleplayMessages: [],
    roleplayUsedWords: {},
    roleplayTurnCount: 0,
    roleplayTargetTurns: 4,
    scenarioId: "roadmap_day",
    messages: [],

    // Japanese Roleplay & Chat state
    jpRoleplayMessages: [],
    jpRoleplayUsedWords: {},
    jpRoleplayTurnCount: 0,
    jpScenarioId: "jp_lesson",
    jpMessages: [],
    showJpLessonPickerModal: false,
    jpPickerTabLevel: "N5",

    // Admin Key API Gate state (for Japanese AI Speaking)
    jpKeyInput: "",
    jpKeyError: "",
    jpKeySubmitting: false,

    // Shared Audio / LLM state
    isRecording: false,
    isAiSpeaking: false,
    handsFreeCall: false,
    isLoading: false,
    autoSendOnPause: true,
    voiceSpeed: 0.95,
    showSubtitles: true,
    showKeyModal: false,
    showDayPickerModal: false,
    hasCustomKey: false,
    activeEngineLabel: "Smart Tutor AI",
    liveTranscript: "",
    finalBuffer: "",
    pauseTimer: null,
    recognition: null,
    errorBanner: "",
    delegatedHost: null,
    dayStats: {},
    jpLessonStats: {},

    init: function () {
      var self = this;
      this.loadStats();

      if (localStorage.getItem("anyht_ai_api_key")) {
        this.hasCustomKey = true;
        this.activeEngineLabel = "Gemini / Groq LLM";
      }

      if (typeof fetch === "function") {
        fetch("/api/ai/status", { credentials: "same-origin" })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (d) {
            if (d && d.hasCustomKey) {
              self.hasCustomKey = true;
              self.activeEngineLabel = d.provider === "GROQ" ? "Groq Llama-3.3 AI" : "Google Gemini AI";
              if (window.App && window.App.state.activeTab === "ai_speaking") {
                self.render();
              }
            }
          })
          .catch(function () {});
      }

      var initialDay = (window.App && window.App.state && window.App.state.activeRoadmapDay) || 1;
      this.syncDay(initialDay, false);

      var initialJpLesson = (window.App && window.App.state && window.App.state.activeJpLesson) || 1;
      this.syncJpLesson(initialJpLesson, false);
    },

    getScopedKey: function (base) {
      if (window.App && typeof window.App.getScopedStudyKey === "function") {
        return window.App.getScopedStudyKey(base);
      }
      var u = window.AuthSystem && window.AuthSystem.currentUser;
      return u && u.id ? (base + "_" + u.id) : "";
    },

    hasEnglishKeyAccess: function () {
      if (window.App && typeof window.App.hasKeyScope === "function") {
        return window.App.hasKeyScope("ai_en");
      }
      var u = window.AuthSystem && window.AuthSystem.currentUser;
      return Boolean(u && u.role === "ADMIN");
    },

    hasJapaneseKeyAccess: function () {
      if (window.App && typeof window.App.hasKeyScope === "function") {
        return window.App.hasKeyScope("ai_jp");
      }
      var u = window.AuthSystem && window.AuthSystem.currentUser;
      return Boolean(u && u.role === "ADMIN");
    },

    getActiveAdminKeyLabel: function () {
      var u = (window.App && typeof window.App.getAuthenticatedUser === "function" && window.App.getAuthenticatedUser()) ||
        (window.AuthSystem && window.AuthSystem.currentUser);
      if (!u) return "";
      if (u.activatedKey) return u.activatedKey;
      if (u.role === "ADMIN") return "ADMIN-MASTER-KEY";
      return "";
    },

    onAuthChanged: function () {
      this.stopAudioAndMic();
      this.jpKeyError = "";
      this.jpKeySubmitting = false;
      this.loadStats();
    },

    loadStats: function () {
      var enKey = this.getScopedKey(EN_STATS_BASE_KEY) || EN_STATS_BASE_KEY;
      var jpKey = this.getScopedKey(JP_STATS_BASE_KEY);
      try {
        var rawEn = localStorage.getItem(enKey);
        this.dayStats = rawEn ? (JSON.parse(rawEn) || {}) : {};
      } catch (e) {
        this.dayStats = {};
      }
      try {
        var rawJp = jpKey ? localStorage.getItem(jpKey) : null;
        this.jpLessonStats = rawJp ? (JSON.parse(rawJp) || {}) : {};
      } catch (e2) {
        this.jpLessonStats = {};
      }
    },

    saveStats: function () {
      var enKey = this.getScopedKey(EN_STATS_BASE_KEY);
      var jpKey = this.getScopedKey(JP_STATS_BASE_KEY);
      if (enKey) {
        try { localStorage.setItem(enKey, JSON.stringify(this.dayStats || {})); } catch (e) {}
      }
      if (jpKey) {
        try { localStorage.setItem(jpKey, JSON.stringify(this.jpLessonStats || {})); } catch (e2) {}
      }
    },

    getDayStat: function (dayNum) {
      var k = String(dayNum || this.selectedDay || 1);
      if (!this.dayStats[k]) {
        this.dayStats[k] = { practicedItems: {}, bestScore: 0, roleplayDone: false, turnsSpoken: 0 };
      }
      return this.dayStats[k];
    },

    getJpLessonStat: function (lessonNum) {
      var k = String(lessonNum || this.selectedJpLesson || 1);
      if (!this.jpLessonStats[k]) {
        this.jpLessonStats[k] = { practicedItems: {}, bestScore: 0, roleplayDone: false, turnsSpoken: 0 };
      }
      return this.jpLessonStats[k];
    },

    getJpLessonSummary: function (lessonNum) {
      var st = (this.jpLessonStats || {})[String(lessonNum)] || { practicedItems: {}, bestScore: 0, roleplayDone: false, turnsSpoken: 0 };
      return {
        practicedCount: Object.keys(st.practicedItems || {}).length,
        bestScore: st.bestScore || 0,
        roleplayDone: Boolean(st.roleplayDone),
        turnsSpoken: st.turnsSpoken || 0
      };
    },

    getDaySummaryForRoadmap: function (dayNum) {
      var st = (this.dayStats || {})[String(dayNum)] || { practicedItems: {}, bestScore: 0, roleplayDone: false, turnsSpoken: 0 };
      var count = Object.keys(st.practicedItems || {}).length;
      return {
        practicedCount: count,
        bestScore: st.bestScore || 0,
        roleplayDone: Boolean(st.roleplayDone),
        turnsSpoken: st.turnsSpoken || 0
      };
    },

    getCurrentDayObj: function () {
      var rm = window.Roadmap48Data;
      if (!rm || !Array.isArray(rm.days)) return null;
      return rm.days.find(function (d) { return d.day === Coach.selectedDay; }) || rm.days[0];
    },

    getCurrentJpLessonObj: function () {
      return findJpLessonObj(this.selectedJpLesson);
    },

    buildDayContextPayload: function () {
      var dayObj = this.getCurrentDayObj();
      if (!dayObj) return null;
      var targetVocab = (dayObj.vocab || []).slice(0, 12).map(function (v) {
        return cleanWordForSpeech(v.word);
      }).filter(Boolean);
      var sentences = extractDaySentences(dayObj).slice(0, 4).map(function (s) { return s.en; });
      return {
        day: dayObj.day,
        title: String(dayObj.title || ""),
        formula: String(dayObj.formula || ""),
        theory: String(dayObj.theory || ""),
        targetVocab: targetVocab,
        sampleSentences: sentences
      };
    },

    buildJpContextPayload: function () {
      var lObj = this.getCurrentJpLessonObj();
      if (!lObj) {
        return {
          level: this.selectedJpLevel || "N5",
          lesson: this.selectedJpLesson || 1,
          lessonLabel: formatJpUnitLabel(this.selectedJpLesson || 1, false),
          title: "",
          grammarPatterns: [],
          targetVocab: [],
          sampleSentences: []
        };
      }
      var lvl = getLevelForJpLesson(lObj.lesson);
      var targetVocab = (lObj.vocab || []).slice(0, 12).map(function (v) {
        return String(v.kanji || v.kana || "").trim();
      }).filter(Boolean);
      var grammarPatterns = (lObj.grammar || []).slice(0, 6).map(function (g) {
        return String(g.pattern || g.title || "").trim();
      }).filter(Boolean);
      var sampleSentences = extractJpLessonSentences(lObj).slice(0, 4).map(function (s) {
        return { jp: s.jp, reading: s.reading };
      });
      return {
        level: lvl,
        lesson: lObj.lesson,
        lessonLabel: formatJpUnitLabel(lObj.lesson, false),
        title: String(lObj.title || ""),
        grammarPatterns: grammarPatterns,
        targetVocab: targetVocab,
        sampleSentences: sampleSentences
      };
    },

    setLanguage: function (targetLang) {
      var next = targetLang === "ja" ? "ja" : "en";
      this._userPinnedLang = true;
      if (this.lang === next) return;
      this.handsFreeCall = false;
      this.stopAudioAndMic();
      this.lang = next;
      this.drillIndex = 0;
      this.drillResult = null;
      this.errorBanner = "";
      this.clearRecordedBlob();
      if (next === "ja") {
        if (window.App && window.App.state && window.App.state.activeJpLesson && !this._userPinnedJpLesson) {
          this.syncJpLesson(window.App.state.activeJpLesson, false);
        } else if (!this.jpMessages.length) {
          this.resetJpMessages(this.jpScenarioId);
        }
      }
      this.render();
    },

    syncDay: function (dayNum, shouldSpeak) {
      var d = Math.max(1, Math.min(48, parseInt(dayNum, 10) || 1));
      this.selectedDay = d;
      if (this.lang === "en") {
        this.drillIndex = 0;
        this.drillResult = null;
        this.clearRecordedBlob();
      }
      this.resetRoleplayForDay();
      if (this.scenarioId === "roadmap_day" || !this.messages.length) {
        this.resetMessages(this.scenarioId);
        if (shouldSpeak && this.lang === "en" && this.mode === "CHAT") {
          var firstMsg = this.messages[0];
          if (firstMsg) this.speak(firstMsg.text);
        }
      }
    },

    syncJpLesson: function (lessonNum, shouldSpeak) {
      var l = Math.max(1, Math.min(111, parseInt(lessonNum, 10) || 1));
      this.selectedJpLesson = l;
      this.selectedJpLevel = getLevelForJpLesson(l);
      this.jpPickerTabLevel = this.selectedJpLevel;
      if (this.lang === "ja") {
        this.drillIndex = 0;
        this.drillResult = null;
        this.clearRecordedBlob();
      }
      this.resetJpRoleplayForLesson();
      if (this.jpScenarioId === "jp_lesson" || !this.jpMessages.length) {
        this.resetJpMessages(this.jpScenarioId);
        if (shouldSpeak && this.lang === "ja" && this.mode === "CHAT" && this.hasJapaneseKeyAccess()) {
          var firstMsg = this.jpMessages[0];
          if (firstMsg) this.speak(firstMsg.reading || firstMsg.text);
        }
      }
    },

    openForRoadmapDay: function (dayNum, targetMode) {
      this._userPinnedDay = true;
      this.handsFreeCall = false;
      this.stopAudioAndMic();
      this.lang = "en";
      this.mode = targetMode || "DRILL";
      this.scenarioId = "roadmap_day";
      this.syncDay(dayNum || (window.App && window.App.state.activeRoadmapDay) || 1, false);
      if (window.App && typeof window.App.switchTab === "function") {
        window.App.switchTab("ai_speaking");
      }
    },

    openForJapaneseLesson: function (lessonNum, levelOverride, targetMode) {
      this._userPinnedJpLesson = true;
      this.handsFreeCall = false;
      this.stopAudioAndMic();
      this.lang = "ja";
      this.mode = targetMode || "CHAT";
      this.jpScenarioId = "jp_lesson";
      var targetLesson = parseInt(lessonNum, 10);
      if (!targetLesson && levelOverride && JP_LEVEL_META[levelOverride]) {
        targetLesson = JP_LEVEL_META[levelOverride].start;
      }
      if (!targetLesson) {
        targetLesson = (window.App && window.App.state && window.App.state.activeJpLesson) || 1;
      }
      this.syncJpLesson(targetLesson, false);
      if (window.App && typeof window.App.switchTab === "function") {
        window.App.switchTab("ai_speaking");
      }
    },

    resetRoleplayForDay: function () {
      var dayObj = this.getCurrentDayObj();
      var starter = buildLocalDayGreeting(dayObj);
      this.roleplayUsedWords = {};
      this.roleplayTurnCount = 0;
      this.roleplayMessages = [
        {
          id: "rp-welcome-" + Date.now(),
          role: "ai",
          text: starter.greeting,
          textVi: starter.greetingVi,
          showVi: true,
          starters: starter.starters
        }
      ];
    },

    resetJpRoleplayForLesson: function () {
      var lObj = this.getCurrentJpLessonObj();
      var starter = buildLocalJpGreeting(lObj);
      this.jpRoleplayUsedWords = {};
      this.jpRoleplayTurnCount = 0;
      this.jpRoleplayMessages = [
        {
          id: "jprp-welcome-" + Date.now(),
          role: "ai",
          text: starter.greeting,
          reading: starter.greetingReading,
          textVi: starter.greetingVi,
          showVi: true,
          starters: starter.starters,
          startersReading: starter.startersReading || []
        }
      ];
    },

    resetMessages: function (id) {
      this.scenarioId = id || "roadmap_day";
      this.errorBanner = "";
      if (this.scenarioId === "roadmap_day") {
        var dayStarter = buildLocalDayGreeting(this.getCurrentDayObj());
        this.messages = [
          {
            id: "welcome-" + Date.now(),
            role: "ai",
            text: dayStarter.greeting,
            textVi: dayStarter.greetingVi,
            showVi: false,
            starters: dayStarter.starters.slice()
          }
        ];
        return;
      }
      var sc = EN_SCENARIOS[this.scenarioId] || EN_SCENARIOS.daily;
      this.messages = [
        {
          id: "welcome-" + Date.now(),
          role: "ai",
          text: sc.greeting,
          textVi: sc.greetingVi,
          showVi: false,
          starters: (sc.starters || []).slice()
        }
      ];
    },

    resetJpMessages: function (id) {
      this.jpScenarioId = id || "jp_lesson";
      this.errorBanner = "";
      if (this.jpScenarioId === "jp_lesson") {
        var lStarter = buildLocalJpGreeting(this.getCurrentJpLessonObj());
        this.jpMessages = [
          {
            id: "jp-welcome-" + Date.now(),
            role: "ai",
            text: lStarter.greeting,
            reading: lStarter.greetingReading,
            textVi: lStarter.greetingVi,
            showVi: false,
            starters: lStarter.starters.slice(),
            startersReading: (lStarter.startersReading || []).slice()
          }
        ];
        return;
      }
      var sc = JP_SCENARIOS[this.jpScenarioId] || JP_SCENARIOS.jp_daily;
      this.jpMessages = [
        {
          id: "jp-welcome-" + Date.now(),
          role: "ai",
          text: sc.greeting,
          reading: sc.greetingReading || "",
          textVi: sc.greetingVi,
          showVi: false,
          starters: (sc.starters || []).slice(),
          startersReading: (sc.startersReading || []).slice()
        }
      ];
    },

    openPanel: function () {
      if (this.lang === "en" && window.App && window.App.state && window.App.state.activeRoadmapDay) {
        if (!this.messages || this.messages.length <= 1) {
          this.syncDay(window.App.state.activeRoadmapDay, false);
        }
      }
      if (window.App && typeof window.App.switchTab === "function") {
        window.App.switchTab("ai_speaking");
      }
    },

    closePanel: function () {
      this.handsFreeCall = false;
      this.stopAudioAndMic();
      if (window.App && typeof window.App.switchTab === "function") {
        window.App.switchTab("dashboard");
      }
    },

    mountIntoMain: function (mainEl) {
      if (!mainEl) return;
      this.loadStats();
      if (!this._userPinnedLang && this.lang === "en" && !this.hasEnglishKeyAccess() && this.hasJapaneseKeyAccess()) {
        this.lang = "ja";
      }
      if (this.lang === "en" && !this._userPinnedDay && window.App && window.App.state && window.App.state.activeRoadmapDay) {
        if (this.selectedDay !== window.App.state.activeRoadmapDay && this.messages.length <= 1 && this.roleplayTurnCount === 0) {
          this.syncDay(window.App.state.activeRoadmapDay, false);
        }
      }
      if (this.lang === "ja" && !this._userPinnedJpLesson && window.App && window.App.state && window.App.state.activeJpLesson) {
        if (this.selectedJpLesson !== window.App.state.activeJpLesson && this.jpMessages.length <= 1 && this.jpRoleplayTurnCount === 0) {
          this.syncJpLesson(window.App.state.activeJpLesson, false);
        }
      }
      this.bindDelegatedEvents(mainEl);
      this.render();
    },

    clearRecordedBlob: function () {
      if (this.lastAudioBlobUrl && typeof URL !== "undefined" && URL.revokeObjectURL) {
        try { URL.revokeObjectURL(this.lastAudioBlobUrl); } catch (e) {}
      }
      this.lastAudioBlobUrl = "";
    },

    startVoiceBlobCapture: function () {
      var self = this;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
        return;
      }
      this.stopVoiceBlobCapture();
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then(function (stream) {
          if (!self.isDrillListening) {
            stream.getTracks().forEach(function (t) { t.stop(); });
            return;
          }
          self.mediaStream = stream;
          self.audioChunks = [];
          var rec = new MediaRecorder(stream);
          self.mediaRecorder = rec;
          rec.ondataavailable = function (ev) {
            if (ev.data && ev.data.size > 0) self.audioChunks.push(ev.data);
          };
          rec.onstop = function () {
            if (self.audioChunks.length > 0 && typeof Blob !== "undefined" && typeof URL !== "undefined") {
              self.clearRecordedBlob();
              var blob = new Blob(self.audioChunks, { type: rec.mimeType || "audio/webm" });
              self.lastAudioBlobUrl = URL.createObjectURL(blob);
              self.render();
            }
            if (self.mediaStream) {
              self.mediaStream.getTracks().forEach(function (t) { t.stop(); });
              self.mediaStream = null;
            }
          };
          rec.start();
        })
        .catch(function () {});
    },

    stopVoiceBlobCapture: function () {
      if (this.mediaRecorder && this.mediaRecorder.state !== "inactive") {
        try { this.mediaRecorder.stop(); } catch (e) {}
      }
      this.mediaRecorder = null;
      if (this.mediaStream) {
        try { this.mediaStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
        this.mediaStream = null;
      }
    },

    playSelfRecording: function () {
      if (!this.lastAudioBlobUrl) return;
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      try {
        var audio = new Audio(this.lastAudioBlobUrl);
        audio.play();
      } catch (e) {}
    },

    getDrillDeck: function () {
      if (this.lang === "ja") {
        var lObj = this.getCurrentJpLessonObj();
        if (!lObj) return [];
        var lvl = getLevelForJpLesson(lObj.lesson);
        var unitLbl = formatJpUnitLabel(lObj.lesson, false);
        if (this.drillCategory === "SENTENCE") {
          return extractJpLessonSentences(lObj).map(function (s, idx) {
            return {
              key: "jpl" + lObj.lesson + "-s-" + idx,
              type: "SENTENCE",
              target: s.jp,
              displayWord: s.jp,
              reading: s.reading || s.jp,
              ipa: s.romaji || s.source,
              meaning: s.vi,
              badge: "例文・会話 • JLPT " + lvl + " (" + unitLbl + ")"
            };
          });
        }
        return (lObj.vocab || []).map(function (v, idx) {
          var primary = String(v.kanji || v.kana || "").trim();
          var kana = String(v.kana || primary).trim();
          return {
            key: "jpl" + lObj.lesson + "-v-" + idx,
            type: "VOCAB",
            target: primary,
            displayWord: primary,
            reading: kana,
            hanViet: v.hanViet || "",
            ipa: v.romaji || "",
            meaning: v.meaning || "",
            badge: "単語 Từ vựng • JLPT " + lvl + " (" + unitLbl + ")"
          };
        });
      }

      var dayObj = this.getCurrentDayObj();
      if (!dayObj) return [];
      if (this.drillCategory === "SENTENCE") {
        var sents = extractDaySentences(dayObj);
        return sents.map(function (s, idx) {
          return {
            key: "d" + dayObj.day + "-s-" + idx,
            type: "SENTENCE",
            target: s.en,
            ipa: s.source,
            meaning: s.vi,
            badge: "Mẫu câu thực chiến • Ngày " + dayObj.day
          };
        });
      }
      return (dayObj.vocab || []).map(function (v, idx) {
        return {
          key: "d" + dayObj.day + "-v-" + (v.id || idx),
          type: "VOCAB",
          target: cleanWordForSpeech(v.word),
          displayWord: v.word,
          ipa: v.ipa || "",
          meaning: v.meaning || "",
          badge: v.group || ("Từ vựng Ngày " + dayObj.day)
        };
      });
    },

    startDrillPronunciation: function () {
      var self = this;
      var deck = this.getDrillDeck();
      var item = deck[this.drillIndex];
      if (!item) return;

      if (this.isDrillListening) {
        this.stopAudioAndMic();
        this.render();
        return;
      }

      if (!window.AudioEngine) return;
      if (window.speechSynthesis) window.speechSynthesis.cancel();

      this.isDrillListening = true;
      this.drillResult = null;
      this.render();
      this.startVoiceBlobCapture();

      var isJa = this.lang === "ja";
      var listenFn = isJa ? window.AudioEngine.listenJapanese : window.AudioEngine.startListening;
      if (typeof listenFn !== "function") return;

      listenFn.call(window.AudioEngine, {
        onStart: function () {
          self.isDrillListening = true;
          self.render();
        },
        onResult: function (transcript) {
          self.isDrillListening = false;
          self.stopVoiceBlobCapture();
          var graded = isJa
            ? window.AudioEngine.gradeJapanese(item.target, transcript, item.reading || "")
            : window.AudioEngine.gradePronunciation(item.target, transcript);

          self.drillResult = {
            transcript: transcript,
            score: graded.score,
            passed: graded.passed,
            wordBreakdown: graded.wordBreakdown || []
          };

          var st = isJa ? self.getJpLessonStat(self.selectedJpLesson) : self.getDayStat(self.selectedDay);
          var prevBest = st.practicedItems[item.key] || 0;
          if (graded.score > prevBest) {
            st.practicedItems[item.key] = graded.score;
          }
          if (graded.score > (st.bestScore || 0)) {
            st.bestScore = graded.score;
          }
          self.saveStats();

          if (graded.score >= (isJa ? 75 : 80)) {
            window.AudioEngine.playTone("success");
            if (window.App && window.App.awardDailyCappedXp) {
              window.App.awardDailyCappedXp(isJa ? "ai_jp_pronun_drill" : "ai_pronun_drill", 5, 10);
            }
          } else {
            window.AudioEngine.playTone("error");
          }
          self.render();
        },
        onError: function (msg) {
          self.isDrillListening = false;
          self.stopVoiceBlobCapture();
          if (window.App && window.App.toast) window.App.toast(msg, "error");
          self.render();
        },
        onEnd: function () {
          if (self.isDrillListening) {
            self.isDrillListening = false;
            self.stopVoiceBlobCapture();
            self.render();
          }
        }
      });
    },

    submitActivateJapaneseAdminKey: async function () {
      if (this.jpKeySubmitting) return;
      var authUser = (window.App && typeof window.App.getAuthenticatedUser === "function" && window.App.getAuthenticatedUser()) ||
        (window.AuthSystem && window.AuthSystem.currentUser);
      if (!authUser) {
        this.jpKeyError = "Bạn cần đăng nhập tài khoản trước khi kích hoạt Key API.";
        this.render();
        if (window.AuthSystem && typeof window.AuthSystem.openModal === "function") {
          window.AuthSystem.openModal("login");
        }
        return;
      }

      var inp = document.getElementById("jpAiAdminKeyInput");
      var rawKey = String(inp ? inp.value : this.jpKeyInput || "").trim();
      this.jpKeyInput = rawKey;

      if (!rawKey) {
        this.jpKeyError = "Vui lòng nhập mã Key API (anyht-...) do Admin cấp.";
        this.render();
        return;
      }
      if (rawKey.toLowerCase().indexOf("anyht") !== 0) {
        this.jpKeyError = "Mã Key API chưa đúng định dạng (cần bắt đầu bằng 'anyht-...'). Vui lòng kiểm tra lại hoặc inbox Admin để nhận Key!";
        if (window.AudioEngine && window.AudioEngine.playTone) window.AudioEngine.playTone("error");
        this.render();
        return;
      }

      this.jpKeySubmitting = true;
      this.jpKeyError = "";
      this.render();

      try {
        var res = await fetch("/api/auth/activate-key", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({
            apiKey: rawKey,
            id: authUser.id,
            email: authUser.email
          })
        });
        var data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error((data && data.message) || "Không thể kích hoạt Key API.");
        }

        if (window.AuthSystem && data.user) {
          window.AuthSystem.currentUser = data.user;
          try { localStorage.setItem("anyht_current_user", JSON.stringify(data.user)); } catch (e) {}
          if (typeof window.AuthSystem.updateAuthWidgets === "function") {
            window.AuthSystem.updateAuthWidgets();
          }
        }

        this.jpKeySubmitting = false;
        this.jpKeyInput = "";
        this.jpKeyError = "";
        if (window.AudioEngine && window.AudioEngine.playTone) window.AudioEngine.playTone("success");
        if (window.App) {
          if (typeof window.App.updateSidebarStats === "function") window.App.updateSidebarStats();
          if (typeof window.App.toast === "function") {
            window.App.toast("🎉 Đã kích hoạt Key <strong>" + esc(data.key) + "</strong>! Mở khóa thành công Luyện Nói Tiếng Nhật với AI (N5–N1)!", "success");
          }
        }
        this.render();
      } catch (err) {
        this.jpKeySubmitting = false;
        this.jpKeyError = err.message || "Kích hoạt Key API không thành công.";
        if (window.AudioEngine && window.AudioEngine.playTone) window.AudioEngine.playTone("error");
        this.render();
      }
    },

    bindDelegatedEvents: function (host) {
      if (this.delegatedHost === host) return;
      this.delegatedHost = host;
      var self = this;

      host.addEventListener("click", function (e) {
        if (!window.App || window.App.state.activeTab !== "ai_speaking") return;
        var el = e.target.closest("[data-ai-action]");
        if (!el) return;
        var act = el.getAttribute("data-ai-action");
        var id = el.getAttribute("data-msg-id");

        if (act === "set-lang") {
          self.setLanguage(el.getAttribute("data-lang") || "en");
        } else if (act === "activate-jp-admin-key") {
          self.submitActivateJapaneseAdminKey();
        } else if (act === "set-mode") {
          self.handsFreeCall = false;
          self.stopAudioAndMic();
          self.mode = el.getAttribute("data-mode") || "DRILL";
          self.render();
        } else if (act === "open-day-picker") {
          self.showDayPickerModal = !self.showDayPickerModal;
          self.render();
        } else if (act === "pick-day") {
          var targetDay = parseInt(el.getAttribute("data-day"), 10) || 1;
          if (window.App && typeof window.App.isRoadmapDayUnlocked === "function" && !window.App.isRoadmapDayUnlocked(targetDay)) {
            window.App.toast("🔒 Ngày " + targetDay + " đang khóa trên Lộ trình 48 Ngày. Hãy vượt ải Ngày " + (targetDay - 1) + " trước nhé!", "error");
            return;
          }
          self._userPinnedDay = true;
          self.stopAudioAndMic();
          self.showDayPickerModal = false;
          self.syncDay(targetDay, false);
          self.render();
        } else if (act === "sync-active-roadmap-day") {
          var curRmDay = (window.App && window.App.state && window.App.state.activeRoadmapDay) || 1;
          self.stopAudioAndMic();
          self.syncDay(curRmDay, false);
          self.render();
          if (window.App && window.App.toast) {
            window.App.toast("Đã đồng bộ sang bài Ngày " + curRmDay + "!", "success");
          }
        } else if (act === "goto-roadmap-day") {
          self.handsFreeCall = false;
          self.stopAudioAndMic();
          if (window.App) {
            window.App.switchTab("roadmap48");
            if (typeof window.App.selectRoadmapDay === "function") {
              window.App.selectRoadmapDay(self.selectedDay);
            }
          }
        } else if (act === "quick-jp-level") {
          var qLvl = el.getAttribute("data-level") || "N5";
          var meta = JP_LEVEL_META[qLvl] || JP_LEVEL_META.N5;
          var lastMap = (window.App && window.App.state && window.App.state.jpLastLessonByLevel) || {};
          var nextL = lastMap[qLvl] || meta.start;
          if (nextL < meta.start || nextL > meta.end) nextL = meta.start;
          self._userPinnedJpLesson = true;
          self.stopAudioAndMic();
          self.syncJpLesson(nextL, false);
          self.render();
        } else if (act === "open-jp-picker") {
          self.jpPickerTabLevel = self.selectedJpLevel || "N5";
          self.showJpLessonPickerModal = !self.showJpLessonPickerModal;
          self.render();
        } else if (act === "jp-picker-tab") {
          self.jpPickerTabLevel = el.getAttribute("data-level") || "N5";
          self.render();
        } else if (act === "pick-jp-lesson") {
          var targetJpL = parseInt(el.getAttribute("data-lesson"), 10) || 1;
          self._userPinnedJpLesson = true;
          self.stopAudioAndMic();
          self.showJpLessonPickerModal = false;
          self.syncJpLesson(targetJpL, false);
          self.render();
        } else if (act === "sync-active-jp-lesson") {
          var curJpL = (window.App && window.App.state && window.App.state.activeJpLesson) || 1;
          self.stopAudioAndMic();
          self.syncJpLesson(curJpL, false);
          self.render();
          if (window.App && window.App.toast) {
            window.App.toast("Đã đồng bộ sang " + formatJpUnitLabel(curJpL, true) + " (JLPT " + getLevelForJpLesson(curJpL) + ")!", "success");
          }
        } else if (act === "goto-jp-lesson") {
          self.handsFreeCall = false;
          self.stopAudioAndMic();
          if (window.App) {
            var destLvl = getLevelForJpLesson(self.selectedJpLesson);
            if (typeof window.App.switchJpLevel === "function") window.App.switchJpLevel(destLvl);
            if (typeof window.App.switchJpSection === "function") window.App.switchJpSection("lessons");
            if (typeof window.App.selectJpLesson === "function") window.App.selectJpLesson(self.selectedJpLesson);
            window.App.switchTab("japanese_n5");
          }
        } else if (act === "toggle-furigana") {
          self.jpShowFurigana = !self.jpShowFurigana;
          self.render();
        } else if (act === "drill-cat") {
          self.stopAudioAndMic();
          self.drillCategory = el.getAttribute("data-cat") || "VOCAB";
          self.drillIndex = 0;
          self.drillResult = null;
          self.clearRecordedBlob();
          self.render();
        } else if (act === "drill-jump") {
          self.stopAudioAndMic();
          self.drillIndex = parseInt(el.getAttribute("data-idx"), 10) || 0;
          self.drillResult = null;
          self.clearRecordedBlob();
          self.render();
        } else if (act === "drill-prev") {
          self.stopAudioAndMic();
          self.drillIndex = Math.max(0, self.drillIndex - 1);
          self.drillResult = null;
          self.clearRecordedBlob();
          self.render();
        } else if (act === "drill-next") {
          self.stopAudioAndMic();
          var deck = self.getDrillDeck();
          self.drillIndex = deck.length ? (self.drillIndex + 1) % deck.length : 0;
          self.drillResult = null;
          self.clearRecordedBlob();
          self.render();
        } else if (act === "drill-speak") {
          var rate = parseFloat(el.getAttribute("data-rate")) || 1.0;
          var curItem = self.getDrillDeck()[self.drillIndex];
          if (curItem) self.speak(self.lang === "ja" ? (curItem.reading || curItem.target) : curItem.target, rate);
        } else if (act === "speak-word") {
          var w = el.getAttribute("data-word");
          if (w) self.speak(w, self.lang === "ja" ? 0.88 : 0.8);
        } else if (act === "drill-mic") {
          self.startDrillPronunciation();
        } else if (act === "play-self") {
          self.playSelfRecording();
        } else if (act === "reset-roleplay") {
          self.stopAudioAndMic();
          if (self.lang === "ja") {
            self.resetJpRoleplayForLesson();
            self.render();
            if (self.jpRoleplayMessages[0]) self.speak(self.jpRoleplayMessages[0].reading || self.jpRoleplayMessages[0].text);
          } else {
            self.resetRoleplayForDay();
            self.render();
            if (self.roleplayMessages[0]) self.speak(self.roleplayMessages[0].text);
          }
        } else if (act === "scenario") {
          self.handsFreeCall = false;
          self.stopAudioAndMic();
          if (self.lang === "ja") {
            self.resetJpMessages(el.getAttribute("data-id"));
            self.render();
            if (self.jpMessages[0]) self.speak(self.jpMessages[0].reading || self.jpMessages[0].text);
          } else {
            self.resetMessages(el.getAttribute("data-id"));
            self.render();
            if (self.messages[0]) self.speak(self.messages[0].text);
          }
        } else if (act === "toggle-handsfree") {
          self.handsFreeCall = !self.handsFreeCall;
          if (self.handsFreeCall && !self.isRecording && !self.isLoading && !self.isAiSpeaking) {
            self.toggleMic();
          } else if (!self.handsFreeCall) {
            self.stopAudioAndMic();
            self.render();
          } else {
            self.render();
          }
        } else if (act === "set-speed") {
          self.voiceSpeed = parseFloat(el.getAttribute("data-speed")) || 0.95;
          self.render();
        } else if (act === "new-topic") {
          self.fetchNewTopic();
        } else if (act === "subtitles") {
          self.showSubtitles = !self.showSubtitles;
          self.render();
        } else if (act === "open-key") {
          self.showKeyModal = true;
          self.render();
        } else if (act === "close-key") {
          self.showKeyModal = false;
          self.render();
        } else if (act === "save-key") {
          self.saveApiKey();
        } else if (act === "speak-msg") {
          var pool = self.getActiveMessages();
          var m = pool.find(function (x) { return x.id === id; });
          if (m) self.speak(self.lang === "ja" ? (m.reading || m.text) : m.text);
        } else if (act === "toggle-vi") {
          var poolVi = self.getActiveMessages();
          var mv = poolVi.find(function (x) { return x.id === id; });
          if (mv) { mv.showVi = !mv.showVi; self.render(); }
        } else if (act === "speak-native") {
          var poolNat = self.getActiveMessages();
          var mn = poolNat.find(function (x) { return x.id === id; });
          if (mn && mn.feedback) {
            self.speak(self.lang === "ja" ? (mn.feedback.nativeReading || mn.feedback.nativeWay) : mn.feedback.nativeWay);
          }
        } else if (act === "shadow") {
          var poolSh = self.getActiveMessages();
          var ms = poolSh.find(function (x) { return x.id === id; });
          if (ms && ms.feedback) {
            self.practiceShadow(ms.id, ms.feedback.nativeWay, ms.feedback.nativeReading || "");
          }
        } else if (act === "starter") {
          var idx = parseInt(el.getAttribute("data-idx"), 10);
          var lastAi = self.getLastAi();
          var inp = document.getElementById("ai-speaking-input");
          if (inp && lastAi && lastAi.starters && lastAi.starters[idx]) {
            inp.value = lastAi.starters[idx];
            inp.focus();
          }
        } else if (act === "speak-starter") {
          var sIdx = parseInt(el.getAttribute("data-idx"), 10);
          var lastAiSt = self.getLastAi();
          if (lastAiSt && lastAiSt.starters && lastAiSt.starters[sIdx]) {
            var spkTxt = (self.lang === "ja" && lastAiSt.startersReading && lastAiSt.startersReading[sIdx])
              ? lastAiSt.startersReading[sIdx]
              : lastAiSt.starters[sIdx];
            self.speak(spkTxt, 0.92);
          }
        } else if (act === "mic") {
          self.toggleMic();
        } else if (act === "send") {
          self.finishMicAndSend(true);
        }
      });

      host.addEventListener("keydown", function (e) {
        if (!window.App || window.App.state.activeTab !== "ai_speaking") return;
        if (e.target.id === "ai-speaking-input" && e.key === "Enter") {
          e.preventDefault();
          self.finishMicAndSend(true);
        } else if (e.target.id === "jpAiAdminKeyInput" && e.key === "Enter") {
          e.preventDefault();
          self.submitActivateJapaneseAdminKey();
        }
      });

      host.addEventListener("input", function (e) {
        if (e.target && e.target.id === "jpAiAdminKeyInput") {
          self.jpKeyInput = e.target.value;
          if (self.jpKeyError) self.jpKeyError = "";
        }
      });
    },

    saveApiKey: async function () {
      var inp = document.getElementById("ai-api-key-input");
      var key = inp ? inp.value.trim() : "";
      localStorage.setItem("anyht_ai_api_key", key);
      try {
        var r = await fetch("/api/ai/save-key", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ apiKey: key })
        });
        var d = await r.json();
        if (!r.ok && d && d.message) {
          if (window.App && window.App.toast) window.App.toast(d.message, "error");
          return;
        }
        this.hasCustomKey = Boolean(d.hasCustomKey);
        this.activeEngineLabel = d.provider === "GROQ" ? "Groq Llama-3.3 AI" : (this.hasCustomKey ? "Google Gemini AI" : "Smart Tutor AI");
      } catch (e) {
        this.hasCustomKey = Boolean(key);
      }
      this.showKeyModal = false;
      this.render();
      if (window.App && window.App.toast) {
        window.App.toast("Đã lưu cấu hình Key AI (" + (this.activeEngineLabel || "Gemini / Groq") + ").", "success");
      }
    },

    getActiveMessages: function () {
      if (this.lang === "ja") {
        return this.mode === "ROLEPLAY" ? this.jpRoleplayMessages : this.jpMessages;
      }
      return this.mode === "ROLEPLAY" ? this.roleplayMessages : this.messages;
    },

    getLastAi: function () {
      var arr = this.getActiveMessages();
      for (var i = arr.length - 1; i >= 0; i--) {
        if (arr[i].role === "ai") return arr[i];
      }
      return null;
    },

    stopAudioAndMic: function () {
      if (this.pauseTimer) clearTimeout(this.pauseTimer);
      if (this.recognition) {
        try { this.recognition.onend = null; this.recognition.stop(); } catch (e) {}
      }
      if (window.AudioEngine && window.AudioEngine.recognitionInstance && window.AudioEngine.isListening) {
        try { window.AudioEngine.recognitionInstance.stop(); } catch (e) {}
      }
      this.stopVoiceBlobCapture();
      this.isRecording = false;
      this.isDrillListening = false;
      this.isAiSpeaking = false;
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    },

    speak: function (text, customRate, onDone) {
      if (!window.speechSynthesis || !text) {
        if (onDone) onDone();
        return;
      }
      var self = this;
      var isJa = this.lang === "ja" || (window.AudioEngine && window.AudioEngine.hasJapaneseChars && window.AudioEngine.hasJapaneseChars(text));
      window.speechSynthesis.cancel();

      var cleanTxt = isJa
        ? String(text || "").replace(/【|】|［|］/g, "").replace(/\([^)]*\)/g, "").replace(/（[^）]*）/g, "").trim()
        : String(text || "").trim();
      if (!cleanTxt) {
        if (onDone) onDone();
        return;
      }

      var u = new SpeechSynthesisUtterance(cleanTxt);
      var voices = window.speechSynthesis.getVoices() || [];
      if (isJa) {
        var bestJa =
          voices.find(function (v) { return /^ja/i.test(v.lang) && (v.name.indexOf("Natural") !== -1 || v.name.indexOf("Nanami") !== -1 || v.name.indexOf("Keita") !== -1); }) ||
          voices.find(function (v) { return /^ja/i.test(v.lang) && (v.name.indexOf("Google") !== -1 || v.name.indexOf("Kyoko") !== -1 || v.name.indexOf("Haruka") !== -1); }) ||
          voices.find(function (v) { return /^ja/i.test(v.lang); });
        if (bestJa) u.voice = bestJa;
        u.lang = "ja-JP";
      } else {
        var bestEn =
          voices.find(function (v) { return v.name.indexOf("Natural") !== -1 && /^en/i.test(v.lang); }) ||
          voices.find(function (v) { return v.name.indexOf("Google US English") !== -1; }) ||
          voices.find(function (v) { return /^en-US/i.test(v.lang); });
        if (bestEn) u.voice = bestEn;
        u.lang = "en-US";
      }
      u.rate = customRate || this.voiceSpeed || 0.95;

      u.onstart = function () {
        self.isAiSpeaking = true;
        self.updateVoiceStatusIndicator();
      };
      u.onend = function () {
        self.isAiSpeaking = false;
        self.updateVoiceStatusIndicator();
        if (onDone) onDone();
      };
      u.onerror = function () {
        self.isAiSpeaking = false;
        self.updateVoiceStatusIndicator();
        if (onDone) onDone();
      };
      window.speechSynthesis.speak(u);
    },

    updateVoiceStatusIndicator: function () {
      var orb = document.getElementById("aiVoiceCallOrb");
      if (!orb) return;
      if (this.isAiSpeaking) {
        orb.classList.add("is-ai-talking");
      } else {
        orb.classList.remove("is-ai-talking");
      }
    },

    toggleMic: function () {
      if (this.isRecording) {
        this.finishMicAndSend(false);
        return;
      }
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        if (window.App && window.App.toast) {
          window.App.toast("Trình duyệt chưa hỗ trợ thu âm giọng nói. Hãy mở trên Chrome hoặc Edge.", "error");
        }
        return;
      }
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      this.isAiSpeaking = false;

      var self = this;
      var isJa = this.lang === "ja";
      var rec = new SR();
      this.recognition = rec;
      rec.lang = isJa ? "ja-JP" : "en-US";
      rec.continuous = true;
      rec.interimResults = true;

      var inp = document.getElementById("ai-speaking-input");
      this.finalBuffer = inp && inp.value.trim() ? inp.value.trim() + (isJa ? "" : " ") : "";
      this.liveTranscript = this.finalBuffer;
      this.isRecording = true;
      this.render();

      rec.onresult = function (ev) {
        var interim = "";
        for (var i = ev.resultIndex; i < ev.results.length; i++) {
          var t = ev.results[i][0].transcript;
          if (ev.results[i].isFinal) self.finalBuffer += t + (isJa ? "" : " ");
          else interim += t;
        }
        self.liveTranscript = (self.finalBuffer + interim).trim();
        var box = document.getElementById("ai-speaking-input");
        if (box) box.value = self.liveTranscript;

        var enoughSpeech = isJa
          ? (self.liveTranscript.replace(/\s+/g, "").length >= 3)
          : (self.liveTranscript.split(/\s+/).length >= 2);

        if ((self.autoSendOnPause || self.handsFreeCall) && enoughSpeech) {
          if (self.pauseTimer) clearTimeout(self.pauseTimer);
          self.pauseTimer = setTimeout(function () {
            if (self.isRecording && self.liveTranscript.trim()) {
              self.finishMicAndSend(true);
            }
          }, self.handsFreeCall ? 1900 : 2300);
        }
      };

      rec.onerror = function () {
        self.isRecording = false;
        self.render();
      };
      rec.onend = function () {
        if (self.isRecording) {
          self.isRecording = false;
          self.render();
        }
      };
      try {
        rec.start();
      } catch (e) {
        this.isRecording = false;
        this.render();
      }
    },

    finishMicAndSend: function (sendNow) {
      if (this.pauseTimer) clearTimeout(this.pauseTimer);
      if (this.recognition) {
        try { this.recognition.onend = null; this.recognition.stop(); } catch (e) {}
      }
      this.isRecording = false;
      var box = document.getElementById("ai-speaking-input");
      var txt = (box ? box.value : this.liveTranscript).trim();
      if (sendNow && txt) this.sendTurn(txt);
      else this.render();
    },

    practiceShadow: function (msgId, target, altReading) {
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) return;
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      var isJa = this.lang === "ja";
      var badge = document.getElementById("shadow-" + msgId);
      if (badge) {
        badge.innerHTML =
          '<div class="mt-2 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-bold text-xs flex items-center gap-2">' +
            '<span class="ai-eq-bars is-live"><span></span><span></span><span></span><span></span></span>' +
            '<span>' + (isJa ? "Đang nghe bạn nhại lại câu tiếng Nhật..." : "Đang nghe bạn nhại lại câu mẫu...") + '</span>' +
          '</div>';
      }

      var rec = new SR();
      rec.lang = isJa ? "ja-JP" : "en-US";
      rec.onresult = function (e) {
        var sp = (e.results[0] && e.results[0][0] && e.results[0][0].transcript) || "";
        var graded = isJa
          ? (window.AudioEngine && window.AudioEngine.gradeJapanese
              ? window.AudioEngine.gradeJapanese(target, sp, altReading || "")
              : { score: 85, wordBreakdown: [] })
          : (window.AudioEngine && window.AudioEngine.gradePronunciation
              ? window.AudioEngine.gradePronunciation(target, sp)
              : { score: 85, wordBreakdown: [] });
        var pct = graded.score;
        var passMark = isJa ? 75 : 80;
        var chips = (graded.wordBreakdown || []).map(function (w) {
          return '<span class="px-1.5 py-0.5 rounded font-semibold ' + (w.ok ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900 underline decoration-wavy") + '">' + esc(w.word) + '</span>';
        }).join(" ");

        if (badge) {
          badge.innerHTML =
            '<div class="mt-2 p-2.5 rounded-xl border text-xs space-y-1.5 ' + (pct >= passMark ? "bg-emerald-50/80 border-emerald-200 text-emerald-900" : "bg-amber-50/80 border-amber-200 text-amber-900") + '">' +
              '<div class="flex items-center justify-between font-extrabold">' +
                '<span>' + (pct >= passMark ? "✓ Phát âm chuẩn xác!" : ("⚡ AI nghe được: \"" + esc(sp) + "\"")) + '</span>' +
                '<span class="px-2 py-0.5 rounded-full font-mono ' + (pct >= passMark ? "bg-emerald-600 text-white" : "bg-amber-500 text-slate-950") + '">' + pct + '%</span>' +
              '</div>' +
              (chips ? '<div class="flex flex-wrap gap-1 pt-0.5">' + chips + '</div>' : "") +
            '</div>';
        }
      };
      rec.start();
    },

    fetchNewTopic: async function () {
      if (this.isLoading) return;
      this.stopAudioAndMic();
      var isJa = this.lang === "ja";
      var isRoleplay = this.mode === "ROLEPLAY";

      if ((isJa && !this.hasJapaneseKeyAccess()) || (!isJa && !this.hasEnglishKeyAccess())) {
        this.render();
        return;
      }

      var activeScenarioId = isJa
        ? (isRoleplay ? "jp_lesson" : this.jpScenarioId)
        : (isRoleplay ? "roadmap_day" : this.scenarioId);
      var sc = isJa
        ? (JP_SCENARIOS[activeScenarioId] || JP_SCENARIOS.jp_lesson)
        : (EN_SCENARIOS[activeScenarioId] || EN_SCENARIOS.roadmap_day);
      var dayCtx = (!isJa && activeScenarioId === "roadmap_day") ? this.buildDayContextPayload() : null;
      var jpCtx = (isJa && activeScenarioId === "jp_lesson") ? this.buildJpContextPayload() : (isJa ? { level: this.selectedJpLevel } : null);
      var authUser = (window.App && typeof window.App.getAuthenticatedUser === "function" && window.App.getAuthenticatedUser()) ||
        (window.AuthSystem && window.AuthSystem.currentUser) || null;

      this.isLoading = true;
      this.errorBanner = "";
      this.render();

      try {
        var res = await fetch("/api/ai/new-topic", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({
            lang: isJa ? "ja" : "en",
            scenario: sc.id,
            personaName: sc.name,
            personaRole: sc.role,
            scenarioTitle: isJa
              ? (jpCtx && jpCtx.lesson ? ("JLPT " + jpCtx.level + " " + jpCtx.lessonLabel + ": " + jpCtx.title) : sc.title)
              : (dayCtx ? ("Day " + dayCtx.day + ": " + dayCtx.title) : sc.title),
            dayContext: dayCtx,
            jpContext: jpCtx,
            authUser: authUser ? { id: authUser.id, email: authUser.email } : null,
            apiKey: localStorage.getItem("anyht_ai_api_key") || ""
          })
        });
        var j = await res.json();
        if (!res.ok || !j.success) {
          if (j && j.requireEspKey) {
            if (window.AuthSystem && window.AuthSystem.currentUser) {
              window.AuthSystem.currentUser.espUnlocked = false;
            }
            this.isLoading = false;
            this.render();
            return;
          }
          throw new Error((j && j.message) || "API Error");
        }
        var newMsg = {
          id: "ai-" + Date.now(),
          role: "ai",
          text: j.data.greeting,
          reading: j.data.greetingReading || "",
          textVi: j.data.greetingVi || "",
          showVi: isRoleplay,
          starters: Array.isArray(j.data.starters) ? j.data.starters : [],
          startersReading: Array.isArray(j.data.startersReading) ? j.data.startersReading : []
        };
        if (isJa) {
          if (isRoleplay) {
            this.jpRoleplayTurnCount = 0;
            this.jpRoleplayUsedWords = {};
            this.jpRoleplayMessages = [newMsg];
          } else {
            this.jpMessages = [newMsg];
          }
        } else {
          if (isRoleplay) {
            this.roleplayTurnCount = 0;
            this.roleplayUsedWords = {};
            this.roleplayMessages = [newMsg];
          } else {
            this.messages = [newMsg];
          }
        }
        this.isLoading = false;
        this.render();
        this.speak(isJa ? (j.data.greetingReading || j.data.greeting) : j.data.greeting);
      } catch (err) {
        this.isLoading = false;
        if (isJa) {
          if (isRoleplay) this.resetJpRoleplayForLesson();
          else this.resetJpMessages(this.jpScenarioId);
        } else {
          if (isRoleplay) this.resetRoleplayForDay();
          else this.resetMessages(this.scenarioId);
        }
        this.render();
      }
    },

    markUsedRoleplayVocab: function (spokenText, apiUsedList) {
      if (this.lang === "ja") {
        var lObj = this.getCurrentJpLessonObj();
        if (!lObj) return;
        var normSp = String(spokenText || "").replace(/\s+/g, "");
        (lObj.vocab || []).slice(0, 8).forEach(function (v) {
          var kWord = String(v.kanji || v.kana || "").trim();
          var kanaWord = String(v.kana || "").trim();
          if ((kWord && normSp.indexOf(kWord) !== -1) || (kanaWord && normSp.indexOf(kanaWord) !== -1)) {
            Coach.jpRoleplayUsedWords[kWord] = true;
          }
        });
        (apiUsedList || []).forEach(function (w) {
          Coach.jpRoleplayUsedWords[String(w).trim()] = true;
        });
        return;
      }

      var dayObj = this.getCurrentDayObj();
      if (!dayObj) return;
      var cleanSpoken = " " + String(spokenText || "").toLowerCase().replace(/[^a-z0-9\s-]/g, " ") + " ";
      (dayObj.vocab || []).slice(0, 8).forEach(function (v) {
        var base = cleanWordForSpeech(v.word).toLowerCase();
        if (!base) return;
        var noE = base.replace(/e$/, "");
        var dbl = base + base.charAt(base.length - 1);
        var forms = [base, base + "s", base + "es", base + "d", base + "ed", base + "ing", noE + "ing", noE + "ed", dbl + "ing", dbl + "ed"];
        if (forms.some(function (f) { return cleanSpoken.indexOf(" " + f + " ") !== -1; })) {
          Coach.roleplayUsedWords[base] = true;
        }
      });
      (apiUsedList || []).forEach(function (w) {
        Coach.roleplayUsedWords[String(w).toLowerCase()] = true;
      });
    },

    sendTurn: async function (rawText) {
      var text = String(rawText || "").trim();
      if (!text || this.isLoading) return;

      var self = this;
      var isJa = this.lang === "ja";
      if ((isJa && !this.hasJapaneseKeyAccess()) || (!isJa && !this.hasEnglishKeyAccess())) {
        this.render();
        return;
      }

      var isRoleplay = this.mode === "ROLEPLAY";
      var msgList = this.getActiveMessages();
      var activeScenarioId = isJa
        ? (isRoleplay ? "jp_lesson" : this.jpScenarioId)
        : (isRoleplay ? "roadmap_day" : this.scenarioId);
      var sc = isJa
        ? (JP_SCENARIOS[activeScenarioId] || JP_SCENARIOS.jp_lesson)
        : (EN_SCENARIOS[activeScenarioId] || EN_SCENARIOS.roadmap_day);
      var dayCtx = (!isJa && activeScenarioId === "roadmap_day") ? this.buildDayContextPayload() : null;
      var jpCtx = (isJa && activeScenarioId === "jp_lesson") ? this.buildJpContextPayload() : (isJa ? { level: this.selectedJpLevel } : null);
      var authUser = (window.App && typeof window.App.getAuthenticatedUser === "function" && window.App.getAuthenticatedUser()) ||
        (window.AuthSystem && window.AuthSystem.currentUser) || null;

      this.stopAudioAndMic();
      this.errorBanner = "";
      var userMsgId = "u-" + Date.now();
      var history = msgList.map(function (m) { return { role: m.role, text: m.text }; });

      msgList.push({ id: userMsgId, role: "user", text: text, feedback: null });
      this.liveTranscript = "";
      this.finalBuffer = "";
      this.isLoading = true;
      this.render();

      try {
        var res = await fetch("/api/ai/speaking-chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({
            lang: isJa ? "ja" : "en",
            userText: text,
            scenario: sc.id,
            scenarioTitle: isJa
              ? (jpCtx && jpCtx.lesson ? ("JLPT " + jpCtx.level + " " + jpCtx.lessonLabel + ": " + jpCtx.title) : sc.title)
              : (dayCtx ? ("Day " + dayCtx.day + ": " + dayCtx.title) : sc.title),
            personaName: sc.name,
            personaRole: sc.role,
            dayContext: dayCtx,
            jpContext: jpCtx,
            history: history,
            authUser: authUser ? { id: authUser.id, email: authUser.email } : null,
            apiKey: localStorage.getItem("anyht_ai_api_key") || ""
          })
        });
        var payload = await res.json();
        if (!res.ok || !payload.success) {
          if (payload && payload.requireEspKey) {
            msgList.pop();
            if (window.AuthSystem && window.AuthSystem.currentUser) {
              window.AuthSystem.currentUser.espUnlocked = false;
            }
            this.isLoading = false;
            this.render();
            return;
          }
          throw new Error((payload && payload.message) || "API Error");
        }

        var d = payload.data;
        if (d.provider) this.activeEngineLabel = d.provider;

        var uMsg = msgList.find(function (m) { return m.id === userMsgId; });
        if (uMsg) {
          uMsg.feedback = {
            isPerfect: Boolean(d.isPerfect),
            grammarScore: Number(d.grammarScore) || (d.isPerfect ? 96 : 82),
            usedTargetWords: d.usedTargetWords || [],
            praise: d.praise,
            corrected: d.corrected,
            correctedReading: d.correctedReading || "",
            explanationVi: d.explanationVi,
            nativeWay: d.nativeWay,
            nativeReading: d.nativeReading || "",
            pronunciationTips: d.pronunciationTips || []
          };
        }

        var st = isJa ? this.getJpLessonStat(this.selectedJpLesson) : this.getDayStat(this.selectedDay);
        st.turnsSpoken = (st.turnsSpoken || 0) + 1;

        if (isRoleplay) {
          if (isJa) {
            this.jpRoleplayTurnCount += 1;
            this.markUsedRoleplayVocab(text, d.usedTargetWords);
            if (this.jpRoleplayTurnCount >= this.roleplayTargetTurns && !st.roleplayDone) {
              st.roleplayDone = true;
              if (window.AudioEngine) window.AudioEngine.playTone("success");
              if (window.App && window.App.awardXpOnce) {
                window.App.awardXpOnce("ai_jp_roleplay_lesson:" + this.selectedJpLesson, 25);
              }
              if (window.App && window.App.toast) {
                window.App.toast("🎉 Hoàn thành Nhiệm vụ Kaiwa " + formatJpUnitLabel(this.selectedJpLesson, true) + "! (+25 XP)", "success");
              }
            }
          } else {
            this.roleplayTurnCount += 1;
            this.markUsedRoleplayVocab(text, d.usedTargetWords);
            if (this.roleplayTurnCount >= this.roleplayTargetTurns && !st.roleplayDone) {
              st.roleplayDone = true;
              if (window.AudioEngine) window.AudioEngine.playTone("success");
              if (window.App && window.App.awardXpOnce) {
                window.App.awardXpOnce("ai_roleplay_day:" + this.selectedDay, 25);
              }
              if (window.App && window.App.toast) {
                window.App.toast("🎉 Hoàn thành Nhiệm vụ Nhập vai Ngày " + this.selectedDay + "! (+25 XP)", "success");
              }
            }
          }
        }
        this.saveStats();

        msgList.push({
          id: "ai-" + Date.now(),
          role: "ai",
          text: d.reply,
          reading: d.replyReading || "",
          textVi: d.replyVi,
          showVi: false,
          starters: d.nextHints || [],
          startersReading: d.nextHintsReading || []
        });

        this.isLoading = false;
        var hasMinLength = isJa
          ? (text.replace(/\s+/g, "").length >= 4)
          : (text.split(/\s+/).filter(Boolean).length >= 3);
        var normSpoken = text.toLowerCase();
        if (hasMinLength && normSpoken !== (this._lastRewardedSpoken || "") && window.App && window.App.awardDailyCappedXp) {
          this._lastRewardedSpoken = normSpoken;
          window.App.awardDailyCappedXp(isJa ? "ai_jp_speaking_turn" : "ai_speaking_turn", 10, 5);
        }

        this.render();
        var box = document.getElementById("ai-chat-box");
        if (box) box.scrollTop = box.scrollHeight;

        var speakReply = isJa ? (d.replyReading || d.reply) : d.reply;
        this.speak(speakReply, this.voiceSpeed, function () {
          if (self.handsFreeCall && self.mode === "CHAT" && window.App && window.App.state.activeTab === "ai_speaking") {
            self.toggleMic();
          }
        });
      } catch (err) {
        this.isLoading = false;
        this.errorBanner = "Chưa kết nối được máy chủ AI (" + err.message + ").";
        this.render();
      }
    },

    renderLanguageSwitcherBar: function () {
      var isJa = this.lang === "ja";
      var enUnlocked = this.hasEnglishKeyAccess();
      var jpUnlocked = this.hasJapaneseKeyAccess();
      return (
        '<div class="academic-card p-2 sm:p-2.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 border-slate-200/90">' +
          '<div class="grid grid-cols-2 gap-1.5 flex-1 sm:max-w-xl bg-slate-100 p-1 rounded-2xl">' +
            '<button type="button" data-ai-action="set-lang" data-lang="en" class="px-3 py-2.5 rounded-xl text-xs font-display font-extrabold transition flex items-center justify-center gap-2 ' +
              (!isJa ? "bg-white text-indigo-700 shadow-sm ring-1 ring-indigo-200" : "text-slate-600 hover:text-slate-900") + '">' +
              '<span class="text-sm">🇬🇧</span>' +
              '<span class="truncate">Tiếng Anh AI (48 Ngày)</span>' +
              '<span class="px-1.5 py-0.5 rounded-full text-[9.5px] font-mono font-extrabold shrink-0 ' +
                (enUnlocked ? "bg-emerald-500/15 text-emerald-700 border border-emerald-400/40" : "bg-amber-400 text-slate-950") + '">' +
                (enUnlocked ? "✓ KEY" : "🔒 KEY") +
              '</span>' +
            '</button>' +
            '<button type="button" data-ai-action="set-lang" data-lang="ja" class="px-3 py-2.5 rounded-xl text-xs font-display font-extrabold transition flex items-center justify-center gap-2 ' +
              (isJa ? "bg-slate-900 text-white shadow-sm" : "text-slate-700 hover:text-slate-900 hover:bg-white/60") + '">' +
              '<span class="jp-hanko-seal px-1.5 py-0.2 text-[10px] ' + (isJa ? "bg-rose-600 text-white border-rose-400" : "bg-white text-rose-600") + '">日本語</span>' +
              '<span class="truncate">Tiếng Nhật AI (N5–N1)</span>' +
              '<span class="px-1.5 py-0.5 rounded-full text-[9.5px] font-mono font-extrabold shrink-0 ' +
                (jpUnlocked ? "bg-emerald-500/20 text-emerald-500 border border-emerald-400/40" : "bg-amber-400 text-slate-950") + '">' +
                (jpUnlocked ? "✓ KEY" : "🔒 KEY") +
              '</span>' +
            '</button>' +
          '</div>' +
          '<div class="flex items-center justify-between sm:justify-end gap-2 px-2 sm:px-1 text-[11px]">' +
            '<span class="inline-flex items-center gap-1.5 font-bold text-slate-600">' +
              '<span class="w-2 h-2 rounded-full ' + (this.hasCustomKey ? "bg-emerald-500" : "bg-indigo-500") + '"></span>' +
              '<span>Động cơ: <strong class="text-slate-900">' + esc(this.activeEngineLabel) + '</strong></span>' +
            '</span>' +
            '<button type="button" data-ai-action="open-key" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold transition inline-flex items-center gap-1.5">' +
              '<i class="fa-solid fa-key text-amber-500 text-[10px]"></i>' +
              '<span>Cấu hình Key AI</span>' +
            '</button>' +
          '</div>' +
        '</div>'
      );
    },

    renderJapaneseKeyGateHtml: function () {
      var authUser = (window.App && typeof window.App.getAuthenticatedUser === "function" && window.App.getAuthenticatedUser()) ||
        (window.AuthSystem && window.AuthSystem.currentUser);
      return (
        '<div id="jpAiKeyRequiredGate" class="max-w-2xl mx-auto py-2 sm:py-4 view-animate">' +
          '<div class="academic-card overflow-hidden border-slate-200 shadow-xl">' +
            '<div class="bg-gradient-to-br from-slate-950 via-rose-950 to-slate-900 jp-hero-pattern text-white p-6 sm:p-8 relative overflow-hidden">' +
              '<div class="absolute -right-12 -top-12 w-52 h-52 rounded-full bg-rose-500/15 blur-3xl pointer-events-none"></div>' +
              '<div class="relative z-10 space-y-3">' +
                '<div class="flex flex-wrap items-center gap-2">' +
                  '<span class="jp-hanko-seal px-2.5 py-0.5 text-[11px] bg-rose-600/25 border-rose-300/70 text-rose-100">日本語会話 AI</span>' +
                  '<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-[11px] font-extrabold">' +
                    '<i class="fa-solid fa-key text-[10px]"></i>' +
                    '<span>YÊU CẦU KEY API ĐỂ MỞ KHÓA LUYỆN NÓI TIẾNG NHẬT AI</span>' +
                  '</span>' +
                '</div>' +
                '<h1 class="text-xl sm:text-2xl font-display font-extrabold text-white leading-snug">' +
                  'Phòng Luyện Nói Tiếng Nhật 1-1 Cùng AI Sensei (JLPT N5 – N1)' +
                '</h1>' +
                '<p class="text-xs sm:text-sm text-slate-200/90 leading-relaxed">' +
                  'Kết hợp <strong>Key API mở khóa do Admin cấp (<code>anyht-...</code>)</strong> cùng động cơ <strong>Google Gemini / Groq AI</strong> giúp bạn luyện phát âm Shadowing 111 bài/chương, nhập vai Kaiwa thực chiến, giao tiếp kính ngữ <code>敬語</code> và chấm sửa trợ từ <code>は・が・を・に・で</code> tức thì.' +
                '</p>' +
              '</div>' +
            '</div>' +

            '<div class="p-6 sm:p-8 bg-white space-y-5">' +
              '<!-- Step 1: Account Status -->' +
              '<div class="p-4 rounded-2xl border bg-emerald-50/60 border-emerald-200 flex items-center justify-between gap-3">' +
                '<div class="flex items-center gap-3 min-w-0">' +
                  '<span class="w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-mono font-extrabold flex items-center justify-center shrink-0">✓</span>' +
                  '<div class="min-w-0">' +
                    '<p class="text-xs font-extrabold text-emerald-950 truncate">Bước 1: Tài khoản học viên đã đăng nhập</p>' +
                    '<p class="text-[11px] text-emerald-700 truncate">' + esc((authUser && authUser.fullName) || "Học viên") + (authUser && authUser.email ? (" • " + esc(authUser.email)) : "") + '</p>' +
                  '</div>' +
                '</div>' +
                '<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold shrink-0">Sẵn sàng</span>' +
              '</div>' +

              '<!-- Step 2: Activate Admin Key API (anyht-...) -->' +
              '<div class="p-4 sm:p-5 rounded-2xl border-2 border-amber-200 bg-amber-50/40 space-y-3.5">' +
                '<div class="flex items-center justify-between gap-2">' +
                  '<span class="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-2">' +
                    '<span class="w-6 h-6 rounded-full bg-amber-500 text-slate-950 text-xs font-mono font-black flex items-center justify-center">2</span>' +
                    '<span>Bước 2: Nhập mã Key API mở khóa (do Admin cấp)</span>' +
                  '</span>' +
                  '<span class="px-2.5 py-0.5 rounded-full bg-amber-200/80 text-amber-950 text-[10px] font-extrabold">1 Key / 1 Tài khoản</span>' +
                '</div>' +

                (this.jpKeyError
                  ? '<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 flex items-start gap-2">' +
                      '<i class="fa-solid fa-circle-exclamation mt-0.5 shrink-0"></i>' +
                      '<span>' + esc(this.jpKeyError) + '</span>' +
                    '</div>'
                  : "") +

                '<div class="flex flex-col sm:flex-row gap-2.5">' +
                  '<div class="relative flex-1">' +
                    '<i class="fa-solid fa-key absolute left-4 top-1/2 -translate-y-1/2 text-amber-600 text-xs"></i>' +
                    '<input id="jpAiAdminKeyInput" type="text" ' + (this.jpKeySubmitting ? "disabled" : "") + ' autocomplete="off" spellcheck="false" value="' + esc(this.jpKeyInput || "") + '" placeholder="Nhập mã anyht-XXXX-XXXX-XXXX do Admin cấp..." class="w-full pl-10 pr-4 py-3.5 rounded-xl bg-white border border-slate-300 focus:border-rose-600 focus:outline-none font-mono text-xs sm:text-sm font-bold text-slate-900" />' +
                  '</div>' +
                  '<button type="button" data-ai-action="activate-jp-admin-key" ' + (this.jpKeySubmitting ? "disabled" : "") + ' class="px-5 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-display font-extrabold text-xs sm:text-sm shadow-md transition inline-flex items-center justify-center gap-2 shrink-0">' +
                    '<i class="fa-solid ' + (this.jpKeySubmitting ? "fa-spinner fa-spin" : "fa-unlock-keyhole") + '"></i>' +
                    '<span>' + (this.jpKeySubmitting ? "Đang kích hoạt..." : "Kích Hoạt Key API") + '</span>' +
                  '</button>' +
                '</div>' +

                '<p class="text-[11.5px] text-slate-600 leading-relaxed">' +
                  '<i class="fa-regular fa-comment-dots text-rose-600 mr-1"></i>Chưa có mã Key API? Hãy <strong>inbox trực tiếp cho Admin</strong> để nhận mã <code>anyht-...</code> (kích hoạt 1 lần dùng vĩnh viễn trên tài khoản của bạn).' +
                '</p>' +
              '</div>' +

              '<!-- Step 3: LLM Engine Key AI status -->' +
              '<div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
                '<div class="space-y-0.5">' +
                  '<p class="text-xs font-extrabold text-slate-900 flex items-center gap-2">' +
                    '<i class="fa-solid fa-microchip text-indigo-600"></i>' +
                    '<span>Động cơ AI đối thoại: ' + esc(this.activeEngineLabel) + '</span>' +
                  '</p>' +
                  '<p class="text-[11px] text-slate-500">Hỗ trợ sẵn Cloud AI hệ thống hoặc gắn Key cá nhân Google Gemini (<code>AIza...</code>) / Groq (<code>gsk_...</code>).</p>' +
                '</div>' +
                '<button type="button" data-ai-action="open-key" class="px-3.5 py-2 rounded-xl bg-white hover:bg-indigo-50 border border-slate-300 text-indigo-700 text-xs font-extrabold transition shrink-0">' +
                  '<i class="fa-solid fa-sliders mr-1"></i>Cấu hình Key Gemini / Groq' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },

    // ========================================================================
    // SUB-VIEW 1: PRONUNCIATION & SHADOWING LAB (EN & JA)
    // ========================================================================
    renderDrillMode: function (unitObj, statObj) {
      var isJa = this.lang === "ja";
      var deck = this.getDrillDeck();
      if (!deck.length) {
        return '<div class="academic-card p-8 text-center text-xs text-slate-500">Chưa có dữ liệu luyện phát âm cho bài này.</div>';
      }
      var idx = Math.min(this.drillIndex, deck.length - 1);
      var cur = deck[idx];
      var vocabCount = (unitObj.vocab || []).length;
      var sentCount = isJa ? extractJpLessonSentences(unitObj).length : extractDaySentences(unitObj).length;
      var passThreshold = isJa ? 75 : 80;
      var practicedMap = statObj.practicedItems || {};
      var masteredInDeck = deck.filter(function (it) { return (practicedMap[it.key] || 0) >= passThreshold; }).length;
      var res = this.drillResult;

      var centerDisplayHtml = "";
      if (isJa) {
        centerDisplayHtml =
          '<div class="space-y-2 max-w-2xl mx-auto">' +
            (this.jpShowFurigana && cur.reading && cur.reading !== cur.displayWord
              ? '<p lang="ja" class="text-sm sm:text-base font-jp font-bold text-rose-600 tracking-wide">' + esc(cur.reading) + '</p>'
              : "") +
            '<div class="flex flex-wrap items-center justify-center gap-2">' +
              '<span lang="ja" class="text-2xl sm:text-4xl font-jp font-black text-slate-900 leading-relaxed">' + esc(cur.displayWord || cur.target) + '</span>' +
              (cur.hanViet ? '<span class="px-2 py-0.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs font-extrabold uppercase">【' + esc(cur.hanViet) + '】</span>' : "") +
            '</div>' +
            (cur.ipa ? '<p class="font-mono text-xs sm:text-sm font-semibold text-slate-400">' + esc(cur.ipa) + '</p>' : "") +
            '<p class="text-xs sm:text-sm text-slate-700 font-semibold bg-slate-50 inline-block px-4 py-1.5 rounded-xl border border-slate-200/80">' +
              esc(cur.meaning) +
            '</p>' +
          '</div>';
      } else {
        var targetWords = cur.target.split(/\s+/).filter(Boolean);
        var wordChipsHtml = "";
        if (res && res.wordBreakdown && res.wordBreakdown.length) {
          wordChipsHtml = res.wordBreakdown.map(function (wb, wIdx) {
            var origWord = targetWords[wIdx] || wb.word;
            var cleanW = origWord.replace(/[^a-zA-Z0-9'-]/g, "");
            return (
              '<button type="button" data-ai-action="speak-word" data-word="' + esc(cleanW) + '" ' +
                'title="Bấm để nghe phát âm chậm từ \'' + esc(cleanW) + '\'" ' +
                'class="px-2.5 py-1.5 rounded-xl border text-base sm:text-xl font-display font-extrabold transition inline-flex items-center gap-1 ' +
                (wb.ok
                  ? "bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100"
                  : "bg-rose-50 border-rose-300 text-rose-700 hover:bg-rose-100 underline decoration-wavy") + '">' +
                '<span>' + esc(origWord) + '</span>' +
                '<i class="fa-solid ' + (wb.ok ? "fa-check text-[10px] text-emerald-600" : "fa-volume-high text-[10px] text-rose-500") + '"></i>' +
              '</button>'
            );
          }).join("");
        } else if (cur.type === "SENTENCE") {
          wordChipsHtml = targetWords.map(function (origWord) {
            var cleanW = origWord.replace(/[^a-zA-Z0-9'-]/g, "");
            return (
              '<button type="button" data-ai-action="speak-word" data-word="' + esc(cleanW) + '" ' +
                'title="Chạm để nghe riêng từ \'' + esc(cleanW) + '\'" ' +
                'class="px-2 py-1 rounded-xl hover:bg-indigo-50 text-slate-900 hover:text-indigo-700 text-lg sm:text-2xl font-display font-extrabold transition">' +
                esc(origWord) +
              '</button>'
            );
          }).join(" ");
        } else {
          wordChipsHtml =
            '<span class="text-2xl sm:text-4xl font-display font-black text-slate-900 tracking-tight">' +
              esc(cur.displayWord || cur.target) +
            '</span>';
        }
        centerDisplayHtml =
          '<div class="space-y-2.5 max-w-2xl mx-auto">' +
            '<div class="flex flex-wrap items-center justify-center gap-1.5 leading-snug">' + wordChipsHtml + '</div>' +
            (cur.ipa ? '<p class="font-mono text-sm sm:text-base font-semibold text-indigo-600">' + esc(cur.ipa) + '</p>' : "") +
            '<p class="text-xs sm:text-sm text-slate-600 font-medium bg-slate-50 inline-block px-4 py-1.5 rounded-xl border border-slate-200/80">' +
              esc(cur.meaning) +
            '</p>' +
          '</div>';
      }

      var stripHtml = deck.map(function (it, i) {
        var sc = practicedMap[it.key] || 0;
        var isCur = i === idx;
        var cls = "bg-white border-slate-200 text-slate-600 hover:border-indigo-300";
        if (sc >= passThreshold) cls = "bg-emerald-50 border-emerald-300 text-emerald-700 font-bold";
        else if (sc > 0) cls = "bg-amber-50 border-amber-300 text-amber-800 font-bold";
        if (isCur) cls = (isJa ? "bg-rose-600 border-rose-600" : "bg-indigo-600 border-indigo-600") + " text-white font-extrabold shadow-sm";
        return (
          '<button type="button" data-ai-action="drill-jump" data-idx="' + i + '" class="w-9 h-9 rounded-xl border text-xs font-mono shrink-0 flex items-center justify-center transition ' + cls + '">' +
            (i + 1) +
          '</button>'
        );
      }).join("");

      return (
        '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
          '<div class="lg:col-span-8 academic-card overflow-hidden">' +
            '<div class="p-4 sm:p-5 bg-slate-50/80 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">' +
              '<div class="inline-flex p-1 rounded-2xl bg-slate-200/80">' +
                '<button type="button" data-ai-action="drill-cat" data-cat="VOCAB" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ' + (this.drillCategory === "VOCAB" ? ("bg-white " + (isJa ? "text-rose-700" : "text-indigo-700") + " shadow-sm") : "text-slate-600 hover:text-slate-900") + '">' +
                  '<i class="fa-solid fa-spell-check mr-1.5"></i>' + (isJa ? ("単語 Từ vựng (" + vocabCount + ")") : ("Từ vựng IPA (" + vocabCount + ")")) +
                '</button>' +
                '<button type="button" data-ai-action="drill-cat" data-cat="SENTENCE" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ' + (this.drillCategory === "SENTENCE" ? ("bg-white " + (isJa ? "text-rose-700" : "text-indigo-700") + " shadow-sm") : "text-slate-600 hover:text-slate-900") + '">' +
                  '<i class="fa-solid fa-quote-left mr-1.5"></i>' + (isJa ? ("例文・会話 Câu mẫu (" + sentCount + ")") : ("Mẫu câu bài học (" + sentCount + ")")) +
                '</button>' +
              '</div>' +
              '<div class="flex items-center gap-2">' +
                (isJa ? (
                  '<button type="button" data-ai-action="toggle-furigana" class="px-3 py-1 rounded-full border text-xs font-bold ' + (this.jpShowFurigana ? "bg-white border-slate-200 text-slate-700" : "bg-slate-900 border-slate-900 text-white") + '">' +
                    (this.jpShowFurigana ? "Ẩn Furigana" : "Hiện Furigana") +
                  '</button>'
                ) : "") +
                '<span class="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">' +
                  'Đạt chuẩn ≥' + passThreshold + '%: ' + masteredInDeck + '/' + deck.length +
                '</span>' +
              '</div>' +
            '</div>' +

            '<div class="px-4 sm:px-5 pt-3.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">' +
              stripHtml +
            '</div>' +

            '<div class="p-5 sm:p-8 text-center space-y-5">' +
              '<div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full ' + (isJa ? "bg-rose-50 text-rose-700" : "bg-indigo-50 text-indigo-700") + ' text-[11px] font-extrabold">' +
                '<i class="fa-solid fa-bullseye text-[10px]"></i>' +
                '<span>' + esc(cur.badge) + ' • Mục ' + (idx + 1) + '/' + deck.length + '</span>' +
              '</div>' +

              centerDisplayHtml +

              '<div class="flex flex-wrap items-center justify-center gap-2.5">' +
                '<button type="button" data-ai-action="drill-speak" data-rate="1.0" class="px-4 py-2 rounded-xl ' + (isJa ? "bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200/80" : "bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200/80") + ' border text-xs font-extrabold transition inline-flex items-center gap-1.5">' +
                  '<i class="fa-solid fa-volume-high"></i> ' + (isJa ? "Nghe giọng Nhật (1.0x)" : "Nghe mẫu (1.0x)") +
                '</button>' +
                '<button type="button" data-ai-action="drill-speak" data-rate="0.72" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition inline-flex items-center gap-1.5">' +
                  '<i class="fa-solid fa-turtle text-amber-600"></i> Nghe chậm (0.7x)' +
                '</button>' +
                (this.lastAudioBlobUrl ? (
                  '<button type="button" data-ai-action="play-self" class="px-4 py-2 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-cyan-800 border border-cyan-200 text-xs font-extrabold transition inline-flex items-center gap-1.5">' +
                    '<i class="fa-solid fa-headphones"></i> Nghe lại giọng bạn' +
                  '</button>'
                ) : "") +
              '</div>' +

              '<div class="pt-2 pb-1 flex flex-col items-center justify-center gap-3">' +
                '<button type="button" data-ai-action="drill-mic" class="ai-voice-orb ' + (this.isDrillListening ? "is-listening" : "") + ' w-20 h-20 sm:w-24 sm:h-24 rounded-full flex flex-col items-center justify-center text-white shadow-xl transition">' +
                  (this.isDrillListening
                    ? '<span class="ai-eq-bars is-live"><span></span><span></span><span></span><span></span><span></span></span>'
                    : '<i class="fa-solid fa-microphone text-2xl sm:text-3xl"></i>') +
                '</button>' +
                '<span class="text-xs font-bold ' + (this.isDrillListening ? "text-rose-600 animate-pulse" : "text-slate-500") + '">' +
                  (this.isDrillListening
                    ? (isJa ? "Đang lắng nghe tiếng Nhật (ja-JP)... Hãy đọc rõ từng phách!" : "Đang lắng nghe... Hãy đọc to và rõ ràng!")
                    : "Chạm vào Mic để bắt đầu chấm điểm phát âm") +
                '</span>' +
              '</div>' +

              (res ? (
                '<div class="max-w-xl mx-auto p-4 rounded-2xl border-2 text-left space-y-2.5 ' +
                  (res.score >= passThreshold ? "bg-emerald-50/60 border-emerald-400" : "bg-amber-50/60 border-amber-300") + '">' +
                  '<div class="flex items-center justify-between gap-3">' +
                    '<div class="flex items-center gap-3">' +
                      '<div class="w-12 h-12 rounded-2xl flex items-center justify-center font-mono font-black text-sm text-white shadow-sm ' +
                        (res.score >= passThreshold ? "bg-emerald-600" : "bg-amber-500") + '">' +
                        res.score + '%' +
                      '</div>' +
                      '<div>' +
                        '<h5 class="text-xs sm:text-sm font-extrabold text-slate-900">' +
                          (res.score >= 92 ? "🌟 Phát âm tuyệt vời chuẩn bản xứ!" : res.score >= passThreshold ? "✓ Đạt chuẩn! Phát âm rất rõ ràng" : "⚡ Khá gần đúng — chú ý trường âm và nhịp ngắt rõ hơn") +
                        '</h5>' +
                        '<p lang="' + (isJa ? "ja" : "en") + '" class="text-xs text-slate-600 ' + (isJa ? "font-jp" : "") + '">AI nghe được: <strong class="text-slate-900">"' + esc(res.transcript) + '"</strong></p>' +
                      '</div>' +
                    '</div>' +
                  '</div>' +
                '</div>'
              ) : "") +
            '</div>' +

            '<div class="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">' +
              '<button type="button" data-ai-action="drill-prev" ' + (idx === 0 ? "disabled" : "") + ' class="px-4 py-2 rounded-xl bg-white border border-slate-200 disabled:opacity-40 text-xs font-bold text-slate-700 hover:bg-slate-50 transition">' +
                '<i class="fa-solid fa-arrow-left mr-1"></i> Câu trước' +
              '</button>' +
              '<button type="button" data-ai-action="drill-next" class="px-5 py-2 rounded-xl ' + (isJa ? "bg-rose-600 hover:bg-rose-700" : "bg-indigo-600 hover:bg-indigo-700") + ' text-white text-xs font-extrabold shadow-sm transition">' +
                'Tiếp theo <i class="fa-solid fa-arrow-right ml-1"></i>' +
              '</button>' +
            '</div>' +
          '</div>' +

          '<aside class="lg:col-span-4 space-y-4">' +
            '<div class="academic-card p-5 space-y-3">' +
              '<span class="text-[10px] font-extrabold uppercase tracking-wider ' + (isJa ? "text-rose-600" : "text-indigo-600") + ' block">' +
                (isJa ? ("BÍ QUYẾT PHÁT ÂM CHUẨN TOKYO • " + formatJpUnitLabel(unitObj.lesson, true).toUpperCase()) : ("BÍ QUYẾT PHÁT ÂM NGÀY " + unitObj.day)) +
              '</span>' +
              '<h4 class="text-sm font-display font-extrabold text-slate-900">' + (isJa ? "3 Nguyên tắc Vàng khi Shadowing Tiếng Nhật" : "Lộ trình 3 bước chuẩn App") + '</h4>' +
              '<div class="space-y-2 text-xs text-slate-600 leading-relaxed">' +
                (isJa
                  ? '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100"><strong>1. Nhịp Mora (拍) đều đặn:</strong> Giữ trường âm (<code>おう・えい・ー</code>) đủ 2 phách và dừng 1 phách ở âm ngắt <code>っ</code>.</div>' +
                    '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100"><strong>2. Cao độ Pitch Accent:</strong> Nghe mẫu 0.7x để bắt đúng chỗ hạ giọng tự nhiên của giọng chuẩn Tokyo.</div>' +
                    '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100"><strong>3. Ghép vào Kaiwa với AI Sensei:</strong> Chuyển sang <em>Bước 2: Nhập vai Kaiwa</em> để đặt câu sống động với Sensei!</div>'
                  : '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100"><strong>1. Nghe mẫu 1.0x & 0.7x:</strong> Bắt chước trọng âm và âm đuôi (/s/, /z/, /t/, /d/).</div>' +
                    '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100"><strong>2. Thu âm & So sánh:</strong> Bấm <em>Nghe lại giọng bạn</em> để tự phát hiện chỗ lướt âm.</div>' +
                    '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100"><strong>3. Sang Nhập vai AI:</strong> Khi đạt ≥80% từ & câu, chuyển sang Tab <em>2. Nhập vai bài học</em> để ghép vào hội thoại!</div>') +
              '</div>' +
              '<button type="button" data-ai-action="set-mode" data-mode="ROLEPLAY" class="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition flex items-center justify-center gap-2">' +
                '<i class="fa-solid fa-masks-theater"></i> ' + (isJa ? "Sang Bước 2: Nhập Vai Kaiwa →" : "Sang Bước 2: Nhập Vai Tình Huống →") +
              '</button>' +
            '</div>' +
          '</aside>' +
        '</div>'
      );
    },

    // ========================================================================
    // SUB-VIEW 2 & 3: GUIDED ROLEPLAY MISSION & 1-ON-1 FREE TALK / VOICE CALL
    // ========================================================================
    renderConversationWorkspace: function (unitObj, statObj) {
      var isJa = this.lang === "ja";
      var isRoleplay = this.mode === "ROLEPLAY";
      var scenariosDict = isJa ? JP_SCENARIOS : EN_SCENARIOS;
      var activeScenarioId = isJa
        ? (isRoleplay ? "jp_lesson" : this.jpScenarioId)
        : (isRoleplay ? "roadmap_day" : this.scenarioId);
      var sc = scenariosDict[activeScenarioId] || (isJa ? JP_SCENARIOS.jp_lesson : EN_SCENARIOS.roadmap_day);
      var msgList = this.getActiveMessages();
      var lastAi = this.getLastAi();
      var self = this;

      var targetWords = (unitObj.vocab || []).slice(0, 8);
      var usedMap = isJa ? this.jpRoleplayUsedWords : this.roleplayUsedWords;
      var usedWordCount = targetWords.filter(function (v) {
        if (isJa) {
          var kw = String(v.kanji || v.kana || "").trim();
          return Boolean(usedMap[kw]);
        }
        return Boolean(usedMap[cleanWordForSpeech(v.word).toLowerCase()]);
      }).length;

      var turnCount = isJa ? this.jpRoleplayTurnCount : this.roleplayTurnCount;
      var unitBadgeTitle = isJa
        ? ("JLPT " + getLevelForJpLesson(unitObj.lesson) + " • " + formatJpUnitLabel(unitObj.lesson, true))
        : ("Ngày " + unitObj.day);

      var chatHtml = msgList.map(function (m) {
        if (m.role === "ai") {
          return (
            '<div class="flex items-start gap-3 max-w-3xl">' +
              '<div class="w-9 h-9 rounded-2xl bg-gradient-to-br ' + (isJa ? "from-rose-600 to-amber-600" : "from-indigo-600 to-violet-600") + ' text-white flex items-center justify-center text-xs font-display font-extrabold shrink-0 mt-0.5 shadow-sm">' +
                '<i class="fa-solid ' + esc(sc.avatar) + '"></i>' +
              '</div>' +
              '<div class="bg-white border border-slate-200/90 rounded-2xl rounded-tl-md p-4 shadow-sm space-y-2 flex-1">' +
                '<div class="flex items-center justify-between gap-2">' +
                  '<span class="text-xs font-extrabold ' + (isJa ? "text-rose-700" : "text-indigo-700") + '">' + esc(sc.name) + ' <span class="font-medium text-slate-400">• ' + esc(isRoleplay ? ("Nhiệm vụ " + unitBadgeTitle) : sc.role) + '</span></span>' +
                  '<div class="flex gap-1.5">' +
                    '<button type="button" data-ai-action="speak-msg" data-msg-id="' + esc(m.id) + '" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-900 hover:text-white text-[11px] font-bold text-slate-700 transition"><i class="fa-solid fa-volume-high mr-1"></i>Nghe</button>' +
                    (m.textVi ? '<button type="button" data-ai-action="toggle-vi" data-msg-id="' + esc(m.id) + '" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-amber-50 hover:text-amber-800 text-[11px] font-bold text-slate-600 transition">Dịch</button>' : "") +
                  '</div>' +
                '</div>' +
                (isJa && self.jpShowFurigana && m.reading && self.showSubtitles
                  ? '<p lang="ja" class="text-[11.5px] font-jp text-rose-600 font-medium leading-relaxed">' + esc(m.reading) + '</p>'
                  : "") +
                '<p lang="' + (isJa ? "ja" : "en") + '" class="text-sm text-slate-900 ' + (isJa ? "font-jp font-bold leading-[1.85]" : "leading-relaxed") + ' transition ' + (self.showSubtitles ? "" : "blur-sm hover:blur-none select-none") + '">' + esc(m.text) + '</p>' +
                (m.showVi && m.textVi ? '<p class="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200/80 leading-relaxed">' + esc(m.textVi) + '</p>' : "") +
              '</div>' +
            '</div>'
          );
        }

        var fb = m.feedback;
        var fbBlock = "";
        if (fb) {
          var usedBadges = (fb.usedTargetWords || []).map(function (uw) {
            return '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">✓ Đã dùng từ bài học: ' + esc(uw) + '</span>';
          }).join("");

          var tipsHtml = (fb.pronunciationTips || []).map(function (pt) {
            if (!pt || (!pt.word && !pt.tip)) return "";
            return (
              '<div class="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/70 text-[11px] text-amber-950 flex items-start gap-2">' +
                '<i class="fa-solid fa-ear-listen text-amber-600 mt-0.5 shrink-0"></i>' +
                '<div><strong>' + esc(pt.word || "Phát âm") + '</strong>' + (pt.ipa ? (' <span class="font-mono text-amber-700">(' + esc(pt.ipa) + ')</span>') : "") + ': ' + esc(pt.tip || "") + '</div>' +
              '</div>'
            );
          }).join("");

          fbBlock =
            '<div class="max-w-3xl ml-auto rounded-2xl bg-white border ' + (fb.isPerfect ? "border-emerald-200" : "border-amber-200") + ' p-4 shadow-sm space-y-3 text-xs">' +
              '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<div class="flex items-center gap-2 font-extrabold ' + (fb.isPerfect ? "text-emerald-700" : "text-amber-800") + '">' +
                  '<i class="fa-solid ' + (fb.isPerfect ? "fa-circle-check text-emerald-600" : "fa-wand-magic-sparkles text-amber-500") + '"></i>' +
                  '<span>' + esc(fb.praise) + '</span>' +
                '</div>' +
                '<span class="px-2.5 py-0.5 rounded-full font-mono font-extrabold text-[11px] ' + (fb.grammarScore >= 90 ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900") + '">' +
                  (isJa ? "Ngữ pháp・Trợ từ: " : "Ngữ pháp: ") + (fb.grammarScore || 92) + '%' +
                '</span>' +
              '</div>' +
              (usedBadges ? '<div class="flex flex-wrap gap-1.5">' + usedBadges + '</div>' : "") +
              (!fb.isPerfect
                ? '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
                    '<div class="p-3 rounded-xl bg-rose-50/60 border border-rose-200/70"><span class="text-[10px] font-bold uppercase text-rose-600 block mb-0.5">Câu bạn nói</span><span lang="' + (isJa ? "ja" : "en") + '" class="line-through text-slate-500 ' + (isJa ? "font-jp" : "") + '">' + esc(m.text) + '</span></div>' +
                    '<div class="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/80"><span class="text-[10px] font-bold uppercase text-emerald-700 block mb-0.5">' + (isJa ? "Chuẩn ngữ pháp Nhật" : "Diễn đạt chuẩn hơn") + '</span>' +
                      (isJa && self.jpShowFurigana && fb.correctedReading ? '<span lang="ja" class="text-[11px] font-jp text-emerald-700 block">' + esc(fb.correctedReading) + '</span>' : "") +
                      '<span lang="' + (isJa ? "ja" : "en") + '" class="font-bold text-emerald-950 ' + (isJa ? "font-jp" : "") + '">' + esc(fb.corrected) + '</span>' +
                    '</div>' +
                  '</div>'
                : "") +
              '<p class="text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">' + esc(fb.explanationVi) + '</p>' +
              tipsHtml +
              '<div class="p-3.5 rounded-xl ' + (isJa ? "bg-rose-50/40 border-rose-100" : "bg-indigo-50/50 border-indigo-100") + ' border space-y-2">' +
                '<div class="flex flex-wrap items-center justify-between gap-2">' +
                  '<span class="font-extrabold ' + (isJa ? "text-rose-900" : "text-indigo-900") + '">' + (isJa ? "Cách người Nhật bản xứ thường nói:" : "Câu mẫu chuẩn người bản xứ:") + '</span>' +
                  '<div class="flex gap-1.5">' +
                    '<button type="button" data-ai-action="speak-native" data-msg-id="' + esc(m.id) + '" class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 font-bold hover:bg-slate-50 transition"><i class="fa-solid fa-volume-high mr-1"></i>Nghe mẫu</button>' +
                    '<button type="button" data-ai-action="shadow" data-msg-id="' + esc(m.id) + '" class="px-2.5 py-1 rounded-lg ' + (isJa ? "bg-rose-600 hover:bg-rose-700" : "bg-indigo-600 hover:bg-indigo-700") + ' text-white font-bold transition"><i class="fa-solid fa-microphone mr-1"></i>Nhại lại chấm %</button>' +
                  '</div>' +
                '</div>' +
                (isJa && self.jpShowFurigana && fb.nativeReading ? '<p lang="ja" class="text-[11px] font-jp text-rose-700">' + esc(fb.nativeReading) + '</p>' : "") +
                '<p lang="' + (isJa ? "ja" : "en") + '" class="text-sm font-bold text-slate-900 ' + (isJa ? "font-jp" : "") + '">"' + esc(fb.nativeWay) + '"</p>' +
                '<div id="shadow-' + esc(m.id) + '"></div>' +
              '</div>' +
            '</div>';
        }

        return (
          '<div class="space-y-2.5">' +
            '<div class="flex justify-end"><div lang="' + (isJa ? "ja" : "en") + '" class="max-w-2xl ' + (isJa ? "bg-slate-900 font-jp" : "bg-indigo-600") + ' text-white rounded-2xl rounded-tr-md px-4 py-3 text-sm font-medium shadow-sm">' + esc(m.text) + '</div></div>' +
            fbBlock +
          '</div>'
        );
      }).join("");

      var hintsHtml = "";
      if (lastAi && lastAi.starters && lastAi.starters.length) {
        hintsHtml =
          '<div class="space-y-1.5">' +
            '<span class="text-[11px] font-bold text-slate-500 flex items-center gap-1.5">' +
              '<i class="fa-regular fa-lightbulb text-amber-500"></i>' +
              '<span>Gợi ý mẫu câu trả lời (Bấm loa để nghe thử hoặc chạm vào câu để dùng):</span>' +
            '</span>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' +
              lastAi.starters.map(function (st, i) {
                var stReading = (isJa && lastAi.startersReading && lastAi.startersReading[i]) ? lastAi.startersReading[i] : "";
                return (
                  '<div class="flex items-start gap-1.5 p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/90 transition">' +
                    '<button type="button" data-ai-action="speak-starter" data-idx="' + i + '" class="w-7 h-7 rounded-lg bg-white border border-slate-200 ' + (isJa ? "text-rose-600 hover:bg-rose-600" : "text-indigo-600 hover:bg-indigo-600") + ' hover:text-white text-[11px] flex items-center justify-center shrink-0 transition mt-0.5" title="Nghe đọc mẫu gợi ý">' +
                      '<i class="fa-solid fa-volume-high"></i>' +
                    '</button>' +
                    '<button type="button" data-ai-action="starter" data-idx="' + i + '" class="text-left flex-1 min-w-0">' +
                      (isJa && self.jpShowFurigana && stReading ? '<span lang="ja" class="block text-[10.5px] font-jp text-rose-600 leading-snug">' + esc(stReading) + '</span>' : "") +
                      '<span lang="' + (isJa ? "ja" : "en") + '" class="block text-xs text-slate-800 font-semibold leading-snug ' + (isJa ? "font-jp" : "") + '">"' + esc(st) + '"</span>' +
                    '</button>' +
                  '</div>'
                );
              }).join("") +
            '</div>' +
          '</div>';
      }

      var scenarioRowHtml = "";
      if (!isRoleplay) {
        scenarioRowHtml =
          '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">' +
            Object.keys(scenariosDict).map(function (k) {
              var it = scenariosDict[k];
              var act = it.id === activeScenarioId;
              var labelRole = it.id === "roadmap_day"
                ? ("Ngày " + unitObj.day + " (48 Ngày)")
                : (it.id === "jp_lesson" ? unitBadgeTitle : it.badge);
              return (
                '<button type="button" data-ai-action="scenario" data-id="' + esc(it.id) + '" class="p-3 rounded-2xl text-left border transition flex items-center gap-2.5 ' +
                (act
                  ? (isJa ? "bg-rose-50/80 text-slate-900 border-rose-500 ring-2 ring-rose-500/10" : "bg-indigo-50/80 text-slate-900 border-indigo-500 ring-2 ring-indigo-500/10")
                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-400") + '">' +
                  '<div class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs ' + (act ? ((isJa ? "bg-rose-600" : "bg-indigo-600") + " text-white shadow-sm") : "bg-slate-100 text-slate-600") + '">' +
                    '<i class="fa-solid ' + esc(it.avatar) + '"></i>' +
                  '</div>' +
                  '<div class="min-w-0">' +
                    '<div class="text-xs font-display font-extrabold text-slate-900 truncate">' + esc(it.name) + '</div>' +
                    '<div class="text-[10px] font-semibold ' + (isJa ? "text-rose-600" : "text-indigo-600") + ' truncate">' + esc(labelRole) + '</div>' +
                  '</div>' +
                '</button>'
              );
            }).join("") +
          '</div>';
      }

      var firstPattern = isJa
        ? (((unitObj.grammar || [])[0] && ((unitObj.grammar[0].pattern || unitObj.grammar[0].title))) || "")
        : String(unitObj.formula || "").split("•")[0].trim();

      return (
        '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
          '<div class="lg:col-span-8 space-y-4">' +
            (scenarioRowHtml ? '<div class="academic-card p-3.5 sm:p-4 space-y-2.5">' + scenarioRowHtml + '</div>' : "") +

            '<div class="academic-card px-4 py-3 flex flex-wrap items-center justify-between gap-2">' +
              '<div class="flex flex-wrap items-center gap-2">' +
                (!isRoleplay ? (
                  '<button type="button" data-ai-action="toggle-handsfree" id="aiVoiceCallOrb" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition inline-flex items-center gap-2 border ' +
                    (this.handsFreeCall
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                      : "bg-white hover:bg-emerald-50 text-slate-700 border-slate-200") + '">' +
                    '<i class="fa-solid fa-phone-volume ' + (this.handsFreeCall ? "animate-bounce" : "text-emerald-600") + '"></i>' +
                    '<span>' + (this.handsFreeCall ? "Đang gọi Rảnh tay (Tự bật Mic)" : "Chế độ Gọi Thoại 1-1") + '</span>' +
                  '</button>'
                ) : (
                  '<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-extrabold">' +
                    '<i class="fa-solid fa-flag-checkered text-amber-600"></i>' +
                    '<span>Tiến độ Nhiệm vụ: ' + Math.min(turnCount, this.roleplayTargetTurns) + '/' + this.roleplayTargetTurns + ' lượt nói</span>' +
                  '</span>'
                )) +

                '<div class="inline-flex rounded-xl bg-slate-100 p-0.5 border border-slate-200/80">' +
                  [{ r: 0.8, lbl: "0.8x" }, { r: 0.95, lbl: "Chuẩn" }, { r: 1.08, lbl: "1.1x" }].map(function (sp) {
                    var isSp = Math.abs(self.voiceSpeed - sp.r) < 0.04;
                    return '<button type="button" data-ai-action="set-speed" data-speed="' + sp.r + '" class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ' + (isSp ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800") + '">' + sp.lbl + '</button>';
                  }).join("") +
                '</div>' +
              '</div>' +

              '<div class="flex flex-wrap items-center gap-1.5">' +
                (isJa ? (
                  '<button type="button" data-ai-action="toggle-furigana" class="px-3 py-1.5 rounded-xl border text-xs font-bold transition ' + (this.jpShowFurigana ? "bg-white border-slate-200 text-slate-700" : "bg-slate-900 border-slate-900 text-white") + '">' +
                    'ふりがな' +
                  '</button>'
                ) : "") +
                '<button type="button" data-ai-action="' + (isRoleplay ? "reset-roleplay" : "new-topic") + '" class="px-3 py-1.5 rounded-xl ' + (isJa ? "bg-rose-50 hover:bg-rose-100 text-rose-700" : "bg-indigo-50 hover:bg-indigo-100 text-indigo-700") + ' text-xs font-bold transition">' +
                  '<i class="fa-solid fa-shuffle mr-1"></i>' + (isRoleplay ? "Đổi tình huống" : "Chủ đề mới") +
                '</button>' +
                '<button type="button" data-ai-action="subtitles" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition">' +
                  (this.showSubtitles ? '<i class="fa-regular fa-eye-slash mr-1"></i>Ẩn chữ' : '<i class="fa-regular fa-eye mr-1"></i>Hiện chữ') +
                '</button>' +
              '</div>' +
            '</div>' +

            '<div id="ai-chat-box" class="academic-card p-4 sm:p-5 bg-slate-50/60 space-y-4 min-h-[260px] max-h-[48dvh] sm:max-h-[440px] overflow-y-auto">' +
              chatHtml +
              (this.isLoading ? '<div class="flex items-center gap-2 text-xs font-bold ' + (isJa ? "text-rose-600" : "text-indigo-600") + ' pl-2"><i class="fa-solid fa-circle-notch fa-spin"></i><span>' + esc(sc.name) + ' đang chấm ngữ pháp & phản hồi...</span></div>' : "") +
            '</div>' +

            '<div class="academic-card p-3.5 sm:p-5 space-y-3.5">' +
              hintsHtml +
              '<div class="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">' +
                '<button type="button" data-ai-action="mic" class="px-5 py-3 rounded-2xl font-extrabold text-xs text-white shadow-md transition inline-flex items-center justify-center gap-2.5 shrink-0 ' + (this.isRecording ? "bg-rose-600 ring-4 ring-rose-500/25" : "bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700") + '">' +
                  (this.isRecording
                    ? '<span class="ai-eq-bars is-live"><span></span><span></span><span></span><span></span></span><span>Đang nghe... (Chạm để dừng)</span>'
                    : ('<i class="fa-solid fa-microphone text-sm"></i><span>' + (isJa ? "Chạm để nói tiếng Nhật" : "Chạm để nói tiếng Anh") + '</span>')) +
                '</button>' +
                '<div class="flex-1 flex gap-2 min-w-0">' +
                  '<input id="ai-speaking-input" lang="' + (isJa ? "ja" : "en") + '" type="text" value="' + esc(this.liveTranscript) + '" placeholder="' + (isJa ? "Hoặc gõ tiếng Nhật (漢字 / ひらがな) tại đây..." : "Hoặc gõ câu trả lời tiếng Anh tại đây...") + '" class="flex-1 min-w-0 px-3.5 py-3 rounded-2xl bg-slate-50 focus:bg-white border border-slate-200 focus:border-slate-600 focus:outline-none text-xs sm:text-sm text-slate-900 ' + (isJa ? "font-jp" : "") + '" />' +
                  '<button type="button" data-ai-action="send" class="px-4 sm:px-5 py-3 rounded-2xl ' + (isJa ? "bg-slate-900 hover:bg-slate-800" : "bg-indigo-600 hover:bg-indigo-700") + ' text-white font-extrabold text-xs shadow-sm transition inline-flex items-center justify-center gap-1.5 shrink-0">' +
                    '<span>Gửi</span>' +
                    '<i class="fa-solid fa-paper-plane text-[10px]"></i>' +
                  '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<aside class="lg:col-span-4 space-y-4">' +
            '<div class="academic-card p-5 space-y-3.5 border-2 ' + (statObj.roleplayDone ? "border-emerald-300 bg-emerald-50/20" : (isJa ? "border-rose-100" : "border-indigo-100")) + '">' +
              '<div class="flex items-center justify-between">' +
                '<span class="text-[10px] font-extrabold uppercase tracking-wider ' + (isJa ? "text-rose-600" : "text-indigo-600") + '">MỤC TIÊU KAIWA • ' + esc(unitBadgeTitle.toUpperCase()) + '</span>' +
                (statObj.roleplayDone
                  ? '<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">✓ Hoàn thành</span>'
                  : '<span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">+25 XP</span>') +
              '</div>' +

              (firstPattern ? (
                '<div class="p-3 rounded-xl ' + (isJa ? "bg-rose-50/70 border-rose-100" : "bg-indigo-50/70 border-indigo-100") + ' border space-y-1">' +
                  '<span class="text-[10px] font-extrabold uppercase ' + (isJa ? "text-rose-700" : "text-indigo-700") + ' block">' + (isJa ? "Mẫu ngữ pháp (文法) gợi ý áp dụng:" : "Cấu trúc cần áp dụng:") + '</span>' +
                  '<p lang="' + (isJa ? "ja" : "en") + '" class="' + (isJa ? "font-jp" : "font-mono") + ' text-xs font-bold text-slate-900 leading-relaxed">' + esc(firstPattern) + '</p>' +
                '</div>'
              ) : "") +

              '<div class="space-y-2">' +
                '<div class="flex items-center justify-between text-xs">' +
                  '<span class="font-extrabold text-slate-800">Từ khóa thử thách đưa vào câu nói:</span>' +
                  '<span class="font-mono font-bold text-emerald-700">' + usedWordCount + '/' + targetWords.length + '</span>' +
                '</div>' +
                '<div class="flex flex-wrap gap-1.5">' +
                  targetWords.map(function (v) {
                    if (isJa) {
                      var jpW = String(v.kanji || v.kana || "").trim();
                      var jpSpk = String(v.kana || jpW).trim();
                      var jpUsed = Boolean(self.jpRoleplayUsedWords[jpW]);
                      return (
                        '<button type="button" data-ai-action="speak-word" data-word="' + esc(jpSpk) + '" ' +
                          'title="' + esc((v.kana ? (v.kana + " — ") : "") + (v.meaning || "")) + '" ' +
                          'lang="ja" class="px-2.5 py-1 rounded-xl border text-xs font-jp font-bold transition inline-flex items-center gap-1 ' +
                          (jpUsed
                            ? "bg-emerald-100 border-emerald-400 text-emerald-900"
                            : "bg-white hover:bg-rose-50 border-slate-200 text-slate-800") + '">' +
                          (jpUsed ? '<i class="fa-solid fa-check text-[10px] text-emerald-600"></i>' : '<i class="fa-solid fa-volume-low text-[10px] text-rose-500"></i>') +
                          '<span>' + esc(jpW) + '</span>' +
                        '</button>'
                      );
                    }
                    var cleanW = cleanWordForSpeech(v.word);
                    var isUsed = Boolean(self.roleplayUsedWords[cleanW.toLowerCase()]);
                    return (
                      '<button type="button" data-ai-action="speak-word" data-word="' + esc(cleanW) + '" ' +
                        'title="' + esc(v.meaning) + ' — Bấm để nghe phát âm" ' +
                        'class="px-2.5 py-1 rounded-xl border text-xs font-bold transition inline-flex items-center gap-1 ' +
                        (isUsed
                          ? "bg-emerald-100 border-emerald-400 text-emerald-900"
                          : "bg-white hover:bg-indigo-50 border-slate-200 text-slate-700") + '">' +
                        (isUsed ? '<i class="fa-solid fa-check text-[10px] text-emerald-600"></i>' : '<i class="fa-solid fa-volume-low text-[10px] text-indigo-500"></i>') +
                        '<span>' + esc(cleanW) + '</span>' +
                      '</button>'
                    );
                  }).join("") +
                '</div>' +
                '<p class="text-[11px] text-slate-500 leading-relaxed">Chạm vào từ bất kỳ để nghe phát âm chuẩn và thử ghép từ đó khi trò chuyện cùng AI!</p>' +
              '</div>' +
            '</div>' +
          '</aside>' +
        '</div>'
      );
    },

    renderDayPickerModalHtml: function () {
      if (!this.showDayPickerModal) return "";
      var rm = window.Roadmap48Data;
      if (!rm) return "";
      var self = this;

      return (
        '<div class="fixed inset-0 z-[10006] bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4" onclick="if(event.target===this){AiSpeakingCoach.showDayPickerModal=false;AiSpeakingCoach.render();}">' +
          '<div class="bg-white rounded-3xl max-w-2xl w-full max-h-[85dvh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 view-animate">' +
            '<div class="p-4 sm:p-5 bg-slate-900 text-white flex items-center justify-between">' +
              '<div>' +
                '<span class="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-300 block">CHỌN BÀI LUYỆN NÓI THEO KHÓA 48 NGÀY</span>' +
                '<h3 class="text-base font-display font-extrabold">48 Ngày Lấy Gốc — AI Speaking</h3>' +
              '</div>' +
              '<button type="button" data-ai-action="open-day-picker" class="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"><i class="fa-solid fa-xmark"></i></button>' +
            '</div>' +
            '<div class="p-4 sm:p-5 overflow-y-auto space-y-4">' +
              rm.phases.map(function (p) {
                var pDays = rm.days.filter(function (d) { return d.phaseId === p.id; });
                return (
                  '<div class="space-y-2">' +
                    '<h4 class="text-xs font-extrabold text-indigo-700 uppercase tracking-wider">' + esc(p.name) + ' — ' + esc(p.title) + '</h4>' +
                    '<div class="grid grid-cols-2 sm:grid-cols-3 gap-2">' +
                      pDays.map(function (d) {
                        var unlocked = !window.App || typeof window.App.isRoadmapDayUnlocked !== "function" || window.App.isRoadmapDayUnlocked(d.day);
                        var isSel = d.day === self.selectedDay;
                        var st = self.getDaySummaryForRoadmap(d.day);
                        var shortT = String(d.title || "").replace(/^UNIT\s*\d+:\s*/i, "");
                        return (
                          '<button type="button" data-ai-action="pick-day" data-day="' + d.day + '" class="p-2.5 rounded-xl border text-left transition flex items-start gap-2 ' +
                            (isSel
                              ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                              : unlocked
                              ? "bg-white hover:border-indigo-400 border-slate-200 text-slate-800"
                              : "bg-slate-50 border-slate-200 text-slate-400 opacity-75") + '">' +
                            '<span class="px-1.5 py-0.5 rounded-md font-mono text-[11px] font-extrabold shrink-0 ' + (isSel ? "bg-white/20 text-white" : "bg-slate-100 text-slate-700") + '">' +
                              String(d.day).padStart(2, "0") +
                            '</span>' +
                            '<div class="min-w-0 flex-1">' +
                              '<p class="text-xs font-bold truncate">' + esc(shortT) + '</p>' +
                              '<p class="text-[10px] ' + (isSel ? "text-indigo-100" : "text-slate-500") + '">' +
                                (!unlocked ? "🔒 Đang khóa" : (st.roleplayDone ? "✓ Đã xong Nhiệm vụ" : (st.practicedCount ? ("Đã tập " + st.practicedCount + " mục") : "Sẵn sàng luyện"))) +
                              '</p>' +
                            '</div>' +
                          '</button>'
                        );
                      }).join("") +
                    '</div>' +
                  '</div>'
                );
              }).join("") +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },

    renderJpLessonPickerModalHtml: function () {
      if (!this.showJpLessonPickerModal) return "";
      var tabLvl = this.jpPickerTabLevel || this.selectedJpLevel || "N5";
      var data = getJpDataByLevel(tabLvl);
      var lessons = (data && data.lessons) || [];
      var self = this;

      return (
        '<div id="jpAiLessonPickerModal" class="fixed inset-0 z-[10006] bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4" onclick="if(event.target===this){AiSpeakingCoach.showJpLessonPickerModal=false;AiSpeakingCoach.render();}">' +
          '<div class="bg-white rounded-3xl max-w-2xl w-full max-h-[85dvh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 view-animate">' +
            '<div class="p-4 sm:p-5 bg-slate-950 text-white flex items-center justify-between">' +
              '<div>' +
                '<span class="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-300 block">CHỌN BÀI / CHƯƠNG LUYỆN KAIWA TIẾNG NHẬT (111 BÀI)</span>' +
                '<h3 class="text-base font-display font-extrabold">AI Kaiwa Sensei — JLPT N5 · N4 · N3 · N2 · N1</h3>' +
              '</div>' +
              '<button type="button" data-ai-action="open-jp-picker" class="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"><i class="fa-solid fa-xmark"></i></button>' +
            '</div>' +
            '<div class="px-4 pt-3 pb-2 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-1.5">' +
              ["N5", "N4", "N3", "N2", "N1"].map(function (lv) {
                var m = JP_LEVEL_META[lv];
                var act = lv === tabLvl;
                return (
                  '<button type="button" data-ai-action="jp-picker-tab" data-level="' + lv + '" class="px-3 py-1.5 rounded-xl border text-xs font-extrabold transition ' +
                    (act ? m.pillAct : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100") + '">' +
                    'JLPT ' + lv + ' (' + m.range + ')' +
                  '</button>'
                );
              }).join("") +
            '</div>' +
            '<div class="p-4 sm:p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2">' +
              lessons.map(function (l) {
                var isSel = l.lesson === self.selectedJpLesson;
                var st = self.getJpLessonSummary(l.lesson);
                var unitLbl = formatJpUnitLabel(l.lesson, true);
                return (
                  '<button type="button" data-ai-action="pick-jp-lesson" data-lesson="' + l.lesson + '" class="p-3 rounded-2xl border text-left transition flex items-start gap-2.5 ' +
                    (isSel ? "bg-slate-900 border-slate-900 text-white shadow-sm" : "bg-white hover:border-rose-400 border-slate-200 text-slate-800") + '">' +
                    '<span class="px-2 py-0.5 rounded-lg font-mono text-[11px] font-extrabold shrink-0 ' + (isSel ? "bg-rose-500 text-white" : "bg-slate-100 text-slate-700") + '">' +
                      esc(unitLbl) +
                    '</span>' +
                    '<div class="min-w-0 flex-1">' +
                      '<p lang="ja" class="text-xs font-jp font-bold truncate">' + esc(l.title || unitLbl) + '</p>' +
                      '<p class="text-[10.5px] ' + (isSel ? "text-slate-300" : "text-slate-500") + '">' +
                        (st.roleplayDone ? "✓ Đã hoàn thành Nhiệm vụ Kaiwa" : (st.practicedCount ? ("Đã tập " + st.practicedCount + " mục") : "Sẵn sàng luyện nói")) +
                      '</p>' +
                    '</div>' +
                  '</button>'
                );
              }).join("") +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },

    renderKeyModalHtml: function () {
      if (!this.showKeyModal) return "";
      var adminKey = this.getActiveAdminKeyLabel();
      return (
        '<div class="fixed inset-0 z-[10005] bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4">' +
          '<div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-slate-200 view-animate">' +
            '<div class="flex items-center justify-between">' +
              '<h3 class="text-base font-display font-extrabold text-slate-900">Quản Lý Key API & Động Cơ AI</h3>' +
              '<button type="button" data-ai-action="close-key" class="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark"></i></button>' +
            '</div>' +

            '<div class="p-3.5 rounded-xl border ' + (adminKey ? "bg-emerald-50/70 border-emerald-200" : "bg-amber-50/70 border-amber-200") + ' text-xs space-y-1">' +
              '<div class="flex items-center justify-between font-extrabold">' +
                '<span class="' + (adminKey ? "text-emerald-900" : "text-amber-950") + '">1. Key API Học Phần (Admin cấp):</span>' +
                '<span class="px-2 py-0.5 rounded-full text-[10px] ' + (adminKey ? "bg-emerald-600 text-white" : "bg-amber-400 text-slate-950") + '">' + (adminKey ? "ĐÃ MỞ KHÓA" : "CHƯA KÍCH HOẠT") + '</span>' +
              '</div>' +
              '<p class="text-[11px] ' + (adminKey ? "text-emerald-800 font-mono font-bold" : "text-amber-900") + '">' +
                (adminKey ? ("Mã đang liên kết: " + esc(adminKey)) : "Chuyển sang tab Tiếng Nhật AI để nhập mã anyht-... hoặc inbox Admin nhận Key.") +
              '</p>' +
            '</div>' +

            '<div class="text-xs text-slate-600 space-y-2 leading-relaxed">' +
              '<p class="font-extrabold text-slate-900">2. Key AI Đối Thoại (Google Gemini / Groq Llama-3.3):</p>' +
              (this.hasCustomKey
                ? '<div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 font-bold flex items-center gap-2"><i class="fa-solid fa-circle-check text-indigo-600"></i><span>Đã kết nối ' + esc(this.activeEngineLabel) + '! Sẵn sàng hội thoại Anh – Nhật.</span></div>'
                : "") +
              '<p>Bạn có thể dùng sẵn Cloud AI của hệ thống hoặc dán mã Key AI riêng để tăng tốc độ phản hồi tối đa:</p>' +
              '<p>• <strong>Google Gemini Key</strong> (<code>AIza...</code>) — <em>aistudio.google.com/apikey</em></p>' +
              '<p>• <strong>Groq Llama-3.3 Key</strong> (<code>gsk_...</code>) — <em>console.groq.com/keys</em></p>' +
            '</div>' +
            '<input id="ai-api-key-input" type="password" value="' + esc(localStorage.getItem("anyht_ai_api_key") || "") + '" placeholder="Dán mã AIza... hoặc gsk_... tại đây" class="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:outline-none text-xs font-mono text-slate-900" />' +
            '<div class="flex justify-end gap-2 pt-1">' +
              '<button type="button" data-ai-action="close-key" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">Đóng</button>' +
              '<button type="button" data-ai-action="save-key" class="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm">Lưu Key AI</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },

    render: function () {
      var mount = document.getElementById("mainView");
      if (!mount || !window.App || window.App.state.activeTab !== "ai_speaking") return;

      var isJa = this.lang === "ja";
      var keyModalHtml = this.renderKeyModalHtml();

      if (isJa && !this.hasJapaneseKeyAccess()) {
        mount.innerHTML =
          '<div class="space-y-5 view-animate">' +
            this.renderLanguageSwitcherBar() +
            ((window.App && typeof window.App.renderModuleKeyGate === "function")
              ? window.App.renderModuleKeyGate("ai_jp")
              : this.renderJapaneseKeyGateHtml()) +
            keyModalHtml +
          '</div>';
        return;
      }

      if (!isJa && !this.hasEnglishKeyAccess()) {
        mount.innerHTML =
          '<div class="space-y-5 view-animate">' +
            this.renderLanguageSwitcherBar() +
            ((window.App && typeof window.App.renderModuleKeyGate === "function")
              ? window.App.renderModuleKeyGate("ai_en")
              : "") +
            keyModalHtml +
          '</div>';
        return;
      }

      if (isJa) {
        var jpObj = this.getCurrentJpLessonObj() || { lesson: 1, title: "Bài 1", vocab: [], grammar: [] };
        var jpLvl = getLevelForJpLesson(jpObj.lesson);
        var jpMeta = JP_LEVEL_META[jpLvl] || JP_LEVEL_META.N5;
        var jpStat = this.getJpLessonStat(jpObj.lesson);
        var jpPracticedTotal = Object.keys(jpStat.practicedItems || {}).length;
        var activeAppJpLesson = (window.App.state && window.App.state.activeJpLesson) || 1;
        var adminKeyLbl = this.getActiveAdminKeyLabel();

        mount.innerHTML =
          '<div class="space-y-5 view-animate">' +
            this.renderLanguageSwitcherBar() +

            '<section class="academic-card overflow-hidden border-slate-200/90">' +
              '<div class="bg-gradient-to-br ' + jpMeta.heroCls + ' jp-hero-pattern text-white p-5 sm:p-6 space-y-4">' +
                '<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">' +
                  '<div class="space-y-1.5 min-w-0">' +
                    '<div class="flex flex-wrap items-center gap-2">' +
                      '<span class="jp-hanko-seal px-2 py-0.5 text-[10.5px] bg-white/15 border-white/40 text-white">' + jpMeta.seal + ' • JLPT ' + jpLvl + '</span>' +
                      '<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-300/30 text-rose-100 text-[11px] font-extrabold">' +
                        '<i class="fa-solid fa-microphone-lines text-[10px]"></i>' +
                        '<span>AI 会話道場 • LUYỆN NÓI TIẾNG NHẬT 1-1</span>' +
                      '</span>' +
                      (adminKeyLbl ? (
                        '<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-300/35 text-emerald-200 text-[10.5px] font-mono font-bold">' +
                          '<i class="fa-solid fa-key text-[9px]"></i>' +
                          esc(adminKeyLbl) +
                        '</span>'
                      ) : "") +
                    '</div>' +
                    '<h1 lang="ja" class="text-lg sm:text-2xl font-display font-extrabold text-white truncate font-jp">' +
                      esc(formatJpUnitLabel(jpObj.lesson, true)) + ': ' + esc(jpObj.title || "") +
                    '</h1>' +
                  '</div>' +

                  '<div class="flex flex-wrap items-center gap-2 shrink-0">' +
                    '<button type="button" data-ai-action="open-jp-picker" class="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-extrabold transition inline-flex items-center gap-1.5">' +
                      '<i class="fa-solid fa-list-ol text-amber-300"></i>' +
                      '<span>Đổi Bài / Chương (1–111)</span>' +
                    '</button>' +
                    (activeAppJpLesson !== jpObj.lesson ? (
                      '<button type="button" data-ai-action="sync-active-jp-lesson" class="px-3 py-2 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 border border-amber-300/30 text-amber-200 text-xs font-bold transition">' +
                        'Theo ' + esc(formatJpUnitLabel(activeAppJpLesson, false)) +
                      '</button>'
                    ) : "") +
                    '<button type="button" data-ai-action="goto-jp-lesson" class="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-semibold transition">' +
                      '<i class="fa-solid fa-book-open mr-1"></i>Xem bài học' +
                    '</button>' +
                  '</div>' +
                '</div>' +

                '<!-- 5-Level Quick Switcher Strip -->' +
                '<div class="flex flex-wrap items-center gap-1.5 pt-0.5">' +
                  ["N5", "N4", "N3", "N2", "N1"].map(function (lv) {
                    var m = JP_LEVEL_META[lv];
                    var act = lv === jpLvl;
                    return (
                      '<button type="button" data-ai-action="quick-jp-level" data-level="' + lv + '" class="px-3 py-1 rounded-xl border text-xs font-extrabold transition ' +
                        (act ? "bg-white text-slate-950 border-white shadow-sm" : "bg-white/10 hover:bg-white/20 border-white/15 text-slate-200") + '">' +
                        lv + ' <span class="font-jp font-normal opacity-80">' + m.seal + '</span>' +
                      '</button>'
                    );
                  }).join("") +
                '</div>' +

                '<div class="grid grid-cols-3 gap-2.5 pt-1 max-w-xl">' +
                  '<div class="px-3 py-2 rounded-xl bg-white/10 border border-white/10">' +
                    '<span class="text-[10px] uppercase text-slate-300 font-bold block">Đã luyện phát âm</span>' +
                    '<span class="text-sm font-mono font-extrabold text-white">' + jpPracticedTotal + ' mục</span>' +
                  '</div>' +
                  '<div class="px-3 py-2 rounded-xl bg-white/10 border border-white/10">' +
                    '<span class="text-[10px] uppercase text-slate-300 font-bold block">Điểm phát âm cao nhất</span>' +
                    '<span class="text-sm font-mono font-extrabold text-emerald-300">' + (jpStat.bestScore || 0) + '%</span>' +
                  '</div>' +
                  '<div class="px-3 py-2 rounded-xl bg-white/10 border border-white/10">' +
                    '<span class="text-[10px] uppercase text-slate-300 font-bold block">Nhiệm vụ Kaiwa</span>' +
                    '<span class="text-sm font-extrabold ' + (jpStat.roleplayDone ? "text-emerald-300" : "text-amber-300") + '">' + (jpStat.roleplayDone ? "✓ Đã vượt qua" : "Đang mở") + '</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +

              '<div class="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 bg-white">' +
                [
                  { id: "DRILL", icon: "fa-microphone-lines", badge: "Bước 1 • 発音道場", title: "Shadowing Từ Vựng & Câu Mẫu", desc: "Chấm % giọng đọc ja-JP & nghe lại" },
                  { id: "ROLEPLAY", icon: "fa-masks-theater", badge: "Bước 2 • 会話ミッション", title: "Nhập Vai Kaiwa Theo Bài Học", desc: "Thử thách ghép từ & ngữ pháp JLPT" },
                  { id: "CHAT", icon: "fa-headset", badge: "Bước 3 • AI先生 フリー会話", title: "Đối Thoại 1-1 Cùng AI Sensei", desc: "Gọi rảnh tay & chấm sửa trợ từ, kính ngữ" }
                ].map(function (tab) {
                  var isAct = Coach.mode === tab.id;
                  return (
                    '<button type="button" data-ai-action="set-mode" data-mode="' + tab.id + '" class="p-4 text-left transition relative flex items-start gap-3 ' + (isAct ? "bg-rose-50/70" : "hover:bg-slate-50") + '">' +
                      (isAct ? '<span class="absolute inset-x-0 bottom-0 h-0.5 bg-rose-600"></span>' : "") +
                      '<div class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-sm ' + (isAct ? "bg-rose-600 text-white shadow-sm" : "bg-slate-100 text-slate-600") + '">' +
                        '<i class="fa-solid ' + tab.icon + '"></i>' +
                      '</div>' +
                      '<div class="min-w-0">' +
                        '<span class="text-[10px] font-extrabold uppercase tracking-wider ' + (isAct ? "text-rose-700" : "text-slate-400") + ' block">' + tab.badge + '</span>' +
                        '<span class="text-xs font-display font-extrabold text-slate-900 block truncate">' + tab.title + '</span>' +
                        '<span class="text-[11px] text-slate-500 block truncate">' + tab.desc + '</span>' +
                      '</div>' +
                    '</button>'
                  );
                }).join("") +
              '</div>' +
            '</section>' +

            (this.errorBanner ? '<div class="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold flex items-center gap-2"><i class="fa-solid fa-circle-exclamation"></i><span>' + esc(this.errorBanner) + '</span></div>' : "") +

            (this.mode === "DRILL"
              ? this.renderDrillMode(jpObj, jpStat)
              : this.renderConversationWorkspace(jpObj, jpStat)) +

            keyModalHtml +
            this.renderJpLessonPickerModalHtml() +
          '</div>';
        return;
      }

      var dayObj = this.getCurrentDayObj() || { day: 1, title: "UNIT 1", vocab: [], grammarSections: [] };
      var dayStat = this.getDayStat(dayObj.day);
      var cleanDayTitle = String(dayObj.title || "").replace(/^UNIT\s*\d+:\s*/i, "");
      var practicedTotal = Object.keys(dayStat.practicedItems || {}).length;
      var activeRmDay = (window.App.state && window.App.state.activeRoadmapDay) || 1;

      mount.innerHTML =
        '<div class="space-y-5 view-animate">' +
          this.renderLanguageSwitcherBar() +

          '<section class="academic-card overflow-hidden border-slate-200/90">' +
            '<div class="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-5 sm:p-6 space-y-4">' +
              '<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">' +
                '<div class="space-y-1.5 min-w-0">' +
                  '<div class="flex flex-wrap items-center gap-2">' +
                    '<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/30 text-rose-200 text-[11px] font-extrabold">' +
                      '<i class="fa-solid fa-microphone-lines text-[10px]"></i>' +
                      '<span>AI SPEAKING STUDIO • CHUẨN APP</span>' +
                    '</span>' +
                    '<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-300/30 text-emerald-300 text-[11px] font-bold">' +
                      '<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>' +
                      esc(this.activeEngineLabel) +
                    '</span>' +
                  '</div>' +
                  '<h1 class="text-lg sm:text-2xl font-display font-extrabold text-white truncate">' +
                    'Ngày ' + String(dayObj.day).padStart(2, "0") + ': ' + esc(cleanDayTitle) +
                  '</h1>' +
                '</div>' +

                '<div class="flex flex-wrap items-center gap-2 shrink-0">' +
                  '<button type="button" data-ai-action="open-day-picker" class="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-extrabold transition inline-flex items-center gap-1.5">' +
                    '<i class="fa-solid fa-calendar-days text-cyan-300"></i>' +
                    '<span>Đổi Ngày (1–48)</span>' +
                  '</button>' +
                  (activeRmDay !== dayObj.day ? (
                    '<button type="button" data-ai-action="sync-active-roadmap-day" class="px-3 py-2 rounded-xl bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-300/30 text-cyan-200 text-xs font-bold transition">' +
                      'Theo Ngày ' + activeRmDay +
                    '</button>'
                  ) : "") +
                  '<button type="button" data-ai-action="goto-roadmap-day" class="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-semibold transition" title="Mở lý thuyết & bài tập Ngày ' + dayObj.day + '">' +
                    '<i class="fa-solid fa-book-open mr-1"></i>Xem bài học' +
                  '</button>' +
                '</div>' +
              '</div>' +

              '<div class="grid grid-cols-3 gap-2.5 pt-1 max-w-xl">' +
                '<div class="px-3 py-2 rounded-xl bg-white/10 border border-white/10">' +
                  '<span class="text-[10px] uppercase text-slate-300 font-bold block">Đã luyện phát âm</span>' +
                  '<span class="text-sm font-mono font-extrabold text-white">' + practicedTotal + ' mục</span>' +
                '</div>' +
                '<div class="px-3 py-2 rounded-xl bg-white/10 border border-white/10">' +
                  '<span class="text-[10px] uppercase text-slate-300 font-bold block">Điểm phát âm cao nhất</span>' +
                  '<span class="text-sm font-mono font-extrabold text-emerald-300">' + (dayStat.bestScore || 0) + '%</span>' +
                '</div>' +
                '<div class="px-3 py-2 rounded-xl bg-white/10 border border-white/10">' +
                  '<span class="text-[10px] uppercase text-slate-300 font-bold block">Nhiệm vụ Nhập vai</span>' +
                  '<span class="text-sm font-extrabold ' + (dayStat.roleplayDone ? "text-emerald-300" : "text-amber-300") + '">' + (dayStat.roleplayDone ? "✓ Đã vượt qua" : "Đang mở") + '</span>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 bg-white">' +
              [
                { id: "DRILL", icon: "fa-microphone-lines", badge: "Bước 1 • ELSA Lab", title: "Phát Âm Từ & Câu Theo Ngày", desc: "Chấm % từng từ, nghe lại giọng mình" },
                { id: "ROLEPLAY", icon: "fa-masks-theater", badge: "Bước 2 • Speak Mission", title: "Nhập Vai Tình Huống Bài Học", desc: "Thử thách ghép từ vựng & cấu trúc" },
                { id: "CHAT", icon: "fa-headset", badge: "Bước 3 • AI Voice Call", title: "Đối Thoại Tự Do 1-1 Rảnh Tay", desc: "Trò chuyện phản xạ & sửa lỗi Vietlish" }
              ].map(function (tab) {
                var isAct = Coach.mode === tab.id;
                return (
                  '<button type="button" data-ai-action="set-mode" data-mode="' + tab.id + '" class="p-4 text-left transition relative flex items-start gap-3 ' + (isAct ? "bg-indigo-50/70" : "hover:bg-slate-50") + '">' +
                    (isAct ? '<span class="absolute inset-x-0 bottom-0 h-0.5 bg-indigo-600"></span>' : "") +
                    '<div class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-sm ' + (isAct ? "bg-indigo-600 text-white shadow-sm" : "bg-slate-100 text-slate-600") + '">' +
                      '<i class="fa-solid ' + tab.icon + '"></i>' +
                    '</div>' +
                    '<div class="min-w-0">' +
                      '<span class="text-[10px] font-extrabold uppercase tracking-wider ' + (isAct ? "text-indigo-700" : "text-slate-400") + ' block">' + tab.badge + '</span>' +
                      '<span class="text-xs font-display font-extrabold text-slate-900 block truncate">' + tab.title + '</span>' +
                      '<span class="text-[11px] text-slate-500 block truncate">' + tab.desc + '</span>' +
                    '</div>' +
                  '</button>'
                );
              }).join("") +
            '</div>' +
          '</section>' +

          (this.errorBanner ? '<div class="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold flex items-center gap-2"><i class="fa-solid fa-circle-exclamation"></i><span>' + esc(this.errorBanner) + '</span></div>' : "") +

          (this.mode === "DRILL"
            ? this.renderDrillMode(dayObj, dayStat)
            : this.renderConversationWorkspace(dayObj, dayStat)) +

          keyModalHtml +
          this.renderDayPickerModalHtml() +
        '</div>';
    }
  };

  window.AiSpeakingCoach = Coach;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { Coach.init(); });
  } else {
    Coach.init();
  }
})();
