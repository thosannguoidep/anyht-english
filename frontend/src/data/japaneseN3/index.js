// ============================================================================
// TIẾNG NHẬT JLPT N3 TOÀN DIỆN — LỘ TRÌNH 180 NGÀY CHUẨN DŨNG MORI
// Gồm: 20 Chương Trọng Tâm (Chương 01 – 20 • Ngữ pháp + 880 Từ vựng Mimikara + Đọc hiểu)
//      • 18 Chương Chữ Hán N3 (390 Chữ Hán × Âm Hán Việt × 135 Video bài giảng)
//      • Chuyên đề Chặng 2 & 3 (Đọc hiểu 短文・中文・長文・情報検索 • Nghe hiểu Mondai 1–5 • Kikutan 12 Chủ đề)
//      • 177 Đề Luyện Thi Kỹ Năng (1.442 câu) & 03 Bộ Đề Thi Tổng Khóa JLPT N3 Chính Thức
// ============================================================================

window.JapaneseN3Data = {
  level: "N3",
  title: "Tiếng Nhật JLPT N3 Toàn Diện — Lộ Trình 180 Ngày Dũng Mori",
  subtitle: "20 Chương Ngữ Pháp & 880 Từ Vựng Mimikara • 18 Chương Chữ Hán (390 Kanji) • Chuyên Đề Đọc – Nghe Mondai 1–5 • 177 Đề Luyện Kỹ Năng & Thi Thử Tổng Khóa",

  phases: [
    {
      id: "jp3_p1",
      name: "Chặng 1A (Chương 01 – 05)",
      title: "Phỏng Đoán, Nghĩa Vụ, Chu Kỳ, Động Từ Phức & Khuynh Hướng",
      desc: "Làm chủ bộ tứ phỏng đoán ～そう／よう／みたい／らしい, nghĩa vụ & xin phép ～させていただく, động từ ghép Vます＋始める／続ける／きる／かける và các hậu tố sắc thái ～だらけ／がち／向き／向け."
    },
    {
      id: "jp3_p2",
      name: "Chặng 1B (Chương 06 – 10)",
      title: "Trục Thời Gian, Định Nghĩa, Nhân Quả & Xu Hướng Biến Đổi",
      desc: "Phân biệt sắc bén ～うちに／間に／最中に／て以来, định nghĩa ～とは／というより, nguyên nhân ～おかげで／せいで／くせに, đối lập ～反面 và xu hướng biến đổi ～ていく／てくる／ようとする."
    },
    {
      id: "jp3_p3",
      name: "Chặng 1C (Chương 11 – 15)",
      title: "Giới Từ Học Thuật, So Sánh Mức Độ, Khẩu Ngữ & Phủ Định Bộ Phận",
      desc: "Chinh phục nhóm giới từ văn viết ～について／によって／に関して／に対して／において／にとって／にわたって, so sánh ～ほど～ない, khẩu ngữ ～って／っけ／っこない và ～ずにはいられない／とは限らない／わけではない."
    },
    {
      id: "jp3_p4",
      name: "Chặng 1D (Chương 16 – 20)",
      title: "Suy Luận Logic, Điều Kiện Đủ, Giữ Trạng Thái & Kính Ngữ Trung Cấp",
      desc: "Bứt phá điểm cao với suy luận ～はずだ／わけだ／に違いない／に過ぎない, điều kiện đủ ～さえ～ば／べきだ／ものだ, trạng thái ～まま／っぱなし／ばよかった, ～かねない／ぎみ／からこそ và Kính ngữ N3."
    }
  ],

  lessons: [],
  kanjiChapters: [],
  mockExams: []
};

window.registerJpN3Lesson = function (lessonObj) {
  if (!lessonObj || !lessonObj.lesson) return;
  var arr = window.JapaneseN3Data.lessons;
  var idx = arr.findIndex(function (x) { return x.lesson === lessonObj.lesson; });
  if (idx !== -1) arr[idx] = lessonObj;
  else {
    arr.push(lessonObj);
    arr.sort(function (a, b) { return a.lesson - b.lesson; });
  }
};

window.registerJpN3KanjiChapters = function (chapters) {
  if (!Array.isArray(chapters)) return;
  window.JapaneseN3Data.kanjiChapters = chapters;
};

window.registerJpN3MockExams = function (exams) {
  if (!Array.isArray(exams)) return;
  window.JapaneseN3Data.mockExams = exams;
};
