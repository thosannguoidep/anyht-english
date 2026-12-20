// ============================================================================
// TIẾNG NHẬT JLPT N2 TOÀN DIỆN — LỘ TRÌNH THƯỢNG TRUNG CẤP CHUẨN DŨNG MORI
// Gồm: 20 Chương Trọng Tâm (Chương 01 – 20 • ~116 Cấu trúc Ngữ pháp + ~1.100 Từ vựng N2 + Luyện dịch & Phỏng vấn)
//      • 18 Chương Chữ Hán N2 (455 Chữ Hán × Âm Hán Việt × 159 Video bài giảng)
//      • Chuyên đề Chặng 1 Mở rộng & Chặng 2 (Góc chuyên sâu • Luyện dịch & Phỏng vấn • Đọc hiểu 5 dạng • Nghe hiểu 15 Chương • Kikutan 77 Video)
//      • Hệ thống Đề Luyện Thi Kỹ Năng Tương Tác & 04 Bộ Đề Thi Thử Tổng Khóa JLPT N2 Chính Thức
// ============================================================================

window.JapaneseN2Data = {
  level: "N2",
  title: "Tiếng Nhật JLPT N2 Toàn Diện — Lộ Trình Thượng Trung Cấp Dũng Mori",
  subtitle: "20 Chương Ngữ Pháp & 1.100+ Từ Vựng N2 • 18 Chương Chữ Hán (455 Kanji) • Góc Chuyên Sâu, Phỏng Vấn, Đọc – Nghe Thực Chiến & 04 Đề Thi Thử Tổng Khóa",

  phases: [
    {
      id: "jp2_p1",
      name: "Chặng 1A (Chương 01 – 05)",
      title: "Sắc Thái Biểu Cảm, Nguyên Nhân ～だけに／ばかりに & Hệ Thống ～もの／～こと",
      desc: "Làm chủ nhóm sắc thái ～げ／がたい／か～かのうちに, nhân quả ～だけあって／だけに／ばこそ／ばかりに, bản chất ～ものだ／ものの／ものなら và quy định ～ことになる／ことなく／ないことには."
    },
    {
      id: "jp2_p2",
      name: "Chặng 1B (Chương 06 – 10)",
      title: "Khuyên Nhủ ～ことだ, Giới Hạn ～かぎり, Nhượng Bộ ～にせよ & Căn Cứ Học Thuật",
      desc: "Phân biệt sắc bén nhóm ～ことはない／ことか, 7 mẫu giới hạn ～かぎり／に限らず／に限って, ý chí phủ định ～まい／にもかかわらず và nhóm giới từ trang trọng ～に基づいて／にしたがって／に際して／にあたって."
    },
    {
      id: "jp2_p3",
      name: "Chặng 1C (Chương 11 – 15)",
      title: "Song Hành Biến Đổi, Giới Từ Văn Viết ～をめぐって／のみならず & Cảm Xúc Cực Độ",
      desc: "Chinh phục ～にともない／にかけては／にしては, giới từ báo chí ～を込めて／を問わず／をはじめ／をめぐって, lập trường ～のみならず／はもとより／からして, ～とともに và cảm thán ～あまり／てならない／得る."
    },
    {
      id: "jp2_p4",
      name: "Chặng 1D (Chương 16 – 20)",
      title: "Trình Tự ～上で／次第／あげく／末, Đối Lập ～つつ／どころか, Bắt Buộc ～ざるをえない & Tổng Ôn",
      desc: "Bứt phá điểm cao với trình tự ～上で／次第／あげく／末／てはじめて／先立って, nghịch tiếp ～つつ／わりに／一方だ／どころか, cưỡng chế tâm lý ～ざるをえない／わけにはいかない／にほかならない và Tổng ôn cốt lõi."
    }
  ],

  lessons: [],
  kanjiChapters: [],
  mockExams: []
};

window.registerJpN2Lesson = function (lessonObj) {
  if (!lessonObj || !lessonObj.lesson) return;
  var arr = window.JapaneseN2Data.lessons;
  var idx = arr.findIndex(function (x) { return x.lesson === lessonObj.lesson; });
  if (idx !== -1) arr[idx] = lessonObj;
  else {
    arr.push(lessonObj);
    arr.sort(function (a, b) { return a.lesson - b.lesson; });
  }
};

window.registerJpN2KanjiChapters = function (chapters) {
  if (!Array.isArray(chapters)) return;
  window.JapaneseN2Data.kanjiChapters = chapters;
};

window.registerJpN2MockExams = function (exams) {
  if (!Array.isArray(exams)) return;
  window.JapaneseN2Data.mockExams = exams;
};
