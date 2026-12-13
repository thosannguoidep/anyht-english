const fs = require("fs");
const path = require("path");

const rootDir = __dirname;
const frontendDir = path.join(rootDir, "frontend");
const backendDir = path.join(rootDir, "backend");
const adminUiDir = path.join(backendDir, "admin-ui");

fs.mkdirSync(frontendDir, { recursive: true });
fs.mkdirSync(adminUiDir, { recursive: true });

// 1. CẬP NHẬT FRONTEND: Xóa sạch nút Admin công khai, chỉ giữ phím tắt ngầm Ctrl + Shift + A
const feIndex = path.join(frontendDir, "index.html");
if (fs.existsSync(feIndex)) {
  let html = fs.readFileSync(feIndex, "utf8");

  // Gỡ nút công khai mở trang Back-end trước đó
  html = html.replace(
    /window\.addEventListener\('DOMContentLoaded',\s*function\s*\(\)\s*\{\s*if\s*\(document\.getElementById\('open-backend-ui-btn'\)\)[\s\S]*?\}\);/g,
    `// Phím tắt ngầm dành riêng cho Admin: Nhấn Ctrl + Shift + A để mở cổng đăng nhập bí mật
    window.addEventListener('keydown', function (e) {
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        window.location.href = '/anyht-gate';
      }
    });`
  );

  fs.writeFileSync(feIndex, html, "utf8");
  console.log("✅ Đã gỡ nút Admin khỏi frontend/index.html (người dùng thường không còn thấy).");
}

// 2. TẠO TRANG CỔNG ĐĂNG NHẬP ADMIN BÍ MẬT (backend/admin-ui/login.html)
const loginHtml = String.raw`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Xác Thực Quản Trị Viên — AnyhtEnglish</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex items-center justify-center p-4 font-sans">
  <div class="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-7 shadow-2xl space-y-6">
    <div class="text-center space-y-2">
      <div class="w-14 h-14 mx-auto rounded-2xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 text-2xl">
        <i class="fa-solid fa-shield-halved"></i>
      </div>
      <h1 class="text-lg font-extrabold text-white tracking-wide">CỔNG XÁC THỰC QUẢN TRỊ</h1>
      <p class="text-xs text-slate-400">Khu vực giới hạn — Chỉ dành cho Quản trị viên hệ thống</p>
    </div>

    <div id="error-box" class="hidden p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-xs text-rose-300 font-medium"></div>

    <form id="admin-login-form" class="space-y-4">
      <div class="space-y-1.5">
        <label class="block text-xs font-bold text-slate-300">Tài khoản Quản trị</label>
        <div class="relative">
          <i class="fa-solid fa-user-shield absolute left-3.5 top-3 text-slate-500 text-xs"></i>
          <input
            type="text"
            id="username"
            required
            autocomplete="username"
            placeholder="Nhập tài khoản admin..."
            class="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-indigo-500 focus:outline-none text-xs text-white"
          />
        </div>
      </div>

      <div class="space-y-1.5">
        <label class="block text-xs font-bold text-slate-300">Mật khẩu Bảo mật</label>
        <div class="relative">
          <i class="fa-solid fa-key absolute left-3.5 top-3 text-slate-500 text-xs"></i>
          <input
            type="password"
            id="password"
            required
            autocomplete="current-password"
            placeholder="••••••••••••"
            class="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-indigo-500 focus:outline-none text-xs text-white"
          />
        </div>
      </div>

      <button
        type="submit"
        id="submit-btn"
        class="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold tracking-wide transition shadow-lg flex items-center justify-center gap-2"
      >
        <i class="fa-solid fa-right-to-bracket"></i> Xác Thực & Mở Trang Admin
      </button>
    </form>

    <div class="pt-3 border-t border-slate-800 text-center">
      <a href="/" class="text-xs text-slate-500 hover:text-slate-300 transition">
        &larr; Quay về trang Học viên
      </a>
    </div>
  </div>

  <script>
    document.getElementById("admin-login-form").addEventListener("submit", async function (e) {
      e.preventDefault();
      var errBox = document.getElementById("error-box");
      var btn = document.getElementById("submit-btn");
      errBox.classList.add("hidden");
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang kiểm tra...';

      try {
        var res = await fetch("/api/admin/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({
            username: document.getElementById("username").value.trim(),
            password: document.getElementById("password").value
          })
        });
        var data = await res.json();
        if (res.ok && data.success) {
          window.location.href = "/admin";
          return;
        }
        errBox.textContent = data.message || "Tài khoản hoặc mật khẩu không chính xác.";
        errBox.classList.remove("hidden");
      } catch (err) {
        errBox.textContent = "Không thể kết nối tới máy chủ xác thực.";
        errBox.classList.remove("hidden");
      } finally {
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> Xác Thực & Mở Trang Admin';
      }
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(adminUiDir, "login.html"), loginHtml, "utf8");
console.log("✅ Đã tạo cổng đăng nhập Admin bí mật: backend/admin-ui/login.html");

// 3. CẬP NHẬT TRANG ADMIN (backend/admin-ui/admin.html) — Bắt buộc xác thực Server + Có nút Đăng xuất
const adminHtml = String.raw`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Back-end Admin CMS — AnyhtEnglish</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen font-sans">

  <!-- Màn hình khóa mặc định cho tới khi Server xác nhận Cookie Admin hợp lệ -->
  <div id="auth-guard-screen" class="min-h-screen flex items-center justify-center p-6 text-center">
    <div class="space-y-3">
      <i class="fa-solid fa-lock text-3xl text-indigo-400"></i>
      <p id="auth-guard-msg" class="text-sm font-bold text-slate-300">Đang kiểm tra phiên Quản trị viên...</p>
    </div>
  </div>

  <!-- Giao diện Admin thực sự (Chỉ hiển thị khi đã xác thực qua Server) -->
  <div id="admin-protected-app" class="hidden min-h-screen flex flex-col lg:flex-row">
    <aside class="w-full lg:w-64 bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-800 p-5 flex flex-col justify-between shrink-0">
      <div class="space-y-6">
        <div class="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div class="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-lg">
            <i class="fa-solid fa-user-shield"></i>
          </div>
          <div>
            <h1 class="font-extrabold text-sm text-white tracking-wide">BACK-END ADMIN</h1>
            <span id="admin-user-badge" class="text-[11px] font-mono text-emerald-400">● Đã bảo mật</span>
          </div>
        </div>

        <nav class="space-y-1.5">
          <button onclick="AdminApp.switchTab('dashboard')" data-tab="dashboard" class="admin-tab w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 bg-indigo-600 text-white transition">
            <i class="fa-solid fa-chart-pie w-4"></i> Tổng quan Hệ thống
          </button>
          <button onclick="AdminApp.switchTab('cms')" data-tab="cms" class="admin-tab w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 text-slate-400 hover:bg-slate-800 hover:text-white transition">
            <i class="fa-solid fa-database w-4"></i> Quản lý Học liệu (Units)
          </button>
          <button onclick="AdminApp.switchTab('scores')" data-tab="scores" class="admin-tab w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 text-slate-400 hover:bg-slate-800 hover:text-white transition">
            <i class="fa-solid fa-ranking-star w-4"></i> Điểm thi Học viên
          </button>
          <button onclick="AdminApp.switchTab('api')" data-tab="api" class="admin-tab w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 text-slate-400 hover:bg-slate-800 hover:text-white transition">
            <i class="fa-solid fa-plug-circle-bolt w-4"></i> Kiểm thử REST API
          </button>
        </nav>
      </div>

      <div class="pt-6 border-t border-slate-800 mt-6 space-y-2.5">
        <a href="/" class="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center gap-2 transition">
          <i class="fa-solid fa-graduation-cap"></i> Xem Trang Học Viên
        </a>
        <button onclick="AdminApp.logout()" class="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-md transition">
          <i class="fa-solid fa-power-off"></i> Đăng Xuất & Khóa Admin
        </button>
      </div>
    </aside>

    <main class="flex-1 p-6 lg:p-8 overflow-y-auto space-y-6">
      <header class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 class="text-xl font-extrabold text-white">Quản Trị Hệ Thống Back-end</h2>
          <p class="text-xs text-slate-400 mt-0.5">Phiên làm việc được bảo vệ bằng HttpOnly Signed Cookie — Người dùng thường bị chặn 404</p>
        </div>
        <button onclick="AdminApp.loadProtectedData()" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-200 transition self-start sm:self-auto">
          <i class="fa-solid fa-rotate mr-1"></i> Làm mới dữ liệu
        </button>
      </header>

      <div id="admin-content"></div>
    </main>
  </div>

  <script>
    var AdminApp = {
      activeTab: "dashboard",
      selectedUnit: "unit1",
      selectedCategory: "vocabulary",
      searchQuery: "",
      units: {},
      apiResponseText: "// Bấm vào một nút GET /api/... phía trên để xem dữ liệu JSON phản hồi từ Server",

      init: async function () {
        try {
          var verifyRes = await fetch("/api/admin/me", { credentials: "same-origin" });
          if (!verifyRes.ok) throw new Error("Unauthorized");
          var me = await verifyRes.json();

          document.getElementById("auth-guard-screen").classList.add("hidden");
          document.getElementById("admin-protected-app").classList.remove("hidden");
          document.getElementById("admin-user-badge").textContent = "● Admin: " + me.username;

          await this.loadProtectedData();
        } catch (err) {
          document.getElementById("auth-guard-msg").innerHTML =
            '<span class="text-rose-400 font-extrabold">403 — Từ chối truy cập!</span><br/>' +
            '<span class="text-xs text-slate-400">Trang quản trị không cho phép mở trực tiếp hoặc truy cập trái phép.</span>';
        }
      },

      loadProtectedData: async function () {
        var res = await fetch("/api/admin/units", { credentials: "same-origin" });
        if (res.status === 401 || res.status === 404) {
          window.location.href = "/";
          return;
        }
        var data = await res.json();
        if (data && data.units) this.units = data.units;
        this.render();
      },

      logout: async function () {
        await fetch("/api/admin/logout", { method: "POST", credentials: "same-origin" });
        window.location.href = "/";
      },

      switchTab: function (tab) {
        this.activeTab = tab;
        document.querySelectorAll(".admin-tab").forEach(function (btn) {
          var active = btn.dataset.tab === tab;
          btn.className = "admin-tab w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition " +
            (active ? "bg-indigo-600 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white");
        });
        this.render();
      },

      getBestScores: function () {
        try { return JSON.parse(localStorage.getItem("anyht_esp_unit_best_scores") || "{}"); }
        catch (e) { return {}; }
      },

      clearScores: function () {
        localStorage.removeItem("anyht_esp_unit_best_scores");
        this.render();
      },

      runApiTest: async function (endpoint) {
        var t0 = performance.now();
        try {
          var res = await fetch(endpoint, { credentials: "same-origin" });
          var json = await res.json();
          var ms = Math.round(performance.now() - t0);
          this.apiResponseText = "// HTTP " + res.status + " (" + ms + "ms) — GET " + endpoint + "\n" + JSON.stringify(json, null, 2);
        } catch (err) {
          this.apiResponseText = "// Lỗi gọi API: " + err.message;
        }
        this.render();
      },

      exportJson: function (unitId) {
        var blob = new Blob([JSON.stringify(this.units[unitId], null, 2)], { type: "application/json" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = unitId + "-data.json";
        a.click();
      },

      render: function () {
        var el = document.getElementById("admin-content");
        var list = Object.values(this.units);
        var totalVocab = list.reduce(function (s, u) { return s + ((u && u.vocabulary && u.vocabulary.length) || 0); }, 0);
        var totalMcq = list.reduce(function (s, u) { return s + ((u && u.mcqs && u.mcqs.length) || 0); }, 0);
        var totalMatch = list.reduce(function (s, u) { return s + ((u && u.matching && u.matching.length) || 0); }, 0);
        var totalTrans = list.reduce(function (s, u) { return s + ((u && u.translations && u.translations.length) || 0); }, 0);
        var self = this;

        if (this.activeTab === "dashboard") {
          var rowsHtml = list.map(function (u) {
            return '<tr class="hover:bg-slate-800/40">' +
              '<td class="p-3.5 font-mono font-bold text-indigo-400">' + u.id + '</td>' +
              '<td class="p-3.5 font-bold text-white">' + u.title + '</td>' +
              '<td class="p-3.5">' + ((u.vocabulary || []).length) + '</td>' +
              '<td class="p-3.5">' + ((u.mcqs || []).length) + '</td>' +
              '<td class="p-3.5">' + ((u.matching || []).length) + '</td>' +
              '<td class="p-3.5">' + ((u.translations || []).length) + '</td>' +
              '<td class="p-3.5"><button onclick="AdminApp.selectedUnit=\'' + u.id + '\'; AdminApp.switchTab(\'cms\')" class="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition">Xem dữ liệu</button></td>' +
            '</tr>';
          }).join("");

          el.innerHTML =
            '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">' +
              '<div class="p-5 rounded-2xl bg-slate-900 border border-slate-800"><span class="text-xs text-slate-400">Tổng Từ Vựng CNTT</span><p class="text-2xl font-black text-indigo-400 mt-1">' + totalVocab + ' từ</p></div>' +
              '<div class="p-5 rounded-2xl bg-slate-900 border border-slate-800"><span class="text-xs text-slate-400">Câu Hỏi Trắc Nghiệm</span><p class="text-2xl font-black text-emerald-400 mt-1">' + totalMcq + ' câu</p></div>' +
              '<div class="p-5 rounded-2xl bg-slate-900 border border-slate-800"><span class="text-xs text-slate-400">Cặp Nối Thuật Ngữ</span><p class="text-2xl font-black text-amber-400 mt-1">' + totalMatch + ' câu</p></div>' +
              '<div class="p-5 rounded-2xl bg-slate-900 border border-slate-800"><span class="text-xs text-slate-400">Câu Dịch Học Thuật</span><p class="text-2xl font-black text-cyan-400 mt-1">' + totalTrans + ' câu</p></div>' +
            '</div>' +
            '<div class="mt-6 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">' +
              '<div class="p-4 border-b border-slate-800 flex items-center justify-between"><h3 class="text-sm font-extrabold text-white">Dữ Liệu Học Phần Hiện Có</h3><span class="text-xs font-mono text-slate-400">' + list.length + ' Units</span></div>' +
              '<div class="overflow-x-auto"><table class="w-full text-left text-xs"><thead class="bg-slate-950/60 text-slate-400 uppercase"><tr><th class="p-3.5">Mã</th><th class="p-3.5">Tên Unit</th><th class="p-3.5">Từ vựng</th><th class="p-3.5">MCQ</th><th class="p-3.5">Matching</th><th class="p-3.5">Dịch thuật</th><th class="p-3.5">Quản lý</th></tr></thead><tbody class="divide-y divide-slate-800">' + rowsHtml + '</tbody></table></div>' +
            '</div>';
          return;
        }

        if (this.activeTab === "cms") {
          var cur = this.units[this.selectedUnit] || list[0];
          var items = (cur[this.selectedCategory] || []).filter(function (x) {
            return JSON.stringify(x).toLowerCase().indexOf(self.searchQuery.toLowerCase()) !== -1;
          });

          var unitOpts = list.map(function (u) {
            return '<option value="' + u.id + '" ' + (u.id === self.selectedUnit ? 'selected' : '') + '>' + u.title + '</option>';
          }).join("");

          var itemsHtml = items.map(function (item, idx) {
            var inner = "";
            if (self.selectedCategory === "vocabulary") {
              inner = '<p class="font-bold text-indigo-400">' + (item.id || idx + 1) + '. ' + item.word + ' <span class="font-mono text-slate-400">' + (item.ipa || '') + '</span></p><p class="text-slate-200">' + item.meaning + '</p>';
            } else if (self.selectedCategory === "mcqs") {
              inner = '<p class="font-bold text-white">' + item.q + '</p><p class="text-slate-400">' + (item.options || []).join(" | ") + '</p><p class="text-emerald-400">Đáp án đúng: ' + ((item.options || [])[item.correct] || '') + '</p>';
            } else if (self.selectedCategory === "matching") {
              inner = '<p class="font-bold text-amber-300">' + item.term + ' -> [' + item.correctLetter + ']</p><p class="text-slate-300">' + item.definition + '</p>';
            } else {
              inner = '<p class="font-bold text-cyan-300">' + item.source + '</p><p class="text-emerald-300">Bản dịch mẫu: ' + item.modelAnswer + '</p>';
            }
            return '<div class="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs space-y-1">' + inner + '</div>';
          }).join("") || '<p class="text-xs text-slate-500 py-4 text-center">Không có dữ liệu.</p>';

          el.innerHTML =
            '<div class="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">' +
              '<div class="flex flex-wrap items-center justify-between gap-3">' +
                '<div class="flex flex-wrap gap-2">' +
                  '<select onchange="AdminApp.selectedUnit=this.value; AdminApp.render()" class="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-bold text-white">' + unitOpts + '</select>' +
                  '<select onchange="AdminApp.selectedCategory=this.value; AdminApp.render()" class="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-bold text-white">' +
                    '<option value="vocabulary" ' + (this.selectedCategory === "vocabulary" ? "selected" : "") + '>Từ vựng (vocab.js)</option>' +
                    '<option value="mcqs" ' + (this.selectedCategory === "mcqs" ? "selected" : "") + '>Trắc nghiệm (MCQ)</option>' +
                    '<option value="matching" ' + (this.selectedCategory === "matching" ? "selected" : "") + '>Nối từ (Matching)</option>' +
                    '<option value="translations" ' + (this.selectedCategory === "translations" ? "selected" : "") + '>Dịch câu (Translation)</option>' +
                  '</select>' +
                  '<input type="text" value="' + this.searchQuery + '" oninput="AdminApp.searchQuery=this.value; AdminApp.render()" placeholder="Tìm từ khóa..." class="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white w-52" />' +
                '</div>' +
                '<button onclick="AdminApp.exportJson(\'' + cur.id + '\')" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold transition"><i class="fa-solid fa-download mr-1"></i> Xuất JSON</button>' +
              '</div>' +
              '<div class="space-y-2 max-h-[520px] overflow-y-auto pr-1">' + itemsHtml + '</div>' +
            '</div>';
          return;
        }

        if (this.activeTab === "scores") {
          var scores = this.getBestScores();
          var cards = list.map(function (u) {
            var sc = scores[u.id];
            return '<div class="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">' +
              '<div><p class="text-xs font-bold text-white">' + u.title + '</p><span class="text-[11px] font-mono text-slate-500">' + u.id + '</span></div>' +
              '<span class="text-lg font-black ' + (sc >= 80 ? 'text-emerald-400' : 'text-amber-400') + '">' + (sc !== undefined ? sc + '%' : 'Chưa thi') + '</span>' +
            '</div>';
          }).join("");

          el.innerHTML =
            '<div class="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">' +
              '<div class="flex items-center justify-between"><h3 class="text-sm font-extrabold text-white">Điểm Thi Cao Nhất Theo Từng Unit</h3><button onclick="AdminApp.clearScores()" class="px-3.5 py-2 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 text-xs font-bold transition"><i class="fa-solid fa-trash mr-1"></i> Xóa lịch sử điểm</button></div>' +
              '<div class="grid grid-cols-1 md:grid-cols-3 gap-4">' + cards + '</div>' +
            '</div>';
          return;
        }

        if (this.activeTab === "api") {
          var eps = ["/api/health", "/api/admin/me", "/api/admin/units", "/api/units/unit1"];
          var btns = eps.map(function (ep) {
            return '<button onclick="AdminApp.runApiTest(\'' + ep + '\')" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-indigo-600 text-xs font-mono font-bold text-cyan-300 hover:text-white border border-slate-700 transition">GET ' + ep + '</button>';
          }).join("");

          el.innerHTML =
            '<div class="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">' +
              '<h3 class="text-sm font-extrabold text-white">Kiểm Thử REST API Đã Bảo Mật</h3>' +
              '<div class="flex flex-wrap gap-2">' + btns + '</div>' +
              '<pre class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto max-h-[440px]">' + this.apiResponseText + '</pre>' +
            '</div>';
        }
      }
    };

    window.addEventListener("DOMContentLoaded", function () { AdminApp.init(); });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(adminUiDir, "admin.html"), adminHtml, "utf8");
console.log("✅ Đã khóa xác thực giao diện: backend/admin-ui/admin.html");

// 4. NÂNG CẤP MÁY CHỦ BẢO MẬT (backend/server.cjs) — Stealth 404 + Signed HttpOnly Cookie + Rate Limit
const serverCjs = String.raw`const http = require("http");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");
const { exec } = require("child_process");

// ============================================================================
// CẤU HÌNH BẢO MẬT ADMIN (BẠN CÓ THỂ ĐỔI TÀI KHOẢN & MẬT KHẨU TẠI ĐÂY)
// ============================================================================
const ADMIN_USERNAME = process.env.ADMIN_USER || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASS || "Anyht@2026";
const SECRET_LOGIN_PATH = process.env.ADMIN_GATE || "/anyht-gate";
const SESSION_TTL_MS = 4 * 60 * 60 * 1000; // Phiên Admin tự hết hạn sau 4 giờ

// Mã hóa mật khẩu trong RAM bằng thuật toán scrypt + Khóa ký phiên 256-bit ngẫu nhiên
const PASSWORD_SALT = crypto.randomBytes(16);
const ADMIN_PASSWORD_HASH = crypto.scryptSync(ADMIN_PASSWORD, PASSWORD_SALT, 64);
const SESSION_SECRET = crypto.randomBytes(32);

const activeAdminSessions = new Map(); // token -> { username, expiresAt }
const loginAttempts = new Map();       // ip -> { count, lockedUntil }

let currentPort = Number(process.env.PORT) || 5000;
const FRONTEND_DIR = path.join(__dirname, "..", "frontend");
const ADMIN_UI_DIR = path.join(__dirname, "admin-ui");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".cjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function signToken(token) {
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(token).digest("hex");
  return token + "." + sig;
}

function verifySignedCookie(rawCookieValue) {
  if (!rawCookieValue || rawCookieValue.indexOf(".") === -1) return null;
  const parts = rawCookieValue.split(".");
  if (parts.length !== 2) return null;
  const [token, sig] = parts;

  const expectedSig = crypto.createHmac("sha256", SESSION_SECRET).update(token).digest("hex");
  const sigBuf = Buffer.from(sig, "utf8");
  const expBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  const session = activeAdminSessions.get(token);
  if (!session) return null;
  if (Date.now() > session.expiresAt) {
    activeAdminSessions.delete(token);
    return null;
  }
  return { token, username: session.username };
}

function parseCookies(req) {
  const list = {};
  const cookieHeader = req.headers.cookie;
  if (!cookieHeader) return list;
  cookieHeader.split(";").forEach(function (cookie) {
    const idx = cookie.indexOf("=");
    if (idx > -1) {
      const key = cookie.slice(0, idx).trim();
      const val = decodeURIComponent(cookie.slice(idx + 1).trim());
      list[key] = val;
    }
  });
  return list;
}

function getAuthenticatedAdmin(req) {
  const cookies = parseCookies(req);
  return verifySignedCookie(cookies["anyht_admin_sid"]);
}

// Trả về trang 404 giống hệt trang không tồn tại để ẩn giấu hoàn toàn sự tồn tại của /admin
function sendStealth404(res) {
  res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
  res.end(
    '<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>404 Not Found</title></head>' +
    '<body style="font-family:sans-serif;background:#f8fafc;color:#334155;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;">' +
    '<div style="text-align:center;"><h1 style="font-size:48px;margin:0;color:#0f172a;">404</h1>' +
    '<p style="margin:8px 0 20px;">Trang bạn tìm kiếm không tồn tại trên hệ thống.</p>' +
    '<a href="/" style="color:#2563eb;text-decoration:none;font-weight:bold;">&larr; Quay về trang chủ</a></div></body></html>'
  );
}

function sendJson(res, code, data, extraHeaders = {}) {
  res.writeHead(code, Object.assign({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  }, extraHeaders));
  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  return new Promise(function (resolve, reject) {
    let raw = "";
    req.on("data", function (chunk) {
      raw += chunk;
      if (raw.length > 32 * 1024) {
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

function loadEspUnitsFromFiles() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);

  const files = [
    "unit01/vocab.js", "unit01/practice.js", "unit01/translation.js", "unit01/index.js",
    "unit02/vocab.js", "unit02/practice.js", "unit02/translation.js", "unit02/index.js",
    "unit03/vocab.js", "unit03/practice.js", "unit03/translation.js", "unit03/index.js"
  ];

  files.forEach(function (rel) {
    const fullPath = path.join(FRONTEND_DIR, "src", "data", "itEsp", rel);
    if (fs.existsSync(fullPath)) {
      try { vm.runInContext(fs.readFileSync(fullPath, "utf8"), sandbox); } catch (e) {}
    }
  });

  return {
    unit1: sandbox.window.Unit1Data || { id: "unit1", title: "Unit 1: Working in IT", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit2: sandbox.window.Unit2Data || { id: "unit2", title: "Unit 2: IT Systems", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit3: sandbox.window.Unit3Data || { id: "unit3", title: "Unit 3: Data Communication", vocabulary: [], mcqs: [], matching: [], translations: [] }
  };
}

function serveFile(res, filePath, noStore = false) {
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    return sendStealth404(res);
  }
  const ext = path.extname(filePath).toLowerCase();
  const headers = { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" };
  if (noStore) headers["Cache-Control"] = "no-store, no-cache, must-revalidate";
  res.writeHead(200, headers);
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async function (req, res) {
  const reqUrl = new URL(req.url, "http://localhost:" + currentPort);
  let pathname = "/";
  try {
    pathname = decodeURIComponent(reqUrl.pathname);
  } catch (e) {
    return sendStealth404(res);
  }

  // 1. CHẶN TUYỆT ĐỐI MỌI TRUY CẬP TRỰC TIẾP VÀO THƯ MỤC /backend/...
  if (pathname.toLowerCase().indexOf("/backend") === 0) {
    return sendStealth404(res);
  }

  // 2. CỔNG ĐĂNG NHẬP BÍ MẬT (/anyht-gate)
  if (pathname === SECRET_LOGIN_PATH && req.method === "GET") {
    const admin = getAuthenticatedAdmin(req);
    if (admin) {
      res.writeHead(302, { Location: "/admin" });
      return res.end();
    }
    return serveFile(res, path.join(ADMIN_UI_DIR, "login.html"), true);
  }

  // 3. API XÁC THỰC ĐĂNG NHẬP ADMIN (CÓ CHỐNG BRUTE-FORCE DÒ MẬT KHẨU)
  if (pathname === "/api/admin/login" && req.method === "POST") {
    const clientIp = req.socket.remoteAddress || "unknown";
    const record = loginAttempts.get(clientIp) || { count: 0, lockedUntil: 0 };

    if (Date.now() < record.lockedUntil) {
      const waitMin = Math.ceil((record.lockedUntil - Date.now()) / 60000);
      return sendJson(res, 429, {
        success: false,
        message: "Nhập sai quá nhiều lần. Vui lòng thử lại sau " + waitMin + " phút."
      });
    }

    try {
      const body = await readJsonBody(req);
      const inputUser = String(body.username || "");
      const inputPass = String(body.password || "");

      const inputPassHash = crypto.scryptSync(inputPass, PASSWORD_SALT, 64);
      const userMatch = inputUser === ADMIN_USERNAME;
      const passMatch = crypto.timingSafeEqual(inputPassHash, ADMIN_PASSWORD_HASH);

      if (!userMatch || !passMatch) {
        record.count += 1;
        if (record.count >= 5) {
          record.lockedUntil = Date.now() + 15 * 60 * 1000;
        }
        loginAttempts.set(clientIp, record);
        return sendJson(res, 401, {
          success: false,
          message: "Sai tài khoản hoặc mật khẩu Quản trị viên! (Còn " + Math.max(0, 5 - record.count) + " lần thử)"
        });
      }

      loginAttempts.delete(clientIp);
      const rawToken = crypto.randomBytes(24).toString("hex");
      activeAdminSessions.set(rawToken, {
        username: ADMIN_USERNAME,
        expiresAt: Date.now() + SESSION_TTL_MS
      });

      const signedVal = encodeURIComponent(signToken(rawToken));
      const isHttps = req.headers["x-forwarded-proto"] === "https";
      const cookieStr = "anyht_admin_sid=" + signedVal + "; HttpOnly; Path=/; Max-Age=14400; SameSite=Strict" + (isHttps ? "; Secure" : "");

      return sendJson(res, 200, { success: true }, { "Set-Cookie": cookieStr });
    } catch (err) {
      return sendJson(res, 400, { success: false, message: "Yêu cầu không hợp lệ." });
    }
  }

  // 4. API ĐĂNG XUẤT ADMIN
  if (pathname === "/api/admin/logout" && req.method === "POST") {
    const admin = getAuthenticatedAdmin(req);
    if (admin) activeAdminSessions.delete(admin.token);
    return sendJson(res, 200, { success: true }, {
      "Set-Cookie": "anyht_admin_sid=; HttpOnly; Path=/; Max-Age=0; SameSite=Strict"
    });
  }

  // 5. BẢO VỆ TOÀN BỘ API QUẢN TRỊ (/api/admin/*) & TRANG (/admin) BẰNG STEALTH 404
  if (pathname.indexOf("/api/admin/") === 0) {
    const admin = getAuthenticatedAdmin(req);
    if (!admin) return sendStealth404(res);

    if (pathname === "/api/admin/me") {
      return sendJson(res, 200, { authenticated: true, username: admin.username });
    }
    if (pathname === "/api/admin/units") {
      return sendJson(res, 200, { success: true, units: loadEspUnitsFromFiles() });
    }
    return sendStealth404(res);
  }

  if (pathname === "/admin" || pathname === "/admin/") {
    const admin = getAuthenticatedAdmin(req);
    // Nếu người dùng thường chưa đăng nhập -> Trả về 404 Not Found (Tàng hình!)
    if (!admin) return sendStealth404(res);
    return serveFile(res, path.join(ADMIN_UI_DIR, "admin.html"), true);
  }

  // 6. CÁC API BÀI HỌC CÔNG KHAI CHO HỌC VIÊN
  if (pathname === "/api/health") {
    return sendJson(res, 200, { status: "OK", port: currentPort });
  }
  if (pathname.indexOf("/api/units/") === 0) {
    const id = pathname.split("/")[3];
    const units = loadEspUnitsFromFiles();
    if (!units[id]) return sendJson(res, 404, { success: false, message: "Not found" });
    return sendJson(res, 200, { success: true, unit: units[id] });
  }

  // 7. PHỤC VỤ TỆP TĨNH FRONTEND AN TOÀN (CHỐNG LỖ HỔNG PATH TRAVERSAL ../ )
  const relPath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const safeFrontendPath = path.resolve(FRONTEND_DIR, relPath);
  if (safeFrontendPath !== FRONTEND_DIR && safeFrontendPath.indexOf(FRONTEND_DIR + path.sep) !== 0) {
    return sendStealth404(res);
  }

  return serveFile(res, safeFrontendPath);
});

server.on("listening", function () {
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : currentPort;
  const base = "http://localhost:" + port;
  console.log("=================================================================");
  console.log("🛡️  HỆ THỐNG ĐÃ BẬT CHẾ ĐỘ BẢO VỆ ADMIN (STEALTH 404)!");
  console.log("🎨 Trang Học viên (Công khai)  : " + base);
  console.log("🔑 Cổng đăng nhập Admin bí mật : " + base + SECRET_LOGIN_PATH);
  console.log("👤 Tài khoản mặc định          : " + ADMIN_USERNAME + " | Mật khẩu: " + ADMIN_PASSWORD);
  console.log("💡 Mẹo: Tại trang Học viên, nhấn Ctrl + Shift + A để mở cổng Admin");
  console.log("=================================================================");

  if (process.argv.includes("--open") && process.platform === "win32") {
    exec('cmd /c start "" "' + base + '"');
  }
});

server.on("error", function (err) {
  if (err.code === "EADDRINUSE") {
    console.error("❌ Cổng " + currentPort + " đang có Server cũ chạy! Hãy nhấn Ctrl + C ở Terminal cũ trước rồi chạy lại.");
    process.exit(1);
  } else {
    console.error("❌ Lỗi Server:", err);
  }
});

server.listen(currentPort);
`;

fs.writeFileSync(path.join(backendDir, "server.cjs"), serverCjs, "utf8");
console.log("✅ Đã nâng cấp bảo mật cho máy chủ: backend/server.cjs");
console.log("🎉 Hoàn tất thiết lập khóa Admin! Hãy khởi động lại Server theo Bước 2.");