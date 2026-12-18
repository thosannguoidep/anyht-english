window.Day33Assessment = {
  // 1. Bài tập áp dụng trực tiếp từ PDF Bài giảng UNIT 33 (Phần C: Bài tập 1 – 6)
  // Bài tập 1, 2, 3 (9 câu trắc nghiệm trang 2 & Scripts trang 3–4 PDF UNIT 33)
  quiz1: [
    {
      id: "d33-q1-1",
      q: "Bài tập 1.1 (mp3.1): Where is John? (Script: \"He's at the library.\")",
      options: ["A. At the cinema", "B. At the library"],
      correct: 1,
      explain: "Script mp3.1 (1): Man: Where is John? — Woman: He's at the library. (Cậu ấy đang ở thư viện) → chọn B."
    },
    {
      id: "d33-q1-2",
      q: "Bài tập 1.2 (mp3.1): Where is the woman going? (Script: \"I'm going to the book shop.\")",
      options: ["A. To the book shop", "B. To the pharmacy"],
      correct: 0,
      explain: "Script mp3.1 (2): Man: Where are you going? — Woman: I'm going to the book shop. (Tôi đang đi tới hiệu sách) → chọn A."
    },
    {
      id: "d33-q1-3",
      q: "Bài tập 1.3 (mp3.1): Where was Linda last night? (Script: \"She was at the restaurant.\")",
      options: ["A. At the museum", "B. At the restaurant"],
      correct: 1,
      explain: "Script mp3.1 (3): Boy: Where was Linda last night? — Girl: She was at the restaurant. (Cô ấy ở nhà hàng) → chọn B."
    },
    {
      id: "d33-q1-4",
      q: "Bài tập 2.1 (mp3.2): Where did they meet? (Script: \"At the cinema.\")",
      options: ["A. At the post office", "B. At the cinema"],
      correct: 1,
      explain: "Script mp3.2 (1): Man: Where did they meet? — Woman: At the cinema. (Ở rạp chiếu phim) → chọn B."
    },
    {
      id: "d33-q1-5",
      q: "Bài tập 2.2 (mp3.2): Where is David cycling? (Script: \"He's cycling to the gallery.\")",
      options: ["A. To the library", "B. To the gallery"],
      correct: 1,
      explain: "Script mp3.2 (2): Girl: Where is David cycling? — Boy: He's cycling to the gallery. (Tới phòng triển lãm) → chọn B."
    },
    {
      id: "d33-q1-6",
      q: "Bài tập 2.3 (mp3.2): Where did Tom see the tiger? (Script: \"On TV.\")",
      options: ["A. On TV", "B. At the zoo"],
      correct: 0,
      explain: "Script mp3.2 (3): Woman: Where did Tom see the tiger? — Man: On TV. (Trên TV - tránh bẫy 'tiger → zoo') → chọn A."
    },
    {
      id: "d33-q1-7",
      q: "Bài tập 3.1 (mp3.3): Where were they last week? (Script: \"They were at the police station.\")",
      options: ["A. At the post office", "B. At the police station"],
      correct: 1,
      explain: "Script mp3.3 (1): Boy: Where were they last week? — Girl: They were at the police station. (Ở sở cảnh sát) → chọn B."
    },
    {
      id: "d33-q1-8",
      q: "Bài tập 3.2 (mp3.3): Where did Phillips see the elephant? (Script: \"He saw it at the zoo.\")",
      options: ["A. At the zoo", "B. On TV"],
      correct: 0,
      explain: "Script mp3.3 (2): Girl: Where did Phillips see the elephant? — Boy: He saw it at the zoo. (Ở sở thú) → chọn A."
    },
    {
      id: "d33-q1-9",
      q: "Bài tập 3.3 (mp3.3): Where is Tim? (Script: \"He's at the pharmacy.\")",
      options: ["A. At the hotel", "B. At the pharmacy"],
      correct: 1,
      explain: "Script mp3.3 (3): Girl: Where is Tim? — Boy: He's at the pharmacy. (Ở hiệu thuốc) → chọn B."
    }
  ],

  // Bài tập 4 & Bài tập 5 (4 chỗ trống điền từ trang 2 & Scripts trang 4 PDF UNIT 33)
  quiz2: [
    {
      id: "d33-q2-1",
      prompt: "Bài tập 4 (1): \"Last week when I was travelling to the (1) _______, I saw Luke. He was at the (2) __________.\" → Điền từ ô (1):",
      hint: "Video mp3.4 (thư viện)",
      answer: "library",
      acceptedAnswers: ["library", "the library"],
      explain: "Script mp3.4: 'Last week when I was travelling to the library, I saw Luke.' → Ô (1): library."
    },
    {
      id: "d33-q2-2",
      prompt: "Bài tập 4 (2): \"... I saw Luke. He was at the (2) __________. He was very happy.\" → Điền từ ô (2):",
      hint: "Video mp3.4 (hiệu sách)",
      answer: "book shop",
      acceptedAnswers: ["book shop", "bookshop", "the book shop", "the bookshop"],
      explain: "Script mp3.4: 'He was at the book shop. He was very happy.' → Ô (2): book shop (hoặc bookshop)."
    },
    {
      id: "d33-q2-3",
      prompt: "Bài tập 5 (1): \"Girl: I can't find Tom. — Boy: He's not at (1) _______.\" → Điền từ ô (1):",
      hint: "Video mp3.5 (ở nhà)",
      answer: "home",
      acceptedAnswers: ["home", "at home"],
      explain: "Script mp3.5: 'Boy: He's not at home.' → Ô (1): home."
    },
    {
      id: "d33-q2-4",
      prompt: "Bài tập 5 (2): \"Girl: Where is he? — Boy: He's at the (2) ________.\" → Điền từ ô (2):",
      hint: "Video mp3.5 (phòng triển lãm)",
      answer: "gallery",
      acceptedAnswers: ["gallery", "the gallery"],
      explain: "Script mp3.5: 'Boy: He's at the gallery.' → Ô (2): gallery."
    }
  ],

  // Bài tập 6 (3 câu hội thoại loại trừ trang 2 & Scripts trang 4 PDF UNIT 33)
  practice: [
    {
      id: "d33-p-1",
      q: "Bài tập 6.1 (mp3.6): Where is Sally? (Script: \"Sally is not in the kitchen. Where is she? — She has gone to the bank.\")",
      options: ["A. At the bank", "B. At the supermarket"],
      correct: 0,
      explain: "Script mp3.6 (1): 'She has gone to the bank.' (Cô ấy vừa mới đi ra ngân hàng) → chọn A. At the bank."
    },
    {
      id: "d33-p-2",
      q: "Bài tập 6.2 (mp3.6): Where is Betty? (Script: \"She's not at home. She's at the post office now.\")",
      options: ["A. At the museum", "B. At the post office"],
      correct: 1,
      explain: "Script mp3.6 (2): 'She's not at home. She's at the post office now.' (Chị ấy đang ở bưu điện) → chọn B. At the post office."
    },
    {
      id: "d33-p-3",
      q: "Bài tập 6.3 (mp3.6): Where is Victoria? (Script: \"Is Victoria at home? — No, she isn't. — Where is she? — She is having dinner at the restaurant.\")",
      options: ["A. At the restaurant", "B. At the zoo"],
      correct: 0,
      explain: "Script mp3.6 (3): 'She is having dinner at the restaurant.' (Đang ăn tối ở nhà hàng) → chọn A. At the restaurant."
    }
  ],

  // 2. ĐỀ THI ONLINE UNIT 33 (15 CÂU NGUYÊN VĂN TỪ ĐỀ THI & 4 FILE AUDIO CHÍNH THỨC)
  gatekeeperExam: [
    // BÀI 1 (Câu 1 - 3): File nghe 1-3 (1-3.mp3)
    {
      id: "gk33-1",
      type: "MCQ",
      section: "Bài 1 (Câu 1–3): Nghe các đoạn hội thoại sau và chọn đáp án đúng (Bấm phát File nghe 1-3 ở thanh Audio phía trên)",
      q: "Câu 1 (Number 1): Where is Jack?",
      options: ["A. At school", "B. In the kitchen"],
      correct: 1,
      explain: "Audio 1-3 (Number 1): 'Where is Jack? — He is in the kitchen now.' → chọn B. In the kitchen."
    },
    {
      id: "gk33-2",
      type: "MCQ",
      section: "Bài 1 (Câu 1–3): Nghe các đoạn hội thoại sau và chọn đáp án đúng (Bấm phát File nghe 1-3 ở thanh Audio phía trên)",
      q: "Câu 2 (Number 2): Where is the man going?",
      options: ["A. To the bookshop", "B. To the bank"],
      correct: 0,
      explain: "Audio 1-3 (Number 2): 'Where is the man going? — He is going to the bookshop.' → chọn A. To the bookshop."
    },
    {
      id: "gk33-3",
      type: "MCQ",
      section: "Bài 1 (Câu 1–3): Nghe các đoạn hội thoại sau và chọn đáp án đúng (Bấm phát File nghe 1-3 ở thanh Audio phía trên)",
      q: "Câu 3 (Number 3): Where did Laura go yesterday?",
      options: ["A. To the cinema", "B. To the library"],
      correct: 0,
      explain: "Audio 1-3 (Number 3): 'Where did Laura go yesterday? — She went to the cinema.' → chọn A. To the cinema."
    },

    // BÀI 2 (Câu 4 - 6): File nghe 4-6 (4-6.mp3)
    {
      id: "gk33-4",
      type: "MCQ",
      section: "Bài 2 (Câu 4–6): Nghe các đoạn hội thoại sau và chọn đáp án đúng (Bấm phát File nghe 4-6 ở thanh Audio phía trên)",
      q: "Câu 4 (Number 1): Where did they travel?",
      options: ["A. To the pharmacy", "B. To the post office"],
      correct: 0,
      explain: "Audio 4-6 (Number 1): 'Where did they travel? — They traveled to the pharmacy.' → chọn A. To the pharmacy."
    },
    {
      id: "gk33-5",
      type: "MCQ",
      section: "Bài 2 (Câu 4–6): Nghe các đoạn hội thoại sau và chọn đáp án đúng (Bấm phát File nghe 4-6 ở thanh Audio phía trên)",
      q: "Câu 5 (Number 2): Where are the students?",
      options: ["A. In the school yard", "B. In the library"],
      correct: 1,
      explain: "Audio 4-6 (Number 2): 'Where are the students? — They are in the library.' → chọn B. In the library."
    },
    {
      id: "gk33-6",
      type: "MCQ",
      section: "Bài 2 (Câu 4–6): Nghe các đoạn hội thoại sau và chọn đáp án đúng (Bấm phát File nghe 4-6 ở thanh Audio phía trên)",
      q: "Câu 6 (Number 3): Where did Peter see the elephant?",
      options: ["A. At school", "B. At the zoo"],
      correct: 1,
      explain: "Audio 4-6 (Number 3): 'Where did Peter see the elephant? — He saw the elephant at the zoo.' → chọn B. At the zoo."
    },

    // BÀI 3 (Câu 7 - 9): File nghe 7-9 (7-9.mp3)
    {
      id: "gk33-7",
      type: "INPUT",
      section: "Bài 3 (Câu 7–9): Nghe đoạn văn sau và điền từ vào chỗ trống (Bấm phát File nghe 7-9 ở thanh Audio phía trên)",
      prompt: "Đoạn văn: \"Yesterday, when I was going to the (1) _____________, I saw a man. He was carrying a large (2) _________ and trying to catch the (3) ________________.\" → Điền từ vị trí (1) [Câu 7]:",
      answer: "bank",
      acceptedAnswers: ["bank", "the bank"],
      explain: "Audio 7-9: 'Yesterday, when I was going to the bank, I saw a man.' → Ô (1): bank (ngân hàng)."
    },
    {
      id: "gk33-8",
      type: "INPUT",
      section: "Bài 3 (Câu 7–9): Nghe đoạn văn sau và điền từ vào chỗ trống (Bấm phát File nghe 7-9 ở thanh Audio phía trên)",
      prompt: "Đoạn văn: \"... He was carrying a large (2) _________ and trying to catch the (3) ________________.\" → Điền từ vị trí (2) [Câu 8]:",
      answer: "box",
      acceptedAnswers: ["box"],
      explain: "Audio 7-9: 'He was carrying a large box...' → Ô (2): box (chiếc hộp/thùng lớn)."
    },
    {
      id: "gk33-9",
      type: "INPUT",
      section: "Bài 3 (Câu 7–9): Nghe đoạn văn sau và điền từ vào chỗ trống (Bấm phát File nghe 7-9 ở thanh Audio phía trên)",
      prompt: "Đoạn văn: \"... and trying to catch the (3) ________________.\" → Điền từ vị trí (3) [Câu 9]:",
      answer: "bus",
      acceptedAnswers: ["bus", "the bus"],
      explain: "Audio 7-9: '...and trying to catch the bus.' → Ô (3): bus (cố gắng bắt xe buýt)."
    },

    // BÀI 4 (Câu 10 - 15): File nghe 10-11 (10-11.mp3)
    {
      id: "gk33-10",
      type: "INPUT",
      section: "Bài 4 (Câu 10–15): Nghe 3 đoạn hội thoại sau và điền từ vào chỗ trống (Bấm phát File nghe 10-11 ở thanh Audio phía trên)",
      prompt: "Hội thoại 1: \"A: Where is Clare? She is not at (1) ______________. — B: She has gone to the (2) _________________ with her friends.\" → Điền từ ô (1) [Câu 10]:",
      answer: "home",
      acceptedAnswers: ["home", "at home"],
      explain: "Audio 10-11 (Number 1): 'Where is Clare? She is not at home.' → Ô (1): home."
    },
    {
      id: "gk33-11",
      type: "INPUT",
      section: "Bài 4 (Câu 10–15): Nghe 3 đoạn hội thoại sau và điền từ vào chỗ trống (Bấm phát File nghe 10-11 ở thanh Audio phía trên)",
      prompt: "Hội thoại 1: \"... B: She has gone to the (2) _________________ with her friends.\" → Điền từ ô (2) [Câu 11]:",
      answer: "museum",
      acceptedAnswers: ["museum", "the museum"],
      explain: "Audio 10-11 (Number 1): 'She has gone to the museum with her friends.' → Ô (2): museum (bảo tàng)."
    },
    {
      id: "gk33-12",
      type: "INPUT",
      section: "Bài 4 (Câu 10–15): Nghe 3 đoạn hội thoại sau và điền từ vào chỗ trống (Bấm phát File nghe 10-11 ở thanh Audio phía trên)",
      prompt: "Hội thoại 2: \"A: I cannot find Tim. Do you know where he is? — B: Oh, I've just seen him at the (1) _________. He wants to send a (2) _______________ to his father.\" → Điền từ ô (1) [Câu 12]:",
      answer: "post office",
      acceptedAnswers: ["post office", "the post office"],
      explain: "Audio 10-11 (Number 2): 'Oh, I've just seen him at the post office.' → Ô (1): post office (bưu điện)."
    },
    {
      id: "gk33-13",
      type: "INPUT",
      section: "Bài 4 (Câu 10–15): Nghe 3 đoạn hội thoại sau và điền từ vào chỗ trống (Bấm phát File nghe 10-11 ở thanh Audio phía trên)",
      prompt: "Hội thoại 2: \"... He wants to send a (2) _______________ to his father.\" → Điền từ ô (2) [Câu 13]:",
      answer: "letter",
      acceptedAnswers: ["letter", "a letter"],
      explain: "Audio 10-11 (Number 2): 'He wants to send a letter to his father.' → Ô (2): letter (bức thư)."
    },
    {
      id: "gk33-14",
      type: "INPUT",
      section: "Bài 4 (Câu 10–15): Nghe 3 đoạn hội thoại sau và điền từ vào chỗ trống (Bấm phát File nghe 10-11 ở thanh Audio phía trên)",
      prompt: "Hội thoại 3: \"A: Where is your brother? — B: He has gone to the (1) ___________________. — A: When will he (2) ………..? — B: I do not know.\" → Điền từ ô (1) [Câu 14]:",
      answer: "gallery",
      acceptedAnswers: ["gallery", "the gallery"],
      explain: "Audio 10-11 (Number 3): 'He has gone to the gallery.' → Ô (1): gallery (phòng triển lãm)."
    },
    {
      id: "gk33-15",
      type: "INPUT",
      section: "Bài 4 (Câu 10–15): Nghe 3 đoạn hội thoại sau và điền từ vào chỗ trống (Bấm phát File nghe 10-11 ở thanh Audio phía trên)",
      prompt: "Hội thoại 3: \"... A: When will he (2) ………..? — B: I do not know.\" → Điền từ ô (2) [Câu 15]:",
      answer: "return",
      acceptedAnswers: ["return"],
      explain: "Audio 10-11 (Number 3): 'When will he return? — I do not know.' → Ô (2): return (quay về / trở lại)."
    }
  ]
};
