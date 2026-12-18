window.AudioEngine = {
  recognitionInstance: null,
  isListening: false,

  hasJapaneseChars(text) {
    return /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/.test(String(text || ""));
  },

  // Phát âm chuẩn US (hoặc tự động chuyển sang ja-JP nếu chuỗi chứa chữ Nhật!)
  speak(text, rate = 1.0) {
    if (this.hasJapaneseChars(text)) {
      return this.speakJapanese(text, rate);
    }
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const cleanText = String(text)
      .replace(/^\d+\.\s*/, "")
      .replace(/_______/g, "blank")
      .replace(/→.*$/, "")
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "en-US";
    utterance.rate = rate;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(
      v => v.lang.includes("en-US") && (v.name.includes("Natural") || v.name.includes("Google") || v.name.includes("Microsoft"))
    );
    if (preferred) utterance.voice = preferred;

    window.speechSynthesis.speak(utterance);
  },

  // Phát âm chuẩn Tiếng Nhật Bản Xứ (ja-JP Neural / Standard TTS)
  speakJapanese(text, rate = 1.0) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const cleanJp = String(text || "")
      .replace(/【|】|［|］/g, "")
      .replace(/\([^)]*\)/g, "")
      .replace(/（[^）]*）/g, "")
      .replace(/＿+/g, " ")
      .trim();
    if (!cleanJp) return;

    const utterance = new SpeechSynthesisUtterance(cleanJp);
    utterance.lang = "ja-JP";
    utterance.rate = rate;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices() || [];
    const preferred =
      voices.find(v => /^ja/i.test(v.lang) && (v.name.includes("Natural") || v.name.includes("Nanami") || v.name.includes("Keita"))) ||
      voices.find(v => /^ja/i.test(v.lang) && (v.name.includes("Google") || v.name.includes("Kyoko") || v.name.includes("Haruka"))) ||
      voices.find(v => /^ja/i.test(v.lang));
    if (preferred) utterance.voice = preferred;

    window.speechSynthesis.speak(utterance);
  },

  // Nhận diện giọng nói Tiếng Nhật qua Microphone (ja-JP Speech-to-Text)
  listenJapanese({ onStart, onResult, onError, onEnd }) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      if (onError) {
        onError("Trình duyệt chưa hỗ trợ thu âm giọng nói Tiếng Nhật. Vui lòng mở trên Google Chrome hoặc Microsoft Edge.");
      }
      return;
    }

    if (this.recognitionInstance && this.isListening) {
      try { this.recognitionInstance.stop(); } catch (e) {}
    }

    const recognition = new SpeechRecognition();
    this.recognitionInstance = recognition;
    recognition.lang = "ja-JP";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      this.isListening = true;
      if (onStart) onStart();
    };
    recognition.onresult = (event) => {
      const transcript = (event.results[0] && event.results[0][0] && event.results[0][0].transcript) || "";
      if (onResult) onResult(transcript);
    };
    recognition.onerror = (event) => {
      this.isListening = false;
      let msg = "Không nhận diện được giọng đọc Tiếng Nhật. Hãy kiểm tra lại Microphone.";
      if (event.error === "not-allowed") {
        msg = "Bạn chưa cấp quyền Microphone cho trình duyệt.";
      } else if (event.error === "no-speech") {
        msg = "Chưa nghe thấy giọng đọc. Hãy đọc to câu tiếng Nhật hơn nhé!";
      }
      if (onError) onError(msg);
    };
    recognition.onend = () => {
      this.isListening = false;
      if (onEnd) onEnd();
    };

    try {
      recognition.start();
    } catch (e) {
      this.isListening = false;
      if (onError) onError("Không thể khởi động Microphone.");
    }
  },

  // Chấm điểm phát âm Tiếng Nhật (so khớp thông minh cả chữ Kanji và chữ Hiragana)
  gradeJapanese(targetJp, spokenJp, altReading = "") {
    const normJp = (s) =>
      String(s || "")
        .replace(/[。、．，！？!?「」『』（）()\s・〜～ー\-]/g, "")
        .trim();

    const cleanSpoken = normJp(spokenJp);
    if (!cleanSpoken) return { score: 0, passed: false };

    const cand1 = normJp(targetJp);
    const cand2 = normJp(altReading);

    const score1 = cand1 ? this.stringSimilarity(cand1, cleanSpoken) : 0;
    const score2 = cand2 ? this.stringSimilarity(cand2, cleanSpoken) : 0;
    const best = Math.max(score1, score2);

    return {
      score: best,
      passed: best >= 75
    };
  },

  // Nhận diện giọng nói qua Microphone (Speech-to-Text)
  startListening({ onStart, onResult, onError, onEnd }) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      if (onError) {
        onError("Trình duyệt của bạn chưa hỗ trợ nhận diện giọng nói. Vui lòng mở bằng Google Chrome hoặc Microsoft Edge.");
      }
      return;
    }

    if (this.recognitionInstance && this.isListening) {
      try {
        this.recognitionInstance.stop();
      } catch (e) {}
    }

    const recognition = new SpeechRecognition();
    this.recognitionInstance = recognition;
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      this.isListening = true;
      if (onStart) onStart();
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript || "";
      const confidence = event.results[0][0].confidence || 0.9;
      if (onResult) onResult(transcript, confidence);
    };

    recognition.onerror = (event) => {
      this.isListening = false;
      let msg = "Không nhận diện được giọng nói. Hãy kiểm tra lại Microphone.";
      if (event.error === "not-allowed") {
        msg = "Bạn chưa cấp quyền Microphone cho trình duyệt (Hãy bấm Cho phép / Allow ở thanh địa chỉ).";
      } else if (event.error === "no-speech") {
        msg = "Chưa nghe thấy giọng đọc của bạn. Hãy nói to và rõ hơn nhé!";
      }
      if (onError) onError(msg);
    };

    recognition.onend = () => {
      this.isListening = false;
      if (onEnd) onEnd();
    };

    try {
      recognition.start();
    } catch (e) {
      this.isListening = false;
      if (onError) onError("Không thể khởi động Microphone.");
    }
  },

  // Thuật toán chấm điểm độ chính xác phát âm (0 - 100%)
  gradePronunciation(targetText, spokenText) {
    const normalize = (s) =>
      String(s || "")
        .toLowerCase()
        .replace(/['’]/g, "")
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    const cleanTarget = normalize(targetText);
    const cleanSpoken = normalize(spokenText);

    if (!cleanSpoken) return { score: 0, passed: false, wordBreakdown: [] };
    if (cleanTarget === cleanSpoken) {
      const words = cleanTarget.split(" ").map(w => ({ word: w, ok: true }));
      return { score: 100, passed: true, wordBreakdown: words };
    }

    const targetWords = cleanTarget.split(" ");
    const spokenWords = cleanSpoken.split(" ");

    let matchedCount = 0;
    const wordBreakdown = targetWords.map(tw => {
      const isMatched = spokenWords.includes(tw);
      if (isMatched) matchedCount++;
      return { word: tw, ok: isMatched };
    });

    // Kết hợp điểm khớp từ và khoảng cách ký tự Levenshtein
    const wordScore = Math.round((matchedCount / targetWords.length) * 100);
    const charSim = this.stringSimilarity(cleanTarget, cleanSpoken);
    const finalScore = Math.max(wordScore, charSim);

    return {
      score: finalScore,
      passed: finalScore >= 80,
      wordBreakdown
    };
  },

  stringSimilarity(a, b) {
    if (!a.length || !b.length) return 0;
    const matrix = Array.from({ length: b.length + 1 }, (_, i) => [i]);
    for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

    for (let i = 1; i <= b.length; i++) {
      for (let j = 1; j <= a.length; j++) {
        matrix[i][j] =
          b.charAt(i - 1) === a.charAt(j - 1)
            ? matrix[i - 1][j - 1]
            : Math.min(matrix[i - 1][j - 1] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j] + 1);
      }
    }
    const maxLen = Math.max(a.length, b.length);
    const distance = matrix[b.length][a.length];
    return Math.round(((maxLen - distance) / maxLen) * 100);
  },

  playTone(type = "success") {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === "success") {
        osc.frequency.setValueAtTime(587.33, ctx.currentTime);
        osc.frequency.setValueAtTime(880, ctx.currentTime + 0.08);
      } else {
        osc.frequency.setValueAtTime(240, ctx.currentTime);
        osc.frequency.setValueAtTime(180, ctx.currentTime + 0.1);
      }

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    } catch (e) {}
  }
};