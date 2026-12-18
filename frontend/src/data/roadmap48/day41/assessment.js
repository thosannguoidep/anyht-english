window.Day41Assessment = {
  // 1. Bài tập vận dụng C. GRAMMAR (Cấu trúc hỏi & trả lời phương tiện giao thông)
  quiz1: [
    {
      id: "d41-q1-1",
      q: "Question 1. ________ do you go to school? — I go to school by bus.",
      options: ["A. How", "B. What"],
      correct: 0,
      explain: "Hỏi đi tới địa điểm nào bằng phương tiện gì ta dùng từ để hỏi 'A. How' (How do you go to school?)."
    },
    {
      id: "d41-q1-2",
      q: "Question 2. I got to the airport ________ taxi.",
      options: ["A. by", "B. by a"],
      correct: 0,
      explain: "Cấu trúc 'by + phương tiện' KHÔNG dùng mạo từ a/an/the ở giữa → chọn 'A. by'."
    },
    {
      id: "d41-q1-3",
      q: "Question 3. I was late for work this morning because there was a ________.",
      options: ["A. traffic lights", "B. traffic jam"],
      correct: 1,
      explain: "'a traffic jam' (một vụ tắc đường/kẹt xe) đi với mạo từ 'a' và giải thích lý do đi muộn."
    },
    {
      id: "d41-q1-4",
      q: "Question 4. Từ 'island' (hòn đảo) có phiên âm chuẩn là:",
      options: ["A. /ˈaɪlənd/ (âm 's' câm)", "B. /ˈɪzlənd/"],
      correct: 0,
      explain: "Theo bảng B. Pronunciation trang 1 PDF UNIT 41: 'island' phát âm là /ˈaɪlənd/ (chữ 's' là âm câm)."
    }
  ],

  // 2. Bài tập 1, 3, 5 phần D. LISTENING trang 2-3 PDF UNIT 41 (9 câu MCQ theo Scripts mp3.1, mp3.3, mp3.5)
  practice: [
    {
      id: "d41-p-1",
      q: "Bài 1 - Câu 1 (mp3.1 — Băng đọc /væn/): Phương tiện nào được nhắc tới?",
      options: ["A. van", "B. tram"],
      correct: 0,
      explain: "Script mp3.1 câu 1: 'van' (/væn/ - xe tải nhỏ)."
    },
    {
      id: "d41-p-2",
      q: "Bài 1 - Câu 2 (mp3.1 — Băng đọc /trʌk/): Phương tiện nào được nhắc tới?",
      options: ["A. taxi", "B. truck"],
      correct: 1,
      explain: "Script mp3.1 câu 2: 'truck' (/trʌk/ - xe tải lớn)."
    },
    {
      id: "d41-p-3",
      q: "Bài 1 - Câu 3 (mp3.1 — Băng đọc /ˈeəpleɪn/): Phương tiện nào được nhắc tới?",
      options: ["A. airplane", "B. ship"],
      correct: 0,
      explain: "Script mp3.1 câu 3: 'airplane' (/ˈeəpleɪn/ - máy bay)."
    },
    {
      id: "d41-p-4",
      q: "Bài 1 - Câu 4 (mp3.1 — Băng đọc /ˈməʊtəbaɪk/): Phương tiện nào được nhắc tới?",
      options: ["A. coach", "B. motorbike"],
      correct: 1,
      explain: "Script mp3.1 câu 4: 'motorbike' (/ˈməʊtəbaɪk/ - xe máy)."
    },
    {
      id: "d41-p-5",
      q: "Bài 3 - Câu 1 (mp3.3 — Người phụ nữ thường đi làm bằng tàu điện vì khá rẻ): Chọn đáp án đúng:",
      options: ["A. van", "B. tram"],
      correct: 1,
      explain: "Script mp3.3 câu 1: 'How do you travel to work? - I often travel to work by tram. It's quite cheap.' → B. tram."
    },
    {
      id: "d41-p-6",
      q: "Bài 3 - Câu 2 (mp3.3 — Tuần trước họ ra đảo bằng thuyền): Chọn đáp án đúng:",
      options: ["A. boat", "B. motorbike"],
      correct: 0,
      explain: "Script mp3.3 câu 2: 'How did you travel to the island last week? - We travelled to the island by boat.' → A. boat."
    },
    {
      id: "d41-p-7",
      q: "Bài 3 - Câu 3 (mp3.3 — Bạn nữ hỏi bạn nam đã bao giờ đi trực thăng chưa): Chọn đáp án đúng:",
      options: ["A. helicopter", "B. coach"],
      correct: 0,
      explain: "Script mp3.3 câu 3: 'Have you ever travelled by helicopter? - No, I haven't.' → A. helicopter."
    },
    {
      id: "d41-p-8",
      q: "Bài 5 - Người 1: Susan (mp3.5 — Luật sư, hôm qua đang đi làm thì thấy một vụ tai nạn): Vấn đề của Susan là:",
      options: ["A. accident", "B. traffic jam"],
      correct: 0,
      explain: "Script mp3.5 (1. Susan): 'Yesterday, when I was travelling to work, I saw an accident. It was very bad.' → A. accident."
    },
    {
      id: "d41-p-9",
      q: "Bài 5 - Người 2: David (mp3.5 — Giáo viên, thứ Sáu tuần trước bị muộn vì tắc đường): Vấn đề của David là:",
      options: ["A. accident", "B. traffic jam"],
      correct: 1,
      explain: "Script mp3.5 (2. David): 'I was late last Friday because there was a traffic jam.' → B. traffic jam."
    }
  ],

  // 3. Bài tập 2, 4, 6 phần D. LISTENING trang 2-3 PDF UNIT 41 (12 ô điền từ theo Scripts mp3.2, mp3.4, mp3.6)
  quiz2: [
    {
      id: "d41-q2-1",
      prompt: "Bài 2 - Câu 1: My brother goes to work by _______. (tàu hỏa)",
      hint: "mp3.2",
      answer: "train",
      acceptedAnswers: ["train"]
    },
    {
      id: "d41-q2-2",
      prompt: "Bài 2 - Câu 2: His father travels to the office by ________. (xe buýt)",
      hint: "mp3.2",
      answer: "bus",
      acceptedAnswers: ["bus"]
    },
    {
      id: "d41-q2-3",
      prompt: "Bài 2 - Câu 3: I like travelling by ________. (máy bay)",
      hint: "mp3.2",
      answer: "airplane",
      acceptedAnswers: ["airplane", "plane"]
    },
    {
      id: "d41-q2-4",
      prompt: "Bài 2 - Câu 4: Laura went to the airport by ________. (xe khách)",
      hint: "mp3.2",
      answer: "coach",
      acceptedAnswers: ["coach"]
    },
    {
      id: "d41-q2-5",
      prompt: "Bài 4 - Ô 1: Girl: Is your father a ________? (bác sĩ)",
      hint: "mp3.4",
      answer: "doctor",
      acceptedAnswers: ["doctor"]
    },
    {
      id: "d41-q2-6",
      prompt: "Bài 4 - Ô 2: Girl: How does he travel to the _______? (bệnh viện)",
      hint: "mp3.4",
      answer: "hospital",
      acceptedAnswers: ["hospital"]
    },
    {
      id: "d41-q2-7",
      prompt: "Bài 4 - Ô 3: Boy: He often travels by _______. (tàu điện)",
      hint: "mp3.4",
      answer: "tram",
      acceptedAnswers: ["tram"]
    },
    {
      id: "d41-q2-8",
      prompt: "Bài 6 - Đoạn 1 (Ô 1): My name is Phillips. I am an _______. (diễn viên)",
      hint: "mp3.6",
      answer: "actor",
      acceptedAnswers: ["actor"]
    },
    {
      id: "d41-q2-9",
      prompt: "Bài 6 - Đoạn 1 (Ô 2): I often travel to work by ______ because it's cheap. (tàu điện)",
      hint: "mp3.6",
      answer: "tram",
      acceptedAnswers: ["tram"]
    },
    {
      id: "d41-q2-10",
      prompt: "Bài 6 - Đoạn 1 (Ô 3): Sometimes I travel by _______. (xe taxi)",
      hint: "mp3.6",
      answer: "taxi",
      acceptedAnswers: ["taxi"]
    },
    {
      id: "d41-q2-11",
      prompt: "Bài 6 - Đoạn 2 (Ô 1): ...when I was turning left at the traffic ________... (đèn giao thông)",
      hint: "mp3.6",
      answer: "lights",
      acceptedAnswers: ["lights", "traffic lights"]
    },
    {
      id: "d41-q2-12",
      prompt: "Bài 6 - Đoạn 2 (Ô 2): ..., I saw a big _______. (xe tải lớn)",
      hint: "mp3.6",
      answer: "truck",
      acceptedAnswers: ["truck"]
    }
  ],

  // 4. ĐỀ THI ONLINE UNIT 41 (16 CÂU NGUYÊN VĂN TỪ ĐỀ THI + ĐỐI CHIẾU 100% 4 FILE MP3 GỐC)
  gatekeeperExam: [
    // BÀI 1: Nghe và lựa chọn các phương tiện giao thông được nhắc tới (mp3.1 -> File nghe 1-4)
    {
      id: "gk41-1",
      type: "MCQ",
      section: "Bài 1: Nghe và lựa chọn các phương tiện giao thông được nhắc tới (Bấm phát File nghe 1-4 ở thanh Audio phía trên)",
      q: "Câu 1 (1.mp3.1): Chọn phương tiện giao thông bạn nghe được trong băng:",
      options: ["A. van", "B. truck"],
      correct: 1,
      explain: "Trong File nghe 1-4 (Number 1), băng đọc rõ: 'truck' (/trʌk/ - xe tải lớn) → chọn B."
    },
    {
      id: "gk41-2",
      type: "MCQ",
      section: "Bài 1: Nghe và lựa chọn các phương tiện giao thông được nhắc tới (Bấm phát File nghe 1-4 ở thanh Audio phía trên)",
      q: "Câu 2 (2.mp3.1): Chọn phương tiện giao thông bạn nghe được trong băng:",
      options: ["A. taxi", "B. coach"],
      correct: 1,
      explain: "Trong File nghe 1-4 (Number 2), băng đọc: 'coach' (/kəʊtʃ/ - xe khách) → chọn B."
    },
    {
      id: "gk41-3",
      type: "MCQ",
      section: "Bài 1: Nghe và lựa chọn các phương tiện giao thông được nhắc tới (Bấm phát File nghe 1-4 ở thanh Audio phía trên)",
      q: "Câu 3 (3.mp3.1): Chọn phương tiện giao thông bạn nghe được trong băng:",
      options: ["A. tram", "B. boat"],
      correct: 1,
      explain: "Trong File nghe 1-4 (Number 3), băng đọc: 'boat' (/bəʊt/ - thuyền) → chọn B."
    },
    {
      id: "gk41-4",
      type: "MCQ",
      section: "Bài 1: Nghe và lựa chọn các phương tiện giao thông được nhắc tới (Bấm phát File nghe 1-4 ở thanh Audio phía trên)",
      q: "Câu 4 (4.mp3.1): Chọn phương tiện giao thông bạn nghe được trong băng:",
      options: ["A. ship", "B. helicopter"],
      correct: 0,
      explain: "Trong File nghe 1-4 (Number 4), băng đọc: 'ship' (/ʃɪp/ - tàu thủy) → chọn A."
    },

    // BÀI 2: Nghe và hoàn thành các câu sau (mp3.2 -> File nghe 5-8)
    {
      id: "gk41-5",
      type: "INPUT",
      section: "Bài 2: Nghe và hoàn thành các câu sau (Bấm phát File nghe 5-8 ở thanh Audio phía trên)",
      prompt: "Câu 5 (1.mp3.2): We travelled to the airport by ___________.",
      answer: "coach",
      acceptedAnswers: ["coach", "by coach"],
      explain: "Transcript File nghe 5-8 (Number 1): 'We travelled to the airport by coach.' (Chúng tôi đi ra sân bay bằng xe khách) → Điền: coach."
    },
    {
      id: "gk41-6",
      type: "INPUT",
      section: "Bài 2: Nghe và hoàn thành các câu sau (Bấm phát File nghe 5-8 ở thanh Audio phía trên)",
      prompt: "Câu 6 (2.mp3.2): My sister goes to work by ___________ every day.",
      answer: "motorbike",
      acceptedAnswers: ["motorbike", "by motorbike", "motorcycle"],
      explain: "Transcript File nghe 5-8 (Number 2): 'My sister goes to work by motorbike every day.' (Chị tôi đi làm bằng xe máy mỗi ngày) → Điền: motorbike."
    },
    {
      id: "gk41-7",
      type: "INPUT",
      section: "Bài 2: Nghe và hoàn thành các câu sau (Bấm phát File nghe 5-8 ở thanh Audio phía trên)",
      prompt: "Câu 7 (3.mp3.2): Martin caught a ___________ to the supermarket.",
      answer: "taxi",
      acceptedAnswers: ["taxi", "a taxi"],
      explain: "Transcript File nghe 5-8 (Number 3): 'Martin caught a taxi to the supermarket.' (Martin bắt taxi đi siêu thị) → Điền: taxi."
    },
    {
      id: "gk41-8",
      type: "INPUT",
      section: "Bài 2: Nghe và hoàn thành các câu sau (Bấm phát File nghe 5-8 ở thanh Audio phía trên)",
      prompt: "Câu 8 (4.mp3.2): He is a driver. He drives a small ___________.",
      answer: "van",
      acceptedAnswers: ["van", "small van", "a small van"],
      explain: "Transcript File nghe 5-8 (Number 4): 'He is a driver. He drives a small van.' (Anh ấy là tài xế. Anh ấy lái một chiếc xe tải nhỏ) → Điền: van."
    },

    // BÀI 3: Nghe 3 người sau nói về phương tiện giao thông và lựa chọn đáp án đúng (mp3.3 -> File nghe 9-11)
    {
      id: "gk41-9",
      type: "MCQ",
      section: "Bài 3: Nghe 3 người nói về phương tiện giao thông và lựa chọn đáp án đúng (Bấm phát File nghe 9-11 ở thanh Audio phía trên)",
      q: "Câu 9 (Người 1 - mp3.3): Gia đình người nói đã đi ra đảo bằng phương tiện gì?",
      options: ["A. boat", "B. ship"],
      correct: 1,
      explain: "Transcript File nghe 9-11 (Number 1): 'Our family travelled to the island by ship. It was a large ship and there were 20 people on it.' → chọn B. ship."
    },
    {
      id: "gk41-10",
      type: "MCQ",
      section: "Bài 3: Nghe 3 người nói về phương tiện giao thông và lựa chọn đáp án đúng (Bấm phát File nghe 9-11 ở thanh Audio phía trên)",
      q: "Câu 10 (Người 2 - mp3.3): Bố của anh ấy lái phương tiện gì?",
      options: ["A. truck", "B. coach"],
      correct: 0,
      explain: "Transcript File nghe 9-11 (Number 2): 'His father is a driver. He drives a truck. The truck is large, but it is quite old.' → chọn A. truck."
    },
    {
      id: "gk41-11",
      type: "MCQ",
      section: "Bài 3: Nghe 3 người nói về phương tiện giao thông và lựa chọn đáp án đúng (Bấm phát File nghe 9-11 ở thanh Audio phía trên)",
      q: "Câu 11 (Người 3 - mp3.3): Vào Chủ nhật, người nói thường đi trung tâm mua sắm bằng phương tiện gì?",
      options: ["A. taxi", "B. tram"],
      correct: 1,
      explain: "Transcript File nghe 9-11 (Number 3): 'On Sundays, I often go to the shopping mall by tram. I like using the tram because it is cheap.' → chọn B. tram."
    },

    // BÀI 4: Nghe và hoàn thành các câu dưới đây (mp3.4 -> File nghe 12-16)
    {
      id: "gk41-12",
      type: "INPUT",
      section: "Bài 4: Nghe và hoàn thành các câu dưới đây (Bấm phát File nghe 12-16 ở thanh Audio phía trên)",
      prompt: "Câu 12 (1.mp3.4): Yesterday, when I was turning right at the (1) ___________, I saw an accident.",
      answer: "traffic lights",
      acceptedAnswers: ["traffic lights", "traffic light", "the traffic lights", "the traffic light"],
      explain: "Transcript File nghe 12-16 (Number 1): 'Yesterday, when I was turning right at the traffic light(s), I saw an accident.' → Điền: traffic lights (hoặc traffic light)."
    },
    {
      id: "gk41-13",
      type: "INPUT",
      section: "Bài 4: Nghe và hoàn thành các câu dưới đây (Bấm phát File nghe 12-16 ở thanh Audio phía trên)",
      prompt: "Câu 13 (2.mp3.4): There were many cars on the road this morning and there was a (2) ___________ in front of our school.",
      answer: "traffic jam",
      acceptedAnswers: ["traffic jam", "a traffic jam"],
      explain: "Transcript File nghe 12-16 (Number 2): 'There were many cars on the road this morning and there was a traffic jam in front of our school.' → Điền: traffic jam."
    },
    {
      id: "gk41-14",
      type: "INPUT",
      section: "Bài 4: Nghe và hoàn thành các câu dưới đây (Bấm phát File nghe 12-16 ở thanh Audio phía trên)",
      prompt: "Câu 14 (3.mp3.4): I don’t like travelling by (3) ___________ because it is very expensive. I often travel by bus.",
      answer: "taxi",
      acceptedAnswers: ["taxi", "by taxi"],
      explain: "Transcript File nghe 12-16 (Number 3): 'I don't like travelling by taxi because it is very expensive. I often travel by bus.' → Điền: taxi."
    },
    {
      id: "gk41-15",
      type: "INPUT",
      section: "Bài 4: Nghe và hoàn thành các câu dưới đây (Bấm phát File nghe 12-16 ở thanh Audio phía trên)",
      prompt: "Câu 15 (4.mp3.4): David got up late yesterday, so he didn’t drive his (4) ___________ to the office.",
      answer: "motorbike",
      acceptedAnswers: ["motorbike", "his motorbike", "motorcycle"],
      explain: "Transcript File nghe 12-16 (Number 4): 'David got up late yesterday, so he didn't drive his motorbike to the office.' → Điền: motorbike."
    },
    {
      id: "gk41-16",
      type: "INPUT",
      section: "Bài 4: Nghe và hoàn thành các câu dưới đây (Bấm phát File nghe 12-16 ở thanh Audio phía trên)",
      prompt: "Câu 16 (5.mp3.4): This is the first time I have seen a police (5) ___________. It is very big.",
      answer: "helicopter",
      acceptedAnswers: ["helicopter", "police helicopter"],
      explain: "Transcript File nghe 12-16 (Number 5): 'This is the first time I have seen a police helicopter. It is very big.' → Điền: helicopter."
    }
  ]
};
