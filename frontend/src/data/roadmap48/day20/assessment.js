window.Day20Assessment = {
  // 1. Bài tập hiển thị trực tiếp trong Tab "2. Ngữ Pháp" (Trích nguyên văn 100% từ file PDF UNIT 20 trang 6–8)
  quiz1: [
    { id: "d20-q1-1", q: "1. _______ is she? – She is 20 years old.", options: ["A. How old", "B. How far"], correct: 0, explain: "Câu trả lời nói về tuổi tác ('She is 20 years old') → chọn 'A. How old'." },
    { id: "d20-q1-2", q: "2. _______ do you swim? – Every weekend.", options: ["A. How many", "B. How often"], correct: 1, explain: "Câu trả lời chỉ tần suất ('Every weekend' - mỗi cuối tuần) → chọn 'B. How often'." },
    { id: "d20-q1-3", q: "3. ________ does it cost? - VND 50,000.", options: ["A. How long", "B. How much"], correct: 1, explain: "Câu hỏi có động từ 'cost' và câu trả lời là giá tiền ('VND 50,000') → chọn 'B. How much'." },
    { id: "d20-q1-4", q: "4. ______ dogs are there? - Five.", options: ["A. How many", "B. How often"], correct: 0, explain: "Phía sau có danh từ số nhiều 'dogs' và câu trả lời chỉ số lượng ('Five') → chọn 'A. How many'." }
  ],

  practice: [
    { id: "d20-p-1", q: "Question 1. _____ is she? - She is fine.", options: ["A. Why", "B. How"], correct: 1, explain: "Câu trả lời về tình trạng sức khoẻ ('She is fine') → dùng 'B. How'." },
    { id: "d20-p-2", q: "Question 2. _______ have you lived in Ha Noi? - Two months.", options: ["A. How much", "B. How long"], correct: 1, explain: "Thì Hiện tại hoàn thành ('have you lived') hỏi khoảng thời gian ('Two months') → dùng 'B. How long'." },
    { id: "d20-p-3", q: "Question 3. ______ do you travel to work? - I travel by bus.", options: ["A. How", "B. Why"], correct: 0, explain: "Câu trả lời về phương tiện đi lại ('by bus') → dùng 'A. How'." },
    { id: "d20-p-4", q: "Question 4. _____ is she crying? - Because she is sad.", options: ["A. How", "B. Why"], correct: 1, explain: "Câu trả lời bắt đầu bằng 'Because...' chỉ lý do → dùng 'B. Why'." },
    { id: "d20-p-5", q: "Question 5. _______ is your son? - He's 8 years old.", options: ["A. How many", "B. How old"], correct: 1, explain: "Câu trả lời nói về độ tuổi ('8 years old') → dùng 'B. How old'." },
    { id: "d20-p-6", q: "Question 6. _______ is it from your house to the hospital? - Two kilometers.", options: ["A. How far", "B. How often"], correct: 0, explain: "Cấu trúc 'How far is it from A to B?' hỏi khoảng cách ('Two kilometers') → chọn 'A. How far'." },
    { id: "d20-p-7", q: "Question 7. _______ children does she have? - Three.", options: ["A. How many", "B. How often"], correct: 0, explain: "'children' là danh từ đếm được số nhiều, câu trả lời chỉ số lượng ('Three') → chọn 'A. How many'." },
    { id: "d20-p-8", q: "Question 8. _______ was your day? - It was great.", options: ["A. Why", "B. How"], correct: 1, explain: "Hỏi cảm nhận/tính chất một ngày của bạn thế nào ('It was great') → dùng 'B. How'." },
    { id: "d20-p-9", q: "Question 9. _______ does it cost? - It costs VND 40,000.", options: ["A. How long", "B. How much"], correct: 1, explain: "Hỏi giá tiền với động từ 'cost' ('VND 40,000') → dùng 'B. How much'." },
    { id: "d20-p-10", q: "Question 10. _______ does he play football? – Every Tuesday.", options: ["A. How often", "B. How old"], correct: 0, explain: "Câu trả lời chỉ mức độ thường xuyên ('Every Tuesday' - thứ Ba hằng tuần) → dùng 'A. How often'." },
    { id: "d20-p-11", q: "Question 11. ______ are they happy? - Because they're having a party tonight.", options: ["A. Which", "B. Why"], correct: 1, explain: "Câu trả lời bắt đầu bằng 'Because...' giải thích lý do → chọn 'B. Why'." },
    { id: "d20-p-12", q: "Question 12. ______ is this shirt? - It costs VND 100,000.", options: ["A. How long", "B. How much"], correct: 1, explain: "Cấu trúc 'How much + to be + S?' hỏi giá chiếc áo ('VND 100,000') → chọn 'B. How much'." },
    { id: "d20-p-13", q: "Question 13. ________ people are there in your family? - Four.", options: ["A. How many", "B. How old"], correct: 0, explain: "'people' là danh từ số nhiều, hỏi số lượng thành viên trong gia đình ('Four') → chọn 'A. How many'." },
    { id: "d20-p-14", q: "Question 14. ______ did she go to the bank? – She went by train.", options: ["A. How", "B. Which"], correct: 0, explain: "Hỏi phương tiện di chuyển ('by train') → dùng 'A. How'." },
    { id: "d20-p-15", q: "Question 15. ______ room do you like? - I like the living room.", options: ["A. How", "B. Which"], correct: 1, explain: "Cấu trúc 'Which + danh từ (room) + trợ động từ + S + V?' hỏi sự lựa chọn căn phòng nào → chọn 'B. Which'." }
  ],

  // 2. ĐỀ THI ONLINE UNIT 20 (20 CÂU NGUYÊN VĂN TỪ FILE "THI ONLINE UNIT 20" + 5 HÌNH ẢNH GỐC)
  gatekeeperExam: [
    // BÀI 1: Chọn từ để hỏi phù hợp trong khung để điền vào chỗ trống (5 câu)
    // Khung từ trên hệ thống thi online: How much | Why | How often | How many | How
    {
      id: "gk20-1",
      type: "INPUT",
      section: "Bài 1: Chọn từ để hỏi phù hợp trong khung để điền vào chỗ trống (How much | Why | How often | How many | How)",
      prompt: "Câu 1: __________ was the film? – It was great!",
      answer: "How",
      acceptedAnswers: ["How", "how"],
      explain: "Hỏi cảm nhận/mức độ bộ phim thế nào ('It was great!') với cấu trúc 'How + to be + S?' → điền 'How'."
    },
    {
      id: "gk20-2",
      type: "INPUT",
      section: "Bài 1: Chọn từ để hỏi phù hợp trong khung để điền vào chỗ trống (How much | Why | How often | How many | How)",
      prompt: "Câu 2: __________ are you late? – Because it is raining.",
      answer: "Why",
      acceptedAnswers: ["Why", "why"],
      explain: "Câu trả lời giải thích lý do bằng 'Because it is raining' → điền 'Why'."
    },
    {
      id: "gk20-3",
      type: "INPUT",
      section: "Bài 1: Chọn từ để hỏi phù hợp trong khung để điền vào chỗ trống (How much | Why | How often | How many | How)",
      prompt: "Câu 3: __________ does this book cost? – It is VND 50,000.",
      answer: "How much",
      acceptedAnswers: ["How much", "how much"],
      explain: "Hỏi giá tiền cuốn sách ('VND 50,000') với động từ 'cost' → điền 'How much'."
    },
    {
      id: "gk20-4",
      type: "INPUT",
      section: "Bài 1: Chọn từ để hỏi phù hợp trong khung để điền vào chỗ trống (How much | Why | How often | How many | How)",
      prompt: "Câu 4: __________ do you water the plants? – Twice a week.",
      answer: "How often",
      acceptedAnswers: ["How often", "how often"],
      explain: "Câu trả lời chỉ tần suất ('Twice a week' - 2 lần một tuần) → điền 'How often'."
    },
    {
      id: "gk20-5",
      type: "INPUT",
      section: "Bài 1: Chọn từ để hỏi phù hợp trong khung để điền vào chỗ trống (How much | Why | How often | How many | How)",
      prompt: "Câu 5: __________ students are there in your class? – There are 41 students.",
      answer: "How many",
      acceptedAnswers: ["How many", "how many"],
      explain: "Phía sau có danh từ số nhiều 'students', hỏi số lượng học sinh trong lớp ('41 students') → điền 'How many'."
    },

    // BÀI 2: Dựa vào từ gợi ý, hãy viết câu hỏi cho mỗi bức tranh sau. KHÔNG cần thêm dấu hỏi chấm ở cuối câu (5 câu + 5 ảnh gốc)
    {
      id: "gk20-6",
      type: "INPUT",
      section: "Bài 2: Dựa vào từ gợi ý, viết câu hỏi cho mỗi bức tranh (KHÔNG cần thêm dấu hỏi chấm ở cuối câu)",
      imageHtml: `<div class="flex justify-start"><img src="./assets/roadmap48/day20/q1.jpeg" alt="Hình 1: Hai cậu bé đeo ba lô vẫy tay chào nhau" class="w-56 sm:w-64 h-auto rounded-xl border border-slate-200 shadow-sm object-contain bg-white" loading="lazy" /></div>`,
      prompt: "Câu 6 (Hình 1 — Gợi ý: How/you): A: Hello, Peter. ___________________?  |  B: I am fine, thank you.",
      answer: "How are you",
      acceptedAnswers: ["How are you", "how are you", "How are you?"],
      explain: "Câu hỏi thăm sức khoẻ cơ bản với to be 'are' đi cùng chủ ngữ 'you': 'How are you'."
    },
    {
      id: "gk20-7",
      type: "INPUT",
      section: "Bài 2: Dựa vào từ gợi ý, viết câu hỏi cho mỗi bức tranh (KHÔNG cần thêm dấu hỏi chấm ở cuối câu)",
      imageHtml: `<div class="flex justify-start"><img src="./assets/roadmap48/day20/q2.jpeg" alt="Hình 2: Chiếc mũ lưỡi trai gắn mác giá đỏ" class="w-48 sm:w-56 h-auto rounded-xl border border-slate-200 shadow-sm object-contain bg-white" loading="lazy" /></div>`,
      prompt: "Câu 7 (Hình 2 — Gợi ý: How much/ this hat/ cost): A: ____________________________?  |  B: It is VND 40,000.",
      answer: "How much does this hat cost",
      acceptedAnswers: ["How much does this hat cost", "how much does this hat cost", "How much does this hat cost?"],
      explain: "Chủ ngữ số ít 'this hat' ở thì hiện tại đơn mượn trợ động từ 'does' + động từ nguyên mẫu 'cost': 'How much does this hat cost'."
    },
    {
      id: "gk20-8",
      type: "INPUT",
      section: "Bài 2: Dựa vào từ gợi ý, viết câu hỏi cho mỗi bức tranh (KHÔNG cần thêm dấu hỏi chấm ở cuối câu)",
      imageHtml: `<div class="flex justify-start"><img src="./assets/roadmap48/day20/q3.jpeg" alt="Hình 3: Ba chú mèo ngồi cạnh nhau" class="w-56 sm:w-64 h-auto rounded-xl border border-slate-200 shadow-sm object-contain bg-white" loading="lazy" /></div>`,
      prompt: "Câu 8 (Hình 3 — Gợi ý: How many/ cats/ you/ have): A: _____________________________?  |  B: I have 3 cats.",
      answer: "How many cats do you have",
      acceptedAnswers: ["How many cats do you have", "how many cats do you have", "How many cats do you have?"],
      explain: "Cấu trúc hỏi số lượng: 'How many + danh từ số nhiều (cats) + trợ động từ (do) + S (you) + V (have)' → 'How many cats do you have'."
    },
    {
      id: "gk20-9",
      type: "INPUT",
      section: "Bài 2: Dựa vào từ gợi ý, viết câu hỏi cho mỗi bức tranh (KHÔNG cần thêm dấu hỏi chấm ở cuối câu)",
      imageHtml: `<div class="flex justify-start"><img src="./assets/roadmap48/day20/q4.jpeg" alt="Hình 4: Biểu tượng danh lam thắng cảnh thủ đô Hà Nội (HANOI)" class="w-64 sm:w-72 h-auto rounded-xl border border-slate-200 shadow-sm object-contain bg-white" loading="lazy" /></div>`,
      prompt: "Câu 9 (Hình 4 — Gợi ý: How/ long/ you/ lived/ Hanoi): A: ________________________________?  |  B: For 5 years.",
      answer: "How long have you lived in Hanoi",
      acceptedAnswers: [
        "How long have you lived in Hanoi",
        "how long have you lived in hanoi",
        "How long have you lived in Ha Noi",
        "how long have you lived in ha noi",
        "How long have you lived in Hanoi?"
      ],
      explain: "Cấu trúc hỏi khoảng thời gian ở Hiện tại hoàn thành ('For 5 years'): 'How long + have + you + lived + in Hanoi'."
    },
    {
      id: "gk20-10",
      type: "INPUT",
      section: "Bài 2: Dựa vào từ gợi ý, viết câu hỏi cho mỗi bức tranh (KHÔNG cần thêm dấu hỏi chấm ở cuối câu)",
      imageHtml: `<div class="flex justify-start"><img src="./assets/roadmap48/day20/q5.jpeg" alt="Hình 5: Cậu bé run rẩy vì lạnh bên người tuyết mùa đông" class="w-48 sm:w-56 h-auto rounded-xl border border-slate-200 shadow-sm object-contain bg-white" loading="lazy" /></div>`,
      prompt: "Câu 10 (Hình 5 — Gợi ý: Why/you/hate/winter?): A: _______________________________?  |  B: Because it is cold.",
      answer: "Why do you hate winter",
      acceptedAnswers: [
        "Why do you hate winter",
        "why do you hate winter",
        "Why do you hate the winter",
        "Why do you hate winter?"
      ],
      explain: "Cấu trúc hỏi lý do ở Hiện tại đơn với động từ thường 'hate' và chủ ngữ 'you': 'Why + do + you + hate + winter'."
    },

    // BÀI 3: Chọn đáp án đúng A, B hoặc C (10 câu trắc nghiệm)
    {
      id: "gk20-11",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 11 (Question 1): _______ do you go to the library? – Once a week.",
      options: ["A. How often", "B. Why", "C. How far"],
      correct: 0,
      explain: "Câu trả lời chỉ tần suất ('Once a week' - mỗi tuần 1 lần) → chọn 'A. How often'."
    },
    {
      id: "gk20-12",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 12 (Question 2): _______ were you late today? – Because I was tired.",
      options: ["A. Which", "B. How", "C. Why"],
      correct: 2,
      explain: "Câu trả lời giải thích nguyên nhân bằng 'Because I was tired' → chọn 'C. Why'."
    },
    {
      id: "gk20-13",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 13 (Question 3): _______ is it from your house to your school? – It's 1 kilometre.",
      options: ["A. Why", "B. Which", "C. How far"],
      correct: 2,
      explain: "Cấu trúc hỏi khoảng cách 'How far is it from A to B?' ('It's 1 kilometre') → chọn 'C. How far'."
    },
    {
      id: "gk20-14",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 14 (Question 4): _______ essays did you write? – Three essays.",
      options: ["A. Why", "B. How many", "C. How"],
      correct: 1,
      explain: "'essays' là danh từ số nhiều, câu trả lời nêu số lượng ('Three essays') → chọn 'B. How many'."
    },
    {
      id: "gk20-15",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 15 (Question 5): _______ do you go to work every day? – By bus.",
      options: ["A. Why", "B. What", "C. How"],
      correct: 2,
      explain: "Câu trả lời chỉ phương tiện đi lại ('By bus') → chọn 'C. How'."
    },
    {
      id: "gk20-16",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 16 (Question 6): _______ vase did Tim break? – The yellow vase.",
      options: ["A. Why", "B. Which", "C. How"],
      correct: 1,
      explain: "Đi kèm danh từ 'vase' để hỏi chiếc bình cụ thể nào ('The yellow vase') → chọn 'B. Which'."
    },
    {
      id: "gk20-17",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 17 (Question 7): _______ is your mother? – She is fine.",
      options: ["A. How many", "B. How often", "C. How"],
      correct: 2,
      explain: "Hỏi thăm sức khoẻ ('She is fine') → chọn 'C. How'."
    },
    {
      id: "gk20-18",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 18 (Question 8): How _______ is your daughter? – She's 10 years old.",
      options: ["A. old", "B. many", "C. much"],
      correct: 0,
      explain: "Hỏi tuổi ('She's 10 years old') dùng cụm 'How old' → chọn 'A. old'."
    },
    {
      id: "gk20-19",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 19 (Question 9): _______ are you eating that cake? – Because I'm hungry.",
      options: ["A. Why", "B. Which", "C. How"],
      correct: 0,
      explain: "Câu trả lời bắt đầu bằng 'Because I'm hungry' chỉ lý do → chọn 'A. Why'."
    },
    {
      id: "gk20-20",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 20 (Question 10): _______ has your father worked in the factory? – For 3 years.",
      options: ["A. How far", "B. What", "C. How long"],
      correct: 2,
      explain: "Hỏi khoảng thời gian làm việc với thì Hiện tại hoàn thành ('For 3 years') → chọn 'C. How long'."
    }
  ]
};
