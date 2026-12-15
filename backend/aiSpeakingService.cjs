"use strict";

const https = require("https");
const fs = require("fs");
const path = require("path");
const querystring = require("querystring");

const KEY_FILE = path.join(__dirname, ".gemini-api-key");
let pollinationsBlockedUntil = 0;

function getSavedApiKey() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim();
  if (process.env.GROQ_API_KEY) return process.env.GROQ_API_KEY.trim();
  if (fs.existsSync(KEY_FILE)) {
    return fs.readFileSync(KEY_FILE, "utf8").trim();
  }
  return "";
}

function detectKeyProvider(key) {
  const k = String(key || "").trim();
  if (!k) return "NONE";
  if (k.indexOf("gsk_") === 0) return "GROQ";
  if (k.indexOf("AIza") === 0) return "GEMINI";
  return "GEMINI";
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

function buildSystemPrompt(scenarioTitle, personaName, personaRole) {
  return [
    "You are " + personaName + " (" + personaRole + "), a warm, natural native English friend chatting 1-on-1 with a Vietnamese learner.",
    "Context: " + scenarioTitle + ".",
    "1. In 'reply': React directly and emotionally to what the user just shared in casual spoken English (1-3 sentences) and end with ONE natural follow-up question. Never mention grammar inside 'reply'.",
    "2. Post-answer coaching: Input comes from microphone Speech-to-Text, so NEVER penalize missing punctuation or capitalization! Set 'isPerfect': false ONLY for real spoken grammar, tense, preposition, word choice, or Vietlish issues.",
    "3. Explain gently in friendly Vietnamese (using 'mình' and 'bạn') in 'explanationVi'. Give a warm Vietnamese compliment in 'praise', the corrected sentence in 'corrected', and the most natural native expression in 'nativeWay'.",
    "Return STRICT JSON ONLY:",
    "{\"reply\":\"...\",\"replyVi\":\"...\",\"isPerfect\":true,\"praise\":\"...\",\"corrected\":\"...\",\"explanationVi\":\"...\",\"nativeWay\":\"...\",\"pronunciationTips\":[{\"word\":\"...\",\"ipa\":\"/.../\",\"tip\":\"...\"}],\"nextHints\":[\"...\",\"...\"]}"
  ].join("\n");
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

  const models = ["gemini-2.5-flash", "gemini-2.0-flash"];
  let lastErr = null;

  for (let i = 0; i < models.length; i++) {
    try {
      const raw = await httpsRequestRaw(
        {
          hostname: "generativelanguage.googleapis.com",
          path: "/v1beta/models/" + models[i] + ":generateContent?key=" + encodeURIComponent(apiKey),
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Content-Length": Buffer.byteLength(bodyStr)
          }
        },
        bodyStr,
        18000
      );
      const parsed = JSON.parse(raw);
      const out = parseAiJson(parsed.candidates[0].content.parts[0].text);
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

// BỘ SỬA LỖI VIETLISH + LANGUAGETOOL API + ĐỐI THOẠI THEO NGỮ CẢNH CON NGƯỜI
async function runSmartRealtimeCoach(userText, scenarioId, personaName, history) {
  let workingText = String(userText || "").trim();
  const vietnameseNotes = [];

  // 1. Quét các lỗi Vietlish phổ biến khi nói tiếng Anh của người Việt
  const vietlishRules = [
    {
      reg: /\bi\s+very\s+like\b/gi,
      rep: "I really like",
      note: "Trong văn nói tự nhiên, người bản xứ dùng 'I really like' thay vì 'I very like' để diễn đạt ý 'rất thích' nhé."
    },
    {
      reg: /\bi\s+am\s+(work|study|live|learn|play|code|build)\b/gi,
      rep: "I $1",
      note: "Khi nói về công việc/việc học thường ngày, bạn dùng trực tiếp động từ ('I work / I study') không cần 'am' ở trước nha."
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
      reg: /\byesterday\s+i\s+go\b/gi,
      rep: "Yesterday I went",
      note: "Đang kể chuyện hôm qua ('yesterday') nên mình đổi 'go' sang quá khứ là 'went' nha."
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

  return {
    provider: "LanguageTool Live API",
    reply: reply,
    replyVi: replyVi,
    isPerfect: isPerfect,
    praise: isPerfect
      ? "Câu nói của bạn tự nhiên và truyền đạt đúng ý lắm!"
      : "Ý bạn diễn đạt rất rõ ràng! Mình chỉnh nhẹ một xíu để câu nói mượt chuẩn bản xứ hơn nhé.",
    corrected: workingText,
    explanationVi: isPerfect
      ? (isShortGreeting
          ? "Câu chào của bạn hoàn toàn chuẩn xác! Ở bên dưới mình gợi ý thêm cách mở lời dài hơn một nhịp để cuộc trò chuyện thêm tự nhiên nhé."
          : "Ngữ pháp câu vừa rồi hoàn toàn ổn trong giao tiếp thực tế! (Mẹo: Bấm nút 🔑 Gắn Key AI góc trên để kết nối Gemini/Groq miễn phí nếu muốn AI đối đáp sâu mọi ngách chủ đề nhé).")
      : vietnameseNotes.join(" "),
    nativeWay: nativeWay,
    pronunciationTips: [
      {
        word: "Sentence Flow",
        ipa: "Nối âm & Ngữ điệu",
        tip: "Lên giọng nhẹ ở các từ khóa chính và lướt nhẹ các từ nối để câu nghe mềm mại như người bản xứ."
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
    const key = getSavedApiKey();
    return sendJson(res, 200, {
      hasCustomKey: Boolean(key),
      provider: detectKeyProvider(key)
    });
  }

  if (pathname === "/api/ai/save-key" && req.method === "POST") {
    try {
      const body = await readBody(req);
      const cleanKey = String(body.apiKey || "").trim();
      fs.writeFileSync(KEY_FILE, cleanKey, "utf8");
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
      const b = await readBody(req);
      const scId = b.scenario || "daily";
      const activeKey = String(b.apiKey || "").trim() || getSavedApiKey();
      const keyType = detectKeyProvider(activeKey);
      const sys = "You are " + (b.personaName || "Emma") + " (" + (b.personaRole || "Friend") + "). Create a spontaneous, friendly 1-2 sentence English conversation starter specifically for '" + (b.scenarioTitle || "Casual Chat") + "'. Return STRICT JSON: {\"greeting\":\"...\",\"greetingVi\":\"...\",\"starters\":[\"...\",\"...\"]}";

      if (keyType === "GEMINI") {
        const gTopic = await callGeminiApi(activeKey, sys, [], "New random topic " + Date.now());
        return sendJson(res, 200, { success: true, data: gTopic });
      }
      if (keyType === "GROQ") {
        const grTopic = await callGroqApi(activeKey, sys, [], "New random topic " + Date.now());
        return sendJson(res, 200, { success: true, data: grTopic });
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

    try {
      const body = await readBody(req);
      userText = String(body.userText || "").trim();
      scenarioId = body.scenario || "daily";
      personaName = body.personaName || "Emma";
      const personaRole = body.personaRole || "Native Friend";
      const scenarioTitle = body.scenarioTitle || "Casual Chat";
      history = Array.isArray(body.history) ? body.history : [];

      const activeKey = String(body.apiKey || "").trim() || getSavedApiKey();
      const keyType = detectKeyProvider(activeKey);
      const sysPrompt = buildSystemPrompt(scenarioTitle, personaName, personaRole);
      const userPrompt = "User spoke via microphone: \"" + userText + "\"";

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

      // 3. Tự động chạy LanguageTool Public Grammar API + Đối thoại ngữ cảnh (Đảm bảo 0% lỗi 402!)
      if (!aiData) {
        aiData = await runSmartRealtimeCoach(userText, scenarioId, personaName, history);
      }

      return sendJson(res, 200, {
        success: true,
        data: {
          provider: aiData.provider || "Live Grammar Coach",
          reply: String(aiData.reply || "That's interesting! Tell me a little more about it?"),
          replyVi: String(aiData.replyVi || ""),
          isPerfect: Boolean(aiData.isPerfect),
          praise: String(aiData.praise || "Cách bạn diễn đạt ý rất tự nhiên!"),
          corrected: String(aiData.corrected || userText),
          explanationVi: String(aiData.explanationVi || ""),
          nativeWay: String(aiData.nativeWay || aiData.corrected || userText),
          pronunciationTips: Array.isArray(aiData.pronunciationTips) ? aiData.pronunciationTips : [],
          nextHints: Array.isArray(aiData.nextHints) ? aiData.nextHints : []
        }
      });
    } catch (err) {
      const safeCoach = await runSmartRealtimeCoach(userText, scenarioId, personaName, history);
      return sendJson(res, 200, { success: true, data: safeCoach });
    }
  }

  return sendJson(res, 404, { success: false, message: "Not found" });
}

module.exports = { handleRequest: handleRequest };