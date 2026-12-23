(function () {
  "use strict";

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getInitials(name) {
    var parts = String(name || "HV").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "HV";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  function formatJoinDate(isoStr) {
    if (!isoStr) return "Hôm nay";
    var d = new Date(isoStr);
    if (isNaN(d.getTime())) return "Thành viên chính thức";
    var day = String(d.getDate()).padStart(2, "0");
    var month = String(d.getMonth() + 1).padStart(2, "0");
    return day + "/" + month + "/" + d.getFullYear();
  }

  function renderAvatarHtml(user, sizeClass, textSizeClass) {
    var tSize = textSizeClass || "text-xs";
    if (user && user.avatarUrl) {
      return (
        '<img src="' +
        esc(user.avatarUrl) +
        '" alt="avatar" referrerpolicy="no-referrer" class="' +
        sizeClass +
        ' rounded-full object-cover shrink-0 border border-slate-200 bg-white" />'
      );
    }
    var bg = (user && user.avatarColor) || "#4f46e5";
    return (
      '<span class="' +
      sizeClass +
      " " +
      tSize +
      ' rounded-full text-white font-extrabold flex items-center justify-center shrink-0" style="background:' +
      esc(bg) +
      '">' +
      esc(getInitials(user && user.fullName)) +
      "</span>"
    );
  }

  function collectLearningStats() {
    var streak = "0 ngày";
    var xp = "0 XP";
    var roadmapDone = 0;
    var jpDone = 0;
    var jpTotal = 111;
    var jpKanji = 0;

    if (window.App && window.App.state) {
      if (window.App.state.user) {
        if (window.App.state.user.streak !== undefined) streak = window.App.state.user.streak + " ngày";
        if (window.App.state.user.xp !== undefined) xp = Number(window.App.state.user.xp).toLocaleString("vi-VN") + " XP";
      }
      if (window.App.state.completedRoadmapDays) {
        roadmapDone = Object.values(window.App.state.completedRoadmapDays).filter(Boolean).length;
      }
      if (typeof window.App.getJpCompletedCount === "function") {
        jpDone = window.App.getJpCompletedCount();
      }
      if (typeof window.App.getJpTotalLessonsCount === "function") {
        jpTotal = window.App.getJpTotalLessonsCount() || 111;
      }
      if (window.App.state.jpMasteredKanji) {
        jpKanji = Object.keys(window.App.state.jpMasteredKanji).filter(function (k) {
          return Boolean(window.App.state.jpMasteredKanji[k]);
        }).length;
      }
    }

    return {
      streak: streak,
      xp: xp,
      roadmap: roadmapDone + "/48 ngày",
      japanese: jpDone + "/" + jpTotal + " bài (" + jpKanji + " Kanji)"
    };
  }

  var GOOGLE_SVG =
    '<svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24">' +
      '<path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"/>' +
      '<path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"/>' +
      '<path fill="#FBBC05" d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.9c-.1-.8 0-1.6 0-2.3z" transform="translate(0 -1.2)"/>' +
      '<path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.9C3.5 20.3 7.4 23 12 23z"/>' +
    "</svg>";

  var APPLE_SVG =
    '<svg class="w-5 h-5 shrink-0 text-black" viewBox="0 0 24 24" fill="currentColor">' +
      '<path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"/>' +
    "</svg>";

  var FACEBOOK_SVG =
    '<svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="#1877F2">' +
      '<path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>' +
    "</svg>";

  var GOAL_OPTIONS = [
    "Chinh phục Tiếng Nhật JLPT N5 → N1 (Lộ trình Dũng Mori)",
    "Chinh phục Lộ trình 48 Ngày & Tiếng Anh CNTT",
    "Song ngữ Anh – Nhật cho Kỹ sư CNTT (IT BrSE)",
    "Giao tiếp Phản xạ 1-1 cùng AI mỗi ngày",
    "Luyện thi TOEIC IIG đạt 650 - 800+"
  ];

  var AuthSystem = {
    isOpen: false,
    mode: "login",
    currentUser: null,
    isSubmitting: false,
    waitingOAuthProvider: "",
    oauthPopupWin: null,
    oauthPollTimer: null,
    forgotEmailTarget: "",
    errorMsg: "",
    successMsg: "",
    rememberedEmail: "",
    profileMenuOpen: false,
    overlayEl: null,

    // Trạng thái cửa sổ Hồ sơ cá nhân
    profileModalOpen: false,
    profileActiveTab: "info", // "info" | "security"
    profileDraftAvatar: null,
    profileSaving: false,
    profileAlert: null,
    profileOverlayEl: null,

    init: function () {
      var self = this;
      this.rememberedEmail = localStorage.getItem("anyht_remembered_email") || "";
      var cached = localStorage.getItem("anyht_current_user");
      if (cached) {
        try {
          this.currentUser = JSON.parse(cached);
          this.syncWithMainApp();
        } catch (e) {}
      }

      try {
        var bc = new BroadcastChannel("anyht_auth_channel");
        bc.onmessage = function (ev) {
          if (ev.data && ev.data.type === "OAUTH_SUCCESS" && ev.data.user) {
            self.finishLoginSuccess(ev.data.user, "Đã đăng nhập qua " + String(ev.data.user.provider || "").toUpperCase());
          }
        };
      } catch (e) {}

      window.addEventListener("storage", function (ev) {
        if (ev.key === "anyht_oauth_done" && ev.newValue) {
          try {
            var parsed = JSON.parse(ev.newValue);
            if (parsed && parsed.user) {
              self.finishLoginSuccess(parsed.user, "Đăng nhập thành công!");
            }
          } catch (e) {}
        }
      });

      window.addEventListener("message", function (ev) {
        if (ev.origin !== window.location.origin) return;
        if (ev.data && ev.data.type === "ANYHT_REAL_OAUTH_DONE" && ev.data.user) {
          self.finishLoginSuccess(ev.data.user, "Đăng nhập thành công!");
        }
      });

      document.addEventListener("click", function (e) {
        if (self.profileMenuOpen && !e.target.closest("#anyht-header-auth-box")) {
          self.profileMenuOpen = false;
          self.updateAuthWidgets();
        }
      });

      this.checkServerSession(false);
      this.ensureHeaderUI();
      this.updateAuthWidgets();
    },

    showToast: function (title, subText, isOtp) {
      var box = document.getElementById("anyht-toast-container");
      if (!box) {
        box = document.createElement("div");
        box.id = "anyht-toast-container";
        box.className = "fixed top-4 right-4 z-[10020] space-y-2 max-w-sm";
        document.body.appendChild(box);
      }
      var item = document.createElement("div");
      item.className =
        "p-4 rounded-2xl shadow-2xl border flex items-start gap-3 " +
        (isOtp ? "bg-slate-900 text-white border-indigo-500" : "bg-white text-slate-900 border-emerald-200");
      item.innerHTML =
        '<div class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ' +
        (isOtp ? "bg-indigo-600 text-white" : "bg-emerald-100 text-emerald-600") +
        '">' +
          '<i class="fa-solid ' + (isOtp ? "fa-key" : "fa-circle-check") + '"></i>' +
        "</div>" +
        '<div class="text-xs space-y-0.5">' +
          '<p class="font-extrabold">' + esc(title) + "</p>" +
          '<p class="opacity-85 leading-relaxed">' + esc(subText) + "</p>" +
        "</div>";
      box.appendChild(item);
      setTimeout(function () {
        if (item.parentNode) item.parentNode.removeChild(item);
      }, isOtp ? 16000 : 4000);
    },

    openRealOAuthWindow: function (provider) {
      var self = this;
      this.errorMsg = "";
      var w = 500;
      var h = 650;
      var left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      var top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      var realAuthUrl = "/api/auth/oauth/" + encodeURIComponent(provider);

      this.oauthPopupWin = window.open(
        realAuthUrl,
        "anyht_real_oauth_" + provider,
        "width=" + w + ",height=" + h + ",left=" + left + ",top=" + top + ",resizable=yes,scrollbars=yes"
      );

      if (!this.oauthPopupWin) {
        window.location.href = realAuthUrl;
        return;
      }

      this.waitingOAuthProvider = provider;
      this.renderModal();

      if (this.oauthPollTimer) clearInterval(this.oauthPollTimer);
      this.oauthPollTimer = setInterval(function () {
        self.checkServerSession(true);
        if (!self.oauthPopupWin || self.oauthPopupWin.closed) {
          clearInterval(self.oauthPollTimer);
          if (self.waitingOAuthProvider) {
            self.waitingOAuthProvider = "";
            self.renderModal();
          }
        }
      }, 900);
    },

    checkServerSession: async function (closeModalIfAuthenticated) {
      try {
        var res = await fetch("/api/auth/me", { credentials: "same-origin" });
        if (!res.ok) return;
        var data = await res.json();
        if (data && data.authenticated && data.user) {
          var wasLoggedOut = !this.currentUser || this.currentUser.id !== data.user.id;
          this.currentUser = data.user;
          localStorage.setItem("anyht_current_user", JSON.stringify(data.user));
          this.syncWithMainApp();
          this.updateAuthWidgets();
          if (closeModalIfAuthenticated && this.isOpen) {
            if (this.oauthPollTimer) clearInterval(this.oauthPollTimer);
            this.waitingOAuthProvider = "";
            this.closeModal();
            if (wasLoggedOut) {
              this.showToast("Xin chào, " + data.user.fullName + "!", "Xác thực tài khoản thành công.", false);
            }
          }
        } else if (this.currentUser) {
          // Phiên máy chủ không còn hiệu lực -> xóa bộ đệm để đảm bảo tính toàn vẹn bảo mật Key API
          this.currentUser = null;
          localStorage.removeItem("anyht_current_user");
          this.syncWithMainApp();
          this.updateAuthWidgets();
        }
      } catch (e) {}
    },

    syncWithMainApp: function () {
      if (window.App) {
        if (typeof window.App.onAuthStateChanged === "function") {
          window.App.onAuthStateChanged(this.currentUser);
        } else if (window.App.state && window.App.state.user) {
          window.App.state.user.name = this.currentUser ? this.currentUser.fullName : "Học viên";
          window.App.state.user.email = this.currentUser ? this.currentUser.email : "";
          if (typeof window.App.render === "function") window.App.render();
        }
      }
    },

    // Chỉ gắn cụm tài khoản ở góc trên bên phải Header (không gắn ở đáy Sidebar trái)
    ensureHeaderUI: function () {
      var headerEl = document.querySelector("header");
      if (headerEl && !document.getElementById("anyht-header-auth-box")) {
        var targetRight = headerEl.lastElementChild || headerEl;
        var box = document.createElement("div");
        box.id = "anyht-header-auth-box";
        box.className = "relative flex items-center gap-2 shrink-0";
        targetRight.appendChild(box);
        this.updateAuthWidgets();
      }
    },

    providerLabel: function (p) {
      var k = String(p || "email").toLowerCase();
      if (k === "google") return "Đã xác thực qua Google";
      if (k === "apple") return "Đã xác thực qua Apple ID";
      if (k === "facebook") return "Đã xác thực qua Facebook";
      return "Tài khoản Email";
    },

    updateAuthWidgets: function () {
      var self = this;
      var headerBox = document.getElementById("anyht-header-auth-box");
      if (!headerBox) return;

      if (this.currentUser) {
        headerBox.innerHTML =
          '<button type="button" id="hdr-profile-btn" class="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full bg-white hover:bg-slate-50 border border-slate-200 shadow-sm transition">' +
            renderAvatarHtml(this.currentUser, "w-7 h-7", "text-xs") +
            '<span class="text-xs font-bold text-slate-800 hidden sm:inline max-w-[130px] truncate">' +
              esc(this.currentUser.fullName) +
            "</span>" +
            '<i class="fa-solid fa-chevron-down text-[10px] text-slate-400"></i>' +
          "</button>" +
          (this.profileMenuOpen
            ? '<div class="absolute right-0 top-11 w-72 max-w-[calc(100vw-1.5rem)] bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 z-50 space-y-1.5">' +
                '<div id="hdr-card-open-profile" title="Nhấp để xem hồ sơ cá nhân" class="p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50/60 border border-slate-100 flex items-center gap-2.5 cursor-pointer transition">' +
                  renderAvatarHtml(this.currentUser, "w-10 h-10", "text-sm") +
                  '<div class="min-w-0 flex-1">' +
                    '<p class="text-xs font-extrabold text-slate-900 truncate">' + esc(this.currentUser.fullName) + "</p>" +
                    '<p class="text-[11px] text-slate-500 truncate">' + esc(this.currentUser.email) + "</p>" +
                    '<span class="inline-block mt-1 px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-bold">' +
                      esc(this.providerLabel(this.currentUser.provider)) +
                    "</span>" +
                  "</div>" +
                "</div>" +
                '<button type="button" id="hdr-view-profile-btn" class="w-full text-left px-3 py-2.5 rounded-xl hover:bg-indigo-50 text-xs font-bold text-indigo-700 flex items-center justify-between transition">' +
                  '<span class="flex items-center gap-2.5"><i class="fa-regular fa-id-card text-sm text-indigo-600 w-4 text-center"></i> Xem hồ sơ cá nhân</span>' +
                  '<i class="fa-solid fa-chevron-right text-[10px] text-indigo-400"></i>' +
                "</button>" +
                '<div class="px-3 py-2 rounded-xl bg-emerald-50/70 border border-emerald-200/80 text-[11px] font-bold text-emerald-800 flex items-center justify-between gap-2">' +
                  '<span class="flex items-center gap-2 truncate"><i class="fa-solid fa-key text-emerald-600 w-4 text-center"></i><span>Đã mở khóa ' + ((window.App && window.App.getUserUnlockedScopes ? window.App.getUserUnlockedScopes().length : (this.currentUser.unlockedScopes ? this.currentUser.unlockedScopes.length : 0))) + '/11 phần</span></span>' +
                "</div>" +
                '<button type="button" id="hdr-activate-key-btn" class="w-full text-left px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs font-bold text-amber-800 flex items-center justify-between transition">' +
                  '<span class="flex items-center gap-2.5"><i class="fa-solid fa-plus text-amber-600 w-4 text-center"></i> Nạp Key API mở khóa thêm phần</span>' +
                  '<i class="fa-solid fa-arrow-right text-[10px] text-amber-600"></i>' +
                "</button>" +
                '<div class="h-px bg-slate-100 my-1"></div>' +
                '<button type="button" id="hdr-switch-btn" class="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-100 text-xs font-semibold text-slate-700 flex items-center gap-2.5 transition">' +
                  '<i class="fa-solid fa-repeat text-slate-400 w-4 text-center"></i> Đổi tài khoản khác' +
                "</button>" +
                '<button type="button" id="hdr-logout-btn" class="w-full text-left px-3 py-2 rounded-xl hover:bg-rose-50 text-xs font-bold text-rose-600 flex items-center gap-2.5 transition">' +
                  '<i class="fa-solid fa-right-from-bracket w-4 text-center"></i> Đăng xuất' +
                "</button>" +
              "</div>"
            : "");

        var pBtn = document.getElementById("hdr-profile-btn");
        if (pBtn) {
          pBtn.onclick = function (e) {
            e.stopPropagation();
            self.profileMenuOpen = !self.profileMenuOpen;
            self.updateAuthWidgets();
          };
        }
        var cardProfile = document.getElementById("hdr-card-open-profile");
        if (cardProfile) {
          cardProfile.onclick = function () {
            self.profileMenuOpen = false;
            self.updateAuthWidgets();
            self.openProfileModal("info");
          };
        }
        var viewProfileBtn = document.getElementById("hdr-view-profile-btn");
        if (viewProfileBtn) {
          viewProfileBtn.onclick = function () {
            self.profileMenuOpen = false;
            self.updateAuthWidgets();
            self.openProfileModal("info");
          };
        }
        var actKeyBtn = document.getElementById("hdr-activate-key-btn");
        if (actKeyBtn) {
          actKeyBtn.onclick = function () {
            self.profileMenuOpen = false;
            self.updateAuthWidgets();
            if (window.App && typeof window.App.openQuickKeyActivationModal === "function") {
              window.App.openQuickKeyActivationModal();
            }
          };
        }
        var swBtn = document.getElementById("hdr-switch-btn");
        if (swBtn) {
          swBtn.onclick = function () {
            self.profileMenuOpen = false;
            self.updateAuthWidgets();
            self.openModal("login");
          };
        }
        var outBtn = document.getElementById("hdr-logout-btn");
        if (outBtn) {
          outBtn.onclick = function () {
            self.profileMenuOpen = false;
            self.logout();
          };
        }
      } else {
        headerBox.innerHTML =
          '<button type="button" id="hdr-login-btn" class="px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-[11px] sm:text-xs font-bold transition whitespace-nowrap">Đăng nhập</button>' +
          '<button type="button" id="hdr-register-btn" class="px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] sm:text-xs font-extrabold shadow-sm transition whitespace-nowrap">Đăng ký</button>';
        var lBtn = document.getElementById("hdr-login-btn");
        var rBtn = document.getElementById("hdr-register-btn");
        if (lBtn) lBtn.onclick = function () { self.openModal("login"); };
        if (rBtn) rBtn.onclick = function () { self.openModal("register"); };
      }
    },

    // ========================================================================
    // CỬA SỔ HỒ SƠ CÁ NHÂN (XEM THỐNG KÊ, ĐỔI ẢNH, SỬA THÔNG TIN & MẬT KHẨU)
    // ========================================================================
    ensureProfileOverlay: function () {
      if (this.profileOverlayEl) return this.profileOverlayEl;
      var wrap = document.createElement("div");
      wrap.id = "anyht-profile-modal-overlay";
      wrap.className = "fixed inset-0 z-[10000] bg-slate-950/60 backdrop-blur-[2px] hidden items-center justify-center p-4 overflow-y-auto";

      var self = this;
      wrap.addEventListener("click", function (e) {
        if (e.target === wrap) self.closeProfileModal();
      });

      wrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-prof-action]");
        if (!btn) return;
        var act = btn.getAttribute("data-prof-action");

        if (act === "close") {
          self.closeProfileModal();
        } else if (act === "tab") {
          self.profileActiveTab = btn.getAttribute("data-tab") || "info";
          self.profileAlert = null;
          self.renderProfileModal();
        } else if (act === "pick-avatar") {
          var fileInp = document.getElementById("prof-avatar-file");
          if (fileInp) fileInp.click();
        } else if (act === "reset-avatar") {
          self.profileDraftAvatar = "__RESET_OAUTH_AVATAR__";
          self.renderProfileModal();
        }
      });

      wrap.addEventListener("change", function (e) {
        if (e.target.id === "prof-avatar-file" && e.target.files && e.target.files[0]) {
          self.handleAvatarFileSelected(e.target.files[0]);
        }
      });

      wrap.addEventListener("submit", function (e) {
        if (e.target.id === "prof-info-form") {
          e.preventDefault();
          self.submitProfileUpdate();
        } else if (e.target.id === "prof-pwd-form") {
          e.preventDefault();
          self.submitPasswordChange();
        }
      });

      document.body.appendChild(wrap);
      this.profileOverlayEl = wrap;
      return wrap;
    },

    openProfileModal: function (tabName) {
      if (!this.currentUser) {
        this.openModal("login");
        return;
      }
      this.profileActiveTab = tabName || "info";
      this.profileDraftAvatar = null;
      this.profileAlert = null;
      this.profileModalOpen = true;
      var ov = this.ensureProfileOverlay();
      ov.classList.remove("hidden");
      ov.classList.add("flex");
      this.renderProfileModal();
    },

    closeProfileModal: function () {
      this.profileModalOpen = false;
      if (this.profileOverlayEl) {
        this.profileOverlayEl.classList.add("hidden");
        this.profileOverlayEl.classList.remove("flex");
      }
    },

    handleAvatarFileSelected: function (file) {
      var self = this;
      if (!file || !file.type || file.type.indexOf("image/") !== 0) {
        this.profileAlert = { type: "error", text: "Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WEBP)." };
        this.renderProfileModal();
        return;
      }

      var reader = new FileReader();
      reader.onload = function (ev) {
        var img = new Image();
        img.onload = function () {
          var canvas = document.createElement("canvas");
          var size = 220;
          canvas.width = size;
          canvas.height = size;
          var ctx = canvas.getContext("2d");
          var minSide = Math.min(img.width, img.height);
          var sx = (img.width - minSide) / 2;
          var sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          self.profileDraftAvatar = canvas.toDataURL("image/jpeg", 0.85);
          self.profileAlert = { type: "success", text: "Đã chọn ảnh mới! Nhấn 'Lưu thay đổi' bên dưới để áp dụng." };
          self.renderProfileModal();
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    },

    submitProfileUpdate: async function () {
      if (this.profileSaving || !this.currentUser) return;
      var fullName = (document.getElementById("prof-fullname") || {}).value || "";
      var phone = (document.getElementById("prof-phone") || {}).value || "";
      var birthday = (document.getElementById("prof-birthday") || {}).value || "";
      var targetGoal = (document.getElementById("prof-goal") || {}).value || "";
      var bio = (document.getElementById("prof-bio") || {}).value || "";

      if (fullName.trim().length < 2) {
        this.profileAlert = { type: "error", text: "Họ và tên hiển thị cần có ít nhất 2 ký tự." };
        this.renderProfileModal();
        return;
      }

      this.profileSaving = true;
      this.profileAlert = null;
      this.renderProfileModal();

      var payload = {
        id: this.currentUser.id,
        email: this.currentUser.email,
        fullName: fullName.trim(),
        phone: phone.trim(),
        birthday: birthday.trim(),
        targetGoal: targetGoal.trim(),
        bio: bio.trim()
      };
      if (this.profileDraftAvatar !== null) {
        payload.avatarUrl = this.profileDraftAvatar;
      }

      try {
        var res = await fetch("/api/auth/profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify(payload)
        });
        var data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || "Không thể lưu hồ sơ.");
        }

        this.currentUser = data.user;
        this.profileDraftAvatar = null;
        localStorage.setItem("anyht_current_user", JSON.stringify(data.user));
        this.syncWithMainApp();
        this.updateAuthWidgets();

        this.profileSaving = false;
        this.profileAlert = { type: "success", text: "Đã cập nhật hồ sơ cá nhân thành công!" };
        this.renderProfileModal();
        this.showToast("Đã lưu hồ sơ!", "Thông tin cá nhân của bạn đã được cập nhật.", false);
      } catch (err) {
        this.profileSaving = false;
        this.profileAlert = { type: "error", text: err.message };
        this.renderProfileModal();
      }
    },

    submitPasswordChange: async function () {
      if (this.profileSaving || !this.currentUser) return;
      var curInp = document.getElementById("prof-cur-pwd");
      var newInp = document.getElementById("prof-new-pwd");
      var cfInp = document.getElementById("prof-cf-pwd");

      var curPwd = curInp ? curInp.value : "";
      var newPwd = newInp ? newInp.value : "";
      var cfPwd = cfInp ? cfInp.value : "";

      if (newPwd.length < 6) {
        this.profileAlert = { type: "error", text: "Mật khẩu mới phải có từ 6 ký tự trở lên." };
        this.renderProfileModal();
        return;
      }
      if (newPwd !== cfPwd) {
        this.profileAlert = { type: "error", text: "Mật khẩu xác nhận không khớp." };
        this.renderProfileModal();
        return;
      }

      this.profileSaving = true;
      this.profileAlert = null;
      this.renderProfileModal();

      try {
        var res = await fetch("/api/auth/change-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({
            id: this.currentUser.id,
            email: this.currentUser.email,
            currentPassword: curPwd,
            newPassword: newPwd
          })
        });
        var data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || "Đổi mật khẩu thất bại.");
        }

        if (data.user) {
          this.currentUser = data.user;
          localStorage.setItem("anyht_current_user", JSON.stringify(data.user));
        }
        this.profileSaving = false;
        this.profileAlert = { type: "success", text: data.message || "Đã cập nhật mật khẩu thành công!" };
        this.renderProfileModal();
        this.showToast("Bảo mật tài khoản", "Mật khẩu của bạn đã được lưu an toàn.", false);
      } catch (err) {
        this.profileSaving = false;
        this.profileAlert = { type: "error", text: err.message };
        this.renderProfileModal();
      }
    },

    renderProfileModal: function () {
      var ov = this.ensureProfileOverlay();
      var u = this.currentUser;
      if (!u) return;

      var previewUser = Object.assign({}, u);
      if (this.profileDraftAvatar === "__RESET_OAUTH_AVATAR__") {
        previewUser.avatarUrl = "";
      } else if (this.profileDraftAvatar) {
        previewUser.avatarUrl = this.profileDraftAvatar;
      }

      var stats = collectLearningStats();
      var curGoal = u.targetGoal || GOAL_OPTIONS[0];
      var goalSelectHtml = GOAL_OPTIONS.map(function (g) {
        return '<option value="' + esc(g) + '" ' + (g === curGoal ? "selected" : "") + ">" + esc(g) + "</option>";
      }).join("");

      var alertBanner = "";
      if (this.profileAlert) {
        var isErr = this.profileAlert.type === "error";
        alertBanner =
          '<div class="mb-4 p-3 rounded-xl border text-xs font-bold flex items-center gap-2 ' +
          (isErr ? "bg-rose-50 border-rose-200 text-rose-700" : "bg-emerald-50 border-emerald-200 text-emerald-700") +
          '">' +
            '<i class="fa-solid ' + (isErr ? "fa-circle-exclamation" : "fa-circle-check") + '"></i>' +
            "<span>" + esc(this.profileAlert.text) + "</span>" +
          "</div>";
      }

      var tabContentHtml = "";
      if (this.profileActiveTab === "info") {
        tabContentHtml =
          '<form id="prof-info-form" class="space-y-4">' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
              "<div>" +
                '<label class="block text-xs font-bold text-slate-700 mb-1.5">Họ và tên hiển thị</label>' +
                '<input id="prof-fullname" type="text" required value="' + esc(u.fullName) + '" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:border-indigo-600 bg-white" />' +
              "</div>" +
              "<div>" +
                '<label class="block text-xs font-bold text-slate-700 mb-1.5">Email đăng nhập <span class="text-emerald-600 font-semibold">(✓ Đã xác minh)</span></label>' +
                '<input type="email" disabled value="' + esc(u.email) + '" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-500 bg-slate-100 cursor-not-allowed" />' +
              "</div>" +
            "</div>" +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
              "<div>" +
                '<label class="block text-xs font-bold text-slate-700 mb-1.5">Số điện thoại</label>' +
                '<input id="prof-phone" type="tel" value="' + esc(u.phone || "") + '" placeholder="Ví dụ: 0987 654 321" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 bg-white" />' +
              "</div>" +
              "<div>" +
                '<label class="block text-xs font-bold text-slate-700 mb-1.5">Ngày sinh</label>' +
                '<input id="prof-birthday" type="date" value="' + esc(u.birthday || "") + '" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 bg-white" />' +
              "</div>" +
            "</div>" +
            "<div>" +
              '<label class="block text-xs font-bold text-slate-700 mb-1.5">Mục tiêu học tập trọng tâm</label>' +
              '<select id="prof-goal" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:border-indigo-600 bg-white">' +
                goalSelectHtml +
              "</select>" +
            "</div>" +
            "<div>" +
              '<label class="block text-xs font-bold text-slate-700 mb-1.5">Giới thiệu ngắn / Ghi chú bản thân</label>' +
              '<textarea id="prof-bio" rows="2" placeholder="Ví dụ: Sinh viên CNTT, mục tiêu luyện phản xạ giao tiếp tiếng Anh mỗi tối..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 bg-white resize-none">' +
                esc(u.bio || "") +
              "</textarea>" +
            "</div>" +
            '<div class="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">' +
              '<button type="button" data-prof-action="close" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition">Đóng</button>' +
              '<button type="submit" ' + (this.profileSaving ? "disabled" : "") + ' class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-md transition flex items-center gap-2">' +
                '<i class="fa-solid ' + (this.profileSaving ? "fa-spinner fa-spin" : "fa-floppy-disk") + '"></i>' +
                "<span>" + (this.profileSaving ? "Đang lưu..." : "Lưu thay đổi") + "</span>" +
              "</button>" +
            "</div>" +
          "</form>";
      } else {
        tabContentHtml =
          '<div class="space-y-4">' +
            '<div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">' +
              '<div class="space-y-0.5">' +
                '<p class="text-xs font-extrabold text-slate-900">Phương thức liên kết chính</p>' +
                '<p class="text-xs text-slate-600">' + esc(this.providerLabel(u.provider)) + " (" + esc(u.email) + ")</p>" +
              "</div>" +
              '<span class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">Đang hoạt động</span>' +
            "</div>" +
            '<form id="prof-pwd-form" class="space-y-3.5">' +
              '<p class="text-xs text-slate-600 leading-relaxed">' +
                (u.passwordSetByUser
                  ? "Nhập mật khẩu hiện tại để thay đổi sang mật khẩu mới:"
                  : "Tài khoản của bạn đăng nhập qua " + esc(String(u.provider || "OAuth").toUpperCase()) + ". Bạn có thể đặt thêm mật khẩu riêng dưới đây để đăng nhập trực tiếp bằng Email khi cần:") +
              "</p>" +
              (u.passwordSetByUser
                ? '<div><label class="block text-xs font-bold text-slate-700 mb-1">Mật khẩu hiện tại</label><input id="prof-cur-pwd" type="password" required placeholder="Nhập mật khẩu hiện tại" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigo-600 bg-white" /></div>'
                : "") +
              '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">' +
                '<div><label class="block text-xs font-bold text-slate-700 mb-1">Mật khẩu mới</label><input id="prof-new-pwd" type="password" required placeholder="Tối thiểu 6 ký tự" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigo-600 bg-white" /></div>' +
                '<div><label class="block text-xs font-bold text-slate-700 mb-1">Xác nhận mật khẩu mới</label><input id="prof-cf-pwd" type="password" required placeholder="Nhập lại mật khẩu mới" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigo-600 bg-white" /></div>' +
              "</div>" +
              '<div class="flex justify-end gap-2.5 pt-2 border-t border-slate-100">' +
                '<button type="button" data-prof-action="close" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition">Đóng</button>' +
                '<button type="submit" ' + (this.profileSaving ? "disabled" : "") + ' class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-extrabold shadow-md transition">' +
                  (this.profileSaving ? "Đang cập nhật..." : "Cập nhật mật khẩu") +
                "</button>" +
              "</div>" +
            "</form>" +
          "</div>";
      }

      ov.innerHTML =
        '<div class="w-full max-w-[620px] bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[93vh] flex flex-col">' +
          // Banner đầu trang
          '<div class="h-28 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 relative shrink-0">' +
            '<button type="button" data-prof-action="close" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/25 hover:bg-black/40 text-white flex items-center justify-center transition" title="Đóng">' +
              '<i class="fa-solid fa-xmark"></i>' +
            "</button>" +
          "</div>" +
          // Nội dung cuộn
          '<div class="px-6 pb-6 overflow-y-auto flex-1">' +
            '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-10 mb-5">' +
              '<div class="flex items-end gap-4">' +
                '<div class="relative group">' +
                  renderAvatarHtml(previewUser, "w-20 h-20 ring-4 ring-white shadow-lg", "text-2xl") +
                  '<button type="button" data-prof-action="pick-avatar" title="Tải ảnh đại diện mới" class="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-slate-900 hover:bg-indigo-600 text-white text-xs flex items-center justify-center ring-2 ring-white shadow cursor-pointer transition">' +
                    '<i class="fa-solid fa-camera"></i>' +
                  "</button>" +
                  '<input id="prof-avatar-file" type="file" accept="image/*" class="hidden" />' +
                "</div>" +
                '<div class="pb-1">' +
                  '<h2 class="text-lg font-extrabold text-slate-900 leading-tight">' + esc(u.fullName) + "</h2>" +
                  '<div class="flex flex-wrap items-center gap-2 mt-1">' +
                    '<span class="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold">' + esc(this.providerLabel(u.provider)) + "</span>" +
                    '<span class="text-[11px] text-slate-400 font-medium"><i class="fa-regular fa-calendar mr-1"></i>Tham gia: ' + esc(formatJoinDate(u.createdAt)) + "</span>" +
                  "</div>" +
                "</div>" +
              "</div>" +
              '<div class="flex gap-2 self-start sm:self-end">' +
                '<button type="button" data-prof-action="pick-avatar" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition">Đổi ảnh</button>' +
                (u.provider === "google" || u.provider === "facebook"
                  ? '<button type="button" data-prof-action="reset-avatar" class="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-500 border border-slate-200 text-xs font-semibold transition">Ảnh gốc</button>'
                  : "") +
              "</div>" +
            "</div>" +

            // 4 Thẻ thống kê học tập
            '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">' +
              '<div class="p-3 rounded-2xl bg-amber-50/70 border border-amber-200/70">' +
                '<span class="text-[10px] font-bold uppercase text-amber-700 block">Chuỗi ngày học</span>' +
                '<p class="text-sm font-extrabold text-slate-900 mt-0.5">🔥 ' + esc(stats.streak) + "</p>" +
              "</div>" +
              '<div class="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-200/70">' +
                '<span class="text-[10px] font-bold uppercase text-indigo-700 block">Điểm tích lũy</span>' +
                '<p class="text-sm font-extrabold text-slate-900 mt-0.5">⭐ ' + esc(stats.xp) + "</p>" +
              "</div>" +
              '<div class="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200/70">' +
                '<span class="text-[10px] font-bold uppercase text-emerald-700 block">Lộ trình 48 Ngày</span>' +
                '<p class="text-sm font-extrabold text-slate-900 mt-0.5">📚 ' + esc(stats.roadmap) + "</p>" +
              "</div>" +
              '<div class="p-3 rounded-2xl bg-rose-50/70 border border-rose-200/70">' +
                '<span class="text-[10px] font-bold uppercase text-rose-700 block">Tiếng Nhật JLPT</span>' +
                '<p class="text-sm font-extrabold text-slate-900 mt-0.5 truncate">🇯🇵 ' + esc(stats.japanese) + "</p>" +
              "</div>" +
            "</div>" +

            // Thanh chuyển Tab
            '<div class="flex gap-2 border-b border-slate-200 mb-4">' +
              '<button type="button" data-prof-action="tab" data-tab="info" class="px-4 py-2 text-xs font-extrabold border-b-2 transition ' +
                (this.profileActiveTab === "info" ? "border-indigo-600 text-indigo-600" : "border-transparent text-slate-500 hover:text-slate-800") +
              '"><i class="fa-regular fa-user mr-1.5"></i>Thông tin cá nhân</button>' +
              '<button type="button" data-prof-action="tab" data-tab="security" class="px-4 py-2 text-xs font-extrabold border-b-2 transition ' +
                (this.profileActiveTab === "security" ? "border-indigo-600 text-indigo-600" : "border-transparent text-slate-500 hover:text-slate-800") +
              '"><i class="fa-solid fa-shield-halved mr-1.5"></i>Bảo mật & Mật khẩu</button>' +
            "</div>" +

            alertBanner +
            tabContentHtml +
          "</div>" +
        "</div>";
    },

    // ========================================================================
    // CỬA SỔ ĐĂNG NHẬP / ĐĂNG KÝ / QUÊN MẬT KHẨU
    // ========================================================================
    ensureOverlay: function () {
      if (this.overlayEl) return this.overlayEl;
      var wrap = document.createElement("div");
      wrap.id = "anyht-auth-modal-overlay";
      wrap.className = "fixed inset-0 z-[9999] bg-slate-900/50 backdrop-blur-[2px] hidden items-center justify-center p-4 overflow-y-auto";
      var self = this;
      wrap.addEventListener("click", function (e) {
        if (e.target === wrap && !self.waitingOAuthProvider) self.closeModal();
      });
      document.body.appendChild(wrap);
      this.overlayEl = wrap;
      this.bindModalEvents(wrap);
      return wrap;
    },

    openModal: function (mode) {
      this.mode = mode || "login";
      this.waitingOAuthProvider = "";
      this.errorMsg = "";
      this.successMsg = "";
      this.isOpen = true;
      var ov = this.ensureOverlay();
      ov.classList.remove("hidden");
      ov.classList.add("flex");
      this.renderModal();
    },

    closeModal: function () {
      this.isOpen = false;
      this.waitingOAuthProvider = "";
      if (this.overlayEl) {
        this.overlayEl.classList.add("hidden");
        this.overlayEl.classList.remove("flex");
      }
    },

    refreshSubmitButtonState: function () {
      var btn = document.getElementById("auth-submit-btn");
      if (!btn || this.isSubmitting) return;

      var ready = false;
      if (this.mode === "login") {
        var em = (document.getElementById("auth-email") || {}).value || "";
        var pw = (document.getElementById("auth-password") || {}).value || "";
        ready = em.trim().length > 0 && pw.length > 0;
      } else if (this.mode === "register") {
        var nm = (document.getElementById("auth-fullname") || {}).value || "";
        var em2 = (document.getElementById("auth-email") || {}).value || "";
        var pw2 = (document.getElementById("auth-password") || {}).value || "";
        var cf2 = (document.getElementById("auth-confirm-password") || {}).value || "";
        ready = nm.trim().length >= 2 && em2.trim().length > 0 && pw2.length >= 6 && cf2.length >= 6;
      } else if (this.mode === "forgot_email") {
        var em3 = (document.getElementById("auth-email") || {}).value || "";
        ready = em3.trim().length > 3;
      } else if (this.mode === "forgot_otp") {
        var otp = (document.getElementById("auth-otp") || {}).value || "";
        var npw = (document.getElementById("auth-new-password") || {}).value || "";
        ready = otp.trim().length === 6 && npw.length >= 6;
      }

      if (ready) {
        btn.disabled = false;
        btn.className = "w-full py-3.5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-sm font-bold transition shadow-md cursor-pointer";
      } else {
        btn.disabled = true;
        btn.className = "w-full py-3.5 rounded-xl bg-[#f1f3f5] text-[#adb5bd] text-sm font-bold transition cursor-not-allowed";
      }
    },

    bindModalEvents: function (wrap) {
      var self = this;

      wrap.addEventListener("input", function () {
        self.refreshSubmitButtonState();
      });

      wrap.addEventListener("click", function (e) {
        var actEl = e.target.closest("[data-auth-action]");
        if (!actEl) return;
        var action = actEl.getAttribute("data-auth-action");

        if (action === "back") {
          if (self.waitingOAuthProvider) {
            self.waitingOAuthProvider = "";
            if (self.oauthPollTimer) clearInterval(self.oauthPollTimer);
            self.renderModal();
          } else if (self.mode === "forgot_email" || self.mode === "forgot_otp") {
            self.mode = "login";
            self.errorMsg = "";
            self.successMsg = "";
            self.renderModal();
          } else {
            self.closeModal();
          }
        } else if (action === "switch-mode") {
          self.mode = actEl.getAttribute("data-target-mode") || "login";
          self.errorMsg = "";
          self.successMsg = "";
          self.renderModal();
        } else if (action === "toggle-eye") {
          var targetId = actEl.getAttribute("data-input-id");
          var input = document.getElementById(targetId);
          var icon = actEl.querySelector("i");
          if (input) {
            var isPwd = input.type === "password";
            input.type = isPwd ? "text" : "password";
            if (icon) icon.className = isPwd ? "fa-regular fa-eye-slash text-base" : "fa-regular fa-eye text-base";
          }
        } else if (action === "real-oauth") {
          self.openRealOAuthWindow(actEl.getAttribute("data-provider") || "google");
        }
      });

      wrap.addEventListener("submit", function (e) {
        if (e.target.id === "anyht-auth-form") {
          e.preventDefault();
          self.handleSubmit();
        }
      });
    },

    callAuthApi: async function (endpoint, payload) {
      var res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(payload)
      });
      var data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Xác thực không thành công.");
      }
      return data;
    },

    handleSubmit: async function () {
      if (this.isSubmitting) return;
      this.errorMsg = "";
      this.successMsg = "";

      try {
        this.isSubmitting = true;

        if (this.mode === "login") {
          var email = document.getElementById("auth-email").value.trim();
          var password = document.getElementById("auth-password").value;
          var rememberMe = document.getElementById("auth-remember").checked;

          if (rememberMe) {
            localStorage.setItem("anyht_remembered_email", email);
            this.rememberedEmail = email;
          } else {
            localStorage.removeItem("anyht_remembered_email");
            this.rememberedEmail = "";
          }

          var loginData = await this.callAuthApi("/api/auth/login", {
            email: email,
            password: password,
            rememberMe: rememberMe
          });
          this.finishLoginSuccess(loginData.user, "Chào mừng bạn quay trở lại!");
          return;
        }

        if (this.mode === "register") {
          var fullName = document.getElementById("auth-fullname").value.trim();
          var regEmail = document.getElementById("auth-email").value.trim();
          var regPassword = document.getElementById("auth-password").value;
          var confirmPwd = document.getElementById("auth-confirm-password").value;

          if (regPassword !== confirmPwd) {
            throw new Error("Mật khẩu xác nhận không khớp.");
          }

          var regData = await this.callAuthApi("/api/auth/register", {
            fullName: fullName,
            email: regEmail,
            password: regPassword
          });
          this.finishLoginSuccess(regData.user, "Tạo tài khoản mới thành công!");
          return;
        }

        if (this.mode === "forgot_email") {
          var fpEmail = document.getElementById("auth-email").value.trim();
          var otpRes = await this.callAuthApi("/api/auth/forgot-send-otp", { email: fpEmail });
          this.isSubmitting = false;
          this.forgotEmailTarget = fpEmail;
          this.mode = "forgot_otp";
          this.successMsg = "Mã xác thực 6 chữ số đã được tạo cho " + fpEmail;
          if (otpRes.otpPreview) {
            this.showToast("Mã OTP Khôi Phục", "Mã 6 số của bạn: " + otpRes.otpPreview, true);
          }
          this.renderModal();
          return;
        }

        if (this.mode === "forgot_otp") {
          var otpCode = document.getElementById("auth-otp").value.trim();
          var newPassword = document.getElementById("auth-new-password").value;
          await this.callAuthApi("/api/auth/reset-password", {
            email: this.forgotEmailTarget,
            otp: otpCode,
            newPassword: newPassword
          });
          this.isSubmitting = false;
          this.mode = "login";
          this.rememberedEmail = this.forgotEmailTarget;
          this.successMsg = "Đổi mật khẩu thành công! Bạn có thể đăng nhập ngay.";
          this.renderModal();
          return;
        }
      } catch (err) {
        this.isSubmitting = false;
        this.errorMsg = err.message || "Đã xảy ra lỗi, vui lòng thử lại.";
        this.renderModal();
      }
    },

    finishLoginSuccess: function (user, msg) {
      if (this.oauthPollTimer) clearInterval(this.oauthPollTimer);
      this.isSubmitting = false;
      this.waitingOAuthProvider = "";
      this.currentUser = user;
      localStorage.setItem("anyht_current_user", JSON.stringify(user));
      this.syncWithMainApp();
      this.updateAuthWidgets();
      this.closeModal();
      this.showToast("Xin chào, " + user.fullName + "!", msg || "Đăng nhập thành công.", false);
    },

    logout: async function () {
      try {
        await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
      } catch (e) {}
      this.currentUser = null;
      this.closeProfileModal();
      localStorage.removeItem("anyht_current_user");
      this.syncWithMainApp();
      this.updateAuthWidgets();
    },

    renderSocialButtonsHtml: function () {
      return (
        '<div class="space-y-3">' +
          '<button type="button" data-auth-action="real-oauth" data-provider="google" class="w-full py-3.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 active:scale-[0.99] transition flex items-center justify-center gap-3 text-sm font-bold text-slate-800 bg-white">' +
            GOOGLE_SVG + "<span>Tiếp tục với Google</span>" +
          "</button>" +
          '<button type="button" data-auth-action="real-oauth" data-provider="apple" class="w-full py-3.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 active:scale-[0.99] transition flex items-center justify-center gap-3 text-sm font-bold text-slate-800 bg-white">' +
            APPLE_SVG + "<span>Tiếp tục với Apple</span>" +
          "</button>" +
          '<button type="button" data-auth-action="real-oauth" data-provider="facebook" class="w-full py-3.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 active:scale-[0.99] transition flex items-center justify-center gap-3 text-sm font-bold text-slate-800 bg-white">' +
            FACEBOOK_SVG + "<span>Tiếp tục bằng Facebook</span>" +
          "</button>" +
        "</div>" +
        '<div class="flex items-center gap-4 my-6">' +
          '<div class="h-px bg-slate-200 flex-1"></div>' +
          '<span class="text-xs font-medium text-slate-400">hoặc</span>' +
          '<div class="h-px bg-slate-200 flex-1"></div>' +
        "</div>"
      );
    },

    renderModal: function () {
      var ov = this.ensureOverlay();
      var title = "Đăng nhập";
      if (this.mode === "register") title = "Tạo tài khoản";
      else if (this.mode === "forgot_email" || this.mode === "forgot_otp") title = "Khôi phục mật khẩu";

      if (this.waitingOAuthProvider) {
        var pName =
          this.waitingOAuthProvider === "apple"
            ? "Apple"
            : this.waitingOAuthProvider === "facebook"
            ? "Facebook"
            : "Google";
        ov.innerHTML =
          '<div class="w-full max-w-[430px] bg-white rounded-2xl shadow-2xl border border-slate-100 p-8 text-center space-y-5">' +
            '<div class="w-14 h-14 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto text-xl">' +
              '<i class="fa-solid fa-spinner fa-spin"></i>' +
            "</div>" +
            '<div class="space-y-1.5">' +
              '<h3 class="text-lg font-extrabold text-slate-900">Đang xác thực trên máy chủ ' + esc(pName) + "...</h3>" +
              '<p class="text-xs text-slate-500">Vui lòng chọn tài khoản trên cửa sổ ' + esc(pName) + " vừa mở.</p>" +
            "</div>" +
            '<div class="pt-2 flex justify-center gap-3">' +
              '<button type="button" data-auth-action="real-oauth" data-provider="' + esc(this.waitingOAuthProvider) + '" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700">Mở lại cửa sổ</button>' +
              '<button type="button" data-auth-action="back" class="px-4 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50">Hủy</button>' +
            "</div>" +
          "</div>";
        return;
      }

      var alertsHtml = "";
      if (window.App && typeof window.App.isStudyAuthRequiredTab === "function" && window.App.isStudyAuthRequiredTab(window.App.state && window.App.state.activeTab)) {
        alertsHtml +=
          '<div class="mb-4 p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-semibold text-indigo-900 flex items-start gap-2.5">' +
            '<i class="fa-solid fa-cloud-arrow-up text-indigo-600 mt-0.5"></i>' +
            '<span>Đăng nhập tài khoản để vào học và tự động lưu toàn bộ tiến độ bài học, chữ Hán, điểm thi & chuỗi Streak của bạn.</span>' +
          "</div>";
      }
      if (this.errorMsg) {
        alertsHtml +=
          '<div class="mb-4 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-center gap-2">' +
            '<i class="fa-solid fa-circle-exclamation"></i><span>' + esc(this.errorMsg) + "</span>" +
          "</div>";
      }
      if (this.successMsg) {
        alertsHtml +=
          '<div class="mb-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700 flex items-center gap-2">' +
            '<i class="fa-solid fa-circle-check"></i><span>' + esc(this.successMsg) + "</span>" +
          "</div>";
      }

      var bodyHtml = "";
      if (this.mode === "login") {
        bodyHtml =
          this.renderSocialButtonsHtml() +
          '<form id="anyht-auth-form" class="space-y-5">' +
            "<div>" +
              '<label for="auth-email" class="block text-xs font-bold text-slate-800 mb-2">Địa chỉ email của bạn</label>' +
              '<input id="auth-email" type="email" required value="' + esc(this.rememberedEmail) + '" placeholder="Địa chỉ email của bạn" class="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 bg-white" />' +
            "</div>" +
            "<div>" +
              '<label for="auth-password" class="block text-xs font-bold text-slate-800 mb-2">Mật khẩu</label>' +
              '<div class="relative">' +
                '<input id="auth-password" type="password" required placeholder="Mật khẩu" class="w-full pl-4 pr-11 py-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 bg-white" />' +
                '<button type="button" data-auth-action="toggle-eye" data-input-id="auth-password" class="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"><i class="fa-regular fa-eye text-base"></i></button>' +
              "</div>" +
            "</div>" +
            '<div class="flex items-center justify-between pt-0.5">' +
              '<label class="inline-flex items-center gap-2.5 cursor-pointer select-none">' +
                '<input id="auth-remember" type="checkbox" ' + (this.rememberedEmail ? "checked" : "") + ' class="w-4 h-4 rounded border-2 border-slate-800 accent-slate-900 cursor-pointer" />' +
                '<span class="text-xs font-bold text-slate-800">Ghi nhớ tôi</span>' +
              "</label>" +
              '<button type="button" data-auth-action="switch-mode" data-target-mode="forgot_email" class="text-xs font-medium text-slate-500 hover:text-slate-900 underline underline-offset-4">Quên mật khẩu?</button>' +
            "</div>" +
            '<div class="pt-2"><button id="auth-submit-btn" type="submit" disabled class="w-full py-3.5 rounded-xl bg-[#f1f3f5] text-[#adb5bd] text-sm font-bold transition cursor-not-allowed">Đăng nhập</button></div>' +
            '<p class="text-center text-xs text-slate-500 pt-2">Chưa có tài khoản? <button type="button" data-auth-action="switch-mode" data-target-mode="register" class="font-bold text-indigo-600 hover:underline">Đăng ký ngay</button></p>' +
          "</form>";
      } else if (this.mode === "register") {
        bodyHtml =
          this.renderSocialButtonsHtml() +
          '<form id="anyht-auth-form" class="space-y-4">' +
            '<div><label for="auth-fullname" class="block text-xs font-bold text-slate-800 mb-1.5">Họ và tên của bạn</label><input id="auth-fullname" type="text" required placeholder="Nhập họ và tên của bạn" class="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-slate-900 bg-white" /></div>' +
            '<div><label for="auth-email" class="block text-xs font-bold text-slate-800 mb-1.5">Địa chỉ email</label><input id="auth-email" type="email" required placeholder="tenban@gmail.com" class="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-slate-900 bg-white" /></div>' +
            '<div><label for="auth-password" class="block text-xs font-bold text-slate-800 mb-1.5">Mật khẩu</label><div class="relative"><input id="auth-password" type="password" required placeholder="Tối thiểu 6 ký tự" class="w-full pl-4 pr-11 py-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-slate-900 bg-white" /><button type="button" data-auth-action="toggle-eye" data-input-id="auth-password" class="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"><i class="fa-regular fa-eye text-base"></i></button></div></div>' +
            '<div><label for="auth-confirm-password" class="block text-xs font-bold text-slate-800 mb-1.5">Xác nhận mật khẩu</label><div class="relative"><input id="auth-confirm-password" type="password" required placeholder="Nhập lại mật khẩu" class="w-full pl-4 pr-11 py-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-slate-900 bg-white" /><button type="button" data-auth-action="toggle-eye" data-input-id="auth-confirm-password" class="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"><i class="fa-regular fa-eye text-base"></i></button></div></div>' +
            '<div class="pt-2"><button id="auth-submit-btn" type="submit" disabled class="w-full py-3.5 rounded-xl bg-[#f1f3f5] text-[#adb5bd] text-sm font-bold transition cursor-not-allowed">Tạo tài khoản</button></div>' +
            '<p class="text-center text-xs text-slate-500 pt-1">Đã có tài khoản? <button type="button" data-auth-action="switch-mode" data-target-mode="login" class="font-bold text-indigo-600 hover:underline">Đăng nhập</button></p>' +
          "</form>";
      } else if (this.mode === "forgot_email") {
        bodyHtml =
          '<p class="text-xs text-slate-500 mb-5 leading-relaxed">Nhập địa chỉ email đã đăng ký để nhận mã xác thực OTP gồm 6 chữ số:</p>' +
          '<form id="anyht-auth-form" class="space-y-4">' +
            '<div><label for="auth-email" class="block text-xs font-bold text-slate-800 mb-2">Địa chỉ email của bạn</label><input id="auth-email" type="email" required placeholder="tenban@gmail.com" class="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-slate-900 bg-white" /></div>' +
            '<div class="pt-2"><button id="auth-submit-btn" type="submit" disabled class="w-full py-3.5 rounded-xl bg-[#f1f3f5] text-[#adb5bd] text-sm font-bold transition cursor-not-allowed">Gửi mã xác thực OTP</button></div>' +
          "</form>";
      } else if (this.mode === "forgot_otp") {
        bodyHtml =
          '<form id="anyht-auth-form" class="space-y-4">' +
            '<div><label for="auth-otp" class="block text-xs font-bold text-slate-800 mb-2">Mã xác thực OTP (6 chữ số)</label><input id="auth-otp" type="text" maxlength="6" required placeholder="Nhập 6 chữ số" class="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-center tracking-[0.35em] font-mono text-base font-extrabold text-indigo-700 focus:outline-none focus:border-indigo-600 bg-slate-50" /></div>' +
            '<div><label for="auth-new-password" class="block text-xs font-bold text-slate-800 mb-2">Mật khẩu mới</label><div class="relative"><input id="auth-new-password" type="password" required placeholder="Tối thiểu 6 ký tự" class="w-full pl-4 pr-11 py-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-slate-900 bg-white" /><button type="button" data-auth-action="toggle-eye" data-input-id="auth-new-password" class="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"><i class="fa-regular fa-eye text-base"></i></button></div></div>' +
            '<div class="pt-2"><button id="auth-submit-btn" type="submit" disabled class="w-full py-3.5 rounded-xl bg-[#f1f3f5] text-[#adb5bd] text-sm font-bold transition cursor-not-allowed">Xác nhận & Đổi mật khẩu</button></div>' +
          "</form>";
      }

      ov.innerHTML =
        '<div class="w-full max-w-[470px] bg-white rounded-2xl shadow-2xl border border-slate-100 p-6 sm:p-8 my-auto max-h-[92vh] overflow-y-auto">' +
          '<div class="flex items-center justify-between mb-7">' +
            '<div class="flex items-center gap-3.5">' +
              '<button type="button" data-auth-action="back" class="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-800 transition" title="Quay lại"><i class="fa-solid fa-arrow-left text-base"></i></button>' +
              '<h2 class="text-xl font-bold text-slate-900 tracking-tight">' + esc(title) + "</h2>" +
            "</div>" +
            (this.mode === "login" || this.mode === "register"
              ? '<button type="button" data-auth-action="switch-mode" data-target-mode="' + (this.mode === "login" ? "register" : "login") + '" class="text-xs font-bold text-slate-600 hover:text-indigo-600 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-50 transition">' + (this.mode === "login" ? "Đăng ký" : "Đăng nhập") + "</button>"
              : "") +
          "</div>" +
          alertsHtml +
          bodyHtml +
        "</div>";

      this.refreshSubmitButtonState();
    }
  };

  window.AuthSystem = AuthSystem;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { AuthSystem.init(); });
  } else {
    AuthSystem.init();
  }
})();