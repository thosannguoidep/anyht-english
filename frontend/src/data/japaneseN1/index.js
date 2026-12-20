// ============================================================================
// TIẾNG NHẬT JLPT N1 ĐỈNH CAO — LỘ TRÌNH THƯỢNG CẤP TOÀN DIỆN CHUẨN DŨNG MORI
// Gồm: 21 Chương Ngữ Pháp Thượng Cấp (Chương 01 – 21 • 107 Cấu trúc Ngữ pháp + 1.200+ Từ vựng N1)
//      • 07 Chương Chữ Hán N1 (315 Hán tự Thượng cấp × Âm Hán Việt × 覚え方 × 102 Video bài giảng)
//      • 04 Chuyên đề Video Từ vựng theo Mondai (188 Video) • Góc Nhìn Chuyên Gia & Dịch Nói Việt–Nhật (37 Video)
//      • Chặng 2 Đọc hiểu 5 dạng (55 Video + 55 Đề) & Nghe hiểu Mondai 1–5 + 30 Ngày (97 MP3)
//      • Chặng 3 Hệ thống Đề Luyện Kỹ Năng & 05 Bộ Đề Thi Thử Tổng Khóa JLPT N1 Chính Thức (Có Audio Nghe)
// ============================================================================

window.JapaneseN1Data = {
  level: "N1",
  title: "Tiếng Nhật JLPT N1 Đỉnh Cao — Lộ Trình Thượng Cấp Toàn Diện Dũng Mori",
  subtitle: "21 Chương Ngữ Pháp (107 Mẫu) & 1.200+ Từ Vựng N1 • 07 Chương Chữ Hán (315 Kanji × 102 Video) • Góc Chuyên Gia, Dịch Nói, Đọc – Nghe Thực Chiến & 05 Đề Thi Thử JLPT N1",

  phases: [
    {
      id: "jp1_p1",
      name: "Chặng 1A (Chương 01 – 05)",
      title: "Nhượng Bộ ～とはいえ／といえども, Điều Kiện ～あっての & Cảm Thán Cực Độ ～極まりない",
      desc: "Làm chủ văn phong học thuật với ～あっての／とはいえ／といえども／たところで／とあって, ～こととて／始末だ và cảm xúc cực hạn ～ときたら／といったらない／極まりない／てやまない."
    },
    {
      id: "jp1_p2",
      name: "Chặng 1B (Chương 06 – 10)",
      title: "Cộng Hưởng ～と相まって, Lặp Lại ～ては～ては, Kết Hợp ～がてら & Giả Định ～ならいざしらず",
      desc: "Chinh phục ～ないものか／と相まって／たりとも, cấu trúc sóng đôi ～ては～ては／がてら／かたがた và nhóm giới hạn cao cấp ～ならいざしらず／に至っては／だに."
    },
    {
      id: "jp1_p3",
      name: "Chặng 1C (Chương 11 – 16)",
      title: "Tương Xứng ～にして／ならでは, Cực Giới ～にもほどがある & Quyết Đoán ～はおろか／までのことだ",
      desc: "Phân tích sắc bén ～にして／ならでは／なり, mức độ đỉnh điểm ～にもほどがある／にたえない, ～はおろか／どころではない và lập trường dứt khoát ～までのことである."
    },
    {
      id: "jp1_p4",
      name: "Chặng 1D (Chương 17 – 21)",
      title: "Đạo Lý ～まじき, Tức Thì ～や否や, Bất Chấp ～ようが～まいが & Văn Viết Cứng ～を余儀なくされる",
      desc: "Chạm đỉnh JLPT N1 với ～まじき／ようにも～ない／ものを／や否や／ようが～まいが, ～を押して／んばかりに và ngôn ngữ nghị luận trang trọng ～をもって／をものともせず／を余儀なくされる／をよそに／んがため."
    }
  ],

  lessons: [],
  kanjiChapters: [],
  mockExams: []
};

window.registerJpN1Lesson = function (lessonObj) {
  if (!lessonObj || !lessonObj.lesson) return;
  var arr = window.JapaneseN1Data.lessons;
  var idx = arr.findIndex(function (x) { return x.lesson === lessonObj.lesson; });
  if (idx !== -1) arr[idx] = lessonObj;
  else {
    arr.push(lessonObj);
    arr.sort(function (a, b) { return a.lesson - b.lesson; });
  }
};

window.registerJpN1KanjiChapters = function (chapters) {
  if (!Array.isArray(chapters)) return;
  window.JapaneseN1Data.kanjiChapters = chapters;
};

window.registerJpN1MockExams = function (exams) {
  if (!Array.isArray(exams)) return;
  window.JapaneseN1Data.mockExams = exams;
};
