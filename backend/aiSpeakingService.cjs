"use strict";

const https = require("https");
const fs = require("fs");
const path = require("path");
const querystring = require("querystring");
const mongoDbManager = require("./mongoDbManager.cjs");
const apiKeyService = require("./apiKeyService.cjs");
const userAuthService = require("./userAuthService.cjs");

const KEY_FILE = path.join(__dirname, ".gemini-api-key");
let pollinationsBlockedUntil = 0;

function verifyAiSpeakingKeyAccess(req, body, isJa) {
  const fallback = body && body.authUser && typeof body.authUser === "object" ? body.authUser : body;
  const resolved = userAuthService.resolveAuthenticatedUser(req, fallback || null);
  if (!resolved || !resolved.user) {
    return {
      allowed: false,
      status: 401,
      requireLogin: true,
      message: "Bạn cần đăng nhập tài khoản trước khi sử dụng phòng Luyện Nói AI 1-1."
    };
  }
  const requiredScope = isJa ? "ai_jp" : "ai_en";
  const hasScope = resolved.user.role === "ADMIN" || apiKeyService.userHasScope(resolved.user.id, requiredScope);
  if (!hasScope) {
    return {
      allowed: false,
      status: 403,
      requireModuleKey: true,
      requireEspKey: true,
      requiredScope: requiredScope,
      message: isJa
        ? "Mục Luyện Nói Tiếng Nhật AI yêu cầu kích hoạt Key API riêng (anyht-...). Vui lòng nhập Key API hoặc inbox Admin để nhận mã!"
        : "Mục Luyện Nói Tiếng Anh AI 1-1 yêu cầu kích hoạt Key API riêng (anyht-...). Vui lòng nhập Key API hoặc inbox Admin để nhận mã!"
    };
  }
  const activeKeyRec = apiKeyService.getUserActiveKeyRecord(resolved.user.id);
  return {
    allowed: true,
    user: resolved.user,
    keyRecord: activeKeyRec
  };
}

function isValidProviderKeyFormat(k) {
  const s = String(k || "").trim();
  return s.indexOf("AIza") === 0 || s.indexOf("gsk_") === 0;
}

function getSavedApiKey() {
  if (process.env.GEMINI_API_KEY && isValidProviderKeyFormat(process.env.GEMINI_API_KEY)) {
    return process.env.GEMINI_API_KEY.trim();
  }
  if (process.env.GROQ_API_KEY && isValidProviderKeyFormat(process.env.GROQ_API_KEY)) {
    return process.env.GROQ_API_KEY.trim();
  }
  const atlasKey = mongoDbManager.getAiApiKey ? mongoDbManager.getAiApiKey() : "";
  if (atlasKey && isValidProviderKeyFormat(atlasKey)) {
    return atlasKey;
  }
  if (fs.existsSync(KEY_FILE)) {
    try {
      const localKey = fs.readFileSync(KEY_FILE, "utf8").trim();
      if (isValidProviderKeyFormat(localKey)) return localKey;
    } catch (e) {}
  }
  return "";
}

function detectKeyProvider(key) {
  const k = String(key || "").trim();
  if (!k) return "NONE";
  if (k.indexOf("gsk_") === 0) return "GROQ";
  if (k.indexOf("AIza") === 0) return "GEMINI";
  return "NONE";
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  if (req.body && typeof req.body === "object") {
    return Promise.resolve(req.body);
  }
  return new Promise(function (resolve, reject) {
    let raw = "";
    req.on("data", function (chunk) {
      raw += chunk;
      if (raw.length > 256 * 1024) {
        req.destroy();
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", function () {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on("error", reject);
  });
}

function httpsRequestRaw(options, bodyStr, timeoutMs) {
  return new Promise(function (resolve, reject) {
    const req = https.request(options, function (res) {
      let chunks = "";
      res.on("data", function (d) {
        chunks += d;
      });
      res.on("end", function () {
        if (res.statusCode >= 400) {
          const err = new Error("HTTP " + res.statusCode);
          err.statusCode = res.statusCode;
          err.body = chunks;
          return reject(err);
        }
        resolve(chunks);
      });
    });
    req.setTimeout(timeoutMs || 15000, function () {
      req.destroy();
      reject(new Error("Timeout"));
    });
    req.on("error", reject);
    if (bodyStr) req.write(bodyStr);
    req.end();
  });
}

function parseAiJson(rawText) {
  const text = String(rawText || "").trim();
  if (!text) throw new Error("Empty AI response");
  try {
    const parsed = JSON.parse(text);
    if (parsed && parsed.choices && parsed.choices[0] && parsed.choices[0].message) {
      return parseAiJson(parsed.choices[0].message.content);
    }
    return parsed;
  } catch (e) {
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(text.slice(start, end + 1));
    }
    throw new Error("Invalid JSON from AI");
  }
}

function buildSystemPrompt(scenarioTitle, personaName, personaRole, dayContext) {
  const lines = [
    "You are " + personaName + " (" + personaRole + "), an encouraging native English speaking coach in a mobile-style speaking app (like ELSA Speak / Speak.com) chatting 1-on-1 with a Vietnamese learner.",
    "Scenario: " + scenarioTitle + "."
  ];

  if (dayContext && dayContext.day) {
    const vocabStr = Array.isArray(dayContext.targetVocab) && dayContext.targetVocab.length
      ? dayContext.targetVocab.slice(0, 12).join(", ")
      : "";
    lines.push(
      "48-DAY COURSE LESSON FOCUS: Day " + dayContext.day + " — " + (dayContext.title || "") + ".",
      "Target Grammar / Pattern: " + (dayContext.formula || dayContext.theory || "Natural spoken English") + ".",
      vocabStr ? ("Target Vocabulary to encourage: " + vocabStr + ".") : "",
      "Steer your follow-up question naturally so the learner has an easy opportunity to use Day " + dayContext.day + "'s grammar pattern and vocabulary! Keep English at A2-B1 clear spoken level."
    );
  }

  lines.push(
    "1. In 'reply': React warmly to what the user just said in natural spoken English (1-2 short sentences) and end with ONE clear follow-up question. Never lecture about grammar inside 'reply'.",
    "2. Post-answer coaching: Input comes from microphone Speech-to-Text, so NEVER penalize missing punctuation or capitalization! Set 'isPerfect': false ONLY for real spoken grammar, verb tense, preposition, word order, or Vietlish issues.",
    "3. Explain gently in friendly Vietnamese (using 'mình' and 'bạn') in 'explanationVi'. Give a warm Vietnamese compliment in 'praise', the corrected sentence in 'corrected', and a natural native spoken version in 'nativeWay'.",
    "4. Provide 1-2 helpful word pronunciation tips in 'pronunciationTips' and 2 easy-to-speak 'nextHints' that answer your follow-up question (using Today's lesson grammar/vocab when applicable).",
    "Return STRICT JSON ONLY:",
    "{\"reply\":\"...\",\"replyVi\":\"...\",\"isPerfect\":true,\"praise\":\"...\",\"corrected\":\"...\",\"explanationVi\":\"...\",\"nativeWay\":\"...\",\"grammarScore\":92,\"pronunciationTips\":[{\"word\":\"...\",\"ipa\":\"/.../\",\"tip\":\"...\"}],\"nextHints\":[\"...\",\"...\"]}"
  );

  return lines.filter(Boolean).join("\n");
}

function buildJapaneseSystemPrompt(scenarioTitle, personaName, personaRole, jpContext) {
  const lvl = (jpContext && jpContext.level) || "N5";
  const levelGuideMap = {
    N5: "Use simple, polite beginner Japanese (丁寧語: ～です / ～ます) with short, crystal-clear N5 vocabulary.",
    N4: "Use natural polite elementary Japanese (～です / ～ます, ～て形, ～たい, ～と思います, 可能形) at JLPT N4 level.",
    N3: "Use natural intermediate conversational Japanese (JLPT N3) mixing polite spoken forms and everyday expressions.",
    N2: "Use fluent upper-intermediate Japanese (JLPT N2), including natural workplace/social expressions and appropriate Keigo (敬語) when fitting.",
    N1: "Use rich, sophisticated native Japanese (JLPT N1) with nuanced expressions, idiomatic phrasing, and refined Keigo where appropriate."
  };

  const lines = [
    "You are " + personaName + " (" + personaRole + "), a warm, native Japanese speaking sensei & conversation partner coaching a Vietnamese learner 1-on-1.",
    "Scenario: " + scenarioTitle + " (Target JLPT Level: " + lvl + ").",
    levelGuideMap[lvl] || levelGuideMap.N5
  ];

  if (jpContext && jpContext.lesson) {
    const vocabList = Array.isArray(jpContext.targetVocab) && jpContext.targetVocab.length
      ? jpContext.targetVocab.slice(0, 12).join("、")
      : "";
    const gramList = Array.isArray(jpContext.grammarPatterns) && jpContext.grammarPatterns.length
      ? jpContext.grammarPatterns.slice(0, 5).join(" / ")
      : "";
    lines.push(
      "CURRENT JAPANESE LESSON FOCUS: JLPT " + lvl + " • " + (jpContext.lessonLabel || ("Bài " + jpContext.lesson)) + " — " + (jpContext.title || "") + ".",
      gramList ? ("Target Grammar Patterns (文法): " + gramList + ".") : "",
      vocabList ? ("Target Vocabulary (単語) to gently encourage: " + vocabList + ".") : "",
      "Steer your follow-up question naturally so the learner has an easy opportunity to use this lesson's Japanese vocabulary and grammar!"
    );
  }

  lines.push(
    "1. In 'reply': Respond warmly in natural spoken Japanese (1-2 sentences matching JLPT " + lvl + ") and end with ONE clear follow-up question in Japanese. Provide full Hiragana reading with spaces between phrases in 'replyReading', and natural Vietnamese translation in 'replyVi'.",
    "2. Post-answer Japanese coaching: User input comes from ja-JP microphone Speech-to-Text, so NEVER penalize missing punctuation (。、！？)! Set 'isPerfect': false ONLY for real Japanese particle errors (は/が/を/に/で/へ/と), verb/adjective conjugation mistakes, unnatural word choice, or Keigo errors.",
    "3. Explain gently in friendly Vietnamese (using 'Sensei/mình' and 'bạn') in 'explanationVi'. Provide a warm Vietnamese compliment in 'praise', corrected Japanese in 'corrected' + Hiragana in 'correctedReading', and a natural native Japanese spoken version in 'nativeWay' + Hiragana in 'nativeReading'.",
    "4. Provide 1-2 Japanese pronunciation tips in 'pronunciationTips' (focusing on long vowels 長音, geminate consonants 促音 っ, moraic ん, or Tokyo pitch accent) and 2 easy-to-speak Japanese 'nextHints' + their Hiragana readings in 'nextHintsReading' that answer your follow-up question.",
    "Return STRICT JSON ONLY:",
    "{\"reply\":\"...\",\"replyReading\":\"...\",\"replyVi\":\"...\",\"isPerfect\":true,\"praise\":\"...\",\"corrected\":\"...\",\"correctedReading\":\"...\",\"explanationVi\":\"...\",\"nativeWay\":\"...\",\"nativeReading\":\"...\",\"grammarScore\":94,\"pronunciationTips\":[{\"word\":\"...\",\"ipa\":\"...\",\"tip\":\"...\"}],\"nextHints\":[\"...\",\"...\"],\"nextHintsReading\":[\"...\",\"...\"]}"
  );

  return lines.filter(Boolean).join("\n");
}

const JP_TOPIC_POOL = {
  jp_daily: [
    {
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
    {
      greeting: "お疲れ様です！休みの日は、いつもどんなことをして過ごしていますか？",
      greetingReading: "おつかれさまです！やすみの ひは、いつも どんな ことを して すごして いますか？",
      greetingVi: "Chào bạn! Vào ngày nghỉ, bạn thường làm gì để thư giãn?",
      starters: [
        "休みの日はカフェでコーヒーを飲んだり、音楽を聞いたりしています。",
        "友達と一緒に映画を見たり、おいしい料理を食べたりします。"
      ],
      startersReading: [
        "やすみの ひは カフェで コーヒーを のんだり、おんがくを きいたり して います。",
        "ともだちと いっしょに えいがを みたり、おいしい りょうりを たべたり します。"
      ]
    }
  ],
  jp_work: [
    {
      greeting: "お疲れ様です！現在のプロジェクトや勉強の進み具合はいかがでしょうか？",
      greetingReading: "おつかれさまです！げんざいの プロジェクトや べんきょうの すすみぐあいは いかが でしょうか？",
      greetingVi: "Cảm ơn bạn vì đã làm việc chăm chỉ! Tiến độ dự án hoặc việc học hiện tại của bạn đang diễn ra thế nào rồi?",
      starters: [
        "おかげさまで順調に進んでいます。今、新しい機能を開発しています。",
        "少し難しい問題がありますが、先輩に相談しながら頑張っています。"
      ],
      startersReading: [
        "おかげさまで じゅんちょうに すすんで います。いま、あたらしい きのうを かいはつして います。",
        "すこし むずかしい もんだいが ありますが、せんぱいに そうだんしながら がんばって います。"
      ]
    }
  ],
  jp_interview: [
    {
      greeting: "本日は面接にお越しいただきありがとうございます。まず簡単に自己紹介と、日本語を勉強している理由を教えてください。",
      greetingReading: "ほんじつは めんせつに おこし いただき ありがとう ございます。まず かんたんに じこしょうかいと、にほんごを べんきょうして いる りゆうを おしえて ください。",
      greetingVi: "Cảm ơn bạn đã đến buổi phỏng vấn hôm nay. Trước tiên hãy giới thiệu ngắn gọn về bản thân và lý do bạn học tiếng Nhật nhé.",
      starters: [
        "はじめまして。ベトナムから参りました。将来日本のIT企業で働きたいと思って、毎日日本語を勉強しております。",
        "日本の文化と技術が大好きなので、JLPTの合格を目指して一生懸命勉強しています。"
      ],
      startersReading: [
        "はじめまして。ベトナムから まいりました。しょうらい にほんの アイティーきぎょうで はたらきたいと おもって、まいにち にほんごを べんきょうして おります。",
        "にほんの ぶんかと ぎじゅつが だいすき なので、ジェイエルピーティーの ごうかくを めざして いっしょうけんめい べんきょうして います。"
      ]
    }
  ],
  jp_travel: [
    {
      greeting: "いらっしゃいませ！日本へようこそ。今回の旅行では、どの町や観光地へ行ってみたいですか？",
      greetingReading: "いらっしゃいませ！にほんへ ようこそ。こんかいの りょこうでは、どの まちや かんこうちへ いって みたい ですか？",
      greetingVi: "Xin kính chào quý khách! Chào mừng bạn đến Nhật Bản. Trong chuyến du lịch lần này, bạn muốn ghé thăm thành phố hay địa danh nào?",
      starters: [
        "東京と京都へ行ってみたいです。特に富士山を見て、本場のラーメンを食べたいです。",
        "新幹線に乗って大阪へ行きたいです。おすすめの場所はありますか？"
      ],
      startersReading: [
        "とうきょうと きょうとへ いって みたい です。とくに ふじさんを みて、ほんばの ラーメンを たべたい です。",
        "しんかんせんに のって おおさかへ いきたい です。おすすめの ばしょは ありますか？"
      ]
    }
  ]
};

function buildJapaneseLessonTopicPool(jpContext) {
  if (!jpContext) return JP_TOPIC_POOL.jp_daily;
  const lvl = jpContext.level || "N5";
  const lbl = jpContext.lessonLabel || ("Bài " + (jpContext.lesson || 1));
  const title = jpContext.title || "";
  const sents = Array.isArray(jpContext.sampleSentences) ? jpContext.sampleSentences : [];
  const s1 = sents[0] || {
    jp: "毎日日本語の単語と文法を練習しています。",
    reading: "まいにち にほんごの たんごと ぶんぽうを れんしゅうして います。"
  };
  const s2 = sents[1] || {
    jp: "この課の文型を使って、もっと自然に話せるようになりたいです。",
    reading: "この かの ぶんけいを つかって、もっと しぜんに はなせるように なりたい です。"
  };

  if (lvl === "N5") {
    return [
      {
        greeting: "こんにちは！今日はJLPT N5の「" + lbl + "」を一緒に練習しましょう。最近の毎日について日本語で少し話してみませんか？",
        greetingReading: "こんにちは！きょうは ジェイエルピーティー エヌごの「" + lbl + "」を いっしょに れんしゅう しましょう。さいきんの まいにちに ついて にほんごで すこし はなして みませんか？",
        greetingVi: "Xin chào! Hôm nay mình cùng luyện Kaiwa JLPT N5 (" + lbl + (title ? ": " + title : "") + ") nhé. Bạn thử chia sẻ vài câu tiếng Nhật về sinh hoạt hằng ngày của bạn xem sao!",
        starters: [s1.jp, s2.jp],
        startersReading: [s1.reading || "", s2.reading || ""]
      }
    ];
  }
  if (lvl === "N4") {
    return [
      {
        greeting: "こんにちは！今日はN4の「" + lbl + "」の会話練習ですね。最近できるようになったことや、これからしたいことを教えてください！",
        greetingReading: "こんにちは！きょうは エヌよんの「" + lbl + "」の かいわ れんしゅう ですね。さいきん できるように なった ことや、これから したい ことを おしえて ください！",
        greetingVi: "Chào bạn! Hôm nay mình luyện hội thoại N4 (" + lbl + (title ? ": " + title : "") + ") nhé. Hãy kể cho Sensei nghe điều bạn mới làm được gần đây hoặc dự định sắp tới của bạn!",
        starters: [s1.jp, s2.jp],
        startersReading: [s1.reading || "", s2.reading || ""]
      }
    ];
  }
  return [
    {
      greeting: "お疲れ様です！JLPT " + lvl + "（" + lbl + "）の実践会話トレーニングを始めましょう。最近の仕事や勉強について、今日の表現を使って話してみてください。",
      greetingReading: "おつかれさまです！ジェイエルピーティー " + lvl + "（" + lbl + "）の じっせん かいわ トレーニングを はじめましょう。さいきんの しごとや べんきょうに ついて、きょうの ひょうげんを つかって はなして みて ください。",
      greetingVi: "Chào mừng bạn đến buổi luyện phản xạ Kaiwa JLPT " + lvl + " (" + lbl + (title ? ": " + title : "") + ")! Hãy thử vận dụng mẫu câu và từ vựng của bài học hôm nay để chia sẻ về công việc hoặc việc học gần đây nhé.",
      starters: [s1.jp, s2.jp],
      startersReading: [s1.reading || "", s2.reading || ""]
    }
  ];
}

async function runSmartJapaneseCoach(userText, scenarioId, personaName, history, jpContext) {
  let workingText = String(userText || "").trim();
  const notes = [];
  const lvl = (jpContext && jpContext.level) || "N5";

  const jpRules = [
    {
      reg: /を\s*(好き|すき|大好き|だいすき)/g,
      rep: "が$1",
      note: "Tính từ chỉ sở thích『好き・大好き』trong tiếng Nhật luôn đi với trợ từ『が』(～が好きです) chứ không dùng『を』nhé."
    },
    {
      reg: /を\s*(分かります|わかります|わかりますか|分かりますか)/g,
      rep: "が$1",
      note: "Động từ『分かります』(hiểu/biết) luôn đi với trợ từ『が』(日本語が分かります) thay vì『を』nha."
    },
    {
      reg: /を\s*(できます|出来ます)/g,
      rep: "が$1",
      note: "Động từ khả năng『できます』đi với trợ từ『が』(日本語ができます) thay vì『を』nhé."
    },
    {
      reg: /(学校|会社|日本|東京|家|うち|駅|スーパー|病院)で\s*(行きます|いきます|来ました|きました|帰ります|かえります)/g,
      rep: "$1へ$2",
      note: "Với động từ chỉ phương hướng di chuyển (行きます・来ます・帰ります), điểm đến đi với trợ từ『へ』hoặc『に』chứ không dùng『で』(『で』dùng cho phương tiện) nhé."
    },
    {
      reg: /(昨日|きのう|先週|せんしゅう|去年|きょねん)([^。！？]*?)(行きます|食べます|見ます|します|勉強します)(?![た])/g,
      rep: function (m, t, mid, v) {
        return t + mid + v.replace(/ます$/, "ました");
      },
      note: "Câu có trạng từ chỉ quá khứ (昨日 / 先週 / 去年) nên động từ cuối câu cần chia về quá khứ『～ました』nhé."
    }
  ];

  jpRules.forEach(function (r) {
    if (r.reg.test(workingText)) {
      workingText = workingText.replace(r.reg, r.rep);
      notes.push(r.note);
    }
  });

  if (workingText && !/[。！？!?]$/.test(workingText)) {
    workingText += "。";
  }

  const usedTargetWords = [];
  const unusedTargetWords = [];
  if (jpContext && Array.isArray(jpContext.targetVocab)) {
    const normSpoken = workingText.replace(/\s+/g, "");
    jpContext.targetVocab.forEach(function (rawW) {
      const cleanW = String(rawW || "").split(/[（(【\s]/)[0].trim();
      if (!cleanW) return;
      if (normSpoken.indexOf(cleanW) !== -1) {
        usedTargetWords.push(cleanW);
      } else {
        unusedTargetWords.push(cleanW);
      }
    });
  }

  const isPerfect = notes.length === 0;
  const askedBefore = (history || [])
    .filter(function (m) { return m.role === "ai"; })
    .map(function (m) { return m.text || ""; })
    .join(" ");

  const isGreeting = /^(こんにちは|こんばんは|おはよう|おはようございます|はじめまして|よろしく)/i.test(userText.trim());
  let reply = "";
  let replyReading = "";
  let replyVi = "";
  let nextHints = [];
  let nextHintsReading = [];

  if (isGreeting) {
    reply = "こんにちは！今日も日本語の声出し練習に来てくれて嬉しいですよ。最近、どんなことを頑張っていますか？";
    replyReading = "こんにちは！きょうも にほんごの こえだし れんしゅうに きて くれて うれしい ですよ。さいきん、どんな ことを がんばって いますか？";
    replyVi = "Xin chào! Sensei rất vui vì hôm nay bạn lại vào luyện phản xạ tiếng Nhật. Dạo này bạn đang tập trung cố gắng vào mục tiêu nào thế?";
    nextHints = [
      "毎日日本語の単語と会話を練習しています。",
      "JLPTに合格するために、文法と漢字を頑張っています。"
    ];
    nextHintsReading = [
      "まいにち にほんごの たんごと かいわを れんしゅうして います。",
      "ジェイエルピーティーに ごうかくする ために、ぶんぽうと かんじを がんばって います。"
    ];
  } else if (scenarioId === "jp_work") {
    reply = "なるほど、よく分かりました！仕事やチームで連絡する時、特に気をつけていることはありますか？";
    replyReading = "なるほど、よく わかりました！しごとや チームで れんらくする とき、とくに きを つけて いる ことは ありますか？";
    replyVi = "Thì ra là vậy, mình hiểu rõ rồi! Khi trao đổi công việc trong nhóm, bạn thường đặc biệt lưu ý điều gì nhất?";
    nextHints = [
      "いつも早めに報告・連絡・相談をするようにしています。",
      "相手に分かりやすく丁寧な言葉で伝えることを大切にしています。"
    ];
    nextHintsReading = [
      "いつも はやめに ほうこく・れんらく・そうだんを するように して います。",
      "あいてに わかりやすく ていねいな ことばで つたえる ことを たいせつに して います。"
    ];
  } else if (scenarioId === "jp_travel") {
    reply = "いいですね！日本へ行ったら、一番食べてみたい料理や体験したいことは何ですか？";
    replyReading = "いいですね！にほんへ いったら、いちばん たべて みたい りょうりや たいけんしたい ことは なんですか？";
    replyVi = "Tuyệt quá! Khi đặt chân đến Nhật Bản, món ăn bạn muốn thưởng thức nhất hoặc trải nghiệm bạn mong chờ nhất là gì?";
    nextHints = [
      "お寿司とラーメンを食べて、温泉に入ってみたいです。",
      "京都のお寺を見学して、きれいな写真を撮りたいです。"
    ];
    nextHintsReading = [
      "おすしと ラーメンを たべて、おんせんに はいって みたい です。",
      "きょうとの おてらを けんがくして、きれいな しゃしんを とりたい です。"
    ];
  } else {
    const followUps = [
      {
        jp: "とても自然な表現ですね！毎日どのぐらいの時間、日本語を練習していますか？",
        reading: "とても しぜんな ひょうげん ですね！まいにち どのぐらいの じかん、にほんごを れんしゅうして いますか？",
        vi: "Cách diễn đạt nghe rất tự nhiên! Mỗi ngày bạn thường dành khoảng bao lâu để luyện tiếng Nhật?",
        hints: ["毎日一時間ぐらい日本語を勉強しています。", "夜寝る前に三十分ぐらい練習しています。"],
        hintsReading: ["まいにち いちじかんぐらい にほんごを べんきょうして います。", "よる ねる まえに さんじゅっぷんぐらい れんしゅうして います。"]
      },
      {
        jp: "なるほど、素晴らしいですね！日本語の勉強の中で、一番好きな分野は会話ですか、それとも漢字ですか？",
        reading: "なるほど、すばらしい ですね！にほんごの べんきょうの なかで、いちばん すきな ぶんやは かいわ ですか、それとも かんじ ですか？",
        vi: "Ra vậy, tuyệt vời lắm! Trong quá trình học tiếng Nhật, phần bạn yêu thích nhất là Hội thoại Kaiwa hay Chữ Hán?",
        hints: ["会話が一番好きです。日本人と話せるようになりたいからです。", "漢字も好きですが、話す練習をもっと頑張りたいです。"],
        hintsReading: ["かいわが いちばん すき です。にほんじんと はなせるように なりたい から です。", "かんじも すき ですが、はなす れんしゅうを もっと がんばりたい です。"]
      },
      {
        jp: "いいですね！週末や暇な時は、日本のアニメやドラマを見ることもありますか？",
        reading: "いいですね！しゅうまつや ひまな ときは、にほんの アニメや ドラマを みる ことも ありますか？",
        vi: "Hay quá! Vào cuối tuần hay lúc rảnh rỗi, bạn có hay xem Anime hay phim truyền hình Nhật Bản không?",
        hints: ["はい、週末によく日本のアニメを見てリスニングを練習しています。", "時々日本の音楽を聞いたり、YouTubeを見たりします。"],
        hintsReading: ["はい、しゅうまつに よく にほんの アニメを みて リスニングを れんしゅうして います。", "ときどき にほんの おんがくを きいたり、ユーチューブを みたり します。"]
      }
    ];
    const picked = followUps.find(function (f) { return askedBefore.indexOf(f.jp.slice(0, 12)) === -1; }) || followUps[0];
    reply = picked.jp;
    replyReading = picked.reading;
    replyVi = picked.vi;
    nextHints = picked.hints;
    nextHintsReading = picked.hintsReading;
  }

  let lessonBonus = "";
  const lessonLbl = (jpContext && jpContext.lessonLabel) || "";
  if (usedTargetWords.length > 0 && lessonLbl) {
    lessonBonus = " Điểm cộng xuất sắc: Bạn đã vận dụng chính xác từ vựng của " + lessonLbl + " (" + usedTargetWords.slice(0, 4).join("、") + ") vào câu nói!";
  } else if (unusedTargetWords.length > 0 && lessonLbl && !isGreeting) {
    lessonBonus = " Gợi ý " + lessonLbl + ": Ở lượt tiếp theo, bạn thử ghép thêm từ『" + unusedTargetWords[0] + "』vào câu nói để nhớ sâu bài học nhé!";
  }

  return {
    provider: "JLPT " + lvl + " Sensei Coach",
    reply: reply,
    replyReading: replyReading,
    replyVi: replyVi,
    isPerfect: isPerfect,
    grammarScore: isPerfect ? 96 : Math.max(72, 92 - notes.length * 8),
    usedTargetWords: usedTargetWords,
    praise: isPerfect
      ? "素晴らしい！(Tuyệt vời!) Câu tiếng Nhật của bạn rất tự nhiên và đúng ngữ pháp!"
      : "いい調子です！(Rất có cố gắng!) Sensei chỉnh nhẹ trợ từ / cách chia để câu chuẩn người Nhật hơn nhé.",
    corrected: workingText,
    correctedReading: "",
    explanationVi: (isPerfect
      ? "Trợ từ và cấu trúc câu tiếng Nhật bạn vừa nói hoàn toàn tự nhiên trong giao tiếp thực tế!"
      : notes.join(" ")) + lessonBonus,
    nativeWay: workingText,
    nativeReading: "",
    pronunciationTips: [
      {
        word: usedTargetWords[0] || "リズム・拍 (Nhịp Mora)",
        ipa: "JLPT " + lvl + " • Phát âm chuẩn Tokyo",
        tip: "Tiếng Nhật đọc đều theo từng phách (Mora): chú ý giữ đủ độ dài trường âm (ー / う) và ngắt đúng 1 nhịp ở âm ngắt nhỏ『っ』."
      }
    ],
    nextHints: nextHints,
    nextHintsReading: nextHintsReading
  };
}

function buildDayTopicPool(dayContext) {
  if (!dayContext || !dayContext.day) return null;
  const d = Number(dayContext.day) || 1;
  const v = Array.isArray(dayContext.targetVocab) ? dayContext.targetVocab : [];
  const w1 = v[0] || "study";
  const w2 = v[1] || "work";

  if (d <= 4) {
    return [
      {
        greeting: "Hi! Let's practice introducing people and things around you (Day " + d + "). Tell me about yourself and two things on your desk right now!",
        greetingVi: "Chào bạn! Mình cùng luyện giới thiệu bản thân và đồ vật xung quanh theo Ngày " + d + " nhé. Hãy giới thiệu ngắn về bạn và 2 món đồ trên bàn của bạn lúc này!",
        starters: ["I am a university student, and there are two books on my desk.", "My name is Minh. This is my laptop and those are my headphones."]
      }
    ];
  }
  if (d <= 9) {
    return [
      {
        greeting: "Hey! For Day " + d + ", let's describe your room or daily schedule using prepositions and clear sentences. Where do you usually study, and when?",
        greetingVi: "Chào bạn! Với bài Ngày " + d + ", mình cùng mô tả không gian học tập và thời gian biểu bằng giới từ nhé. Bạn thường ngồi học ở đâu và vào khung giờ nào?",
        starters: ["I usually study at my desk in the evening.", "My laptop is on the table next to the window, and I study at 8 PM."]
      }
    ];
  }
  if (d === 10) {
    return [
      {
        greeting: "Hey! Let's practice the Present Simple (Day 10). What do you usually do every morning before you start studying or working?",
        greetingVi: "Chào bạn! Mình luyện Thì Hiện Tại Đơn (Ngày 10) nhé. Mỗi buổi sáng bạn thường làm gì trước khi bắt đầu học hoặc làm việc?",
        starters: ["Every morning I wake up at seven and drink a cup of coffee.", "I usually have breakfast at home and ride my motorbike to school."]
      }
    ];
  }
  if (d === 11) {
    return [
      {
        greeting: "Hi there! Let's use the Present Continuous (Day 11: am/is/are + V-ing). Look around—what are you doing right now, and what is happening around you?",
        greetingVi: "Chào bạn! Cùng thực hành Thì Hiện Tại Tiếp Diễn (Ngày 11: am/is/are + V-ing) nhé. Ngay lúc này bạn đang làm gì và xung quanh bạn đang có gì diễn ra?",
        starters: ["Right now I am practicing English on my laptop, and my brother is watching TV.", "I am sitting in my room and learning new vocabulary."]
      }
    ];
  }
  if (d === 12 || d === 13) {
    return [
      {
        greeting: "Hey! Let's talk about yesterday using the Past Simple (Day " + d + "). What did you do last night, and was there anything you didn't do?",
        greetingVi: "Chào bạn! Cùng kể chuyện hôm qua bằng Thì Quá Khứ Đơn (Ngày " + d + ") nhé. Tối qua bạn đã làm gì, và có việc gì bạn đã không làm không?",
        starters: ["Last night I studied English for an hour, and I didn't stay up late.", "Yesterday I met my friends at a cafe and we had a great time."]
      }
    ];
  }
  if (d === 14) {
    return [
      {
        greeting: "Hey! Let's practice the Past Continuous (Day 14: was/were + V-ing). What were you doing at 8:00 last night?",
        greetingVi: "Chào bạn! Mình luyện Thì Quá Khứ Tiếp Diễn (Ngày 14: was/were + V-ing) nhé. Vào lúc 8 giờ tối qua bạn đang làm gì?",
        starters: ["At 8:00 last night, I was watching a movie when my friend called.", "I was chatting with my friends and fixing my project last night."]
      }
    ];
  }
  if (d === 15) {
    return [
      {
        greeting: "Hi! Let's practice the Present Perfect (Day 15: have/has + V3). How long have you studied English, and what interesting places have you visited?",
        greetingVi: "Chào bạn! Cùng thực hành Thì Hiện Tại Hoàn Thành (Ngày 15: have/has + V3) nhé. Bạn đã học tiếng Anh được bao lâu rồi, và bạn từng ghé thăm nơi nào thú vị chưa?",
        starters: ["I have studied English for three years, and I have visited Da Nang twice.", "Recently I have learned many new words and improved my pronunciation."]
      }
    ];
  }
  if (d === 16 || d === 17) {
    return [
      {
        greeting: "Hey! Let's talk about your future plans (Day " + d + "). What will you do this weekend, and what goal will you have finished by next year?",
        greetingVi: "Chào bạn! Mình nói về dự định tương lai (Ngày " + d + ") nhé. Cuối tuần này bạn sẽ làm gì, và trước năm sau bạn sẽ hoàn thành mục tiêu nào?",
        starters: ["This weekend I will visit my family and relax at home.", "By next year, I will have finished this English course and spoken confidently."]
      }
    ];
  }
  if (d === 18 || d === 19) {
    return [
      {
        greeting: "Welcome to Phonetics & Word Stress Practice (Day " + d + ")! Tell me clearly in 1-2 sentences why clear pronunciation is important to you.",
        greetingVi: "Chào mừng bạn đến bài Ngữ âm & Trọng âm (Ngày " + d + ")! Hãy nói rõ ràng 1–2 câu về lý do vì sao phát âm chuẩn quan trọng với bạn nhé.",
        starters: ["Clear pronunciation helps me communicate confidently with foreign friends.", "I practice word stress every day so people can understand me easily."]
      }
    ];
  }
  if (d === 20 || d === 21) {
    return [
      {
        greeting: "Hi! Let's practice Wh-Questions, numbers, and spelling (Day " + d + "). How often do you practice English, and how long does it take you each day?",
        greetingVi: "Chào bạn! Cùng luyện câu hỏi Wh-, con số và đánh vần (Ngày " + d + ") nhé. Bạn luyện tiếng Anh bao lâu một lần và mỗi ngày dành bao nhiêu phút?",
        starters: ["I practice English every day for about thirty minutes.", "I usually study five days a week, and ask my friend a question too: How often do you travel?"]
      }
    ];
  }
  if (d === 22) {
    return [
      {
        greeting: "Hey! Let's use Modal Verbs like can, should, and must (Day 22). What should a beginner do every day to improve their English?",
        greetingVi: "Chào bạn! Mình luyện Động từ khuyết thiếu can, should, must (Ngày 22) nhé. Theo bạn, người mới bắt đầu nên làm gì mỗi ngày để giỏi tiếng Anh?",
        starters: ["Beginners should listen to English every day and mustn't be afraid of mistakes.", "You can practice speaking out loud for fifteen minutes every evening."]
      }
    ];
  }
  if (d >= 23 && d <= 25) {
    return [
      {
        greeting: "Hi! Let's connect ideas smoothly using conjunctions like because, although, and as soon as (Day " + d + "). Although you are busy, how do you still find time to study?",
        greetingVi: "Chào bạn! Mình luyện nối câu mượt mà với liên từ because, although, as soon as (Ngày " + d + ") nhé. Mặc dù bận rộn, bạn vẫn sắp xếp thời gian học bằng cách nào?",
        starters: ["Although I am busy during the day, I always study English before I go to bed.", "As soon as I finish my dinner, I open my laptop because I want to improve fast."]
      }
    ];
  }
  if (d >= 26 && d <= 28) {
    const condPrompts = {
      26: {
        en: "Hey! Let's practice First Conditional (Day 26: If + Present, will + V). If the weather is nice this Sunday, what will you do?",
        vi: "Chào bạn! Mình luyện Câu điều kiện loại 1 (Ngày 26) nhé. Nếu Chủ nhật này thời tiết đẹp, bạn sẽ làm gì?",
        st: ["If the weather is nice this Sunday, I will go for a coffee with my friends.", "If I finish my homework early, I will watch my favorite movie."]
      },
      27: {
        en: "Hi! Let's imagine with Second Conditional (Day 27: If + Past, would + V). If you had a million dollars right now, what would you do first?",
        vi: "Chào bạn! Cùng tưởng tượng với Câu điều kiện loại 2 (Ngày 27) nhé. Nếu ngay bây giờ có 1 triệu đô la, bạn sẽ làm gì đầu tiên?",
        st: ["If I had a million dollars, I would buy a big house for my parents.", "If I were rich, I would travel around the world with my family."]
      },
      28: {
        en: "Hey! Let's practice Third Conditional (Day 28: If + had V3, would have V3). Think of a funny mistake in the past—what would have happened if you had prepared earlier?",
        vi: "Chào bạn! Mình luyện Câu điều kiện loại 3 (Ngày 28) nhé. Nghĩ về một kỷ niệm trong quá khứ—điều gì đã xảy ra nếu lúc đó bạn chuẩn bị sớm hơn?",
        st: ["If I had woken up earlier yesterday, I wouldn't have missed the bus.", "If I had studied English sooner, I would have spoken more fluently."]
      }
    };
    const cp = condPrompts[d];
    return [{ greeting: cp.en, greetingVi: cp.vi, starters: cp.st }];
  }
  if (d >= 29 && d <= 34) {
    return [
      {
        greeting: "Hi! In Day " + d + " (" + (dayContext.title || "Real-life Listening & Speaking") + "), let's practice talking about times, dates, places, and prices! What time do you usually go out on weekends, and where is your favorite place?",
        greetingVi: "Chào bạn! Ở Ngày " + d + ", mình cùng luyện nói thực tế về giờ giấc, ngày tháng, địa điểm và giá cả nhé! Cuối tuần bạn thường ra ngoài lúc mấy giờ và thích ghé địa điểm nào nhất?",
        starters: ["On Sundays I usually go to a bookshop at half past nine.", "My favorite coffee shop is near the park, and a drink there costs only two dollars."]
      }
    ];
  }
  if (d === 35 || d === 36 || d === 38) {
    return [
      {
        greeting: "Hey! Let's practice Day " + d + " structures (" + (dayContext.title || "") + ") in real speech! Do you prefer studying by yourself or with friends, and what will you do as soon as you finish today's lesson?",
        greetingVi: "Chào bạn! Cùng áp dụng cấu trúc Ngày " + d + " vào giao tiếp nhé! Bạn thích tự học một mình (by yourself) hay học cùng bạn bè, và bạn sẽ làm gì ngay khi hoàn thành bài hôm nay?",
        starters: ["I usually study English by myself because I can focus better.", "Not only do I practice listening, but I also speak out loud as soon as I finish a unit."]
      }
    ];
  }
  if (d === 37 || d === 45) {
    return [
      {
        greeting: "Hi there! Welcome to Real-Life English Communication (Day " + d + ")! How is the weather where you live today, and how about grabbing a drink or going for a walk later?",
        greetingVi: "Chào bạn! Chào mừng đến buổi Tiếng Anh Giao Tiếp Thực Chiến (Ngày " + d + ")! Thời tiết chỗ bạn hôm nay thế nào, và lát nữa đi dạo hay uống chút gì đó thì sao nhỉ?",
        starters: ["It's quite sunny and pleasant today! That sounds like a great idea.", "It's a bit cloudy here, so I'd love to grab a warm cup of tea later."]
      }
    ];
  }
  if (d >= 39 && d <= 44) {
    return [
      {
        greeting: "Hey! Let's chat about Day " + d + "'s topic (" + (dayContext.title || "") + "). Try using words like '" + w1 + "' or '" + w2 + "'—what are your personal favorites or daily habits related to this topic?",
        greetingVi: "Chào bạn! Mình trò chuyện theo chủ đề Ngày " + d + " (" + (dayContext.title || "") + ") nhé. Hãy thử dùng từ như '" + w1 + "' hoặc '" + w2 + "' để kể về sở thích hay thói quen của bạn!",
        starters: [
          "In my free time, I'm really fond of exploring new things and using my laptop every day.",
          "In the future, I would love to travel abroad and work as a software engineer."
        ]
      }
    ];
  }
  return [
    {
      greeting: "Welcome to Day " + d + " — Final Presentation & Self-Introduction! Imagine we just met at an international event: please introduce yourself, your hometown, your hobby, and your future dream!",
      greetingVi: "Chào mừng bạn đến Ngày " + d + " — Tự giới thiệu bản thân & Thuyết trình! Hãy tưởng tượng chúng ta vừa gặp nhau tại một sự kiện quốc tế: bạn hãy tự tin giới thiệu tên, quê quán, sở thích và mục tiêu của mình nhé!",
      starters: [
        "Hi! My name is Hung, I live in an apartment in Hanoi, and I'm really fond of coding and music.",
        "Today I'd like to talk about my English journey. Firstly, practicing every day helped me become much more confident!"
      ]
    }
  ];
}

// TẦNG 1A: GOOGLE GEMINI API (MIỄN PHÍ VỚI KEY AIza...)
async function callGeminiApi(apiKey, systemPrompt, history, userPrompt) {
  const contents = history.slice(-8).map(function (m) {
    return {
      role: m.role === "ai" ? "model" : "user",
      parts: [{ text: String(m.text || "") }]
    };
  });
  contents.push({ role: "user", parts: [{ text: userPrompt }] });

  const bodyStr = JSON.stringify({
    system_instruction: { parts: [{ text: systemPrompt }] },
    contents: contents,
    generationConfig: { temperature: 0.75, responseMimeType: "application/json" }
  });

  const models = ["gemini-3.5-flash-lite", "gemini-flash-lite-latest", "gemini-flash-latest"];
  let lastErr = null;

  for (let i = 0; i < models.length; i++) {
    try {
      const raw = await httpsRequestRaw(
        {
          hostname: "generativelanguage.googleapis.com",
          path: "/v1beta/models/" + models[i] + ":generateContent?key=" + encodeURIComponent(apiKey),
          method: "POST",
          family: 4,
          headers: {
            "Content-Type": "application/json",
            "Content-Length": Buffer.byteLength(bodyStr)
          }
        },
        bodyStr,
        14000
      );
      const parsed = JSON.parse(raw);
      const parts = (parsed && parsed.candidates && parsed.candidates[0] && parsed.candidates[0].content && parsed.candidates[0].content.parts) || [];
      const textPart = parts.filter(function (p) { return !p.thought && typeof p.text === "string"; }).pop() || parts[0];
      const out = parseAiJson(textPart && textPart.text);
      out.provider = "Google Gemini AI";
      return out;
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error("Gemini API error");
}

// TẦNG 1B: GROQ CLOUD API (SIÊU NHANH & MIỄN PHÍ VỚI KEY gsk_...)
async function callGroqApi(apiKey, systemPrompt, history, userPrompt) {
  const messages = [{ role: "system", content: systemPrompt }];
  history.slice(-8).forEach(function (m) {
    messages.push({
      role: m.role === "ai" ? "assistant" : "user",
      content: String(m.text || "")
    });
  });
  messages.push({ role: "user", content: userPrompt });

  const bodyStr = JSON.stringify({
    model: "llama-3.3-70b-versatile",
    messages: messages,
    temperature: 0.75,
    response_format: { type: "json_object" }
  });

  const raw = await httpsRequestRaw(
    {
      hostname: "api.groq.com",
      path: "/openai/v1/chat/completions",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + apiKey,
        "Content-Length": Buffer.byteLength(bodyStr)
      }
    },
    bodyStr,
    15000
  );
  const out = parseAiJson(raw);
  out.provider = "Groq Llama-3.3 AI";
  return out;
}

// TẦNG 2: THỬ NHANH CLOUD LLM CÔNG CỘNG (NẾU BÁO 402 SẼ TỰ CHUYỂN NGAY KHÔNG BÁO LỖI)
async function tryFreePollinations(systemPrompt, history, userPrompt) {
  if (Date.now() < pollinationsBlockedUntil) {
    throw new Error("Skipped blocked endpoint");
  }
  const messages = [{ role: "system", content: systemPrompt }];
  history.slice(-6).forEach(function (m) {
    messages.push({
      role: m.role === "ai" ? "assistant" : "user",
      content: String(m.text || "")
    });
  });
  messages.push({ role: "user", content: userPrompt });

  const bodyStr = JSON.stringify({
    model: "mistral",
    messages: messages,
    jsonMode: true,
    seed: Math.floor(Math.random() * 100000)
  });

  try {
    const raw = await httpsRequestRaw(
      {
        hostname: "text.pollinations.ai",
        path: "/",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Referer": "https://anyht-english.local/",
          "User-Agent": "Mozilla/5.0",
          "Content-Length": Buffer.byteLength(bodyStr)
        }
      },
      bodyStr,
      5000
    );
    const out = parseAiJson(raw);
    out.provider = "Cloud AI";
    return out;
  } catch (err) {
    if (err.statusCode === 402 || err.statusCode === 401 || err.statusCode === 403 || err.statusCode === 429) {
      pollinationsBlockedUntil = Date.now() + 15 * 60 * 1000;
    }
    throw err;
  }
}

// TẦNG 3: API NGỮ PHÁP LANGUAGETOOL CÔNG KHAI (100% MIỄN PHÍ, KHÔNG CẦN KEY, KHÔNG BAO GIỜ LỖI 402)
async function checkGrammarWithLanguageTool(userText) {
  const formBody = querystring.stringify({
    text: userText,
    language: "en-US"
  });

  const raw = await httpsRequestRaw(
    {
      hostname: "api.languagetool.org",
      path: "/v2/check",
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Accept": "application/json",
        "User-Agent": "AnyhtEnglish-SpeakingCoach/1.0",
        "Content-Length": Buffer.byteLength(formBody)
      }
    },
    formBody,
    8000
  );

  return JSON.parse(raw);
}

// BỘ SỬA LỖI VIETLISH + NGỮ PHÁP 48 NGÀY + LANGUAGETOOL API + ĐỐI THOẠI THEO NGỮ CẢNH CON NGƯỜI
async function runSmartRealtimeCoach(userText, scenarioId, personaName, history, dayContext) {
  let workingText = String(userText || "").trim();
  const vietnameseNotes = [];

  // 1. Quét các lỗi Vietlish & lỗi ngữ pháp trọng tâm trong Lộ trình 48 Ngày
  const vietlishRules = [
    {
      reg: /\bi\s+very\s+like\b/gi,
      rep: "I really like",
      note: "Trong văn nói tự nhiên, người bản xứ dùng 'I really like' thay vì 'I very like' để diễn đạt ý 'rất thích' nhé."
    },
    {
      reg: /\bi\s+am\s+(work|study|live|learn|play|code|build|go|like|love|want|need)\b/gi,
      rep: "I $1",
      note: "Khi nói về thói quen/sự thật (Hiện tại đơn), bạn dùng trực tiếp động từ ('I work / I study') không thêm 'am' ở trước nha."
    },
    {
      reg: /\b(can|must|should|will|would|could|may|might)\s+to\s+([a-z]+)\b/gi,
      rep: "$1 $2",
      note: "Sau động từ khuyết thiếu (can/should/must/will...), động từ đi liền ở dạng nguyên thể không có 'to' nhé."
    },
    {
      reg: /\bdiscuss\s+about\b/gi,
      rep: "discuss",
      note: "Động từ 'discuss' đã mang sẵn nghĩa 'thảo luận về' nên mình bỏ 'about' đi câu nói sẽ tự nhiên hơn hẳn."
    },
    {
      reg: /\bi\s+am\s+agree\b/gi,
      rep: "I totally agree",
      note: "'Agree' là động từ thường nên mình nói gọn là 'I agree' hoặc 'I totally agree' nhé."
    },
    {
      reg: /\b(yesterday|last\s+night|last\s+week)\s+i\s+go\b/gi,
      rep: "$1 I went",
      note: "Có mốc quá khứ ('yesterday / last night') nên mình đổi 'go' sang quá khứ đơn là 'went' nha."
    },
    {
      reg: /\bmore\s+better\b/gi,
      rep: "much better",
      note: "'Better' đã là so sánh hơn rồi, bạn dùng 'much better' để nhấn mạnh 'tốt hơn nhiều' sẽ cực chuẩn!"
    },
    {
      reg: /\blisten\s+music\b/gi,
      rep: "listen to music",
      note: "Nhớ nối thêm giới từ 'to' sau 'listen' nhé: 'listen to music'."
    },
    {
      reg: /\bexplain\s+me\b/gi,
      rep: "explain to me",
      note: "Với động từ 'explain', người bản xứ luôn nói 'explain to me' hoặc 'explain it to me'."
    },
    {
      reg: /\balthough\s+([^,]+),\s*but\s+/gi,
      rep: "Although $1, ",
      note: "Trong tiếng Anh khi đã dùng 'Although' (mặc dù) ở vế đầu thì không dùng thêm 'but' ở vế sau nhé (Ngày 25)."
    },
    {
      reg: /\bbecause\s+([^,]+),\s*so\s+/gi,
      rep: "Because $1, ",
      note: "Khi đã dùng 'Because' (bởi vì) thì vế sau không thêm 'so' nữa nha (Ngày 23)."
    }
  ];

  vietlishRules.forEach(function (r) {
    if (r.reg.test(workingText)) {
      workingText = workingText.replace(r.reg, r.rep);
      vietnameseNotes.push(r.note);
    }
  });

  // 2. Gọi API thực tế của LanguageTool để bắt mọi lỗi chia thì, số ít/nhiều, giới từ, từ vựng
  try {
    const ltResult = await checkGrammarWithLanguageTool(workingText);
    const ignoredRuleIds = [
      "UPPERCASE_SENTENCE_START",
      "PUNCTUATION_PARAGRAPH_END",
      "WHITESPACE_RULE",
      "EN_QUOTES",
      "I_LOWERCASE"
    ];

    const validMatches = (ltResult.matches || []).filter(function (m) {
      const ruleId = (m.rule && m.rule.id) || "";
      const catId = (m.rule && m.rule.category && m.rule.category.id) || "";
      if (ignoredRuleIds.indexOf(ruleId) !== -1) return false;
      if (catId === "CASING" || catId === "TYPOGRAPHY" || catId === "PUNCTUATION") return false;
      return m.replacements && m.replacements.length > 0;
    });

    // Áp dụng sửa từ phải sang trái để không lệch vị trí ký tự
    validMatches.sort(function (a, b) {
      return b.offset - a.offset;
    });

    validMatches.forEach(function (m) {
      const wrongPart = workingText.slice(m.offset, m.offset + m.length);
      const bestFix = m.replacements[0].value;
      if (wrongPart.toLowerCase() === bestFix.toLowerCase()) return;

      workingText =
        workingText.slice(0, m.offset) + bestFix + workingText.slice(m.offset + m.length);

      vietnameseNotes.push(
        "Chỗ '" + wrongPart + "' mình đổi nhẹ thành '" + bestFix + "' sẽ chuẩn ngữ pháp nói hơn (" + m.message + ")."
      );
    });
  } catch (ltErr) {}

  // Chuẩn hóa chữ I và chữ đầu câu cho đẹp mắt khi hiển thị
  workingText = workingText.replace(/\bi\b/g, "I");
  if (workingText.length > 0) {
    workingText = workingText.charAt(0).toUpperCase() + workingText.slice(1);
    if (!/[.!?]$/.test(workingText)) workingText += ".";
  }

  const isPerfect = vietnameseNotes.length === 0;

  // 3. Sinh phản hồi hội thoại tự nhiên bám sát nội dung người học vừa nói + không lặp lại câu cũ
  const lower = userText.toLowerCase();
  const askedBefore = history
    .filter(function (m) { return m.role === "ai"; })
    .map(function (m) { return m.text; })
    .join(" ");

  let reply = "";
  let replyVi = "";
  let nativeWay = workingText;
  let nextHints = [];

  const isShortGreeting = /^(hi|hello|hey|good morning|good evening|hi there|hello there)[\s.!?,]*$/i.test(userText.trim());

  if (isShortGreeting) {
    if (scenarioId === "interview") {
      reply = "Hi! So glad we could connect today! Make yourself comfortable—to get started, could you tell me a bit about what you're studying or working on right now?";
      replyVi = "Chào bạn! Rất vui vì chúng ta kết nối được hôm nay! Cứ thoải mái nhé—để bắt đầu, bạn kể đôi chút về ngành học hoặc dự án hiện tại của bạn được không?";
      nativeWay = "Hi there! Great to meet you—thanks for having me today.";
      nextHints = [
        "Thanks! Right now I'm studying Information Technology at university.",
        "Nice to meet you too! Lately I've been building web applications."
      ];
    } else if (scenarioId === "it_work") {
      reply = "Hey! Good timing! How's your code coming along today—working on a new feature or squashing bugs?";
      replyVi = "Chào bạn! Đúng lúc lắm! Code hôm nay của bạn thế nào rồi—đang làm tính năng mới hay sửa lỗi thế?";
      nativeWay = "Hey! Good to see you—ready for a quick catch-up?";
      nextHints = [
        "I'm currently building an English speaking module for my web app.",
        "Pretty good! Just finished fixing an API error on the backend."
      ];
    } else if (scenarioId === "travel") {
      reply = "Hey there! Welcome! What brings you to town on this trip—relaxing, food hunting, or sightseeing?";
      replyVi = "Chào bạn! Chào mừng bạn nhé! Chuyến này bạn ghé đây để nghỉ ngơi, khám phá ẩm thực hay tham quan thế?";
      nativeWay = "Hey there! Happy to be here—it's such a lovely place!";
      nextHints = [
        "I'm mostly here to try local food and relax for a few days.",
        "Sightseeing! Do you know any must-visit spots nearby?"
      ];
    } else {
      reply = "Hey! Awesome to hear from you! How has your day been treating you so far?";
      replyVi = "Chào bạn! Vui quá khi được trò chuyện cùng bạn! Hôm nay của bạn trôi qua thế nào rồi?";
      nativeWay = "Hey there! How's everything going with you today?";
      nextHints = [
        "Pretty chill so far! Just practicing my English speaking a bit.",
        "A bit busy with school and coding, but I'm feeling good!"
      ];
    }
  } else if (lower.indexOf("how about you") !== -1 || lower.indexOf("and you") !== -1 || lower.indexOf("what about you") !== -1) {
    reply = "Thanks for asking! I've been having a super productive day—mostly grabbing coffee and chatting with awesome people like you! What are your plans for the rest of the evening?";
    replyVi = "Cảm ơn bạn đã hỏi thăm nha! Hôm nay của mình năng suất lắm—nhâm nhi cà phê và trò chuyện cùng bạn thôi! Tối nay bạn dự định làm gì tiếp theo?";
    nextHints = [
      "I'll probably listen to some music and relax before bed.",
      "I plan to finish a bit more coding and then call it a night."
    ];
  } else if (lower.indexOf("it") !== -1 || lower.indexOf("web") !== -1 || lower.indexOf("code") !== -1 || lower.indexOf("coding") !== -1 || lower.indexOf("app") !== -1 || lower.indexOf("project") !== -1) {
    reply = "Oh nice, building tech projects is honestly the best way to learn! What's your favorite part—designing the frontend UI or handling the backend logic?";
    replyVi = "Ồ tuyệt thật, tự tay làm dự án công nghệ đúng là cách học nhanh nhất luôn! Bạn thích phần nào hơn—thiết kế giao diện Frontend hay xử lý logic Backend?";
    nextHints = [
      "I enjoy frontend design more because I can see the visual results right away.",
      "Actually, I like working on both full-stack sides to understand the whole system."
    ];
  } else if (lower.indexOf("tired") !== -1 || lower.indexOf("busy") !== -1 || lower.indexOf("exhausted") !== -1 || lower.indexOf("stress") !== -1) {
    reply = "Aw, I totally feel you—busy days can really drain your battery! What do you usually do to unwind after a long day like this?";
    replyVi = "Ôi mình hiểu cảm giác đó lắm—những ngày bận rộn thật sự rất hao năng lượng! Thường sau một ngày dài như vậy bạn hay làm gì để xả hơi?";
    nextHints = [
      "Usually I listen to pop music or play mobile games for a bit.",
      "I just grab something tasty to eat and chat with my partner."
    ];
  } else if (lower.indexOf("travel") !== -1 || lower.indexOf("food") !== -1 || lower.indexOf("cafe") !== -1 || lower.indexOf("coffee") !== -1) {
    reply = "Ooh, now you're talking! Good food and a cozy vibe make everything better. Do you prefer quiet hidden spots or lively places with lots of people?";
    replyVi = "Ồ đúng gu mình luôn! Đồ ăn ngon và không gian ấm cúng làm mọi thứ tuyệt hơn hẳn. Bạn thích những góc nhỏ yên tĩnh hay nơi nhộn nhịp đông vui hơn?";
    nextHints = [
      "Definitely quiet cozy cafes where I can talk comfortably.",
      "It depends on my mood, but I love lively street food areas!"
    ];
  } else {
    const followUpPool = [
      {
        en: "I love how you put that! What made you get interested in that in the first place?",
        vi: "Cách bạn chia sẻ nghe cuốn hút lắm! Điều gì làm bạn bắt đầu hứng thú với việc đó ngay từ đầu thế?",
        hints: ["It actually started a few years ago when...", "Mostly because I wanted to challenge myself and..."]
      },
      {
        en: "That makes total sense! If you had some extra free time this weekend, how would you spend it?",
        vi: "Hợp lý cực kỳ luôn! Nếu cuối tuần này có thêm thời gian rảnh, bạn sẽ muốn dành thời gian làm gì nhất?",
        hints: ["I'd love to hang out with my partner and...", "Probably catch up on sleep and work on my personal project."]
      },
      {
        en: "Oh really? Tell me a little more—what's been the most memorable part about it for you?",
        vi: "Ồ thật sao? Kể thêm cho mình nghe chút đi—điều gì làm bạn nhớ nhất về trải nghiệm đó?",
        hints: ["For me, the best moment was when...", "Honestly, overcoming the initial difficulties felt amazing."]
      },
      {
        en: "Gotcha! Sounds like you've put real thought into it. What's the next goal you're aiming for?",
        vi: "Mình hiểu rồi! Nghe là biết bạn rất tâm huyết luôn. Mục tiêu tiếp theo bạn đang hướng tới là gì thế?",
        hints: ["My main goal right now is improving my spoken English.", "I'm hoping to finish my current project smoothly this month."]
      }
    ];

    const picked =
      followUpPool.find(function (item) {
        return askedBefore.indexOf(item.en.slice(0, 20)) === -1;
      }) || followUpPool[Math.floor(Math.random() * followUpPool.length)];

    reply = picked.en;
    replyVi = picked.vi;
    nextHints = picked.hints;
  }

  // Kiểm tra từ vựng mục tiêu của Ngày đang học mà học viên đã vận dụng thành công
  const usedTargetWords = [];
  const unusedTargetWords = [];
  if (dayContext && Array.isArray(dayContext.targetVocab)) {
    const cleanLower = " " + userText.toLowerCase().replace(/[^a-z0-9\s-]/g, " ") + " ";
    dayContext.targetVocab.forEach(function (rawW) {
      const base = String(rawW || "").replace(/\s*\([^)]*\)/g, "").trim().toLowerCase();
      if (!base || base.length < 2) return;
      const noE = base.replace(/e$/, "");
      const dbl = base + base.charAt(base.length - 1);
      const forms = [
        base,
        base + "s",
        base + "es",
        base + "d",
        base + "ed",
        base + "ing",
        noE + "ing",
        noE + "ed",
        dbl + "ing",
        dbl + "ed"
      ];
      const hit = forms.some(function (f) { return cleanLower.indexOf(" " + f + " ") !== -1; });
      if (hit) {
        usedTargetWords.push(base);
      } else {
        unusedTargetWords.push(base);
      }
    });
  }

  let dayFeedbackBonus = "";
  if (usedTargetWords.length > 0 && dayContext && dayContext.day) {
    dayFeedbackBonus = " Điểm cộng lớn: Bạn đã vận dụng cực tốt từ vựng của Ngày " + dayContext.day + " (" + usedTargetWords.slice(0, 4).map(function (w) { return "'" + w + "'"; }).join(", ") + ") vào câu nói thực tế!";
  } else if (unusedTargetWords.length > 0 && dayContext && dayContext.day && !isShortGreeting) {
    dayFeedbackBonus = " Gợi ý theo Ngày " + dayContext.day + ": Ở lượt nói tiếp theo, bạn thử chèn thêm từ '" + unusedTargetWords[0] + "'" + (unusedTargetWords[1] ? " hoặc '" + unusedTargetWords[1] + "'" : "") + " để nhớ bài sâu hơn nhé!";
  }

  if (dayContext && dayContext.day && unusedTargetWords.length >= 2 && nextHints.length > 0) {
    nextHints = [
      nextHints[0],
      "Also, talking about '" + unusedTargetWords[0] + "', I really enjoy practicing it every week."
    ];
  }

  const grammarScore = isPerfect ? (isShortGreeting ? 90 : 98) : Math.max(68, 92 - vietnameseNotes.length * 8);

  return {
    provider: "LanguageTool Live API",
    reply: reply,
    replyVi: replyVi,
    isPerfect: isPerfect,
    grammarScore: grammarScore,
    usedTargetWords: usedTargetWords,
    praise: isPerfect
      ? (usedTargetWords.length ? "Xuất sắc! Câu nói chuẩn tự nhiên và áp dụng đúng bài Ngày " + dayContext.day + "!" : "Câu nói của bạn tự nhiên và truyền đạt đúng ý lắm!")
      : "Ý bạn diễn đạt rất rõ ràng! Mình chỉnh nhẹ một xíu để câu nói mượt chuẩn bản xứ hơn nhé.",
    corrected: workingText,
    explanationVi: (isPerfect
      ? (isShortGreeting
          ? "Câu chào của bạn hoàn toàn chuẩn xác! Ở bên dưới mình gợi ý thêm cách mở lời dài hơn một nhịp để cuộc trò chuyện thêm tự nhiên nhé."
          : "Ngữ pháp câu vừa rồi hoàn toàn ổn trong giao tiếp thực tế!")
      : vietnameseNotes.join(" ")) + dayFeedbackBonus,
    nativeWay: nativeWay,
    pronunciationTips: [
      {
        word: usedTargetWords[0] || "Sentence Flow",
        ipa: usedTargetWords[0] ? "Từ khóa Ngày " + (dayContext && dayContext.day ? dayContext.day : "") : "Nối âm & Ngữ điệu",
        tip: "Nhấn rõ trọng âm ở các động từ/danh từ chính và nối nhẹ âm cuối sang từ tiếp theo để câu nói trôi chảy như người bản xứ."
      }
    ],
    nextHints: nextHints
  };
}

const TOPIC_POOL = {
  daily: [
    {
      greeting: "Hey! Imagine you suddenly got a free day off tomorrow with zero responsibilities—what's the first thing you'd do?",
      greetingVi: "Này! Giả sử ngày mai bạn bất ngờ được nghỉ trọn 1 ngày không vướng bận gì cả—việc đầu tiên bạn làm sẽ là gì?",
      starters: ["I would definitely sleep in and grab my favorite coffee!", "I'd take a short trip around the city with my partner."]
    },
    {
      greeting: "Quick question! What's one song or game you've been enjoying lately when you want to relax?",
      greetingVi: "Hỏi nhanh nhé! Dạo này có bài hát hay tựa game nào bạn hay nghe/chơi mỗi lúc muốn thư giãn không?",
      starters: ["Lately I've been listening to Vietnamese pop ballads to relax.", "When I have free time, I love playing strategy games on my phone."]
    }
  ],
  it_work: [
    {
      greeting: "Hey! Tell me about the coolest web feature you've built recently—what was the trickiest part to get working?",
      greetingVi: "Chào bạn! Kể mình nghe về tính năng web thú vị nhất bạn mới làm gần đây đi—phần nào khó nhằn nhất lúc code?",
      starters: ["I recently built an admin security layer that hides routes with a 404 page.", "Connecting the frontend to real-time APIs was tricky, especially handling errors."]
    },
    {
      greeting: "Quick dev chat! When you hit a stubborn bug at midnight, do you keep debugging or sleep on it until morning?",
      greetingVi: "Hỏi vui dân IT chút! Khi gặp một lỗi bug cứng đầu lúc nửa đêm, bạn thường cố sửa cho xong hay đi ngủ để sáng mai tính tiếp?",
      starters: ["Honestly, I can't sleep until I figure out what's causing the bug!", "I usually take a break because fresh eyes in the morning find bugs faster."]
    }
  ],
  interview: [
    {
      greeting: "Hi there! Every developer has a project that taught them a lot. Could you walk me through a project you've worked on recently?",
      greetingVi: "Chào bạn! Mỗi lập trình viên đều có một dự án giúp mình trưởng thành nhiều. Bạn có thể chia sẻ về một dự án gần đây bạn thực hiện không?",
      starters: ["Recently I built AnyhtEnglish, a web platform with a 48-day roadmap and IT English modules.", "I developed a full-stack travel booking website using Node.js and MongoDB."]
    },
    {
      greeting: "Glad to meet you! How do you usually learn a brand-new technology or framework when a project requires it?",
      greetingVi: "Rất vui được gặp bạn! Khi dự án yêu cầu một công nghệ mới tinh, bạn thường tự học và làm quen theo cách nào?",
      starters: ["I learn best by building a small prototype right away and reading documentation.", "I break the problem into small steps and test each part hands-on."]
    }
  ],
  travel: [
    {
      greeting: "Hey! If we could hop on a plane right now for a 5-day trip anywhere in Asia, where would you want to go?",
      greetingVi: "Này! Nếu bây giờ tụi mình có thể lên máy bay đi du lịch 5 ngày ở bất cứ đâu tại châu Á, bạn muốn đi đâu nhất?",
      starters: ["I'd love to visit China or Japan to experience the scenery and local food!", "Definitely a peaceful coastal city where I can enjoy fresh seafood."]
    }
  ]
};

async function handleRequest(req, res, pathname) {
  if (req.method === "OPTIONS") return sendJson(res, 200, { ok: true });

  if (pathname === "/api/ai/status" && req.method === "GET") {
    try { await mongoDbManager.ensureReady(); } catch (e) {}
    const key = getSavedApiKey();
    const resolved = userAuthService.resolveAuthenticatedUser(req, null);
    const activeUser = resolved && resolved.user ? resolved.user : null;
    const isAdmin = Boolean(activeUser && activeUser.role === "ADMIN");
    const boundKeyRec = activeUser ? apiKeyService.getUserActiveKeyRecord(activeUser.id) : null;
    return sendJson(res, 200, {
      hasCustomKey: Boolean(key),
      provider: detectKeyProvider(key),
      enKeyUnlocked: Boolean(activeUser && (isAdmin || apiKeyService.userHasScope(activeUser.id, "ai_en"))),
      jpKeyUnlocked: Boolean(activeUser && (isAdmin || apiKeyService.userHasScope(activeUser.id, "ai_jp"))),
      activatedKey: boundKeyRec ? boundKeyRec.key : (isAdmin ? "ADMIN-MASTER-KEY" : null)
    });
  }

  if (pathname === "/api/ai/save-key" && req.method === "POST") {
    try {
      await mongoDbManager.ensureReady();
      const body = await readBody(req);
      const cleanKey = String(body.apiKey || "").trim();
      if (cleanKey && !isValidProviderKeyFormat(cleanKey)) {
        return sendJson(res, 400, {
          success: false,
          message: "Mã Key chưa đúng định dạng (cần bắt đầu bằng AIza... của Google Gemini hoặc gsk_... của Groq)."
        });
      }
      await mongoDbManager.saveAiApiKey(cleanKey);
      if (!mongoDbManager.IS_SERVERLESS) {
        try { fs.writeFileSync(KEY_FILE, cleanKey, "utf8"); } catch (e) {}
      }
      return sendJson(res, 200, {
        success: true,
        hasCustomKey: Boolean(cleanKey),
        provider: detectKeyProvider(cleanKey)
      });
    } catch (e) {
      return sendJson(res, 400, { success: false, message: e.message });
    }
  }

  if (pathname === "/api/ai/new-topic" && req.method === "POST") {
    try {
      try { await mongoDbManager.ensureReady(); } catch (e) {}
      const b = await readBody(req);
      const isJa = b.lang === "ja";
      const access = verifyAiSpeakingKeyAccess(req, b, isJa);
      if (!access.allowed) {
        return sendJson(res, access.status, {
          success: false,
          requireLogin: Boolean(access.requireLogin),
          requireModuleKey: Boolean(access.requireModuleKey),
          requireEspKey: Boolean(access.requireEspKey),
          requiredScope: access.requiredScope || (isJa ? "ai_jp" : "ai_en"),
          message: access.message
        });
      }

      if (isJa) {

        const scIdJa = b.scenario || "jp_lesson";
        const jpContext = b.jpContext && typeof b.jpContext === "object" ? b.jpContext : null;
        const activeKeyJa = String(b.apiKey || "").trim() || getSavedApiKey();
        const keyTypeJa = detectKeyProvider(activeKeyJa);
        const lvl = (jpContext && jpContext.level) || "N5";
        const lessonNote = jpContext && jpContext.lesson
          ? " Focus on JLPT " + lvl + " " + (jpContext.lessonLabel || ("Lesson " + jpContext.lesson)) + " (" + (jpContext.title || "") + ") with grammar [" + ((jpContext.grammarPatterns || []).slice(0, 4).join(", ")) + "] and vocabulary [" + ((jpContext.targetVocab || []).slice(0, 8).join(", ")) + "]."
          : " Match JLPT " + lvl + " spoken politeness.";
        const sysJa = "You are " + (b.personaName || "遥先生") + " (" + (b.personaRole || "Japanese Sensei") + "). Create a warm 1-2 sentence Japanese conversation starter for '" + (b.scenarioTitle || "Japanese Kaiwa") + "'." + lessonNote + " Return STRICT JSON: {\"greeting\":\"...\",\"greetingReading\":\"...\",\"greetingVi\":\"...\",\"starters\":[\"...\",\"...\"],\"startersReading\":[\"...\",\"...\"]}";

        if (keyTypeJa === "GEMINI") {
          try {
            const gTopicJa = await callGeminiApi(activeKeyJa, sysJa, [], "New Japanese Kaiwa topic " + Date.now());
            return sendJson(res, 200, { success: true, data: gTopicJa });
          } catch (e) {}
        }
        if (keyTypeJa === "GROQ") {
          try {
            const grTopicJa = await callGroqApi(activeKeyJa, sysJa, [], "New Japanese Kaiwa topic " + Date.now());
            return sendJson(res, 200, { success: true, data: grTopicJa });
          } catch (e) {}
        }

        const poolJa = scIdJa === "jp_lesson"
          ? buildJapaneseLessonTopicPool(jpContext)
          : (JP_TOPIC_POOL[scIdJa] || JP_TOPIC_POOL.jp_daily);
        return sendJson(res, 200, { success: true, data: poolJa[Math.floor(Math.random() * poolJa.length)] });
      }

      const scId = b.scenario || "daily";
      const dayContext = b.dayContext && typeof b.dayContext === "object" ? b.dayContext : null;
      const activeKey = String(b.apiKey || "").trim() || getSavedApiKey();
      const keyType = detectKeyProvider(activeKey);
      const dayNote = dayContext && dayContext.day
        ? " Focus specifically on Day " + dayContext.day + " (" + (dayContext.title || "") + ") with grammar '" + (dayContext.formula || "") + "' and vocabulary [" + ((dayContext.targetVocab || []).slice(0, 8).join(", ")) + "]."
        : "";
      const sys = "You are " + (b.personaName || "Emma") + " (" + (b.personaRole || "Friend") + "). Create a spontaneous, friendly 1-2 sentence English conversation starter specifically for '" + (b.scenarioTitle || "Casual Chat") + "'." + dayNote + " Return STRICT JSON: {\"greeting\":\"...\",\"greetingVi\":\"...\",\"starters\":[\"...\",\"...\"]}";

      if (keyType === "GEMINI") {
        const gTopic = await callGeminiApi(activeKey, sys, [], "New random topic " + Date.now());
        return sendJson(res, 200, { success: true, data: gTopic });
      }
      if (keyType === "GROQ") {
        const grTopic = await callGroqApi(activeKey, sys, [], "New random topic " + Date.now());
        return sendJson(res, 200, { success: true, data: grTopic });
      }

      if (scId === "roadmap_day" && dayContext && dayContext.day) {
        const dayPool = buildDayTopicPool(dayContext);
        if (dayPool && dayPool.length) {
          return sendJson(res, 200, { success: true, data: dayPool[Math.floor(Math.random() * dayPool.length)] });
        }
      }

      const pool = TOPIC_POOL[scId] || TOPIC_POOL.daily;
      const picked = pool[Math.floor(Math.random() * pool.length)];
      return sendJson(res, 200, { success: true, data: picked });
    } catch (e) {
      const fallbackPool = TOPIC_POOL.daily;
      return sendJson(res, 200, { success: true, data: fallbackPool[0] });
    }
  }

  if (pathname === "/api/ai/speaking-chat" && req.method === "POST") {
    let userText = "";
    let scenarioId = "daily";
    let personaName = "Emma";
    let history = [];
    let dayContext = null;
    let jpContext = null;
    let isJa = false;

    try {
      try { await mongoDbManager.ensureReady(); } catch (e) {}
      const body = await readBody(req);
      isJa = body.lang === "ja";

      const access = verifyAiSpeakingKeyAccess(req, body, isJa);
      if (!access.allowed) {
        return sendJson(res, access.status, {
          success: false,
          requireLogin: Boolean(access.requireLogin),
          requireModuleKey: Boolean(access.requireModuleKey),
          requireEspKey: Boolean(access.requireEspKey),
          requiredScope: access.requiredScope || (isJa ? "ai_jp" : "ai_en"),
          message: access.message
        });
      }

      userText = String(body.userText || "").trim();
      scenarioId = body.scenario || (isJa ? "jp_lesson" : "daily");
      personaName = body.personaName || (isJa ? "遥先生 (Haruka)" : "Emma");
      const personaRole = body.personaRole || (isJa ? "Gia sư Tiếng Nhật JLPT" : "Native Friend");
      const scenarioTitle = body.scenarioTitle || (isJa ? "Japanese Kaiwa" : "Casual Chat");
      history = Array.isArray(body.history) ? body.history : [];
      dayContext = body.dayContext && typeof body.dayContext === "object" ? body.dayContext : null;
      jpContext = body.jpContext && typeof body.jpContext === "object" ? body.jpContext : null;

      const activeKey = String(body.apiKey || "").trim() || getSavedApiKey();
      const keyType = detectKeyProvider(activeKey);
      const sysPrompt = isJa
        ? buildJapaneseSystemPrompt(scenarioTitle, personaName, personaRole, jpContext)
        : buildSystemPrompt(scenarioTitle, personaName, personaRole, dayContext);
      const userPrompt = isJa
        ? ("Learner spoke in Japanese via ja-JP microphone: \"" + userText + "\"")
        : ("User spoke via microphone: \"" + userText + "\"");

      let aiData = null;

      // 1. Ưu tiên gọi Gemini hoặc Groq nếu có Key
      if (keyType === "GEMINI") {
        try {
          aiData = await callGeminiApi(activeKey, sysPrompt, history, userPrompt);
        } catch (e) {}
      } else if (keyType === "GROQ") {
        try {
          aiData = await callGroqApi(activeKey, sysPrompt, history, userPrompt);
        } catch (e) {}
      }

      // 2. Thử nhanh Cloud AI công cộng nếu chưa bị khóa 402
      if (!aiData) {
        try {
          aiData = await tryFreePollinations(sysPrompt, history, userPrompt);
        } catch (e) {}
      }

      if (isJa) {
        if (!aiData) {
          aiData = await runSmartJapaneseCoach(userText, scenarioId, personaName, history, jpContext);
        }
        const detectedJpWords = [];
        if (jpContext && Array.isArray(jpContext.targetVocab)) {
          const normSp = userText.replace(/\s+/g, "");
          jpContext.targetVocab.forEach(function (rawW) {
            const cleanW = String(rawW || "").split(/[（(【\s]/)[0].trim();
            if (cleanW && normSp.indexOf(cleanW) !== -1) {
              detectedJpWords.push(cleanW);
            }
          });
        }
        const mergedJpWords = Array.isArray(aiData.usedTargetWords) && aiData.usedTargetWords.length
          ? aiData.usedTargetWords
          : detectedJpWords;

        return sendJson(res, 200, {
          success: true,
          data: {
            provider: aiData.provider || "JLPT Sensei AI",
            reply: String(aiData.reply || "いいですね！もう少し詳しく教えてくれますか？"),
            replyReading: String(aiData.replyReading || ""),
            replyVi: String(aiData.replyVi || ""),
            isPerfect: Boolean(aiData.isPerfect),
            grammarScore: Number(aiData.grammarScore) || (aiData.isPerfect ? 96 : 84),
            usedTargetWords: mergedJpWords,
            praise: String(aiData.praise || "素晴らしい！Cách diễn đạt tiếng Nhật rất tự nhiên!"),
            corrected: String(aiData.corrected || userText),
            correctedReading: String(aiData.correctedReading || ""),
            explanationVi: String(aiData.explanationVi || ""),
            nativeWay: String(aiData.nativeWay || aiData.corrected || userText),
            nativeReading: String(aiData.nativeReading || ""),
            pronunciationTips: Array.isArray(aiData.pronunciationTips) ? aiData.pronunciationTips : [],
            nextHints: Array.isArray(aiData.nextHints) ? aiData.nextHints : [],
            nextHintsReading: Array.isArray(aiData.nextHintsReading) ? aiData.nextHintsReading : []
          }
        });
      }

      // 3. Tự động chạy LanguageTool Public Grammar API + Đối thoại ngữ cảnh 48 Ngày (Đảm bảo 0% lỗi 402!)
      if (!aiData) {
        aiData = await runSmartRealtimeCoach(userText, scenarioId, personaName, history, dayContext);
      }

      // Bổ sung nhận diện từ khóa bài học 48 Ngày ngay cả khi Gemini / Groq trả về
      const detectedDayWords = [];
      if (dayContext && Array.isArray(dayContext.targetVocab)) {
        const cleanSp = " " + userText.toLowerCase().replace(/[^a-z0-9\s-]/g, " ") + " ";
        dayContext.targetVocab.forEach(function (rawW) {
          const base = String(rawW || "").replace(/\s*\([^)]*\)/g, "").trim().toLowerCase();
          if (!base || base.length < 2) return;
          const noE = base.replace(/e$/, "");
          const dbl = base + base.charAt(base.length - 1);
          const forms = [base, base + "s", base + "es", base + "d", base + "ed", base + "ing", noE + "ing", noE + "ed", dbl + "ing", dbl + "ed"];
          if (forms.some(function (f) { return cleanSp.indexOf(" " + f + " ") !== -1; })) {
            detectedDayWords.push(base);
          }
        });
      }
      const mergedUsedWords = Array.isArray(aiData.usedTargetWords) && aiData.usedTargetWords.length
        ? aiData.usedTargetWords
        : detectedDayWords;

      return sendJson(res, 200, {
        success: true,
        data: {
          provider: aiData.provider || "Live Grammar Coach",
          reply: String(aiData.reply || "That's interesting! Tell me a little more about it?"),
          replyVi: String(aiData.replyVi || ""),
          isPerfect: Boolean(aiData.isPerfect),
          grammarScore: Number(aiData.grammarScore) || (aiData.isPerfect ? 96 : 82),
          usedTargetWords: mergedUsedWords,
          praise: String(aiData.praise || "Cách bạn diễn đạt ý rất tự nhiên!"),
          corrected: String(aiData.corrected || userText),
          explanationVi: String(aiData.explanationVi || ""),
          nativeWay: String(aiData.nativeWay || aiData.corrected || userText),
          pronunciationTips: Array.isArray(aiData.pronunciationTips) ? aiData.pronunciationTips : [],
          nextHints: Array.isArray(aiData.nextHints) ? aiData.nextHints : []
        }
      });
    } catch (err) {
      if (isJa) {
        const safeJp = await runSmartJapaneseCoach(userText, scenarioId, personaName, history, jpContext);
        return sendJson(res, 200, { success: true, data: safeJp });
      }
      const safeCoach = await runSmartRealtimeCoach(userText, scenarioId, personaName, history, dayContext);
      return sendJson(res, 200, { success: true, data: safeCoach });
    }
  }

  return sendJson(res, 404, { success: false, message: "Not found" });
}

module.exports = { handleRequest: handleRequest };