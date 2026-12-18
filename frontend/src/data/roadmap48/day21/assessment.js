window.Day21Assessment = {
  // 1. Bài tập tự kiểm tra nhanh lý thuyết đọc số & phiên âm chữ cái trước khi bước vào bài nghe 31 câu
  quiz1: [
    { id: "d21-q1-1", q: "Câu 1. Số '186' được đọc chuẩn trong tiếng Anh là gì?", options: ["A. one hundred and eighty-six", "B. one hundred and eighteen-six"], correct: 0, explain: "80 là 'eighty' (/ˈeɪti/), nên 186 đọc là 'one hundred and eighty-six'." },
    { id: "d21-q1-2", q: "Câu 2. Số '1,032' được đọc chuẩn là gì?", options: ["A. one thousand and thirteen-two", "B. one thousand and thirty-two"], correct: 1, explain: "1,000 là 'one thousand', 32 là 'thirty-two' → 'one thousand and thirty-two'." },
    { id: "d21-q1-3", q: "Câu 3. Khi nghe người bản xứ đọc 'one hundred and fifty', đó là con số nào?", options: ["A. 115", "B. 150"], correct: 1, explain: "'fifty' (/ˈfɪfti/) là 50 (còn 15 là 'fifteen' /ˌfɪfˈtiːn/) → 'one hundred and fifty' là 150." },
    { id: "d21-q1-4", q: "Câu 4. Trong khi đọc số điện thoại, chữ số '0' có thể được đọc theo hai cách nào?", options: ["A. zero hoặc oh", "B. nil hoặc none"], correct: 0, explain: "Theo mục Số điện thoại trang 1 PDF: số 0 trong số điện thoại được đọc là 'zero' hoặc 'oh'." }
  ],

  quiz2: [
    { id: "d21-q2-1", q: "Câu 1. Khi nghe âm /iː/ trong lúc đánh vần tên, bạn phải viết chữ cái nào?", options: ["A. Chữ I", "B. Chữ E"], correct: 1, explain: "Trong tiếng Anh, chữ E phát âm là /iː/, còn chữ I phát âm là /aɪ/." },
    { id: "d21-q2-2", q: "Câu 2. Cặp phiên âm nào dưới đây tương ứng đúng với hai chữ cái G và J?", options: ["A. G /dʒiː/ – J /dʒeɪ/", "B. G /dʒeɪ/ – J /dʒiː/"], correct: 0, explain: "Chữ G đọc là /dʒiː/ (vần /iː/), còn chữ J đọc là /dʒeɪ/ (vần /eɪ/)." },
    { id: "d21-q2-3", q: "Câu 3. Khi nghe âm /ɑː(r)/ khi đánh vần, đó là chữ cái nào?", options: ["A. Chữ A", "B. Chữ R"], correct: 1, explain: "Chữ R phát âm là /ɑː(r)/, còn chữ A phát âm là /eɪ/." },
    { id: "d21-q2-4", q: "Câu 4. Trong tên tiếng Anh 'Paul Smith', thành phần nào là tên họ (family name)?", options: ["A. Paul", "B. Smith"], correct: 1, explain: "Tên tiếng Anh gồm 'first name + family name': 'Paul' là tên gọi (first name), 'Smith' là tên họ (family name)." }
  ],

  // 2. ĐỀ THI ONLINE UNIT 21 (31 CÂU NGHE NGUYÊN VĂN TỪ FILE "THI ONLINE UNIT 21" + 6 FILE AUDIO GỐC)
  gatekeeperExam: [
    // PHẦN 1 (Câu 1–5): Nghe và chọn số đúng (mp3.1 — File nghe AUDIO 1-5)
    {
      id: "gk21-1",
      type: "MCQ",
      section: "Phần 1 (Câu 1–5): Nghe và chọn số đúng — mp3.1 (Nghe File nghe AUDIO 1-5 ở thanh Audio phía trên)",
      q: "Câu 1 (mp3.1 - Number 1): Nghe và chọn số đúng.",
      options: ["A. 8", "B. 9"],
      correct: 1,
      explain: "Audio đọc: 'Number one: nine' (/naɪn/) → chọn đáp án 'B. 9'."
    },
    {
      id: "gk21-2",
      type: "MCQ",
      section: "Phần 1 (Câu 1–5): Nghe và chọn số đúng — mp3.1 (Nghe File nghe AUDIO 1-5 ở thanh Audio phía trên)",
      q: "Câu 2 (mp3.1 - Number 2): Nghe và chọn số đúng.",
      options: ["A. 13", "B. 15"],
      correct: 0,
      explain: "Audio đọc: 'Number two: thirteen' (/ˌθɜːˈtiːn/) → chọn đáp án 'A. 13'."
    },
    {
      id: "gk21-3",
      type: "MCQ",
      section: "Phần 1 (Câu 1–5): Nghe và chọn số đúng — mp3.1 (Nghe File nghe AUDIO 1-5 ở thanh Audio phía trên)",
      q: "Câu 3 (mp3.1 - Number 3): Nghe và chọn số đúng.",
      options: ["A. 31", "B. 41"],
      correct: 0,
      explain: "Audio đọc: 'Number three: thirty-one' (/ˈθɜːti wʌn/) → chọn đáp án 'A. 31'."
    },
    {
      id: "gk21-4",
      type: "MCQ",
      section: "Phần 1 (Câu 1–5): Nghe và chọn số đúng — mp3.1 (Nghe File nghe AUDIO 1-5 ở thanh Audio phía trên)",
      q: "Câu 4 (mp3.1 - Number 4): Nghe và chọn số đúng.",
      options: ["A. 120", "B. 150"],
      correct: 1,
      explain: "Audio đọc: 'Number four: one hundred and fifty' → chọn đáp án 'B. 150'."
    },
    {
      id: "gk21-5",
      type: "MCQ",
      section: "Phần 1 (Câu 1–5): Nghe và chọn số đúng — mp3.1 (Nghe File nghe AUDIO 1-5 ở thanh Audio phía trên)",
      q: "Câu 5 (mp3.1 - Number 5): Nghe và chọn số đúng.",
      options: ["A. 1780", "B. 1785"],
      correct: 1,
      explain: "Audio đọc: 'Number five: one thousand seven hundred and eighty-five' → chọn đáp án 'B. 1785'."
    },

    // PHẦN 2 (Câu 6–11): Nghe và viết xuống các số sau (mp3.2 — File nghe AUDIO 6-11)
    {
      id: "gk21-6",
      type: "INPUT",
      section: "Phần 2 (Câu 6–11): Nghe và viết xuống các số sau — mp3.2 (Nghe File nghe AUDIO 6-11 ở thanh Audio phía trên)",
      prompt: "Câu 6 (mp3.2 - Number 1): Viết số bạn nghe được: ……………………….",
      answer: "7",
      acceptedAnswers: ["7", "seven"],
      explain: "Audio đọc: 'Number one: seven' → điền '7'."
    },
    {
      id: "gk21-7",
      type: "INPUT",
      section: "Phần 2 (Câu 6–11): Nghe và viết xuống các số sau — mp3.2 (Nghe File nghe AUDIO 6-11 ở thanh Audio phía trên)",
      prompt: "Câu 7 (mp3.2 - Number 2): Viết số bạn nghe được: ……………………….",
      answer: "12",
      acceptedAnswers: ["12", "twelve"],
      explain: "Audio đọc: 'Number two: twelve' → điền '12'."
    },
    {
      id: "gk21-8",
      type: "INPUT",
      section: "Phần 2 (Câu 6–11): Nghe và viết xuống các số sau — mp3.2 (Nghe File nghe AUDIO 6-11 ở thanh Audio phía trên)",
      prompt: "Câu 8 (mp3.2 - Number 3): Viết số bạn nghe được: ……………………….",
      answer: "25",
      acceptedAnswers: ["25", "twenty-five", "twenty five"],
      explain: "Audio đọc: 'Number three: twenty-five' → điền '25'."
    },
    {
      id: "gk21-9",
      type: "INPUT",
      section: "Phần 2 (Câu 6–11): Nghe và viết xuống các số sau — mp3.2 (Nghe File nghe AUDIO 6-11 ở thanh Audio phía trên)",
      prompt: "Câu 9 (mp3.2 - Number 4): Viết số bạn nghe được: ……………………….",
      answer: "70",
      acceptedAnswers: ["70", "seventy"],
      explain: "Audio đọc: 'Number four: seventy' (/ˈsevnti/ - nhấn âm đầu) → điền '70'."
    },
    {
      id: "gk21-10",
      type: "INPUT",
      section: "Phần 2 (Câu 6–11): Nghe và viết xuống các số sau — mp3.2 (Nghe File nghe AUDIO 6-11 ở thanh Audio phía trên)",
      prompt: "Câu 10 (mp3.2 - Number 5): Viết số bạn nghe được: ……………………….",
      answer: "175",
      acceptedAnswers: ["175", "one hundred and seventy-five", "one hundred seventy-five"],
      explain: "Audio đọc: 'Number five: one hundred and seventy-five' → điền '175'."
    },
    {
      id: "gk21-11",
      type: "INPUT",
      section: "Phần 2 (Câu 6–11): Nghe và viết xuống các số sau — mp3.2 (Nghe File nghe AUDIO 6-11 ở thanh Audio phía trên)",
      prompt: "Câu 11 (mp3.2 - Number 6): Viết số bạn nghe được: ……………………….",
      answer: "1890",
      acceptedAnswers: ["1890", "1,890", "1.890", "1 890", "eighteen ninety"],
      explain: "Audio đọc: 'Number six: eighteen ninety' (tách 2 cặp số 18 - 90) → điền '1890'."
    },

    // PHẦN 3 (Câu 12–16): Nghe và viết xuống các số điện thoại sau (mp3.3 — File nghe AUDIO 12-16)
    {
      id: "gk21-12",
      type: "INPUT",
      section: "Phần 3 (Câu 12–16): Nghe và viết xuống các số điện thoại sau — mp3.3 (Nghe File nghe AUDIO 12-16 ở thanh Audio phía trên)",
      prompt: "Câu 12 (mp3.3 - Number 1): Viết số điện thoại bạn nghe được: ……………………….",
      answer: "063138",
      acceptedAnswers: ["063138", "063 138", "063-138", "0 6 3 1 3 8"],
      explain: "Audio đọc từng chữ số: 'zero - six - three - one - three - eight' → '063138'."
    },
    {
      id: "gk21-13",
      type: "INPUT",
      section: "Phần 3 (Câu 12–16): Nghe và viết xuống các số điện thoại sau — mp3.3 (Nghe File nghe AUDIO 12-16 ở thanh Audio phía trên)",
      prompt: "Câu 13 (mp3.3 - Number 2): Viết số điện thoại bạn nghe được: ……………………….",
      answer: "049364",
      acceptedAnswers: ["049364", "049 364", "049-364", "0 4 9 3 6 4"],
      explain: "Audio đọc từng chữ số: 'zero - four - nine - three - six - four' → '049364'."
    },
    {
      id: "gk21-14",
      type: "INPUT",
      section: "Phần 3 (Câu 12–16): Nghe và viết xuống các số điện thoại sau — mp3.3 (Nghe File nghe AUDIO 12-16 ở thanh Audio phía trên)",
      prompt: "Câu 14 (mp3.3 - Number 3): Viết số điện thoại bạn nghe được: ……………………….",
      answer: "01474535",
      acceptedAnswers: ["01474535", "0147 4535", "0147-4535", "014 745 35", "01 47 45 35", "0 1 4 7 4 5 3 5"],
      explain: "Audio đọc 8 chữ số: 'zero - one - four - seven - four - five - three - five' → '01474535'."
    },
    {
      id: "gk21-15",
      type: "INPUT",
      section: "Phần 3 (Câu 12–16): Nghe và viết xuống các số điện thoại sau — mp3.3 (Nghe File nghe AUDIO 12-16 ở thanh Audio phía trên)",
      prompt: "Câu 15 (mp3.3 - Number 4): Viết số điện thoại bạn nghe được: ……………………….",
      answer: "0864120",
      acceptedAnswers: ["0864120", "086 4120", "086-4120", "0864 120", "0864-120", "0 8 6 4 1 2 0"],
      explain: "Audio đọc 7 chữ số: 'zero - eight - six - four - one - two - zero' → '0864120'."
    },
    {
      id: "gk21-16",
      type: "INPUT",
      section: "Phần 3 (Câu 12–16): Nghe và viết xuống các số điện thoại sau — mp3.3 (Nghe File nghe AUDIO 12-16 ở thanh Audio phía trên)",
      prompt: "Câu 16 (mp3.3 - Number 5): Viết số điện thoại bạn nghe được: ……………………….",
      answer: "099037341",
      acceptedAnswers: [
        "099037341",
        "099 037 341",
        "099-037-341",
        "0990 373 41",
        "0990-373-41",
        "0990 37341",
        "0990-37341",
        "0 9 9 0 3 7 3 4 1"
      ],
      explain: "Audio đọc 9 chữ số: 'zero - nine - nine - zero - three - seven - three - four - one' → '099037341'."
    },

    // PHẦN 4 (Câu 17–21): Nghe và chọn chữ cái đúng (mp3.4 — File nghe AUDIO 17-21)
    {
      id: "gk21-17",
      type: "MCQ",
      section: "Phần 4 (Câu 17–21): Nghe và chọn chữ cái đúng — mp3.4 (Nghe File nghe AUDIO 17-21 ở thanh Audio phía trên)",
      q: "Câu 17 (mp3.4 - Number 1): Nghe và chọn chữ cái đúng.",
      options: ["A. L", "B. G"],
      correct: 0,
      explain: "Audio đọc: 'Number one: L' (/el/) → chọn đáp án 'A. L'."
    },
    {
      id: "gk21-18",
      type: "MCQ",
      section: "Phần 4 (Câu 17–21): Nghe và chọn chữ cái đúng — mp3.4 (Nghe File nghe AUDIO 17-21 ở thanh Audio phía trên)",
      q: "Câu 18 (mp3.4 - Number 2): Nghe và chọn chữ cái đúng.",
      options: ["A. R", "B. A"],
      correct: 0,
      explain: "Audio đọc: 'Number two: R' (/ɑːr/ - mở rộng miệng, không phải /eɪ/) → chọn đáp án 'A. R'."
    },
    {
      id: "gk21-19",
      type: "MCQ",
      section: "Phần 4 (Câu 17–21): Nghe và chọn chữ cái đúng — mp3.4 (Nghe File nghe AUDIO 17-21 ở thanh Audio phía trên)",
      q: "Câu 19 (mp3.4 - Number 3): Nghe và chọn chữ cái đúng.",
      options: ["A. I", "B. E"],
      correct: 1,
      explain: "Audio đọc: 'Number three: E' (/iː/ là chữ E trong tiếng Anh, còn I là /aɪ/) → chọn đáp án 'B. E'."
    },
    {
      id: "gk21-20",
      type: "MCQ",
      section: "Phần 4 (Câu 17–21): Nghe và chọn chữ cái đúng — mp3.4 (Nghe File nghe AUDIO 17-21 ở thanh Audio phía trên)",
      q: "Câu 20 (mp3.4 - Number 4): Nghe và chọn chữ cái đúng.",
      options: ["A. J", "B. F"],
      correct: 1,
      explain: "Audio đọc: 'Number four: F' (/ef/) → chọn đáp án 'B. F'."
    },
    {
      id: "gk21-21",
      type: "MCQ",
      section: "Phần 4 (Câu 17–21): Nghe và chọn chữ cái đúng — mp3.4 (Nghe File nghe AUDIO 17-21 ở thanh Audio phía trên)",
      q: "Câu 21 (mp3.4 - Number 5): Nghe và chọn chữ cái đúng.",
      options: ["A. B", "B. P"],
      correct: 1,
      explain: "Audio đọc: 'Number five: P' (/piː/ - âm bật hơi vô thanh) → chọn đáp án 'B. P'."
    },

    // PHẦN 5 (Câu 22–26): Nghe và viết xuống các chữ cái sau (mp3.5 — File nghe AUDIO 22-26)
    {
      id: "gk21-22",
      type: "INPUT",
      section: "Phần 5 (Câu 22–26): Nghe và viết xuống các chữ cái sau — mp3.5 (Nghe File nghe AUDIO 22-26 ở thanh Audio phía trên)",
      prompt: "Câu 22 (mp3.5 - Number 1): Viết chữ cái bạn nghe được: ……………………….",
      answer: "T",
      acceptedAnswers: ["T", "t"],
      explain: "Audio đọc: 'Number one: T' (/tiː/) → điền 'T'."
    },
    {
      id: "gk21-23",
      type: "INPUT",
      section: "Phần 5 (Câu 22–26): Nghe và viết xuống các chữ cái sau — mp3.5 (Nghe File nghe AUDIO 22-26 ở thanh Audio phía trên)",
      prompt: "Câu 23 (mp3.5 - Number 2): Viết chữ cái bạn nghe được: ……………………….",
      answer: "Y",
      acceptedAnswers: ["Y", "y"],
      explain: "Audio đọc: 'Number two: Y' (/waɪ/) → điền 'Y'."
    },
    {
      id: "gk21-24",
      type: "INPUT",
      section: "Phần 5 (Câu 22–26): Nghe và viết xuống các chữ cái sau — mp3.5 (Nghe File nghe AUDIO 22-26 ở thanh Audio phía trên)",
      prompt: "Câu 24 (mp3.5 - Number 3): Viết chữ cái bạn nghe được: ……………………….",
      answer: "J",
      acceptedAnswers: ["J", "j"],
      explain: "Audio đọc: 'Number three: J' (/dʒeɪ/) → điền 'J'."
    },
    {
      id: "gk21-25",
      type: "INPUT",
      section: "Phần 5 (Câu 22–26): Nghe và viết xuống các chữ cái sau — mp3.5 (Nghe File nghe AUDIO 22-26 ở thanh Audio phía trên)",
      prompt: "Câu 25 (mp3.5 - Number 4): Viết chữ cái bạn nghe được: ……………………….",
      answer: "C",
      acceptedAnswers: ["C", "c"],
      explain: "Audio đọc: 'Number four: C' (/siː/) → điền 'C'."
    },
    {
      id: "gk21-26",
      type: "INPUT",
      section: "Phần 5 (Câu 22–26): Nghe và viết xuống các chữ cái sau — mp3.5 (Nghe File nghe AUDIO 22-26 ở thanh Audio phía trên)",
      prompt: "Câu 26 (mp3.5 - Number 5): Viết chữ cái bạn nghe được: ……………………….",
      answer: "H",
      acceptedAnswers: ["H", "h"],
      explain: "Audio đọc: 'Number five: H' (/eɪtʃ/) → điền 'H'."
    },

    // PHẦN 6 (Câu 27–31): Nghe và viết xuống các tên sau (mp3.6 — File nghe AUDIO 27-31)
    {
      id: "gk21-27",
      type: "INPUT",
      section: "Phần 6 (Câu 27–31): Nghe và viết xuống các tên sau — mp3.6 (Nghe File nghe AUDIO 27-31 ở thanh Audio phía trên)",
      prompt: "Câu 27 (mp3.6 - Number 1): Viết tên riêng được đánh vần: ……………………….",
      answer: "Nah",
      acceptedAnswers: ["Nah", "NAH", "nah", "N A H", "N-A-H"],
      explain: "Audio đánh vần 3 chữ cái: 'N (/en/) - A (/eɪ/) - H (/eɪtʃ/)' → 'Nah'."
    },
    {
      id: "gk21-28",
      type: "INPUT",
      section: "Phần 6 (Câu 27–31): Nghe và viết xuống các tên sau — mp3.6 (Nghe File nghe AUDIO 27-31 ở thanh Audio phía trên)",
      prompt: "Câu 28 (mp3.6 - Number 2): Viết tên riêng được đánh vần: ……………………….",
      answer: "David",
      acceptedAnswers: ["David", "DAVID", "david", "D A V I D", "D-A-V-I-D"],
      explain: "Audio đánh vần 5 chữ cái: 'D - A - V - I - D' → 'David'."
    },
    {
      id: "gk21-29",
      type: "INPUT",
      section: "Phần 6 (Câu 27–31): Nghe và viết xuống các tên sau — mp3.6 (Nghe File nghe AUDIO 27-31 ở thanh Audio phía trên)",
      prompt: "Câu 29 (mp3.6 - Number 3): Viết tên riêng được đánh vần: ……………………….",
      answer: "Fiona",
      acceptedAnswers: ["Fiona", "FIONA", "fiona", "F I O N A", "F-I-O-N-A"],
      explain: "Audio đánh vần 5 chữ cái: 'F - I - O - N - A' → 'Fiona'."
    },
    {
      id: "gk21-30",
      type: "INPUT",
      section: "Phần 6 (Câu 27–31): Nghe và viết xuống các tên sau — mp3.6 (Nghe File nghe AUDIO 27-31 ở thanh Audio phía trên)",
      prompt: "Câu 30 (mp3.6 - Number 4): Viết tên riêng được đánh vần: ……………………….",
      answer: "Clark",
      acceptedAnswers: ["Clark", "CLARK", "clark", "C L A R K", "C-L-A-R-K"],
      explain: "Audio đánh vần 5 chữ cái: 'C - L - A - R - K' → 'Clark'."
    },
    {
      id: "gk21-31",
      type: "INPUT",
      section: "Phần 6 (Câu 27–31): Nghe và viết xuống các tên sau — mp3.6 (Nghe File nghe AUDIO 27-31 ở thanh Audio phía trên)",
      prompt: "Câu 31 (mp3.6 - Number 5): Viết tên riêng được đánh vần: ……………………….",
      answer: "Martin",
      acceptedAnswers: ["Martin", "MARTIN", "martin", "M A R T I N", "M-A-R-T-I-N"],
      explain: "Audio đánh vần 6 chữ cái: 'M - A - R - T - I - N' → 'Martin'."
    }
  ]
};
