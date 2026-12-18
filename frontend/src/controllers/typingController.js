Object.assign(window.App, {
  shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  },

  normalizeAnswer(str) {
    return String(str || "")
      .replace(/[\u2018\u2019\u02BC`]/g, "'")
      .replace(/[\u2013\u2014]/g, "-")
      .trim()
      .toLowerCase()
      .replace(/\s*-\s*/g, " - ")
      .replace(/\s+/g, " ");
  },

  getTargetCleanWord(rawWord) {
    return String(rawWord || "").replace(/\s*\([^)]*\)/g, "").trim();
  },

  getVocabSourceByUnitId(unitId) {
    const unit = this.getUnitById(unitId);
    return unit ? unit.vocabulary : [];
  },

  ensureShuffledOrder(unitId, forceReshuffle = false) {
    const unit = this.getUnitById(unitId);
    if (!unit || !unit.vocabulary || unit.vocabulary.length === 0) return [];
    if (!this.state.typingShuffledOrder[unitId] || forceReshuffle) {
      const indices = unit.vocabulary.map((_, idx) => idx);
      this.state.typingShuffledOrder[unitId] = this.shuffleArray(indices);
    }
    return this.state.typingShuffledOrder[unitId];
  },

  getWordMasteryStatus(unitId, item) {
    const key = `${unitId}-type-${item.id}`;
    if (!this.state.typingChecked[key]) return "UNSEEN";
    const val = this.state.typingInputs[key] || "";
    const clean = this.getTargetCleanWord(item.word);
    const isOk =
      this.normalizeAnswer(val) === this.normalizeAnswer(clean) ||
      this.normalizeAnswer(val) === this.normalizeAnswer(item.word);
    return isOk ? "MASTERED" : "LEARNING";
  },

  restartUnitTyping(unitId) {
    const unit = this.getUnitById(unitId);
    if (!unit || !unit.vocabulary.length) return;

    unit.vocabulary.forEach(item => {
      const key = `${unitId}-type-${item.id}`;
      delete this.state.typingInputs[key];
      delete this.state.typingChecked[key];
      delete this.state.typingHintShown[key];
    });

    const newOrder = this.ensureShuffledOrder(unitId, true);
    this.state.typingCursor = 0;
    this.state.typingFinished[unitId] = false;

    const firstItem = unit.vocabulary[newOrder[0]];
    if (firstItem) {
      this.state.typingFocusedKey = `${unitId}-type-${firstItem.id}`;
    }

    this.updateSidebarStats();
    this.render();
    this.toast("Đã trộn ngẫu nhiên bộ từ vựng và bắt đầu lượt mới.", "info");
  },

  retryIncorrectTypingOnly(unitId) {
    const unit = this.getUnitById(unitId);
    if (!unit || !unit.vocabulary.length) return;

    const wrongIndices = [];
    unit.vocabulary.forEach((item, idx) => {
      if (this.getWordMasteryStatus(unitId, item) !== "MASTERED") {
        wrongIndices.push(idx);
        const key = `${unitId}-type-${item.id}`;
        delete this.state.typingInputs[key];
        delete this.state.typingChecked[key];
      }
    });

    if (wrongIndices.length === 0) {
      this.toast("Tuyệt vời! Bạn đã thuộc 100% các từ. Hệ thống sẽ trộn lượt mới.", "success");
      this.restartUnitTyping(unitId);
      return;
    }

    this.state.typingShuffledOrder[unitId] = this.shuffleArray(wrongIndices);
    this.state.typingCursor = 0;
    this.state.typingFinished[unitId] = false;

    const firstItem = unit.vocabulary[this.state.typingShuffledOrder[unitId][0]];
    if (firstItem) {
      this.state.typingFocusedKey = `${unitId}-type-${firstItem.id}`;
    }

    this.render();
    this.toast(`Đang tập trung ôn lại <strong>${wrongIndices.length} từ</strong> chưa nhớ rõ.`, "info");
  },

  focusTypingInput(key) {
    this.state.typingFocusedKey = key;
    const input = document.getElementById(`input-${key}`);
    if (input) {
      input.focus();
      const len = input.value.length;
      input.setSelectionRange(len, len);
    }
  },

  onInputFocus(unitId, itemId) {
    const key = `${unitId}-type-${itemId}`;
    this.state.typingFocusedKey = key;
    const list = this.getVocabSourceByUnitId(unitId);
    const item = list.find(v => v.id === itemId);
    if (!item) return;
    const isChecked = Boolean(this.state.typingChecked[key]);
    const slotsContainer = document.getElementById(`slots-${key}`);
    if (slotsContainer) {
      slotsContainer.innerHTML = this.renderCharacterSlots(item.word, this.state.typingInputs[key] || "", true, isChecked);
    }
  },

  onInputBlur(unitId, itemId) {
    const key = `${unitId}-type-${itemId}`;
    if (this.state.typingFocusedKey === key) this.state.typingFocusedKey = null;
    const list = this.getVocabSourceByUnitId(unitId);
    const item = list.find(v => v.id === itemId);
    if (!item) return;
    const isChecked = Boolean(this.state.typingChecked[key]);
    const slotsContainer = document.getElementById(`slots-${key}`);
    if (slotsContainer) {
      slotsContainer.innerHTML = this.renderCharacterSlots(item.word, this.state.typingInputs[key] || "", false, isChecked);
    }
  },

  renderCharacterSlots(targetWord, typedValue, isFocused = false, isChecked = false) {
    const cleanTarget = this.getTargetCleanWord(targetWord);
    const typedChars = String(typedValue || "").split("");
    const activeIndex = typedChars.length;
    const words = cleanTarget.split(" ");
    let globalIdx = 0;

    return `
      <div class="flex flex-wrap items-center gap-y-2 gap-x-2.5 mt-3.5 select-none cursor-text">
        ${words.map((word, wIdx) => {
          const wordSlots = word.split("").map(ch => {
            const idx = globalIdx++;
            const userCh = typedChars[idx];
            const isCurrentBox = isFocused && idx === activeIndex && !isChecked;
            let boxStyle = "border-slate-200 bg-slate-50/80 text-slate-400";
            let displayContent = "";

            if (userCh !== undefined) {
              displayContent = userCh;
              if (isChecked) {
                boxStyle = userCh.toLowerCase() === ch.toLowerCase()
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700 font-bold"
                  : "border-rose-400 bg-rose-50 text-rose-600 font-bold";
              } else {
                boxStyle = "border-indigo-300 bg-white text-slate-900 font-bold";
              }
            } else if (isChecked) {
              boxStyle = "border-rose-200 bg-rose-50/40 text-rose-400";
              displayContent = "•";
            } else if (isCurrentBox) {
              boxStyle = "border-indigo-600 bg-indigo-50/50 text-indigo-600 ring-2 ring-indigo-500/15 char-slot-focus";
              displayContent = `<span class="animate-pulse font-normal text-indigo-600">|</span>`;
            }

            return `<span class="char-slot w-7 h-9 sm:w-8 sm:h-10 rounded-lg sm:rounded-xl border flex items-center justify-center text-xs sm:text-sm font-mono ${boxStyle}">${displayContent}</span>`;
          }).join("");

          let spaceHtml = "";
          if (wIdx < words.length - 1) {
            globalIdx++; // count the space character index
            spaceHtml = `<span class="w-2.5 h-9 sm:h-10 inline-flex items-center justify-center text-slate-300 font-mono text-xs">␣</span>`;
          }

          return `<span class="inline-flex flex-wrap items-center gap-1 sm:gap-1.5">${wordSlots}</span>${spaceHtml}`;
        }).join("")}
      </div>
    `;
  },

  renderSingleShortAnswerCard(unit, item, displayIndex, totalCount) {
    const key = `${unit.id}-type-${item.id}`;
    const typedVal = this.state.typingInputs[key] || "";
    const isChecked = Boolean(this.state.typingChecked[key]);
    const showHint = this.state.typingHintShown[key];
    const isFocused = this.state.typingFocusedKey === key;

    const cleanTarget = this.getTargetCleanWord(item.word);
    const isCorrect =
      this.normalizeAnswer(typedVal) === this.normalizeAnswer(cleanTarget) ||
      this.normalizeAnswer(typedVal) === this.normalizeAnswer(item.word);
    const inSrs = this.isWordInSrs ? this.isWordInSrs(item.word) : false;

    const safeWordEsc = item.word.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
    const safeCleanEsc = cleanTarget.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
    const safeIpaEsc = String(item.ipa || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
    const safeMeaningEsc = String(item.meaning || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
    const safeUnitEsc = String(unit.title || unit.id).replace(/\\/g, "\\\\").replace(/'/g, "\\'");

    return `
      <div id="card-${key}" class="academic-card p-5 sm:p-7 border ${isChecked ? (isCorrect ? 'border-emerald-400 ring-2 ring-emerald-500/10' : 'border-rose-400 ring-2 ring-rose-500/10') : 'border-slate-200'} transition-all">
        <!-- Top Meta & Audio Actions -->
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                Từ ${displayIndex + 1} / ${totalCount}
              </span>
              <span class="text-xs font-medium text-slate-500">
                ${item.group || "Từ vựng trọng tâm"}
              </span>
              ${item.ipa ? `<span class="text-xs font-mono text-indigo-600 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200/70">${item.ipa}</span>` : ""}
            </div>
            <h4 class="text-lg sm:text-xl font-display font-extrabold text-slate-900 pt-0.5">${item.meaning}</h4>
          </div>

          <div class="flex flex-wrap items-center gap-1.5 shrink-0">
            <button
              type="button"
              onclick="AudioEngine.speak('${safeCleanEsc}', 1.0)"
              class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-700 text-xs font-semibold transition inline-flex items-center gap-1.5"
              title="Nghe phát âm tốc độ chuẩn"
            >
              <i class="fa-solid fa-volume-high"></i>
              <span>Nghe</span>
            </button>
            <button
              type="button"
              onclick="AudioEngine.speak('${safeCleanEsc}', 0.65)"
              class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-600 text-xs font-semibold transition"
              title="Nghe phát âm chậm rõ từng âm"
            >
              0.7x
            </button>
            <button
              type="button"
              onclick="App.toggleTypingHint('${key}')"
              class="px-3 py-1.5 rounded-xl ${showHint ? 'bg-amber-100 text-amber-800 border border-amber-200' : 'bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-700'} text-xs font-semibold transition inline-flex items-center gap-1.5"
            >
              <i class="fa-regular fa-lightbulb"></i>
              <span>Gợi ý</span>
            </button>
            <button
              type="button"
              onclick="App.toggleWordInSrs('${safeWordEsc}', '${safeIpaEsc}', '${safeMeaningEsc}', '${safeUnitEsc}')"
              class="w-8 h-8 rounded-xl border ${inSrs ? 'bg-violet-50 border-violet-200 text-violet-600' : 'bg-white border-slate-200 text-slate-400 hover:text-violet-600'} flex items-center justify-center text-xs transition"
              title="${inSrs ? 'Đã lưu trong Flashcard' : 'Lưu từ này vào Flashcard ôn tập'}"
            >
              <i class="${inSrs ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
            </button>
          </div>
        </div>

        ${showHint ? `
          <div class="mt-4 px-4 py-2.5 rounded-xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-900 flex flex-wrap items-center justify-between gap-2">
            <span>
              <i class="fa-regular fa-lightbulb text-amber-600 mr-1.5"></i>
              Từ gồm <strong>${cleanTarget.length} ký tự</strong>, bắt đầu bằng <strong>"${cleanTarget[0].toUpperCase()}"</strong>:
            </span>
            <code class="font-mono font-bold tracking-widest bg-white px-2.5 py-1 rounded-lg border border-amber-200 text-amber-900">
              ${cleanTarget[0]}${cleanTarget.slice(1).replace(/[a-zA-Z]/g, "_")}
            </code>
          </div>
        ` : ""}

        <!-- Typing Input + Visual Keycap Slots -->
        <label for="input-${key}" onclick="App.focusTypingInput('${key}')" class="block mt-4 cursor-text">
          <div class="relative">
            <input
              id="input-${key}"
              type="text"
              autocomplete="off"
              autocorrect="off"
              autocapitalize="off"
              spellcheck="false"
              placeholder="Gõ từ tiếng Anh tương ứng tại đây..."
              value="${typedVal.replace(/"/g, "&quot;")}"
              onfocus="App.onInputFocus('${unit.id}', ${item.id})"
              onblur="App.onInputBlur('${unit.id}', ${item.id})"
              oninput="App.onTypingInput('${unit.id}', ${item.id}, this.value)"
              onkeydown="if(event.key === 'Enter') { event.preventDefault(); App.handleTypingEnter('${unit.id}', ${item.id}); }"
              style="pointer-events: auto !important; user-select: text !important;"
              class="w-full px-4 py-3 rounded-xl bg-slate-50/90 hover:bg-slate-100/60 focus:bg-white border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 text-base font-semibold text-slate-900 placeholder-slate-400 focus:outline-none transition"
            />
            ${typedVal ? `
              <button
                type="button"
                onclick="event.preventDefault(); App.clearTypingItem('${unit.id}', ${item.id})"
                class="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center text-xs transition"
                title="Xóa để gõ lại"
              >
                <i class="fa-solid fa-xmark"></i>
              </button>
            ` : ""}
          </div>
          <div id="slots-${key}">${this.renderCharacterSlots(item.word, typedVal, isFocused, isChecked)}</div>
        </label>

        <!-- Action & Feedback Footer -->
        <div class="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div class="text-xs" id="feedback-${key}">
            ${isChecked ? (
              isCorrect
                ? `<span class="inline-flex items-center gap-1.5 font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                     <i class="fa-solid fa-circle-check text-emerald-600"></i>
                     <span>Chính xác: <strong>${item.word}</strong> — Nhấn <kbd class="px-1.5 py-0.5 bg-white rounded border border-emerald-200 font-mono text-[10px]">Enter</kbd> để tiếp tục</span>
                   </span>`
                : `<span class="inline-flex items-center gap-1.5 font-bold text-rose-700 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-200">
                     <i class="fa-solid fa-circle-xmark text-rose-600"></i>
                     <span>Đáp án chuẩn: <strong class="font-mono underline">${cleanTarget}</strong></span>
                   </span>`
            ) : `<span class="text-slate-500 flex items-center gap-1.5">
                   <i class="fa-regular fa-keyboard text-indigo-500"></i>
                   <span>Nhấn <kbd class="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[10px] text-slate-700">Enter</kbd> để kiểm tra từng chữ cái</span>
                 </span>`}
          </div>

          <div class="flex items-center gap-2">
            ${isChecked && isCorrect && this.state.typingMode === "SINGLE" ? `
              <button
                type="button"
                onclick="App.handleTypingEnter('${unit.id}', ${item.id})"
                class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition inline-flex items-center gap-1.5"
              >
                <span>Từ tiếp theo</span>
                <i class="fa-solid fa-arrow-right text-[10px]"></i>
              </button>
            ` : `
              <button
                type="button"
                onclick="App.checkTypingItem('${unit.id}', ${item.id})"
                class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition"
              >
                Kiểm tra đáp án
              </button>
            `}
          </div>
        </div>
      </div>
    `;
  },

  renderTypingCompletionScreen(unit, correctCount, wrongCount, total) {
    const percent = total ? Math.round((correctCount / total) * 100) : 0;
    return `
      <div class="academic-card p-8 max-w-2xl mx-auto space-y-5 text-center border-indigo-200 view-animate">
        <div class="w-16 h-16 rounded-2xl ${percent >= 80 ? 'bg-emerald-600' : 'bg-indigo-600'} text-white flex items-center justify-center text-xl font-display font-extrabold mx-auto shadow-md">
          ${percent}%
        </div>
        <div class="space-y-1">
          <h3 class="text-lg sm:text-xl font-display font-extrabold text-slate-900">
            Hoàn thành lượt luyện gõ!
          </h3>
          <p class="text-xs sm:text-sm text-slate-600">
            Bạn đã gõ chính xác <strong>${correctCount} / ${total}</strong> thuật ngữ trong học phần <strong>${unit.title}</strong>.
          </p>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          ${wrongCount > 0 ? `
            <button type="button" onclick="App.retryIncorrectTypingOnly('${unit.id}')" class="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm transition inline-flex items-center gap-1.5">
              <i class="fa-solid fa-bullseye"></i>
              <span>Ôn lại ${wrongCount} từ chưa nhớ</span>
            </button>
          ` : ""}
          <button type="button" onclick="App.restartUnitTyping('${unit.id}')" class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition inline-flex items-center gap-1.5">
            <i class="fa-solid fa-shuffle"></i>
            <span>Trộn ngẫu nhiên lượt mới</span>
          </button>
        </div>
      </div>
    `;
  },

  renderStep2Typing(unit) {
    const vocabList = unit.vocabulary || [];
    if (!vocabList.length) {
      return `<div class="academic-card p-8 text-center text-xs text-slate-500">Chưa có dữ liệu từ vựng cho phần này.</div>`;
    }
    const shuffledOrder = this.ensureShuffledOrder(unit.id);
    const total = shuffledOrder.length;

    let correctCount = 0;
    let wrongCount = 0;
    shuffledOrder.forEach(vocabIdx => {
      const item = vocabList[vocabIdx];
      if (!item) return;
      const key = `${unit.id}-type-${item.id}`;
      if (this.state.typingChecked[key]) {
        const val = this.state.typingInputs[key] || "";
        const clean = this.getTargetCleanWord(item.word);
        if (this.normalizeAnswer(val) === this.normalizeAnswer(clean) || this.normalizeAnswer(val) === this.normalizeAnswer(item.word)) {
          correctCount++;
        } else {
          wrongCount++;
        }
      }
    });

    if (this.state.typingFinished[unit.id]) {
      return this.renderTypingCompletionScreen(unit, correctCount, total - correctCount, total);
    }

    const currentPos = this.state.typingCursor % total;
    const currentItem = vocabList[shuffledOrder[currentPos]];
    const isLastCard = currentPos === total - 1;
    const progressPct = Math.round(((correctCount + wrongCount) / total) * 100);

    return `
      <div class="space-y-4 view-animate">
        <!-- Typing Progress & Controls Bar -->
        <div class="academic-card p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <span class="font-display font-bold text-slate-900">${unit.title}</span>
              <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 font-semibold">
                Đúng ${correctCount}
              </span>
              ${wrongCount > 0 ? `
                <span class="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200/80 font-semibold">
                  Cần ôn ${wrongCount}
                </span>
              ` : ""}
              <span class="text-slate-500">Còn lại ${Math.max(0, total - correctCount - wrongCount)} từ</span>
            </div>

            <div class="flex items-center gap-2">
              <div class="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200/70">
                <button
                  type="button"
                  onclick="App.setTypingMode('SINGLE')"
                  class="px-2.5 py-1 rounded-lg text-xs font-semibold transition ${this.state.typingMode === 'SINGLE' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}"
                >
                  Từng thẻ
                </button>
                <button
                  type="button"
                  onclick="App.setTypingMode('FORM')"
                  class="px-2.5 py-1 rounded-lg text-xs font-semibold transition ${this.state.typingMode === 'FORM' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}"
                >
                  Danh sách
                </button>
              </div>

              <button
                type="button"
                onclick="App.restartUnitTyping('${unit.id}')"
                class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition whitespace-nowrap"
                title="Trộn thứ tự từ mới và làm lại"
              >
                <i class="fa-solid fa-shuffle text-indigo-600 mr-1"></i> Trộn mới
              </button>
            </div>
          </div>

          <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div class="h-full bg-indigo-600 rounded-full transition-all duration-300" style="width: ${progressPct}%"></div>
          </div>
        </div>

        ${this.state.typingMode === "SINGLE" ? `
          ${this.renderSingleShortAnswerCard(unit, currentItem, currentPos, total)}

          <div class="academic-card px-4 py-3 flex items-center justify-between">
            <button
              type="button"
              onclick="App.moveTypingCursor(-1, ${total}, '${unit.id}')"
              ${currentPos === 0 ? "disabled" : ""}
              class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:pointer-events-none text-xs font-semibold text-slate-700 transition"
            >
              <i class="fa-solid fa-arrow-left mr-1"></i> Từ trước
            </button>
            <span class="text-xs font-mono font-semibold text-slate-500">Thẻ ${currentPos + 1} / ${total}</span>
            ${isLastCard ? `
              <button type="button" onclick="App.finishTypingSession('${unit.id}')" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-xs font-bold text-white shadow-sm transition">
                Tổng kết kết quả <i class="fa-solid fa-check ml-1"></i>
              </button>
            ` : `
              <button type="button" onclick="App.moveTypingCursor(1, ${total}, '${unit.id}')" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition">
                Bỏ qua / Tiếp <i class="fa-solid fa-arrow-right ml-1"></i>
              </button>
            `}
          </div>
        ` : `
          <div class="space-y-4">
            ${shuffledOrder.map((vocabIdx, idx) => this.renderSingleShortAnswerCard(unit, vocabList[vocabIdx], idx, total)).join("")}
          </div>
        `}
      </div>
    `;
  },

  finishTypingSession(unitId) {
    this.state.typingFinished[unitId] = true;
    this.updateSidebarStats();
    window.AudioEngine.playTone("success");
    this.render();
  },

  setTypingMode(mode) {
    this.state.typingMode = mode;
    this.render();
  },

  moveTypingCursor(step, total, unitId = null) {
    const activeUId = unitId || this.state.activeUnit;
    const nextCursor = this.state.typingCursor + step;
    if (nextCursor < 0) return;
    if (nextCursor >= total) {
      this.finishTypingSession(activeUId);
      return;
    }
    this.state.typingCursor = nextCursor;
    const unit = this.getUnitById(activeUId);
    const order = this.ensureShuffledOrder(activeUId);
    const currentItem = unit.vocabulary[order[this.state.typingCursor]];
    if (currentItem) this.state.typingFocusedKey = `${activeUId}-type-${currentItem.id}`;
    this.render();
  },

  onTypingInput(unitId, itemId, value) {
    const key = `${unitId}-type-${itemId}`;
    this.state.typingInputs[key] = value;
    this.state.typingChecked[key] = false;
    this.state.typingFocusedKey = key;

    const list = this.getVocabSourceByUnitId(unitId);
    const item = list.find(v => v.id === itemId);
    if (!item) return;

    const slotsContainer = document.getElementById(`slots-${key}`);
    if (slotsContainer) slotsContainer.innerHTML = this.renderCharacterSlots(item.word, value, true, false);
  },

  handleTypingEnter(unitId, itemId) {
    const key = `${unitId}-type-${itemId}`;
    const list = this.getVocabSourceByUnitId(unitId);
    const item = list.find(v => v.id === itemId);
    if (!item) return;

    const val = this.state.typingInputs[key] || "";
    const cleanTarget = this.getTargetCleanWord(item.word);
    const isCorrect =
      this.normalizeAnswer(val) === this.normalizeAnswer(cleanTarget) ||
      this.normalizeAnswer(val) === this.normalizeAnswer(item.word);

    if (this.state.typingChecked[key] && isCorrect) {
      const order = this.ensureShuffledOrder(unitId);
      if (this.state.typingMode === "SINGLE") {
        if (this.state.typingCursor + 1 >= order.length) this.finishTypingSession(unitId);
        else this.moveTypingCursor(1, order.length, unitId);
      }
      return;
    }
    this.checkTypingItem(unitId, itemId);
  },

  clearTypingItem(unitId, itemId) {
    const key = `${unitId}-type-${itemId}`;
    delete this.state.typingInputs[key];
    delete this.state.typingChecked[key];
    this.state.typingFocusedKey = key;
    this.updateSidebarStats();
    this.render();
  },

  checkTypingItem(unitId, itemId) {
    const key = `${unitId}-type-${itemId}`;
    this.state.typingChecked[key] = true;
    this.state.typingFocusedKey = key;

    const list = this.getVocabSourceByUnitId(unitId);
    const item = list.find(v => v.id === itemId);
    if (!item) return;

    const val = this.state.typingInputs[key] || "";
    const cleanTarget = this.getTargetCleanWord(item.word);
    const isCorrect =
      this.normalizeAnswer(val) === this.normalizeAnswer(cleanTarget) ||
      this.normalizeAnswer(val) === this.normalizeAnswer(item.word);

    if (isCorrect) {
      window.AudioEngine.playTone("success");
      window.AudioEngine.speak(cleanTarget, 1.0);
      this.awardXpOnce?.(`typing:${unitId}:${itemId}`, 4);
    } else {
      window.AudioEngine.playTone("error");
    }
    this.updateSidebarStats();
    this.render();
  },

  toggleTypingHint(key) {
    this.state.typingHintShown[key] = !this.state.typingHintShown[key];
    this.state.typingFocusedKey = key;
    this.render();
  }
});
