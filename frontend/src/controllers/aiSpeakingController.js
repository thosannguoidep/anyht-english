(function () {
  "use strict";

  var SCENARIOS = {
    daily: {
      id: "daily",
      name: "Emma",
      role: "Đời thường",
      avatar: "fa-mug-hot",
      title: "Trò chuyện Cà phê Đời thường",
      greeting: "Hey! Good to see you! How's your day going so far—anything fun or busy happening?",
      greetingVi: "Chào bạn! Rất vui được gặp bạn! Hôm nay của bạn thế nào rồi—có chuyện gì vui hay bận rộn không?",
      starters: [
        "Pretty good! I spent most of my evening working on my web project.",
        "Honestly, I'm a little tired today because I had a busy schedule."
      ]
    },
    it_work: {
      id: "it_work",
      name: "Alex",
      role: "Dự án CNTT",
      avatar: "fa-laptop-code",
      title: "Giao tiếp Công sở & Dự án IT",
      greeting: "Hey! Quick sync before standup—what feature or bug are you focusing on right now?",
      greetingVi: "Chào bạn! Trao đổi nhanh trước giờ họp nhé—hiện bạn đang tập trung làm tính năng hay sửa lỗi nào thế?",
      starters: [
        "Right now I'm redesigning the user interface to make it cleaner and more intuitive.",
        "I'm working on optimizing our frontend components and fixing layout bugs."
      ]
    },
    interview: {
      id: "interview",
      name: "Sarah",
      role: "Phỏng vấn IT",
      avatar: "fa-briefcase",
      title: "Phỏng vấn Xin việc Tự nhiên",
      greeting: "Hi there! Thanks for joining me today. Could you tell me a bit about yourself and a project you're proud of?",
      greetingVi: "Chào bạn! Cảm ơn bạn đã tham gia hôm nay. Bạn có thể giới thiệu đôi nét về bản thân và một dự án bạn tâm đắc không?",
      starters: [
        "Sure! I study Information Technology and recently built an interactive English learning platform.",
        "Thanks for having me! I enjoy building web applications with clean user experiences."
      ]
    },
    travel: {
      id: "travel",
      name: "Liam",
      role: "Du lịch thực tế",
      avatar: "fa-plane-departure",
      title: "Giao tiếp Du lịch Thực tế",
      greeting: "Welcome! Are you traveling solo on this trip, or exploring around with friends and family?",
      greetingVi: "Chào mừng bạn! Chuyến này bạn đi một mình hay khám phá cùng bạn bè, người thân?",
      starters: [
        "I'm traveling with my friends, and we're looking for great local food.",
        "It's my first time visiting here! What's your favorite spot in town?"
      ]
    }
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  var Coach = {
    scenarioId: "daily",
    messages: [],
    isRecording: false,
    isLoading: false,
    autoSendOnPause: true,
    voiceSpeed: 0.96,
    showSubtitles: true,
    showKeyModal: false,
    hasCustomKey: false,
    activeEngineLabel: "LanguageTool Grammar AI",
    liveTranscript: "",
    finalBuffer: "",
    pauseTimer: null,
    recognition: null,
    errorBanner: "",
    delegatedHost: null,

    init: function () {
      var self = this;
      if (localStorage.getItem("anyht_ai_api_key")) {
        this.hasCustomKey = true;
        this.activeEngineLabel = "Gemini / Groq AI";
      }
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

      this.resetMessages("daily");
    },

    resetMessages: function (id) {
      this.scenarioId = id || "daily";
      var sc = SCENARIOS[this.scenarioId] || SCENARIOS.daily;
      this.errorBanner = "";
      this.messages = [
        {
          id: "welcome-" + Date.now(),
          role: "ai",
          text: sc.greeting,
          textVi: sc.greetingVi,
          showVi: false,
          starters: sc.starters.slice()
        }
      ];
    },

    openPanel: function () {
      if (window.App && typeof window.App.switchTab === "function") {
        window.App.switchTab("ai_speaking");
      }
    },

    closePanel: function () {
      this.stopAudioAndMic();
      if (window.App && typeof window.App.switchTab === "function") {
        window.App.switchTab("dashboard");
      }
    },

    mountIntoMain: function (mainEl) {
      if (!mainEl) return;
      this.bindDelegatedEvents(mainEl);
      this.render();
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

        if (act === "scenario") {
          self.stopAudioAndMic();
          self.resetMessages(el.getAttribute("data-id"));
          self.render();
          self.speak((SCENARIOS[self.scenarioId] || SCENARIOS.daily).greeting);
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
          var m = self.messages.find(function (x) { return x.id === id; });
          if (m) self.speak(m.text);
        } else if (act === "toggle-vi") {
          var mv = self.messages.find(function (x) { return x.id === id; });
          if (mv) { mv.showVi = !mv.showVi; self.render(); }
        } else if (act === "speak-native") {
          var mn = self.messages.find(function (x) { return x.id === id; });
          if (mn && mn.feedback) self.speak(mn.feedback.nativeWay);
        } else if (act === "shadow") {
          var ms = self.messages.find(function (x) { return x.id === id; });
          if (ms && ms.feedback) self.practiceShadow(ms.id, ms.feedback.nativeWay);
        } else if (act === "starter") {
          var idx = parseInt(el.getAttribute("data-idx"), 10);
          var lastAi = self.getLastAi();
          var inp = document.getElementById("ai-speaking-input");
          if (inp && lastAi && lastAi.starters[idx]) {
            inp.value = lastAi.starters[idx];
            inp.focus();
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
        this.activeEngineLabel = d.provider === "GROQ" ? "Groq Llama-3.3 AI" : (this.hasCustomKey ? "Google Gemini AI" : "LanguageTool Grammar AI");
      } catch (e) {
        this.hasCustomKey = Boolean(key);
      }
      this.showKeyModal = false;
      this.render();
      if (window.App && window.App.toast) {
        window.App.toast("Đã lưu cấu hình khóa kết nối AI.", "success");
      }
    },

    getLastAi: function () {
      for (var i = this.messages.length - 1; i >= 0; i--) {
        if (this.messages[i].role === "ai") return this.messages[i];
      }
      return null;
    },

    stopAudioAndMic: function () {
      if (this.pauseTimer) clearTimeout(this.pauseTimer);
      if (this.recognition) {
        try { this.recognition.onend = null; this.recognition.stop(); } catch (e) {}
      }
      this.isRecording = false;
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    },

    speak: function (text) {
      if (!window.speechSynthesis || !text) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      var voices = window.speechSynthesis.getVoices() || [];
      var best =
        voices.find(function (v) { return v.name.indexOf("Natural") !== -1 && /^en/i.test(v.lang); }) ||
        voices.find(function (v) { return v.name.indexOf("Google US English") !== -1; }) ||
        voices.find(function (v) { return /^en-US/i.test(v.lang); });
      if (best) u.voice = best;
      u.lang = "en-US";
      u.rate = this.voiceSpeed;
      window.speechSynthesis.speak(u);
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

        if (self.autoSendOnPause && self.liveTranscript.split(/\s+/).length >= 2) {
          if (self.pauseTimer) clearTimeout(self.pauseTimer);
          self.pauseTimer = setTimeout(function () {
            if (self.isRecording && self.liveTranscript.trim()) {
              self.finishMicAndSend(true);
            }
          }, 2400);
        }
      };

      rec.onerror = function () { self.isRecording = false; self.render(); };
      rec.onend = function () { if (self.isRecording) { self.isRecording = false; self.render(); } };
      rec.start();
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
      var badge = document.getElementById("shadow-" + msgId);
      if (badge) badge.innerHTML = '<span class="text-rose-600 font-semibold text-xs"><i class="fa-solid fa-microphone-lines animate-pulse mr-1"></i>Đang lắng nghe bạn đọc lại...</span>';

      var rec = new SR();
      rec.lang = "en-US";
      rec.onresult = function (e) {
        var sp = e.results[0][0].transcript || "";
        var tWords = target.toLowerCase().replace(/[^a-z0-9\s]/g, "").split(/\s+/).filter(Boolean);
        var sWords = sp.toLowerCase().replace(/[^a-z0-9\s]/g, "").split(/\s+/).filter(Boolean);
        var hit = 0;
        tWords.forEach(function (w) { if (sWords.indexOf(w) !== -1) hit++; });
        var pct = tWords.length ? Math.round((hit / tWords.length) * 100) : 100;
        if (badge) {
          badge.innerHTML = pct >= 75
            ? '<span class="text-emerald-700 font-bold text-xs">✓ Phát âm rất tốt (' + pct + '%): "' + esc(sp) + '"</span>'
            : '<span class="text-amber-700 font-semibold text-xs">Độ khớp ' + pct + '% ("' + esc(sp) + '") — Hãy bấm Nghe mẫu rồi thử lại nhé.</span>';
        }
      };
      rec.start();
    },

    fetchNewTopic: async function () {
      if (this.isLoading) return;
      this.stopAudioAndMic();
      var sc = SCENARIOS[this.scenarioId] || SCENARIOS.daily;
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
            scenarioTitle: sc.title,
            apiKey: localStorage.getItem("anyht_ai_api_key") || ""
          })
        });
        var j = await res.json();
        if (!res.ok || !j.success) throw new Error(j.message || "API Error");
        this.messages = [
          {
            id: "ai-" + Date.now(),
            role: "ai",
            text: j.data.greeting,
            textVi: j.data.greetingVi || "",
            showVi: false,
            starters: Array.isArray(j.data.starters) ? j.data.starters : []
          }
        ];
        this.isLoading = false;
        this.render();
        this.speak(j.data.greeting);
      } catch (err) {
        this.isLoading = false;
        this.errorBanner = "Không tải được chủ đề hội thoại mới (" + err.message + ").";
        this.render();
      }
    },

    sendTurn: async function (rawText) {
      var text = String(rawText || "").trim();
      if (!text || this.isLoading) return;

      this.stopAudioAndMic();
      this.errorBanner = "";
      var sc = SCENARIOS[this.scenarioId] || SCENARIOS.daily;
      var userMsgId = "u-" + Date.now();
      var history = this.messages.map(function (m) { return { role: m.role, text: m.text }; });

      this.messages.push({ id: userMsgId, role: "user", text: text, feedback: null });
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
            scenarioTitle: sc.title,
            personaName: sc.name,
            personaRole: sc.role,
            history: history,
            apiKey: localStorage.getItem("anyht_ai_api_key") || ""
          })
        });
        var payload = await res.json();
        if (!res.ok || !payload.success) throw new Error(payload.message || "API Error");

        var d = payload.data;
        if (d.provider) this.activeEngineLabel = d.provider;

        var uMsg = this.messages.find(function (m) { return m.id === userMsgId; });
        if (uMsg) {
          uMsg.feedback = {
            isPerfect: Boolean(d.isPerfect),
            praise: d.praise,
            corrected: d.corrected,
            explanationVi: d.explanationVi,
            nativeWay: d.nativeWay,
            pronunciationTips: d.pronunciationTips || []
          };
        }

        this.messages.push({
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
        this.speak(d.reply);
      } catch (err) {
        this.isLoading = false;
        this.errorBanner = "Chưa kết nối được máy chủ AI (" + err.message + "). Hãy đảm bảo bạn đã chạy chay-server.bat hoặc node backend/server.cjs.";
        this.render();
      }
    },

    render: function () {
      var mount = document.getElementById("mainView");
      if (!mount || !window.App || window.App.state.activeTab !== "ai_speaking") return;

      var sc = SCENARIOS[this.scenarioId] || SCENARIOS.daily;
      var lastAi = this.getLastAi();
      var self = this;

      var scBtns = Object.keys(SCENARIOS).map(function (k) {
        var it = SCENARIOS[k];
        var act = it.id === self.scenarioId;
        return (
          '<button type="button" data-ai-action="scenario" data-id="' + esc(it.id) + '" class="p-3.5 rounded-2xl text-left border transition flex items-center gap-3 ' +
          (act ? "bg-indigo-50/70 text-slate-900 border-indigo-400 ring-2 ring-indigo-500/10" : "bg-white text-slate-700 border-slate-200 hover:border-indigo-300") + '">' +
            '<div class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-sm ' + (act ? "bg-indigo-600 text-white shadow-sm" : "bg-slate-100 text-slate-600") + '">' +
              '<i class="fa-solid ' + esc(it.avatar) + '"></i>' +
            '</div>' +
            '<div class="min-w-0">' +
              '<div class="text-xs font-display font-extrabold text-slate-900 truncate">' + esc(it.name) + '</div>' +
              '<div class="text-[11px] text-slate-500 truncate">' + esc(it.role) + '</div>' +
            '</div>' +
          '</button>'
        );
      }).join("");

      var chatHtml = this.messages.map(function (m) {
        if (m.role === "ai") {
          return (
            '<div class="flex items-start gap-3 max-w-3xl">' +
              '<div class="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-xs font-display font-extrabold shrink-0 mt-0.5 shadow-sm">' + esc(sc.name.charAt(0)) + '</div>' +
              '<div class="bg-white border border-slate-200/90 rounded-2xl rounded-tl-md p-4 shadow-sm space-y-2.5 flex-1">' +
                '<div class="flex items-center justify-between gap-2">' +
                  '<span class="text-xs font-bold text-indigo-700">' + esc(sc.name) + ' <span class="font-normal text-slate-400">• ' + esc(sc.role) + '</span></span>' +
                  '<div class="flex gap-1.5">' +
                    '<button type="button" data-ai-action="speak-msg" data-msg-id="' + esc(m.id) + '" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-600 hover:text-white text-[11px] font-semibold text-slate-700 transition"><i class="fa-solid fa-volume-high mr-1"></i>Nghe</button>' +
                    (m.textVi ? '<button type="button" data-ai-action="toggle-vi" data-msg-id="' + esc(m.id) + '" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-amber-50 hover:text-amber-800 text-[11px] font-semibold text-slate-600 transition">Dịch</button>' : "") +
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
          fbBlock =
            '<div class="max-w-3xl ml-auto rounded-2xl bg-white border ' + (fb.isPerfect ? "border-emerald-200" : "border-amber-200") + ' p-4 shadow-sm space-y-3 text-xs">' +
              '<div class="flex items-center gap-2 font-bold ' + (fb.isPerfect ? "text-emerald-700" : "text-amber-800") + '">' +
                '<i class="fa-solid ' + (fb.isPerfect ? "fa-circle-check text-emerald-600" : "fa-wand-magic-sparkles text-amber-500") + '"></i>' +
                '<span>' + esc(fb.praise) + '</span>' +
              '</div>' +
              (!fb.isPerfect
                ? '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
                    '<div class="p-3 rounded-xl bg-rose-50/60 border border-rose-200/70"><span class="text-[10px] font-bold uppercase text-rose-600 block mb-0.5">Câu bạn nói</span><span class="line-through text-slate-500">' + esc(m.text) + '</span></div>' +
                    '<div class="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/80"><span class="text-[10px] font-bold uppercase text-emerald-700 block mb-0.5">Diễn đạt chuẩn hơn</span><span class="font-bold text-emerald-950">' + esc(fb.corrected) + '</span></div>' +
                  '</div>'
                : "") +
              '<p class="text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">' + esc(fb.explanationVi) + '</p>' +
              '<div class="p-3.5 rounded-xl bg-indigo-50/50 border border-indigo-100 space-y-2">' +
                '<div class="flex flex-wrap items-center justify-between gap-2">' +
                  '<span class="font-bold text-indigo-900">Cách người bản xứ thường nói:</span>' +
                  '<div class="flex gap-1.5">' +
                    '<button type="button" data-ai-action="speak-native" data-msg-id="' + esc(m.id) + '" class="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-indigo-700 font-semibold hover:bg-indigo-50 transition"><i class="fa-solid fa-volume-high mr-1"></i>Nghe mẫu</button>' +
                    '<button type="button" data-ai-action="shadow" data-msg-id="' + esc(m.id) + '" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition"><i class="fa-solid fa-microphone mr-1"></i>Nói nhại lại</button>' +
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
            '<span class="text-[11px] font-semibold text-slate-400 block">Gợi ý câu trả lời nhanh (nhấp để điền):</span>' +
            '<div class="flex flex-wrap gap-2">' +
              lastAi.starters.map(function (st, i) {
                return '<button type="button" data-ai-action="starter" data-idx="' + i + '" class="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200/90 hover:border-indigo-200 text-xs transition text-left">"' + esc(st) + '"</button>';
              }).join("") +
            '</div>' +
          '</div>';
      }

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
                '<p>Hệ thống đã tích hợp sẵn <strong>LanguageTool Grammar API</strong> miễn phí. Để đối thoại tự do thông minh hơn với LLM, bạn có thể kết nối khóa API cá nhân:</p>' +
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
          '<!-- Header & Scenario Picker -->' +
          '<div class="academic-card p-5 sm:p-6 space-y-4">' +
            '<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">' +
              '<div class="space-y-1">' +
                '<div class="flex items-center gap-2">' +
                  '<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-[11px] font-semibold">' +
                    '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>' +
                    esc(this.activeEngineLabel) +
                  '</span>' +
                '</div>' +
                '<h1 class="text-lg sm:text-xl font-display font-extrabold text-slate-900">Luyện Nói 1-1 Cùng ' + esc(sc.name) + ' — ' + esc(sc.title) + '</h1>' +
              '</div>' +
              '<div class="flex flex-wrap items-center gap-2">' +
                '<button type="button" data-ai-action="new-topic" class="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 text-xs font-bold transition inline-flex items-center gap-1.5"><i class="fa-solid fa-shuffle text-[11px]"></i> Chủ đề mới</button>' +
                '<button type="button" data-ai-action="subtitles" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition">' + (this.showSubtitles ? '<i class="fa-regular fa-eye-slash mr-1"></i>Ẩn phụ đề' : '<i class="fa-regular fa-eye mr-1"></i>Hiện phụ đề') + '</button>' +
                '<button type="button" data-ai-action="open-key" class="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold transition"><i class="fa-solid fa-key text-amber-500 mr-1"></i>Cấu hình AI</button>' +
              '</div>' +
            '</div>' +
            '<div class="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-2.5">' + scBtns + '</div>' +
          '</div>' +

          (this.errorBanner ? '<div class="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold flex items-center gap-2"><i class="fa-solid fa-circle-exclamation"></i><span>' + esc(this.errorBanner) + '</span></div>' : "") +

          '<!-- Conversation Stream -->' +
          '<div id="ai-chat-box" class="academic-card p-4 sm:p-5 bg-slate-50/60 space-y-4 min-h-[240px] max-h-[45dvh] sm:max-h-[390px] overflow-y-auto">' +
            chatHtml +
            (this.isLoading ? '<div class="flex items-center gap-2 text-xs font-semibold text-indigo-600 pl-2"><i class="fa-solid fa-circle-notch fa-spin"></i><span>' + esc(sc.name) + ' đang phân tích câu nói & phản hồi...</span></div>' : "") +
          '</div>' +

          '<!-- Voice & Text Composer -->' +
          '<div class="academic-card p-3.5 sm:p-5 space-y-3">' +
            hintsHtml +
            '<div class="flex flex-col sm:flex-row gap-2">' +
              '<button type="button" data-ai-action="mic" class="px-5 py-3 rounded-xl font-bold text-xs text-white shadow-sm transition inline-flex items-center justify-center gap-2 shrink-0 ' + (this.isRecording ? "bg-rose-600 animate-pulse" : "bg-rose-500 hover:bg-rose-600") + '">' +
                '<i class="fa-solid ' + (this.isRecording ? "fa-stop" : "fa-microphone") + '"></i>' +
                '<span>' + (this.isRecording ? "Đang nghe... (Nhấp để dừng)" : "Bấm để nói tiếng Anh") + '</span>' +
              '</button>' +
              '<div class="flex-1 flex gap-2 min-w-0">' +
                '<input id="ai-speaking-input" type="text" value="' + esc(this.liveTranscript) + '" placeholder="Nhập câu tiếng Anh hoặc bấm Mic để nói..." class="flex-1 min-w-0 px-3.5 py-3 rounded-xl bg-slate-50 focus:bg-white border border-slate-200 focus:border-indigo-500 focus:outline-none text-xs sm:text-sm text-slate-900" />' +
                '<button type="button" data-ai-action="send" class="px-4 sm:px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition inline-flex items-center justify-center gap-1.5 shrink-0">' +
                  '<span>Gửi</span>' +
                  '<i class="fa-solid fa-paper-plane text-[10px]"></i>' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          keyModalHtml +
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
