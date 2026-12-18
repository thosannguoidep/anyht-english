(function () {
  "use strict";

  var STATS_STORAGE_KEY = "anyht_ai_speaking_day_stats_v2";

  var SCENARIOS = {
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
        greeting: SCENARIOS.daily.greeting,
        greetingVi: SCENARIOS.daily.greetingVi,
        starters: SCENARIOS.daily.starters.slice()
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
    mode: "DRILL", // "DRILL" (ELSA Lab) | "ROLEPLAY" (Mission) | "CHAT" (1-on-1 Free Talk & Call)
    selectedDay: 1,
    drillCategory: "VOCAB", // "VOCAB" | "SENTENCE"
    drillIndex: 0,
    drillResult: null,
    isDrillListening: false,
    lastAudioBlobUrl: "",
    mediaRecorder: null,
    mediaStream: null,
    audioChunks: [],

    // Roleplay Mission state
    roleplayMessages: [],
    roleplayUsedWords: {},
    roleplayTurnCount: 0,
    roleplayTargetTurns: 4,

    // Free Talk & Voice Call state
    scenarioId: "roadmap_day",
    messages: [],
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
    activeEngineLabel: "48-Day Smart Tutor AI",
    liveTranscript: "",
    finalBuffer: "",
    pauseTimer: null,
    recognition: null,
    errorBanner: "",
    delegatedHost: null,
    dayStats: {},

    init: function () {
      var self = this;
      this.loadStats();

      if (localStorage.getItem("anyht_ai_api_key")) {
        this.hasCustomKey = true;
        this.activeEngineLabel = "Gemini / Groq LLM";
      }

      if (typeof fetch === "function") {
        fetch("/api/ai/status")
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
    },

    loadStats: function () {
      try {
        var raw = localStorage.getItem(STATS_STORAGE_KEY);
        this.dayStats = raw ? (JSON.parse(raw) || {}) : {};
      } catch (e) {
        this.dayStats = {};
      }
    },

    saveStats: function () {
      try {
        localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(this.dayStats || {}));
      } catch (e) {}
    },

    getDayStat: function (dayNum) {
      var k = String(dayNum || this.selectedDay || 1);
      if (!this.dayStats[k]) {
        this.dayStats[k] = { practicedItems: {}, bestScore: 0, roleplayDone: false, turnsSpoken: 0 };
      }
      return this.dayStats[k];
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

    syncDay: function (dayNum, shouldSpeak) {
      var d = Math.max(1, Math.min(48, parseInt(dayNum, 10) || 1));
      this.selectedDay = d;
      this.drillIndex = 0;
      this.drillResult = null;
      this.clearRecordedBlob();
      this.resetRoleplayForDay();
      if (this.scenarioId === "roadmap_day" || !this.messages.length) {
        this.resetMessages(this.scenarioId);
        if (shouldSpeak && this.mode === "CHAT") {
          var firstMsg = this.messages[0];
          if (firstMsg) this.speak(firstMsg.text);
        }
      }
    },

    openForRoadmapDay: function (dayNum, targetMode) {
      this._userPinnedDay = true;
      this.stopAudioAndMic();
      this.mode = targetMode || "DRILL";
      this.scenarioId = "roadmap_day";
      this.syncDay(dayNum || (window.App && window.App.state.activeRoadmapDay) || 1, false);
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
      var sc = SCENARIOS[this.scenarioId] || SCENARIOS.daily;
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

    openPanel: function () {
      if (window.App && window.App.state && window.App.state.activeRoadmapDay) {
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
      if (!this._userPinnedDay && window.App && window.App.state && window.App.state.activeRoadmapDay) {
        if (this.selectedDay !== window.App.state.activeRoadmapDay && this.messages.length <= 1 && this.roleplayTurnCount === 0) {
          this.syncDay(window.App.state.activeRoadmapDay, false);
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

      if (!window.AudioEngine || typeof window.AudioEngine.startListening !== "function") return;
      if (window.speechSynthesis) window.speechSynthesis.cancel();

      this.isDrillListening = true;
      this.drillResult = null;
      this.render();
      this.startVoiceBlobCapture();

      window.AudioEngine.startListening({
        onStart: function () {
          self.isDrillListening = true;
          self.render();
        },
        onResult: function (transcript) {
          self.isDrillListening = false;
          self.stopVoiceBlobCapture();
          var graded = window.AudioEngine.gradePronunciation(item.target, transcript);
          self.drillResult = {
            transcript: transcript,
            score: graded.score,
            passed: graded.passed,
            wordBreakdown: graded.wordBreakdown || []
          };

          var st = self.getDayStat(self.selectedDay);
          var prevBest = st.practicedItems[item.key] || 0;
          if (graded.score > prevBest) {
            st.practicedItems[item.key] = graded.score;
          }
          if (graded.score > (st.bestScore || 0)) {
            st.bestScore = graded.score;
          }
          self.saveStats();

          if (graded.score >= 80) {
            window.AudioEngine.playTone("success");
            if (window.App && window.App.awardDailyCappedXp) {
              window.App.awardDailyCappedXp("ai_pronun_drill", 5, 10);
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

        if (act === "set-mode") {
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
          if (curItem) self.speak(curItem.target, rate);
        } else if (act === "speak-word") {
          var w = el.getAttribute("data-word");
          if (w) self.speak(w, 0.8);
        } else if (act === "drill-mic") {
          self.startDrillPronunciation();
        } else if (act === "play-self") {
          self.playSelfRecording();
        } else if (act === "reset-roleplay") {
          self.stopAudioAndMic();
          self.resetRoleplayForDay();
          self.render();
          if (self.roleplayMessages[0]) self.speak(self.roleplayMessages[0].text);
        } else if (act === "scenario") {
          self.handsFreeCall = false;
          self.stopAudioAndMic();
          self.resetMessages(el.getAttribute("data-id"));
          self.render();
          if (self.messages[0]) self.speak(self.messages[0].text);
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
          var pool = self.mode === "ROLEPLAY" ? self.roleplayMessages : self.messages;
          var m = pool.find(function (x) { return x.id === id; });
          if (m) self.speak(m.text);
        } else if (act === "toggle-vi") {
          var poolVi = self.mode === "ROLEPLAY" ? self.roleplayMessages : self.messages;
          var mv = poolVi.find(function (x) { return x.id === id; });
          if (mv) { mv.showVi = !mv.showVi; self.render(); }
        } else if (act === "speak-native") {
          var poolNat = self.mode === "ROLEPLAY" ? self.roleplayMessages : self.messages;
          var mn = poolNat.find(function (x) { return x.id === id; });
          if (mn && mn.feedback) self.speak(mn.feedback.nativeWay);
        } else if (act === "shadow") {
          var poolSh = self.mode === "ROLEPLAY" ? self.roleplayMessages : self.messages;
          var ms = poolSh.find(function (x) { return x.id === id; });
          if (ms && ms.feedback) self.practiceShadow(ms.id, ms.feedback.nativeWay);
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
            self.speak(lastAiSt.starters[sIdx], 0.92);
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
          body: JSON.stringify({ apiKey: key })
        });
        var d = await r.json();
        this.hasCustomKey = Boolean(d.hasCustomKey);
        this.activeEngineLabel = d.provider === "GROQ" ? "Groq Llama-3.3 AI" : (this.hasCustomKey ? "Google Gemini AI" : "48-Day Smart Tutor AI");
      } catch (e) {
        this.hasCustomKey = Boolean(key);
      }
      this.showKeyModal = false;
      this.render();
      if (window.App && window.App.toast) {
        window.App.toast("Đã lưu cấu hình khóa kết nối AI.", "success");
      }
    },

    getActiveMessages: function () {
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
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      var voices = window.speechSynthesis.getVoices() || [];
      var best =
        voices.find(function (v) { return v.name.indexOf("Natural") !== -1 && /^en/i.test(v.lang); }) ||
        voices.find(function (v) { return v.name.indexOf("Google US English") !== -1; }) ||
        voices.find(function (v) { return /^en-US/i.test(v.lang); });
      if (best) u.voice = best;
      u.lang = "en-US";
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
      var rec = new SR();
      this.recognition = rec;
      rec.lang = "en-US";
      rec.continuous = true;
      rec.interimResults = true;

      var inp = document.getElementById("ai-speaking-input");
      this.finalBuffer = inp && inp.value.trim() ? inp.value.trim() + " " : "";
      this.liveTranscript = this.finalBuffer;
      this.isRecording = true;
      this.render();

      rec.onresult = function (ev) {
        var interim = "";
        for (var i = ev.resultIndex; i < ev.results.length; i++) {
          var t = ev.results[i][0].transcript;
          if (ev.results[i].isFinal) self.finalBuffer += t + " ";
          else interim += t;
        }
        self.liveTranscript = (self.finalBuffer + interim).trim();
        var box = document.getElementById("ai-speaking-input");
        if (box) box.value = self.liveTranscript;

        if ((self.autoSendOnPause || self.handsFreeCall) && self.liveTranscript.split(/\s+/).length >= 2) {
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

    practiceShadow: function (msgId, target) {
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) return;
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      var badge = document.getElementById("shadow-" + msgId);
      if (badge) {
        badge.innerHTML =
          '<div class="mt-2 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-bold text-xs flex items-center gap-2">' +
            '<span class="ai-eq-bars is-live"><span></span><span></span><span></span><span></span></span>' +
            '<span>Đang nghe bạn nhại lại câu mẫu...</span>' +
          '</div>';
      }

      var rec = new SR();
      rec.lang = "en-US";
      rec.onresult = function (e) {
        var sp = e.results[0][0].transcript || "";
        var graded = window.AudioEngine && window.AudioEngine.gradePronunciation
          ? window.AudioEngine.gradePronunciation(target, sp)
          : { score: 85, wordBreakdown: [] };
        var pct = graded.score;
        var chips = (graded.wordBreakdown || []).map(function (w) {
          return '<span class="px-1.5 py-0.5 rounded font-semibold ' + (w.ok ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900 underline decoration-wavy") + '">' + esc(w.word) + '</span>';
        }).join(" ");

        if (badge) {
          badge.innerHTML =
            '<div class="mt-2 p-2.5 rounded-xl border text-xs space-y-1.5 ' + (pct >= 80 ? "bg-emerald-50/80 border-emerald-200 text-emerald-900" : "bg-amber-50/80 border-amber-200 text-amber-900") + '">' +
              '<div class="flex items-center justify-between font-extrabold">' +
                '<span>' + (pct >= 80 ? "✓ Phát âm rất chuẩn!" : "⚡ Khá tốt — chú ý các từ tô vàng:") + '</span>' +
                '<span class="px-2 py-0.5 rounded-full font-mono ' + (pct >= 80 ? "bg-emerald-600 text-white" : "bg-amber-500 text-slate-950") + '">' + pct + '%</span>' +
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
      var isRoleplay = this.mode === "ROLEPLAY";
      var activeScenarioId = isRoleplay ? "roadmap_day" : this.scenarioId;
      var sc = SCENARIOS[activeScenarioId] || SCENARIOS.roadmap_day;
      var dayCtx = (activeScenarioId === "roadmap_day") ? this.buildDayContextPayload() : null;

      this.isLoading = true;
      this.errorBanner = "";
      this.render();

      try {
        var res = await fetch("/api/ai/new-topic", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            scenario: sc.id,
            personaName: sc.name,
            personaRole: sc.role,
            scenarioTitle: dayCtx ? ("Day " + dayCtx.day + ": " + dayCtx.title) : sc.title,
            dayContext: dayCtx,
            apiKey: localStorage.getItem("anyht_ai_api_key") || ""
          })
        });
        var j = await res.json();
        if (!res.ok || !j.success) throw new Error(j.message || "API Error");
        var newMsg = {
          id: "ai-" + Date.now(),
          role: "ai",
          text: j.data.greeting,
          textVi: j.data.greetingVi || "",
          showVi: isRoleplay,
          starters: Array.isArray(j.data.starters) ? j.data.starters : []
        };
        if (isRoleplay) {
          this.roleplayTurnCount = 0;
          this.roleplayUsedWords = {};
          this.roleplayMessages = [newMsg];
        } else {
          this.messages = [newMsg];
        }
        this.isLoading = false;
        this.render();
        this.speak(j.data.greeting);
      } catch (err) {
        this.isLoading = false;
        if (isRoleplay) this.resetRoleplayForDay();
        else this.resetMessages(this.scenarioId);
        this.render();
      }
    },

    markUsedRoleplayVocab: function (spokenText, apiUsedList) {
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
      var isRoleplay = this.mode === "ROLEPLAY";
      var msgList = isRoleplay ? this.roleplayMessages : this.messages;
      var activeScenarioId = isRoleplay ? "roadmap_day" : this.scenarioId;
      var sc = SCENARIOS[activeScenarioId] || SCENARIOS.roadmap_day;
      var dayCtx = (activeScenarioId === "roadmap_day") ? this.buildDayContextPayload() : null;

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
          body: JSON.stringify({
            userText: text,
            scenario: sc.id,
            scenarioTitle: dayCtx ? ("Day " + dayCtx.day + ": " + dayCtx.title) : sc.title,
            personaName: sc.name,
            personaRole: sc.role,
            dayContext: dayCtx,
            history: history,
            apiKey: localStorage.getItem("anyht_ai_api_key") || ""
          })
        });
        var payload = await res.json();
        if (!res.ok || !payload.success) throw new Error(payload.message || "API Error");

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
            explanationVi: d.explanationVi,
            nativeWay: d.nativeWay,
            pronunciationTips: d.pronunciationTips || []
          };
        }

        var st = this.getDayStat(this.selectedDay);
        st.turnsSpoken = (st.turnsSpoken || 0) + 1;

        if (isRoleplay) {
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
        this.saveStats();

        msgList.push({
          id: "ai-" + Date.now(),
          role: "ai",
          text: d.reply,
          textVi: d.replyVi,
          showVi: false,
          starters: d.nextHints || []
        });

        this.isLoading = false;
        var wordCount = text.split(/\s+/).filter(Boolean).length;
        var normSpoken = text.toLowerCase();
        if (wordCount >= 3 && normSpoken !== (this._lastRewardedSpoken || "") && window.App && window.App.awardDailyCappedXp) {
          this._lastRewardedSpoken = normSpoken;
          window.App.awardDailyCappedXp("ai_speaking_turn", 10, 5);
        }

        this.render();
        var box = document.getElementById("ai-chat-box");
        if (box) box.scrollTop = box.scrollHeight;

        this.speak(d.reply, this.voiceSpeed, function () {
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

    // ========================================================================
    // SUB-VIEW 1: ELSA-STYLE PRONUNCIATION & SHADOWING LAB
    // ========================================================================
    renderDrillMode: function (dayObj, dayStat) {
      var deck = this.getDrillDeck();
      if (!deck.length) {
        return '<div class="academic-card p-8 text-center text-xs text-slate-500">Chưa có dữ liệu luyện phát âm cho ngày này.</div>';
      }
      var idx = Math.min(this.drillIndex, deck.length - 1);
      var cur = deck[idx];
      var vocabCount = (dayObj.vocab || []).length;
      var sentCount = extractDaySentences(dayObj).length;
      var practicedMap = dayStat.practicedItems || {};
      var masteredInDeck = deck.filter(function (it) { return (practicedMap[it.key] || 0) >= 80; }).length;
      var res = this.drillResult;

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

      var stripHtml = deck.map(function (it, i) {
        var sc = practicedMap[it.key] || 0;
        var isCur = i === idx;
        var cls = "bg-white border-slate-200 text-slate-600 hover:border-indigo-300";
        if (sc >= 80) cls = "bg-emerald-50 border-emerald-300 text-emerald-700 font-bold";
        else if (sc > 0) cls = "bg-amber-50 border-amber-300 text-amber-800 font-bold";
        if (isCur) cls = "bg-indigo-600 border-indigo-600 text-white font-extrabold shadow-sm";
        return (
          '<button type="button" data-ai-action="drill-jump" data-idx="' + i + '" class="w-9 h-9 rounded-xl border text-xs font-mono shrink-0 flex items-center justify-center transition ' + cls + '">' +
            (i + 1) +
          '</button>'
        );
      }).join("");

      return (
        '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
          '<!-- Main ELSA Pronunciation Stage -->' +
          '<div class="lg:col-span-8 academic-card overflow-hidden">' +
            '<div class="p-4 sm:p-5 bg-slate-50/80 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">' +
              '<div class="inline-flex p-1 rounded-2xl bg-slate-200/80">' +
                '<button type="button" data-ai-action="drill-cat" data-cat="VOCAB" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ' + (this.drillCategory === "VOCAB" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-900") + '">' +
                  '<i class="fa-solid fa-spell-check mr-1.5"></i>Từ vựng IPA (' + vocabCount + ')' +
                '</button>' +
                '<button type="button" data-ai-action="drill-cat" data-cat="SENTENCE" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ' + (this.drillCategory === "SENTENCE" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-900") + '">' +
                  '<i class="fa-solid fa-quote-left mr-1.5"></i>Mẫu câu bài học (' + sentCount + ')' +
                '</button>' +
              '</div>' +
              '<span class="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">' +
                'Đạt chuẩn ≥80%: ' + masteredInDeck + '/' + deck.length +
              '</span>' +
            '</div>' +

            '<!-- Horizontal Card Number Strip -->' +
            '<div class="px-4 sm:px-5 pt-3.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">' +
              stripHtml +
            '</div>' +

            '<!-- Center Speaking Card -->' +
            '<div class="p-5 sm:p-8 text-center space-y-5">' +
              '<div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-extrabold">' +
                '<i class="fa-solid fa-bullseye text-[10px]"></i>' +
                '<span>' + esc(cur.badge) + ' • Mục ' + (idx + 1) + '/' + deck.length + '</span>' +
              '</div>' +

              '<div class="space-y-2.5 max-w-2xl mx-auto">' +
                '<div class="flex flex-wrap items-center justify-center gap-1.5 leading-snug">' +
                  wordChipsHtml +
                '</div>' +
                (cur.ipa ? '<p class="font-mono text-sm sm:text-base font-semibold text-indigo-600">' + esc(cur.ipa) + '</p>' : "") +
                '<p class="text-xs sm:text-sm text-slate-600 font-medium bg-slate-50 inline-block px-4 py-1.5 rounded-xl border border-slate-200/80">' +
                  esc(cur.meaning) +
                '</p>' +
              '</div>' +

              '<!-- Native Audio & Self Audio Controls -->' +
              '<div class="flex flex-wrap items-center justify-center gap-2.5">' +
                '<button type="button" data-ai-action="drill-speak" data-rate="1.0" class="px-4 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 text-xs font-extrabold transition inline-flex items-center gap-1.5">' +
                  '<i class="fa-solid fa-volume-high"></i> Nghe mẫu (1.0x)' +
                '</button>' +
                '<button type="button" data-ai-action="drill-speak" data-rate="0.68" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition inline-flex items-center gap-1.5">' +
                  '<i class="fa-solid fa-turtle text-amber-600"></i> Nghe chậm (0.7x)' +
                '</button>' +
                (this.lastAudioBlobUrl ? (
                  '<button type="button" data-ai-action="play-self" class="px-4 py-2 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-cyan-800 border border-cyan-200 text-xs font-extrabold transition inline-flex items-center gap-1.5">' +
                    '<i class="fa-solid fa-headphones"></i> Nghe lại giọng bạn' +
                  '</button>'
                ) : "") +
              '</div>' +

              '<!-- App-Style Glowing Voice Orb Mic Button -->' +
              '<div class="pt-2 pb-1 flex flex-col items-center justify-center gap-3">' +
                '<button type="button" data-ai-action="drill-mic" class="ai-voice-orb ' + (this.isDrillListening ? "is-listening" : "") + ' w-20 h-20 sm:w-24 sm:h-24 rounded-full flex flex-col items-center justify-center text-white shadow-xl transition">' +
                  (this.isDrillListening
                    ? '<span class="ai-eq-bars is-live"><span></span><span></span><span></span><span></span><span></span></span>'
                    : '<i class="fa-solid fa-microphone text-2xl sm:text-3xl"></i>') +
                '</button>' +
                '<span class="text-xs font-bold ' + (this.isDrillListening ? "text-rose-600 animate-pulse" : "text-slate-500") + '">' +
                  (this.isDrillListening ? "Đang lắng nghe... Hãy đọc to và rõ ràng!" : "Chạm vào Mic để bắt đầu chấm điểm phát âm") +
                '</span>' +
              '</div>' +

              '<!-- Instant ELSA Score Card -->' +
              (res ? (
                '<div class="max-w-xl mx-auto p-4 rounded-2xl border-2 text-left space-y-2.5 ' +
                  (res.score >= 80 ? "bg-emerald-50/60 border-emerald-400" : "bg-amber-50/60 border-amber-300") + '">' +
                  '<div class="flex items-center justify-between gap-3">' +
                    '<div class="flex items-center gap-3">' +
                      '<div class="w-12 h-12 rounded-2xl flex items-center justify-center font-mono font-black text-sm text-white shadow-sm ' +
                        (res.score >= 80 ? "bg-emerald-600" : "bg-amber-500") + '">' +
                        res.score + '%' +
                      '</div>' +
                      '<div>' +
                        '<h5 class="text-xs sm:text-sm font-extrabold text-slate-900">' +
                          (res.score >= 92 ? "🌟 Phát âm tuyệt vời như bản xứ!" : res.score >= 80 ? "✓ Đạt chuẩn! Phát âm rõ ràng" : "⚡ Khá gần đúng — hãy đọc rõ âm cuối hơn") +
                        '</h5>' +
                        '<p class="text-xs text-slate-600">AI nghe được: <strong class="text-slate-900">"' + esc(res.transcript) + '"</strong></p>' +
                      '</div>' +
                    '</div>' +
                  '</div>' +
                  (res.score < 100 && cur.type === "SENTENCE"
                    ? '<p class="text-[11px] text-slate-600"><i class="fa-solid fa-hand-pointer text-indigo-500 mr-1"></i>Mẹo: Chạm trực tiếp vào từ màu đỏ ở trên để nghe AI đọc chậm riêng từ đó!</p>'
                    : "") +
                '</div>'
              ) : "") +
            '</div>' +

            '<!-- Prev / Next Footer -->' +
            '<div class="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">' +
              '<button type="button" data-ai-action="drill-prev" ' + (idx === 0 ? "disabled" : "") + ' class="px-4 py-2 rounded-xl bg-white border border-slate-200 disabled:opacity-40 text-xs font-bold text-slate-700 hover:bg-slate-50 transition">' +
                '<i class="fa-solid fa-arrow-left mr-1"></i> Câu trước' +
              '</button>' +
              '<button type="button" data-ai-action="drill-next" class="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition">' +
                'Tiếp theo <i class="fa-solid fa-arrow-right ml-1"></i>' +
              '</button>' +
            '</div>' +
          '</div>' +

          '<!-- Right Lesson Coaching Sidebar -->' +
          '<aside class="lg:col-span-4 space-y-4">' +
            '<div class="academic-card p-5 space-y-3">' +
              '<span class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 block">BÍ QUYẾT PHÁT ÂM NGÀY ' + dayObj.day + '</span>' +
              '<h4 class="text-sm font-display font-extrabold text-slate-900">Lộ trình 3 bước chuẩn App</h4>' +
              '<div class="space-y-2 text-xs text-slate-600 leading-relaxed">' +
                '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100"><strong>1. Nghe mẫu 1.0x & 0.7x:</strong> Bắt chước trọng âm và âm đuôi (/s/, /z/, /t/, /d/).</div>' +
                '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100"><strong>2. Thu âm & So sánh:</strong> Bấm <em>Nghe lại giọng bạn</em> để tự phát hiện chỗ lướt âm.</div>' +
                '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100"><strong>3. Sang Nhập vai AI:</strong> Khi đạt ≥80% từ & câu, chuyển sang Tab <em>2. Nhập vai bài học</em> để ghép vào hội thoại!</div>' +
              '</div>' +
              '<button type="button" data-ai-action="set-mode" data-mode="ROLEPLAY" class="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition flex items-center justify-center gap-2">' +
                '<i class="fa-solid fa-masks-theater"></i> Sang Bước 2: Nhập Vai Tình Huống →' +
              '</button>' +
            '</div>' +
          '</aside>' +
        '</div>'
      );
    },

    // ========================================================================
    // SUB-VIEW 2 & 3: GUIDED ROLEPLAY MISSION & 1-ON-1 FREE TALK / VOICE CALL
    // ========================================================================
    renderConversationWorkspace: function (dayObj, dayStat) {
      var isRoleplay = this.mode === "ROLEPLAY";
      var activeScenarioId = isRoleplay ? "roadmap_day" : this.scenarioId;
      var sc = SCENARIOS[activeScenarioId] || SCENARIOS.roadmap_day;
      var msgList = this.getActiveMessages();
      var lastAi = this.getLastAi();
      var self = this;

      var targetWords = (dayObj.vocab || []).slice(0, 8);
      var usedWordCount = targetWords.filter(function (v) {
        return Boolean(self.roleplayUsedWords[cleanWordForSpeech(v.word).toLowerCase()]);
      }).length;

      var chatHtml = msgList.map(function (m) {
        if (m.role === "ai") {
          return (
            '<div class="flex items-start gap-3 max-w-3xl">' +
              '<div class="w-9 h-9 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center text-xs font-display font-extrabold shrink-0 mt-0.5 shadow-sm">' +
                '<i class="fa-solid ' + esc(sc.avatar) + '"></i>' +
              '</div>' +
              '<div class="bg-white border border-slate-200/90 rounded-2xl rounded-tl-md p-4 shadow-sm space-y-2.5 flex-1">' +
                '<div class="flex items-center justify-between gap-2">' +
                  '<span class="text-xs font-extrabold text-indigo-700">' + esc(sc.name) + ' <span class="font-medium text-slate-400">• ' + esc(isRoleplay ? ("Nhiệm vụ Ngày " + dayObj.day) : sc.role) + '</span></span>' +
                  '<div class="flex gap-1.5">' +
                    '<button type="button" data-ai-action="speak-msg" data-msg-id="' + esc(m.id) + '" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-600 hover:text-white text-[11px] font-bold text-slate-700 transition"><i class="fa-solid fa-volume-high mr-1"></i>Nghe</button>' +
                    (m.textVi ? '<button type="button" data-ai-action="toggle-vi" data-msg-id="' + esc(m.id) + '" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-amber-50 hover:text-amber-800 text-[11px] font-bold text-slate-600 transition">Dịch</button>' : "") +
                  '</div>' +
                '</div>' +
                '<p class="text-sm text-slate-800 leading-relaxed transition ' + (self.showSubtitles ? "" : "blur-sm hover:blur-none select-none") + '">' + esc(m.text) + '</p>' +
                (m.showVi && m.textVi ? '<p class="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200/80 leading-relaxed">' + esc(m.textVi) + '</p>' : "") +
              '</div>' +
            '</div>'
          );
        }

        var fb = m.feedback;
        var fbBlock = "";
        if (fb) {
          var usedBadges = (fb.usedTargetWords || []).map(function (uw) {
            return '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">✓ Đã dùng từ khóa: ' + esc(uw) + '</span>';
          }).join("");

          fbBlock =
            '<div class="max-w-3xl ml-auto rounded-2xl bg-white border ' + (fb.isPerfect ? "border-emerald-200" : "border-amber-200") + ' p-4 shadow-sm space-y-3 text-xs">' +
              '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<div class="flex items-center gap-2 font-extrabold ' + (fb.isPerfect ? "text-emerald-700" : "text-amber-800") + '">' +
                  '<i class="fa-solid ' + (fb.isPerfect ? "fa-circle-check text-emerald-600" : "fa-wand-magic-sparkles text-amber-500") + '"></i>' +
                  '<span>' + esc(fb.praise) + '</span>' +
                '</div>' +
                '<span class="px-2.5 py-0.5 rounded-full font-mono font-extrabold text-[11px] ' + (fb.grammarScore >= 90 ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900") + '">' +
                  'Ngữ pháp: ' + (fb.grammarScore || 92) + '%' +
                '</span>' +
              '</div>' +
              (usedBadges ? '<div class="flex flex-wrap gap-1.5">' + usedBadges + '</div>' : "") +
              (!fb.isPerfect
                ? '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
                    '<div class="p-3 rounded-xl bg-rose-50/60 border border-rose-200/70"><span class="text-[10px] font-bold uppercase text-rose-600 block mb-0.5">Câu bạn nói</span><span class="line-through text-slate-500">' + esc(m.text) + '</span></div>' +
                    '<div class="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/80"><span class="text-[10px] font-bold uppercase text-emerald-700 block mb-0.5">Diễn đạt chuẩn hơn</span><span class="font-bold text-emerald-950">' + esc(fb.corrected) + '</span></div>' +
                  '</div>'
                : "") +
              '<p class="text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">' + esc(fb.explanationVi) + '</p>' +
              '<div class="p-3.5 rounded-xl bg-indigo-50/50 border border-indigo-100 space-y-2">' +
                '<div class="flex flex-wrap items-center justify-between gap-2">' +
                  '<span class="font-extrabold text-indigo-900">Câu mẫu chuẩn người bản xứ:</span>' +
                  '<div class="flex gap-1.5">' +
                    '<button type="button" data-ai-action="speak-native" data-msg-id="' + esc(m.id) + '" class="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-indigo-700 font-bold hover:bg-indigo-50 transition"><i class="fa-solid fa-volume-high mr-1"></i>Nghe mẫu</button>' +
                    '<button type="button" data-ai-action="shadow" data-msg-id="' + esc(m.id) + '" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition"><i class="fa-solid fa-microphone mr-1"></i>Nhại lại chấm %</button>' +
                  '</div>' +
                '</div>' +
                '<p class="text-sm font-semibold text-indigo-950">"' + esc(fb.nativeWay) + '"</p>' +
                '<div id="shadow-' + esc(m.id) + '"></div>' +
              '</div>' +
            '</div>';
        }

        return (
          '<div class="space-y-2.5">' +
            '<div class="flex justify-end"><div class="max-w-2xl bg-indigo-600 text-white rounded-2xl rounded-tr-md px-4 py-3 text-sm font-medium shadow-sm">' + esc(m.text) + '</div></div>' +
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
                return (
                  '<div class="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 hover:bg-indigo-50/70 border border-slate-200/90 hover:border-indigo-200 transition">' +
                    '<button type="button" data-ai-action="speak-starter" data-idx="' + i + '" class="w-7 h-7 rounded-lg bg-white border border-slate-200 text-indigo-600 hover:bg-indigo-600 hover:text-white text-[11px] flex items-center justify-center shrink-0 transition" title="Nghe đọc mẫu gợi ý">' +
                      '<i class="fa-solid fa-volume-high"></i>' +
                    '</button>' +
                    '<button type="button" data-ai-action="starter" data-idx="' + i + '" class="text-left text-xs text-slate-700 hover:text-indigo-900 font-medium leading-snug flex-1">' +
                      '"' + esc(st) + '"' +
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
            Object.keys(SCENARIOS).map(function (k) {
              var it = SCENARIOS[k];
              var act = it.id === self.scenarioId;
              var labelRole = it.id === "roadmap_day" ? ("Ngày " + dayObj.day + " (48 Ngày)") : it.badge;
              return (
                '<button type="button" data-ai-action="scenario" data-id="' + esc(it.id) + '" class="p-3 rounded-2xl text-left border transition flex items-center gap-2.5 ' +
                (act ? "bg-indigo-50/80 text-slate-900 border-indigo-500 ring-2 ring-indigo-500/10" : "bg-white text-slate-700 border-slate-200 hover:border-indigo-300") + '">' +
                  '<div class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs ' + (act ? "bg-indigo-600 text-white shadow-sm" : "bg-slate-100 text-slate-600") + '">' +
                    '<i class="fa-solid ' + esc(it.avatar) + '"></i>' +
                  '</div>' +
                  '<div class="min-w-0">' +
                    '<div class="text-xs font-display font-extrabold text-slate-900 truncate">' + esc(it.name) + '</div>' +
                    '<div class="text-[10px] font-semibold text-indigo-600 truncate">' + esc(labelRole) + '</div>' +
                  '</div>' +
                '</button>'
              );
            }).join("") +
          '</div>';
      }

      var firstFormula = String(dayObj.formula || "").split("•")[0].trim();

      return (
        '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
          '<div class="lg:col-span-8 space-y-4">' +
            (scenarioRowHtml ? '<div class="academic-card p-3.5 sm:p-4 space-y-2.5">' + scenarioRowHtml + '</div>' : "") +

            '<!-- Toolbar Strip: Voice Call / Speed / Subtitles / New Topic -->' +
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
                    '<span>Tiến độ Nhiệm vụ: ' + Math.min(this.roleplayTurnCount, this.roleplayTargetTurns) + '/' + this.roleplayTargetTurns + ' lượt nói</span>' +
                  '</span>'
                )) +

                '<div class="inline-flex rounded-xl bg-slate-100 p-0.5 border border-slate-200/80">' +
                  [{ r: 0.8, lbl: "0.8x" }, { r: 0.95, lbl: "Chuẩn" }, { r: 1.1, lbl: "1.1x" }].map(function (sp) {
                    var isSp = Math.abs(self.voiceSpeed - sp.r) < 0.04;
                    return '<button type="button" data-ai-action="set-speed" data-speed="' + sp.r + '" class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ' + (isSp ? "bg-white text-indigo-700 shadow-sm" : "text-slate-500 hover:text-slate-800") + '">' + sp.lbl + '</button>';
                  }).join("") +
                '</div>' +
              '</div>' +

              '<div class="flex flex-wrap items-center gap-1.5">' +
                '<button type="button" data-ai-action="' + (isRoleplay ? "reset-roleplay" : "new-topic") + '" class="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition">' +
                  '<i class="fa-solid fa-shuffle mr-1"></i>' + (isRoleplay ? "Đổi tình huống" : "Chủ đề mới") +
                '</button>' +
                '<button type="button" data-ai-action="subtitles" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition">' +
                  (this.showSubtitles ? '<i class="fa-regular fa-eye-slash mr-1"></i>Ẩn chữ' : '<i class="fa-regular fa-eye mr-1"></i>Hiện chữ') +
                '</button>' +
              '</div>' +
            '</div>' +

            '<!-- Chat Stream -->' +
            '<div id="ai-chat-box" class="academic-card p-4 sm:p-5 bg-slate-50/60 space-y-4 min-h-[260px] max-h-[48dvh] sm:max-h-[420px] overflow-y-auto">' +
              chatHtml +
              (this.isLoading ? '<div class="flex items-center gap-2 text-xs font-bold text-indigo-600 pl-2"><i class="fa-solid fa-circle-notch fa-spin"></i><span>' + esc(sc.name) + ' đang chấm ngữ pháp & phản hồi...</span></div>' : "") +
            '</div>' +

            '<!-- App-Style Voice & Text Dock -->' +
            '<div class="academic-card p-3.5 sm:p-5 space-y-3.5">' +
              hintsHtml +
              '<div class="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">' +
                '<button type="button" data-ai-action="mic" class="px-5 py-3 rounded-2xl font-extrabold text-xs text-white shadow-md transition inline-flex items-center justify-center gap-2.5 shrink-0 ' + (this.isRecording ? "bg-rose-600 ring-4 ring-rose-500/25" : "bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700") + '">' +
                  (this.isRecording
                    ? '<span class="ai-eq-bars is-live"><span></span><span></span><span></span><span></span></span><span>Đang nghe... (Chạm để dừng)</span>'
                    : '<i class="fa-solid fa-microphone text-sm"></i><span>Chạm để nói tiếng Anh</span>') +
                '</button>' +
                '<div class="flex-1 flex gap-2 min-w-0">' +
                  '<input id="ai-speaking-input" type="text" value="' + esc(this.liveTranscript) + '" placeholder="Hoặc gõ câu trả lời tiếng Anh tại đây..." class="flex-1 min-w-0 px-3.5 py-3 rounded-2xl bg-slate-50 focus:bg-white border border-slate-200 focus:border-indigo-500 focus:outline-none text-xs sm:text-sm text-slate-900" />' +
                  '<button type="button" data-ai-action="send" class="px-4 sm:px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-sm transition inline-flex items-center justify-center gap-1.5 shrink-0">' +
                    '<span>Gửi</span>' +
                    '<i class="fa-solid fa-paper-plane text-[10px]"></i>' +
                  '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<!-- Right Mission & Vocabulary Target Rail -->' +
          '<aside class="lg:col-span-4 space-y-4">' +
            '<div class="academic-card p-5 space-y-3.5 border-2 ' + (dayStat.roleplayDone ? "border-emerald-300 bg-emerald-50/20" : "border-indigo-100") + '">' +
              '<div class="flex items-center justify-between">' +
                '<span class="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">MỤC TIÊU NÓI NGÀY ' + dayObj.day + '</span>' +
                (dayStat.roleplayDone
                  ? '<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">✓ Hoàn thành</span>'
                  : '<span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">+25 XP</span>') +
              '</div>' +

              (firstFormula ? (
                '<div class="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100 space-y-1">' +
                  '<span class="text-[10px] font-extrabold uppercase text-indigo-700 block">Cấu trúc cần áp dụng:</span>' +
                  '<p class="font-mono text-xs font-bold text-slate-900 leading-relaxed">' + esc(firstFormula) + '</p>' +
                '</div>'
              ) : "") +

              '<div class="space-y-2">' +
                '<div class="flex items-center justify-between text-xs">' +
                  '<span class="font-extrabold text-slate-800">Từ khóa thử thách đưa vào câu nói:</span>' +
                  '<span class="font-mono font-bold text-emerald-700">' + usedWordCount + '/' + targetWords.length + '</span>' +
                '</div>' +
                '<div class="flex flex-wrap gap-1.5">' +
                  targetWords.map(function (v) {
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
                '<p class="text-[11px] text-slate-500 leading-relaxed">Chạm vào từ bất kỳ để nghe phát âm và thử đặt câu có chứa từ đó khi nói chuyện với AI!</p>' +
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

    render: function () {
      var mount = document.getElementById("mainView");
      if (!mount || !window.App || window.App.state.activeTab !== "ai_speaking") return;

      var dayObj = this.getCurrentDayObj() || { day: 1, title: "UNIT 1", vocab: [], grammarSections: [] };
      var dayStat = this.getDayStat(dayObj.day);
      var cleanDayTitle = String(dayObj.title || "").replace(/^UNIT\s*\d+:\s*/i, "");
      var practicedTotal = Object.keys(dayStat.practicedItems || {}).length;
      var activeRmDay = (window.App.state && window.App.state.activeRoadmapDay) || 1;

      var keyModalHtml = "";
      if (this.showKeyModal) {
        keyModalHtml =
          '<div class="fixed inset-0 z-[10005] bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4">' +
            '<div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-slate-200 view-animate">' +
              '<div class="flex items-center justify-between">' +
                '<h3 class="text-base font-display font-extrabold text-slate-900">Cấu hình mô hình AI nâng cao</h3>' +
                '<button type="button" data-ai-action="close-key" class="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark"></i></button>' +
              '</div>' +
              '<div class="text-xs text-slate-600 space-y-2 leading-relaxed">' +
                (this.hasCustomKey
                  ? '<div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold flex items-center gap-2"><i class="fa-solid fa-circle-check text-emerald-600"></i><span>Đã kết nối thành công ' + esc(this.activeEngineLabel) + ' trên hệ thống! Bạn có thể đóng bảng này và luyện nói ngay.</span></div>'
                  : "") +
                '<p>Nếu muốn thay đổi sang khóa API cá nhân khác, bạn có thể dán mã dưới đây (hoặc để nguyên cấu hình mặc định đã kết nối):</p>' +
                '<p>• <strong>Google Gemini Key</strong> (<code>AIza...</code>) tại <em>aistudio.google.com/apikey</em></p>' +
                '<p>• <strong>Groq Llama-3.3 Key</strong> (<code>gsk_...</code>) tại <em>console.groq.com/keys</em></p>' +
              '</div>' +
              '<input id="ai-api-key-input" type="password" value="' + esc(localStorage.getItem("anyht_ai_api_key") || "") + '" placeholder="Dán mã AIza... hoặc gsk_... tại đây" class="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:outline-none text-xs font-mono text-slate-900" />' +
              '<div class="flex justify-end gap-2 pt-1">' +
                '<button type="button" data-ai-action="close-key" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">Đóng</button>' +
                '<button type="button" data-ai-action="save-key" class="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm">Lưu kết nối</button>' +
              '</div>' +
            '</div>' +
          '</div>';
      }

      mount.innerHTML =
        '<div class="space-y-5 view-animate">' +
          '<!-- 1. APP-STYLE DARK STUDIO HEADER BOUND TO 48-DAY COURSE -->' +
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
                  '<button type="button" data-ai-action="open-key" class="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-semibold transition">' +
                    '<i class="fa-solid fa-key text-amber-400 mr-1"></i>Key AI' +
                  '</button>' +
                '</div>' +
              '</div>' +

              '<!-- Quick Stats Strip -->' +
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

            '<!-- 3 Speaking App Modes Segmented Bar -->' +
            '<div class="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 bg-white">' +
              [
                { id: "DRILL", icon: "fa-waveform-lines", badge: "Bước 1 • ELSA Lab", title: "Phát Âm Từ & Câu Theo Ngày", desc: "Chấm % từng từ, nghe lại giọng mình" },
                { id: "ROLEPLAY", icon: "fa-masks-theater", badge: "Bước 2 • Speak Mission", title: "Nhập Vai Tình Huống Bài Học", desc: "Thử thách ghép từ vựng & cấu trúc" },
                { id: "CHAT", icon: "fa-headset", badge: "Bước 3 • AI Voice Call", title: "Đối Thoại Tự Do 1-1 Rảnh Tay", desc: "Trò chuyện phản xạ & sửa lỗi Vietlish" }
              ].map(function (tab) {
                var isAct = Coach.mode === tab.id;
                return (
                  '<button type="button" data-ai-action="set-mode" data-mode="' + tab.id + '" class="p-4 text-left transition relative flex items-start gap-3 ' + (isAct ? "bg-indigo-50/70" : "hover:bg-slate-50") + '">' +
                    (isAct ? '<span class="absolute inset-x-0 bottom-0 h-0.5 bg-indigo-600"></span>' : "") +
                    '<div class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-sm ' + (isAct ? "bg-indigo-600 text-white shadow-sm" : "bg-slate-100 text-slate-600") + '">' +
                      '<i class="fa-solid ' + (tab.icon === "fa-waveform-lines" ? "fa-microphone-lines" : tab.icon) + '"></i>' +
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
