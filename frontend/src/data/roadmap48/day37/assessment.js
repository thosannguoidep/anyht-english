window.Day37Assessment = {
  // 1. Bài tập PRACTICE trong tài liệu bài giảng UNIT 37 (Trang 3–6 PDF UNIT 37)
  practice1: [
    {
      id: "d37-p1-1",
      prompt: "Bài tập 1 - Ô 1 (mp3.1 Video): Boy: Hi, nice to _______ you!",
      hint: "Động từ chào hỏi",
      answer: "meet",
      acceptedAnswers: ["meet"]
    },
    {
      id: "d37-p1-2",
      prompt: "Bài tập 1 - Ô 2 (mp3.1 Video): Boy: How old are you? — Girl (Linda): I'm ______ years old.",
      hint: "Số tuổi của Linda",
      answer: "13",
      acceptedAnswers: ["13", "thirteen"]
    },
    {
      id: "d37-p2-1",
      prompt: "Bài tập 2 - Ô 1 (mp3.2 Video): Man: Good __________! How's it going?",
      hint: "Buổi trong ngày",
      answer: "morning",
      acceptedAnswers: ["morning"]
    },
    {
      id: "d37-p2-2",
      prompt: "Bài tập 2 - Ô 2 (mp3.2 Video): Man: What's the weather like today? — Woman: It's quite _______.",
      hint: "Tính từ thời tiết",
      answer: "cool",
      acceptedAnswers: ["cool"]
    },
    {
      id: "d37-p3-1",
      prompt: "Bài tập 3 - Ô 1 (mp3.3 Video): Woman: Excuse me, could you tell me how to get to the _________?",
      hint: "Danh từ địa điểm",
      answer: "hospital",
      acceptedAnswers: ["hospital"]
    },
    {
      id: "d37-p3-2",
      prompt: "Bài tập 3 - Ô 2 (mp3.3 Video): Man: Go ahead and turn ______. It's on your right.",
      hint: "Trạng từ phương hướng",
      answer: "left",
      acceptedAnswers: ["left"]
    }
  ],

  practice2: [
    {
      id: "d37-p4-1",
      q: "Bài tập 4 - Câu 1 (mp3.4 Video): Where is the man going?",
      options: ["A. To the police station", "B. To the train station"],
      correct: 1,
      explain: "Script mp3.4 (1): 'Man: Excuse me, do you know where the train station is?' → người đàn ông đang tìm đường tới nhà ga ('B. To the train station')."
    },
    {
      id: "d37-p4-2",
      q: "Bài tập 4 - Câu 2 (mp3.4 Video): Where is the View Hotel?",
      options: ["A. It's in front of the bank.", "B. It's opposite the bank."],
      correct: 1,
      explain: "Script mp3.4 (2): 'Girl: Go ahead and take the second left. It's opposite the bank.' → đối diện ngân hàng ('B')."
    },
    {
      id: "d37-p5-1",
      q: "Bài tập 5 - Câu 1 (mp3.5 Video): Nghe hội thoại 1 và chọn tính từ thời tiết đúng:",
      options: ["A. sunny", "B. rainy"],
      correct: 1,
      explain: "Script mp3.5 (1): 'Boy: What's the weather like today? — Girl: It's rainy.' → chọn B."
    },
    {
      id: "d37-p5-2",
      q: "Bài tập 5 - Câu 2 (mp3.5 Video): Nghe hội thoại 2 và chọn tính từ thời tiết đúng:",
      options: ["A. hot", "B. cold"],
      correct: 0,
      explain: "Script mp3.5 (2): 'Boy: What's the weather like today? — Girl: It's very hot.' → chọn A."
    },
    {
      id: "d37-p5-3",
      q: "Bài tập 5 - Câu 3 (mp3.5 Video): Nghe hội thoại 3 và chọn tính từ thời tiết đúng:",
      options: ["A. cloudy", "B. chilly"],
      correct: 0,
      explain: "Script mp3.5 (3): 'Man: How's the weather like today? — Woman: It's cloudy.' → chọn A."
    },
    {
      id: "d37-p5-4",
      q: "Bài tập 5 - Câu 4 (mp3.5 Video): Nghe hội thoại 4 và chọn tính từ thời tiết đúng:",
      options: ["A. foggy", "B. windy"],
      correct: 1,
      explain: "Script mp3.5 (4): 'Woman: How's the weather today? — Man: It's windy.' → chọn B."
    }
  ],

  // 2. ĐỀ THI ONLINE UNIT 37 (13 CÂU NGUYÊN VĂN TỪ PDF "THI ONLINE UNIT 37" + ĐỐI CHIẾU 100% FILE NGHE GỐC)
  gatekeeperExam: [
    // PHẦN 1: File nghe 1-2 (mp3.1)
    {
      id: "gk37-1",
      type: "INPUT",
      section: "Phần 1: Bật 'File nghe 1-2' (mp3.1) — Nghe đoạn hội thoại chào hỏi và điền vào chỗ trống",
      prompt: "Câu 1 — Chỗ trống (1): A: Hello, nice to (1) ______ you! — B: Hi!",
      answer: "meet",
      acceptedAnswers: ["meet"],
      explain: "Transcript 'File nghe 1-2': 'Hello, nice to meet you!' → điền 'meet'."
    },
    {
      id: "gk37-2",
      type: "INPUT",
      section: "Phần 1: Bật 'File nghe 1-2' (mp3.1) — Nghe đoạn hội thoại chào hỏi và điền vào chỗ trống",
      prompt: "Câu 2 — Chỗ trống (2): A: What's your name? — B: My name is Lucy. — A: How old are you? — B: I'm (2) ______ years old.",
      answer: "18",
      acceptedAnswers: ["18", "eighteen"],
      explain: "Transcript 'File nghe 1-2': 'How old are you? — I'm eighteen years old.' → điền '18' (hoặc 'eighteen')."
    },

    // PHẦN 2: File nghe 3-5 (mp3.2)
    {
      id: "gk37-3",
      type: "INPUT",
      section: "Phần 2: Bật 'File nghe 3-5' (mp3.2) — Nghe 3 đoạn hội thoại thời tiết và điền vào chỗ trống",
      prompt: "Câu 3 — Hội thoại 1 (1): A: What's the weather like today? — B: It's (1) ______.",
      answer: "windy",
      acceptedAnswers: ["windy"],
      explain: "Transcript 'File nghe 3-5' (Number 1): 'What's the weather like today? — It's windy.' → điền 'windy'."
    },
    {
      id: "gk37-4",
      type: "INPUT",
      section: "Phần 2: Bật 'File nghe 3-5' (mp3.2) — Nghe 3 đoạn hội thoại thời tiết và điền vào chỗ trống",
      prompt: "Câu 4 — Hội thoại 2 (2): A: What was the weather like yesterday? — B: It's (2) ______.",
      answer: "foggy",
      acceptedAnswers: ["foggy"],
      explain: "Transcript 'File nghe 3-5' (Number 2): 'What was the weather like yesterday? — It's foggy.' → điền 'foggy'."
    },
    {
      id: "gk37-5",
      type: "INPUT",
      section: "Phần 2: Bật 'File nghe 3-5' (mp3.2) — Nghe 3 đoạn hội thoại thời tiết và điền vào chỗ trống",
      prompt: "Câu 5 — Hội thoại 3 (3): A: What will the weather be like tomorrow? — B: It's quite (3) ______.",
      answer: "cloudy",
      acceptedAnswers: ["cloudy", "quite cloudy"],
      explain: "Transcript 'File nghe 3-5' (Number 3): 'What will the weather be like tomorrow? — It's quite cloudy.' → điền 'cloudy'."
    },

    // PHẦN 3: File nghe 6-7 (mp3.3 — bao gồm toàn bộ 6 chỗ trống từ Câu 6 đến Câu 11)
    {
      id: "gk37-6",
      type: "INPUT",
      section: "Phần 3: Bật 'File nghe 6-7' (mp3.3 — dùng cho cả Câu 6 đến Câu 11) — Nghe 3 hội thoại chỉ đường và điền từ",
      prompt: "Câu 6 — Hội thoại 1, chỗ trống (1): A: Excuse me. I am going to the (1) ______ but I get lost. Could you tell me how to get to it?",
      answer: "museum",
      acceptedAnswers: ["museum"],
      explain: "Transcript 'File nghe 6-7' (Number 1): 'Excuse me. I am going to the museum, but I get lost.' → điền 'museum'."
    },
    {
      id: "gk37-7",
      type: "INPUT",
      section: "Phần 3: Bật 'File nghe 6-7' (mp3.3 — dùng cho cả Câu 6 đến Câu 11) — Nghe 3 hội thoại chỉ đường và điền từ",
      prompt: "Câu 7 — Hội thoại 1, chỗ trống (2): B: Sure. Go straight and then turn (2) ______. It's on the left.",
      answer: "right",
      acceptedAnswers: ["right"],
      explain: "Transcript 'File nghe 6-7' (Number 1): 'Sure. Go straight and then turn right. It's on the left.' → điền 'right'."
    },
    {
      id: "gk37-8",
      type: "INPUT",
      section: "Phần 3: Bật 'File nghe 6-7' (mp3.3 — dùng cho cả Câu 6 đến Câu 11) — Nghe 3 hội thoại chỉ đường và điền từ",
      prompt: "Câu 8 — Hội thoại 2, chỗ trống (3): A: Excuse me, do you know where the city (3) ______ is?",
      answer: "library",
      acceptedAnswers: ["library", "city library"],
      explain: "Transcript 'File nghe 6-7' (Number 2): 'Excuse me, do you know where the city library is?' → điền 'library'."
    },
    {
      id: "gk37-9",
      type: "INPUT",
      section: "Phần 3: Bật 'File nghe 6-7' (mp3.3 — dùng cho cả Câu 6 đến Câu 11) — Nghe 3 hội thoại chỉ đường và điền từ",
      prompt: "Câu 9 — Hội thoại 2, chỗ trống (4): B: Cross the road and turn (4) ______. It's the white building.",
      answer: "left",
      acceptedAnswers: ["left"],
      explain: "Transcript 'File nghe 6-7' (Number 2): 'Cross the road and turn left. It's the white building.' → điền 'left'."
    },
    {
      id: "gk37-10",
      type: "INPUT",
      section: "Phần 3: Bật 'File nghe 6-7' (mp3.3 — dùng cho cả Câu 6 đến Câu 11) — Nghe 3 hội thoại chỉ đường và điền từ",
      prompt: "Câu 10 — Hội thoại 3, chỗ trống (5): A: Excuse me, could you tell me how to get to the (5) ______?",
      answer: "post office",
      acceptedAnswers: ["post office"],
      explain: "Transcript 'File nghe 6-7' (Number 3): 'Excuse me, could you tell me how to get to the post office?' → điền 'post office'."
    },
    {
      id: "gk37-11",
      type: "INPUT",
      section: "Phần 3: Bật 'File nghe 6-7' (mp3.3 — dùng cho cả Câu 6 đến Câu 11) — Nghe 3 hội thoại chỉ đường và điền từ",
      prompt: "Câu 11 — Hội thoại 3, chỗ trống (6): B: Go straight and then turn right. It's next to the (6) ______.",
      answer: "bank",
      acceptedAnswers: ["bank"],
      explain: "Transcript 'File nghe 6-7' (Number 3): 'Go straight and then turn right. It's next to the bank.' → điền 'bank'."
    },

    // PHẦN 4: File nghe 12-13 (mp3.4)
    {
      id: "gk37-12",
      type: "MCQ",
      section: "Phần 4: Bật 'File nghe 12-13' (mp3.4) — Nghe đoạn hội thoại và chọn đáp án đúng",
      q: "Câu 12 (Question 1): Where is the woman going?",
      options: ["A. To the zoo", "B. To the hospital"],
      correct: 1,
      explain: "Transcript 'File nghe 12-13': 'Excuse me, do you know where the hospital is? — It's opposite the post office.' → người phụ nữ đang đi tới bệnh viện ('B. To the hospital')."
    },
    {
      id: "gk37-13",
      type: "MCQ",
      section: "Phần 4: Bật 'File nghe 12-13' (mp3.4) — Nghe đoạn hội thoại và chọn đáp án đúng",
      q: "Câu 13 (Question 2): Where is the pharmacy?",
      options: ["A. Next to the market", "B. Behind the market"],
      correct: 0,
      explain: "Transcript 'File nghe 12-13': 'Could you tell me how to get to the pharmacy? — Cross the road and take the second right. It's next to the market.' → hiệu thuốc nằm cạnh chợ ('A. Next to the market')."
    }
  ]
};
