const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

// Tự động xác định đúng thư mục gốc dự án
let rootDir = __dirname;
if (["backend", "frontend"].includes(path.basename(rootDir).toLowerCase())) {
  rootDir = path.dirname(rootDir);
}

const frontendDir = path.join(rootDir, "frontend");
const backendDir = path.join(rootDir, "backend");
const adminUiDir = path.join(backendDir, "admin-ui");

fs.mkdirSync(frontendDir, { recursive: true });
fs.mkdirSync(adminUiDir, { recursive: true });

// 1. Chuyển các tệp giao diện học viên sang thư mục frontend/
const itemsToMove = [
  "index.html",
  "src",
  "gif",
  "assets",
  "images",
  "audio",
  "css",
  "styles.css",
  "style.css",
  "app.js",
  "main.js"
];

itemsToMove.forEach(function (item) {
  const oldPath = path.join(rootDir, item);
  const newPath = path.join(frontendDir, item);
  if (fs.existsSync(oldPath)) {
    fs.cpSync(oldPath, newPath, { recursive: true, force: true });
    if (fs.existsSync(newPath)) {
      try {
        fs.rmSync(oldPath, { recursive: true, force: true });
        console.log("✅ Đã chuyển sang frontend/: " + item);
      } catch (e) {
        console.log("ℹ️ Đã sao chép sang frontend/: " + item);
      }
    }
  }
});

// 2. Xử lý con trỏ chuột doro.jpg an toàn & gắn nút mở trang Quản trị vào frontend/index.html
const doroCandidates = [
  path.join(frontendDir, "gif", "doro.jpg"),
  path.join(frontendDir, "doro.jpg"),
  path.join(rootDir, "gif", "doro.jpg")
];
const foundDoro = doroCandidates.find(function (p) { return fs.existsSync(p); });
let doroBase64 = "";
if (foundDoro) {
  doroBase64 = "data:image/jpeg;base64," + fs.readFileSync(foundDoro).toString("base64");
}

const feIndex = path.join(frontendDir, "index.html");
if (fs.existsSync(feIndex)) {
  let html = fs.readFileSync(feIndex, "utf8");
  html = html.replace(/<!-- START DORO[\s\S]*?<!-- END DORO[^>]*-->\s*/g, "");
  html = html.replace(/<!-- START FRONTEND BRIDGE -->[\s\S]*?<!-- END FRONTEND BRIDGE -->\s*/g, "");
  html = html.replace(/<style id="doro-custom-cursor">[\s\S]*?<\/style>\s*/g, "");
  html = html.replace(/<style id="doro-gif-cursor-style">[\s\S]*?<\/style>\s*/g, "");
  html = html.replace(/<img id="doro-gif-cursor"[^>]*>\s*/g, "");
  html = html.replace(/<img id="doro-floating-img"[^>]*>\s*/g, "");
  html = html.replace(/<script id="doro-gif-cursor-script">[\s\S]*?<\/script>\s*/g, "");

  const bridgeCode = [
    "  <!-- START FRONTEND BRIDGE -->",
    '  <style id="frontend-clean-ui">',
    '    [data-tab="admin"], [data-tab="backend"], [data-tab="architecture"] { display: none !important; }',
    "  </style>",
    "  <script>",
    '    window.BACKEND_API_URL = window.location.origin.indexOf("http") === 0 ? window.location.origin : "http://localhost:5000";',
    "    (function () {",
    "      var src = " + JSON.stringify(doroBase64 || "./gif/doro.jpg") + ";",
    "      var img = new Image();",
    "      img.onload = function () {",
    "        try {",
    "          var c = document.createElement('canvas');",
    "          c.width = 44; c.height = 44;",
    "          var ctx = c.getContext('2d');",
    "          ctx.drawImage(img, 5, 5, 39, 39);",
    "          var imgData = ctx.getImageData(0, 0, 44, 44);",
    "          var d = imgData.data;",
    "          for (var i = 0; i < d.length; i += 4) {",
    "            if (d[i] > 240 && d[i+1] > 240 && d[i+2] > 240) d[i+3] = 0;",
    "          }",
    "          ctx.putImageData(imgData, 0, 0);",
    "          ctx.fillStyle = '#ff3b82'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.2;",
    "          ctx.beginPath(); ctx.moveTo(1, 1); ctx.lineTo(11, 3); ctx.lineTo(3, 11); ctx.closePath();",
    "          ctx.fill(); ctx.stroke();",
    "          var url = c.toDataURL('image/png');",
    "          var st = document.createElement('style');",
    "          st.id = 'doro-custom-cursor';",
    "          st.textContent = 'html, body, * { cursor: url(\"' + url + '\") 2 2, auto !important; } a, button, select, [role=\"button\"], .cursor-pointer { cursor: url(\"' + url + '\") 2 2, pointer !important; }';",
    "          document.head.appendChild(st);",
    "        } catch (e) {}",
    "      };",
    "      img.src = src;",
    "    })();",
    "    window.addEventListener('DOMContentLoaded', function () {",
    "      if (document.getElementById('open-backend-ui-btn')) return;",
    "      var a = document.createElement('a');",
    "      a.id = 'open-backend-ui-btn';",
    "      var isNodeServer = window.location.port === '5000' || window.location.port === '5001';",
    "      a.href = isNodeServer ? '/admin' : '../backend/admin-ui/admin.html';",
    "      a.target = '_blank';",
    "      a.className = 'fixed bottom-4 right-4 z-50 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-indigo-700 text-white text-xs font-bold shadow-lg border border-slate-700 flex items-center gap-2 transition';",
    "      a.innerHTML = '<i class=\"fa-solid fa-server text-amber-400\"></i><span>Mở Quản Trị Back-end</span>';",
    "      document.body.appendChild(a);",
    "    });",
    "  </script>",
    "  <!-- END FRONTEND BRIDGE -->"
  ].join("\n");

  html = html.includes("</body>")
    ? html.replace("</body>", bridgeCode + "\n</body>")
    : html + "\n" + bridgeCode;

  fs.writeFileSync(feIndex, html, "utf8");
  console.log("✅ Đã cập nhật giao diện Học viên: frontend/index.html");
}

// 3. Tạo giao diện Quản trị Back-end riêng biệt: backend/admin-ui/admin.html
const adminHtml = String.raw`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Back-end Admin CMS — AnyhtEnglish</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col lg:flex-row font-sans">
  <aside class="w-full lg:w-64 bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-800 p-5 flex flex-col justify-between shrink-0">
    <div class="space-y-6">
      <div class="flex items-center gap-3 border-b border-slate-800 pb-4">
        <div class="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-lg">
          <i class="fa-solid fa-server"></i>
        </div>
        <div>
          <h1 class="font-extrabold text-sm text-white tracking-wide">BACK-END ADMIN</h1>
          <span id="server-status-badge" class="text-[11px] font-mono text-amber-400">● Đang kiểm tra API...</span>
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

    <div class="pt-6 border-t border-slate-800 mt-6">
      <a id="goto-frontend-link" href="../../frontend/index.html" class="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-md transition">
        <i class="fa-solid fa-graduation-cap"></i> Mở Giao Diện Học Viên
      </a>
    </div>
  </aside>

  <main class="flex-1 p-6 lg:p-8 overflow-y-auto space-y-6">
    <header class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
      <div>
        <h2 class="text-xl font-extrabold text-white">Quản Trị Hệ Thống Back-end</h2>
        <p class="text-xs text-slate-400 mt-0.5">Quản lý cơ sở dữ liệu Tiếng Anh CNTT, kết quả kiểm tra và cổng kết nối REST API</p>
      </div>
      <button onclick="AdminApp.checkServerHealth()" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-200 transition self-start sm:self-auto">
        <i class="fa-solid fa-rotate mr-1"></i> Kiểm tra lại Server
      </button>
    </header>

    <div id="admin-content"></div>
  </main>

  <script src="../../frontend/src/data/itEsp/unit01/vocab.js"></script>
  <script src="../../frontend/src/data/itEsp/unit01/practice.js"></script>
  <script src="../../frontend/src/data/itEsp/unit01/translation.js"></script>
  <script src="../../frontend/src/data/itEsp/unit01/index.js"></script>

  <script src="../../frontend/src/data/itEsp/unit02/vocab.js"></script>
  <script src="../../frontend/src/data/itEsp/unit02/practice.js"></script>
  <script src="../../frontend/src/data/itEsp/unit02/translation.js"></script>
  <script src="../../frontend/src/data/itEsp/unit02/index.js"></script>

  <script src="../../frontend/src/data/itEsp/unit03/vocab.js"></script>
  <script src="../../frontend/src/data/itEsp/unit03/practice.js"></script>
  <script src="../../frontend/src/data/itEsp/unit03/translation.js"></script>
  <script src="../../frontend/src/data/itEsp/unit03/index.js"></script>

  <script>
    var AdminApp = {
      apiBase: window.location.port === "5000" || window.location.port === "5001" ? window.location.origin : "http://localhost:5000",
      activeTab: "dashboard",
      selectedUnit: "unit1",
      selectedCategory: "vocabulary",
      searchQuery: "",
      units: {},
      apiResponseText: "// Bấm vào một nút GET /api/... phía trên để xem dữ liệu JSON phản hồi từ Server",

      init: async function () {
        if (window.location.port === "5000" || window.location.port === "5001") {
          document.getElementById("goto-frontend-link").href = "/";
        }
        this.units = {
          unit1: window.Unit1Data || { id: "unit1", title: "Unit 1: Working in IT", vocabulary: [], mcqs: [], matching: [], translations: [] },
          unit2: window.Unit2Data || { id: "unit2", title: "Unit 2: IT Systems", vocabulary: [], mcqs: [], matching: [], translations: [] },
          unit3: window.Unit3Data || { id: "unit3", title: "Unit 3: Data Communication", vocabulary: [], mcqs: [], matching: [], translations: [] }
        };
        await this.checkServerHealth();
      },

      checkServerHealth: async function () {
        var badge = document.getElementById("server-status-badge");
        try {
          var res = await fetch(this.apiBase + "/api/units");
          if (!res.ok) throw new Error("HTTP " + res.status);
          var data = await res.json();
          if (data && data.units) this.units = data.units;
          badge.className = "text-[11px] font-mono text-emerald-400";
          badge.textContent = "● Server Online (" + this.apiBase + ")";
        } catch (e) {
          badge.className = "text-[11px] font-mono text-amber-400";
          badge.textContent = "● Chế độ Live Server / Local";
        }
        this.render();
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
          var res = await fetch(this.apiBase + endpoint);
          var json = await res.json();
          var ms = Math.round(performance.now() - t0);
          this.apiResponseText = "// HTTP " + res.status + " (" + ms + "ms) — GET " + this.apiBase + endpoint + "\n" + JSON.stringify(json, null, 2);
        } catch (err) {
          this.apiResponseText = "// Không kết nối được tới " + this.apiBase + endpoint + "\n// Hãy chạy lệnh: node backend/server.cjs\n" + err.message;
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
          var eps = ["/api/health", "/api/units", "/api/units/unit1", "/api/units/unit2", "/api/units/unit3"];
          var btns = eps.map(function (ep) {
            return '<button onclick="AdminApp.runApiTest(\'' + ep + '\')" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-indigo-600 text-xs font-mono font-bold text-cyan-300 hover:text-white border border-slate-700 transition">GET ' + ep + '</button>';
          }).join("");

          el.innerHTML =
            '<div class="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">' +
              '<h3 class="text-sm font-extrabold text-white">Kiểm Thử Các Cổng REST API (' + this.apiBase + ')</h3>' +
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
console.log("✅ Đã tạo giao diện Quản trị Back-end: backend/admin-ui/admin.html");

// 4. Tạo máy chủ backend/server.cjs (Dùng đuôi .cjs để không bao giờ xung đột ES Module)
const serverCjs = String.raw`const http = require("http");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { exec } = require("child_process");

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
      try {
        vm.runInContext(fs.readFileSync(fullPath, "utf8"), sandbox);
      } catch (e) {}
    }
  });

  return {
    unit1: sandbox.window.Unit1Data || { id: "unit1", title: "Unit 1: Working in IT", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit2: sandbox.window.Unit2Data || { id: "unit2", title: "Unit 2: IT Systems", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit3: sandbox.window.Unit3Data || { id: "unit3", title: "Unit 3: Data Communication", vocabulary: [], mcqs: [], matching: [], translations: [] }
  };
}

function sendJson(res, code, data) {
  res.writeHead(code, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization"
  });
  res.end(JSON.stringify(data));
}

function serveFile(res, filePath) {
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("404 Not Found: " + filePath);
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(function (req, res) {
  if (req.method === "OPTIONS") {
    res.writeHead(204, { "Access-Control-Allow-Origin": "*" });
    return res.end();
  }

  const reqUrl = new URL(req.url, "http://localhost:" + currentPort);
  const pathname = decodeURIComponent(reqUrl.pathname);

  if (pathname === "/api/health") {
    return sendJson(res, 200, { status: "OK", port: currentPort });
  }
  if (pathname === "/api/units") {
    return sendJson(res, 200, { success: true, units: loadEspUnitsFromFiles() });
  }
  if (pathname.indexOf("/api/units/") === 0) {
    const id = pathname.split("/")[3];
    const units = loadEspUnitsFromFiles();
    if (!units[id]) return sendJson(res, 404, { success: false, message: "Not found" });
    return sendJson(res, 200, { success: true, unit: units[id] });
  }

  if (pathname === "/admin" || pathname === "/admin/" || pathname === "/backend/admin-ui/admin.html") {
    return serveFile(res, path.join(ADMIN_UI_DIR, "admin.html"));
  }
  if (pathname.indexOf("/frontend/") === 0) {
    return serveFile(res, path.join(FRONTEND_DIR, pathname.replace("/frontend/", "")));
  }

  const feFile = pathname === "/" ? path.join(FRONTEND_DIR, "index.html") : path.join(FRONTEND_DIR, pathname);
  return serveFile(res, feFile);
});

server.on("listening", function () {
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : currentPort;
  const url = "http://localhost:" + port;
  console.log("=========================================================");
  console.log("🚀 ĐÃ KHỞI ĐỘNG HỆ THỐNG THÀNH CÔNG!");
  console.log("🎨 Giao diện Học viên (Front-end): " + url);
  console.log("⚙️  Giao diện Quản trị (Back-end) : " + url + "/admin");
  console.log("⚠️  LƯU Ý: KHÔNG đóng cửa sổ Terminal này khi đang mở web!");
  console.log("=========================================================");

  if (process.argv.includes("--open") && process.platform === "win32") {
    exec('cmd /c start "" "' + url + '"');
  }
});

server.on("error", function (err) {
  if (err.code === "EADDRINUSE") {
    currentPort += 1;
    console.log("⚠️ Cổng cũ đang bận, tự động chuyển sang cổng " + currentPort + "...");
    server.listen(currentPort);
  } else {
    console.error("❌ Lỗi khởi động Server:", err);
  }
});

server.listen(currentPort);
`;

fs.writeFileSync(path.join(backendDir, "server.cjs"), serverCjs, "utf8");
console.log("✅ Đã tạo máy chủ Back-end: backend/server.cjs");

// 5. Tạo sẵn tệp chay-server.bat để lần sau chỉ cần nhấp đúp chuột là chạy
const batContent = [
  "@echo off",
  "chcp 65001 >nul",
  "echo Dang khoi dong may chu AnyhtEnglish...",
  'node "%~dp0backend\\server.cjs" --open',
  "pause"
].join("\r\n");
fs.writeFileSync(path.join(rootDir, "chay-server.bat"), batContent, "utf8");
console.log("✅ Đã tạo tệp chạy nhanh: chay-server.bat");

// 6. Khởi động máy chủ và tự mở trình duyệt ngay lập tức
process.argv.push("--open");
require(path.join(backendDir, "server.cjs"));