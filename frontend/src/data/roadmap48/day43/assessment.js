window.Day43Assessment = {
  // 1. Bài tập vận dụng C. GRAMMAR (Mẫu câu hỏi - đáp nghề nghiệp & mạo từ a/an)
  quiz1: [
    {
      id: "d43-q1-1",
      q: "Question 1. A: What ________ you do? — B: I work as a chef.",
      options: ["A. are", "B. do"],
      correct: 1,
      explain: "Mẫu câu hỏi nghề nghiệp với động từ thường 'do': 'What do you do?' (Bạn làm nghề gì?) → chọn 'B. do'."
    },
    {
      id: "d43-q1-2",
      q: "Question 2. A: What's your job? — B: I am ________ engineer.",
      options: ["A. a", "B. an"],
      correct: 1,
      explain: "'engineer' (/ˌendʒɪˈnɪə(r)/) bắt đầu bằng nguyên âm /e/ nên đi với mạo từ 'B. an'."
    },
    {
      id: "d43-q1-3",
      q: "Question 3. Henry works ________ an architect in London.",
      options: ["A. as", "B. like"],
      correct: 0,
      explain: "Cấu trúc chuẩn nói ai làm nghề gì: 'work as + a/an + nghề nghiệp' → chọn 'A. as'."
    },
    {
      id: "d43-q1-4",
      q: "Question 4. His sister is ________ flight attendant.",
      options: ["A. a", "B. an"],
      correct: 0,
      explain: "'flight attendant' (/ˈflaɪt ətendənt/) bắt đầu bằng phụ âm /f/ nên dùng mạo từ 'A. a'."
    }
  ],

  // 2. Bài tập nhận diện phiên âm IPA & từ khóa ngữ cảnh 22 nghề nghiệp UNIT 43 (10 câu MCQ)
  practice: [
    {
      id: "d43-p-1",
      q: "Question 1. Nghề nghiệp nào có phiên âm là /ˈɑːkɪtekt/?",
      options: ["A. architect", "B. engineer"],
      correct: 0,
      explain: "Theo bảng B. Pronunciation trang 2 PDF UNIT 43: 'architect' (kiến trúc sư) phát âm là /ˈɑːkɪtekt/."
    },
    {
      id: "d43-p-2",
      q: "Question 2. Nghề nghiệp nào có phiên âm là /ʃef/?",
      options: ["A. cook", "B. chef"],
      correct: 1,
      explain: "'chef' phát âm là /ʃef/, còn 'cook' phát âm là /kʊk/ (cả hai đều mang nghĩa đầu bếp)."
    },
    {
      id: "d43-p-3",
      q: "Question 3. Nghề nghiệp nào có phiên âm là /ˈflɒrɪst/?",
      options: ["A. florist", "B. farmer"],
      correct: 0,
      explain: "'florist' (/ˈflɒrɪst/) là người bán hoa; 'farmer' (/ˈfɑːmə(r)/) là nông dân."
    },
    {
      id: "d43-p-4",
      q: "Question 4. Nghề nghiệp nào có phiên âm là /mjuˈzɪʃn/?",
      options: ["A. singer", "B. musician"],
      correct: 1,
      explain: "'musician' (/mjuˈzɪʃn/) là nhạc công/nhạc sĩ; 'singer' (/ˈsɪŋə(r)/) là ca sĩ."
    },
    {
      id: "d43-p-5",
      q: "Question 5. Nghề nghiệp nào có phiên âm là /ˈteɪlə(r)/?",
      options: ["A. tailor", "B. painter"],
      correct: 0,
      explain: "'tailor' (/ˈteɪlə(r)/) là thợ may; 'painter' (/ˈpeɪntə(r)/) là thợ sơn."
    },
    {
      id: "d43-p-6",
      q: "Question 6. Nghề nghiệp nào có phiên âm là /ˈbeɪkə(r)/?",
      options: ["A. barber", "B. baker"],
      correct: 1,
      explain: "'baker' (/ˈbeɪkə(r)/) là thợ làm bánh; 'barber' (/ˈbɑːbə(r)/) là thợ cắt tóc."
    },
    {
      id: "d43-p-7",
      q: "Question 7. Ngữ cảnh nghe: 'She has written 20 novels.' → Nghề nghiệp của cô ấy là:",
      options: ["A. writer", "B. guide"],
      correct: 0,
      explain: "Viết 20 cuốn tiểu thuyết ('written 20 novels') là dấu hiệu nhận biết của 'A. writer' (nhà văn)."
    },
    {
      id: "d43-p-8",
      q: "Question 8. Ngữ cảnh nghe: 'He works at a hair salon.' → Nghề nghiệp của anh ấy là:",
      options: ["A. builder", "B. hairdresser"],
      correct: 1,
      explain: "Làm việc tại tiệm làm tóc ('hair salon') → 'B. hairdresser' (thợ làm tóc)."
    },
    {
      id: "d43-p-9",
      q: "Question 9. Ngữ cảnh nghe: 'I love this job because I love flowers.' → Người nói làm nghề gì?",
      options: ["A. florist", "B. pilot"],
      correct: 0,
      explain: "Yêu hoa ('love flowers') → 'A. florist' (người bán hoa)."
    },
    {
      id: "d43-p-10",
      q: "Question 10. Ngữ cảnh nghe: 'I am working at a restaurant on Downing Street.' → Người nói làm nghề gì?",
      options: ["A. policeman", "B. chef"],
      correct: 1,
      explain: "Làm việc tại nhà hàng ('restaurant') → 'B. chef' (đầu bếp)."
    }
  ],

  // 3. Bài tập điền từ vựng nghề nghiệp theo đúng chính tả và mạo từ (6 câu INPUT)
  quiz2: [
    {
      id: "d43-q2-1",
      prompt: "Câu 1: Henry works as an ___________ (kiến trúc sư).",
      hint: "/ˈɑːkɪtekt/",
      answer: "architect",
      acceptedAnswers: ["architect"]
    },
    {
      id: "d43-q2-2",
      prompt: "Câu 2: My uncle is an ___________ (kỹ sư).",
      hint: "/ˌendʒɪˈnɪə(r)/",
      answer: "engineer",
      acceptedAnswers: ["engineer"]
    },
    {
      id: "d43-q2-3",
      prompt: "Câu 3: Her cousin is a ___________ (tiếp viên hàng không - 2 từ).",
      hint: "/ˈflaɪt ətendənt/",
      answer: "flight attendant",
      acceptedAnswers: ["flight attendant"]
    },
    {
      id: "d43-q2-4",
      prompt: "Câu 4: His father works as a ___________ (viên cảnh sát).",
      hint: "/pəˈliːsmən/",
      answer: "policeman",
      acceptedAnswers: ["policeman"]
    },
    {
      id: "d43-q2-5",
      prompt: "Câu 5: My brother is a ___________ (hướng dẫn viên).",
      hint: "/ɡaɪd/",
      answer: "guide",
      acceptedAnswers: ["guide"]
    },
    {
      id: "d43-q2-6",
      prompt: "Câu 6: Laura works as a ___________ (thợ làm tóc).",
      hint: "/ˈheədresə(r)/",
      answer: "hairdresser",
      acceptedAnswers: ["hairdresser"]
    }
  ],

  // 4. ĐỀ THI ONLINE UNIT 43 (16 CÂU NGUYÊN VĂN TỪ ĐỀ THI + ĐỐI CHIẾU 100% 4 FILE MP3 GỐC)
  gatekeeperExam: [
    // BÀI 1: Nghe và khoanh tròn các nghề nghiệp được nhắc tới (mp3.1 -> File nghe 1-5)
    {
      id: "gk43-1",
      type: "MCQ",
      section: "Bài 1: Nghe và chọn các nghề nghiệp được nhắc tới (Bấm phát File nghe 1-5 ở thanh Audio phía trên)",
      q: "Câu 1 (1.mp3.1): Chọn nghề nghiệp bạn nghe được trong băng:",
      options: ["A. architect", "B. pilot"],
      correct: 0,
      explain: "Trong File nghe 1-5 (Number 1), băng đọc rõ: 'architect' (/ˈɑːkɪtekt/ - kiến trúc sư) → chọn A."
    },
    {
      id: "gk43-2",
      type: "MCQ",
      section: "Bài 1: Nghe và chọn các nghề nghiệp được nhắc tới (Bấm phát File nghe 1-5 ở thanh Audio phía trên)",
      q: "Câu 2 (2.mp3.1): Chọn nghề nghiệp bạn nghe được trong băng:",
      options: ["A. chef", "B. singer"],
      correct: 0,
      explain: "Trong File nghe 1-5 (Number 2), băng đọc: 'chef' (/ʃef/ - đầu bếp) → chọn A."
    },
    {
      id: "gk43-3",
      type: "MCQ",
      section: "Bài 1: Nghe và chọn các nghề nghiệp được nhắc tới (Bấm phát File nghe 1-5 ở thanh Audio phía trên)",
      q: "Câu 3 (3.mp3.1): Chọn nghề nghiệp bạn nghe được trong băng:",
      options: ["A. baker", "B. cook"],
      correct: 1,
      explain: "Trong File nghe 1-5 (Number 3), băng đọc: 'cook' (/kʊk/ - đầu bếp) → chọn B."
    },
    {
      id: "gk43-4",
      type: "MCQ",
      section: "Bài 1: Nghe và chọn các nghề nghiệp được nhắc tới (Bấm phát File nghe 1-5 ở thanh Audio phía trên)",
      q: "Câu 4 (4.mp3.1): Chọn nghề nghiệp bạn nghe được trong băng:",
      options: ["A. tailor", "B. florist"],
      correct: 0,
      explain: "Trong File nghe 1-5 (Number 4), băng đọc: 'tailor' (/ˈteɪlə(r)/ - thợ may) → chọn A."
    },
    {
      id: "gk43-5",
      type: "MCQ",
      section: "Bài 1: Nghe và chọn các nghề nghiệp được nhắc tới (Bấm phát File nghe 1-5 ở thanh Audio phía trên)",
      q: "Câu 5 (5.mp3.1): Chọn nghề nghiệp bạn nghe được trong băng:",
      options: ["A. policeman", "B. engineer"],
      correct: 0,
      explain: "Trong File nghe 1-5 (Number 5), băng đọc: 'policeman' (/pəˈliːsmən/ - viên cảnh sát) → chọn A."
    },

    // BÀI 2: Nghe và hoàn thành các câu sau (mp3.2 -> File nghe 6-10)
    {
      id: "gk43-6",
      type: "INPUT",
      section: "Bài 2: Nghe và hoàn thành các câu sau (Bấm phát File nghe 6-10 ở thanh Audio phía trên)",
      prompt: "Câu 6 (1.mp3.2): She is my cousin. She is a ____________.",
      answer: "flight attendant",
      acceptedAnswers: ["flight attendant", "a flight attendant"],
      explain: "Transcript File nghe 6-10 (Number 1): 'She is my cousin. She is a flight attendant.' (Cô ấy là tiếp viên hàng không) → Điền: flight attendant."
    },
    {
      id: "gk43-7",
      type: "INPUT",
      section: "Bài 2: Nghe và hoàn thành các câu sau (Bấm phát File nghe 6-10 ở thanh Audio phía trên)",
      prompt: "Câu 7 (2.mp3.2): My brother is a ____________.",
      answer: "guide",
      acceptedAnswers: ["guide", "a guide"],
      explain: "Transcript File nghe 6-10 (Number 2): 'My brother is a guide.' (Anh trai tôi là một hướng dẫn viên) → Điền: guide."
    },
    {
      id: "gk43-8",
      type: "INPUT",
      section: "Bài 2: Nghe và hoàn thành các câu sau (Bấm phát File nghe 6-10 ở thanh Audio phía trên)",
      prompt: "Câu 8 (3.mp3.2): His brother-in-law works as a ____________.",
      answer: "dancer",
      acceptedAnswers: ["dancer", "a dancer"],
      explain: "Transcript File nghe 6-10 (Number 3): 'His brother-in-law works as a dancer.' (Anh rể của anh ấy làm vũ công) → Điền: dancer."
    },
    {
      id: "gk43-9",
      type: "INPUT",
      section: "Bài 2: Nghe và hoàn thành các câu sau (Bấm phát File nghe 6-10 ở thanh Audio phía trên)",
      prompt: "Câu 9 (4.mp3.2): He is a ____________. He works at a hair salon.",
      answer: "hairdresser",
      acceptedAnswers: ["hairdresser", "a hairdresser", "hair dresser"],
      explain: "Transcript File nghe 6-10 (Number 4): 'He is a hairdresser. He works at a hair salon.' (Anh ấy là thợ làm tóc) → Điền: hairdresser."
    },
    {
      id: "gk43-10",
      type: "INPUT",
      section: "Bài 2: Nghe và hoàn thành các câu sau (Bấm phát File nghe 6-10 ở thanh Audio phía trên)",
      prompt: "Câu 10 (5.mp3.2): He wants to become a ____________ in the future.",
      answer: "pilot",
      acceptedAnswers: ["pilot", "a pilot"],
      explain: "Transcript File nghe 6-10 (Number 5): 'He wants to become a pilot in the future.' (Anh ấy muốn trở thành phi công trong tương lai) → Điền: pilot."
    },

    // BÀI 3: Nghe 3 người nói về nghề nghiệp và khoanh tròn vào đáp án đúng (mp3.3 -> File nghe 11-13)
    {
      id: "gk43-11",
      type: "MCQ",
      section: "Bài 3: Nghe 3 người nói về nghề nghiệp và chọn đáp án đúng (Bấm phát File nghe 11-13 ở thanh Audio phía trên)",
      q: "Câu 11 (Người 1 - mp3.3): Bạn của người nói làm nghề gì?",
      options: ["A. farmer", "B. writer"],
      correct: 1,
      explain: "Transcript File nghe 11-13 (Number 1): 'My friend is a writer. She has written 20 novels.' (Bạn tôi là nhà văn. Cô ấy đã viết 20 cuốn tiểu thuyết) → chọn B. writer."
    },
    {
      id: "gk43-12",
      type: "MCQ",
      section: "Bài 3: Nghe 3 người nói về nghề nghiệp và chọn đáp án đúng (Bấm phát File nghe 11-13 ở thanh Audio phía trên)",
      q: "Câu 12 (Người 2 - mp3.3): Bố của anh ấy làm nghề gì?",
      options: ["A. painter", "B. baker"],
      correct: 0,
      explain: "Transcript File nghe 11-13 (Number 2): 'His father works as a painter. He is working in an apartment opposite the bank.' (Bố anh ấy làm thợ sơn) → chọn A. painter."
    },
    {
      id: "gk43-13",
      type: "MCQ",
      section: "Bài 3: Nghe 3 người nói về nghề nghiệp và chọn đáp án đúng (Bấm phát File nghe 11-13 ở thanh Audio phía trên)",
      q: "Câu 13 (Người 3 - mp3.3): Lucy muốn trở thành nghề gì?",
      options: ["A. barber", "B. musician"],
      correct: 1,
      explain: "Transcript File nghe 11-13 (Number 3): 'Lucy wants to become a musician. She is very good at writing music.' → chọn B. musician."
    },

    // BÀI 4: Nghe 3 người nói về công việc của họ và đánh dấu tick vào công việc tương ứng (mp3.5 -> File nghe 14-16)
    {
      id: "gk43-14",
      type: "MCQ",
      section: "Bài 4: Nghe 3 người nói về công việc của họ và chọn nghề tương ứng trong bảng (Bấm phát File nghe 14-16 ở thanh Audio phía trên — Có 2 công việc không được nhắc đến)",
      q: "Câu 14 (Người 1 — Cột 1 bảng PDF 'Susan' / băng đọc 'Sam'): Người thứ nhất làm nghề gì?",
      options: ["A. engineer", "B. barber", "C. architect", "D. chef", "E. florist"],
      correct: 4,
      explain: "Transcript File nghe 14-16 (Number 1): 'I am Sam and I work as a florist. I love this job because I love flowers. It is a very interesting job.' → chọn E. florist."
    },
    {
      id: "gk43-15",
      type: "MCQ",
      section: "Bài 4: Nghe 3 người nói về công việc của họ và chọn nghề tương ứng trong bảng (Bấm phát File nghe 14-16 ở thanh Audio phía trên — Có 2 công việc không được nhắc đến)",
      q: "Câu 15 (Người 2 — Clare): Clare làm nghề gì?",
      options: ["A. engineer", "B. barber", "C. architect", "D. chef", "E. florist"],
      correct: 3,
      explain: "Transcript File nghe 14-16 (Number 2): 'Hi, my name is Clare. I am a chef and I am working at a restaurant on Downing Street. I have worked there for five years.' → chọn D. chef."
    },
    {
      id: "gk43-16",
      type: "MCQ",
      section: "Bài 4: Nghe 3 người nói về công việc của họ và chọn nghề tương ứng trong bảng (Bấm phát File nghe 14-16 ở thanh Audio phía trên — Có 2 công việc không được nhắc đến)",
      q: "Câu 16 (Người 3 — James): James làm nghề gì?",
      options: ["A. engineer", "B. barber", "C. architect", "D. chef", "E. florist"],
      correct: 1,
      explain: "Transcript File nghe 14-16 (Number 3): 'My name is James and I am 20 years old. I am a barber. I often work on Wednesdays and Fridays every week.' → chọn B. barber. (Hai nghề không được nhắc đến là engineer và architect)."
    }
  ]
};
