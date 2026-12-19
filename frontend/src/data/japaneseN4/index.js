// ============================================================================
// TIẾNG NHẬT JLPT N4 TOÀN DIỆN — LỘ TRÌNH CHUẨN DŨNG MORI × MINNA NO NIHONGO II
// Gồm: 25 Bài (Bài 26 – 50) • 25 Chuyên đề Chữ Hán N4 (~210 Kanji Âm Hán Việt)
//      • 150 Video Bài giảng & Livestream • 03 Bộ Đề Thi Thử JLPT N4 Thực Chiến
// ============================================================================

window.JapaneseN4Data = {
  level: "N4",
  title: "Tiếng Nhật JLPT N4 Toàn Diện — Lộ Trình Chuẩn Dũng Mori",
  subtitle: "25 Bài Minna no Nihongo II × Dũng Mori (Bài 26–50) • 25 Bài Chữ Hán N4 (~210 Kanji Âm Hán Việt) • Đọc Hiểu & Kính Ngữ • Phòng Thi Thử JLPT N4 Thực Chiến",

  phases: [
    {
      id: "jp4_p1",
      name: "Chặng 1 (Bài 26 – 30)",
      title: "Giải Thích Lý Do ～んです, Thể Khả Năng, Vừa ～ながら & Tự – Tha Động Từ",
      desc: "Làm chủ mẫu câu giải thích ～んです, nhờ vả lịch sự Vていただけませんか, chia Động từ Khả năng (可能形), vừa làm vừa ～ながら, lý do ～し và cặp Tự động từ ～ています / Tha động từ ～てあります / Chuẩn bị trước ～ておきます."
    },
    {
      id: "jp4_p2",
      name: "Chặng 2 (Bài 31 – 35)",
      title: "Thể Ý Chí Vよう, Lời Khuyên, Phỏng Đoán, Mệnh Lệnh – Cấm Chỉ & Điều Kiện ～ば",
      desc: "Chia Động từ Thể Ý chí (意向形) & dự định Vようと思っています, khuyên bảo ～たほうがいい, suy đoán ～でしょう/～かもしれません, Thể Mệnh lệnh – Cấm chỉ, trích dẫn ～という意味, làm theo ～とおりに/～あとで và Thể Điều kiện (仮定形 ～ば)."
    },
    {
      id: "jp4_p3",
      name: "Chặng 3 (Bài 36 – 40)",
      title: "Mục Đích ～ように, Thể Bị Động, Danh Từ Hóa の, Nguyên Nhân ～ので & Câu Hỏi Gián Tiếp",
      desc: "Diễn tả mục đích & sự biến đổi năng lực ～ように/～ようになります, Thể Bị động (受身形), danh từ hóa mệnh đề bằng のは/のが/のを, nguyên nhân khách quan ～て/～ので và lồng câu hỏi gián tiếp ～か/～かどうか/Vてみます."
    },
    {
      id: "jp4_p4",
      name: "Chặng 4 (Bài 41 – 45)",
      title: "Cho – Nhận Kính Trọng, Mục Đích ～ために/～のに, Trực Quan ～そうです & Trường Hợp ～ばあい",
      desc: "Nâng cấp cho – nhận いただきます/くださいます/やります, phân biệt mục đích ～ために và công dụng ～のに, phán đoán vẻ ngoài ～そうです, Vてきます, mức độ quá ～すぎます, dễ/khó ～やすい/～にくい và giả định ～ばあい/nghịch đảo ～のに."
    },
    {
      id: "jp4_p5",
      name: "Chặng 5 (Bài 46 – 50)",
      title: "Thời Điểm ～ところ/～たばかり, Truyền Đạt ～そうです/～ようです, Sai Khiến & Kính Ngữ",
      desc: "Chinh phục chặng đỉnh cao N4: thời điểm hành động ～ところ/～たばかり/～はずです, nghe nói ～そうです & suy đoán ～ようです, Thể Sai khiến & Bị động sai khiến (使役形), Tôn kính ngữ (尊敬語) và Khiêm nhường ngữ (謙譲語)."
    }
  ],

  livestreamVideos: [
    "Bản sao của 01. Livestream Đọc hiểu 24-10.mp4.mp4",
    "Bản sao của 02. Livestream đọc hiểu - 31-10.mp4.mp4",
    "Bản sao của 03. Livestream - Đọc hiểu 7-11.mp4",
    "Bản sao của 04. Livestream N4- chữa đề luyện thi buổi cuối cùng 14-11-2017.mp4.mp4"
  ],

  lessons: [],
  kanjiChapters: [],
  mockExams: []
};

window.registerJpN4Lesson = function (lessonObj) {
  if (!lessonObj || !lessonObj.lesson) return;
  var arr = window.JapaneseN4Data.lessons;
  var idx = arr.findIndex(function (x) { return x.lesson === lessonObj.lesson; });
  if (idx !== -1) arr[idx] = lessonObj;
  else {
    arr.push(lessonObj);
    arr.sort(function (a, b) { return a.lesson - b.lesson; });
  }
};

window.registerJpN4KanjiChapters = function (chapters) {
  if (!Array.isArray(chapters)) return;
  window.JapaneseN4Data.kanjiChapters = chapters;
};

window.registerJpN4MockExams = function (exams) {
  if (!Array.isArray(exams)) return;
  window.JapaneseN4Data.mockExams = exams;
};
