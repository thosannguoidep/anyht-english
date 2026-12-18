window.Day16Assessment = {
  // 1. Bài tập hiển thị trực tiếp trong Tab "2. Ngữ Pháp" (Trích nguyên văn trang 3–4 PDF UNIT 16)
  quiz1: [
    { id: "d16-q1-1", q: "Question 1. I believe they will ______ the match.", options: ["A. win", "B. won"], correct: 0, explain: "Phía sau trợ động từ 'will', động từ giữ nguyên thể → 'A. win'." },
    { id: "d16-q1-2", q: "Question 2. Will she come to your party? – Yes, she ______.", options: ["A. won't", "B. will"], correct: 1, explain: "Câu trả lời khẳng định 'Yes' cho câu hỏi 'Will she...?' là 'Yes, she will' → 'B. will'." },
    { id: "d16-q1-3", q: "Question 3. We ______ you the letter soon.", options: ["A. will send", "B. will sending"], correct: 0, explain: "Có dấu hiệu 'soon' (sớm) và sau 'will' cộng động từ nguyên thể → 'A. will send'." },
    { id: "d16-q1-4", q: "Question 4. I think James ________ tomorrow.", options: ["A. will arrive", "B. arrived"], correct: 0, explain: "Có 'I think' + trạng ngữ tương lai 'tomorrow' → 'A. will arrive'." }
  ],

  practice: [
    { id: "d16-p-1", q: "Question 1. I'm sure that you will ______ the party.", options: ["A. enjoy", "B. enjoyed"], correct: 0, explain: "Phía sau 'will', động từ giữ nguyên thể → 'A. enjoy'." },
    { id: "d16-p-2", q: "Question 2. They won't ______ us money.", options: ["A. lending", "B. lend"], correct: 1, explain: "Phía sau 'won't' (will not), động từ giữ nguyên thể → 'B. lend'." },
    { id: "d16-p-3", q: "Question 3. I think it ______ a lovely day tomorrow.", options: ["A. was", "B. will be"], correct: 1, explain: "Dự đoán với 'I think' + 'tomorrow' → chia tương lai đơn: 'B. will be'." },
    { id: "d16-p-4", q: "Question 4. I will _______ these plants for you.", options: ["A. water", "B. watered"], correct: 0, explain: "Sau 'will' cộng động từ nguyên thể 'water' (tưới nước) → 'A. water'." },
    { id: "d16-p-5", q: "Question 5. I don't think he _______ tonight.", options: ["A. will leave", "B. will leaving"], correct: 0, explain: "Dự đoán tương lai với 'I don't think' + 'tonight'; sau 'will' dùng nguyên thể → 'A. will leave'." },
    { id: "d16-p-6", q: "Question 6. You look tired. I ______ you carry this suitcase.", options: ["A. will help", "B. will helped"], correct: 0, explain: "Lời đề nghị giúp đỡ ngay lúc nói ('Bạn trông mệt quá. Để tôi giúp...') + sau 'will' dùng V nguyên mẫu → 'A. will help'." },
    { id: "d16-p-7", q: "Question 7. I suppose it _______ next week.", options: ["A. will rain", "B. rained"], correct: 0, explain: "Dự đoán với 'I suppose' + 'next week' → 'A. will rain'." },
    { id: "d16-p-8", q: "Question 8. I think they _______ the match.", options: ["A. cancel", "B. will cancel"], correct: 1, explain: "Dự đoán tương lai với 'I think' → chia tương lai đơn: 'B. will cancel'." },
    { id: "d16-p-9", q: "Question 9. I believe she _______ next month.", options: ["A. returned", "B. will return"], correct: 1, explain: "Niềm tin về tương lai với 'I believe' + 'next month' → 'B. will return'." },
    { id: "d16-p-10", q: "Question 10. A: Do you want a drink? — B: I ______ an orange juice.", options: ["A. will have", "B. will having"], correct: 0, explain: "Quyết định gọi đồ uống ngay tại thời điểm nói; sau 'will' dùng nguyên mẫu → 'A. will have'." },
    { id: "d16-p-11", q: "Question 11. Are you hungry? Wait. I ______ lunch for you.", options: ["A. cooking", "B. will cook"], correct: 1, explain: "Quyết định/lời đề nghị nấu bữa trưa ngay thời điểm nói → 'B. will cook'." },
    { id: "d16-p-12", q: "Question 12. I'm sure you _______ a great time in Paris.", options: ["A. have", "B. will have"], correct: 1, explain: "Dự đoán chắc chắn về chuyến đi tương lai với 'I'm sure' → 'B. will have'." },
    { id: "d16-p-13", q: "Question 13. I believe you _______ better soon.", options: ["A. will feel", "B. have felt"], correct: 0, explain: "Có 'I believe' và trạng từ tương lai 'soon' (sớm thôi) → 'A. will feel'." },
    { id: "d16-p-14", q: "Question 14. A: I'm cold. — B: I _______ on the heater.", options: ["A. will turn", "B. will turned"], correct: 0, explain: "Quyết định bật máy sưởi ngay lúc nghe bạn nói lạnh; sau 'will' dùng nguyên mẫu → 'A. will turn'." },
    { id: "d16-p-15", q: "Question 15. I think he _____ a perfect partner in the future.", options: ["A. will find", "B. has found"], correct: 0, explain: "Có 'I think' và 'in the future' (trong tương lai) → 'A. will find'." }
  ],

  // 2. ĐỀ THI ONLINE UNIT 16 (20 CÂU NGUYÊN VĂN TỪ FILE "THI ONLINE UNIT 16" + 5 HÌNH ẢNH GỐC)
  gatekeeperExam: [
    // BÀI 1: Chia dạng thì tương lai đơn của các động từ trong ngoặc (5 câu)
    {
      id: "gk16-1",
      type: "INPUT",
      section: "Bài 1: Chia dạng thì tương lai đơn của các động từ trong ngoặc (Nghi vấn 2 chỗ trống viết dạng: Will - tell)",
      prompt: "Câu 1 (Question 1): They _____________ (return) home tonight.",
      answer: "will return",
      acceptedAnswers: ["will return", "'ll return"],
      explain: "Có dấu hiệu 'tonight', khẳng định tương lai đơn: will + V(nguyên thể) → will return."
    },
    {
      id: "gk16-2",
      type: "INPUT",
      section: "Bài 1: Chia dạng thì tương lai đơn của các động từ trong ngoặc (Nghi vấn 2 chỗ trống viết dạng: Will - tell)",
      prompt: "Câu 2 (Question 2): We _____________ (be) better soon.",
      answer: "will be",
      acceptedAnswers: ["will be", "'ll be"],
      explain: "Có dấu hiệu 'soon', sau 'will' động từ to be giữ nguyên là 'be' → will be."
    },
    {
      id: "gk16-3",
      type: "INPUT",
      section: "Bài 1: Chia dạng thì tương lai đơn của các động từ trong ngoặc (Nghi vấn 2 chỗ trống viết dạng: Will - tell)",
      prompt: "Câu 3 (Question 3): ______ he _______ (tell) a story tomorrow?",
      answer: "Will - tell",
      acceptedAnswers: ["Will - tell", "Will – tell", "will - tell", "will tell", "Will / tell"],
      explain: "Câu nghi vấn tương lai đơn với 'tomorrow': đảo 'Will' lên trước chủ ngữ 'he', động từ giữ nguyên thể 'tell' → Will - tell."
    },
    {
      id: "gk16-4",
      type: "INPUT",
      section: "Bài 1: Chia dạng thì tương lai đơn của các động từ trong ngoặc (Nghi vấn 2 chỗ trống viết dạng: Will - tell)",
      prompt: "Câu 4 (Question 4): I _____________ (lend) him the book next week.",
      answer: "will lend",
      acceptedAnswers: ["will lend", "'ll lend"],
      explain: "Có dấu hiệu 'next week', khẳng định tương lai đơn → will lend."
    },
    {
      id: "gk16-5",
      type: "INPUT",
      section: "Bài 1: Chia dạng thì tương lai đơn của các động từ trong ngoặc (Nghi vấn 2 chỗ trống viết dạng: Will - tell)",
      prompt: "Câu 5 (Question 5): Quang _____________ (not sell) his car next year.",
      answer: "won't sell",
      acceptedAnswers: ["won't sell", "will not sell"],
      explain: "Có dấu hiệu 'next year', thể phủ định tương lai đơn: won't (hoặc will not) + sell → won't sell."
    },

    // BÀI 2: Dựa vào các hình ảnh, viết câu trả lời cho các câu hỏi sau (5 câu + ảnh gốc trích từ PDF)
    {
      id: "gk16-6",
      type: "INPUT",
      section: "Bài 2: Dựa vào các hình ảnh, viết câu trả lời phù hợp (Chỉ viết từ còn thiếu, KHÔNG đặt dấu chấm ở cuối câu)",
      imageHtml: `<div class="flex justify-start"><img src="./assets/roadmap48/day16/q1.jpeg" alt="Hình 1: Cậu bé đội mũ bảo hiểm đi xe đạp" class="w-48 sm:w-56 h-auto rounded-xl border border-slate-200 shadow-sm object-contain bg-white" loading="lazy" /></div>`,
      prompt: "Câu 6 (Hình 1): Will the boy travel by car?  →  - No, __________.",
      answer: "he won't",
      acceptedAnswers: ["he won't", "he will not", "No, he won't", "No, he will not", "no he won't"],
      explain: "Trong hình cậu bé đi bằng xe đạp (không đi bằng ô tô); 'the boy' thay bằng đại từ 'he', trả lời phủ định sau 'No,' là: 'he won't' (hoặc 'he will not')."
    },
    {
      id: "gk16-7",
      type: "INPUT",
      section: "Bài 2: Dựa vào các hình ảnh, viết câu trả lời phù hợp (Chỉ viết từ còn thiếu, KHÔNG đặt dấu chấm ở cuối câu)",
      imageHtml: `<div class="flex justify-start"><img src="./assets/roadmap48/day16/q2.jpeg" alt="Hình 2: Thức dậy lúc đồng hồ chỉ đúng 6 giờ" class="w-48 sm:w-56 h-auto rounded-xl border border-slate-200 shadow-sm object-contain bg-white" loading="lazy" /></div>`,
      prompt: "Câu 7 (Hình 2): Will you get up at 6.00 tomorrow?  →  - _______________.",
      answer: "Yes, I will",
      acceptedAnswers: ["Yes, I will", "yes I will", "yes, i will"],
      explain: "Trong hình bé thức dậy tắt chuông báo thức khi đồng hồ treo tường chỉ đúng 6 giờ; câu hỏi 'Will you...?' trả lời khẳng định: 'Yes, I will'."
    },
    {
      id: "gk16-8",
      type: "INPUT",
      section: "Bài 2: Dựa vào các hình ảnh, viết câu trả lời phù hợp (Chỉ viết từ còn thiếu, KHÔNG đặt dấu chấm ở cuối câu)",
      imageHtml: `<div class="flex justify-start"><img src="./assets/roadmap48/day16/q3.jpeg" alt="Hình 3: Các bạn nhỏ đang ngồi xem hoạt hình trên TV" class="w-52 sm:w-60 h-auto rounded-xl border border-slate-200 shadow-sm object-contain bg-white" loading="lazy" /></div>`,
      prompt: "Câu 8 (Hình 3): Will they watch a cartoon tonight?  →  - _______________.",
      answer: "Yes, they will",
      acceptedAnswers: ["Yes, they will", "yes they will"],
      explain: "Trong hình 3 bạn nhỏ đang ngồi xem phim hoạt hình trên TV; câu hỏi 'Will they...?' trả lời khẳng định: 'Yes, they will'."
    },
    {
      id: "gk16-9",
      type: "INPUT",
      section: "Bài 2: Dựa vào các hình ảnh, viết câu trả lời phù hợp (Chỉ viết từ còn thiếu, KHÔNG đặt dấu chấm ở cuối câu)",
      imageHtml: `<div class="flex justify-start"><img src="./assets/roadmap48/day16/q4.jpeg" alt="Hình 4: Cậu bé mang dép xỏ ngón (mũi tên chỉ vào đôi dép)" class="w-44 sm:w-52 h-auto rounded-xl border border-slate-200 shadow-sm object-contain bg-white" loading="lazy" /></div>`,
      prompt: "Câu 9 (Hình 4): Will he wear shoes to the party?  →  - No, _______________.",
      answer: "he won't",
      acceptedAnswers: ["he won't", "he will not", "No, he won't", "No, he will not", "no he won't"],
      explain: "Trong hình mũi tên chỉ vào đôi dép (cậu ấy đi dép chứ không đi giày/shoes); câu hỏi 'Will he...?' trả lời phủ định sau 'No,' là: 'he won't'."
    },
    {
      id: "gk16-10",
      type: "INPUT",
      section: "Bài 2: Dựa vào các hình ảnh, viết câu trả lời phù hợp (Chỉ viết từ còn thiếu, KHÔNG đặt dấu chấm ở cuối câu)",
      imageHtml: `<div class="flex justify-start"><img src="./assets/roadmap48/day16/q5.jpeg" alt="Hình 5: Hai bạn nhỏ mặc đồng phục đi tới trường" class="w-56 sm:w-64 h-auto rounded-xl border border-slate-200 shadow-sm object-contain bg-white" loading="lazy" /></div>`,
      prompt: "Câu 10 (Hình 5): Will your kids go to school tomorrow?  →  - _______________.",
      answer: "Yes, they will",
      acceptedAnswers: ["Yes, they will", "yes they will"],
      explain: "Trong hình hai bạn nhỏ mặc đồng phục vui vẻ đến trường (SCHOOL); 'your kids' số nhiều thay bằng 'they' → trả lời khẳng định: 'Yes, they will'."
    },

    // BÀI 3: Chọn đáp án đúng A, B hoặc C (10 câu)
    {
      id: "gk16-11",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 11 (Question 1): This bag is so big. I _______ it for you.",
      options: ["A. will carry", "B. carried", "C. have carried"],
      correct: 0,
      explain: "Lời đề nghị giúp đỡ ngay thời điểm nói ('Chiếc túi này to quá. Để tôi xách giúp bạn.') → 'A. will carry'."
    },
    {
      id: "gk16-12",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 12 (Question 2): They _______ the meeting soon.",
      options: ["A. cancelled", "B. have cancelled", "C. will cancel"],
      correct: 2,
      explain: "Có dấu hiệu tương lai 'soon' (sớm) → chia tương lai đơn: 'C. will cancel'."
    },
    {
      id: "gk16-13",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 13 (Question 3): I don't think it _______ tomorrow.",
      options: ["A. rains", "B. will rain", "C. rained"],
      correct: 1,
      explain: "Dự đoán với 'I don't think' + 'tomorrow' → chia tương lai đơn: 'B. will rain'."
    },
    {
      id: "gk16-14",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 14 (Question 4): It's cold. I _______ on the heater.",
      options: ["A. is turning", "B. will turn", "C. turned"],
      correct: 1,
      explain: "Quyết định tức thời tại thời điểm nói ('Trời lạnh quá. Tôi sẽ bật máy sưởi lên.') → 'B. will turn'."
    },
    {
      id: "gk16-15",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 15 (Question 5): We _______ a new house next year.",
      options: ["A. didn't buy", "B. haven't bought", "C. won't buy"],
      correct: 2,
      explain: "Có trạng ngữ chỉ thời gian tương lai 'next year' (năm sau) → 'C. won't buy'."
    },
    {
      id: "gk16-16",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 16 (Question 6): I think she _______ back tomorrow.",
      options: ["A. will go", "B. goes", "C. went"],
      correct: 0,
      explain: "Dự đoán với 'I think' + 'tomorrow' → chia tương lai đơn: 'A. will go'."
    },
    {
      id: "gk16-17",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 17 (Question 7): _______ you write your essay tonight?",
      options: ["A. Will", "B. Are", "C. Have"],
      correct: 0,
      explain: "Có trạng ngữ tương lai 'tonight' và động từ nguyên thể 'write' → đảo 'A. Will' lên đầu câu."
    },
    {
      id: "gk16-18",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 18 (Question 8): I think it _______ hot tomorrow.",
      options: ["A. was", "B. is", "C. will be"],
      correct: 2,
      explain: "Dự đoán với 'I think' + 'tomorrow' đi kèm tính từ 'hot' → 'C. will be'."
    },
    {
      id: "gk16-19",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 19 (Question 9): Your parents _______ your dog soon.",
      options: ["A. feed", "B. will feed", "C. don't feed"],
      correct: 1,
      explain: "Có trạng từ chỉ tương lai 'soon' (sớm) → chia tương lai đơn: 'B. will feed'."
    },
    {
      id: "gk16-20",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án đúng A, B hoặc C (10 câu)",
      q: "Câu 20 (Question 10): Freddy _______ a picture next week.",
      options: ["A. have brought", "B. bring", "C. will bring"],
      correct: 2,
      explain: "Có trạng ngữ thời gian tương lai 'next week' (tuần tới) → chia tương lai đơn: 'C. will bring'."
    }
  ]
};
