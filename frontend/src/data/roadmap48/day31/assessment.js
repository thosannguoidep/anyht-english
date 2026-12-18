window.Day31Assessment = {
  // 1. Bài tập áp dụng trực tiếp từ PDF Bài giảng UNIT 31
  // Quiz 1 – 3: Viết bằng chữ tiếng Anh các giờ cho sẵn (15 câu trang 2–3 PDF UNIT 31)
  quiz1: [
    {
      id: "d31-q1-1",
      prompt: "Quiz 1.1 — Viết bằng chữ tiếng Anh: 5 giờ đúng",
      hint: "... o'clock",
      answer: "five o'clock",
      acceptedAnswers: ["five o'clock", "five o clock", "it's five o'clock", "it is five o'clock"],
      explain: "Giờ đúng: số giờ + o'clock → five o'clock."
    },
    {
      id: "d31-q1-2",
      prompt: "Quiz 1.2 — Viết bằng chữ tiếng Anh: 9 giờ tối",
      hint: "... P.M.",
      answer: "nine P.M.",
      acceptedAnswers: ["nine P.M.", "nine PM", "nine p.m.", "nine pm", "9 P.M.", "9 PM", "nine o'clock in the evening"],
      explain: "9 giờ tối (sau 12h trưa đến 0h đêm) dùng P.M. → nine P.M."
    },
    {
      id: "d31-q1-3",
      prompt: "Quiz 1.3 — Viết bằng chữ tiếng Anh: 7:10",
      hint: "past hoặc giờ + phút",
      answer: "ten past seven",
      acceptedAnswers: ["ten past seven", "seven ten", "it's ten past seven", "it's seven ten"],
      explain: "7:10 có 2 cách đọc chuẩn: 'ten past seven' hoặc 'seven ten'."
    },
    {
      id: "d31-q1-4",
      prompt: "Quiz 1.4 — Viết bằng chữ tiếng Anh: 2 giờ sáng",
      hint: "... A.M.",
      answer: "two A.M.",
      acceptedAnswers: ["two A.M.", "two AM", "two a.m.", "two am", "2 A.M.", "2 AM", "two o'clock in the morning"],
      explain: "2 giờ sáng (từ 0h đến 12h trưa) dùng A.M. → two A.M."
    },
    {
      id: "d31-q1-5",
      prompt: "Quiz 1.5 — Viết bằng chữ tiếng Anh: 10:20",
      hint: "past hoặc giờ + phút",
      answer: "twenty past ten",
      acceptedAnswers: ["twenty past ten", "ten twenty", "it's twenty past ten", "it's ten twenty"],
      explain: "10:20 đọc là 'twenty past ten' hoặc 'ten twenty'."
    },
    {
      id: "d31-q1-6",
      prompt: "Quiz 2.1 — Viết bằng chữ tiếng Anh: 4:25",
      hint: "twenty-five past ...",
      answer: "twenty-five past four",
      acceptedAnswers: ["twenty-five past four", "twenty five past four", "four twenty-five", "four twenty five"],
      explain: "4:25 đọc là 'twenty-five past four' hoặc 'four twenty-five'."
    },
    {
      id: "d31-q1-7",
      prompt: "Quiz 2.2 — Viết bằng chữ tiếng Anh: 8:10",
      hint: "ten past ...",
      answer: "ten past eight",
      acceptedAnswers: ["ten past eight", "eight ten"],
      explain: "8:10 đọc là 'ten past eight' hoặc 'eight ten'."
    },
    {
      id: "d31-q1-8",
      prompt: "Quiz 2.3 — Viết bằng chữ tiếng Anh: 3:20",
      hint: "twenty past ...",
      answer: "twenty past three",
      acceptedAnswers: ["twenty past three", "three twenty"],
      explain: "3:20 đọc là 'twenty past three' hoặc 'three twenty'."
    },
    {
      id: "d31-q1-9",
      prompt: "Quiz 2.4 — Viết bằng chữ tiếng Anh: 10:40",
      hint: "twenty to ...",
      answer: "twenty to eleven",
      acceptedAnswers: ["twenty to eleven", "ten forty"],
      explain: "10:40 (11 giờ kém 20) đọc là 'twenty to eleven' hoặc 'ten forty'."
    },
    {
      id: "d31-q1-10",
      prompt: "Quiz 2.5 — Viết bằng chữ tiếng Anh: 6:55",
      hint: "five to ...",
      answer: "five to seven",
      acceptedAnswers: ["five to seven", "six fifty-five", "six fifty five"],
      explain: "6:55 (7 giờ kém 5) đọc là 'five to seven' hoặc 'six fifty-five'."
    },
    {
      id: "d31-q1-11",
      prompt: "Quiz 3.1 — Viết bằng chữ tiếng Anh: 7:30",
      hint: "half past ...",
      answer: "half past seven",
      acceptedAnswers: ["half past seven", "seven thirty"],
      explain: "7:30 (7 rưỡi) đọc là 'half past seven' hoặc 'seven thirty'."
    },
    {
      id: "d31-q1-12",
      prompt: "Quiz 3.2 — Viết bằng chữ tiếng Anh: 9:15",
      hint: "a quarter past ...",
      answer: "a quarter past nine",
      acceptedAnswers: ["a quarter past nine", "quarter past nine", "nine fifteen"],
      explain: "9:15 đọc là 'a quarter past nine' hoặc 'nine fifteen'."
    },
    {
      id: "d31-q1-13",
      prompt: "Quiz 3.3 — Viết bằng chữ tiếng Anh: 12:30",
      hint: "half past ...",
      answer: "half past twelve",
      acceptedAnswers: ["half past twelve", "twelve thirty"],
      explain: "12:30 đọc là 'half past twelve' hoặc 'twelve thirty'."
    },
    {
      id: "d31-q1-14",
      prompt: "Quiz 3.4 — Viết bằng chữ tiếng Anh: 8:45",
      hint: "a quarter to ...",
      answer: "a quarter to nine",
      acceptedAnswers: ["a quarter to nine", "quarter to nine", "eight forty-five", "eight forty five"],
      explain: "8:45 (9 giờ kém 15) đọc là 'a quarter to nine' hoặc 'eight forty-five'."
    },
    {
      id: "d31-q1-15",
      prompt: "Quiz 3.5 — Viết bằng chữ tiếng Anh: 3:45",
      hint: "a quarter to ...",
      answer: "a quarter to four",
      acceptedAnswers: ["a quarter to four", "quarter to four", "three forty-five", "three forty five"],
      explain: "3:45 (4 giờ kém 15) đọc là 'a quarter to four' hoặc 'three forty-five'."
    }
  ],

  // Quiz 4 – 6: Viết xuống bằng số giờ (H:MM) từ Scripts mp3.1, mp3.2, mp3.3 (15 câu trang 3–5 PDF UNIT 31)
  quiz2: [
    {
      id: "d31-q2-1",
      prompt: "Quiz 4.1 (Video mp3.1): \"eight ten\" → Viết số giờ (VD: 2:15):",
      hint: "Video mp3.1",
      answer: "8:10",
      acceptedAnswers: ["8:10", "08:10", "8.10", "08.10", "8h10"],
      explain: "Script mp3.1 (1): 'eight ten' = 8 giờ 10 phút → 8:10."
    },
    {
      id: "d31-q2-2",
      prompt: "Quiz 4.2 (Video mp3.1): \"half past two\" → Viết số giờ:",
      hint: "Video mp3.1",
      answer: "2:30",
      acceptedAnswers: ["2:30", "02:30", "2.30", "02.30", "2h30"],
      explain: "Script mp3.1 (2): 'half past two' = 2 giờ rưỡi → 2:30."
    },
    {
      id: "d31-q2-3",
      prompt: "Quiz 4.3 (Video mp3.1): \"seven twenty-five\" → Viết số giờ:",
      hint: "Video mp3.1",
      answer: "7:25",
      acceptedAnswers: ["7:25", "07:25", "7.25", "07.25", "7h25"],
      explain: "Script mp3.1 (3): 'seven twenty-five' = 7 giờ 25 phút → 7:25."
    },
    {
      id: "d31-q2-4",
      prompt: "Quiz 4.4 (Video mp3.1): \"a quarter to two\" → Viết số giờ:",
      hint: "Video mp3.1",
      answer: "1:45",
      acceptedAnswers: ["1:45", "01:45", "1.45", "01.45", "1h45"],
      explain: "Script mp3.1 (4): 'a quarter to two' = 2 giờ kém 15 phút → 1:45."
    },
    {
      id: "d31-q2-5",
      prompt: "Quiz 4.5 (Video mp3.1): \"a quarter past five\" → Viết số giờ:",
      hint: "Video mp3.1",
      answer: "5:15",
      acceptedAnswers: ["5:15", "05:15", "5.15", "05.15", "5h15"],
      explain: "Script mp3.1 (5): 'a quarter past five' = 5 giờ 15 phút → 5:15."
    },
    {
      id: "d31-q2-6",
      prompt: "Quiz 5.1 (Video mp3.2): \"five past nine\" → Viết số giờ:",
      hint: "Video mp3.2",
      answer: "9:05",
      acceptedAnswers: ["9:05", "09:05", "9.05", "09.05", "9h05"],
      explain: "Script mp3.2 (1): 'five past nine' = 9 giờ 05 phút → 9:05."
    },
    {
      id: "d31-q2-7",
      prompt: "Quiz 5.2 (Video mp3.2): \"a quarter past eleven\" → Viết số giờ:",
      hint: "Video mp3.2",
      answer: "11:15",
      acceptedAnswers: ["11:15", "11.15", "11h15"],
      explain: "Script mp3.2 (2): 'a quarter past eleven' = 11 giờ 15 phút → 11:15."
    },
    {
      id: "d31-q2-8",
      prompt: "Quiz 5.3 (Video mp3.2): \"half past six\" → Viết số giờ:",
      hint: "Video mp3.2",
      answer: "6:30",
      acceptedAnswers: ["6:30", "06:30", "6.30", "06.30", "6h30"],
      explain: "Script mp3.2 (3): 'half past six' = 6 giờ rưỡi → 6:30."
    },
    {
      id: "d31-q2-9",
      prompt: "Quiz 5.4 (Video mp3.2): \"two o'clock\" → Viết số giờ:",
      hint: "Video mp3.2",
      answer: "2:00",
      acceptedAnswers: ["2:00", "02:00", "2.00", "02.00", "2h", "2h00"],
      explain: "Script mp3.2 (4): 'two o'clock' = 2 giờ đúng → 2:00."
    },
    {
      id: "d31-q2-10",
      prompt: "Quiz 5.5 (Video mp3.2): \"twenty to six\" → Viết số giờ:",
      hint: "Video mp3.2",
      answer: "5:40",
      acceptedAnswers: ["5:40", "05:40", "5.40", "05.40", "5h40"],
      explain: "Script mp3.2 (5): 'twenty to six' = 6 giờ kém 20 phút → 5:40."
    },
    {
      id: "d31-q2-11",
      prompt: "Quiz 6.1 (Video mp3.3): \"three thirty-five\" → Viết số giờ:",
      hint: "Video mp3.3",
      answer: "3:35",
      acceptedAnswers: ["3:35", "03:35", "3.35", "03.35", "3h35"],
      explain: "Script mp3.3 (1): 'three thirty-five' = 3 giờ 35 phút → 3:35."
    },
    {
      id: "d31-q2-12",
      prompt: "Quiz 6.2 (Video mp3.3): \"a quarter past seven\" → Viết số giờ:",
      hint: "Video mp3.3",
      answer: "7:15",
      acceptedAnswers: ["7:15", "07:15", "7.15", "07.15", "7h15"],
      explain: "Script mp3.3 (2): 'a quarter past seven' = 7 giờ 15 phút → 7:15."
    },
    {
      id: "d31-q2-13",
      prompt: "Quiz 6.3 (Video mp3.3): \"a quarter to twelve\" → Viết số giờ:",
      hint: "Video mp3.3",
      answer: "11:45",
      acceptedAnswers: ["11:45", "11.45", "11h45"],
      explain: "Script mp3.3 (3): 'a quarter to twelve' = 12 giờ kém 15 phút → 11:45."
    },
    {
      id: "d31-q2-14",
      prompt: "Quiz 6.4 (Video mp3.3): \"half past ten\" → Viết số giờ:",
      hint: "Video mp3.3",
      answer: "10:30",
      acceptedAnswers: ["10:30", "10.30", "10h30"],
      explain: "Script mp3.3 (4): 'half past ten' = 10 giờ rưỡi → 10:30."
    },
    {
      id: "d31-q2-15",
      prompt: "Quiz 6.5 (Video mp3.3): \"five to ten\" → Viết số giờ:",
      hint: "Video mp3.3",
      answer: "9:55",
      acceptedAnswers: ["9:55", "09:55", "9.55", "09.55", "9h55"],
      explain: "Script mp3.3 (5): 'five to ten' = 10 giờ kém 5 phút → 9:55."
    }
  ],

  // Quiz 7, Quiz 8, Quiz 9 (1 & 3) và PRACTICE (mp3.4 – mp3.7 trang 4–7 PDF UNIT 31)
  practice: [
    {
      id: "d31-p-1",
      q: "Quiz 7.1 (mp3.4): Man: \"What time is it?\" — Boy: \"It's eight o'clock.\"",
      options: ["A. 7:00", "B. 8:00", "C. 9:00"],
      correct: 1,
      explain: "'eight o'clock' = 8 giờ đúng → chọn B. 8:00."
    },
    {
      id: "d31-p-2",
      q: "Quiz 7.2 (mp3.4): Woman: \"What is the time?\" — Man: \"It's ten past four.\"",
      options: ["A. 4:10", "B. 6:10", "C. 8:10"],
      correct: 0,
      explain: "'ten past four' = 4 giờ 10 phút → chọn A. 4:10."
    },
    {
      id: "d31-p-3",
      q: "Quiz 7.3 (mp3.4): Man: \"What time is it?\" — Girl: \"It's a quarter past five.\"",
      options: ["A. 5:20", "B. 5:15", "C. 5:30"],
      correct: 1,
      explain: "'a quarter past five' = 5 giờ 15 phút → chọn B. 5:15."
    },
    {
      id: "d31-p-4",
      q: "Quiz 8.1 (mp3.5): Woman: \"Could you tell me the time, please?\" — Man: \"It's eleven ten.\"",
      options: ["A. 11:00", "B. 11:10", "C. 11:15"],
      correct: 1,
      explain: "'eleven ten' = 11 giờ 10 phút → chọn B. 11:10."
    },
    {
      id: "d31-p-5",
      q: "Quiz 8.2 (mp3.5): Girl: \"When does your history class start?\" — Boy: \"Half past eight.\"",
      options: ["A. 6:30", "B. 7:30", "C. 8:30"],
      correct: 2,
      explain: "'Half past eight' = 8 giờ rưỡi → chọn C. 8:30."
    },
    {
      id: "d31-p-6",
      q: "Quiz 8.3 (mp3.5): Boy: \"What time does the class finish?\" — Girl: \"A quarter past nine.\"",
      options: ["A. 9:10", "B. 9:15", "C. 9:30"],
      correct: 1,
      explain: "'A quarter past nine' = 9 giờ 15 phút → chọn B. 9:15."
    },
    {
      id: "d31-p-7",
      q: "Quiz 9.1 (mp3.6): Man: \"When did you go out?\" — Woman: \"Half past two.\"",
      options: ["A. 2:15", "B. 2:30", "C. 2:40"],
      correct: 1,
      explain: "'Half past two' = 2 giờ rưỡi → chọn B. 2:30."
    },
    {
      id: "d31-p-8",
      q: "Quiz 9.3 (mp3.6): Woman: \"When did you return?\" — Man: \"Ten to six.\"",
      options: ["A. 5:40", "B. 5:45", "C. 5:50"],
      correct: 2,
      explain: "'Ten to six' = 6 giờ kém 10 phút (5 giờ 50 phút) → chọn C. 5:50."
    },
    {
      id: "d31-p-9",
      q: "Practice 1 (mp3.7): Man: \"What time is it?\" — Woman: \"It's ten past four.\"",
      options: ["A. 4:00", "B. 4:05", "C. 4:10"],
      correct: 2,
      explain: "'ten past four' = 4 giờ 10 phút → chọn C. 4:10."
    },
    {
      id: "d31-p-10",
      q: "Practice 2 (mp3.7): Boy: \"What time does your chemistry class begin?\" — Girl: \"Eight o'clock.\"",
      options: ["A. 8:00", "B. 9:00", "C. 11:00"],
      correct: 0,
      explain: "'Eight o'clock' = 8 giờ đúng → chọn A. 8:00."
    },
    {
      id: "d31-p-11",
      q: "Practice 3 (mp3.7): Man: \"When does the train leave?\" — Woman: \"Half past four.\"",
      options: ["A. 3:30", "B. 4:30", "C. 7:30"],
      correct: 1,
      explain: "'Half past four' = 4 giờ rưỡi → chọn B. 4:30."
    },
    {
      id: "d31-p-12",
      q: "Practice 4 (mp3.7): Boy: \"What time will the plane take off?\" — Girl: \"A quarter past seven.\"",
      options: ["A. 9:15", "B. 10:15", "C. 7:15"],
      correct: 2,
      explain: "'A quarter past seven' = 7 giờ 15 phút → chọn C. 7:15."
    },
    {
      id: "d31-p-13",
      q: "Practice 5 (mp3.7): Girl: \"What time does your geography class end?\" — Boy: \"Twenty-five to seven.\"",
      options: ["A. 6:35", "B. 6:45", "C. 6:40"],
      correct: 0,
      explain: "'Twenty-five to seven' = 7 giờ kém 25 phút = 6 giờ 35 phút → chọn A. 6:35."
    }
  ],

  // 2. ĐỀ THI ONLINE UNIT 31 (23 CÂU NGUYÊN VĂN TỪ ĐỀ THI & 5 FILE AUDIO CHÍNH THỨC)
  gatekeeperExam: [
    // BÀI 1 (Câu 1 - 5): File nghe 1-5 (1-5.mp3)
    {
      id: "gk31-1",
      type: "INPUT",
      section: "Bài 1 (Câu 1–5): Nghe và viết xuống bằng số giờ nghe được — Chú ý cách viết giờ, ví dụ: 2:15 (Bấm phát File nghe 1-5 ở thanh Audio phía trên)",
      prompt: "Câu 1 (Number 1): ……………",
      answer: "5:00",
      acceptedAnswers: ["5:00", "05:00", "5.00", "05.00", "5h", "5h00"],
      explain: "Audio 1-5 (Number 1): 'five o'clock' → 5:00."
    },
    {
      id: "gk31-2",
      type: "INPUT",
      section: "Bài 1 (Câu 1–5): Nghe và viết xuống bằng số giờ nghe được — Chú ý cách viết giờ, ví dụ: 2:15 (Bấm phát File nghe 1-5 ở thanh Audio phía trên)",
      prompt: "Câu 2 (Number 2): ……………",
      answer: "6:10",
      acceptedAnswers: ["6:10", "06:10", "6.10", "06.10", "6h10"],
      explain: "Audio 1-5 (Number 2): 'six ten' → 6:10."
    },
    {
      id: "gk31-3",
      type: "INPUT",
      section: "Bài 1 (Câu 1–5): Nghe và viết xuống bằng số giờ nghe được — Chú ý cách viết giờ, ví dụ: 2:15 (Bấm phát File nghe 1-5 ở thanh Audio phía trên)",
      prompt: "Câu 3 (Number 3): ……………",
      answer: "3:30",
      acceptedAnswers: ["3:30", "03:30", "3.30", "03.30", "3h30"],
      explain: "Audio 1-5 (Number 3): 'three thirty' → 3:30."
    },
    {
      id: "gk31-4",
      type: "INPUT",
      section: "Bài 1 (Câu 1–5): Nghe và viết xuống bằng số giờ nghe được — Chú ý cách viết giờ, ví dụ: 2:15 (Bấm phát File nghe 1-5 ở thanh Audio phía trên)",
      prompt: "Câu 4 (Number 4): ……………",
      answer: "7:15",
      acceptedAnswers: ["7:15", "07:15", "7.15", "07.15", "7h15"],
      explain: "Audio 1-5 (Number 4): 'seven fifteen' → 7:15."
    },
    {
      id: "gk31-5",
      type: "INPUT",
      section: "Bài 1 (Câu 1–5): Nghe và viết xuống bằng số giờ nghe được — Chú ý cách viết giờ, ví dụ: 2:15 (Bấm phát File nghe 1-5 ở thanh Audio phía trên)",
      prompt: "Câu 5 (Number 5): ……………",
      answer: "9:20",
      acceptedAnswers: ["9:20", "09:20", "9.20", "09.20", "9h20"],
      explain: "Audio 1-5 (Number 5): 'nine twenty' → 9:20."
    },

    // BÀI 2 (Câu 6 - 10): File nghe 6-10 (6-10.mp3)
    {
      id: "gk31-6",
      type: "INPUT",
      section: "Bài 2 (Câu 6–10): Nghe và viết xuống bằng số giờ nghe được — Chú ý cách viết giờ, ví dụ: 2:15 (Bấm phát File nghe 6-10 ở thanh Audio phía trên)",
      prompt: "Câu 6 (Number 1): ……………",
      answer: "8:50",
      acceptedAnswers: ["8:50", "08:50", "8.50", "08.50", "8h50"],
      explain: "Audio 6-10 (Number 1): 'ten to nine' (9 giờ kém 10 phút) → 8:50."
    },
    {
      id: "gk31-7",
      type: "INPUT",
      section: "Bài 2 (Câu 6–10): Nghe và viết xuống bằng số giờ nghe được — Chú ý cách viết giờ, ví dụ: 2:15 (Bấm phát File nghe 6-10 ở thanh Audio phía trên)",
      prompt: "Câu 7 (Number 2): ……………",
      answer: "9:25",
      acceptedAnswers: ["9:25", "09:25", "9.25", "09.25", "9h25"],
      explain: "Audio 6-10 (Number 2): 'twenty-five past nine' (9 giờ 25 phút) → 9:25."
    },
    {
      id: "gk31-8",
      type: "INPUT",
      section: "Bài 2 (Câu 6–10): Nghe và viết xuống bằng số giờ nghe được — Chú ý cách viết giờ, ví dụ: 2:15 (Bấm phát File nghe 6-10 ở thanh Audio phía trên)",
      prompt: "Câu 8 (Number 3): ……………",
      answer: "10:45",
      acceptedAnswers: ["10:45", "10.45", "10h45"],
      explain: "Audio 6-10 (Number 3): 'a quarter to eleven' (11 giờ kém 15 phút) → 10:45."
    },
    {
      id: "gk31-9",
      type: "INPUT",
      section: "Bài 2 (Câu 6–10): Nghe và viết xuống bằng số giờ nghe được — Chú ý cách viết giờ, ví dụ: 2:15 (Bấm phát File nghe 6-10 ở thanh Audio phía trên)",
      prompt: "Câu 9 (Number 4): ……………",
      answer: "4:30",
      acceptedAnswers: ["4:30", "04:30", "4.30", "04.30", "4h30"],
      explain: "Audio 6-10 (Number 4): 'half past four' (4 giờ rưỡi) → 4:30."
    },
    {
      id: "gk31-10",
      type: "INPUT",
      section: "Bài 2 (Câu 6–10): Nghe và viết xuống bằng số giờ nghe được — Chú ý cách viết giờ, ví dụ: 2:15 (Bấm phát File nghe 6-10 ở thanh Audio phía trên)",
      prompt: "Câu 10 (Number 5): ……………",
      answer: "11:00",
      acceptedAnswers: ["11:00", "11.00", "11h", "11h00"],
      explain: "Audio 6-10 (Number 5): 'eleven o'clock' (11 giờ đúng) → 11:00."
    },

    // BÀI 3 (Câu 11 - 15): File nghe 11-15 (11-15.mp3)
    {
      id: "gk31-11",
      type: "MCQ",
      section: "Bài 3 (Câu 11–15): Nghe và khoanh tròn vào đáp án giờ được đọc (Bấm phát File nghe 11-15 ở thanh Audio phía trên)",
      q: "Câu 11 (Number 1): Chọn số giờ đúng với audio:",
      options: ["A. 5:15", "B. 5:30"],
      correct: 0,
      explain: "Audio 11-15 (Number 1): 'five fifteen' → chọn A. 5:15."
    },
    {
      id: "gk31-12",
      type: "MCQ",
      section: "Bài 3 (Câu 11–15): Nghe và khoanh tròn vào đáp án giờ được đọc (Bấm phát File nghe 11-15 ở thanh Audio phía trên)",
      q: "Câu 12 (Number 2): Chọn số giờ đúng với audio:",
      options: ["A. 2:10", "B. 2:20"],
      correct: 0,
      explain: "Audio 11-15 (Number 2): 'ten past two' (2 giờ 10 phút) → chọn A. 2:10."
    },
    {
      id: "gk31-13",
      type: "MCQ",
      section: "Bài 3 (Câu 11–15): Nghe và khoanh tròn vào đáp án giờ được đọc (Bấm phát File nghe 11-15 ở thanh Audio phía trên)",
      q: "Câu 13 (Number 3): Chọn số giờ đúng với audio:",
      options: ["A. 6:20", "B. 6:25"],
      correct: 0,
      explain: "Audio 11-15 (Number 3): 'twenty past six' (6 giờ 20 phút) → chọn A. 6:20."
    },
    {
      id: "gk31-14",
      type: "MCQ",
      section: "Bài 3 (Câu 11–15): Nghe và khoanh tròn vào đáp án giờ được đọc (Bấm phát File nghe 11-15 ở thanh Audio phía trên)",
      q: "Câu 14 (Number 4): Chọn số giờ đúng với audio:",
      options: ["A. 7:30", "B. 8:30"],
      correct: 1,
      explain: "Audio 11-15 (Number 4): 'half past eight' (8 giờ rưỡi) → chọn B. 8:30."
    },
    {
      id: "gk31-15",
      type: "MCQ",
      section: "Bài 3 (Câu 11–15): Nghe và khoanh tròn vào đáp án giờ được đọc (Bấm phát File nghe 11-15 ở thanh Audio phía trên)",
      q: "Câu 15 (Number 5): Chọn số giờ đúng với audio:",
      options: ["A. 12:00", "B. 12:30"],
      correct: 0,
      explain: "Audio 11-15 (Number 5): 'twelve o'clock' (12 giờ đúng) → chọn A. 12:00."
    },

    // BÀI 4 (Câu 16 - 18): File nghe 16-18 (16-18.mp3)
    {
      id: "gk31-16",
      type: "MCQ",
      section: "Bài 4 (Câu 16–18): Nghe các đoạn hội thoại sau và chọn đáp án chỉ giờ đúng (Bấm phát File nghe 16-18 ở thanh Audio phía trên)",
      q: "Câu 16 (Number 1): Nghe hội thoại 1 và chọn giờ đúng:",
      options: ["A. 3:10", "B. 3:15"],
      correct: 1,
      explain: "Audio 16-18 (Number 1): 'What time is it? — It's a quarter past three.' (3 giờ 15 phút) → chọn B. 3:15."
    },
    {
      id: "gk31-17",
      type: "MCQ",
      section: "Bài 4 (Câu 16–18): Nghe các đoạn hội thoại sau và chọn đáp án chỉ giờ đúng (Bấm phát File nghe 16-18 ở thanh Audio phía trên)",
      q: "Câu 17 (Number 2): Nghe hội thoại 2 và chọn giờ đúng:",
      options: ["A. 8:40", "B. 8:45"],
      correct: 0,
      explain: "Audio 16-18 (Number 2): 'What time is it? — It's twenty to nine.' (9 giờ kém 20 = 8:40) → chọn A. 8:40."
    },
    {
      id: "gk31-18",
      type: "MCQ",
      section: "Bài 4 (Câu 16–18): Nghe các đoạn hội thoại sau và chọn đáp án chỉ giờ đúng (Bấm phát File nghe 16-18 ở thanh Audio phía trên)",
      q: "Câu 18 (Number 3): Nghe hội thoại 3 và chọn giờ đúng:",
      options: ["A. 7:35", "B. 7:55"],
      correct: 1,
      explain: "Audio 16-18 (Number 3): 'Could you tell me the time, please? — It's seven fifty-five.' → chọn B. 7:55."
    },

    // BÀI 5 (Câu 19 - 23): File nghe 19-23 (19-23.mp3)
    {
      id: "gk31-19",
      type: "MCQ",
      section: "Bài 5 (Câu 19–23): Nghe các đoạn hội thoại sau và chọn đáp án chỉ giờ đúng (Bấm phát File nghe 19-23 ở thanh Audio phía trên)",
      q: "Câu 19 (Number 1): Nghe hội thoại 1 và chọn giờ đúng:",
      options: ["A. 10:10", "B. 10:20", "C. 10:30"],
      correct: 2,
      explain: "Audio 19-23 (Number 1): 'When does your English class start? — At half past ten.' (10 giờ rưỡi) → chọn C. 10:30."
    },
    {
      id: "gk31-20",
      type: "MCQ",
      section: "Bài 5 (Câu 19–23): Nghe các đoạn hội thoại sau và chọn đáp án chỉ giờ đúng (Bấm phát File nghe 19-23 ở thanh Audio phía trên)",
      q: "Câu 20 (Number 2): Nghe hội thoại 2 và chọn giờ đúng:",
      options: ["A. 11:05", "B. 11:10", "C. 11:20"],
      correct: 1,
      explain: "Audio 19-23 (Number 2): 'What time does your art class finish? — At eleven ten.' → chọn B. 11:10."
    },
    {
      id: "gk31-21",
      type: "MCQ",
      section: "Bài 5 (Câu 19–23): Nghe các đoạn hội thoại sau và chọn đáp án chỉ giờ đúng (Bấm phát File nghe 19-23 ở thanh Audio phía trên)",
      q: "Câu 21 (Number 3): Nghe hội thoại 3 và chọn giờ đúng:",
      options: ["A. 6:30", "B. 6:35", "C. 6:40"],
      correct: 1,
      explain: "Audio 19-23 (Number 3): 'When did you leave? — At twenty-five to seven.' (7 giờ kém 25 = 6:35) → chọn B. 6:35."
    },
    {
      id: "gk31-22",
      type: "MCQ",
      section: "Bài 5 (Câu 19–23): Nghe các đoạn hội thoại sau và chọn đáp án chỉ giờ đúng (Bấm phát File nghe 19-23 ở thanh Audio phía trên)",
      q: "Câu 22 (Number 4): Nghe hội thoại 4 và chọn giờ đúng:",
      options: ["A. 7:15", "B. 7:20", "C. 7:25"],
      correct: 0,
      explain: "Audio 19-23 (Number 4): 'When does the train leave? — At a quarter past seven.' (7 giờ 15) → chọn A. 7:15."
    },
    {
      id: "gk31-23",
      type: "MCQ",
      section: "Bài 5 (Câu 19–23): Nghe các đoạn hội thoại sau và chọn đáp án chỉ giờ đúng (Bấm phát File nghe 19-23 ở thanh Audio phía trên)",
      q: "Câu 23 (Number 5): Nghe hội thoại 5 và chọn giờ đúng:",
      options: ["A. 8:40", "B. 8:45", "C. 8:50"],
      correct: 2,
      explain: "Audio 19-23 (Number 5): 'What time will the plane take off? — At ten to nine.' (9 giờ kém 10 = 8:50) → chọn C. 8:50."
    }
  ]
};
