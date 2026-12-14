Object.assign(window.App, {
  initEspSidebarEvents() {
    if (this._espSidebarEventsBound) return;
    const nav = document.getElementById("sidebarNav");
    if (!nav) return;

    this._espSidebarEventsBound = true;

    nav.addEventListener(
      "click",
      (e) => {
        const navBtn = e.target.closest(".nav-btn");
        if (!navBtn) return;

        const targetTab = navBtn.dataset.tab;
        if (targetTab === "it_esp") {
          if (this.state.activeTab === "it_esp") {
            this.state.isEspTreeCollapsed = !this.state.isEspTreeCollapsed;
            this.renderSidebarEspFolders();
          } else {
            this.state.isEspTreeCollapsed = false;
            if (this.state.espExpandedUnit === undefined) {
              this.state.espExpandedUnit = this.state.activeUnit || "unit1";
            }
            setTimeout(() => this.renderSidebarEspFolders(), 0);
          }
        } else {
          const treeEl = document.getElementById("sidebarEspFolderTree");
          if (treeEl) treeEl.classList.add("hidden");
        }
      },
      true
    );
  },

  toggleSidebarEspUnit(unitId) {
    if (this.state.espExpandedUnit === undefined) {
      this.state.espExpandedUnit = this.state.activeUnit || "unit1";
    }

    if (this.state.activeTab === "it_esp" && this.state.espExpandedUnit === unitId) {
      this.state.espExpandedUnit = null;
      this.renderSidebarEspFolders();
      return;
    }

    this.state.activeTab = "it_esp";
    this.state.isEspTreeCollapsed = false;
    this.state.espExpandedUnit = unitId;
    this.switchEspUnit(unitId);
  },

  toggleEntireEspTree(event) {
    if (event) event.stopPropagation();
    this.state.isEspTreeCollapsed = !this.state.isEspTreeCollapsed;
    this.renderSidebarEspFolders();
  },

  async switchEspUnit(unitId) {
    this.state.activeUnit = unitId;
    this.state.espExpandedUnit = unitId;
    if (unitId === "revision" && (this.state.activeStep === "step1_vocab" || this.state.activeStep === "step2_typing")) {
      this.state.activeStep = "step3_practice";
    }
    this.state.vocabFilter = "ALL";
    this.state.vocabStatusFilter = "ALL";
    this.state.espVocabSearch = "";
    this.state.typingCursor = 0;
    this.state.activeMatchingTermId = null;
    this.ensureShuffledOrder(unitId);
    this.updateSidebarStats();
    this.renderSidebarEspFolders();
    await window.ApiClient.request("GET", `/api/units/${unitId}`, null, this.state.user.role);
    this.render();
  },

  switchEspStep(stepId) {
    this.state.activeStep = stepId;
    this.renderSidebarEspFolders();
    this.render();
  },

  switchPracticeSubPart(partId) {
    this.state.practiceSubPart = partId;
    this.render();
  },

  openEspFolderModule(unitId, stepId) {
    this.closeMobileSidebar?.();
    this.state.activeTab = "it_esp";
    this.state.isEspTreeCollapsed = false;
    this.state.activeUnit = unitId;
    this.state.espExpandedUnit = unitId;
    const defaultStep = unitId === "revision" ? "step3_practice" : "step1_vocab";
    const safeStep = (unitId === "revision" && (stepId === "step1_vocab" || stepId === "step2_typing"))
      ? "step3_practice"
      : (stepId || defaultStep);
    this.state.activeStep = safeStep;
    this.state.typingCursor = 0;
    this.state.activeMatchingTermId = null;
    this.ensureShuffledOrder(unitId);
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === "it_esp");
    });
    this.updateSidebarStats();
    this.renderSidebarEspFolders();
    this.render();
  },

  renderSidebarEspFolders() {
    this.initEspSidebarEvents();

    const nav = document.getElementById("sidebarNav");
    if (!nav) return;
    const espBtn = nav.querySelector('[data-tab="it_esp"]');
    if (!espBtn) return;

    let treeEl = document.getElementById("sidebarEspFolderTree");
    if (!treeEl) {
      treeEl = document.createElement("div");
      treeEl.id = "sidebarEspFolderTree";
      espBtn.insertAdjacentElement("afterend", treeEl);
    }

    if (this.state.activeTab !== "it_esp" || this.state.isEspTreeCollapsed || (this.hasEspKeyAccess && !this.hasEspKeyAccess())) {
      treeEl.className = "hidden";
      treeEl.innerHTML = "";
      return;
    }

    if (this.state.espExpandedUnit === undefined) {
      this.state.espExpandedUnit = this.state.activeUnit || "unit1";
    }

    const unitsMeta = [
      { id: "unit1", shortName: "Bài 1: Working in IT" },
      { id: "unit2", shortName: "Bài 2: IT Systems" },
      { id: "unit3", shortName: "Bài 3: Data Comm" },
      { id: "unit4", shortName: "Bài 4: Databases" },
      { id: "unit5", shortName: "Bài 5: Choice & Costs" },
      { id: "unit6", shortName: "Bài 6: Interactions" },
      { id: "unit7", shortName: "Bài 7: Development" },
      { id: "unit8", shortName: "Bài 8: IT Solutions" },
      { id: "revision", shortName: "★ Ôn tập cuối khóa", isRevision: true }
    ];

    treeEl.className = "pl-3 pr-1 py-1.5 space-y-1 border-l-2 border-indigo-100 ml-5 my-1";
    treeEl.innerHTML = `
      ${unitsMeta.map(f => {
        const isCurrentUnit = this.state.activeUnit === f.id;
        const isExpanded = this.state.espExpandedUnit === f.id;
        const m = this.calculateUnitMetrics(f.id);

        return `
          <div class="space-y-1">
            <button
              type="button"
              onclick="App.toggleSidebarEspUnit('${f.id}')"
              class="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition ${
                isCurrentUnit
                  ? "bg-indigo-50/80 text-indigo-700 font-bold"
                  : "text-slate-600 hover:bg-slate-50 font-medium"
              }"
            >
              <span class="truncate">${f.shortName}</span>
              <span class="flex items-center gap-1.5 shrink-0 ml-1">
                <span class="text-[10px] font-mono text-slate-400">${m.overallPercent}%</span>
                <i class="fa-solid ${isExpanded ? "fa-chevron-down text-indigo-600" : "fa-chevron-right text-slate-300"} text-[9px]"></i>
              </span>
            </button>

            ${isExpanded ? `
              <div class="pl-2.5 space-y-0.5 text-[11px]">
                ${f.id !== "revision" ? `
                  <button type="button" onclick="App.openEspFolderModule('${f.id}', 'step1_vocab')" class="w-full text-left px-2 py-1 rounded-md flex items-center gap-2 ${isCurrentUnit && this.state.activeStep === 'step1_vocab' ? 'text-indigo-700 font-bold bg-indigo-50/60' : 'text-slate-500 hover:text-slate-800'}">
                    <i class="fa-solid fa-book-open text-[10px] w-3 text-center"></i> 1. Từ vựng & IPA
                  </button>
                  <button type="button" onclick="App.openEspFolderModule('${f.id}', 'step2_typing')" class="w-full text-left px-2 py-1 rounded-md flex items-center gap-2 ${isCurrentUnit && this.state.activeStep === 'step2_typing' ? 'text-indigo-700 font-bold bg-indigo-50/60' : 'text-slate-500 hover:text-slate-800'}">
                    <i class="fa-solid fa-keyboard text-[10px] w-3 text-center"></i> 2. Luyện gõ từ
                  </button>
                ` : ""}
                <button type="button" onclick="App.openEspFolderModule('${f.id}', 'step3_practice')" class="w-full text-left px-2 py-1 rounded-md flex items-center gap-2 ${isCurrentUnit && this.state.activeStep === 'step3_practice' ? 'text-indigo-700 font-bold bg-indigo-50/60' : 'text-slate-500 hover:text-slate-800'}">
                  <i class="fa-solid fa-list-check text-[10px] w-3 text-center"></i> ${f.id === "revision" ? "1." : "3."} Bài tập thực hành
                </button>
                <button type="button" onclick="App.openEspFolderModule('${f.id}', 'step4_production')" class="w-full text-left px-2 py-1 rounded-md flex items-center gap-2 ${isCurrentUnit && this.state.activeStep === 'step4_production' ? 'text-indigo-700 font-bold bg-indigo-50/60' : 'text-slate-500 hover:text-slate-800'}">
                  <i class="fa-solid fa-language text-[10px] w-3 text-center"></i> ${f.id === "revision" ? "2." : "4."} Dịch chuyên ngành
                </button>
                <button type="button" onclick="App.openEspFolderModule('${f.id}', 'step5_exam')" class="w-full text-left px-2 py-1 rounded-md flex items-center gap-2 ${isCurrentUnit && this.state.activeStep === 'step5_exam' ? 'text-amber-700 font-bold bg-amber-50' : 'text-amber-600 hover:text-amber-700 font-medium'}">
                  <i class="fa-solid fa-trophy text-[10px] w-3 text-center"></i> ${f.id === "revision" ? "3." : "5."} Kiểm tra tổng hợp
                </button>
              </div>
            ` : ""}
          </div>
        `;
      }).join("")}
    `;
  },

  onEspVocabSearch(val) {
    this.state.espVocabSearch = val;
    this.render();
    const inp = document.getElementById("espVocabSearchInput");
    if (inp) {
      inp.focus();
      const len = inp.value.length;
      inp.setSelectionRange(len, len);
    }
  },

  setEspVocabStatusFilter(filterVal) {
    this.state.vocabStatusFilter = filterVal;
    this.render();
  },

  toggleEspCourseGrid() {
    this.state.espCardsCollapsed = !this.state.espCardsCollapsed;
    this.render();
  },

  renderItEsp() {
    this.ensureEspUnitExamState();
    this.renderSidebarEspFolders();
    const unit = this.getCurrentUnitData();
    const m = this.calculateUnitMetrics(unit.id);
    const bestExamScore = this.state.espUnitBestScores[unit.id];
    const passage = this.getClozePassageData(unit);

    const courses = [
      {
        id: "unit1",
        badge: "Chuyên đề 01",
        title: "Working in IT",
        viTitle: "Nghề nghiệp & Môi trường CNTT",
        desc: "Vai trò kỹ sư, quản trị CSDL, chính sách bảo mật và bài đọc Apple Inc.",
        tags: ["40 thuật ngữ", "25 trắc nghiệm", "Đọc hiểu song ngữ"]
      },
      {
        id: "unit2",
        badge: "Chuyên đề 02",
        title: "IT Systems",
        viTitle: "Hệ thống Phần cứng & Phần mềm",
        desc: "Cấu trúc phần cứng, thiết bị ngoại vi, mã nguồn mở và thông số hệ thống.",
        tags: ["40 thuật ngữ", "35 trắc nghiệm", "Nối định nghĩa"]
      },
      {
        id: "unit3",
        badge: "Chuyên đề 03",
        title: "Data Communication",
        viTitle: "Truyền thông Dữ liệu & Mạng",
        desc: "Mạng LAN/WAN, cấu trúc mạng (Star, Ring, Mesh), giao thức Email & Web.",
        tags: ["50 thuật ngữ", "25 trắc nghiệm", "10 câu dịch"]
      },
      {
        id: "unit4",
        badge: "Chuyên đề 04",
        title: "Databases & Spreadsheets",
        viTitle: "Cơ sở Dữ liệu & Bảng tính",
        desc: "Hệ quản trị CSDL (DBMS), khóa chính, truy vấn, bảng tính, NAS & phân quyền.",
        tags: ["28 thuật ngữ", "25 trắc nghiệm", "10 câu dịch"]
      },
      {
        id: "unit5",
        badge: "Chuyên đề 05",
        shortLabel: "Bài 5",
        title: "Choice & IT Costs",
        viTitle: "Lựa chọn Giải pháp & Chi phí CNTT",
        desc: "Web/Dedicated hosting, mô hình định giá phần mềm, TCO, CAD & chi phí IT.",
        tags: ["32 thuật ngữ", "25 trắc nghiệm", "10 câu dịch"]
      },
      {
        id: "unit6",
        badge: "Chuyên đề 06",
        shortLabel: "Bài 6",
        title: "Interactions",
        viTitle: "Thương mại Điện tử & Tương tác Số",
        desc: "Hệ thống B2B/B2C, EDI, ví điện tử, NFC, hội nghị truyền hình MCU & nén dữ liệu.",
        tags: ["29 thuật ngữ", "25 trắc nghiệm", "10 câu dịch"]
      },
      {
        id: "unit7",
        badge: "Chuyên đề 07",
        shortLabel: "Bài 7",
        title: "Development",
        viTitle: "Phát triển Phần mềm & Website",
        desc: "Kiến trúc website, quy trình phần mềm, gỡ lỗi (debugging), Gantt chart & bản RC.",
        tags: ["40 thuật ngữ", "25 trắc nghiệm", "10 câu dịch"]
      },
      {
        id: "unit8",
        badge: "Chuyên đề 08",
        shortLabel: "Bài 8",
        title: "IT Solutions",
        viTitle: "Khắc phục Sự cố & Hỗ trợ Kỹ thuật",
        desc: "Chẩn đoán lỗi, Help desk (Tier, Support ticket), bảo hành & an toàn lao động IT.",
        tags: ["38 thuật ngữ", "25 trắc nghiệm", "10 câu dịch"]
      },
      {
        id: "revision",
        badge: "Đề cương cuối khóa",
        isRevision: true,
        shortLabel: "Ôn thi",
        title: "End-of-Course Revision",
        viTitle: "Tổng ôn Cuối khóa (Trang 54–66)",
        desc: "50 câu trắc nghiệm (Câu 26–75), 4 bài đọc điền từ, 3 bảng nối từ (30 câu) & 20 câu dịch.",
        tags: ["50 trắc nghiệm", "4 bài đọc", "30 câu nối", "20 câu dịch"]
      }
    ];

    const activeCourse = courses.find(c => c.id === this.state.activeUnit) || courses[0];

    if (unit.id === "revision" && (this.state.activeStep === "step1_vocab" || this.state.activeStep === "step2_typing")) {
      this.state.activeStep = "step3_practice";
    }

    const steps = unit.id === "revision"
      ? [
          { id: "step3_practice", stepLabel: "Phần 1–3", title: "Thực hành tổng hợp", sub: "50 MCQ • 4 Đọc • 30 Nối", icon: "fa-list-check" },
          { id: "step4_production", stepLabel: "Phần 4", title: "Dịch câu song ngữ", sub: "20 câu Anh ⇄ Việt", icon: "fa-language" },
          { id: "step5_exam", stepLabel: "Thi thử", title: "Kiểm tra tổng hợp", sub: bestExamScore !== undefined ? `Kỷ lục: ${bestExamScore}%` : "25 câu ngẫu nhiên", icon: "fa-trophy" }
        ]
      : [
          { id: "step1_vocab", stepLabel: "Bước 1", title: "Từ vựng & IPA", sub: `${m.vocabMastered}/${unit.vocabulary.length} đã thuộc`, icon: "fa-book-open" },
          { id: "step2_typing", stepLabel: "Bước 2", title: "Luyện gõ từ", sub: "Gõ chủ động", icon: "fa-keyboard" },
          { id: "step3_practice", stepLabel: "Bước 3", title: "Thực hành", sub: `MCQ • ${passage.title}`, icon: "fa-list-check" },
          { id: "step4_production", stepLabel: "Bước 4", title: "Dịch câu", sub: "Song ngữ Anh ⇄ Việt", icon: "fa-language" },
          { id: "step5_exam", stepLabel: "Bước 5", title: "Kiểm tra bài", sub: bestExamScore !== undefined ? `Kỷ lục: ${bestExamScore}%` : "25 câu tổng hợp", icon: "fa-trophy" }
        ];

    if (this.state.espCardsCollapsed === undefined) {
      this.state.espCardsCollapsed = typeof window !== "undefined" && window.innerWidth < 768;
    }

    return `
      <div class="space-y-4 sm:space-y-5 view-animate">
        <!-- COMPACT UNIT SWITCHER + COLLAPSIBLE 8-COURSE GRID -->
        <div class="space-y-3">
          <div class="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2">
            <div class="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 pb-1 sm:pb-0 -mx-1 px-1">
              ${courses.map((c, idx) => {
                const isCurrent = this.state.activeUnit === c.id;
                const pillText = c.isRevision ? "★ Ôn tập cuối khóa" : `Bài ${idx + 1}: ${c.title}`;
                return `
                  <button
                    type="button"
                    onclick="App.switchEspUnit('${c.id}')"
                    class="px-3 py-1.5 rounded-xl text-xs font-bold transition shrink-0 whitespace-nowrap ${
                      isCurrent
                        ? (c.isRevision ? "bg-amber-500 text-slate-950 shadow-sm" : "bg-indigo-600 text-white shadow-sm")
                        : (c.isRevision ? "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100" : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-700")
                    }"
                  >
                    ${pillText}
                  </button>
                `;
              }).join("")}
            </div>

            <div class="flex items-center justify-between sm:justify-end gap-2">
              <button
                type="button"
                onclick="App.switchTab('tacn1_final')"
                class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition inline-flex items-center gap-1.5"
              >
                <i class="fa-solid fa-graduation-cap text-amber-300"></i>
                <span>Phòng Ôn Thi Cuối Kỳ TACN 1</span>
              </button>

              <button
                type="button"
                onclick="App.toggleEspCourseGrid()"
                class="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-white"
              >
                <span>${this.state.espCardsCollapsed ? "Hiện thẻ chi tiết (8 bài + Đề cương)" : "Thu gọn thẻ chuyên đề"}</span>
                <i class="fa-solid ${this.state.espCardsCollapsed ? "fa-chevron-down" : "fa-chevron-up"} text-[10px]"></i>
              </button>
            </div>
          </div>

          ${this.state.espCardsCollapsed ? "" : `
            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              ${courses.map(c => {
                const isCurrent = this.state.activeUnit === c.id;
                const metrics = this.calculateUnitMetrics(c.id);
                const unitBest = this.state.espUnitBestScores[c.id];
                return `
                  <div
                    onclick="App.switchEspUnit('${c.id}')"
                    class="academic-card p-4 sm:p-5 cursor-pointer transition-all flex flex-col justify-between gap-3.5 ${
                      isCurrent
                        ? "border-indigo-500 ring-2 ring-indigo-500/15 bg-indigo-50/20"
                        : c.isRevision
                        ? "border-amber-200/90 bg-gradient-to-br from-amber-50/40 to-white hover:border-amber-400"
                        : "hover:border-indigo-300 bg-white"
                    }"
                  >
                    <div class="space-y-1.5">
                      <div class="flex items-center justify-between gap-2">
                        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          isCurrent ? "bg-indigo-600 text-white" : c.isRevision ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"
                        }">
                          ${c.badge}
                        </span>
                        <span class="text-xs font-mono font-bold ${isCurrent ? "text-indigo-700" : "text-slate-500"}">
                          ${unitBest !== undefined ? `Thi: ${unitBest}%` : `${metrics.overallPercent}%`}
                        </span>
                      </div>
                      <div>
                        <h3 class="text-base font-display font-extrabold text-slate-900">${c.title}</h3>
                        <p class="text-xs font-semibold text-indigo-600">${c.viTitle}</p>
                      </div>
                      <p class="text-xs text-slate-500 leading-relaxed line-clamp-2">${c.desc}</p>
                    </div>

                    <div class="space-y-2 pt-2 border-t border-slate-100">
                      <div class="flex flex-wrap gap-1.5">
                        ${c.tags.map(t => `
                          <span class="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200/80 text-[10px] font-medium text-slate-600">
                            ${t}
                          </span>
                        `).join("")}
                      </div>
                      <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div class="h-full bg-indigo-600 rounded-full transition-all duration-300" style="width: ${metrics.overallPercent}%"></div>
                      </div>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          `}
        </div>

        <!-- ACTIVE UNIT HEADER + 5-STEP BAR -->
        <div class="academic-card overflow-hidden">
          <div class="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 bg-gradient-to-r from-indigo-50/70 via-white to-slate-50">
            <div class="flex items-start sm:items-center gap-3.5">
              <div class="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-base shadow-sm shrink-0">
                <i class="fa-solid fa-laptop-code"></i>
              </div>
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-xs font-bold text-indigo-600">${activeCourse.badge} • ${activeCourse.viTitle}</span>
                  <span class="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">${unit.vocabulary.length} từ vựng</span>
                </div>
                <h2 class="text-lg sm:text-xl font-display font-extrabold text-slate-900 mt-0.5">${activeCourse.title}</h2>
              </div>
            </div>

            <button
              type="button"
              onclick="App.switchEspStep('step5_exam')"
              class="px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/90 font-bold text-xs transition whitespace-nowrap inline-flex items-center gap-2 self-start lg:self-center"
            >
              <i class="fa-solid fa-trophy text-amber-500"></i>
              <span>Làm bài kiểm tra tổng hợp (25 câu)</span>
            </button>
          </div>

          <div class="flex overflow-x-auto no-scrollbar sm:grid sm:grid-cols-2 ${unit.id === 'revision' ? 'lg:grid-cols-3' : 'lg:grid-cols-5'} divide-x divide-slate-100 bg-white">
            ${steps.map(s => {
              const isAct = this.state.activeStep === s.id;
              return `
                <button type="button" onclick="App.switchEspStep('${s.id}')" class="step-tab shrink-0 min-w-[148px] sm:min-w-0 p-3.5 sm:p-4 text-left flex items-start gap-2.5 sm:gap-3 ${isAct ? 'active' : 'hover:bg-slate-50/80'}">
                  <div class="w-8 h-8 rounded-xl ${isAct ? 'bg-indigo-600 text-white shadow-sm' : s.id === 'step5_exam' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-500'} flex items-center justify-center text-xs shrink-0">
                    <i class="fa-solid ${s.icon}"></i>
                  </div>
                  <div class="min-w-0">
                    <span class="text-[10px] font-bold uppercase tracking-wider ${s.id === 'step5_exam' ? 'text-amber-600' : isAct ? 'text-indigo-600' : 'text-slate-400'} block">${s.stepLabel}</span>
                    <span class="text-xs font-display font-bold text-slate-900 block truncate mt-0.5">${s.title}</span>
                    <span class="text-[11px] text-slate-500 block truncate">${s.sub}</span>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <!-- STEP CONTENT -->
        <div>
          ${this.state.activeStep === "step1_vocab" ? this.renderStep1Vocab(unit) : ""}
          ${this.state.activeStep === "step2_typing" ? this.renderStep2Typing(unit) : ""}
          ${this.state.activeStep === "step3_practice" ? this.renderStep3Practice(unit) : ""}
          ${this.state.activeStep === "step4_production" ? this.renderStep4Production(unit) : ""}
          ${this.state.activeStep === "step5_exam" ? this.renderStep5UnitExam(unit) : ""}
        </div>
      </div>
    `;
  },

  renderStep1Vocab(unit) {
    const allVocab = unit.vocabulary || [];
    const searchQ = String(this.state.espVocabSearch || "").trim().toLowerCase();
    const statusFilter = this.state.vocabStatusFilter || "ALL";

    const masteredCount = allVocab.filter(v => this.getWordMasteryStatus(unit.id, v) === "MASTERED").length;
    const unmasteredCount = allVocab.length - masteredCount;

    const filtered = allVocab.filter(item => {
      const status = this.getWordMasteryStatus(unit.id, item);
      if (statusFilter === "MASTERED" && status !== "MASTERED") return false;
      if (statusFilter === "UNMASTERED" && status === "MASTERED") return false;
      if (searchQ) {
        const hitWord = String(item.word || "").toLowerCase().includes(searchQ);
        const hitMeaning = String(item.meaning || "").toLowerCase().includes(searchQ);
        return hitWord || hitMeaning;
      }
      return true;
    });

    return `
      <div class="academic-card overflow-hidden view-animate">
        <!-- Search & Filter Toolbar -->
        <div class="p-5 bg-slate-50/60 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div class="relative flex-1 max-w-md">
            <i class="fa-solid fa-magnifying-glass text-xs text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
            <input
              id="espVocabSearchInput"
              type="text"
              placeholder="Tìm thuật ngữ tiếng Anh hoặc nghĩa tiếng Việt..."
              value="${(this.state.espVocabSearch || "").replace(/"/g, "&quot;")}"
              oninput="App.onEspVocabSearch(this.value)"
              class="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-slate-200 focus:border-indigo-500 focus:outline-none text-xs text-slate-800 placeholder-slate-400"
            />
          </div>

          <div class="flex flex-wrap items-center justify-between lg:justify-end gap-2">
            <div class="inline-flex p-1 rounded-xl bg-slate-200/60 text-xs">
              <button
                type="button"
                onclick="App.setEspVocabStatusFilter('ALL')"
                class="px-3 py-1 rounded-lg font-semibold transition ${statusFilter === 'ALL' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}"
              >
                Tất cả (${allVocab.length})
              </button>
              <button
                type="button"
                onclick="App.setEspVocabStatusFilter('UNMASTERED')"
                class="px-3 py-1 rounded-lg font-semibold transition ${statusFilter === 'UNMASTERED' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}"
              >
                Cần học (${unmasteredCount})
              </button>
              <button
                type="button"
                onclick="App.setEspVocabStatusFilter('MASTERED')"
                class="px-3 py-1 rounded-lg font-semibold transition ${statusFilter === 'MASTERED' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}"
              >
                Đã thuộc (${masteredCount})
              </button>
            </div>

            <button
              type="button"
              onclick="App.switchEspStep('step2_typing')"
              class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition inline-flex items-center gap-1.5"
            >
              <i class="fa-solid fa-keyboard"></i>
              <span>Sang luyện gõ</span>
            </button>
          </div>
        </div>

        <!-- Vocabulary Grid -->
        <div class="p-5 grid grid-cols-1 md:grid-cols-2 gap-3">
          ${filtered.length === 0 ? `
            <div class="md:col-span-2 py-10 text-center text-xs text-slate-500">
              Không có thuật ngữ nào khớp với bộ lọc hiện tại.
            </div>
          ` : filtered.map(item => {
            const status = this.getWordMasteryStatus(unit.id, item);
            const isMastered = status === "MASTERED";
            const inSrs = this.isWordInSrs ? this.isWordInSrs(item.word) : false;
            const safeWord = item.word.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
            const safeIpa = String(item.ipa || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
            const safeMeaning = String(item.meaning || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
            const unitLabel = unit.id === "revision" ? "Ôn tập cuối khóa" : ("Unit " + String(unit.id || "unit1").replace("unit", ""));

            return `
              <div class="p-3.5 rounded-xl border ${isMastered ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200/90 bg-white'} hover:border-indigo-300 transition flex items-center justify-between gap-3">
                <div class="flex items-start gap-3 min-w-0">
                  <span class="w-7 h-7 rounded-lg ${isMastered ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'} font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    ${isMastered ? '<i class="fa-solid fa-check text-[10px]"></i>' : item.id}
                  </span>
                  <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="font-bold text-sm text-slate-900">${item.word}</span>
                      ${item.ipa ? `<span class="font-mono text-xs text-indigo-600">${item.ipa}</span>` : ""}
                    </div>
                    <p class="text-xs text-slate-600 mt-0.5 leading-relaxed">${item.meaning}</p>
                  </div>
                </div>

                <div class="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onclick="AudioEngine.speak('${safeWord}', 1.0)"
                    class="w-8 h-8 rounded-lg bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-600 text-xs flex items-center justify-center transition"
                    title="Nghe phát âm chuẩn"
                  >
                    <i class="fa-solid fa-volume-high"></i>
                  </button>
                  <button
                    type="button"
                    onclick="AudioEngine.speak('${safeWord}', 0.65)"
                    class="w-8 h-8 rounded-lg bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-500 text-[10px] font-mono font-bold flex items-center justify-center transition"
                    title="Nghe chậm 0.7x"
                  >
                    .7x
                  </button>
                  <button
                    type="button"
                    onclick="App.toggleWordInSrs('${safeWord}', '${safeIpa}', '${safeMeaning}', '${unitLabel}')"
                    class="w-8 h-8 rounded-lg border ${inSrs ? 'bg-violet-50 border-violet-200 text-violet-600' : 'bg-white border-slate-200 text-slate-400 hover:text-violet-600'} text-xs flex items-center justify-center transition"
                    title="${inSrs ? 'Đã lưu trong Flashcard' : 'Lưu vào Flashcard'}"
                  >
                    <i class="${inSrs ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
                  </button>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <!-- Step Footer CTA -->
        <div class="px-5 py-4 bg-slate-50/70 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <span class="text-xs text-slate-500">
            Mẹo: Nhấp biểu tượng <i class="fa-regular fa-bookmark text-violet-600 mx-0.5"></i> để lưu các từ khó vào bộ Flashcard ôn tập dài hạn.
          </span>
          <button
            type="button"
            onclick="App.switchEspStep('step2_typing')"
            class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition inline-flex items-center gap-1.5"
          >
            <span>Tiếp tục Bước 2: Luyện gõ ghi nhớ</span>
            <i class="fa-solid fa-arrow-right text-[10px]"></i>
          </button>
        </div>
      </div>
    `;
  }
});
