// Dũng Mori JLPT N5 Curriculum — Phase 1 (Lessons 01 – 05)
// 100% faithful to "Giáo trình N5 Dũng Mori" (Từ vựng • Ngữ pháp • Hội thoại • Luyện tập mẫu câu • Văn hóa)

window.registerJpLesson({
  lesson: 1,
  phaseId: "jp_p1",
  title: "Bài 01: Chào hỏi & Giới thiệu bản thân",
  summary: "① A は B です • ② A は B じゃありません • ③ A は B ですか • ④ A も B です • ⑤ Danh từ 1 の Danh từ 2",
  videos: [
    "Bản sao của 01.Từ vựng.mp4",
    "Bản sao của 02.Ngữ pháp.mp4_2.mp4",
    "Bản sao của 04.Nâng cao mina 1.mp4_2.mp4",
    "Bản sao của 05.Hội thoại 1.mp4_2.mp4",
    "Bản sao của 06.Nghe hiểu.mp4_2.mp4"
  ],
  vocab: [
    { id: "jp1-v1", kana: "わたし", kanji: "私", romaji: "watashi", hanViet: "TƯ", meaning: "Tôi", group: "1. Đại từ & Xưng hô" },
    { id: "jp1-v2", kana: "わたしたち", kanji: "私たち", romaji: "watashitachi", hanViet: "TƯ", meaning: "Chúng tôi, chúng ta", group: "1. Đại từ & Xưng hô" },
    { id: "jp1-v3", kana: "あなた", kanji: "貴方", romaji: "anata", hanViet: "QUÝ PHƯƠNG", meaning: "Anh, chị, ông, bà, bạn (ngôi thứ 2)", group: "1. Đại từ & Xưng hô" },
    { id: "jp1-v4", kana: "かれ", kanji: "彼", romaji: "kare", hanViet: "BỈ", meaning: "Anh ấy, bạn trai", group: "1. Đại từ & Xưng hô" },
    { id: "jp1-v5", kana: "かのじょ", kanji: "彼女", romaji: "kanojo", hanViet: "BỈ NỮ", meaning: "Cô ấy, bạn gái", group: "1. Đại từ & Xưng hô" },
    { id: "jp1-v6", kana: "みなさん", kanji: "皆さん", romaji: "minasan", hanViet: "GIAI", meaning: "Mọi người, các anh chị, các bạn, quý vị", group: "1. Đại từ & Xưng hô" },
    { id: "jp1-v7", kana: "あのひと", kanji: "あの人", romaji: "ano hito", hanViet: "NHÂN", meaning: "Người kia, người đó", group: "1. Đại từ & Xưng hô" },
    { id: "jp1-v8", kana: "あのかた", kanji: "あの方", romaji: "ano kata", hanViet: "PHƯƠNG", meaning: "Vị kia (cách nói kính trọng của あのひと)", group: "1. Đại từ & Xưng hô" },
    { id: "jp1-v9", kana: "だれ", kanji: "誰", romaji: "dare", hanViet: "THÙY", meaning: "Ai", group: "1. Đại từ & Xưng hô" },
    { id: "jp1-v10", kana: "どなた", kanji: "何方", romaji: "donata", hanViet: "HÀ PHƯƠNG", meaning: "Vị nào (cách nói lịch sự của だれ)", group: "1. Đại từ & Xưng hô" },

    { id: "jp1-v11", kana: "せんせい", kanji: "先生", romaji: "sensei", hanViet: "TIÊN SINH", meaning: "Thầy, cô giáo (dùng gọi hoặc nói về nghề giáo của người khác)", group: "2. Nghề nghiệp & Nơi làm việc" },
    { id: "jp1-v12", kana: "きょうし", kanji: "教師", romaji: "kyoushi", hanViet: "GIÁO SƯ", meaning: "Giáo viên (dùng nói về nghề nghiệp của bản thân/người nhà)", group: "2. Nghề nghiệp & Nơi làm việc" },
    { id: "jp1-v13", kana: "がくせい", kanji: "学生", romaji: "gakusei", hanViet: "HỌC SINH", meaning: "Học sinh, sinh viên", group: "2. Nghề nghiệp & Nơi làm việc" },
    { id: "jp1-v14", kana: "りゅうがくせい", kanji: "留学生", romaji: "ryuugakusei", hanViet: "LƯU HỌC SINH", meaning: "Du học sinh", group: "2. Nghề nghiệp & Nơi làm việc" },
    { id: "jp1-v15", kana: "かいしゃいん", kanji: "会社員", romaji: "kaishain", hanViet: "HỘI XÃ VIÊN", meaning: "Nhân viên công ty (nói chung)", group: "2. Nghề nghiệp & Nơi làm việc" },
    { id: "jp1-v16", kana: "しゃいん", kanji: "社員", romaji: "shain", hanViet: "XÃ VIÊN", meaning: "Nhân viên công ty ~ (đi kèm tên công ty: IMCのしゃいん)", group: "2. Nghề nghiệp & Nơi làm việc" },
    { id: "jp1-v17", kana: "ぎんこういん", kanji: "銀行員", romaji: "ginkouin", hanViet: "NGÂN HÀNG VIÊN", meaning: "Nhân viên ngân hàng", group: "2. Nghề nghiệp & Nơi làm việc" },
    { id: "jp1-v18", kana: "いしゃ", kanji: "医者", romaji: "isha", hanViet: "Y GIẢ", meaning: "Bác sĩ", group: "2. Nghề nghiệp & Nơi làm việc" },
    { id: "jp1-v19", kana: "うんてんしゅ", kanji: "運転手", romaji: "untenshu", hanViet: "VẬN CHUYỂN THỦ", meaning: "Tài xế, lái xe", group: "2. Nghề nghiệp & Nơi làm việc" },
    { id: "jp1-v20", kana: "エンジニア", kanji: "", romaji: "enjinia", hanViet: "", meaning: "Kỹ sư", group: "2. Nghề nghiệp & Nơi làm việc" },
    { id: "jp1-v21", kana: "だいがく", kanji: "大学", romaji: "daigaku", hanViet: "ĐẠI HỌC", meaning: "Trường đại học", group: "2. Nghề nghiệp & Nơi làm việc" },
    { id: "jp1-v22", kana: "びょういん", kanji: "病院", romaji: "byouin", hanViet: "BỆNH VIỆN", meaning: "Bệnh viện", group: "2. Nghề nghiệp & Nơi làm việc" },

    { id: "jp1-v23", kana: "にほん", kanji: "日本", romaji: "Nihon", hanViet: "NHẬT BẢN", meaning: "Nhật Bản", group: "3. Quốc gia & Ngôn ngữ" },
    { id: "jp1-v24", kana: "ベトナム", kanji: "", romaji: "Betonamu", hanViet: "", meaning: "Việt Nam", group: "3. Quốc gia & Ngôn ngữ" },
    { id: "jp1-v25", kana: "かんこく", kanji: "韓国", romaji: "Kankoku", hanViet: "HÀN QUỐC", meaning: "Hàn Quốc", group: "3. Quốc gia & Ngôn ngữ" },
    { id: "jp1-v26", kana: "ちゅうごく", kanji: "中国", romaji: "Chuugoku", hanViet: "TRUNG QUỐC", meaning: "Trung Quốc", group: "3. Quốc gia & Ngôn ngữ" },
    { id: "jp1-v27", kana: "アメリカ", kanji: "", romaji: "Amerika", hanViet: "", meaning: "Mỹ", group: "3. Quốc gia & Ngôn ngữ" },
    { id: "jp1-v28", kana: "イギリス", kanji: "", romaji: "Igirisu", hanViet: "", meaning: "Anh", group: "3. Quốc gia & Ngôn ngữ" },
    { id: "jp1-v29", kana: "インド", kanji: "", romaji: "Indo", hanViet: "", meaning: "Ấn Độ", group: "3. Quốc gia & Ngôn ngữ" },
    { id: "jp1-v30", kana: "タイ", kanji: "", romaji: "Tai", hanViet: "", meaning: "Thái Lan", group: "3. Quốc gia & Ngôn ngữ" },
    { id: "jp1-v31", kana: "インドネシア", kanji: "", romaji: "Indoneshia", hanViet: "", meaning: "Indonesia", group: "3. Quốc gia & Ngôn ngữ" },
    { id: "jp1-v32", kana: "～じん", kanji: "～人", romaji: "-jin", hanViet: "NHÂN", meaning: "Người nước ~ (ví dụ: ベトナムじん = người Việt Nam)", group: "3. Quốc gia & Ngôn ngữ" },
    { id: "jp1-v33", kana: "～ご", kanji: "～語", romaji: "-go", hanViet: "NGỮ", meaning: "Tiếng ~ (ví dụ: にほんご = tiếng Nhật)", group: "3. Quốc gia & Ngôn ngữ" },

    { id: "jp1-v34", kana: "かぞく", kanji: "家族", romaji: "kazoku", hanViet: "GIA TỘC", meaning: "Gia đình", group: "4. Văn hóa: Gia đình (家族)" },
    { id: "jp1-v35", kana: "おとうさん", kanji: "お父さん", romaji: "otousan", hanViet: "PHỤ", meaning: "Bố (gọi bố mình hoặc nói về bố người khác)", group: "4. Văn hóa: Gia đình (家族)" },
    { id: "jp1-v36", kana: "ちち", kanji: "父", romaji: "chichi", hanViet: "PHỤ", meaning: "Bố (khi kể về bố mình với người ngoài)", group: "4. Văn hóa: Gia đình (家族)" },
    { id: "jp1-v37", kana: "おかあさん", kanji: "お母さん", romaji: "okaasan", hanViet: "MẪU", meaning: "Mẹ (gọi mẹ mình hoặc nói về mẹ người khác)", group: "4. Văn hóa: Gia đình (家族)" },
    { id: "jp1-v38", kana: "はは", kanji: "母", romaji: "haha", hanViet: "MẪU", meaning: "Mẹ (khi kể về mẹ mình với người ngoài)", group: "4. Văn hóa: Gia đình (家族)" },
    { id: "jp1-v39", kana: "ごしゅじん", kanji: "ご主人", romaji: "goshujin", hanViet: "CHỦ NHÂN", meaning: "Chồng (của người khác)", group: "4. Văn hóa: Gia đình (家族)" },
    { id: "jp1-v40", kana: "おっと／しゅじん", kanji: "夫／主人", romaji: "otto / shujin", hanViet: "PHU / CHỦ NHÂN", meaning: "Chồng (của mình)", group: "4. Văn hóa: Gia đình (家族)" },
    { id: "jp1-v41", kana: "おくさん", kanji: "奥さん", romaji: "okusan", hanViet: "ÁO", meaning: "Vợ (của người khác)", group: "4. Văn hóa: Gia đình (家族)" },
    { id: "jp1-v42", kana: "つま／かない", kanji: "妻／家内", romaji: "tsuma / kanai", hanViet: "THÊ / GIA NỘI", meaning: "Vợ (của mình)", group: "4. Văn hóa: Gia đình (家族)" },

    { id: "jp1-v43", kana: "しゅっしん", kanji: "出身", romaji: "shusshin", hanViet: "XUẤT THÂN", meaning: "Xuất thân, quê quán", group: "5. Giao tiếp & Chào hỏi" },
    { id: "jp1-v44", kana: "～からきました", kanji: "～から来ました", romaji: "...kara kimashita", hanViet: "LAI", meaning: "(Tôi) đến từ ~", group: "5. Giao tiếp & Chào hỏi" },
    { id: "jp1-v45", kana: "はじめまして", kanji: "初めまして", romaji: "hajimemashite", hanViet: "SƠ", meaning: "Rất vui được làm quen (câu mở đầu khi mới gặp lần đầu)", group: "5. Giao tiếp & Chào hỏi" },
    { id: "jp1-v46", kana: "どうぞよろしくおねがいします", kanji: "どうぞよろしくお願いします", romaji: "douzo yoroshiku onegaishimasu", hanViet: "NGUYỆN", meaning: "Rất mong nhận được sự giúp đỡ của anh/chị", group: "5. Giao tiếp & Chào hỏi" },
    { id: "jp1-v47", kana: "しつれいですが", kanji: "失礼ですが", romaji: "shitsurei desu ga", hanViet: "THẤT LỄ", meaning: "Xin lỗi thất lễ nhưng... (dùng mở lời khi hỏi thông tin cá nhân)", group: "5. Giao tiếp & Chào hỏi" },
    { id: "jp1-v48", kana: "おしごとはなんですか", kanji: "お仕事は何ですか", romaji: "oshigoto wa nan desu ka", hanViet: "SĨ SỰ / HÀ", meaning: "Công việc của anh/chị là gì thế?", group: "5. Giao tiếp & Chào hỏi" },
    { id: "jp1-v49", kana: "おなまえをもういちどおねがいします", kanji: "お名前をもう一度お願いします", romaji: "onamae o mou ichido onegaishimasu", hanViet: "DANH TIỀN / NHẤT ĐỘ", meaning: "Anh/chị vui lòng nhắc lại tên một lần nữa được không ạ?", group: "5. Giao tiếp & Chào hỏi" },
    { id: "jp1-v50", kana: "はい／いいえ／そうですか", kanji: "", romaji: "hai / iie / sou desu ka", hanViet: "", meaning: "Vâng, dạ / Không / Vậy à, thế à", group: "5. Giao tiếp & Chào hỏi" }
  ],
  grammar: [
    {
      id: "jp1-g1",
      pattern: "A は B です",
      title: "1. Câu khẳng định danh từ (A là B)",
      explain: "Trợ từ「は」(luôn đọc là 'wa') đứng ngay sau danh từ A để đánh dấu A là chủ đề của câu.「です」đặt ở cuối câu thể hiện sự khẳng định lịch sự.",
      notes: [
        "Chữ Hiragana「は」khi là từ vựng đọc là 'ha', nhưng khi làm trợ từ ngữ pháp luôn đọc là 'wa'.",
        "Khi gọi tên người khác, gắn hậu tố「～さん」(anh/chị/ông/bà) sau tên (ví dụ: サンさん). Tuyệt đối KHÔNG gắn「～さん」vào sau tên của chính mình!"
      ],
      examples: [
        { jp: "わたしは ベトナム人です。", reading: "わたしは ベトナムじんです。", romaji: "Watashi wa Betonamu-jin desu.", vi: "Tôi là người Việt Nam." },
        { jp: "あの人は 韓国人です。", reading: "あのひとは かんこくじんです。", romaji: "Ano hito wa Kankoku-jin desu.", vi: "Người kia là người Hàn Quốc." },
        { jp: "サンさんは 医者です。", reading: "サンさんは いしゃです。", romaji: "San-san wa isha desu.", vi: "Anh Sang là bác sĩ." }
      ]
    },
    {
      id: "jp1-g2",
      pattern: "A は B じゃありません（ではありません）",
      title: "2. Câu phủ định danh từ (A không phải là B)",
      explain: "Để phủ định câu danh từ, ta đổi「です」thành「じゃありません」(thông dụng trong giao tiếp hàng ngày) hoặc「ではありません」(trang trọng hơn, hay dùng trong văn viết/phát biểu).",
      notes: [
        "Trong chữ「では」,「は」cũng đóng vai trò trợ từ nên đọc là 'dewa arimasen'.",
        "Thể ngắn thân mật tương ứng là「じゃない」."
      ],
      examples: [
        { jp: "わたしは 中国人じゃありません。", reading: "わたしは ちゅうごくじんじゃありません。", romaji: "Watashi wa Chuugoku-jin ja arimasen.", vi: "Tôi không phải là người Trung Quốc." },
        { jp: "あの人は 韓国人じゃありません。", reading: "あのひとは かんこくじんじゃありません。", romaji: "Ano hito wa Kankoku-jin ja arimasen.", vi: "Người kia không phải là người Hàn Quốc." },
        { jp: "サンさんは 医者ではありません。", reading: "サンさんは いしゃではありません。", romaji: "San-san wa isha dewa arimasen.", vi: "Anh Sang không phải là bác sĩ." }
      ]
    },
    {
      id: "jp1-g3",
      pattern: "A は B ですか",
      title: "3. Câu nghi vấn (A có phải là B không?)",
      explain: "Thêm trợ từ nghi vấn「か」vào cuối câu và lên giọng ở cuối để tạo câu hỏi. Cuối câu tiếng Nhật chuẩn dùng dấu chấm tròn「。」(hoặc dấu「？」trong hội thoại thân mật).",
      notes: [
        "Câu hỏi Yes/No: Trả lời khẳng định bằng「はい、B です。」và phủ định bằng「いいえ、B じゃありません。」.",
        "Câu hỏi có từ để hỏi (だれ / どなた / なん): Đặt từ để hỏi vào vị trí cần hỏi, trả lời trực tiếp không dùng はい/いいえ."
      ],
      examples: [
        { jp: "ミンさんは ベトナム人ですか。— はい、ベトナム人です。", reading: "ミンさんは ベトナムじんですか。— はい、ベトナムじんです。", romaji: "Min-san wa Betonamu-jin desu ka. — Hai, Betonamu-jin desu.", vi: "Bạn Minh là người Việt Nam phải không? — Vâng, là người Việt Nam." },
        { jp: "あの方は どなたですか。— ゆか先生です。", reading: "あのかたは どなたですか。— ゆかせんせいです。", romaji: "Ano kata wa donata desu ka. — Yuka-sensei desu.", vi: "Vị kia là vị nào thế ạ? — Là cô giáo Yuka." }
      ]
    },
    {
      id: "jp1-g4",
      pattern: "A も B です",
      title: "4. Trợ từ「も」— Cũng (A cũng là B)",
      explain: "Khi chủ đề mới có cùng đặc điểm/thuộc tính B với câu trước đó, ta dùng trợ từ「も」thay thế trực tiếp vào vị trí của trợ từ「は」.",
      notes: [
        "Không dùng chồng「はも」mà thay hẳn「は」bằng「も」."
      ],
      examples: [
        { jp: "わたしは 学生です。チャンさんも 学生です。", reading: "わたしは がくせいです。チャンさんも がくせいです。", romaji: "Watashi wa gakusei desu. Chan-san mo gakusei desu.", vi: "Tôi là học sinh. Bạn Trang cũng là học sinh." },
        { jp: "わたしたちも エンジニアです。", reading: "わたしたちも エンジニアです。", romaji: "Watashitachi mo enjinia desu.", vi: "Chúng tôi cũng là kỹ sư." }
      ]
    },
    {
      id: "jp1-g5",
      pattern: "N1 の N2",
      title: "5. Trợ từ「の」— Sở hữu & Trực thuộc (N2 của N1)",
      explain: "Trợ từ「の」nối hai danh từ, trong đó N1 bổ nghĩa hoặc xác định quyền sở hữu, tổ chức trực thuộc, chuyên môn cho N2 (trật tự ngược với tiếng Việt: N2 của N1).",
      notes: [
        "N1 thường là tổ chức/trường học/công ty/chuyên ngành/chủ sở hữu; N2 là danh từ chính (ví dụ: ズンもりの学生 = học sinh của Dũng Mori)."
      ],
      examples: [
        { jp: "ズンもりの 学生です。", reading: "ズンもりの がくせいです。", romaji: "Zun Mori no gakusei desu.", vi: "(Tôi) là học sinh của Dũng Mori." },
        { jp: "ソニーの 社員です。", reading: "ソニーの しゃいんです。", romaji: "Sonii no shain desu.", vi: "(Tôi) là nhân viên của Sony." },
        { jp: "日本語の 教師です。", reading: "にほんごの きょうしです。", romaji: "Nihongo no kyoushi desu.", vi: "(Tôi) là giáo viên tiếng Nhật." }
      ]
    },
    {
      id: "jp1-g6",
      pattern: "はじめまして、～です。しゅっしんは ～です。",
      title: "6. Mẫu tự giới thiệu bản thân (自己紹介) & Giới thiệu người khác",
      explain: "Công thức giới thiệu bản thân chuẩn Nhật Bản gồm 4 bước: ① はじめまして (Chào lần đầu) → ② Tên + です → ③ Quê quán (しゅっしんは ～です / ～からきました) & Nghề nghiệp → ④ どうぞよろしくお願いします. Khi giới thiệu người thứ 3, dùng「こちらは ～さんです」.",
      notes: [
        "Khi người kia nói「どうぞよろしくお願いします」, đáp lại lịch sự bằng「こちらこそ、どうぞよろしくお願いします」hoặc khiêm nhường「どうぞよろしくお願いいたします」."
      ],
      examples: [
        { jp: "はじめまして、トゥイです。出身は ナム・ディンです。ズンもりの学生です。どうぞ、よろしくお願いします。", reading: "はじめまして、トゥイです。しゅっしんは ナム・ディンです。ズンもりのがくせいです。どうぞ、よろしくおねがいします。", romaji: "Hajimemashite, Tui desu. Shusshin wa Namu Din desu. Zun Mori no gakusei desu. Douzo, yoroshiku onegaishimasu.", vi: "Xin chào, em tên là Thúy. Quê em ở Nam Định. Em là học sinh của Dũng Mori. Rất vui được làm quen với mọi người." },
        { jp: "こちらは ホアさんの ご主人です。", reading: "こちらは ホアさんの ごしゅじんです。", romaji: "Kochira wa Hoa-san no goshujin desu.", vi: "Đây là chồng của bạn Hoa." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại Bài 01: Ra mắt tại trung tâm Nihongo no Mori",
    contextVi: "Thầy Dũng giới thiệu hai giáo viên người Nhật là thầy Miyamoto và thầy Shimakawa với cả lớp (trích Hội thoại 1 Dũng Mori).",
    lines: [
      {
        speaker: "ズン",
        jp: "みなさん、こんにちは。こちらは みやもと先生です。こちらは しまかわ先生です。",
        reading: "みなさん、こんにちは。こちらは みやもとせんせいです。こちらは しまかわせんせいです。",
        romaji: "Minasan, konnichiwa. Kochira wa Miyamoto-sensei desu. Kochira wa Shimakawa-sensei desu.",
        vi: "Chào mọi người! Đây là thầy Miyamoto, còn đây là thầy Shimakawa."
      },
      {
        speaker: "みやもと",
        jp: "はじめまして、みやもとです。日本語の森の 先生です。出身は 福岡です。どうぞ、よろしくお願いいたします。",
        reading: "はじめまして、みやもとです。にほんごのもりの せんせいです。しゅっしんは ふくおかです。どうぞ、よろしくおねがいいたします。",
        romaji: "Hajimemashite, Miyamoto desu. Nihongo no Mori no sensei desu. Shusshin wa Fukuoka desu. Douzo, yoroshiku onegai itashimasu.",
        vi: "Rất vui được làm quen, tôi là Miyamoto. Tôi là giáo viên của Nihongo no Mori. Tôi đến từ Fukuoka. Sau này rất mong nhận được sự giúp đỡ của mọi người."
      },
      {
        speaker: "しまかわ",
        jp: "はじめまして、しまかわです。わたしも 日本語の森の 先生です。出身は 山口です。",
        reading: "はじめまして、しまかわです。わたしも にほんごのもりの せんせいです。しゅっしんは やまぐちです。",
        romaji: "Hajimemashite, Shimakawa desu. Watashi mo Nihongo no Mori no sensei desu. Shusshin wa Yamaguchi desu.",
        vi: "Rất vui được làm quen, tôi là Shimakawa. Tôi cũng là giáo viên tại Nihongo no Mori. Quê tôi ở Yamaguchi."
      },
      {
        speaker: "トゥイ",
        jp: "失礼ですが、お名前を もう一度 お願いします。",
        reading: "しつれいですが、おなまえを もういちど おねがいします。",
        romaji: "Shitsurei desu ga, onamae o mou ichido onegaishimasu.",
        vi: "Xin thất lễ một chút, thầy vui lòng nhắc lại tên một lần nữa được không ạ?"
      },
      {
        speaker: "しまかわ",
        jp: "「しまかわ」です。",
        reading: "「しまかわ」です。",
        romaji: "'Shimakawa' desu.",
        vi: "Tên tôi là 'Shimakawa'."
      },
      {
        speaker: "トゥイ",
        jp: "しまかわ先生ですね。わたしは トゥイです。ズンもりの 学生です。どうぞ よろしくお願いします。",
        reading: "しまかわせんせいですね。わたしは トゥイです。ズンもりの がくせいです。どうぞ よろしくおねがいします。",
        romaji: "Shimakawa-sensei desu ne. Watashi wa Tui desu. Zun Mori no gakusei desu. Douzo yoroshiku onegaishimasu.",
        vi: "Là thầy Shimakawa nhỉ. Em là Thúy, học viên của Dũng Mori. Rất mong nhận được sự chỉ bảo của thầy ạ!"
      }
    ]
  },
  drills: [
    {
      id: "jp1-d1",
      viPrompt: "Đây là chồng của bạn Hoa. (ごしゅじん)",
      hint: "こちらは + Tên + さんの + ごしゅじんです",
      jpAnswer: "こちらはホアさんのご主人です。",
      readingAnswer: "こちらはホアさんのごしゅじんです。",
      romajiAnswer: "Kochira wa Hoa-san no goshujin desu.",
      acceptedAnswers: [
        "こちらはホアさんのごしゅじんです",
        "こちらはホアさんのご主人です",
        "kochira wa hoa-san no goshujin desu",
        "kochira wa hoa san no goshujin desu"
      ],
      explain: "Dùng「こちらは」để giới thiệu lịch sự một người, kết hợp「ホアさんのご主人」(chồng của bạn Hoa — gọi chồng người khác phải dùng ごしゅじん)."
    },
    {
      id: "jp1-d2",
      viPrompt: "Vợ của tôi là giáo viên tiếng Nhật. (教師)",
      hint: "わたしのつまは + Ngôn ngữ + の + Nghề nghiệp + です",
      jpAnswer: "私のつまは日本語の教師です。",
      readingAnswer: "わたしのつまはにほんごのきょうしです。",
      romajiAnswer: "Watashi no tsuma wa Nihongo no kyoushi desu.",
      acceptedAnswers: [
        "私のつまは日本語の教師です",
        "私の妻は日本語の教師です",
        "わたしのつまはにほんごのきょうしです",
        "わたしのかないはにほんごのきょうしです",
        "私の家内は日本語の教師です",
        "watashi no tsuma wa nihongo no kyoushi desu",
        "watashi no kanai wa nihongo no kyoushi desu"
      ],
      explain: "Khi nói về vợ của mình với người ngoài dùng「つま」(妻) hoặc「かない」(家内), và nghề giáo của người nhà dùng「教師」(きょうし), không dùng 先生."
    },
    {
      id: "jp1-d3",
      viPrompt: "Tôi không phải là người Trung Quốc. Tôi là người Việt Nam. (中国人)",
      hint: "わたしは + Quốc tịch 1 + じゃありません。+ Quốc tịch 2 + です。",
      jpAnswer: "私は中国人じゃありません。ベトナム人です。",
      readingAnswer: "わたしはちゅうごくじんじゃありません。ベトナムじんです。",
      romajiAnswer: "Watashi wa Chuugoku-jin ja arimasen. Betonamu-jin desu.",
      acceptedAnswers: [
        "私は中国人じゃありません。ベトナム人です",
        "わたしはちゅうごくじんじゃありません。ベトナムじんです",
        "私は中国人ではありません。ベトナム人です",
        "わたしはちゅうごくじんではありません。ベトナムじんです",
        "watashi wa chuugokujin ja arimasen. betonamujin desu",
        "watashi wa chuugoku-jin ja arimasen. betonamu-jin desu"
      ],
      explain: "Phủ định danh từ dùng「～じゃありません」(hoặc ではありません). Ở câu thứ hai chủ đề vẫn là 'Tôi' nên lược bỏ「わたしは」cho tự nhiên."
    },
    {
      id: "jp1-d4",
      viPrompt: "Chúng tôi cũng là kỹ sư. (私たち)",
      hint: "わたしたち + も + Nghề nghiệp + です",
      jpAnswer: "私たちもエンジニアです。",
      readingAnswer: "わたしたちもエンジニアです。",
      romajiAnswer: "Watashitachi mo enjinia desu.",
      acceptedAnswers: [
        "私たちもエンジニアです",
        "わたしたちもエンジニアです",
        "watashitachi mo enjinia desu"
      ],
      explain: "Trợ từ「も」(cũng) thay thế trực tiếp cho trợ từ「は」sau chủ đề「私たち」(chúng tôi)."
    },
    {
      id: "jp1-d5",
      viPrompt: "Anh ấy là du học sinh người Hàn Quốc. (留学生)",
      hint: "かれは + Quốc gia + の + りゅうがくせいです",
      jpAnswer: "彼は韓国の留学生です。",
      readingAnswer: "かれはかんこくのりゅうがくせいです。",
      romajiAnswer: "Kare wa Kankoku no ryuugakusei desu.",
      acceptedAnswers: [
        "彼は韓国の留学生です",
        "かれはかんこくのりゅうがくせいです",
        "彼は韓国人の留学生です",
        "かれはかんこくじんのりゅうがくせいです",
        "kare wa kankoku no ryuugakusei desu"
      ],
      explain: "Dùng「韓国の留学生」(du học sinh đến từ Hàn Quốc) với trợ từ「の」nối xuất xứ/quốc gia và danh từ chỉ người."
    }
  ],
  quiz: [
    {
      id: "jp1-q1",
      q: "Câu 1: わたし（ ＿ ）ベトナム人です。",
      options: ["A. は", "B. の", "C. も", "D. か"],
      correct: 0,
      explain: "Trợ từ「は」(đọc là wa) đánh dấu chủ đề của câu khẳng định 'Tôi là người Việt Nam'."
    },
    {
      id: "jp1-q2",
      q: "Câu 2: サンさんは 医者（ ＿ ）。",
      options: ["A. じゃありません", "B. ありません", "C. じゃないません", "D. ではます"],
      correct: 0,
      explain: "Mẫu phủ định lịch sự của danh từ là「N じゃありません」hoặc「N ではありません」."
    },
    {
      id: "jp1-q3",
      q: "Câu 3: あの方は（ ＿ ）ですか。— しまかわ先生です。",
      options: ["A. なん", "B. どこ", "C. どなた", "D. いつ"],
      correct: 2,
      explain: "Chủ ngữ dùng từ kính trọng「あの方」(vị kia) nên từ để hỏi tương ứng phải là「どなた」(vị nào)."
    },
    {
      id: "jp1-q4",
      q: "Câu 4: わたしは 学生です。チャンさん（ ＿ ）学生です。",
      options: ["A. は", "B. も", "C. の", "D. と"],
      correct: 1,
      explain: "Bạn Trang có cùng thuộc tính 'là học sinh' với câu trước nên dùng trợ từ「も」(cũng)."
    },
    {
      id: "jp1-q5",
      q: "Câu 5: ミンさんは ソニー（ ＿ ）社員です。",
      options: ["A. は", "B. も", "C. か", "D. の"],
      correct: 3,
      explain: "Từ「社員」(しゃいん) luôn đi kèm tên công ty qua trợ từ「の」: ソニーの社員 (nhân viên của Sony)."
    },
    {
      id: "jp1-q6",
      q: "Câu 6: Khi giới thiệu nghề nghiệp của CHÍNH MÌNH là giáo viên tiếng Nhật, cách nói nào chuẩn xác nhất?",
      options: [
        "A. わたしは 日本語の 先生です。",
        "B. わたしは 日本語の 教師です。",
        "C. わたしさん は 日本語の 教師です。",
        "D. わたしは 日本語じん です。"
      ],
      correct: 1,
      explain: "「教師」(きょうし) dùng để nói về nghề giáo viên của bản thân/người nhà một cách khiêm nhường;「先生」là danh xưng tôn kính dành cho người khác."
    },
    {
      id: "jp1-q7",
      q: "Câu 7: Khi gọi hoặc nhắc đến 'chồng của bạn Hoa', ta dùng từ nào?",
      options: ["A. おっと", "B. かない", "C. ごしゅじん", "D. つま"],
      correct: 2,
      explain: "「ご主人」(ごしゅじん) dùng để chỉ chồng của người khác;「夫／主人」(おっと／しゅじん) chỉ chồng của mình."
    },
    {
      id: "jp1-q8",
      q: "Câu 8: A:「ミンさんは 韓国人ですか。」— B:「いいえ、韓国人（ ＿ ）。ベトナム人です。」",
      options: ["A. です", "B. ですか", "C. じゃありません", "D. もです"],
      correct: 2,
      explain: "Trả lời「いいえ」(Không) thì vế sau phải ở dạng phủ định「韓国人じゃありません」."
    },
    {
      id: "jp1-q9",
      q: "Câu 9: Khi muốn hỏi lịch sự nghề nghiệp của người đối diện, ta nói:",
      options: [
        "A. 失礼ですが、お仕事は なんですか。",
        "B. 失礼ですが、お名前は だれですか。",
        "C. はじめまして、お仕事です。",
        "D. どうぞ よろしく お願いします。"
      ],
      correct: 0,
      explain: "「失礼ですが、お仕事はなんですか。」= Xin lỗi thất lễ, công việc của anh/chị là gì thế ạ?"
    },
    {
      id: "jp1-q10",
      q: "Câu 10: Cách đọc đúng của chữ Hán「留学生」(du học sinh) là:",
      options: ["A. だいがくせい", "B. りゅうがくせい", "C. かいしゃいん", "D. ぎんこういん"],
      correct: 1,
      explain: "留学生 (LƯU HỌC SINH) đọc là「りゅうがくせい」(có trường âm ゅう)."
    }
  ]
});

window.registerJpLesson({
  lesson: 2,
  phaseId: "jp_p1",
  title: "Bài 02: Đây là cái gì",
  summary: "① これ／それ／あれ は N です • ② この N／その N／あの N • ③ だれの N／なんの N（Trợ từ の chỉ sở hữu & nội dung）",
  videos: [
    "Bản sao của 01. Từ vựng.mp4_2.mp4",
    "Bản sao của 02. Ngữ pháp.mp4_2.mp4",
    "Bản sao của 04. Nâng cao Mina 2, 3.mp4_2.mp4",
    "Bản sao của 05. Hội thoại 2.mp4_2.mp4",
    "Bản sao của 06. Nghe hiểu.mp4_2.mp4"
  ],
  vocab: [
    { id: "jp2-v1", kana: "これ", kanji: "", romaji: "kore", hanViet: "", meaning: "Cái này, đây (vật ở gần người nói)", group: "1. Đại từ chỉ định & Từ hỏi" },
    { id: "jp2-v2", kana: "それ", kanji: "", romaji: "sore", hanViet: "", meaning: "Cái đó, đó (vật ở gần người nghe)", group: "1. Đại từ chỉ định & Từ hỏi" },
    { id: "jp2-v3", kana: "あれ", kanji: "", romaji: "are", hanViet: "", meaning: "Cái kia, kia (vật ở xa cả người nói và người nghe)", group: "1. Đại từ chỉ định & Từ hỏi" },
    { id: "jp2-v4", kana: "この～", kanji: "", romaji: "kono...", hanViet: "", meaning: "~ này (bắt buộc cộng Danh từ phía sau)", group: "1. Đại từ chỉ định & Từ hỏi" },
    { id: "jp2-v5", kana: "その～", kanji: "", romaji: "sono...", hanViet: "", meaning: "~ đó (bắt buộc cộng Danh từ phía sau)", group: "1. Đại từ chỉ định & Từ hỏi" },
    { id: "jp2-v6", kana: "あの～", kanji: "", romaji: "ano...", hanViet: "", meaning: "~ kia (bắt buộc cộng Danh từ phía sau)", group: "1. Đại từ chỉ định & Từ hỏi" },
    { id: "jp2-v7", kana: "なん", kanji: "何", romaji: "nan", hanViet: "HÀ", meaning: "Cái gì", group: "1. Đại từ chỉ định & Từ hỏi" },
    { id: "jp2-v8", kana: "そう", kanji: "", romaji: "sou", hanViet: "", meaning: "Đúng, phải, đúng vậy (はい、そうです)", group: "1. Đại từ chỉ định & Từ hỏi" },
    { id: "jp2-v9", kana: "ちがいます", kanji: "違います", romaji: "chigaimasu", hanViet: "VI", meaning: "Không phải, sai rồi", group: "1. Đại từ chỉ định & Từ hỏi" },

    { id: "jp2-v10", kana: "パソコン", kanji: "", romaji: "pasokon", hanViet: "", meaning: "Máy tính cá nhân (laptop/PC)", group: "2. Thiết bị điện tử" },
    { id: "jp2-v11", kana: "けいたい", kanji: "携帯", romaji: "keitai", hanViet: "HUỀ ĐỚI", meaning: "Điện thoại di động (nói tắt của 携帯電話)", group: "2. Thiết bị điện tử" },
    { id: "jp2-v12", kana: "でんわ", kanji: "電話", romaji: "denwa", hanViet: "ĐIỆN THOẠI", meaning: "Điện thoại", group: "2. Thiết bị điện tử" },
    { id: "jp2-v13", kana: "アイフォン", kanji: "", romaji: "aifon", hanViet: "", meaning: "Điện thoại iPhone", group: "2. Thiết bị điện tử" },
    { id: "jp2-v14", kana: "じゅうでんき", kanji: "充電器", romaji: "juudenki", hanViet: "SUNG ĐIỆN KHÍ", meaning: "Cục sạc pin", group: "2. Thiết bị điện tử" },
    { id: "jp2-v15", kana: "ヘッドフォン", kanji: "", romaji: "heddofon", hanViet: "", meaning: "Tai nghe chụp tai", group: "2. Thiết bị điện tử" },
    { id: "jp2-v16", kana: "カメラ", kanji: "", romaji: "kamera", hanViet: "", meaning: "Máy ảnh", group: "2. Thiết bị điện tử" },
    { id: "jp2-v17", kana: "テレビ", kanji: "", romaji: "terebi", hanViet: "", meaning: "Tivi", group: "2. Thiết bị điện tử" },
    { id: "jp2-v18", kana: "エアコン", kanji: "", romaji: "eakon", hanViet: "", meaning: "Máy điều hòa", group: "2. Thiết bị điện tử" },

    { id: "jp2-v19", kana: "ペン", kanji: "", romaji: "pen", hanViet: "", meaning: "Cây bút", group: "3. Văn phòng phẩm & Sách báo" },
    { id: "jp2-v20", kana: "ボールペン", kanji: "", romaji: "boorupen", hanViet: "", meaning: "Bút bi", group: "3. Văn phòng phẩm & Sách báo" },
    { id: "jp2-v21", kana: "えんぴつ", kanji: "鉛筆", romaji: "enpitsu", hanViet: "DUYÊN BÚT", meaning: "Bút chì", group: "3. Văn phòng phẩm & Sách báo" },
    { id: "jp2-v22", kana: "けしゴム", kanji: "消しゴム", romaji: "keshigomu", hanViet: "TIÊU", meaning: "Cục tẩy, gôm", group: "3. Văn phòng phẩm & Sách báo" },
    { id: "jp2-v23", kana: "ほん", kanji: "本", romaji: "hon", hanViet: "BẢN", meaning: "Sách", group: "3. Văn phòng phẩm & Sách báo" },
    { id: "jp2-v24", kana: "ノート", kanji: "", romaji: "nooto", hanViet: "", meaning: "Quyển vở", group: "3. Văn phòng phẩm & Sách báo" },
    { id: "jp2-v25", kana: "てちょう", kanji: "手帳", romaji: "techou", hanViet: "THỦ TRƯỚNG", meaning: "Sổ tay", group: "3. Văn phòng phẩm & Sách báo" },
    { id: "jp2-v26", kana: "じしょ", kanji: "辞書", romaji: "jisho", hanViet: "TỪ THƯ", meaning: "Từ điển", group: "3. Văn phòng phẩm & Sách báo" },
    { id: "jp2-v27", kana: "しんぶん", kanji: "新聞", romaji: "shinbun", hanViet: "TÂN VĂN", meaning: "Báo", group: "3. Văn phòng phẩm & Sách báo" },
    { id: "jp2-v28", kana: "ざっし", kanji: "雑誌", romaji: "zasshi", hanViet: "TẠP CHÍ", meaning: "Tạp chí", group: "3. Văn phòng phẩm & Sách báo" },
    { id: "jp2-v29", kana: "めいし", kanji: "名刺", romaji: "meishi", hanViet: "DANH THÍCH", meaning: "Danh thiếp", group: "3. Văn phòng phẩm & Sách báo" },
    { id: "jp2-v30", kana: "カード", kanji: "", romaji: "kaado", hanViet: "", meaning: "Thẻ, cạc", group: "3. Văn phòng phẩm & Sách báo" },
    { id: "jp2-v31", kana: "クレジットカード", kanji: "", romaji: "kurejitto kaado", hanViet: "", meaning: "Thẻ tín dụng", group: "3. Văn phòng phẩm & Sách báo" },
    { id: "jp2-v32", kana: "えいご", kanji: "英語", romaji: "eigo", hanViet: "ANH NGỮ", meaning: "Tiếng Anh", group: "3. Văn phòng phẩm & Sách báo" },

    { id: "jp2-v33", kana: "くるま", kanji: "車", romaji: "kuruma", hanViet: "XA", meaning: "Ô tô, xe hơi", group: "4. Đồ dùng cá nhân & Nội thất" },
    { id: "jp2-v34", kana: "とけい", kanji: "時計", romaji: "tokei", hanViet: "THỜI KẾ", meaning: "Đồng hồ", group: "4. Đồ dùng cá nhân & Nội thất" },
    { id: "jp2-v35", kana: "ぼうし", kanji: "帽子", romaji: "boushi", hanViet: "MẠO TỬ", meaning: "Cái mũ, nón", group: "4. Đồ dùng cá nhân & Nội thất" },
    { id: "jp2-v36", kana: "さいふ", kanji: "財布", romaji: "saifu", hanViet: "TÀI BỐ", meaning: "Cái ví", group: "4. Đồ dùng cá nhân & Nội thất" },
    { id: "jp2-v37", kana: "かばん", kanji: "鞄", romaji: "kaban", hanViet: "BẠC", meaning: "Cặp sách, túi xách", group: "4. Đồ dùng cá nhân & Nội thất" },
    { id: "jp2-v38", kana: "くつ", kanji: "靴", romaji: "kutsu", hanViet: "NGOA", meaning: "Giày", group: "4. Đồ dùng cá nhân & Nội thất" },
    { id: "jp2-v39", kana: "スリッパ", kanji: "", romaji: "surippa", hanViet: "", meaning: "Dép đi trong nhà", group: "4. Đồ dùng cá nhân & Nội thất" },
    { id: "jp2-v40", kana: "くつした", kanji: "靴下", romaji: "kutsushita", hanViet: "NGOA HẠ", meaning: "Tất, vớ", group: "4. Đồ dùng cá nhân & Nội thất" },
    { id: "jp2-v41", kana: "かぎ", kanji: "鍵", romaji: "kagi", hanViet: "KIỆN", meaning: "Chìa khóa", group: "4. Đồ dùng cá nhân & Nội thất" },
    { id: "jp2-v42", kana: "かさ", kanji: "傘", romaji: "kasa", hanViet: "TÁN", meaning: "Ô, dù", group: "4. Đồ dùng cá nhân & Nội thất" },
    { id: "jp2-v43", kana: "つくえ", kanji: "机", romaji: "tsukue", hanViet: "KỶ", meaning: "Cái bàn", group: "4. Đồ dùng cá nhân & Nội thất" },
    { id: "jp2-v44", kana: "いす", kanji: "椅子", romaji: "isu", hanViet: "Ỷ TỬ", meaning: "Cái ghế", group: "4. Đồ dùng cá nhân & Nội thất" },

    { id: "jp2-v45", kana: "おやつ", kanji: "", romaji: "oyatsu", hanViet: "", meaning: "Đồ ăn vặt, bữa xế", group: "5. Văn hóa: Đồ ăn vặt (おやつ)" },
    { id: "jp2-v46", kana: "アイスクリーム", kanji: "", romaji: "aisukuriimu", hanViet: "", meaning: "Kem tươi", group: "5. Văn hóa: Đồ ăn vặt (おやつ)" },
    { id: "jp2-v47", kana: "シュークリーム", kanji: "", romaji: "shuukuriimu", hanViet: "", meaning: "Bánh su kem", group: "5. Văn hóa: Đồ ăn vặt (おやつ)" },
    { id: "jp2-v48", kana: "もちアイスクリーム", kanji: "餅アイスクリーム", romaji: "mochi aisukuriimu", hanViet: "BÍNH", meaning: "Bánh dày nhân kem (Mochi kem)", group: "5. Văn hóa: Đồ ăn vặt (おやつ)" },
    { id: "jp2-v49", kana: "プリン／クレープ", kanji: "", romaji: "purin / kureepu", hanViet: "", meaning: "Bánh flan (pudding) / Bánh crepe", group: "5. Văn hóa: Đồ ăn vặt (おやつ)" },
    { id: "jp2-v50", kana: "チョコレート／コーヒー", kanji: "", romaji: "chokoreeto / koohii", hanViet: "", meaning: "Sô-cô-la / Cà phê", group: "5. Văn hóa: Đồ ăn vặt (おやつ)" }
  ],
  grammar: [
    {
      id: "jp2-g1",
      pattern: "これ／それ／あれ は N です",
      title: "1. Đại từ chỉ định đồ vật: Đây là / Đó là / Kia là",
      explain: "「これ・それ・あれ」đứng độc lập làm chủ ngữ chỉ đồ vật theo khoảng cách: これ (gần người nói), それ (gần người nghe), あれ (xa cả hai người). Để hỏi vật đó là gì, dùng「これ／それ／あれは なんですか」.",
      notes: [
        "Khi người hỏi chỉ vật gần họ dùng「これ」, người trả lời ở đối diện sẽ đổi thành「それ」(và ngược lại). Riêng「あれ」(xa cả hai) thì cả hai cùng dùng「あれ」.",
        "Trả lời ngắn gọn cho câu hỏi Yes/No về đồ vật:「はい、そうです」(Vâng, đúng vậy) hoặc「いいえ、ちがいます」(Không, không phải)."
      ],
      examples: [
        { jp: "これは 本です。", reading: "これは ほんです。", romaji: "Kore wa hon desu.", vi: "Đây là quyển sách." },
        { jp: "それは 何ですか。— 充電器です。", reading: "それは なんですか。— じゅうでんきです。", romaji: "Sore wa nan desu ka. — Juudenki desu.", vi: "Đó là cái gì vậy? — Là cục sạc pin." },
        { jp: "あれは エアコンです。", reading: "あれは エアコンです。", romaji: "Are wa eakon desu.", vi: "Kia là cái điều hòa." }
      ]
    },
    {
      id: "jp2-g2",
      pattern: "この N ／ その N ／ あの N は ～です",
      title: "2. Định từ chỉ định: Danh từ này / đó / kia",
      explain: "Khác với これ/それ/あれ đứng một mình,「この・その・あの」BẮT BUỘC phải đi kèm một danh từ ngay phía sau (この N = N này, その N = N đó, あの N = N kia) để chỉ rõ đồ vật hay người đang nói tới.",
      notes: [
        "Quy tắc khoảng cách giữ nguyên: この (gần người nói), その (gần người nghe), あの (xa cả hai).",
        "Có thể dùng cho cả người: あの人 (người kia), この方 (vị này). Tuyệt đối KHÔNG dùng これ/それ/あれ để chỉ người!"
      ],
      examples: [
        { jp: "この携帯は わたしのです。", reading: "このけいたいは わたしのです。", romaji: "Kono keitai wa watashi no desu.", vi: "Chiếc điện thoại này là của tôi." },
        { jp: "その本は 田中さんの本です。", reading: "そのほんは たなかさんのほんです。", romaji: "Sono hon wa Tanaka-san no hon desu.", vi: "Quyển sách đó là sách của anh Tanaka." },
        { jp: "あの車は だれの車ですか。", reading: "あのくるまは だれのくるまですか。", romaji: "Ano kuruma wa dare no kuruma desu ka.", vi: "Chiếc ô tô kia là xe của ai thế?" }
      ]
    },
    {
      id: "jp2-g3",
      pattern: "N1 の（N2）です ／ だれの（N）ですか",
      title: "3.1. Trợ từ「の」chỉ sở hữu (Của ai?) & Lược bỏ danh từ lặp",
      explain: "Dùng「N1 の N2」để chỉ N2 thuộc sở hữu của N1. Khi danh từ N2 đã rõ trong ngữ cảnh câu trước, ta lược bỏ N2 và giữ lại「N1 のです」(là của N1). Câu hỏi sở hữu:「だれの（N）ですか」.",
      notes: [
        "Lưu ý: Chỉ lược bỏ N2 khi N2 là ĐỒ VẬT. Nếu N2 là con người (ví dụ: ホアさんのご主人, ズンもりの学生) thì KHÔNG được lược bỏ N2!"
      ],
      examples: [
        { jp: "このかばんは だれのですか。— わたしのです。", reading: "このかばんは だれのですか。— わたしのです。", romaji: "Kono kaban wa dare no desu ka. — Watashi no desu.", vi: "Chiếc cặp này là của ai vậy? — Là của tôi." },
        { jp: "あれは だれの辞書ですか。— ズン先生の辞書です。", reading: "あれは だれのじしょですか。— ズンせんせいのじしょです。", romaji: "Are wa dare no jisho desu ka. — Zun-sensei no jisho desu.", vi: "Kia là quyển từ điển của ai thế? — Là từ điển của thầy Dũng." }
      ]
    },
    {
      id: "jp2-g4",
      pattern: "N1 の N2 ／ なんの N2 ですか",
      title: "3.2. Trợ từ「の」chỉ nội dung, chủ đề, chủng loại (Về cái gì?)",
      explain: "Ngoài sở hữu,「N1 の N2」còn diễn tả nội dung, lĩnh vực hoặc công dụng của N2 (ví dụ: sách tiếng Nhật, tạp chí về ô tô, chìa khóa xe). Khi hỏi nội dung/chủng loại, dùng「なんの N2 ですか」.",
      notes: [
        "Phân biệt cực quan trọng:「だれの雑誌ですか」(Tạp chí CỦA AI?) ≠「なんの雑誌ですか」(Tạp chí VỀ CÁI GÌ?)."
      ],
      examples: [
        { jp: "これは 何の雑誌ですか。— 車の雑誌です。", reading: "これは なんのざっしですか。— くるまのざっしです。", romaji: "Kore wa nan no zasshi desu ka. — Kuruma no zasshi desu.", vi: "Đây là tạp chí về gì thế? — Là tạp chí về ô tô." },
        { jp: "それは 何のカードですか。— クレジットカードです。", reading: "それは なんのカードですか。— クレジットカードです。", romaji: "Sore wa nan no kaado desu ka. — Kurejitto kaado desu.", vi: "Đó là thẻ gì vậy? — Là thẻ tín dụng." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại Bài 02: Đồ để quên trong lớp học & Quà ăn vặt Nhật Bản",
    contextVi: "Sau giờ học, bạn Minh hỏi thầy Shimakawa về những món đồ trên bàn và hộp bánh ăn vặt từ Nhật Bản.",
    lines: [
      {
        speaker: "ミン",
        jp: "しまかわ先生、すみません。この傘は 先生の傘ですか。",
        reading: "しまかわせんせい、すみません。このかさは せんせいのかさですか。",
        romaji: "Shimakawa-sensei, sumimasen. Kono kasa wa sensei no kasa desu ka.",
        vi: "Thầy Shimakawa ơi, xin lỗi thầy. Chiếc ô này có phải là ô của thầy không ạ?"
      },
      {
        speaker: "しまかわ",
        jp: "いいえ、ちがいます。わたしのは あの傘です。それは たぶん 田中さんのですよ。",
        reading: "いいえ、ちがいます。わたしのは あのかさです。それは たぶん たなかさんのですよ。",
        romaji: "Iie, chigaimasu. Watashi no wa ano kasa desu. Sore wa tabun Tanaka-san no desu yo.",
        vi: "Không, không phải đâu. Cái của thầy là chiếc ô đằng kia. Cái đó có lẽ là của anh Tanaka đấy."
      },
      {
        speaker: "ミン",
        jp: "そうですか。あ、先生、これは 何ですか。",
        reading: "そうですか。あ、せんせい、これは なんですか。",
        romaji: "Sou desu ka. A, sensei, kore wa nan desu ka.",
        vi: "Vậy ạ. À thầy ơi, cái này là cái gì thế ạ?"
      },
      {
        speaker: "しまかわ",
        jp: "それは 日本の おやつ、「餅アイスクリーム」です。",
        reading: "それは にほんの おやつ、「もちアイスクリーム」です。",
        romaji: "Sore wa Nihon no oyatsu, 'mochi aisukuriimu' desu.",
        vi: "Đó là món ăn vặt của Nhật, 'bánh dày nhân kem' (Mochi kem) đấy."
      },
      {
        speaker: "ミン",
        jp: "わあ！隣の この本は 何の本ですか。",
        reading: "わあ！となりの このほんは なんのほんですか。",
        romaji: "Waa! Tonari no kono hon wa nan no hon desu ka.",
        vi: "Ồ thích quá! Thế cuốn sách bên cạnh này là sách về gì vậy thầy?"
      },
      {
        speaker: "しまかわ",
        jp: "それは 日本語の 辞書です。どうぞ。",
        reading: "それは にほんごの じしょです。どうぞ。",
        romaji: "Sore wa Nihongo no jisho desu. Douzo.",
        vi: "Đó là quyển từ điển tiếng Nhật. Mời em xem nhé."
      }
    ]
  },
  drills: [
    {
      id: "jp2-d1",
      viPrompt: "Cuốn sách này là của anh Tanaka. (本)",
      hint: "このほんは + Tên + さんの（ほん）です",
      jpAnswer: "この本は田中さんの本です。",
      readingAnswer: "このほんはたなかさんのほんです。",
      romajiAnswer: "Kono hon wa Tanaka-san no hon desu.",
      acceptedAnswers: [
        "この本は田中さんの本です",
        "この本は田中さんのです",
        "このほんはたなかさんのほんです",
        "このほんはたなかさんのです",
        "kono hon wa tanaka-san no hon desu",
        "kono hon wa tanaka-san no desu",
        "kono hon wa tanaka san no desu"
      ],
      explain: "Dùng「この本」chỉ 'cuốn sách này'. Vị ngữ có thể viết đầy đủ「田中さんの本です」hoặc lược bỏ danh từ lặp thành「田中さんのです」đều chuẩn xác."
    },
    {
      id: "jp2-d2",
      viPrompt: "Cái này không phải là máy ảnh của tôi. (カメラ)",
      hint: "これは + わたしの + Đồ vật + じゃありません",
      jpAnswer: "これは私のカメラじゃありません。",
      readingAnswer: "これはわたしのカメラじゃありません。",
      romajiAnswer: "Kore wa watashi no kamera ja arimasen.",
      acceptedAnswers: [
        "これは私のカメラじゃありません",
        "これはわたしのカメラじゃありません",
        "これは私のカメラではありません",
        "これはわたしのカメラではありません",
        "kore wa watashi no kamera ja arimasen",
        "kore wa watashi no kamera dewa arimasen"
      ],
      explain: "「Cái này」đứng độc lập làm chủ ngữ nên dùng「これ」(không dùng この), kết hợp sở hữu「私のカメラ」và phủ định「じゃありません」."
    },
    {
      id: "jp2-d3",
      viPrompt: "Cái đó có phải giày của bạn không? (靴)",
      hint: "それは + あなたの + Đồ vật + ですか",
      jpAnswer: "それはあなたの靴ですか。",
      readingAnswer: "それはあなたのくつですか。",
      romajiAnswer: "Sore wa anata no kutsu desu ka.",
      acceptedAnswers: [
        "それはあなたの靴ですか",
        "それはあなたのくつですか",
        "sore wa anata no kutsu desu ka"
      ],
      explain: "「Cái đó」dùng「それ」, kết hợp mẫu nghi vấn sở hữu「あなたの靴ですか」."
    },
    {
      id: "jp2-d4",
      viPrompt: "Đây là cuốn tạp chí về ô tô. (雑誌)",
      hint: "これは + Chủ đề + の + ざっしです",
      jpAnswer: "これは車の雑誌です。",
      readingAnswer: "これはくるまのざっしです。",
      romajiAnswer: "Kore wa kuruma no zasshi desu.",
      acceptedAnswers: [
        "これは車の雑誌です",
        "これはくるまのざっしです",
        "kore wa kuruma no zasshi desu"
      ],
      explain: "Trợ từ「の」chỉ nội dung/chủ đề của ấn phẩm:「車の雑誌」(tạp chí về ô tô)."
    },
    {
      id: "jp2-d5",
      viPrompt: "Cái ví kia là ví của ai thế? (財布)",
      hint: "あの（／その）さいふは + だれの（さいふ）ですか",
      jpAnswer: "あの財布はだれのですか。",
      readingAnswer: "あのさいふはだれのですか。",
      romajiAnswer: "Ano saifu wa dare no desu ka.",
      acceptedAnswers: [
        "あの財布はだれのですか",
        "あのさいふはだれのですか",
        "あの財布はだれの財布ですか",
        "あのさいふはだれのさいふですか",
        "その財布はだれのですか",
        "そのさいふはだれのですか",
        "あの財布は誰のですか",
        "その財布は誰のですか",
        "ano saifu wa dare no desu ka",
        "sono saifu wa dare no desu ka"
      ],
      explain: "Định từ「あの財布」(cái ví kia; đáp án tham khảo sách ghi その財布) kết hợp「だれのですか」hoặc「だれの財布ですか」để hỏi chủ sở hữu."
    }
  ],
  quiz: [
    {
      id: "jp2-q1",
      q: "Câu 1:（ ＿ ）は わたしの パソコンです。",
      options: ["A. この", "B. これ", "C. その", "D. あの"],
      correct: 1,
      explain: "Trước trợ từ「は」không có danh từ đi kèm nên phải dùng đại từ độc lập「これ」(この/その/あの bắt buộc cộng danh từ)."
    },
    {
      id: "jp2-q2",
      q: "Câu 2:（ ＿ ）かばんは だれの かばんですか。",
      options: ["A. これ", "B. それ", "C. あれ", "D. この"],
      correct: 3,
      explain: "Ngay phía sau là danh từ「かばん」nên phải dùng định từ「この」(このかばん = chiếc cặp này)."
    },
    {
      id: "jp2-q3",
      q: "Câu 3: これは（ ＿ ）の 雑誌ですか。— 車の 雑誌です。",
      options: ["A. だれ", "B. なん", "C. どなた", "D. どこ"],
      correct: 1,
      explain: "Câu trả lời nói về chủ đề/nội dung cuốn tạp chí (về ô tô) nên câu hỏi dùng「なんの雑誌ですか」."
    },
    {
      id: "jp2-q4",
      q: "Câu 4: この鍵は ミンさんのですか。— いいえ、（ ＿ ）。田中さんのです。",
      options: ["A. そうです", "B. ちがいます", "C. わかりました", "D. はじめまして"],
      correct: 1,
      explain: "「いいえ、ちがいます。」= Không, không phải đâu (cách phủ định tự nhiên cho câu hỏi xác nhận đồ vật)."
    },
    {
      id: "jp2-q5",
      q: "Câu 5: あれは（ ＿ ）ですか。— わたしのです。",
      options: ["A. だれ", "B. だれの", "C. なん", "D. どこの"],
      correct: 1,
      explain: "Câu trả lời là「わたしのです」(là của tôi) → câu hỏi chủ sở hữu phải có「の」:「だれのですか」(là của ai vậy?)."
    },
    {
      id: "jp2-q6",
      q: "Câu 6: Từ nào sau đây có nghĩa là 'cục sạc pin'?",
      options: ["A. じゅうでんき", "B. けしゴム", "C. てちょう", "D. めいし"],
      correct: 0,
      explain: "充電器 (じゅうでんき - SUNG ĐIỆN KHÍ) là cục sạc pin; けしゴム = cục tẩy, てちょう = sổ tay, めいし = danh thiếp."
    },
    {
      id: "jp2-q7",
      q: "Câu 7: Chữ Hán「辞書」có cách đọc và ý nghĩa là:",
      options: [
        "A. しんぶん — Tờ báo",
        "B. ざっし — Tạp chí",
        "C. じしょ — Từ điển",
        "D. てちょう — Sổ tay"
      ],
      correct: 2,
      explain: "辞書 (TỪ THƯ) đọc là「じしょ」, nghĩa là quyển từ điển."
    },
    {
      id: "jp2-q8",
      q: "Câu 8: Người A cầm cây bút trên tay và hỏi B:「これは あなたのボールペンですか。」. Nếu đúng là bút của mình, B trả lời thế nào?",
      options: [
        "A. はい、これは わたしのボールペンです。",
        "B. はい、それは わたしのボールペンです。",
        "C. はい、あれは わたしのボールペンです。",
        "D. いいえ、そうです。"
      ],
      correct: 1,
      explain: "Cây bút đang ở trên tay người hỏi A (xa B, gần A), nên khi B trả lời phải gọi vật đó là「それ」(cái đó) hoặc「はい、そうです」."
    },
    {
      id: "jp2-q9",
      q: "Câu 9: Câu nào dưới đây dùng SAI ngữ pháp?",
      options: [
        "A. この時計は わたしのです。",
        "B. あの方は どなたですか。",
        "C. ホアさんは ズンもりのです。",
        "D. それは 英語の本です。"
      ],
      correct: 2,
      explain: "Không được lược bỏ danh từ sau「の」khi danh từ đó chỉ CON NGƯỜI. Phải nói đầy đủ:「ホアさんは ズンもりの学生です」."
    },
    {
      id: "jp2-q10",
      q: "Câu 10: Trong phần Văn hóa Bài 2 (おやつ), từ「シュークリーム」có nghĩa là gì?",
      options: ["A. Kem tươi", "B. Bánh su kem", "C. Bánh flan", "D. Sô-cô-la"],
      correct: 1,
      explain: "「シュークリーム」(chou à la crème) là bánh su kem; còn kem tươi là「アイスクリーム」."
    }
  ]
});

window.registerJpLesson({
  lesson: 3,
  phaseId: "jp_p1",
  title: "Bài 03: Đây là trường học của tôi",
  summary: "① ここ／そこ／あそこ・こちら／そちら／あちら • ② N1 は N2（địa điểm）です • ③ お国／会社／学校は どこ（どちら）ですか • ④ どこの N • ⑤ いくらですか",
  videos: [
    "Bản sao của 01. Từ vựng.mp4_2_2.mp4",
    "Bản sao của 02. Ngữ pháp.mp4_2_2.mp4",
    "Bản sao của 04. Nâng cao Mina 2, 3.mp4_2_2.mp4",
    "Bản sao của 06. Nghe hiểu.mp4_2_2.mp4"
  ],
  vocab: [
    { id: "jp3-v1", kana: "ここ", kanji: "", romaji: "koko", hanViet: "", meaning: "Chỗ này, đây (gần người nói)", group: "1. Đại từ chỉ địa điểm & Phương hướng" },
    { id: "jp3-v2", kana: "そこ", kanji: "", romaji: "soko", hanViet: "", meaning: "Chỗ đó, đó (gần người nghe)", group: "1. Đại từ chỉ địa điểm & Phương hướng" },
    { id: "jp3-v3", kana: "あそこ", kanji: "", romaji: "asoko", hanViet: "", meaning: "Chỗ kia, kia (xa cả hai)", group: "1. Đại từ chỉ địa điểm & Phương hướng" },
    { id: "jp3-v4", kana: "どこ", kanji: "", romaji: "doko", hanViet: "", meaning: "Chỗ nào, ở đâu", group: "1. Đại từ chỉ địa điểm & Phương hướng" },
    { id: "jp3-v5", kana: "こちら", kanji: "", romaji: "kochira", hanViet: "", meaning: "Phía này, đằng này (cách nói lịch sự của ここ)", group: "1. Đại từ chỉ địa điểm & Phương hướng" },
    { id: "jp3-v6", kana: "そちら", kanji: "", romaji: "sochira", hanViet: "", meaning: "Phía đó, đằng đó (cách nói lịch sự của そこ)", group: "1. Đại từ chỉ địa điểm & Phương hướng" },
    { id: "jp3-v7", kana: "あちら", kanji: "", romaji: "achira", hanViet: "", meaning: "Phía kia, đằng kia (cách nói lịch sự của あそこ)", group: "1. Đại từ chỉ địa điểm & Phương hướng" },
    { id: "jp3-v8", kana: "どちら", kanji: "", romaji: "dochira", hanViet: "", meaning: "Phía nào, ở đâu (cách nói lịch sự của どこ)", group: "1. Đại từ chỉ địa điểm & Phương hướng" },
    { id: "jp3-v9", kana: "こっち／そっち／あっち", kanji: "", romaji: "kotchi / sotchi / atchi", hanViet: "", meaning: "Đằng này / đằng đó / đằng kia (cách nói thân mật)", group: "1. Đại từ chỉ địa điểm & Phương hướng" },

    { id: "jp3-v10", kana: "うけつけ", kanji: "受付", romaji: "uketsuke", hanViet: "THỤ PHÓ", meaning: "Quầy thường trực, quầy tiếp tân", group: "2. Phòng ốc & Tòa nhà" },
    { id: "jp3-v11", kana: "フロント", kanji: "", romaji: "furonto", hanViet: "", meaning: "Quầy lễ tân (dùng cho khách sạn)", group: "2. Phòng ốc & Tòa nhà" },
    { id: "jp3-v12", kana: "かいだん", kanji: "階段", romaji: "kaidan", hanViet: "GIAI ĐOẠN", meaning: "Cầu thang bộ", group: "2. Phòng ốc & Tòa nhà" },
    { id: "jp3-v13", kana: "エレベーター", kanji: "", romaji: "erebeetaa", hanViet: "", meaning: "Thang máy", group: "2. Phòng ốc & Tòa nhà" },
    { id: "jp3-v14", kana: "おてあらい", kanji: "お手洗い", romaji: "otearai", hanViet: "THỦ TẨY", meaning: "Phòng vệ sinh (cách nói lịch sự)", group: "2. Phòng ốc & Tòa nhà" },
    { id: "jp3-v15", kana: "トイレ", kanji: "", romaji: "toire", hanViet: "", meaning: "Nhà vệ sinh (toilet)", group: "2. Phòng ốc & Tòa nhà" },
    { id: "jp3-v16", kana: "いえ／うち", kanji: "家", romaji: "ie / uchi", hanViet: "GIA", meaning: "Ngôi nhà / Nhà mình", group: "2. Phòng ốc & Tòa nhà" },
    { id: "jp3-v17", kana: "へや", kanji: "部屋", romaji: "heya", hanViet: "BỘ ỐC", meaning: "Căn phòng", group: "2. Phòng ốc & Tòa nhà" },
    { id: "jp3-v18", kana: "きょうしつ", kanji: "教室", romaji: "kyoushitsu", hanViet: "GIÁO THẤT", meaning: "Phòng học, lớp học", group: "2. Phòng ốc & Tòa nhà" },
    { id: "jp3-v19", kana: "じむしょ", kanji: "事務所", romaji: "jimusho", hanViet: "SỰ VỤ SỞ", meaning: "Văn phòng", group: "2. Phòng ốc & Tòa nhà" },
    { id: "jp3-v20", kana: "かいぎしつ", kanji: "会議室", romaji: "kaigishitsu", hanViet: "HỘI NGHỊ THẤT", meaning: "Phòng họp", group: "2. Phòng ốc & Tòa nhà" },
    { id: "jp3-v21", kana: "しょくどう", kanji: "食堂", romaji: "shokudou", hanViet: "THỰC ĐƯỜNG", meaning: "Nhà ăn, căng-tin", group: "2. Phòng ốc & Tòa nhà" },
    { id: "jp3-v22", kana: "ちか", kanji: "地下", romaji: "chika", hanViet: "ĐỊA HẠ", meaning: "Tầng hầm", group: "2. Phòng ốc & Tòa nhà" },
    { id: "jp3-v23", kana: "～うりば", kanji: "～売り場", romaji: "...uriba", hanViet: "MẠI TRƯỜNG", meaning: "Quầy bán ~ (ví dụ: ワイン売り場 = quầy bán rượu vang)", group: "2. Phòng ốc & Tòa nhà" },

    { id: "jp3-v24", kana: "ビル", kanji: "", romaji: "biru", hanViet: "", meaning: "Tòa nhà cao tầng", group: "3. Địa điểm công cộng & Cơ quan" },
    { id: "jp3-v25", kana: "デパート", kanji: "", romaji: "depaato", hanViet: "", meaning: "Trung tâm thương mại, bách hóa", group: "3. Địa điểm công cộng & Cơ quan" },
    { id: "jp3-v26", kana: "えいがかん", kanji: "映画館", romaji: "eigakan", hanViet: "ÁNH HỌA QUÁN", meaning: "Rạp chiếu phim", group: "3. Địa điểm công cộng & Cơ quan" },
    { id: "jp3-v27", kana: "きっさてん", kanji: "喫茶店", romaji: "kissaten", hanViet: "KHIẾT TRÀ ĐIẾM", meaning: "Quán giải khát, quán trà/cà phê", group: "3. Địa điểm công cộng & Cơ quan" },
    { id: "jp3-v28", kana: "スーパー", kanji: "", romaji: "suupaa", hanViet: "", meaning: "Siêu thị", group: "3. Địa điểm công cộng & Cơ quan" },
    { id: "jp3-v29", kana: "としょかん", kanji: "図書館", romaji: "toshokan", hanViet: "ĐỒ THƯ QUÁN", meaning: "Thư viện", group: "3. Địa điểm công cộng & Cơ quan" },
    { id: "jp3-v30", kana: "かいしゃ", kanji: "会社", romaji: "kaisha", hanViet: "HỘI XÃ", meaning: "Công ty", group: "3. Địa điểm công cộng & Cơ quan" },
    { id: "jp3-v31", kana: "がっこう", kanji: "学校", romaji: "gakkou", hanViet: "HỌC HIỆU", meaning: "Trường học", group: "3. Địa điểm công cộng & Cơ quan" },
    { id: "jp3-v32", kana: "センター", kanji: "", romaji: "sentaa", hanViet: "", meaning: "Trung tâm", group: "3. Địa điểm công cộng & Cơ quan" },
    { id: "jp3-v33", kana: "ゆうびんきょく", kanji: "郵便局", romaji: "yuubinkyoku", hanViet: "BƯU TIỆN CỤC", meaning: "Bưu điện", group: "3. Địa điểm công cộng & Cơ quan" },
    { id: "jp3-v34", kana: "ぎんこう", kanji: "銀行", romaji: "ginkou", hanViet: "NGÂN HÀNG", meaning: "Ngân hàng", group: "3. Địa điểm công cộng & Cơ quan" },
    { id: "jp3-v35", kana: "バスてい", kanji: "バス停", romaji: "basutei", hanViet: "ĐÌNH", meaning: "Trạm xe buýt", group: "3. Địa điểm công cộng & Cơ quan" },
    { id: "jp3-v36", kana: "えき", kanji: "駅", romaji: "eki", hanViet: "DỊCH", meaning: "Nhà ga", group: "3. Địa điểm công cộng & Cơ quan" },

    { id: "jp3-v37", kana: "おくに", kanji: "お国", romaji: "okuni", hanViet: "QUỐC", meaning: "Đất nước, quý quốc (của anh/chị)", group: "4. Giá cả & Thủ đô các nước (各国の首都)" },
    { id: "jp3-v38", kana: "いくら", kanji: "", romaji: "ikura", hanViet: "", meaning: "Bao nhiêu tiền", group: "4. Giá cả & Thủ đô các nước (各国の首都)" },
    { id: "jp3-v39", kana: "～えん／～ドン", kanji: "～円", romaji: "...en / ...don", hanViet: "VIÊN", meaning: "~ Yên (Nhật) / ~ Đồng (Việt Nam)", group: "4. Giá cả & Thủ đô các nước (各国の首都)" },
    { id: "jp3-v40", kana: "まん／おく", kanji: "万／億", romaji: "man / oku", hanViet: "VẠN / ỨC", meaning: "Vạn (10.000) / Trăm triệu (100.000.000)", group: "4. Giá cả & Thủ đô các nước (各国の首都)" },
    { id: "jp3-v41", kana: "しゅと", kanji: "首都", romaji: "shuto", hanViet: "THỦ ĐÔ", meaning: "Thủ đô", group: "4. Giá cả & Thủ đô các nước (各国の首都)" },
    { id: "jp3-v42", kana: "とうきょう／ハノイ", kanji: "東京", romaji: "Toukyou / Hanoi", hanViet: "ĐÔNG KINH", meaning: "Thủ đô Tokyo / Thủ đô Hà Nội", group: "4. Giá cả & Thủ đô các nước (各国の首都)" },
    { id: "jp3-v43", kana: "ペキン／ソウル／バンコク", kanji: "北京", romaji: "Pekin / Souru / Bankoku", hanViet: "BẮC KINH", meaning: "Bắc Kinh / Seoul / Bangkok", group: "4. Giá cả & Thủ đô các nước (各国の首都)" },
    { id: "jp3-v44", kana: "ワシントン／ロンドン／パリ", kanji: "", romaji: "Washinton / Rondon / Pari", hanViet: "", meaning: "Washington / London / Paris", group: "4. Giá cả & Thủ đô các nước (各国の首都)" }
  ],
  grammar: [
    {
      id: "jp3-g1",
      pattern: "ここ／そこ／あそこ（こちら／そちら／あちら）は N です",
      title: "1. Giới thiệu về địa điểm (Chỗ này / chỗ đó / chỗ kia là N)",
      explain: "「ここ・そこ・あそこ」là đại từ chỉ nơi chốn: ここ (gần người nói), そこ (gần người nghe), あそこ (xa cả hai). Bộ từ「こちら・そちら・あちら」vừa chỉ phương hướng vừa là cách nói LỊCH SỰ của ここ・そこ・あそこ. Trong giao tiếp bạn bè thân mật, người Nhật còn dùng「こっち・そっち・あっち」.",
      notes: [
        "Nếu người nói và người nghe đứng cạnh nhau trong cùng một không gian: vùng quanh hai người là ここ, hơi xa một chút là そこ, xa hẳn là あそこ."
      ],
      examples: [
        { jp: "ここは わたしの 教室です。", reading: "ここは わたしの きょうしつです。", romaji: "Koko wa watashi no kyoushitsu desu.", vi: "Đây là lớp học của tôi." },
        { jp: "そこは 映画館です。", reading: "そこは えいがかんです。", romaji: "Soko wa eigakan desu.", vi: "Chỗ đó là rạp chiếu phim." },
        { jp: "こちらは ズン先生の 事務所です。", reading: "こちらは ズンせんせいの じむしょです。", romaji: "Kochira wa Zun-sensei no jimusho desu.", vi: "Phía này là văn phòng của thầy Dũng." }
      ]
    },
    {
      id: "jp3-g2",
      pattern: "N（Người / Đồ vật / Địa danh）は どこ（どちら）ですか",
      title: "2. Hỏi ai, cái gì hoặc địa điểm nào ở đâu",
      explain: "Đặt đối tượng cần tìm làm chủ đề trước「は」, vị ngữ dùng「どこですか」(ở đâu?) hoặc lịch sự hơn là「どちらですか」(ở phía nào / ở đâu ạ?). Trật tự này giúp câu trả lời khớp trực tiếp vào vị trí của どこ/どちら.",
      notes: [
        "Khi hỏi đường hoặc hỏi vị trí phòng ban/thầy cô, nên mở đầu bằng「すみません、～」và dùng「どちらですか」để lịch sự hơn."
      ],
      examples: [
        { jp: "すみません、お手洗いは どちらですか。— あちらです。", reading: "すみません、おてあらいは どちらですか。— あちらです。", romaji: "Sumimasen, otearai wa dochira desu ka. — Achira desu.", vi: "Xin lỗi, phòng vệ sinh ở phía nào ạ? — Ở phía đằng kia ạ." },
        { jp: "わたしの 携帯は どこですか。— 机の上（そこ）です。", reading: "わたしの けいたいは どこですか。— そこです。", romaji: "Watashi no keitai wa doko desu ka. — Soko desu.", vi: "Điện thoại của tôi đâu rồi? — Ở chỗ đó kìa." }
      ]
    },
    {
      id: "jp3-g3",
      pattern: "お国／会社／学校 は どちら（どこ）ですか",
      title: "3. Hỏi tên quốc gia, công ty, trường học & xuất xứ sản phẩm",
      explain: "Ngoài nghĩa hỏi vị trí địa lý,「どこ／どちら」còn dùng để hỏi TÊN tổ chức, trường học, công ty hoặc đất nước mà người nghe thuộc về. Đồng thời,「どこの N ですか」dùng để hỏi nguồn gốc/xuất xứ sản phẩm (của nước nào / hãng nào).",
      notes: [
        "Hỏi công ty làm về lĩnh vực gì:「N1 は なんの会社ですか」→「N2 の会社です」.",
        "Hỏi xuất xứ sản phẩm:「これは どこの車ですか」→「日本の車です。ホンダのです。」(Xe của Nhật. Của hãng Honda)."
      ],
      examples: [
        { jp: "お国は どちらですか。— ベトナムです。", reading: "おくには どちらですか。— ベトナムです。", romaji: "Okuni wa dochira desu ka. — Betonamu desu.", vi: "Quê hương (đất nước) của anh/chị ở đâu ạ? — Là Việt Nam." },
        { jp: "大学は どちらですか。— ハノイ工科大学です。", reading: "だいがくは どちらですか。— ハノイこうかだいがくです。", romaji: "Daigaku wa dochira desu ka. — Hanoi Kouka Daigaku desu.", vi: "Trường đại học của bạn là trường nào? — Là Đại học Bách khoa Hà Nội." },
        { jp: "その携帯は どこの携帯ですか。— サムスンの携帯です。", reading: "そのけいたいは どこのけいたいですか。— サムスンのけいたいです。", romaji: "Sono keitai wa doko no keitai desu ka. — Samusun no keitai desu.", vi: "Chiếc điện thoại đó là của hãng nào vậy? — Là điện thoại của Samsung." }
      ]
    },
    {
      id: "jp3-g4",
      pattern: "N は いくらですか",
      title: "4. Hỏi giá tiền & Cách đếm đơn vị Vạn (万)",
      explain: "Để hỏi giá của món đồ N, dùng「N は いくらですか」. Tiếng Nhật nhóm số theo cụm 4 chữ số: 10.000 = 一万 (いちまん), 100.000 = 十万 (じゅうまん), 1.000.000 = 百万 (ひゃくまん), 10.000.000 = 千万 (せんまん), 100.000.000 = 一億 (いちおく).",
      notes: [
        "Biến âm hàng trăm & nghìn cần nhớ: 300 = さんびゃく, 600 = ろっぴゃく, 800 = はっぴゃく; 3.000 = さんぜん, 8.000 = はっせん.",
        "Lưu ý: 10.000 bắt buộc đọc là「いちまん」(có いち), trong khi 100 là「ひゃく」và 1.000 là「せん」(không đọc いち)."
      ],
      examples: [
        { jp: "このかばんは いくらですか。— 百万ドンです。", reading: "このかばんは いくらですか。— ひゃくまんドンです。", romaji: "Kono kaban wa ikura desu ka. — Hyakuman-don desu.", vi: "Chiếc túi này giá bao nhiêu tiền? — 1.000.000 đồng (100 vạn đồng)." },
        { jp: "この時計は 三千八百円です。", reading: "このとけいは さんぜんはっぴゃくえんです。", romaji: "Kono tokei wa sanzen-happyaku-en desu.", vi: "Chiếc đồng hồ này giá 3.800 yên." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại Bài 03: Mua sắm tại trung tâm thương mại (デパート)",
    contextVi: "Bạn Lan hỏi nhân viên quầy tiếp tân tại trung tâm thương mại ở Tokyo để tìm quầy bán rượu vang và hỏi giá sản phẩm.",
    lines: [
      {
        speaker: "ラン",
        jp: "すみません。ワイン売り場は どちらですか。",
        reading: "すみません。ワインうりばは どちらですか。",
        romaji: "Sumimasen. Wain-uriba wa dochira desu ka.",
        vi: "Xin lỗi cho tôi hỏi, quầy bán rượu vang ở phía nào ạ?"
      },
      {
        speaker: "受付",
        jp: "ワイン売り場は 地下１階です。エレベーターは あちらです。",
        reading: "ワインうりばは ちかいっかいです。エレベーターは あちらです。",
        romaji: "Wain-uriba wa chika ikkai desu. Erebeetaa wa achira desu.",
        vi: "Quầy rượu vang ở tầng hầm B1 ạ. Thang máy ở phía đằng kia ạ."
      },
      {
        speaker: "ラン",
        jp: "ありがとうございます。……すみません、そのワインは どこのワインですか。",
        reading: "ありがとうございます。……すみません、そのワインは どこのワインですか。",
        romaji: "Arigatou gozaimasu. ...Sumimasen, sono wain wa doko no wain desu ka.",
        vi: "Cảm ơn chị. ...Xin lỗi, chai rượu vang đó là rượu của nước nào vậy ạ?"
      },
      {
        speaker: "店員",
        jp: "こちらは イタリアのワインです。",
        reading: "こちらは イタリアのワインです。",
        romaji: "Kochira wa Itaria no wain desu.",
        vi: "Chai này là rượu vang của Ý ạ."
      },
      {
        speaker: "ラン",
        jp: "いくらですか。",
        reading: "いくらですか。",
        romaji: "Ikura desu ka.",
        vi: "Giá bao nhiêu tiền thế ạ?"
      },
      {
        speaker: "店員",
        jp: "二千八百円です。",
        reading: "にせんはっぴゃくえんです。",
        romaji: "Nisen-happyaku-en desu.",
        vi: "Dạ 2.800 yên ạ."
      }
    ]
  },
  drills: [
    {
      id: "jp3-d1",
      viPrompt: "Không, không phải. Tôi là người Nhật. (違います)",
      hint: "いいえ、ちがいます。わたしは + Quốc tịch + です。",
      jpAnswer: "いいえ、違います。私は日本人です。",
      readingAnswer: "いいえ、ちがいます。わたしはにほんじんです。",
      romajiAnswer: "Iie, chigaimasu. Watashi wa Nihon-jin desu.",
      acceptedAnswers: [
        "いいえ、違います。私は日本人です",
        "いいえ、ちがいます。わたしはにほんじんです",
        "iie, chigaimasu. watashi wa nihonjin desu",
        "iie, chigaimasu. watashi wa nihon-jin desu"
      ],
      explain: "「いいえ、違います。」dùng để phủ định dứt khoát thông tin đoán sai, sau đó đính chính bằng「私は日本人です。」."
    },
    {
      id: "jp3-d2",
      viPrompt: "Nhà của tôi ở phía kia. (あっち)",
      hint: "わたしのうちは + Phương hướng thân mật + です",
      jpAnswer: "私のうちはあっちです。",
      readingAnswer: "わたしのうちはあっちです。",
      romajiAnswer: "Watashi no uchi wa atchi desu.",
      acceptedAnswers: [
        "私のうちはあっちです",
        "わたしのうちはあっちです",
        "私の家はあっちです",
        "わたしのいえはあっちです",
        "watashi no uchi wa atchi desu",
        "watashi no uchi wa acchi desu",
        "watashi no ie wa atchi desu"
      ],
      explain: "「あっち」là cách nói thân mật của「あちら」(phía đằng kia);「私のうち」là nhà của tôi."
    },
    {
      id: "jp3-d3",
      viPrompt: "Cái này là ô tô của Nhật. Là ô tô của Honda. (ホンダ)",
      hint: "これは + Quốc gia + のくるまです。ホンダの（くるま）です。",
      jpAnswer: "これは日本の車です。ホンダのです。",
      readingAnswer: "これはにほんのくるまです。ホンダのです。",
      romajiAnswer: "Kore wa Nihon no kuruma desu. Honda no desu.",
      acceptedAnswers: [
        "これは日本の車です。ホンダのです",
        "これはにほんのくるまです。ホンダのです",
        "これは日本の車です。ホンダの車です",
        "これはにほんのくるまです。ホンダのくるまです",
        "kore wa nihon no kuruma desu. honda no desu",
        "kore wa nihon no kuruma desu. honda no kuruma desu"
      ],
      explain: "「日本の車」chỉ xuất xứ quốc gia (xe của Nhật), câu sau lược bỏ danh từ lặp「車」thành「ホンダのです」(là của hãng Honda)."
    },
    {
      id: "jp3-d4",
      viPrompt: "Chỗ đó là rạp chiếu phim. (映画館)",
      hint: "そこは + Địa điểm + です",
      jpAnswer: "そこは映画館です。",
      readingAnswer: "そこはえいがかんです。",
      romajiAnswer: "Soko wa eigakan desu.",
      acceptedAnswers: [
        "そこは映画館です",
        "そこはえいがかんです",
        "soko wa eigakan desu"
      ],
      explain: "「そこ」(chỗ đó) làm chủ đề chỉ địa điểm +「映画館です」(là rạp chiếu phim)."
    },
    {
      id: "jp3-d5",
      viPrompt: "Quầy bán rượu ở phía kia. (あちら)",
      hint: "ワインうりばは + Phương hướng lịch sự + です",
      jpAnswer: "ワイン売り場はあちらです。",
      readingAnswer: "ワインうりばはあちらです。",
      romajiAnswer: "Wain-uriba wa achira desu.",
      acceptedAnswers: [
        "ワイン売り場はあちらです",
        "ワインうりばはあちらです",
        "お酒売り場はあちらです",
        "おさけうりばはあちらです",
        "wain uriba wa achira desu",
        "wain-uriba wa achira desu"
      ],
      explain: "Ghép danh từ mặt hàng +「売り場」(うりば = quầy bán) →「ワイン売り場」(quầy bán rượu vang) +「あちらです」(ở phía đằng kia)."
    }
  ],
  quiz: [
    {
      id: "jp3-q1",
      q: "Câu 1: すみません、お手洗いは（ ＿ ）ですか。— あちらです。",
      options: ["A. だれ", "B. なん", "C. どちら", "D. いくら"],
      correct: 2,
      explain: "Câu trả lời là「あちらです」(ở phía kia) nên từ để hỏi lịch sự tương ứng về địa điểm/phương hướng là「どちら」."
    },
    {
      id: "jp3-q2",
      q: "Câu 2: お国は どちらですか。—（ ＿ ）です。",
      options: ["A. ベトナム", "B. ベトナムご", "C. あそこ", "D. 三千円"],
      correct: 0,
      explain: "「お国はどちらですか」hỏi quê hương/đất nước của người nghe nên trả lời bằng tên quốc gia「ベトナムです」."
    },
    {
      id: "jp3-q3",
      q: "Câu 3: この帽子は（ ＿ ）の帽子ですか。— イタリアの帽子です。",
      options: ["A. だれ", "B. どこ", "C. なん", "D. いつ"],
      correct: 1,
      explain: "Hỏi nguồn gốc/xuất xứ sản phẩm (của nước nào, hãng nào) ta dùng「どこの + N ですか」."
    },
    {
      id: "jp3-q4",
      q: "Câu 4: このかばんは（ ＿ ）ですか。— 一万五千円です。",
      options: ["A. どこ", "B. どちら", "C. なん", "D. いくら"],
      correct: 3,
      explain: "Câu trả lời là mệnh giá tiền (15.000 yên) nên dùng「いくらですか」(bao nhiêu tiền?)."
    },
    {
      id: "jp3-q5",
      q: "Câu 5: 1.000.000 đồng (một triệu đồng) khi chuyển sang cách đếm tiếng Nhật sẽ đọc là:",
      options: [
        "A. じゅうまんドン (十万ドン)",
        "B. ひゃくまんドン (百万ドン)",
        "C. せんまんドン (千万ドン)",
        "D. いちおくドン (一億ドン)"
      ],
      correct: 1,
      explain: "1 vạn (万) = 10.000 → 1.000.000 = 100 × 10.000 = 100 vạn =「百万ドン」(ひゃくまんドン)."
    },
    {
      id: "jp3-q6",
      q: "Câu 6: Cách đọc đúng của giá tiền「3,600円」là:",
      options: [
        "A. さんせんろくひゃくえん",
        "B. さんぜんろっぴゃくえん",
        "C. さんぜんろくひゃくえん",
        "D. さんせんろっぴゃくえん"
      ],
      correct: 1,
      explain: "Biến âm đặc biệt: 3.000 đọc là「さんぜん」và 600 đọc là「ろっぴゃく」→「さんぜんろっぴゃくえん」."
    },
    {
      id: "jp3-q7",
      q: "Câu 7: Từ nào dùng để chỉ 'quầy lễ tân trong khách sạn'?",
      options: ["A. フロント", "B. しょくどう", "C. かいぎしつ", "D. ゆうびんきょく"],
      correct: 0,
      explain: "「フロント」là quầy lễ tân khách sạn; しょくどう = nhà ăn, かいぎしつ = phòng họp, ゆうびんきょく = bưu điện."
    },
    {
      id: "jp3-q8",
      q: "Câu 8: Chữ Hán「図書館」có cách đọc và nghĩa là:",
      options: [
        "A. えいがかん — Rạp chiếu phim",
        "B. きっさてん — Quán cà phê",
        "C. としょかん — Thư viện",
        "D. じむしょ — Văn phòng"
      ],
      correct: 2,
      explain: "図書館 (ĐỒ THƯ QUÁN) đọc là「としょかん」(không có trường âm ở しょ), nghĩa là thư viện."
    },
    {
      id: "jp3-q9",
      q: "Câu 9: A:「ズンもりは（ ＿ ）の会社ですか。」— B:「日本語教育（ぎょういく）の会社です。」",
      options: ["A. どこ", "B. だれ", "C. なん", "D. いくら"],
      correct: 2,
      explain: "Hỏi một công ty hoạt động trong lĩnh vực gì, ta dùng mẫu「N1 は なんの会社ですか」."
    },
    {
      id: "jp3-q10",
      q: "Câu 10: Trong phần Văn hóa Bài 3 (各国の首都),「ペキン」là thủ đô của quốc gia nào?",
      options: ["A. 韓国 (かんこく)", "B. 中国 (ちゅうごく)", "C. 日本 (にほん)", "D. タイ"],
      correct: 1,
      explain: "「ペキン」(北京 - Bắc Kinh) là thủ đô của Trung Quốc (中国)."
    }
  ]
});

window.registerJpLesson({
  lesson: 4,
  phaseId: "jp_p1",
  title: "Bài 04: Bây giờ là mấy giờ",
  summary: "① いま～時～分です • ② ～曜日です • ③ Vます／Vません／Vました／Vませんでした • ④ Thời gian に Vます • ⑤ ～から ～まで",
  videos: [
    "Bản sao của 02. Khóa học N5 - Ngữ pháp.mp4",
    "Bản sao của 04.Nâng cao Mina bài 4+5.mp4_2.mp4",
    "Bản sao của 06. Nghe hiểu.mp4_2.mp4"
  ],
  vocab: [
    { id: "jp4-v1", kana: "おきます", kanji: "起きます", romaji: "okimasu", hanViet: "KHỞI", meaning: "Thức dậy (Nhóm II: おきる)", group: "1. Động từ sinh hoạt hàng ngày" },
    { id: "jp4-v2", kana: "ねます", kanji: "寝ます", romaji: "nemasu", hanViet: "TẨM", meaning: "Ngủ, đi ngủ (Nhóm II: ねる)", group: "1. Động từ sinh hoạt hàng ngày" },
    { id: "jp4-v3", kana: "はたらきます", kanji: "働きます", romaji: "hatarakimasu", hanViet: "ĐỘNG", meaning: "Làm việc (Nhóm I: はたらく)", group: "1. Động từ sinh hoạt hàng ngày" },
    { id: "jp4-v4", kana: "やすみます", kanji: "休みます", romaji: "yasumimasu", hanViet: "HƯU", meaning: "Nghỉ, nghỉ ngơi (Nhóm I: やすむ)", group: "1. Động từ sinh hoạt hàng ngày" },
    { id: "jp4-v5", kana: "べんきょうします", kanji: "勉強します", romaji: "benkyou shimasu", hanViet: "MIỄN CƯỠNG", meaning: "Học, học tập (Nhóm III: べんきょうする)", group: "1. Động từ sinh hoạt hàng ngày" },
    { id: "jp4-v6", kana: "おわります", kanji: "終わります", romaji: "owarimasu", hanViet: "CHUNG", meaning: "Hết, kết thúc, xong (Nhóm I: おわる)", group: "1. Động từ sinh hoạt hàng ngày" },
    { id: "jp4-v7", kana: "はじまります", kanji: "始まります", romaji: "hajimarimasu", hanViet: "THỦY", meaning: "Bắt đầu (Nhóm I: はじまる)", group: "1. Động từ sinh hoạt hàng ngày" },

    { id: "jp4-v8", kana: "げつようび", kanji: "月曜日", romaji: "getsuyoubi", hanViet: "NGUYỆT DIỆU NHẬT", meaning: "Thứ Hai", group: "2. Thứ trong tuần" },
    { id: "jp4-v9", kana: "かようび", kanji: "火曜日", romaji: "kayoubi", hanViet: "HỎA DIỆU NHẬT", meaning: "Thứ Ba", group: "2. Thứ trong tuần" },
    { id: "jp4-v10", kana: "すいようび", kanji: "水曜日", romaji: "suiyoubi", hanViet: "THỦY DIỆU NHẬT", meaning: "Thứ Tư", group: "2. Thứ trong tuần" },
    { id: "jp4-v11", kana: "もくようび", kanji: "木曜日", romaji: "mokuyoubi", hanViet: "MỘC DIỆU NHẬT", meaning: "Thứ Năm", group: "2. Thứ trong tuần" },
    { id: "jp4-v12", kana: "きんようび", kanji: "金曜日", romaji: "kinyoubi", hanViet: "KIM DIỆU NHẬT", meaning: "Thứ Sáu", group: "2. Thứ trong tuần" },
    { id: "jp4-v13", kana: "どようび", kanji: "土曜日", romaji: "doyoubi", hanViet: "THỔ DIỆU NHẬT", meaning: "Thứ Bảy", group: "2. Thứ trong tuần" },
    { id: "jp4-v14", kana: "にちようび", kanji: "日曜日", romaji: "nichiyoubi", hanViet: "NHẬT DIỆU NHẬT", meaning: "Chủ Nhật", group: "2. Thứ trong tuần" },
    { id: "jp4-v15", kana: "なんようび", kanji: "何曜日", romaji: "nanyoubi", hanViet: "HÀ DIỆU NHẬT", meaning: "Thứ mấy", group: "2. Thứ trong tuần" },

    { id: "jp4-v16", kana: "いま", kanji: "今", romaji: "ima", hanViet: "KIM", meaning: "Bây giờ", group: "3. Giờ phút & Buổi trong ngày" },
    { id: "jp4-v17", kana: "～じ／～ふん（ぷん）", kanji: "～時／～分", romaji: "-ji / -fun (-pun)", hanViet: "THỜI / PHÂN", meaning: "~ giờ / ~ phút", group: "3. Giờ phút & Buổi trong ngày" },
    { id: "jp4-v18", kana: "～じはん", kanji: "～時半", romaji: "-ji han", hanViet: "THỜI BÁN", meaning: "~ giờ rưỡi (~ giờ 30 phút)", group: "3. Giờ phút & Buổi trong ngày" },
    { id: "jp4-v19", kana: "なんじ／なんぷん", kanji: "何時／何分", romaji: "nanji / nanpun", hanViet: "HÀ THỜI / HÀ PHÂN", meaning: "Mấy giờ / Mấy phút", group: "3. Giờ phút & Buổi trong ngày" },
    { id: "jp4-v20", kana: "ごぜん", kanji: "午前", romaji: "gozen", hanViet: "NGỌ TIỀN", meaning: "Buổi sáng, sáng (AM — trước 12 giờ trưa)", group: "3. Giờ phút & Buổi trong ngày" },
    { id: "jp4-v21", kana: "ごご", kanji: "午後", romaji: "gogo", hanViet: "NGỌ HẬU", meaning: "Buổi chiều (PM — sau 12 giờ trưa)", group: "3. Giờ phút & Buổi trong ngày" },
    { id: "jp4-v22", kana: "あさ", kanji: "朝", romaji: "asa", hanViet: "TRIỀU", meaning: "Buổi sáng", group: "3. Giờ phút & Buổi trong ngày" },
    { id: "jp4-v23", kana: "ひる", kanji: "昼", romaji: "hiru", hanViet: "TRÚ", meaning: "Buổi trưa", group: "3. Giờ phút & Buổi trong ngày" },
    { id: "jp4-v24", kana: "ゆうがた", kanji: "夕方", romaji: "yuugata", hanViet: "TỊCH PHƯƠNG", meaning: "Chiều tà, xế chiều", group: "3. Giờ phút & Buổi trong ngày" },
    { id: "jp4-v25", kana: "ばん／よる", kanji: "晩／夜", romaji: "ban / yoru", hanViet: "VÃN / DẠ", meaning: "Buổi tối, đêm", group: "3. Giờ phút & Buổi trong ngày" },

    { id: "jp4-v26", kana: "おととい", kanji: "一昨日", romaji: "ototoi", hanViet: "NHẤT TẠC NHẬT", meaning: "Hôm kia", group: "4. Ngày, Tần suất & Liên từ" },
    { id: "jp4-v27", kana: "きのう", kanji: "昨日", romaji: "kinou", hanViet: "TẠC NHẬT", meaning: "Hôm qua", group: "4. Ngày, Tần suất & Liên từ" },
    { id: "jp4-v28", kana: "きょう", kanji: "今日", romaji: "kyou", hanViet: "KIM NHẬT", meaning: "Hôm nay", group: "4. Ngày, Tần suất & Liên từ" },
    { id: "jp4-v29", kana: "あした", kanji: "明日", romaji: "ashita", hanViet: "MINH NHẬT", meaning: "Ngày mai", group: "4. Ngày, Tần suất & Liên từ" },
    { id: "jp4-v30", kana: "あさって", kanji: "明後日", romaji: "asatte", hanViet: "MINH HẬU NHẬT", meaning: "Ngày kia", group: "4. Ngày, Tần suất & Liên từ" },
    { id: "jp4-v31", kana: "けさ", kanji: "今朝", romaji: "kesa", hanViet: "KIM TRIỀU", meaning: "Sáng nay", group: "4. Ngày, Tần suất & Liên từ" },
    { id: "jp4-v32", kana: "こんばん", kanji: "今晩", romaji: "konban", hanViet: "KIM VÃN", meaning: "Tối nay", group: "4. Ngày, Tần suất & Liên từ" },
    { id: "jp4-v33", kana: "やすみ／ひるやすみ", kanji: "休み／昼休み", romaji: "yasumi / hiruyasumi", hanViet: "HƯU / TRÚ HƯU", meaning: "Ngày nghỉ, kỳ nghỉ / Giờ nghỉ trưa", group: "4. Ngày, Tần suất & Liên từ" },
    { id: "jp4-v34", kana: "まいあさ／まいばん／まいにち", kanji: "毎朝／毎晩／毎日", romaji: "maiasa / maiban / mainichi", hanViet: "MỖI TRIỀU / VÃN / NHẬT", meaning: "Hàng sáng / Hàng tối / Hàng ngày", group: "4. Ngày, Tần suất & Liên từ" },
    { id: "jp4-v35", kana: "～から／～まで／～と～", kanji: "", romaji: "...kara / ...made / ...to...", hanViet: "", meaning: "Từ ~ / Đến ~ / ~ và ~ (nối 2 danh từ)", group: "4. Ngày, Tần suất & Liên từ" },
    { id: "jp4-v36", kana: "でんわばんごう", kanji: "電話番号", romaji: "denwa bangou", hanViet: "ĐIỆN THOẠI PHIÊN HIỆU", meaning: "Số điện thoại", group: "4. Ngày, Tần suất & Liên từ" },

    { id: "jp4-v37", kana: "ほんとうですか", kanji: "本当ですか", romaji: "hontou desu ka", hanViet: "BẢN ĐƯƠNG", meaning: "Thật à? / Thế à?", group: "5. Văn hóa: Giao tiếp hàng ngày (日常会話 1)" },
    { id: "jp4-v38", kana: "おひさしぶりです", kanji: "お久しぶりです", romaji: "ohisashiburi desu", hanViet: "CỬU", meaning: "Lâu lắm không gặp!", group: "5. Văn hóa: Giao tiếp hàng ngày (日常会話 1)" },
    { id: "jp4-v39", kana: "しつれいします", kanji: "失礼します", romaji: "shitsurei shimasu", hanViet: "THẤT LỄ", meaning: "Xin thất lễ (dùng khi bước vào phòng, ra về trước hoặc cúp máy)", group: "5. Văn hóa: Giao tiếp hàng ngày (日常会話 1)" },
    { id: "jp4-v40", kana: "おせわになります", kanji: "お世話になります", romaji: "osewa ni narimasu", hanViet: "THẾ THOẠI", meaning: "Cảm ơn vì đã quan tâm, giúp đỡ (câu chào công sở Nhật)", group: "5. Văn hóa: Giao tiếp hàng ngày (日常会話 1)" },
    { id: "jp4-v41", kana: "おつかれさまです", kanji: "お疲れ様です", romaji: "otsukaresama desu", hanViet: "BÌ DẠNG", meaning: "Anh/chị đã vất vả rồi (dùng được với cấp trên, đồng nghiệp, cấp dưới)", group: "5. Văn hóa: Giao tiếp hàng ngày (日常会話 1)" },
    { id: "jp4-v42", kana: "ごくろうさまです", kanji: "ご苦労様です", romaji: "gokurousama desu", hanViet: "KHỔ LAO DẠNG", meaning: "Em/cậu đã vất vả rồi (CHỈ cấp trên nói với cấp dưới, tuyệt đối không nói với sếp!)", group: "5. Văn hóa: Giao tiếp hàng ngày (日常会話 1)" }
  ],
  grammar: [
    {
      id: "jp4-g1",
      pattern: "今（午前／午後）～時 ～分 です",
      title: "1. Cách đếm giờ, phút & hỏi giờ giấc",
      explain: "Ghép Số đếm +「時」(じ) để nói giờ, và Số đếm +「分」(ふん／ぷん) để nói phút. Để chỉ sáng/chiều, đặt「午前」(ごぜん - AM) hoặc「午後」(ごご - PM) đứng TRƯỚC số giờ. 30 phút có thể thay bằng「半」(はん).",
      notes: [
        "3 giờ đọc ĐẶC BIỆT cần thuộc lòng: 4時 = よじ (không đọc よんじ), 7時 = しちじ, 9時 = くじ (không đọc きゅうじ).",
        "Biến âm phút với「ぷん」: 1分 (いっぷん), 3分 (さんぷん), 4分 (よんぷん), 6分 (ろっぷん), 8分 (はっぷん), 10分 (じゅっぷん／じっぷん), 何分 (なんぷん). Còn lại 2, 5, 7, 9 đọc là「ふん」."
      ],
      examples: [
        { jp: "今、何時ですか。— 午後 二時半です。", reading: "いま、なんじですか。— ごご にじはんです。", romaji: "Ima, nanji desu ka. — Gogo niji-han desu.", vi: "Bây giờ là mấy giờ? — Là 2 giờ rưỡi chiều." },
        { jp: "今、東京は 四時半です。ハノイは 六時半です。", reading: "いま、とうきょうは よじはんです。ハノイは ろくじはんです。", romaji: "Ima, Toukyou wa yoji-han desu. Hanoi wa rokuji-han desu.", vi: "Bây giờ Tokyo là 4 giờ 30. Hà Nội là 6 giờ 30." }
      ]
    },
    {
      id: "jp4-g2",
      pattern: "N は ～曜日です ／ 何曜日ですか",
      title: "2. Cách nói và hỏi thứ trong tuần",
      explain: "7 ngày trong tuần gắn với Mặt Trăng, Mặt Trời và Ngũ Hành: 月 (Thứ 2) • 火 (Thứ 3) • 水 (Thứ 4) • 木 (Thứ 5) • 金 (Thứ 6) • 土 (Thứ 7) • 日 (Chủ nhật). Hỏi thứ bằng「何曜日（なんようび）ですか」. Khi liệt kê 2 thứ trở lên, nối bằng trợ từ「と」(và).",
      notes: [
        "Ví dụ nối danh từ bằng「と」: 休みは 土曜日と 日曜日です (Ngày nghỉ là thứ Bảy và Chủ nhật)."
      ],
      examples: [
        { jp: "今日は 何曜日ですか。— 火曜日です。", reading: "きょうは なんようびですか。— かようびです。", romaji: "Kyou wa nanyoubi desu ka. — Kayoubi desu.", vi: "Hôm nay là thứ mấy? — Là thứ Ba." },
        { jp: "銀行の 休みは 土曜日と 日曜日です。", reading: "ぎんこうの やすみは どようびと にちようびです。", romaji: "Ginkou no yasumi wa doyoubi to nichiyoubi desu.", vi: "Ngày nghỉ của ngân hàng là thứ Bảy và Chủ nhật." }
      ]
    },
    {
      id: "jp4-g3",
      pattern: "Vます ／ Vません ／ Vました ／ Vませんでした",
      title: "3 & 4. Động từ dạng ます và 4 thì khẳng định – phủ định",
      explain: "Động từ đuôi「ます」biểu thị thái độ lịch sự của người nói và chia làm 4 dạng theo thời gian: ① Hiện tại/Tương lai khẳng định (thói quen hoặc việc sẽ làm): Vます • ② Hiện tại/Tương lai phủ định: Vません • ③ Quá khứ khẳng định: Vました • ④ Quá khứ phủ định: Vませんでした.",
      notes: [
        "Xem trạng từ thời gian ở đầu câu để chia đúng thì: きのう／おととい／けさ → quá khứ (ました／ませんでした); まいにち／きょう／あした／こんばん → hiện tại/tương lai (ます／ません)."
      ],
      examples: [
        { jp: "毎日、勉強します。", reading: "まいにち、べんきょうします。", romaji: "Mainichi, benkyou shimasu.", vi: "Hàng ngày tôi đều học bài." },
        { jp: "今日の夜は 働きません。", reading: "きょうのよるは はたらきません。", romaji: "Kyou no yoru wa hatarakimasen.", vi: "Tối nay tôi không làm việc." },
        { jp: "昨日、働きましたか。— いいえ、働きませんでした。", reading: "きのう、はたらきましたか。— いいえ、はたらきませんでした。", romaji: "Kinou, hatarakimashita ka. — Iie, hatarakimasen deshita.", vi: "Hôm qua anh có làm việc không? — Không, tôi đã không làm việc." }
      ]
    },
    {
      id: "jp4-g4",
      pattern: "Thời điểm（có con số cụ thể）に Vます",
      title: "5. Trợ từ「に」chỉ thời điểm thực hiện hành động",
      explain: "Khi hành động diễn ra vào một mốc thời gian xác định bằng CON SỐ (mấy giờ, ngày mấy), ta đặt trợ từ「に」ngay sau mốc giờ đó.",
      notes: [
        "KHÔNG dùng「に」sau các từ chỉ thời gian tương đối không chứa con số như: きょう, あした, きのう, けさ, こんばん, まいにち, まいあさ, まいばん.",
        "Với Thứ trong tuần (月曜日...): có thể dùng「に」hoặc không đều được."
      ],
      examples: [
        { jp: "今朝、六時半に 起きました。", reading: "けさ、ろくじはんに おきました。", romaji: "Kesa, rokuji-han ni okimashita.", vi: "Sáng nay tôi đã thức dậy lúc 6 giờ 30 phút." },
        { jp: "昨日の晩、十一時に 寝ました。あなたは 何時に 寝ましたか。", reading: "きのうのばん、じゅういちじに ねました。あなたは なんじに ねましたか。", romaji: "Kinou no ban, juuichiji ni nemashita. Anata wa nanji ni nemashita ka.", vi: "Tối hôm qua tôi đã ngủ lúc 11 giờ. Anh đã ngủ lúc mấy giờ thế?" }
      ]
    },
    {
      id: "jp4-g5",
      pattern: "N1 から N2 まで（です ／ Vます）",
      title: "6. Từ ~ đến ~ (Khoảng thời gian hoặc địa điểm)",
      explain: "「から」biểu thị điểm bắt đầu (từ ~),「まで」biểu thị điểm kết thúc (đến ~). Hai trợ từ này có thể đi cùng nhau hoặc dùng độc lập (ví dụ: 7時半から勉強します = Học từ 7 rưỡi), và có thể kết thúc trực tiếp bằng「～です」khi nói giờ mở cửa/giờ nghỉ.",
      notes: [
        "「から」và「まで」không chỉ dùng cho thời gian mà còn dùng cho cả địa điểm (ví dụ: ハノイから東京まで = từ Hà Nội đến Tokyo)."
      ],
      examples: [
        { jp: "わたしは 毎日 午前七時から 午後五時まで 働きます。", reading: "わたしは まいにち ごぜんしちじから ごごごじまで はたらきます。", romaji: "Watashi wa mainichi gozen shichiji kara gogo goji made hatarakimasu.", vi: "Hàng ngày tôi làm việc từ 7 giờ sáng đến 5 giờ chiều." },
        { jp: "昼休みは 十一時半から 一時半までです。", reading: "ひるやすみは じゅういちじはんから いちじはんまでです。", romaji: "Hiruyasumi wa juuichiji-han kara ichiji-han made desu.", vi: "Giờ nghỉ trưa là từ 11 giờ rưỡi đến 1 giờ rưỡi." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại Bài 04: Lịch làm việc & Giờ mở cửa ngân hàng",
    contextVi: "Thầy Miyamoto và thầy Shimakawa trò chuyện về giờ thức dậy, lịch làm việc trong tuần và giờ làm việc của ngân hàng Việt Nam (trích Hội thoại 4 Dũng Mori).",
    lines: [
      {
        speaker: "みやもと",
        jp: "しまかわ先生、今日は 何時に 起きましたか。",
        reading: "しまかわせんせい、きょうは なんじに おきましたか。",
        romaji: "Shimakawa-sensei, kyou wa nanji ni okimashita ka.",
        vi: "Thầy Shimakawa, hôm nay thầy thức dậy lúc mấy giờ?"
      },
      {
        speaker: "しまかわ",
        jp: "六時に 起きました。今日は 土曜日ですから、勉強しません。",
        reading: "ろくじに おきました。きょうは どようびですから、べんきょうしません。",
        romaji: "Rokuji ni okimashita. Kyou wa doyoubi desu kara, benkyou shimasen.",
        vi: "Tôi dậy lúc 6 giờ. Hôm nay là thứ Bảy nên tôi không học."
      },
      {
        speaker: "しまかわ",
        jp: "みやもと先生は 明日、働きますか。",
        reading: "みやもとせんせいは あした、はたらきますか。",
        romaji: "Miyamoto-sensei wa ashita, hatarakimasu ka.",
        vi: "Ngày mai thầy Miyamoto có đi làm không?"
      },
      {
        speaker: "みやもと",
        jp: "いいえ、働きません。会社は 月曜日から 金曜日までです。",
        reading: "いいえ、はたらきません。かいしゃは げつようびから きんようびまでです。",
        romaji: "Iie, hatarakimasen. Kaisha wa getsuyoubi kara kinyoubi made desu.",
        vi: "Không, tôi không đi làm. Công ty làm việc từ thứ Hai đến thứ Sáu."
      },
      {
        speaker: "みやもと",
        jp: "ところで、ベトナムの 銀行は 何時までですか。",
        reading: "ところで、ベトナムの ぎんこうは なんじまでですか。",
        romaji: "Tokorode, Betonamu no ginkou wa nanji made desu ka.",
        vi: "Nhân tiện cho tôi hỏi, ngân hàng ở Việt Nam làm việc đến mấy giờ nhỉ?"
      },
      {
        speaker: "しまかわ",
        jp: "午前八時から 午後四時までですよ。今は 三時半ですね！",
        reading: "ごぜんはちじから ごごよじまでですよ。いまは さんじはんですね！",
        romaji: "Gozen hachiji kara gogo yoji made desu yo. Ima wa sanji-han desu ne!",
        vi: "Từ 8 giờ sáng đến 4 giờ chiều đấy. Bây giờ đã là 3 rưỡi rồi nhỉ!"
      }
    ]
  },
  drills: [
    {
      id: "jp4-d1",
      viPrompt: "Tokyo bây giờ là 4h 30p. Hà Nội bây giờ là 6h 30p. (時半)",
      hint: "いま とうきょうは ４じはんです。ハノイは ６じはんです。",
      jpAnswer: "今、東京は4時半です。ハノイは6時半です。",
      readingAnswer: "いま、とうきょうはよじはんです。ハノイはろくじはんです。",
      romajiAnswer: "Ima, Toukyou wa yoji-han desu. Hanoi wa rokuji-han desu.",
      acceptedAnswers: [
        "今、東京は4時半です。ハノイは6時半です",
        "今東京は４時半です。ハノイは６時半です",
        "今 東京は ４時半です。ハノイは６時半です",
        "東京は今4時半です。ハノイは今6時半です",
        "いま、とうきょうはよじはんです。ハノイはろくじはんです",
        "いまとうきょうはよじはんです。ハノイはろくじはんです",
        "ima, toukyou wa yoji-han desu. hanoi wa rokuji-han desu",
        "ima toukyou wa yojihan desu. hanoi wa rokujihan desu"
      ],
      explain: "4 giờ rưỡi đọc là「よじはん」(4時 = よじ, không đọc よんじ); 6 giờ rưỡi đọc là「ろくじはん」."
    },
    {
      id: "jp4-d2",
      viPrompt: "Hàng ngày tôi đều làm việc từ 7h sáng tới 5h chiều. (働きます)",
      hint: "わたしは まいにち ごぜん７じから ごご５じまで はたらきます。",
      jpAnswer: "私は毎日午前7時から午後5時まで働きます。",
      readingAnswer: "わたしはまいにちごぜんしちじからごごごじまではたらきます。",
      romajiAnswer: "Watashi wa mainichi gozen shichiji kara gogo goji made hatarakimasu.",
      acceptedAnswers: [
        "私は毎日午前7時から午後5時まで働きます",
        "私は毎日午前７時から午後５時まで働きます",
        "毎日午前7時から午後5時まで働きます",
        "わたしはまいにちごぜんしちじからごごごじまではたらきます",
        "まいにちごぜんしちじからごごごじまではたらきます",
        "watashi wa mainichi gozen shichiji kara gogo goji made hatarakimasu"
      ],
      explain: "「午前」(AM) và「午後」(PM) luôn đứng TRƯỚC số giờ, nối khoảng thời gian bằng「～から ～まで」+ động từ「働きます」ở hiện tại (thói quen hàng ngày)."
    },
    {
      id: "jp4-d3",
      viPrompt: "Tối hôm qua tôi đã ngủ lúc 11h. Anh đã ngủ lúc mấy giờ thế? (寝ました)",
      hint: "きのうのばん １１じに ねました。あなたは なんじに ねましたか。",
      jpAnswer: "昨日の晩、11時に寝ました。あなたは何時に寝ましたか。",
      readingAnswer: "きのうのばん、じゅういちじにねました。あなたはなんじにねましたか。",
      romajiAnswer: "Kinou no ban, juuichiji ni nemashita. Anata wa nanji ni nemashita ka.",
      acceptedAnswers: [
        "昨日の晩、11時に寝ました。あなたは何時に寝ましたか",
        "昨日の晩11時に寝ました。あなたは何時に寝ましたか",
        "昨日の晩 １１時に寝ました。あなたは何時に寝ましたか",
        "きのうのばん、じゅういちじにねました。あなたはなんじにねましたか",
        "きのうのばん11じにねました。あなたはなんじにねましたか",
        "kinou no ban, juuichiji ni nemashita. anata wa nanji ni nemashita ka"
      ],
      explain: "「昨日の晩」(tối hôm qua) thuộc quá khứ nên chia「寝ました」. Mốc giờ cụ thể「11時」và từ hỏi「何時」đi kèm trợ từ「に」."
    },
    {
      id: "jp4-d4",
      viPrompt: "Tối nay tôi không làm. (今日の夜)",
      hint: "きょうのよるは はたらきません。",
      jpAnswer: "今日の夜は働きません。",
      readingAnswer: "きょうのよるははたらきません。",
      romajiAnswer: "Kyou no yoru wa hatarakimasen.",
      acceptedAnswers: [
        "今日の夜は働きません",
        "きょうのよるははたらきません",
        "今日の夜、働きません",
        "kyou no yoru wa hatarakimasen"
      ],
      explain: "「今日の夜」(tối nay) là tương lai nên phủ định của「働きます」chia thành「働きません」."
    },
    {
      id: "jp4-d5",
      viPrompt: "Sáng nay tôi đã dậy lúc 6 giờ 30 phút. (起きました)",
      hint: "けさ ６じはんに おきました。",
      jpAnswer: "今朝、6時半に起きました。",
      readingAnswer: "けさ、ろくじはんにおきました。",
      romajiAnswer: "Kesa, rokuji-han ni okimashita.",
      acceptedAnswers: [
        "今朝、6時半に起きました",
        "今朝6時半に起きました",
        "今朝 ６時半に起きました",
        "今朝、6時30分に起きました",
        "けさ、ろくじはんにおきました",
        "けさ6じはんにおきました",
        "kesa, rokuji-han ni okimashita",
        "kesa rokujihan ni okimashita"
      ],
      explain: "「今朝」(けさ = sáng nay) không có số nên không đi với に; còn「6時半」là thời điểm có số cụ thể nên bắt buộc có trợ từ「に」+ quá khứ「起きました」."
    }
  ],
  quiz: [
    {
      id: "jp4-q1",
      q: "Câu 1: Cách đọc ĐÚNG của「4時」và「9時」lần lượt là:",
      options: [
        "A. よんじ ・ きゅうじ",
        "B. よじ ・ くじ",
        "C. しじ ・ くじ",
        "D. よじ ・ きゅうじ"
      ],
      correct: 1,
      explain: "Quy tắc bắt buộc khi đếm giờ: 4時 đọc là「よじ」và 9時 đọc là「くじ」."
    },
    {
      id: "jp4-q2",
      q: "Câu 2: 毎朝、六時（ ＿ ）起きます。",
      options: ["A. を", "B. は", "C. に", "D. へ"],
      correct: 2,
      explain: "Mốc thời gian có con số cụ thể「六時」(6 giờ) đi với trợ từ「に」."
    },
    {
      id: "jp4-q3",
      q: "Câu 3: 昨日の晩、十時から 十二時まで 勉強（ ＿ ）。",
      options: ["A. します", "B. しません", "C. しました", "D. ました"],
      correct: 2,
      explain: "Trạng từ「昨日の晩」(tối hôm qua) chỉ quá khứ nên động từ「勉強します」phải chia quá khứ「勉強しました」."
    },
    {
      id: "jp4-q4",
      q: "Câu 4: 昼休みは 十二時（ ＿ ）一時（ ＿ ）です。",
      options: [
        "A. に ／ まで",
        "B. から ／ まで",
        "C. から ／ に",
        "D. と ／ まで"
      ],
      correct: 1,
      explain: "Mẫu「N1 から N2 までです」diễn tả khoảng thời gian bắt đầu từ N1 đến N2."
    },
    {
      id: "jp4-q5",
      q: "Câu 5: 銀行の休みは 土曜日（ ＿ ）日曜日です。",
      options: ["A. と", "B. の", "C. に", "D. も"],
      correct: 0,
      explain: "Trợ từ「と」dùng để nối hai danh từ ngang hàng ('thứ Bảy và Chủ nhật')."
    },
    {
      id: "jp4-q6",
      q: "Câu 6: Trong các từ chỉ thời gian dưới đây, từ nào KHÔNG đi kèm trợ từ「に」?",
      options: ["A. 七時半", "B. 九時十分", "C. 今朝 (けさ)", "D. 十一時"],
      correct: 2,
      explain: "「今朝」(sáng nay) là từ chỉ thời gian tương đối không chứa con số cụ thể nên không dùng trợ từ「に」."
    },
    {
      id: "jp4-q7",
      q: "Câu 7: Cách đọc đúng của「8時10分」là:",
      options: [
        "A. はちじ じゅうふん",
        "B. はちじ じゅっぷん",
        "C. はっじ じゅっぷん",
        "D. はちじ いっぷん"
      ],
      correct: 1,
      explain: "8時 = はちじ; 10分 biến âm thành「じゅっぷん」(hoặc じっぷん)."
    },
    {
      id: "jp4-q8",
      q: "Câu 8: Chữ Hán「水曜日」là thứ mấy trong tuần?",
      options: ["A. Thứ Ba", "B. Thứ Tư", "C. Thứ Năm", "D. Thứ Sáu"],
      correct: 1,
      explain: "水曜日 (THỦY DIỆU NHẬT - すいようび) là thứ Tư (月=T2, 火=T3, 水=T4, 木=T5, 金=T6, 土=T7, 日=CN)."
    },
    {
      id: "jp4-q9",
      q: "Câu 9: A:「おととい、休みましたか。」— B:「いいえ、（ ＿ ）。」",
      options: [
        "A. 休みません",
        "B. 休みました",
        "C. 休みませんでした",
        "D. 休むじゃありません"
      ],
      correct: 2,
      explain: "「おととい」(hôm kia) là quá khứ + trả lời phủ định「いいえ」→ dùng quá khứ phủ định「休みませんでした」."
    },
    {
      id: "jp4-q10",
      q: "Câu 10: Theo Văn hóa Giao tiếp Bài 4, câu nào TUYỆT ĐỐI KHÔNG được nói với cấp trên/thầy cô?",
      options: [
        "A. お疲れ様です (おつかれさまです)",
        "B. お世話になります (おせわになります)",
        "C. ご苦労様です (ごくろうさまです)",
        "D. 失礼します (しつれいします)"
      ],
      correct: 2,
      explain: "「ご苦労様です」chỉ dành cho cấp trên khen ngợi cấp dưới. Với cấp trên/đồng nghiệp phải dùng「お疲れ様です」."
    }
  ]
});

window.registerJpLesson({
  lesson: 5,
  phaseId: "jp_p1",
  title: "Bài 05: Cách đếm ngày tháng năm",
  summary: "① ～年～月～日です • ② Địa điểm へ 行きます／来ます／帰ります • ③ どこ（へ）も 行きません • ④ Phương tiện で Vます • ⑤ Người と Vます",
  videos: [
    "Bản sao của 01. Từ vựng.mp4_2.mp4",
    "Bản sao của 02. Ngữ pháp.mp4_2.mp4",
    "Bản sao của 04. Nâng cao Mina - Bài 4+5.mp4_2.mp4",
    "Bản sao của 05. Hội thoại.mp4_2.mp4",
    "Bản sao của 06. Nghe hiểu.mp4_2_2.mp4"
  ],
  vocab: [
    { id: "jp5-v1", kana: "いきます", kanji: "行きます", romaji: "ikimasu", hanViet: "HÀNH", meaning: "Đi (Nhóm I: いく)", group: "1. Động từ di chuyển & Phương tiện" },
    { id: "jp5-v2", kana: "きます", kanji: "来ます", romaji: "kimasu", hanViet: "LAI", meaning: "Đến (Nhóm III: くる)", group: "1. Động từ di chuyển & Phương tiện" },
    { id: "jp5-v3", kana: "かえります", kanji: "帰ります", romaji: "kaerimasu", hanViet: "QUY", meaning: "Về — về nhà, về quê, về nước (Nhóm I đặc biệt: かえる)", group: "1. Động từ di chuyển & Phương tiện" },
    { id: "jp5-v4", kana: "ひこうき", kanji: "飛行機", romaji: "hikouki", hanViet: "PHI HÀNH CƠ", meaning: "Máy bay", group: "1. Động từ di chuyển & Phương tiện" },
    { id: "jp5-v5", kana: "ふね", kanji: "船", romaji: "fune", hanViet: "THUYỀN", meaning: "Thuyền, tàu thủy", group: "1. Động từ di chuyển & Phương tiện" },
    { id: "jp5-v6", kana: "でんしゃ", kanji: "電車", romaji: "densha", hanViet: "ĐIỆN XA", meaning: "Tàu điện", group: "1. Động từ di chuyển & Phương tiện" },
    { id: "jp5-v7", kana: "バイク", kanji: "", romaji: "baiku", hanViet: "", meaning: "Xe máy", group: "1. Động từ di chuyển & Phương tiện" },
    { id: "jp5-v8", kana: "バス／タクシー", kanji: "", romaji: "basu / takushii", hanViet: "", meaning: "Xe buýt / Xe taxi", group: "1. Động từ di chuyển & Phương tiện" },
    { id: "jp5-v9", kana: "じてんしゃ", kanji: "自転車", romaji: "jitensha", hanViet: "TỰ CHUYỂN XA", meaning: "Xe đạp", group: "1. Động từ di chuyển & Phương tiện" },
    { id: "jp5-v10", kana: "あるいて", kanji: "歩いて", romaji: "aruite", hanViet: "BỘ", meaning: "Đi bộ (KHÔNG đi kèm trợ từ で!)", group: "1. Động từ di chuyển & Phương tiện" },

    { id: "jp5-v11", kana: "ホテル", kanji: "", romaji: "hoteru", hanViet: "", meaning: "Khách sạn", group: "2. Địa điểm & Con người" },
    { id: "jp5-v12", kana: "びじゅつかん", kanji: "美術館", romaji: "bijutsukan", hanViet: "MỸ THUẬT QUÁN", meaning: "Bảo tàng mỹ thuật", group: "2. Địa điểm & Con người" },
    { id: "jp5-v13", kana: "ハロンわん", kanji: "ハロン湾", romaji: "Haron-wan", hanViet: "LOAN", meaning: "Vịnh Hạ Long", group: "2. Địa điểm & Con người" },
    { id: "jp5-v14", kana: "ホーチミンし", kanji: "ホーチミン市", romaji: "Hoochimin-shi", hanViet: "THỊ", meaning: "Thành phố Hồ Chí Minh", group: "2. Địa điểm & Con người" },
    { id: "jp5-v15", kana: "じっか", kanji: "実家", romaji: "jikka", hanViet: "THỰC GIA", meaning: "Nhà bố mẹ đẻ, quê nhà", group: "2. Địa điểm & Con người" },
    { id: "jp5-v16", kana: "はいしゃ", kanji: "歯医者", romaji: "haisha", hanViet: "XỈ Y GIẢ", meaning: "Nha sĩ, phòng khám răng", group: "2. Địa điểm & Con người" },
    { id: "jp5-v17", kana: "こうえん", kanji: "公園", romaji: "kouen", hanViet: "CÔNG VIÊN", meaning: "Công viên", group: "2. Địa điểm & Con người" },
    { id: "jp5-v18", kana: "ともだち", kanji: "友達", romaji: "tomodachi", hanViet: "HỮU ĐẠT", meaning: "Bạn, bạn bè", group: "2. Địa điểm & Con người" },
    { id: "jp5-v19", kana: "こいびと", kanji: "恋人", romaji: "koibito", hanViet: "LUYẾN NHÂN", meaning: "Người yêu", group: "2. Địa điểm & Con người" },
    { id: "jp5-v20", kana: "ひとりで", kanji: "一人で", romaji: "hitori de", hanViet: "NHẤT NHÂN", meaning: "Một mình (không dùng trợ từ と)", group: "2. Địa điểm & Con người" },
    { id: "jp5-v21", kana: "いっしょに", kanji: "一緒に", romaji: "issho ni", hanViet: "NHẤT TỰ", meaning: "Cùng nhau", group: "2. Địa điểm & Con người" },
    { id: "jp5-v22", kana: "にっき／じゅぎょう", kanji: "日記／授業", romaji: "nikki / jugyou", hanViet: "NHẬT KÝ / THỤ NGHIỆP", meaning: "Nhật ký / Giờ học, tiết học", group: "2. Địa điểm & Con người" },

    { id: "jp5-v23", kana: "せんしゅう／こんしゅう／らいしゅう", kanji: "先週／今週／来週", romaji: "senshuu / konshuu / raishuu", hanViet: "TIÊN / KIM / LAI CHU", meaning: "Tuần trước / Tuần này / Tuần sau", group: "3. Tuần, Tháng, Năm & Từ hỏi" },
    { id: "jp5-v24", kana: "せんげつ／こんげつ／らいげつ", kanji: "先月／今月／来月", romaji: "sengetsu / kongetsu / raigetsu", hanViet: "TIÊN / KIM / LAI NGUYỆT", meaning: "Tháng trước / Tháng này / Tháng sau", group: "3. Tuần, Tháng, Năm & Từ hỏi" },
    { id: "jp5-v25", kana: "きょねん／ことし／らいねん", kanji: "去年／今年／来年", romaji: "kyonen / kotoshi / rainen", hanViet: "KHỨ / KIM / LAI NIÊN", meaning: "Năm ngoái / Năm nay / Năm sau", group: "3. Tuần, Tháng, Năm & Từ hỏi" },
    { id: "jp5-v26", kana: "たんじょうび", kanji: "誕生日", romaji: "tanjoubi", hanViet: "ĐẢN SINH NHẬT", meaning: "Sinh nhật", group: "3. Tuần, Tháng, Năm & Từ hỏi" },
    { id: "jp5-v27", kana: "～ごろ", kanji: "", romaji: "-goro", hanViet: "", meaning: "Khoảng ~ (dùng sau mốc thời điểm: 10時ごろ = khoảng 10 giờ)", group: "3. Tuần, Tháng, Năm & Từ hỏi" },
    { id: "jp5-v28", kana: "いつ", kanji: "", romaji: "itsu", hanViet: "", meaning: "Bao giờ, khi nào (KHÔNG thêm に sau いつ)", group: "3. Tuần, Tháng, Năm & Từ hỏi" },
    { id: "jp5-v29", kana: "なんねん／なんがつ／なんにち", kanji: "何年／何月／何日", romaji: "nannen / nangatsu / nannichi", hanViet: "HÀ NIÊN / NGUYỆT / NHẬT", meaning: "Năm bao nhiêu / Tháng mấy / Ngày mấy", group: "3. Tuần, Tháng, Năm & Từ hỏi" },

    { id: "jp5-v30", kana: "ついたち", kanji: "一日", romaji: "tsuitachi", hanViet: "NHẤT NHẬT", meaning: "Ngày mồng 1", group: "4. Các ngày đặc biệt trong tháng" },
    { id: "jp5-v31", kana: "ふつか", kanji: "二日", romaji: "futsuka", hanViet: "NHỊ NHẬT", meaning: "Ngày mồng 2 (hoặc 2 ngày)", group: "4. Các ngày đặc biệt trong tháng" },
    { id: "jp5-v32", kana: "みっか", kanji: "三日", romaji: "mikka", hanViet: "TAM NHẬT", meaning: "Ngày mồng 3 (hoặc 3 ngày)", group: "4. Các ngày đặc biệt trong tháng" },
    { id: "jp5-v33", kana: "よっか", kanji: "四日", romaji: "yokka", hanViet: "TỨ NHẬT", meaning: "Ngày mồng 4 (hoặc 4 ngày)", group: "4. Các ngày đặc biệt trong tháng" },
    { id: "jp5-v34", kana: "いつか", kanji: "五日", romaji: "itsuka", hanViet: "NGŨ NHẬT", meaning: "Ngày mồng 5 (hoặc 5 ngày)", group: "4. Các ngày đặc biệt trong tháng" },
    { id: "jp5-v35", kana: "むいか", kanji: "六日", romaji: "muika", hanViet: "LỤC NHẬT", meaning: "Ngày mồng 6 (hoặc 6 ngày)", group: "4. Các ngày đặc biệt trong tháng" },
    { id: "jp5-v36", kana: "なのか", kanji: "七日", romaji: "nanoka", hanViet: "THẤT NHẬT", meaning: "Ngày mồng 7 (hoặc 7 ngày)", group: "4. Các ngày đặc biệt trong tháng" },
    { id: "jp5-v37", kana: "ようか", kanji: "八日", romaji: "youka", hanViet: "BÁT NHẬT", meaning: "Ngày mồng 8 (hoặc 8 ngày)", group: "4. Các ngày đặc biệt trong tháng" },
    { id: "jp5-v38", kana: "ここのか", kanji: "九日", romaji: "kokonoka", hanViet: "CỬU NHẬT", meaning: "Ngày mồng 9 (hoặc 9 ngày)", group: "4. Các ngày đặc biệt trong tháng" },
    { id: "jp5-v39", kana: "とおか", kanji: "十日", romaji: "tooka", hanViet: "THẬP NHẬT", meaning: "Ngày mồng 10 (hoặc 10 ngày)", group: "4. Các ngày đặc biệt trong tháng" },
    { id: "jp5-v40", kana: "じゅうよっか／はつか／にじゅうよっか", kanji: "十四日／二十日／二十四日", romaji: "juuyokka / hatsuka / nijuuyokka", hanViet: "THẬP TỨ / NHỊ THẬP / NHỊ THẬP TỨ NHẬT", meaning: "Ngày 14 / Ngày 20 (はつか) / Ngày 24", group: "4. Các ngày đặc biệt trong tháng" },

    { id: "jp5-v41", kana: "しょうがっこう／しょうがくせい", kanji: "小学校／小学生", romaji: "shougakkou / shougakusei", hanViet: "TIỂU HỌC HIỆU / SINH", meaning: "Trường tiểu học / Học sinh tiểu học", group: "5. Văn hóa: Hệ thống trường học (学校)" },
    { id: "jp5-v42", kana: "ちゅうがっこう／ちゅうがくせい", kanji: "中学校／中学生", romaji: "chuugakkou / chuugakusei", hanViet: "TRUNG HỌC HIỆU / SINH", meaning: "Trường THCS (cấp 2) / Học sinh cấp 2", group: "5. Văn hóa: Hệ thống trường học (学校)" },
    { id: "jp5-v43", kana: "こうこう／こうこうせい", kanji: "高校／高校生", romaji: "koukou / koukousei", hanViet: "CAO HIỆU / SINH", meaning: "Trường THPT (cấp 3) / Học sinh cấp 3", group: "5. Văn hóa: Hệ thống trường học (学校)" },
    { id: "jp5-v44", kana: "だいがくいん／がくせいしょう", kanji: "大学院／学生証", romaji: "daigakuin / gakuseishou", hanViet: "ĐẠI HỌC VIỆN / HỌC SINH CHỨNG", meaning: "Cao học / Thẻ học sinh, thẻ sinh viên", group: "5. Văn hóa: Hệ thống trường học (学校)" }
  ],
  grammar: [
    {
      id: "jp5-g1",
      pattern: "N は ～年 ～月 ～日 です ／ いつですか",
      title: "1. Cách nói Ngày, Tháng, Năm & Từ để hỏi いつ",
      explain: "Thứ tự thời gian trong tiếng Nhật luôn đi từ LỚN đến NHỎ: Năm (年 - ねん) → Tháng (月 - がつ) → Ngày (日 - にち／か) → Thứ (曜日). Để hỏi thời gian nói chung (khi nào, bao giờ), dùng「いつですか」(hoặc hỏi cụ thể「何月何日ですか」).",
      notes: [
        "3 tháng đọc ĐẶC BIỆT: Tháng 4 = しがつ (không đọc よんがつ), Tháng 7 = しちがつ, Tháng 9 = くがつ.",
        "Ngày mồng 1 đến mồng 10 dùng âm thuần Nhật (ついたち, ふつか, みっか, よっか, いつか, むいか, なのか, ようか, ここのか, とおか) và nhớ 3 mốc đặc biệt: 14日 (じゅうよっか), 20日 (はつか), 24日 (にじゅうよっか)."
      ],
      examples: [
        { jp: "わたしの 誕生日は 六月四日です。", reading: "わたしの たんじょうびは ろくがつよっかです。", romaji: "Watashi no tanjoubi wa rokugatsu yokka desu.", vi: "Sinh nhật của tôi là ngày mồng 4 tháng 6." },
        { jp: "おばあさんの 誕生日は いつですか。— 二月十三日です。", reading: "おばあさんの たんじょうびは いつですか。— にがつじゅうさんにちです。", romaji: "Obaasan no tanjoubi wa itsu desu ka. — Nigatsu juusannichi desu.", vi: "Sinh nhật của bà là khi nào? — Là ngày 13 tháng 2." }
      ]
    },
    {
      id: "jp5-g2",
      pattern: "Địa điểm へ（に） 行きます ／ 来ます ／ 帰ります",
      title: "2.1. Đi đến đâu / Đến đâu / Trở về đâu",
      explain: "Trợ từ「へ」(luôn đọc là 'e') hoặc「に」đặt sau danh từ chỉ địa điểm để chỉ hướng/đích đến của 3 động từ di chuyển: 行きます (đi tới nơi khác), 来ます (đến chỗ người nói đang ở), 帰ります (trở về nhà, quê hương, đất nước mình).",
      notes: [
        "Chữ「へ」khi làm trợ từ ngữ pháp luôn đọc là 'e'.",
        "Từ để hỏi điểm đến:「どこへ 行きますか」."
      ],
      examples: [
        { jp: "明日、スーパーへ 行きます。", reading: "あした、スーパーへ いきます。", romaji: "Ashita, suupaa e ikimasu.", vi: "Ngày mai tôi sẽ đi siêu thị." },
        { jp: "先月、日本へ 来ました。", reading: "せんげつ、にほんへ きました。", romaji: "Sengetsu, Nihon e kimashita.", vi: "Tháng trước tôi đã đến Nhật Bản (người nói hiện đang ở Nhật)." },
        { jp: "十時ごろ 歯医者に 行きます。", reading: "じゅうじごろ はいしゃに いきます。", romaji: "Juuji-goro haisha ni ikimasu.", vi: "Khoảng 10 giờ tôi sẽ đi đến nha sĩ." }
      ]
    },
    {
      id: "jp5-g3",
      pattern: "どこ（へ）も 行きません ／ 行きませんでした",
      title: "2.2. Phủ định toàn bộ điểm đến (Không đi đâu cả)",
      explain: "Khi kết hợp từ để hỏi「どこ」+「（へ）も」+ động từ ở thể PHỦ ĐỊNH (行きません／行きませんでした), câu mang nghĩa phủ định tuyệt đối: 'không đi đâu cả'.",
      notes: [
        "Trợ từ「へ」có thể giữ lại thành「どこへも」hoặc lược bỏ thành「どこも」, nhưng vế đuôi BẮT BUỘC phải là phủ định!"
      ],
      examples: [
        { jp: "明日、どこへ 行きますか。— どこ（へ）も 行きません。", reading: "あした、どこへ いきますか。— どこへも いきません。", romaji: "Ashita, doko e ikimasu ka. — Doko e mo ikimasen.", vi: "Ngày mai bạn đi đâu? — Tôi không đi đâu cả." },
        { jp: "先週の日曜日、彼は どこへも 行きませんでした。", reading: "せんしゅうのにちようび、かれは どこへも いきませんでした。", romaji: "Senshuu no nichiyoubi, kare wa doko e mo ikimasen deshita.", vi: "Chủ nhật tuần trước, anh ấy đã không đi đâu cả." }
      ]
    },
    {
      id: "jp5-g4",
      pattern: "N（Phương tiện giao thông）で 行きます ／ 来ます ／ 帰ります",
      title: "3. Trợ từ「で」chỉ phương tiện đi lại (Đi bằng gì?)",
      explain: "Đặt trợ từ「で」sau danh từ phương tiện (バイク, バス, 電車, 飛行機...) để chỉ cách thức/phương tiện di chuyển. Câu hỏi:「何（なに）で 行きますか」(Đi bằng phương tiện gì?).",
      notes: [
        "NGOẠI LỆ CỰC QUAN TRỌNG: Khi đi bộ, dùng trực tiếp「歩いて」(あるいて) mà KHÔNG có trợ từ「で」! (Ví dụ: 歩いて学校へ行きます)."
      ],
      examples: [
        { jp: "何で 東京へ 来ましたか。— 飛行機で 来ました。", reading: "なにで とうきょうへ きましたか。— ひこうきで きました。", romaji: "Nani de Toukyou e kimashita ka. — Hikouki de kimashita.", vi: "Bạn đã đến Tokyo bằng phương tiện gì? — Tôi đến bằng máy bay." },
        { jp: "歩いて 日本語の森へ 来ました。", reading: "あるいて にほんごのもりへ きました。", romaji: "Aruite Nihongo no Mori e kimashita.", vi: "Tôi đã đi bộ đến trung tâm Nihongo no Mori." }
      ]
    },
    {
      id: "jp5-g5",
      pattern: "N（Người）と Vます ／ 一人で Vます",
      title: "4. Trợ từ「と」chỉ người cùng thực hiện hành động (Làm gì cùng ai?)",
      explain: "Đặt trợ từ「と」sau danh từ chỉ người (家族, 友達, 彼女, 恋人...) để diễn tả làm hành động đó CÙNG VỚI người ấy. Câu hỏi:「だれと 行きますか」(Đi cùng với ai?).",
      notes: [
        "Nếu đi MỘT MÌNH, dùng cụm cố định「一人で」(ひとりで), tuyệt đối KHÔNG thêm trợ từ「と」."
      ],
      examples: [
        { jp: "だれと 日本へ 行きますか。— 家族と 行きます。", reading: "だれと にほんへ 行きますか。— かぞくと いきます。", romaji: "Dare to Nihon e ikimasu ka. — Kazoku to ikimasu.", vi: "Bạn đi Nhật cùng với ai? — Tôi đi cùng gia đình." },
        { jp: "毎日、友達と 学校へ 歩いて行きます。", reading: "まいにち、ともだちと がっこうへ あるいていきます。", romaji: "Mainichi, tomodachi to gakkou e aruite ikimasu.", vi: "Hàng ngày tôi đi bộ tới trường cùng bạn bè." },
        { jp: "一人で 実家へ 帰ります。", reading: "ひとりで じっかへ かえります。", romaji: "Hitori de jikka e kaerimasu.", vi: "Tôi về quê một mình." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại Bài 05: Kế hoạch về Nhật & Ngày sinh nhật",
    contextVi: "Thầy Shimakawa và thầy Miyamoto hỏi thăm nhau về kế hoạch về Nhật và ngày sinh nhật của nhau (trích Hội thoại 5 Dũng Mori).",
    lines: [
      {
        speaker: "しまかわ",
        jp: "みやもと先生、今年は 日本へ 帰りますか。",
        reading: "みやもとせんせい、ことしは にほんへ かえりますか。",
        romaji: "Miyamoto-sensei, kotoshi wa Nihon e kaerimasu ka.",
        vi: "Thầy Miyamoto ơi, năm nay thầy có về Nhật không?"
      },
      {
        speaker: "みやもと",
        jp: "いいえ、今年は 帰りません。しまかわ先生は？",
        reading: "いいえ、ことしは かえりません。しまかわせんせいは？",
        romaji: "Iie, kotoshi wa kaerimasen. Shimakawa-sensei wa?",
        vi: "Không, năm nay tôi không về. Còn thầy Shimakawa thì sao?"
      },
      {
        speaker: "しまかわ",
        jp: "わたしは 来月 飛行機で 帰ります。",
        reading: "わたしは らいげつ ひこうきで かえります。",
        romaji: "Watashi wa raigetsu hikouki de kaerimasu.",
        vi: "Tháng sau tôi sẽ về bằng máy bay."
      },
      {
        speaker: "みやもと",
        jp: "一人で 帰りますか。",
        reading: "ひとりで かえりますか。",
        romaji: "Hitori de kaerimasu ka.",
        vi: "Thầy về một mình à?"
      },
      {
        speaker: "しまかわ",
        jp: "いいえ、ベトナム人の 友達と 帰ります。ところで、先生の 誕生日は いつですか。",
        reading: "いいえ、ベトナムじんの ともだちと かえります。ところで、せんせいの たんじょうびは いつですか。",
        romaji: "Iie, Betonamu-jin no tomodachi to kaerimasu. Tokorode, sensei no tanjoubi wa itsu desu ka.",
        vi: "Không, tôi về cùng người bạn Việt Nam. Nhân tiện, sinh nhật của thầy là khi nào vậy?"
      },
      {
        speaker: "みやもと",
        jp: "六月十日です。しまかわ先生は 三月四日ですね。ズン先生の 誕生日も 三月ですよ！",
        reading: "ろくがつとおかです。しまかわせんせいは さんがつよっかですね。ズンせんせいの たんじょうびも さんがつですよ！",
        romaji: "Rokugatsu tooka desu. Shimakawa-sensei wa sangatsu yokka desu ne. Zun-sensei no tanjoubi mo sangatsu desu yo!",
        vi: "Là ngày mồng 10 tháng 6. Còn thầy Shimakawa là mồng 4 tháng 3 nhỉ. Sinh nhật của thầy Dũng cũng vào tháng 3 đấy!"
      }
    ]
  },
  drills: [
    {
      id: "jp5-d1",
      viPrompt: "Khoảng 10 giờ tôi sẽ đi đến nha sĩ. (歯医者)",
      hint: "１０じごろ + Địa điểm + に（／へ）いきます",
      jpAnswer: "10時ごろ歯医者に行きます。",
      readingAnswer: "じゅうじごろはいしゃにいきます。",
      romajiAnswer: "Juuji-goro haisha ni ikimasu.",
      acceptedAnswers: [
        "10時ごろ歯医者に行きます",
        "１０時ごろ歯医者に行きます",
        "10時ごろ歯医者へ行きます",
        "１０時ごろ歯医者へ行きます",
        "じゅうじごろはいしゃにいきます",
        "じゅうじごろはいしゃへいきます",
        "10じごろはいしゃにいきます",
        "juuji-goro haisha ni ikimasu",
        "juujigoro haisha e ikimasu"
      ],
      explain: "「～ごろ」(khoảng ~) gắn sau mốc giờ「10時」(khi đã có ごろ có thể lược bỏ に). Đích đến「歯医者」(nha sĩ) đi với trợ từ「に」hoặc「へ」+「行きます」."
    },
    {
      id: "jp5-d2",
      viPrompt: "Sinh nhật của bà là ngày 13 tháng 2. (誕生日)",
      hint: "おばあさんの たんじょうびは ２がつ１３にちです。",
      jpAnswer: "おばあさんの誕生日は2月13日です。",
      readingAnswer: "おばあさんのたんじょうびはにがつじゅうさんにちです。",
      romajiAnswer: "Obaasan no tanjoubi wa nigatsu juusannichi desu.",
      acceptedAnswers: [
        "おばあさんの誕生日は2月13日です",
        "おばあさんの誕生日は２月１３日です",
        "おばあさんの誕生日は２月１３日",
        "おばあさんのたんじょうびはにがつじゅうさんにちです",
        "おばあさんのたんじょうびは2がつ13にちです",
        "obaasan no tanjoubi wa nigatsu juusannichi desu"
      ],
      explain: "Trật tự tiếng Nhật nói Tháng trước Ngày sau:「2月13日」(にがつ じゅうさんにち). Nhớ「おばあさん」có trường âm あ (bà)."
    },
    {
      id: "jp5-d3",
      viPrompt: "Tối hôm qua, cô ấy đã đi khách sạn với người yêu. (恋人)",
      hint: "きのうのばん かのじょは こいびとと ホテルへ いきました。",
      jpAnswer: "昨日の晩、彼女は恋人とホテルへ行きました。",
      readingAnswer: "きのうのばん、かのじょはこいびととホテルへいきました。",
      romajiAnswer: "Kinou no ban, kanojo wa koibito to hoteru e ikimashita.",
      acceptedAnswers: [
        "昨日の晩、彼女は恋人とホテルへ行きました",
        "昨日の晩 彼女は恋人とホテルへ行きました",
        "昨日の晩彼女は恋人とホテルへ行きました",
        "昨日の晩、彼女は恋人とホテルに行きました",
        "きのうのばん、かのじょはこいびととホテルへいきました",
        "きのうのばんかのじょはこいびととホテルへいきました",
        "kinou no ban, kanojo wa koibito to hoteru e ikimashita"
      ],
      explain: "Đi cùng ai dùng「恋人と」, tới địa điểm nào dùng「ホテルへ」, và vì có「昨日の晩」(tối qua) nên chia quá khứ「行きました」."
    },
    {
      id: "jp5-d4",
      viPrompt: "Tôi đi bộ tới trường cùng bạn bè mỗi ngày. (歩いて)",
      hint: "まいにち ともだちと がっこうへ あるいて いきます。",
      jpAnswer: "毎日、友達と学校へ歩いて行きます。",
      readingAnswer: "まいにち、ともだちとがっこうへあるいていきます。",
      romajiAnswer: "Mainichi, tomodachi to gakkou e aruite ikimasu.",
      acceptedAnswers: [
        "毎日、友達と学校へ歩いて行きます",
        "毎日 友達と 学校へ 歩いて行きます",
        "毎日友達と学校へ歩いて行きます",
        "毎日、友達と歩いて学校へ行きます",
        "毎日、友達と学校に歩いて行きます",
        "まいにち、ともだちとがっこうへあるいていきます",
        "まいにちともだちとがっこうへあるいていきます",
        "mainichi, tomodachi to gakkou e aruite ikimasu"
      ],
      explain: "Đi cùng bạn bè:「友達と」, hướng tới trường:「学校へ」, đi bộ:「歩いて」(tuyệt đối KHÔNG có で sau 歩いて) +「行きます」."
    },
    {
      id: "jp5-d5",
      viPrompt: "Chủ nhật tuần trước, anh ấy đã không đi đâu cả. (どこへも)",
      hint: "せんしゅうのにちようび かれは どこへも いきませんでした。",
      jpAnswer: "先週の日曜日、彼はどこへも行きませんでした。",
      readingAnswer: "せんしゅうのにちようび、かれはどこへもいきませんでした。",
      romajiAnswer: "Senshuu no nichiyoubi, kare wa doko e mo ikimasen deshita.",
      acceptedAnswers: [
        "先週の日曜日、彼はどこへも行きませんでした",
        "先週の日曜日 かれはどこへも行きませんでした",
        "先週の日曜日、かれはどこへも行きませんでした",
        "先週の日曜日は彼はどこへも行きませんでした",
        "せんしゅうのにちようび、かれはどこへもいきませんでした",
        "せんしゅうのにちようびかれはどこへもいきませんでした",
        "senshuu no nichiyoubi, kare wa doko e mo ikimasen deshita"
      ],
      explain: "「先週の日曜日」(Chủ nhật tuần trước) là quá khứ nên mẫu phủ định toàn bộ điểm đến phải chia ở quá khứ phủ định:「どこへも行きませんでした」."
    }
  ],
  quiz: [
    {
      id: "jp5-q1",
      q: "Câu 1: 明日、家族と ハロン湾（ ＿ ）行きます。",
      options: ["A. を", "B. で", "C. へ", "D. と"],
      correct: 2,
      explain: "Trợ từ「へ」(đọc là e) đặt sau địa điểm「ハロン湾」chỉ đích đến của động từ di chuyển「行きます」."
    },
    {
      id: "jp5-q2",
      q: "Câu 2: 毎日、バイク（ ＿ ）会社へ 行きます。",
      options: ["A. で", "B. に", "C. へ", "D. と"],
      correct: 0,
      explain: "Trợ từ「で」đặt sau phương tiện giao thông「バイク」để chỉ 'đi bằng xe máy'."
    },
    {
      id: "jp5-q3",
      q: "Câu 3: 家が 近いですから、（ ＿ ）学校へ 行きます。",
      options: [
        "A. 歩いてで",
        "B. 歩いて",
        "C. 歩いてに",
        "D. 歩くで"
      ],
      correct: 1,
      explain: "Ngoại lệ quan trọng: 'đi bộ' dùng「歩いて」(あるいて) đứng một mình, KHÔNG thêm trợ từ「で」."
    },
    {
      id: "jp5-q4",
      q: "Câu 4: 先月、（ ＿ ）日本へ 来ましたか。— 一人で 来ました。",
      options: ["A. なにで", "B. だれと", "C. いつ", "D. どこへ"],
      correct: 1,
      explain: "Câu trả lời là「一人で来ました」(đến một mình) → câu hỏi là 'đến cùng với ai?':「だれと来ましたか」."
    },
    {
      id: "jp5-q5",
      q: "Câu 5: 昨日の日曜日、どこへ 行きましたか。— どこへも（ ＿ ）。",
      options: [
        "A. 行きました",
        "B. 行きます",
        "C. 行きません",
        "D. 行きませんでした"
      ],
      correct: 3,
      explain: "「どこへも」bắt buộc đi với phủ định, và câu hỏi ở quá khứ「昨日の日曜日...行きましたか」nên đáp án là「行きませんでした」."
    },
    {
      id: "jp5-q6",
      q: "Câu 6: Cách đọc ĐÚNG của ngày「4月20日」là:",
      options: [
        "A. よんがつ にじゅうにち",
        "B. しがつ にじゅうにち",
        "C. しがつ はつか",
        "D. よんがつ はつか"
      ],
      correct: 2,
      explain: "Tháng 4 bắt buộc đọc là「しがつ」và ngày 20 đọc đặc biệt là「はつか」."
    },
    {
      id: "jp5-q7",
      q: "Câu 7: Cách đọc đúng của ngày mồng 4「四日」và mồng 8「八日」lần lượt là:",
      options: [
        "A. よっか ・ ようか",
        "B. ようか ・ よっか",
        "C. よんにち ・ はちにち",
        "D. ふつか ・ むいか"
      ],
      correct: 0,
      explain: "Hai ngày rất dễ nhầm: mồng 4 (四日) có âm ngắt「よっか」, còn mồng 8 (八日) có trường âm「ようか」."
    },
    {
      id: "jp5-q8",
      q: "Câu 8: 日本へは（ ＿ ）行きますか。— 来月の 三日に 行きます。",
      options: ["A. いつに", "B. いつ", "C. なんじ", "D. どこ"],
      correct: 1,
      explain: "Từ để hỏi thời gian「いつ」(khi nào, bao giờ) đứng độc lập, KHÔNG thêm trợ từ「に」phía sau."
    },
    {
      id: "jp5-q9",
      q: "Câu 9: Chữ Hán「自転車」và「電車」lần lượt có nghĩa là:",
      options: [
        "A. Xe đạp và Tàu điện",
        "B. Ô tô và Tàu điện",
        "C. Tàu điện và Xe máy",
        "D. Máy bay và Tàu thủy"
      ],
      correct: 0,
      explain: "自転車 (じてんしゃ - TỰ CHUYỂN XA) = xe đạp; 電車 (でんしゃ - ĐIỆN XA) = tàu điện."
    },
    {
      id: "jp5-q10",
      q: "Câu 10: Trong phần Văn hóa Bài 5 (学校), từ「高校生」(こうこうせい) chỉ đối tượng nào?",
      options: [
        "A. Học sinh tiểu học",
        "B. Học sinh cấp 2 (THCS)",
        "C. Học sinh cấp 3 (THPT)",
        "D. Học viên cao học"
      ],
      correct: 2,
      explain: "高校 (こうこう) là trường cấp 3 (THPT) → 高校生 (こうこうせい) là học sinh cấp 3."
    }
  ]
});
