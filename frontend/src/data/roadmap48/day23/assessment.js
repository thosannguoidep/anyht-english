window.Day23Assessment = {
  // 1. Bài tập hiển thị trực tiếp trong Tab "2. Ngữ Pháp" (Trích nguyên văn 100% từ file PDF UNIT 23 trang 3–4)
  quiz1: [
    { id: "d23-q1-1", q: "Question 1. Tuan _____ Nam played volleyball yesterday.", options: ["A. and", "B. because"], correct: 0, explain: "Nối hai danh từ riêng làm đồng chủ ngữ ('Tuấn và Nam') → chọn 'A. and'." },
    { id: "d23-q1-2", q: "Question 2. Do you want a car ______ a plane?", options: ["A. or", "B. so"], correct: 0, explain: "Câu hỏi đưa ra sự lựa chọn giữa ô tô hay máy bay → chọn 'A. or'." },
    { id: "d23-q1-3", q: "Question 3. They are laughing ______ they are happy.", options: ["A. but", "B. because"], correct: 1, explain: "Vế sau ('they are happy' - họ vui) giải thích lý do vì sao họ đang cười → chọn 'B. because'." },
    { id: "d23-q1-4", q: "Question 4. He is tall ______ he cannot play basketball.", options: ["A. so", "B. but"], correct: 1, explain: "Hai mệnh đề mang ý nghĩa tương phản ('Anh ấy cao nhưng không biết chơi bóng rổ') → chọn 'B. but'." }
  ],

  practice: [
    { id: "d23-p-1", q: "Question 1. John ____ Tim are working in the garden.", options: ["A. and", "B. so"], correct: 0, explain: "Nối hai chủ ngữ 'John và Tim' (đi với động từ số nhiều 'are working') → chọn 'A. and'." },
    { id: "d23-p-2", q: "Question 2. I turn on the heater _______ it is cold.", options: ["A. because", "B. but"], correct: 0, explain: "Vế sau ('it is cold' - trời lạnh) là nguyên nhân bật máy sưởi → chọn 'A. because'." },
    { id: "d23-p-3", q: "Question 3. He loves cooking _____ shopping.", options: ["A. because", "B. and"], correct: 1, explain: "Nối hai danh động từ cùng loại ('cooking' và 'shopping') → chọn 'B. and'." },
    { id: "d23-p-4", q: "Question 4. Do you prefer an apple ______ a banana?", options: ["A. but", "B. or"], correct: 1, explain: "Câu hỏi lựa chọn thích táo hay chuối hơn ('prefer A or B?') → chọn 'B. or'." },
    { id: "d23-p-5", q: "Question 5. He couldn't go to school ______ he was ill.", options: ["A. or", "B. because"], correct: 1, explain: "Vế sau ('he was ill' - cậu ấy bị ốm) là lý do không thể đi học → chọn 'B. because'." },
    { id: "d23-p-6", q: "Question 6. He wants to buy a new TV ______ he doesn't have money.", options: ["A. so", "B. but"], correct: 1, explain: "Hai mệnh đề đối lập ('muốn mua TV mới nhưng không có tiền') → chọn 'B. but'." },
    { id: "d23-p-7", q: "Question 7. Nam was sick ______ he went to see the doctor.", options: ["A. but", "B. so"], correct: 1, explain: "Nam bị ốm nên kết quả là cậu ấy đi khám bác sĩ → chọn 'B. so'." },
    { id: "d23-p-8", q: "Question 8. Is today Monday ______ Tuesday?", options: ["A. or", "B. because"], correct: 0, explain: "Câu hỏi lựa chọn hôm nay là thứ Hai hay thứ Ba → chọn 'A. or'." },
    { id: "d23-p-9", q: "Question 9. ______ it is hot, I turn on the fan.", options: ["A. Or", "B. Because"], correct: 1, explain: "Đứng đầu câu dẫn mệnh đề chỉ nguyên nhân ('Vì trời nóng nên tôi bật quạt') → chọn 'B. Because'." },
    { id: "d23-p-10", q: "Question 10. He enjoys novels _____ cartoons.", options: ["A. and", "B. so"], correct: 0, explain: "Nối hai danh từ số nhiều cùng đóng vai trò tân ngữ ('tiểu thuyết và phim hoạt hình') → chọn 'A. and'." },
    { id: "d23-p-11", q: "Question 11. It was extremely cold ______ I wore a jacket.", options: ["A. so", "B. but"], correct: 0, explain: "Trời cực kỳ lạnh nên kết quả là tôi mặc áo khoác → chọn 'A. so'." },
    { id: "d23-p-12", q: "Question 12. Do you like black _____ white?", options: ["A. because", "B. or"], correct: 1, explain: "Câu hỏi lựa chọn thích màu đen hay màu trắng → chọn 'B. or'." },
    { id: "d23-p-13", q: "Question 13. He feels happy _______ he's having a party tonight.", options: ["A. because", "B. but"], correct: 0, explain: "Vế sau giải thích nguyên nhân anh ấy thấy vui (vì tối nay có bữa tiệc) → chọn 'A. because'." },
    { id: "d23-p-14", q: "Question 14. I was hungry ______ I bought a pizza.", options: ["A. so", "B. or"], correct: 0, explain: "Tôi đói nên kết quả là tôi đã mua một chiếc bánh pizza → chọn 'A. so'." },
    { id: "d23-p-15", q: "Question 15. I met Henry ______ Peter at the supermarket last night.", options: ["A. and", "B. so"], correct: 0, explain: "Nối hai danh từ riêng 'Henry và Peter' → chọn 'A. and'." }
  ],

  // 2. ĐỀ THI ONLINE UNIT 23 (20 CÂU NGUYÊN VĂN TỪ FILE "THI ONLINE UNIT 23")
  gatekeeperExam: [
    // BÀI 1 (Câu 1–5): Chọn liên từ phù hợp trong hộp để điền vào chỗ trống (or | so | and | but | because)
    {
      id: "gk23-1",
      type: "INPUT",
      section: "Bài 1 (Câu 1–5): Chọn liên từ phù hợp trong hộp để điền vào chỗ trống (or | so | and | but | because)",
      prompt: "Câu 1 (Question 1): It was quite hot _______ she turned on the fan.",
      answer: "so",
      acceptedAnswers: ["so"],
      explain: "Trời khá nóng nên kết quả là cô ấy bật quạt → điền 'so'."
    },
    {
      id: "gk23-2",
      type: "INPUT",
      section: "Bài 1 (Câu 1–5): Chọn liên từ phù hợp trong hộp để điền vào chỗ trống (or | so | and | but | because)",
      prompt: "Câu 2 (Question 2): Do you prefer chocolate _______ candy?",
      answer: "or",
      acceptedAnswers: ["or"],
      explain: "Câu hỏi lựa chọn giữa sô-cô-la hay kẹo → điền 'or'."
    },
    {
      id: "gk23-3",
      type: "INPUT",
      section: "Bài 1 (Câu 1–5): Chọn liên từ phù hợp trong hộp để điền vào chỗ trống (or | so | and | but | because)",
      prompt: "Câu 3 (Question 3): He ate the pizza _______ he was hungry.",
      answer: "because",
      acceptedAnswers: ["because"],
      explain: "Vế sau ('he was hungry' - anh ấy đói) là nguyên nhân anh ấy ăn chiếc pizza → điền 'because'."
    },
    {
      id: "gk23-4",
      type: "INPUT",
      section: "Bài 1 (Câu 1–5): Chọn liên từ phù hợp trong hộp để điền vào chỗ trống (or | so | and | but | because)",
      prompt: "Câu 4 (Question 4): I want to go out _______ it's snowing heavily.",
      answer: "but",
      acceptedAnswers: ["but"],
      explain: "Hai mệnh đề tương phản nhau ('Tôi muốn ra ngoài nhưng tuyết đang rơi dày') → điền 'but'."
    },
    {
      id: "gk23-5",
      type: "INPUT",
      section: "Bài 1 (Câu 1–5): Chọn liên từ phù hợp trong hộp để điền vào chỗ trống (or | so | and | but | because)",
      prompt: "Câu 5 (Question 5): We bought a hat _______ a jacket yesterday.",
      answer: "and",
      acceptedAnswers: ["and"],
      explain: "Nối hai danh từ cùng làm tân ngữ ('một chiếc mũ và một chiếc áo khoác') → điền 'and'."
    },

    // BÀI 2 (Câu 6–20): Chọn đáp án đúng (15 câu trắc nghiệm)
    {
      id: "gk23-6",
      type: "MCQ",
      section: "Bài 2 (Câu 6–20): Chọn đáp án đúng (15 câu)",
      q: "Câu 6 (Question 1): These fruits were expensive _______ they were not fresh.",
      options: ["A. but", "B. or"],
      correct: 0,
      explain: "Sự đối lập giữa giá đắt ('expensive') và không tươi ('not fresh') → chọn 'A. but'."
    },
    {
      id: "gk23-7",
      type: "MCQ",
      section: "Bài 2 (Câu 6–20): Chọn đáp án đúng (15 câu)",
      q: "Câu 7 (Question 2): They are dancing _______ singing in the bedroom.",
      options: ["A. so", "B. and"],
      correct: 1,
      explain: "Nối hai động từ V-ing song song ('dancing and singing') → chọn 'B. and'."
    },
    {
      id: "gk23-8",
      type: "MCQ",
      section: "Bài 2 (Câu 6–20): Chọn đáp án đúng (15 câu)",
      q: "Câu 8 (Question 3): Is your baby a boy _______ a girl?",
      options: ["A. so", "B. or"],
      correct: 1,
      explain: "Câu hỏi lựa chọn bé trai hay bé gái → chọn 'B. or'."
    },
    {
      id: "gk23-9",
      type: "MCQ",
      section: "Bài 2 (Câu 6–20): Chọn đáp án đúng (15 câu)",
      q: "Câu 9 (Question 4): She feels tired _______ she is sick.",
      options: ["A. or", "B. because"],
      correct: 1,
      explain: "Vế sau ('she is sick' - cô ấy bị ốm) chỉ nguyên nhân khiến cô ấy thấy mệt → chọn 'B. because'."
    },
    {
      id: "gk23-10",
      type: "MCQ",
      section: "Bài 2 (Câu 6–20): Chọn đáp án đúng (15 câu)",
      q: "Câu 10 (Question 5): Harry bought the book _______ he didn't read it.",
      options: ["A. or", "B. but"],
      correct: 1,
      explain: "Hai hành động trái ngược ('mua sách nhưng lại không đọc') → chọn 'B. but'."
    },
    {
      id: "gk23-11",
      type: "MCQ",
      section: "Bài 2 (Câu 6–20): Chọn đáp án đúng (15 câu)",
      q: "Câu 11 (Question 6): Today is his birthday _______ he will hold a party.",
      options: ["A. but", "B. so"],
      correct: 1,
      explain: "Hôm nay là sinh nhật anh ấy nên anh ấy sẽ tổ chức tiệc (chỉ kết quả) → chọn 'B. so'."
    },
    {
      id: "gk23-12",
      type: "MCQ",
      section: "Bài 2 (Câu 6–20): Chọn đáp án đúng (15 câu)",
      q: "Câu 12 (Question 7): That question was easy _______ it was very long.",
      options: ["A. but", "B. or"],
      correct: 0,
      explain: "Hai tính chất tương phản của câu hỏi ('dễ nhưng lại rất dài') → chọn 'A. but'."
    },
    {
      id: "gk23-13",
      type: "MCQ",
      section: "Bài 2 (Câu 6–20): Chọn đáp án đúng (15 câu)",
      q: "Câu 13 (Question 8): It rained heavily _______ we didn't go to the market.",
      options: ["A. but", "B. so"],
      correct: 1,
      explain: "Trời mưa nặng hạt nên kết quả là chúng tôi đã không đi chợ → chọn 'B. so'."
    },
    {
      id: "gk23-14",
      type: "MCQ",
      section: "Bài 2 (Câu 6–20): Chọn đáp án đúng (15 câu)",
      q: "Câu 14 (Question 9): We have a dog _______ two cats.",
      options: ["A. but", "B. and"],
      correct: 1,
      explain: "Nối hai cụm danh từ bổ sung ('một con chó và hai con mèo') → chọn 'B. and'."
    },
    {
      id: "gk23-15",
      type: "MCQ",
      section: "Bài 2 (Câu 6–20): Chọn đáp án đúng (15 câu)",
      q: "Câu 15 (Question 10): I have to feed the cat _______ my sister often comes home late.",
      options: ["A. so", "B. because"],
      correct: 1,
      explain: "Vế sau giải thích lý do tôi phải cho mèo ăn (vì chị/em gái tôi thường về muộn) → chọn 'B. because'."
    },
    {
      id: "gk23-16",
      type: "MCQ",
      section: "Bài 2 (Câu 6–20): Chọn đáp án đúng (15 câu)",
      q: "Câu 16 (Question 11): Do you want to play football _______ badminton?",
      options: ["A. or", "B. so"],
      correct: 0,
      explain: "Câu hỏi lựa chọn muốn chơi bóng đá hay cầu lông → chọn 'A. or'."
    },
    {
      id: "gk23-17",
      type: "MCQ",
      section: "Bài 2 (Câu 6–20): Chọn đáp án đúng (15 câu)",
      q: "Câu 17 (Question 12): His suit was old _______ he bought a new suit.",
      options: ["A. but", "B. so"],
      correct: 1,
      explain: "Bộ vest của anh ấy đã cũ nên anh ấy mua một bộ mới (chỉ kết quả) → chọn 'B. so'."
    },
    {
      id: "gk23-18",
      type: "MCQ",
      section: "Bài 2 (Câu 6–20): Chọn đáp án đúng (15 câu)",
      q: "Câu 18 (Question 13): His son can play volleyball _______ basketball.",
      options: ["A. but", "B. and"],
      correct: 1,
      explain: "Nối hai môn thể thao cùng làm tân ngữ ('bóng chuyền và bóng rổ') → chọn 'B. and'."
    },
    {
      id: "gk23-19",
      type: "MCQ",
      section: "Bài 2 (Câu 6–20): Chọn đáp án đúng (15 câu)",
      q: "Câu 19 (Question 14): He is rich ______ he is unhappy.",
      options: ["A. but", "B. or"],
      correct: 0,
      explain: "Sự tương phản ('Anh ấy giàu có nhưng không hạnh phúc') → chọn 'A. but'."
    },
    {
      id: "gk23-20",
      type: "MCQ",
      section: "Bài 2 (Câu 6–20): Chọn đáp án đúng (15 câu)",
      q: "Câu 20 (Question 15): He was ill ______ he didn't go to work.",
      options: ["A. so", "B. but"],
      correct: 0,
      explain: "Anh ấy bị ốm nên kết quả là đã không đi làm → chọn 'A. so'."
    }
  ]
};
