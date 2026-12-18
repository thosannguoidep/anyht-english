window.Day13Assessment = {
  // 1. Bài tập áp dụng trực tiếp trong Tab "2. Ngữ Pháp"
  quiz1: [
    { id: "d13-q1-1", q: "Question 1. We _______ at home last night.", options: ["A. wasn't", "B. weren't"], correct: 1, explain: "Chủ ngữ số nhiều 'We' ở quá khứ đơn ('last night') đi với 'B. weren't'." },
    { id: "d13-q1-2", q: "Question 2. Lucy _______ busy last night.", options: ["A. wasn't", "B. weren't"], correct: 0, explain: "Chủ ngữ tên riêng số ít 'Lucy' đi với 'A. wasn't'." },
    { id: "d13-q1-3", q: "Question 3. The vegetables _______ fresh yesterday.", options: ["A. wasn't", "B. weren't"], correct: 1, explain: "'The vegetables' là danh từ số nhiều (có -s) nên dùng 'B. weren't'." }
  ],

  quiz2: [
    { id: "d13-q2-1", q: "Question 1. My brother _______ the bill last night.", options: ["A. didn't pay", "B. didn't paid"], correct: 0, explain: "Sau trợ động từ 'didn't', động từ chính giữ nguyên thể: 'A. didn't pay'." },
    { id: "d13-q2-2", q: "Question 2. Daniel _______ up late yesterday.", options: ["A. doesn't get", "B. didn't get"], correct: 1, explain: "Có dấu hiệu quá khứ 'yesterday' nên dùng 'B. didn't get'." },
    { id: "d13-q2-3", q: "Question 3. My sister _______ new shoes last month.", options: ["A. didn't buy", "B. don't buy"], correct: 0, explain: "Có dấu hiệu 'last month' (tháng trước) nên chia phủ định quá khứ đơn: 'A. didn't buy'." }
  ],

  quiz3: [
    { id: "d13-q3-1", q: "Question 1. _______ it hot yesterday?", options: ["A. Was", "B. Were"], correct: 0, explain: "Chủ ngữ 'it' đi với tính từ 'hot' ở quá khứ ('yesterday') → đảo 'A. Was' lên đầu câu." },
    { id: "d13-q3-2", q: "Question 2. _______ the party last week funny?", options: ["A. Were", "B. Was"], correct: 1, explain: "Chủ ngữ 'the party' (bữa tiệc - số ít) đi với tính từ 'funny' → chọn 'B. Was'." },
    { id: "d13-q3-3", q: "Question 3. _______ they at the airport yesterday?", options: ["A. Was", "B. Were"], correct: 1, explain: "Chủ ngữ số nhiều 'they' đi với cụm nơi chốn 'at the airport' → chọn 'B. Were'." }
  ],

  practice: [
    { id: "d13-p-1", q: "Question 1. _______ your father work at a factory in 2014?", options: ["A. Does", "B. Did"], correct: 1, explain: "Có mốc năm quá khứ 'in 2014' và động từ thường nguyên thể 'work' → mượn trợ động từ 'B. Did'." },
    { id: "d13-p-2", q: "Question 2. Did your child _______ a hat to school yesterday?", options: ["A. wore", "B. wear"], correct: 1, explain: "Câu hỏi đã có 'Did' ở đầu câu nên động từ chính phải ở dạng nguyên thể: 'B. wear'." },
    { id: "d13-p-3", q: "Question 3. _______ they win the contest last Sunday?", options: ["A. Did", "B. Were"], correct: 0, explain: "Trong câu có động từ thường nguyên thể 'win' nên mượn trợ động từ 'A. Did'." },
    { id: "d13-p-4", q: "Question 4. Did the baby cry last night? — No, he _______.", options: ["A. wasn't", "B. didn't"], correct: 1, explain: "Câu hỏi bắt đầu bằng 'Did' thì câu trả lời ngắn phủ định dùng 'B. didn't'." }
  ],

  // 2. ĐỀ THI ONLINE UNIT 13 (20 CÂU TRÍCH XUẤT 100% TỪ FILE "Thì quá khứ đơn thể phủ định và nghi vấn.pdf")
  gatekeeperExam: [
    // BÀI 1: Chia dạng quá khứ đơn của các động từ trong ngoặc (5 câu)
    // Lưu ý từ đề gốc: Đối với nghi vấn, ghi câu trả lời như sau: Did – break
    {
      id: "gk13-1",
      type: "INPUT",
      section: "Bài 1: Chia dạng quá khứ đơn của các động từ trong ngoặc (Nghi vấn ghi dạng: Did - break)",
      prompt: "Câu 1: My brother ____________ (not/pay) the bill last night.",
      answer: "didn't pay",
      acceptedAnswers: ["didn't pay", "did not pay"],
      explain: "Có dấu hiệu 'last night', thể phủ định với động từ thường 'pay': didn't + V(nguyên thể) → didn't pay."
    },
    {
      id: "gk13-2",
      type: "INPUT",
      section: "Bài 1: Chia dạng quá khứ đơn của các động từ trong ngoặc (Nghi vấn ghi dạng: Did - break)",
      prompt: "Câu 2: _______ they _______ (win) the contest last Sunday?",
      answer: "Did - win",
      acceptedAnswers: ["Did - win", "Did – win", "did - win", "did win", "Did / win"],
      explain: "Câu nghi vấn quá khứ đơn với động từ thường 'win': đảo 'Did' lên trước chủ ngữ 'they', động từ giữ nguyên thể 'win' → Did - win."
    },
    {
      id: "gk13-3",
      type: "INPUT",
      section: "Bài 1: Chia dạng quá khứ đơn của các động từ trong ngoặc (Nghi vấn ghi dạng: Did - break)",
      prompt: "Câu 3: We ____________ (be/not) at home last night.",
      answer: "weren't",
      acceptedAnswers: ["weren't", "were not"],
      explain: "Chủ ngữ số nhiều 'We' đi với to be phủ định ở quá khứ đơn ('last night') → weren't (hoặc were not)."
    },
    {
      id: "gk13-4",
      type: "INPUT",
      section: "Bài 1: Chia dạng quá khứ đơn của các động từ trong ngoặc (Nghi vấn ghi dạng: Did - break)",
      prompt: "Câu 4: They ____________ (not/ come) to the meeting yesterday.",
      answer: "didn't come",
      acceptedAnswers: ["didn't come", "did not come"],
      explain: "Có dấu hiệu 'yesterday', phủ định động từ thường 'come' → didn't come."
    },
    {
      id: "gk13-5",
      type: "INPUT",
      section: "Bài 1: Chia dạng quá khứ đơn của các động từ trong ngoặc (Nghi vấn ghi dạng: Did - break)",
      prompt: "Câu 5: _______ it _______ (rain) last week?",
      answer: "Did - rain",
      acceptedAnswers: ["Did - rain", "Did – rain", "did - rain", "did rain", "Did / rain"],
      explain: "Câu nghi vấn quá khứ đơn với động từ thường 'rain' ('last week') → Did - rain."
    },

    // BÀI 2: Dựa vào các hình ảnh, viết câu trả lời phù hợp cho mỗi câu hỏi sau (5 câu)
    // Lưu ý từ đề gốc: Chỉ viết từ còn thiếu và KHÔNG thêm dấu chấm ở cuối câu.
    {
      id: "gk13-6",
      type: "INPUT",
      section: "Bài 2: Dựa vào hình ảnh minh họa, viết phần trả lời còn thiếu (Không thêm dấu chấm cuối câu)",
      imageHtml: `<div class="flex items-center gap-3 p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900"><span class="text-2xl shrink-0">✈️🧳👨‍👩‍👧</span><div><strong>Hình 1 trong PDF:</strong> Gia đình (bố, mẹ và con gái) đang kéo vali đứng ngay trước nhà ga sân bay (airport).</div></div>`,
      prompt: "Câu 6 (Hình 1): Were they at the airport?  →  - Yes, they __________.",
      answer: "were",
      acceptedAnswers: ["were", "Yes, they were", "yes they were"],
      explain: "Gia đình đang ở sân bay → Câu hỏi 'Were they...?' trả lời khẳng định: 'Yes, they were.' (từ còn thiếu là 'were')."
    },
    {
      id: "gk13-7",
      type: "INPUT",
      section: "Bài 2: Dựa vào hình ảnh minh họa, viết phần trả lời còn thiếu (Không thêm dấu chấm cuối câu)",
      imageHtml: `<div class="flex items-center gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900"><span class="text-2xl shrink-0">👦🏏🏺💥</span><div><strong>Hình 2 trong PDF:</strong> Cậu bé cầm gậy bóng chày đứng cạnh chiếc bình hoa màu xanh bị vỡ tan dưới sàn.</div></div>`,
      prompt: "Câu 7 (Hình 2): Did the boy break the vase?  →  - __________________.",
      answer: "Yes, he did",
      acceptedAnswers: ["Yes, he did", "yes he did"],
      explain: "Chiếc bình đã bị cậu bé làm vỡ; 'the boy' thay bằng đại từ 'he', câu hỏi 'Did...?' trả lời khẳng định: 'Yes, he did'."
    },
    {
      id: "gk13-8",
      type: "INPUT",
      section: "Bài 2: Dựa vào hình ảnh minh họa, viết phần trả lời còn thiếu (Không thêm dấu chấm cuối câu)",
      imageHtml: `<div class="flex items-center gap-3 p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-900"><span class="text-2xl shrink-0">🌙👶😴🛏️</span><div><strong>Hình 3 trong PDF:</strong> Em bé đang nằm ngủ rất ngon lành trong cũi vào ban đêm (không hề khóc).</div></div>`,
      prompt: "Câu 8 (Hình 3): Did the baby cry last night?  →  - No, __________________.",
      answer: "he didn't",
      acceptedAnswers: [
        "he didn't", "she didn't", "it didn't",
        "he did not", "she did not", "it did not",
        "No, he didn't", "No, she didn't", "No, it didn't"
      ],
      explain: "Em bé ngủ ngon (không khóc); câu hỏi 'Did the baby...?' trả lời phủ định: 'No, he didn't' (hoặc 'she didn't' / 'it didn't')."
    },
    {
      id: "gk13-9",
      type: "INPUT",
      section: "Bài 2: Dựa vào hình ảnh minh họa, viết phần trả lời còn thiếu (Không thêm dấu chấm cuối câu)",
      imageHtml: `<div class="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900"><span class="text-2xl shrink-0">🛏️✨🪴</span><div><strong>Hình 4 trong PDF:</strong> Căn phòng ngủ được dọn dẹp rất sạch sẽ, chăn gối phẳng phiu, ngăn nắp (tidy).</div></div>`,
      prompt: "Câu 9 (Hình 4): Was their bedroom tidy?  →  - _____________________.",
      answer: "Yes, it was",
      acceptedAnswers: ["Yes, it was", "yes it was"],
      explain: "'their bedroom' là danh từ số ít chỉ vật nên thay bằng 'it'; câu hỏi 'Was...?' trả lời khẳng định: 'Yes, it was'."
    },
    {
      id: "gk13-10",
      type: "INPUT",
      section: "Bài 2: Dựa vào hình ảnh minh họa, viết phần trả lời còn thiếu (Không thêm dấu chấm cuối câu)",
      imageHtml: `<div class="flex items-center gap-3 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900"><span class="text-2xl shrink-0">🧑👕👖🎒</span><div><strong>Hình 5 trong PDF:</strong> Bạn Hùng mặc áo phông đỏ, quần dài và đeo ba lô đi học (không mặc bộ vest/suit).</div></div>`,
      prompt: "Câu 10 (Hình 5): Did Hung wear a suit to school?  →  - _____________________.",
      answer: "No, he didn't",
      acceptedAnswers: ["No, he didn't", "No, he did not", "no he didn't", "no he did not"],
      explain: "Hùng mặc áo phông chứ không mặc vest (suit); thay 'Hung' bằng 'he', trả lời phủ định cho 'Did...?' là: 'No, he didn't'."
    },

    // BÀI 3: Chọn đáp án phù hợp A, B hoặc C (10 câu trắc nghiệm)
    {
      id: "gk13-11",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án phù hợp A, B hoặc C (10 câu)",
      q: "Câu 11 (Question 1): My parents _______ the old house in 2000.",
      options: ["A. didn't sell", "B. don't sell", "C. doesn't sell"],
      correct: 0,
      explain: "Có mốc thời gian quá khứ 'in 2000' nên dùng phủ định quá khứ đơn: 'A. didn't sell'."
    },
    {
      id: "gk13-12",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án phù hợp A, B hoặc C (10 câu)",
      q: "Câu 12 (Question 2): _______ your father work at a factory in 2014?",
      options: ["A. Does", "B. Do", "C. Did"],
      correct: 2,
      explain: "Mốc năm quá khứ 'in 2014' và động từ nguyên thể 'work' → đảo trợ động từ 'C. Did' lên đầu câu."
    },
    {
      id: "gk13-13",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án phù hợp A, B hoặc C (10 câu)",
      q: "Câu 13 (Question 3): Daniel _______ up late yesterday.",
      options: ["A. doesn't get", "B. don't get", "C. didn't get"],
      correct: 2,
      explain: "Có dấu hiệu 'yesterday' (hôm qua) nên chọn phủ định quá khứ đơn: 'C. didn't get'."
    },
    {
      id: "gk13-14",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án phù hợp A, B hoặc C (10 câu)",
      q: "Câu 14 (Question 4): The vegetables _______ fresh yesterday.",
      options: ["A. isn't", "B. weren't", "C. wasn't"],
      correct: 1,
      explain: "'The vegetables' là danh từ số nhiều + tính từ 'fresh' ở quá khứ ('yesterday') → dùng 'B. weren't'."
    },
    {
      id: "gk13-15",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án phù hợp A, B hoặc C (10 câu)",
      q: "Câu 15 (Question 5): Did your child _______ a hat to school yesterday?",
      options: ["A. wearing", "B. wore", "C. wear"],
      correct: 2,
      explain: "Trong câu nghi vấn đã mượn trợ động từ 'Did' ở đầu câu nên động từ chính giữ nguyên thể: 'C. wear'."
    },
    {
      id: "gk13-16",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án phù hợp A, B hoặc C (10 câu)",
      q: "Câu 16 (Question 6): He _______ me a letter last month.",
      options: ["A. don't send", "B. didn't send", "C. doesn't send"],
      correct: 1,
      explain: "Dấu hiệu 'last month' (tháng trước) → chọn phủ định quá khứ đơn: 'B. didn't send'."
    },
    {
      id: "gk13-17",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án phù hợp A, B hoặc C (10 câu)",
      q: "Câu 17 (Question 7): _______ it hot yesterday?",
      options: ["A. Is", "B. Was", "C. Were"],
      correct: 1,
      explain: "Chủ ngữ 'it' + tính từ 'hot' + dấu hiệu 'yesterday' → đảo To Be số ít quá khứ 'B. Was' lên đầu câu."
    },
    {
      id: "gk13-18",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án phù hợp A, B hoặc C (10 câu)",
      q: "Câu 18 (Question 8): My sister _______ new shoes last month.",
      options: ["A. didn't buy", "B. don't buy", "C. doesn't buy"],
      correct: 0,
      explain: "Dấu hiệu 'last month' (tháng trước) → chọn phủ định quá khứ đơn: 'A. didn't buy'."
    },
    {
      id: "gk13-19",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án phù hợp A, B hoặc C (10 câu)",
      q: "Câu 19 (Question 9): Lucy _______ busy last night.",
      options: ["A. wasn't", "B. weren't", "C. aren't"],
      correct: 0,
      explain: "Chủ ngữ số ít 'Lucy' + tính từ 'busy' ở quá khứ ('last night') → dùng 'A. wasn't'."
    },
    {
      id: "gk13-20",
      type: "MCQ",
      section: "Bài 3: Chọn đáp án phù hợp A, B hoặc C (10 câu)",
      q: "Câu 20 (Question 10): _______ the party last week funny?",
      options: ["A. Were", "B. Was", "C. Are"],
      correct: 1,
      explain: "Chủ ngữ 'the party' (bữa tiệc - danh từ số ít) ở quá khứ ('last week') đi với tính từ 'funny' → chọn 'B. Was'."
    }
  ]
};
