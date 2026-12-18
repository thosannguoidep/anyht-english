window.Roadmap48Data = {
  title: "Lộ Trình 48 Ngày Lấy Gốc Toàn Diện Tiếng Anh",
  subtitle: "Lấy gốc Tiếng Anh & Luyện thi TOEIC (Nghe - Đọc) cấp tốc mục tiêu 550-700+ • Quản lý theo từng tệp ngày học độc lập.",
  phases: [
    {
      id: "phase1",
      name: "Giai đoạn 1 (Ngày 1 – 12)",
      title: "Đại Từ, Danh Từ, To Be, Hiện Tại Đơn – Tiếp Diễn & Quá Khứ Đơn",
      desc: "Nắm chắc đại từ nhân xưng, tính từ sở hữu, mạo từ, giới từ nơi chốn/thời gian, cấu trúc câu cơ bản và 3 thì nền tảng đầu tiên."
    },
    {
      id: "phase2",
      name: "Giai đoạn 2 (Ngày 13 – 24)",
      title: "Hoàn Thiện Hệ Thống Thì, Ngữ Âm – Trọng Âm, Câu Hỏi Wh- & Liên Từ",
      desc: "Làm chủ Quá khứ tiếp diễn, Hiện tại hoàn thành, Tương lai đơn/hoàn thành, Phát âm chuẩn IPA, Nghe số & tên, Động từ khuyết thiếu và Liên từ."
    },
    {
      id: "phase3",
      name: "Giai đoạn 3 (Ngày 25 – 36)",
      title: "Câu Điều Kiện Loại 1–2–3, Nghe Điền Từ – Chính Tả & Chuyên Đề Nghe Thực Tế",
      desc: "Chinh phục liên từ đối lập, 3 loại câu điều kiện, kỹ thuật nghe điền từ & chép chính tả, nghe giờ giấc, ngày tháng, địa điểm, tiền tệ và Sự phối thì."
    },
    {
      id: "phase4",
      name: "Giai đoạn 4 (Ngày 37 – 48)",
      title: "Giao Tiếp Thực Chiến, Nghe Chuyên Đề TOEIC, Note-taking & Thuyết Trình",
      desc: "Thực chiến tình huống giao tiếp, cặp liên từ, 6 chủ đề nghe phổ biến (Quốc gia, Sở thích, Phương tiện, Thể thao, Nghề nghiệp, Công nghệ), Paraphrasing & Tự giới thiệu."
    }
  ],

  days: Array.from({ length: 48 }, (_, idx) => {
    const dayNum = idx + 1;
    const phaseId =
      dayNum <= 12 ? "phase1" :
      dayNum <= 24 ? "phase2" :
      dayNum <= 36 ? "phase3" : "phase4";

    return {
      day: dayNum,
      phaseId,
      isPlaceholder: true,
      title: `Bài học Ngày ${dayNum} (Chưa nạp tệp day${String(dayNum).padStart(2, "0")}.js)`,
      formula: `Hãy tạo tệp src/data/roadmap48/day${String(dayNum).padStart(2, "0")}.js`,
      theory: `Khi có tài liệu Ngày ${dayNum}, bạn chỉ cần tạo tệp day${String(dayNum).padStart(2, "0")}.js trong thư mục src/data/roadmap48/.`,
      vocab: [],
      quiz: []
    };
  })
};

window.registerRoadmapDay = function (dayObject) {
  if (!dayObject || !dayObject.day) return;
  const targetIndex = window.Roadmap48Data.days.findIndex(d => d.day === dayObject.day);
  const normalizedDay = { ...dayObject, isPlaceholder: false };

  if (targetIndex !== -1) {
    window.Roadmap48Data.days[targetIndex] = normalizedDay;
  } else {
    window.Roadmap48Data.days.push(normalizedDay);
    window.Roadmap48Data.days.sort((a, b) => a.day - b.day);
  }
};