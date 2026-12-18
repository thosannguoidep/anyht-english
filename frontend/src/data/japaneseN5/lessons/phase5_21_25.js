// Phase 5 (Lessons 21 - 25) — Dũng Mori JLPT N5 Curriculum
// Chặng 5: Nêu Quan Điểm, Mệnh Đề Định Ngữ, Khi とき, Cho Nhận Ân Huệ & Giả Định たら

window.registerJpLesson({
  lesson: 21,
  phaseId: "jp_p5",
  title: "Bài 21: Tôi cũng nghĩ thế! (Nêu ý kiến & Trích dẫn)",
  summary: "Làm chủ cách nêu quan điểm và suy đoán với ～と思います, trích dẫn lời nói trực tiếp/gián tiếp với ～と言います／言いました, xác nhận sự đồng tình ～でしょう？, thông báo sự kiện diễn ra tại địa điểm ～で～があります và nhóm từ cảm thán tự nhiên của người Nhật.",
  videos: [
    "Bản sao của 2 Từ vựng.mp4_2.mp4",
    "Bản sao của 3 Ngữ pháp.mp4_2_2.mp4",
    "Bản sao của 4 Nâng cao Mina bài 21.MP4_2.mp4",
    "Bản sao của 5 Hội thoại.mp4_2.mp4",
    "Bản sao của 6 Nghe hiểu.mp4_2.mp4",
    "Bản sao của 7 Đọc hiểu.mp4_2.mp4"
  ],
  vocab: [
    { id: "jp21-v1", kana: "おもいます", kanji: "思います", romaji: "omoimasu", hanViet: "TƯ", meaning: "Nghĩ, cho rằng (Nhóm I)", group: "Động từ" },
    { id: "jp21-v2", kana: "いいます", kanji: "言います", romaji: "iimasu", hanViet: "NGÔN", meaning: "Nói, bảo (Nhóm I)", group: "Động từ" },
    { id: "jp21-v3", kana: "かちます", kanji: "勝ちます", romaji: "kachimasu", hanViet: "THẮNG", meaning: "Thắng, chiến thắng (Nhóm I)", group: "Động từ" },
    { id: "jp21-v4", kana: "まけます", kanji: "負けます", romaji: "makemasu", hanViet: "PHỤ", meaning: "Thua, thất bại (Nhóm II)", group: "Động từ" },
    { id: "jp21-v5", kana: "たります", kanji: "足ります", romaji: "tarimasu", hanViet: "TÚC", meaning: "Đủ (Nhóm II)", group: "Động từ" },
    { id: "jp21-v6", kana: "やくにたちます", kanji: "役に立ちます", romaji: "yaku ni tachimasu", hanViet: "DỊCH LẬP", meaning: "Giúp ích, có ích (Nhóm I)", group: "Động từ" },
    { id: "jp21-v7", kana: "あります", kanji: "あります", romaji: "arimasu", hanViet: "", meaning: "Được tổ chức, diễn ra (lễ hội, sự kiện, trận đấu) (Nhóm I)", group: "Động từ" },
    { id: "jp21-v8", kana: "むすこ", kanji: "息子", romaji: "musuko", hanViet: "TỨC TỬ", meaning: "Con trai (của mình)", group: "Gia đình & Đời sống" },
    { id: "jp21-v9", kana: "むすめ", kanji: "娘", romaji: "musume", hanViet: "NƯƠNG", meaning: "Con gái (của mình)", group: "Gia đình & Đời sống" },
    { id: "jp21-v10", kana: "くも", kanji: "雲", romaji: "kumo", hanViet: "VÂN", meaning: "Đám mây", group: "Tự nhiên & Sự kiện" },
    { id: "jp21-v11", kana: "じしん", kanji: "地震", romaji: "jishin", hanViet: "ĐỊA CHẤN", meaning: "Động đất", group: "Tự nhiên & Sự kiện" },
    { id: "jp21-v12", kana: "しあい", kanji: "試合", romaji: "shiai", hanViet: "THÍ HỢP", meaning: "Trận đấu, cuộc thi đấu", group: "Tự nhiên & Sự kiện" },
    { id: "jp21-v13", kana: "おまつり", kanji: "お祭り", romaji: "omatsuri", hanViet: "TẾ", meaning: "Lễ hội", group: "Tự nhiên & Sự kiện" },
    { id: "jp21-v14", kana: "こうつう", kanji: "交通", romaji: "koutsuu", hanViet: "GIAO THÔNG", meaning: "Giao thông, đi lại", group: "Xã hội & Chủ đề" },
    { id: "jp21-v15", kana: "おはなし", kanji: "お話", romaji: "ohanashi", hanViet: "THOẠI", meaning: "Câu chuyện, bài nói chuyện", group: "Xã hội & Chủ đề" },
    { id: "jp21-v16", kana: "ゆうしょく", kanji: "夕食", romaji: "yuushoku", hanViet: "TỊCH THỰC", meaning: "Cơm chiều, bữa tối", group: "Gia đình & Đời sống" },
    { id: "jp21-v17", kana: "せいじ", kanji: "政治", romaji: "seiji", hanViet: "CHÍNH TRỊ", meaning: "Chính trị", group: "Xã hội & Chủ đề" },
    { id: "jp21-v18", kana: "いけん", kanji: "意見", romaji: "iken", hanViet: "Ý KIẾN", meaning: "Ý kiến, quan điểm", group: "Xã hội & Chủ đề" },
    { id: "jp21-v19", kana: "とうろく", kanji: "登録", romaji: "touroku", hanViet: "ĐĂNG LỤC", meaning: "Đăng ký", group: "Xã hội & Chủ đề" },
    { id: "jp21-v20", kana: "ふべん", kanji: "不便", romaji: "fuben", hanViet: "BẤT TIỆN", meaning: "Bất tiện (Tính từ な)", group: "Tính từ" },
    { id: "jp21-v21", kana: "だいじょうぶ", kanji: "大丈夫", romaji: "daijoubu", hanViet: "ĐẠI TRƯỢNG PHU", meaning: "Không sao, ổn, không vấn đề gì (Tính từ な)", group: "Tính từ" },
    { id: "jp21-v22", kana: "しかたがありません", kanji: "仕方がありません", romaji: "shikata ga arimasen", hanViet: "SĨ PHƯƠNG", meaning: "Đành chịu, không còn cách nào khác", group: "Cụm từ & Phó từ" },
    { id: "jp21-v23", kana: "さいきん", kanji: "最近", romaji: "saikin", hanViet: "TỐI CẬN", meaning: "Gần đây, dạo này", group: "Cụm từ & Phó từ" },
    { id: "jp21-v24", kana: "たぶん", kanji: "たぶん", romaji: "tabun", hanViet: "ĐA PHÂN", meaning: "Chắc, có lẽ (thường đi với と思います / でしょう)", group: "Cụm từ & Phó từ" },
    { id: "jp21-v25", kana: "きっと", kanji: "きっと", romaji: "kitto", hanViet: "", meaning: "Chắc chắn, nhất định", group: "Cụm từ & Phó từ" },
    { id: "jp21-v26", kana: "ほんとうに", kanji: "本当に", romaji: "hontou ni", hanViet: "BẢN ĐƯƠNG", meaning: "Thật sự, quả thật", group: "Cụm từ & Phó từ" },
    { id: "jp21-v27", kana: "そんなに", kanji: "そんなに", romaji: "sonna ni", hanViet: "", meaning: "(Không) ~ lắm, (không) ~ đến thế (đi với phủ định)", group: "Cụm từ & Phó từ" },
    { id: "jp21-v28", kana: "～について", kanji: "～について", romaji: "~ni tsuite", hanViet: "", meaning: "Về ~ (chủ đề suy nghĩ, bàn luận)", group: "Cụm từ & Phó từ" },
    { id: "jp21-v29", kana: "かんたんし", kanji: "感嘆詞", romaji: "kantanshi", hanViet: "CẢM THÁN TỪ", meaning: "Từ cảm thán (Văn hóa Bài 21)", group: "Văn hóa - Từ cảm thán" },
    { id: "jp21-v30", kana: "えっ、ほんとう？", kanji: "えっ、本当？", romaji: "e', hontou?", hanViet: "BẢN ĐƯƠNG", meaning: "Hả, thật á?! (bày tỏ ngạc nhiên)", group: "Văn hóa - Từ cảm thán" },
    { id: "jp21-v31", kana: "あのう", kanji: "あのう", romaji: "anou", hanViet: "", meaning: "Anh/chị ơi; Chuyện là... (gọi người ở gần hoặc mở lời ngập ngừng)", group: "Văn hóa - Từ cảm thán" },
    { id: "jp21-v32", kana: "ほら", kanji: "ほら", romaji: "hora", hanViet: "", meaning: "Đấy, đó, nhìn kìa! (đã bảo rồi mà...)", group: "Văn hóa - Từ cảm thán" },
    { id: "jp21-v33", kana: "えーと", kanji: "えーと", romaji: "eeto", hanViet: "", meaning: "À... thì... / Để xem nào... (ngập ngừng khi suy nghĩ)", group: "Văn hóa - Từ cảm thán" },
    { id: "jp21-v34", kana: "よし！", kanji: "よし！", romaji: "yoshi!", hanViet: "", meaning: "Được rồi! Quyết thế nhé! (khi quyết tâm làm việc gì)", group: "Văn hóa - Từ cảm thán" },
    { id: "jp21-v35", kana: "あっ、どうしよう", kanji: "あっ、どうしよう", romaji: "a', dou shiyou", hanViet: "", meaning: "Á, chết rồi, làm thế nào bây giờ?", group: "Văn hóa - Từ cảm thán" }
  ],
  grammar: [
    {
      id: "jp21-g1",
      pattern: "Thể thông thường (普通形) + と思います",
      title: "1. Nêu ý kiến, nhận xét và phán đoán: Tôi thấy / Tôi nghĩ là...",
      explain: "Đặt câu ở Thể thông thường (Vる / Vた / Vない / Vたい; Tính từ い giữ nguyên い; Tính từ な và Danh từ thêm だ) trước trợ từ trích dẫn と + 思います để diễn đạt suy đoán hoặc ý kiến cá nhân.",
      notes: [
        "Tính từ な và Danh từ ở hiện tại khẳng định BẮT BUỘC có だ trước と (VD: 便利だと思います、日本人だと思います).",
        "Khi phủ định ý kiến ('Tôi nghĩ là KHÔNG...'), ưu tiên chia phủ định ở mệnh đề bên trong trước と (VD: あまり勉強しないと思います).",
        "Khi hỏi ý kiến về một chủ đề N: N について どう思いますか (Bạn nghĩ sao về N?). Để đồng tình: わたしもそう思います (Tôi cũng nghĩ thế!)."
      ],
      examples: [
        {
          jp: "日本人はよく働くと思います。",
          reading: "にほんじんはよくはたらくとおもいます。",
          romaji: "Nihonjin wa yoku hataraku to omoimasu.",
          vi: "Tôi nghĩ người Nhật làm việc rất chăm chỉ."
        },
        {
          jp: "コンピューターは役に立つと思います。",
          reading: "コンピューターはやくにたつとおもいます。",
          romaji: "Konpyuutaa wa yaku ni tatsu to omoimasu.",
          vi: "Tôi nghĩ máy vi tính rất hữu ích."
        },
        {
          jp: "あした、雨が降ると思います。黒い雲がありますから。",
          reading: "あした、あめがふるとおもいます。くろいくもがありますから。",
          romaji: "Ashita, ame ga furu to omoimasu. Kuroi kumo ga arimasu kara.",
          vi: "Tôi nghĩ ngày mai trời sẽ mưa, vì có đám mây đen."
        }
      ]
    },
    {
      id: "jp21-g2",
      pattern: "「Câu trực tiếp」／ Thể thông thường + と言います（言いました）",
      title: "2. Trích dẫn lời nói trực tiếp & gián tiếp: Nói là / Đã bảo rằng...",
      explain: "Dùng để thuật lại nguyên văn câu nói (đặt trong dấu ngoặc「 」) hoặc thuật lại gián tiếp nội dung ai đó đã nói (đưa câu về Thể thông thường trước と). Người nghe lời nói đó được đánh dấu bằng trợ từ に.",
      notes: [
        "Trích dẫn trực tiếp: giữ nguyên câu gốc trong ngoặc vuông「...」+ と言います (thói quen/quy tắc chào hỏi) hoặc と言いました (lời đã nói).",
        "Trích dẫn gián tiếp: đổi mệnh đề sang Thể thông thường + と言いました (VD: 先生は水曜日は休みだと言いました).",
        "Câu hỏi: ～は何と言いますか／言いましたか (Nói là gì / Đã nói gì thế?)."
      ],
      examples: [
        {
          jp: "ご飯を食べる前に「いただきます」と言います。",
          reading: "ごはんをたべるまえに「いただきます」といいます。",
          romaji: "Gohan o taberu mae ni 'Itadakimasu' to iimasu.",
          vi: "Trước khi ăn cơm thì nói là 'Itadakimasu'."
        },
        {
          jp: "息子は母に夕食を食べないと言いました。",
          reading: "むすこはははにゆうしょくをたべないといいました。",
          romaji: "Musuko wa haha ni yuushoku o tabenai to iimashita.",
          vi: "Con trai đã nói với mẹ là không ăn cơm tối."
        },
        {
          jp: "先生は水曜日は休みだと言いました。",
          reading: "せんせいはすいようびはやすみだといいました。",
          romaji: "Sensei wa suiyoubi wa yasumi da to iimashita.",
          vi: "Thầy giáo đã thông báo là thứ Tư được nghỉ."
        }
      ]
    },
    {
      id: "jp21-g3",
      pattern: "Thể thông thường (Aな / N bỏ だ) + でしょう？",
      title: "3. Xác nhận sự đồng tình & suy đoán: ...nhỉ? / ...phải không?",
      explain: "Khi lên giọng ở cuối câu (でしょう？), người nói dùng để xác nhận lại điều mình tin rằng người nghe cũng biết hoặc đồng tình. Khi xuống giọng đi kèm きっと／たぶん (～でしょう。), mẫu này diễn tả suy đoán.",
      notes: [
        "LƯU Ý QUAN TRỌNG: Khác với と思います, trước でしょう thì Tính từ な và Danh từ ở hiện tại khẳng định PHẢI BỎ「だ」(VD: 親切でしょう？ / カバンでしょう？ — tuyệt đối không nói 親切だでしょう).",
        "Động từ và Tính từ い vẫn chia Thể thông thường bình thường (行くでしょう？ / 食べたでしょう？ / 暑いでしょう？)."
      ],
      examples: [
        {
          jp: "あしたパーティーに行くでしょう？",
          reading: "あしたパーティーにいくでしょう？",
          romaji: "Ashita paatii ni iku deshou?",
          vi: "Ngày mai bạn sẽ đi dự tiệc phải không?"
        },
        {
          jp: "日本の夏は暑いでしょう？",
          reading: "にほんのなつはあついでしょう？",
          romaji: "Nihon no natsu wa atsui deshou?",
          vi: "Mùa hè ở Nhật nóng lắm nhỉ?"
        },
        {
          jp: "きっと大丈夫でしょう。",
          reading: "きっとだいじょうぶでしょう。",
          romaji: "Kitto daijoubu deshou.",
          vi: "Nhất định sẽ không sao đâu."
        }
      ]
    },
    {
      id: "jp21-g4",
      pattern: "N1 (Địa điểm) で N2 (Sự kiện) が あります",
      title: "4. Sự kiện được tổ chức, diễn ra hoặc xảy ra tại đâu",
      explain: "Khi danh từ N2 là một sự kiện, hoạt động hay hiện tượng xảy ra (trận đấu 試合, lễ hội お祭り, bữa tiệc パーティー, cuộc họp 会議, động đất 地震...), địa điểm diễn ra sự kiện dùng trợ từ で (KHÔNG dùng に), và あります mang nghĩa 'diễn ra / được tổ chức / xảy ra'.",
      notes: [
        "Phân biệt rõ: 部屋に机があります (tồn tại đồ vật tĩnh -> dùng に) KHÁC VỚI 会議室で会議があります (diễn ra sự kiện -> dùng で)."
      ],
      examples: [
        {
          jp: "ハノイでベトナムとタイのサッカーの試合があります。",
          reading: "ハノイでベトナムとタイのサッカーのしあいがあります。",
          romaji: "Hanoi de Betonamu to Tai no sakkaa no shiai ga arimasu.",
          vi: "Ở Hà Nội sẽ diễn ra trận bóng đá giữa Việt Nam và Thái Lan."
        },
        {
          jp: "会議室で大切な会議がありました。",
          reading: "かいぎしつでたいせつなかいぎがありました。",
          romaji: "Kaigishitsu de taisetsu na kaigi ga arimashita.",
          vi: "Tại phòng họp đã diễn ra một cuộc họp quan trọng."
        },
        {
          jp: "2011年に日本で大きい地震がありました。",
          reading: "にせんじゅういちねんににほんでおおきいじしんがありました。",
          romaji: "Nisen-juuichi-nen ni Nihon de ookii jishin ga arimashita.",
          vi: "Năm 2011 tại Nhật Bản đã xảy ra một trận động đất lớn."
        }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại thực tế Bài 21: Tôi cũng nghĩ thế!",
    contextVi: "Minh và Yamada trò chuyện về trận bóng đá sắp diễn ra tại Hà Nội vào tối mai và dự đoán đội chiến thắng.",
    lines: [
      {
        speaker: "ミン",
        jp: "山田さん、あしたの夜、ハノイでサッカーの試合があるでしょう？",
        reading: "やまださん、あしたのよる、ハノイでサッカーのしあいがあるでしょう？",
        romaji: "Yamada-san, ashita no yoru, Hanoi de sakkaa no shiai ga aru deshou?",
        vi: "Anh Yamada này, tối mai ở Hà Nội có trận đấu bóng đá phải không?"
      },
      {
        speaker: "山田",
        jp: "ええ、ベトナムと日本の試合ですね。ミンさんはどう思いますか。どちらが勝つと思いますか。",
        reading: "ええ、ベトナムとにほんのしあいですね。ミンさんはどうおもいますか。どちらがかつとおもいますか。",
        romaji: "Ee, Betonamu to Nihon no shiai desu ne. Min-san wa dou omoimasu ka. Dochira ga katsu to omoimasu ka.",
        vi: "Vâng, trận giữa Việt Nam và Nhật Bản nhỉ. Minh nghĩ sao? Bạn nghĩ đội nào sẽ thắng?"
      },
      {
        speaker: "ミン",
        jp: "えーと、日本は強いですが、最近ベトナムチームもとてもいいと思いますよ。",
        reading: "えーと、にほんはつよいですが、さいきんベトナムチームもとてもいいとおもいますよ。",
        romaji: "Eeto, Nihon wa tsuyoi desu ga, saikin Betonamu chiimu mo totemo ii to omoimasu yo.",
        vi: "À... Nhật Bản rất mạnh, nhưng tôi nghĩ dạo gần đây đội tuyển Việt Nam cũng rất tốt đấy."
      },
      {
        speaker: "山田",
        jp: "わたしもそう思います！きっとおもしろい試合になるでしょう。",
        reading: "わたしもそうおもいます！きっとおもしろいしあいになるでしょう。",
        romaji: "Watashi mo sou omoimasu! Kitto omoshiroi shiai ni naru deshou.",
        vi: "Tôi cũng nghĩ thế! Nhất định sẽ là một trận đấu hấp dẫn nhỉ."
      },
      {
        speaker: "ミン",
        jp: "ズン先生も「テレビでぜひ見たい」と言いました。よし、あした一緒に見ましょう！",
        reading: "ズンせんせいも「テレビでぜひみたい」といいました。よし、あしたいっしょにみましょう！",
        romaji: "Zun-sensei mo 'Terebi de zehi mitai' to iimashita. Yoshi, ashita issho ni mimashou!",
        vi: "Thầy Dũng cũng nói là 'Nhất định muốn xem trên tivi'. Quyết nhé, mai chúng mình cùng xem nào!"
      }
    ]
  },
  drills: [
    {
      id: "jp21-d1",
      viPrompt: "Giáo viên đã nói cuốn từ điển này rất có ích cho việc học tiếng Nhật. (役に立つ)",
      hint: "Trích dẫn lời giáo viên với 先生は「...役に立つ」と言いました",
      jpAnswer: "先生は「この辞書は日本語の勉強に役に立つ」と言いました。",
      readingAnswer: "せんせいは「このじしょはにほんごのべんきょうにやくにたつ」といいました。",
      romajiAnswer: "Sensei wa \"Kono jisho wa Nihongo no benkyou ni yaku ni tatsu\" to iimashita.",
      acceptedAnswers: [
        "先生は「この辞書は日本語の勉強に役に立つ」と言いました。",
        "先生はこの辞書は日本語の勉強に役に立つと言いました。",
        "せんせいは「このじしょはにほんごのべんきょうにやくにたつ」といいました。",
        "せんせいはこのじしょはにほんごのべんきょうにやくにたつといいました。"
      ],
      explain: "Trích dẫn lời nói đã xảy ra dùng ～と言いました; cụm 'có ích cho việc học tiếng Nhật' là 日本語の勉強に役に立つ."
    },
    {
      id: "jp21-d2",
      viPrompt: "Tôi nghĩ là cuốn từ điển này tiện lợi. (便利)",
      hint: "Tính từ đuôi な (便利) phải thêm だ trước と思います",
      jpAnswer: "この辞書は便利だと思います。",
      readingAnswer: "このじしょはべんりだとおもいます。",
      romajiAnswer: "Kono jisho wa benri da to omoimasu.",
      acceptedAnswers: [
        "この辞書は便利だと思います。",
        "このじしょはべんりだとおもいます。",
        "私はこの辞書は便利だと思います。"
      ],
      explain: "便利 là tính từ đuôi な nên khi đưa về Thể thông thường trước と思います bắt buộc phải có だ: 便利だと思います."
    },
    {
      id: "jp21-d3",
      viPrompt: "Bạn nghĩ như thế nào về chính trị Nhật Bản? (政治)",
      hint: "Dùng cấu trúc N について、どう思いますか",
      jpAnswer: "日本の政治について、どう思いますか。",
      readingAnswer: "にほんのせいじについて、どうおもいますか。",
      romajiAnswer: "Nihon no seiji ni tsuite, dou omoimasu ka.",
      acceptedAnswers: [
        "日本の政治について、どう思いますか。",
        "日本の政治についてどう思いますか。",
        "にほんのせいじについて、どうおもいますか。",
        "にほんのせいじについてどうおもいますか。"
      ],
      explain: "～について mang nghĩa 'về chủ đề ~'; hỏi quan điểm người nghe dùng どう思いますか."
    },
    {
      id: "jp21-d4",
      viPrompt: "Trận bóng giữa Việt Nam và Thái Lan sẽ được diễn ra ở Hà Nội. (試合)",
      hint: "Sự kiện diễn ra tại địa điểm dùng: Địa điểm + で + N (sự kiện) + があります",
      jpAnswer: "ハノイでベトナムと日本のサッカーの試合があります。",
      readingAnswer: "ハノイでベトナムとにほんのサッカーのしあいがあります。",
      romajiAnswer: "Hanoi de Betonamu to Nihon no sakkaa no shiai ga arimasu.",
      acceptedAnswers: [
        "ハノイでベトナムと日本のサッカーの試合があります。",
        "ハノイで ベトナムと日本のサッカーの試合があります。",
        "ハノイでベトナムとタイのサッカーの試合があります。",
        "ハノイでベトナムとタイのサッカー試合があります。",
        "ハノイでベトナムとにほんのサッカーのしあいがあります。",
        "ハノイでベトナムとタイのサッカーのしあいがあります。"
      ],
      explain: "Sự kiện diễn ra tại đâu dùng trợ từ で + があります. (Lưu ý: Đáp án chính thức cuối sách Dũng Mori in là「ベトナムと日本」, còn dịch sát chữ 'Thái Lan' của đề là「ベトナムとタイ」— hệ thống chấp nhận cả hai!)."
    },
    {
      id: "jp21-d5",
      viPrompt: "Tôi nghĩ trận đấu ngày mai đội tuyển Việt Nam sẽ chiến thắng. (勝つ)",
      hint: "Chủ đề 明日の試合は + đội chiến thắng ベトナムチームが勝つ + と思います",
      jpAnswer: "明日の試合はベトナムチームが勝つと思います。",
      readingAnswer: "あしたのしあいはベトナムチームがかつとおもいます。",
      romajiAnswer: "Ashita no shiai wa Betonamu chiimu ga katsu to omoimasu.",
      acceptedAnswers: [
        "明日の試合はベトナムチームが勝つと思います。",
        "あしたのしあいはベトナムチームがかつとおもいます。",
        "明日の試合は、ベトナムチームが勝つと思います。"
      ],
      explain: "Chủ ngữ của mệnh đề phụ trước と思います đi với trợ từ が (ベトナムチームが勝つと思います)."
    }
  ],
  quiz: [
    {
      id: "jp21-q1",
      q: "Chọn đáp án đúng điền vào chỗ trống: 「このパソコンは とても＿＿＿と思います。」",
      options: ["A. 便利", "B. 便利だ", "C. 便利な", "D. 便利に"],
      correct: 1,
      explain: "便利 là tính từ đuôi な; khi đứng trước と思います phải chia ở thể thông thường là 便利だ."
    },
    {
      id: "jp21-q2",
      q: "Chọn đáp án đúng: 「あしたのテストは あまり＿＿＿でしょう？」",
      options: ["A. 難しいだ", "B. 難しくないだ", "C. 難しくない", "D. 難しくありませんだ"],
      correct: 2,
      explain: "Trước でしょう dùng thể thông thường và KHÔNG thêm だ sau tính từ い phủ định: 難しくないでしょう？"
    },
    {
      id: "jp21-q3",
      q: "Chọn câu đúng ngữ pháp với「でしょう？」:",
      options: [
        "A. ズン先生は親切だでしょう？",
        "B. ズン先生は親切なでしょう？",
        "C. ズン先生は親切でしょう？",
        "D. ズン先生は親切にでしょう？"
      ],
      correct: 2,
      explain: "Khác với と思います, trước でしょう thì tính từ な và danh từ bắt buộc phải BỎ だ -> 親切でしょう？"
    },
    {
      id: "jp21-q4",
      q: "Điền trợ từ thích hợp: 「来週、東京＿＿＿アニメのお祭り＿＿＿あります。」",
      options: ["A. に ／ が", "B. で ／ が", "C. で ／ を", "D. に ／ は"],
      correct: 1,
      explain: "Khi thông báo một sự kiện/lễ hội (お祭り) được tổ chức tại đâu, địa điểm bắt buộc đi với trợ từ で và sự kiện đi với が."
    },
    {
      id: "jp21-q5",
      q: "Điền từ thích hợp: 「日本の生活＿＿＿どう思いますか。」",
      options: ["A. について", "B. によって", "C. になって", "D. にとって"],
      correct: 0,
      explain: "N について どう思いますか là mẫu chuẩn dùng để hỏi ý kiến về chủ đề N ('Bạn nghĩ thế nào về cuộc sống ở Nhật?')."
    },
    {
      id: "jp21-q6",
      q: "Người Nhật thường nói câu gì ngay trước khi dùng bữa?",
      options: [
        "A. 「いってきます」と言います。",
        "B. 「ただいま」と言います。",
        "C. 「いただきます」と言います。",
        "D. 「おやすみなさい」と言います。"
      ],
      correct: 2,
      explain: "ご飯を食べる前に「いただきます」と言います (Trước khi ăn cơm nói 'Itadakimasu')."
    },
    {
      id: "jp21-q7",
      q: "Phó từ「そんなに」thường kết hợp với đuôi câu nào sau đây?",
      options: [
        "A. 高くないです (Phủ định)",
        "B. 高いです (Khẳng định)",
        "C. 高いましょう (Rủ rê)",
        "D. 高くしてください (Yêu cầu)"
      ],
      correct: 0,
      explain: "そんなに + phủ định mang nghĩa 'không ~ lắm / không ~ đến mức đó' (VD: そんなに高くない = không đắt lắm)."
    },
    {
      id: "jp21-q8",
      q: "Từ vựng nào mang nghĩa「Giúp ích, có ích」?",
      options: ["A. 足ります", "B. 負けます", "C. 役に立ちます", "D. 仕方がありません"],
      correct: 2,
      explain: "役に立ちます (やくにたちます) nghĩa là có ích, giúp ích; 足ります = đủ; 負けます = thua."
    },
    {
      id: "jp21-q9",
      q: "Khi muốn thể hiện sự quyết tâm bắt tay vào làm một việc gì đó, người Nhật dùng từ cảm thán nào?",
      options: ["A. えーと", "B. あのう", "C. よし！", "D. あっ、どうしよう"],
      correct: 2,
      explain: "Theo phần Văn hóa Bài 21,「よし！」dùng khi khích lệ tinh thần, quyết tâm làm một điều gì đó."
    },
    {
      id: "jp21-q10",
      q: "Chuyển sang câu trích dẫn gián tiếp đúng: Thầy giáo nói「あしたは休みです」.",
      options: [
        "A. 先生はあしたは休みですと言いました。",
        "B. 先生はあしたは休みだと言いました。",
        "C. 先生はあしたは休みのと言いました。",
        "D. 先生はあしたは休みと言いましたです。"
      ],
      correct: 1,
      explain: "Khi bỏ ngoặc trích dẫn gián tiếp, danh từ 休みです phải chuyển về thể thông thường là 休みだ trước と言いました."
    }
  ]
});

window.registerJpLesson({
  lesson: 22,
  phaseId: "jp_p5",
  title: "Bài 22: Phát sóng truyền hình (Mệnh đề định ngữ bổ nghĩa Danh từ)",
  summary: "Làm chủ cấu trúc Mệnh đề định ngữ (Động từ/Tính từ thể thông thường đứng trước bổ nghĩa trực tiếp cho Danh từ chỉ vật, nơi chốn, con người), nhóm động từ mặc/đội/đi/đeo trang phục và mẫu câu có/không có thời gian, cuộc hẹn, tiền bạc để làm gì.",
  videos: [
    "Bản sao của 1 Kanji.mp4_2.mp4",
    "Bản sao của 2 Từ vựng.mp4_2_2.mp4",
    "Bản sao của 3 Ngữ pháp.mp4_2.mp4",
    "Bản sao của 5 Hội thoại.mp4_2_2.mp4",
    "Bản sao của 6 Nghe hiểu.mp4_2_2.mp4",
    "Bản sao của 7 Đọc hiểu.mp4_2_2.mp4"
  ],
  vocab: [
    { id: "jp22-v1", kana: "きます", kanji: "着ます", romaji: "kimasu", hanViet: "TRƯỚC", meaning: "Mặc (áo sơ mi, áo khoác, kimono - thân trên) (Nhóm II)", group: "Động từ trang phục" },
    { id: "jp22-v2", kana: "はきます", kanji: "履きます", romaji: "hakimasu", hanViet: "LÝ", meaning: "Đi, xỏ, mặc (giày, tất, quần, váy - thân dưới) (Nhóm I)", group: "Động từ trang phục" },
    { id: "jp22-v3", kana: "かぶります", kanji: "かぶります", romaji: "kaburimasu", hanViet: "", meaning: "Đội (mũ, nón) (Nhóm I)", group: "Động từ trang phục" },
    { id: "jp22-v4", kana: "かけます", kanji: "かけます", romaji: "kakemasu", hanViet: "", meaning: "Đeo (kính mắt) (Nhóm II)", group: "Động từ trang phục" },
    { id: "jp22-v5", kana: "うまれます", kanji: "生まれます", romaji: "umaremasu", hanViet: "SINH", meaning: "Sinh ra, chào đời (Nhóm II)", group: "Động từ" },
    { id: "jp22-v6", kana: "スーツ", kanji: "スーツ", romaji: "suutsu", hanViet: "", meaning: "Bộ com-lê, đồ vest", group: "Trang phục & Phụ kiện" },
    { id: "jp22-v7", kana: "セーター", kanji: "セーター", romaji: "seetaa", hanViet: "", meaning: "Áo len", group: "Trang phục & Phụ kiện" },
    { id: "jp22-v8", kana: "めがね", kanji: "眼鏡", romaji: "megane", hanViet: "NHÃN KÍNH", meaning: "Kính mắt (cũng viết メガネ)", group: "Trang phục & Phụ kiện" },
    { id: "jp22-v9", kana: "ぼうし", kanji: "帽子", romaji: "boushi", hanViet: "MẠO TỬ", meaning: "Cái mũ, chiếc nón", group: "Trang phục & Phụ kiện" },
    { id: "jp22-v10", kana: "きもの", kanji: "着物", romaji: "kimono", hanViet: "TRƯỚC VẬT", meaning: "Áo truyền thống Kimono Nhật Bản", group: "Trang phục & Phụ kiện" },
    { id: "jp22-v11", kana: "くつ", kanji: "靴", romaji: "kutsu", hanViet: "NGOA", meaning: "Giày", group: "Trang phục & Phụ kiện" },
    { id: "jp22-v12", kana: "ふく", kanji: "服", romaji: "fuku", hanViet: "PHỤC", meaning: "Quần áo, trang phục", group: "Trang phục & Phụ kiện" },
    { id: "jp22-v13", kana: "おてら", kanji: "お寺", romaji: "otera", hanViet: "TỰ", meaning: "Ngôi chùa", group: "Địa điểm & Đời sống" },
    { id: "jp22-v14", kana: "たいふう", kanji: "台風", romaji: "taifuu", hanViet: "ĐÀI PHONG", meaning: "Cơn bão", group: "Địa điểm & Đời sống" },
    { id: "jp22-v15", kana: "おみやげ", kanji: "お土産", romaji: "omiyage", hanViet: "THỔ SẢN", meaning: "Quà lưu niệm, quà đặc sản", group: "Địa điểm & Đời sống" },
    { id: "jp22-v16", kana: "ちず", kanji: "地図", romaji: "chizu", hanViet: "ĐỊA ĐỒ", meaning: "Bản đồ", group: "Địa điểm & Đời sống" },
    { id: "jp22-v17", kana: "ひ", kanji: "日", romaji: "hi", hanViet: "NHẬT", meaning: "Ngày, dịp", group: "Địa điểm & Đời sống" },
    { id: "jp22-v18", kana: "やくそく", kanji: "約束", romaji: "yakusoku", hanViet: "ƯỚC THÚC", meaning: "Cuộc hẹn, lời hứa", group: "Địa điểm & Đời sống" },
    { id: "jp22-v19", kana: "ようじ", kanji: "用事", romaji: "youji", hanViet: "DỤNG SỰ", meaning: "Việc bận, công chuyện riêng", group: "Địa điểm & Đời sống" },
    { id: "jp22-v20", kana: "ひっこし", kanji: "引っ越し", romaji: "hikkoshi", hanViet: "DẪN VIỆT", meaning: "Việc chuyển nhà", group: "Địa điểm & Đời sống" },
    { id: "jp22-v21", kana: "おくさん", kanji: "奥さん", romaji: "okusan", hanViet: "ÁO", meaning: "Vợ (của người khác)", group: "Con người" },
    { id: "jp22-v22", kana: "うちゅう", kanji: "宇宙", romaji: "uchuu", hanViet: "VŨ TRỤ", meaning: "Vũ trụ", group: "Địa điểm & Đời sống" },
    { id: "jp22-v23", kana: "よく", kanji: "よく", romaji: "yoku", hanViet: "", meaning: "Thường, hay; kỹ, giỏi", group: "Phó từ & Giao tiếp" },
    { id: "jp22-v24", kana: "たいへん", kanji: "大変", romaji: "taihen", hanViet: "ĐẠI BIẾN", meaning: "Khó khăn, vất vả (Tính từ な) / Rất", group: "Tính từ" },
    { id: "jp22-v25", kana: "おめでとうございます", kanji: "おめでとうございます", romaji: "omedetou gozaimasu", hanViet: "", meaning: "Chúc mừng! (sinh nhật, lễ cưới, năm mới...)", group: "Phó từ & Giao tiếp" },
    { id: "jp22-v26", kana: "うーん", kanji: "うーん", romaji: "uun", hanViet: "", meaning: "Ừm ~ / Để tôi xem / Thế nào nhỉ!", group: "Phó từ & Giao tiếp" },
    { id: "jp22-v27", kana: "おはなみ", kanji: "お花見", romaji: "ohanami", hanViet: "HOA KIẾN", meaning: "Lễ hội ngắm hoa anh đào (cuối tháng 3, đầu tháng 4)", group: "Văn hóa - Lễ hội Nhật Bản" },
    { id: "jp22-v28", kana: "おぼんまつり", kanji: "お盆祭り", romaji: "obon matsuri", hanViet: "BỒN TẾ", meaning: "Lễ hội Obon / Lễ Vu Lan tưởng nhớ tổ tiên (15/7)", group: "Văn hóa - Lễ hội Nhật Bản" },
    { id: "jp22-v29", kana: "おはなび", kanji: "お花火", romaji: "ohanabi", hanViet: "HOA HỎA", meaning: "Lễ hội bắn pháo hoa mùa hè", group: "Văn hóa - Lễ hội Nhật Bản" },
    { id: "jp22-v30", kana: "クリスマス", kanji: "クリスマス", romaji: "kurisumasu", hanViet: "", meaning: "Lễ Giáng sinh (Noel - người Nhật hay ăn gà KFC & bánh kem)", group: "Văn hóa - Lễ hội Nhật Bản" }
  ],
  grammar: [
    {
      id: "jp22-g1",
      pattern: "これは／ここは／Aさんは + [Động từ Thể thường] + Danh từ です",
      title: "1. Định ngữ bổ nghĩa cho Danh từ ở vị ngữ (Đồ vật / Nơi chốn 所 / Người 人)",
      explain: "Trong tiếng Nhật, mệnh đề bổ nghĩa ('mà...') luôn đứng TRƯỚC danh từ được bổ nghĩa và động từ trong mệnh đề phụ phải chia về Thể thông thường (Vる / Vた / Vない / Vている...). Đặc biệt, chủ ngữ của mệnh đề phụ bắt buộc dùng trợ từ が (hoặc の), KHÔNG dùng は!",
      notes: [
        "Bổ nghĩa cho đồ vật: これは チャンさんが買った かばんです (Đây là chiếc cặp mà Trang đã mua).",
        "Bổ nghĩa cho nơi chốn: ここは 本を読む 所です (Đây là nơi đọc sách).",
        "Bổ nghĩa cho con người: タイさんは 電話をかけている 人です (Anh Thái là người đang gọi điện thoại). Với trang phục đang mặc trên người, luôn chia ở Vている (着ている / 履いている / かぶっている / かけている)!"
      ],
      examples: [
        {
          jp: "これは子供がよく食べるお菓子です。",
          reading: "これはこどもがよくたべるおかしです。",
          romaji: "Kore wa kodomo ga yoku taberu okashi desu.",
          vi: "Đây là món bánh kẹo mà trẻ con hay ăn."
        },
        {
          jp: "ここはたばこを吸う所です。",
          reading: "ここはたばこをすうところです。",
          romaji: "Koko wa tabako o suu tokoro desu.",
          vi: "Đây là nơi hút thuốc."
        },
        {
          jp: "彼は昨日私の母を手伝った人です。",
          reading: "かれはきのうわたしのははをてつだったひとです。",
          romaji: "Kare wa kinou watashi no haha o tetsudatta hito desu.",
          vi: "Anh ấy là người đã giúp mẹ tôi ngày hôm qua."
        }
      ]
    },
    {
      id: "jp22-g2",
      pattern: "[Động từ Thể thường] + Danh từ は ～です",
      title: "2. Cụm danh từ có mệnh đề định ngữ làm chủ đề chính của câu",
      explain: "Cả cụm [Mệnh đề thể thường + Danh từ] có thể đứng đầu câu trước trợ từ は để làm chủ đề chính nhằm miêu tả hoặc nhận diện ai/cái gì/nơi nào.",
      notes: [
        "Khi có đại từ chỉ định あの / この / その, đặt ở đầu cả cụm định ngữ: あの眼鏡をかけている人は山田さんです.",
        "Tính từ い giữ nguyên い, Tính từ な giữ な, Danh từ dùng の khi bổ nghĩa cho danh từ."
      ],
      examples: [
        {
          jp: "あの眼鏡をかけている人は山田さんです。",
          reading: "あのめがねをかけているひとはやまださんです。",
          romaji: "Ano megane o kakete iru hito wa Yamada-san desu.",
          vi: "Người đang đeo kính ở đằng kia là anh Yamada."
        },
        {
          jp: "あの赤い服を着ている女の人はフオンさんです。",
          reading: "あのあかいふくをきているおんなのひとはフオンさんです。",
          romaji: "Ano akai fuku o kite iru onna no hito wa Fuon-san desu.",
          vi: "Người phụ nữ đang mặc bộ đồ màu đỏ kia là chị Hương."
        },
        {
          jp: "チャンさんが買った帽子は本当にかわいいです。",
          reading: "チャンさんがかったぼうしはほんとうにかわいいです。",
          romaji: "Chan-san ga katta boushi wa hontou ni kawaii desu.",
          vi: "Chiếc mũ mà bạn Trang mua thực sự rất dễ thương."
        }
      ]
    },
    {
      id: "jp22-g3",
      pattern: "[Động từ Thể thường] + Danh từ を／が／に... V",
      title: "3. Cụm danh từ có mệnh đề định ngữ làm tân ngữ hoặc đối tượng",
      explain: "Cụm danh từ được mệnh đề bổ nghĩa có thể đóng mọi vai trò trong câu: làm tân ngữ trực tiếp (đi với を), làm đối tượng của 好き／嫌い／欲しい (đi với が), hoặc nơi chốn/người nhận.",
      notes: [
        "Không dùng trợ từ の nối giữa động từ thể thường và danh từ (SAI: 母が作ったのケーキ -> ĐÚNG: 母が作ったケーキ)."
      ],
      examples: [
        {
          jp: "母が作ったケーキを食べました。",
          reading: "ははがつくったケーキをたべました。",
          romaji: "Haha ga tsukutta keeki o tabemashita.",
          vi: "Tôi đã ăn chiếc bánh ngọt mà mẹ tôi làm."
        },
        {
          jp: "机の上にある本を見せてください。",
          reading: "つくえのうえにあるほんをみせてください。",
          romaji: "Tsukue no ue ni aru hon o misete kudasai.",
          vi: "Hãy cho tôi xem quyển sách ở trên bàn."
        },
        {
          jp: "私はスポーツをする女の人が好きです。",
          reading: "わたしはスポーツをするおんなのひとがすきです。",
          romaji: "Watashi wa supootsu o suru onna no hito ga suki desu.",
          vi: "Tôi thích những cô gái chơi thể thao."
        }
      ]
    },
    {
      id: "jp22-g4",
      pattern: "Vる + 時間（じかん）／約束（やくそく）／用事（ようじ）／お金（かね）が あります・ありません",
      title: "4. Có / Không có thời gian, cuộc hẹn, việc bận hoặc tiền để làm gì",
      explain: "Dùng động từ thể từ điển (Vる) bổ nghĩa trực tiếp cho các danh từ 時間 (thời gian), 約束 (cuộc hẹn), 用事 (việc bận), お金 (tiền) để diễn tả việc có hay không có điều kiện/lịch trình thực hiện hành động đó.",
      notes: [
        "Luôn dùng Vる (thể từ điển chưa xảy ra), không dùng Vた trước 時間 / 約束 / 用事 / お金 trong mẫu này."
      ],
      examples: [
        {
          jp: "最近、寝る時間がありません。",
          reading: "さいきん、ねるじかんがありません。",
          romaji: "Saikin, neru jikan ga arimasen.",
          vi: "Dạo gần đây tôi không có cả thời gian để ngủ."
        },
        {
          jp: "私は今晩友だちに会う約束があります。",
          reading: "わたしはこんばんともだちにあうやくそくがあります。",
          romaji: "Watashi wa konban tomodachi ni au yakusoku ga arimasu.",
          vi: "Tối nay tôi có hẹn gặp bạn."
        },
        {
          jp: "今、車を買うお金がありません。",
          reading: "いま、くるまをかうおかねがありません。",
          romaji: "Ima, kuruma o kau okane ga arimasen.",
          vi: "Bây giờ tôi không có tiền mua ô tô."
        }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại thực tế Bài 22: Buổi ghi hình phát sóng truyền hình",
    contextVi: "Tại trường quay phát sóng truyền hình văn hóa Nhật – Việt, Lan chỉ cho Tanaka nhận ra những người bạn và khách mời đang mặc trang phục truyền thống.",
    lines: [
      {
        speaker: "田中",
        jp: "ランさん、あそこでカメラを持っている人はだれですか。",
        reading: "ランさん、あそこでカメラをもっているひとはだれですか。",
        romaji: "Ran-san, asoko de kamera o motte iru hito wa dare desu ka.",
        vi: "Bạn Lan ơi, người đang cầm máy quay ở đằng kia là ai thế?"
      },
      {
        speaker: "ラン",
        jp: "ああ、あの青いスーツを着ている人はテレビ局のディレクターです。",
        reading: "ああ、あのあおいスーツをきているひとはテレビきょくのディレクターです。",
        romaji: "Aa, ano aoi suutsu o kite iru hito wa terebi-kyoku no direkutaa desu.",
        vi: "À, người đang mặc bộ vest màu xanh kia là đạo diễn của đài truyền hình đấy."
      },
      {
        speaker: "田中",
        jp: "隣で着物を着ている女の人もスタッフですか。",
        reading: "となりできものをきているおんなのひともスタッフですか。",
        romaji: "Tonari de kimono o kite iru onna no hito mo sutaffu desu ka.",
        vi: "Người phụ nữ đang mặc Kimono ở bên cạnh cũng là nhân viên đoàn làm phim à?"
      },
      {
        speaker: "ラン",
        jp: "いいえ、着物を着ている人は私の友達のマイさんです。今日のお祭りの番組に出る人ですよ。",
        reading: "いいえ、きものをきているひとはわたしのともだちのマイさんです。きょうのおまつりのばんぐみにでるひとですよ。",
        romaji: "Iie, kimono o kite iru hito wa watashi no tomodachi no Mai-san desu. Kyou no omatsuri no bangumi ni deru hito desu yo.",
        vi: "Không, người đang mặc Kimono là Mai, bạn của tôi. Cô ấy là người xuất hiện trong chương trình lễ hội hôm nay đấy."
      },
      {
        speaker: "田中",
        jp: "すてきな着物ですね！あとで一緒に写真を撮りませんか。",
        reading: "すてきなきものですね！あとでいっしょにしゃしんをとりませんか。",
        romaji: "Suteki na kimono desu ne! Ato de issho ni shashin o torimasen ka.",
        vi: "Bộ Kimono đẹp tuyệt nhỉ! Lát nữa chúng mình cùng chụp ảnh nhé?"
      },
      {
        speaker: "ラン",
        jp: "すみません、今日は５時から友達の引っ越しを手伝う用事がありますから、また今度お願いします。",
        reading: "すみません、きょうはごじからともだちのひっこしをてつだうようじがありますから、またこんどおねがいします。",
        romaji: "Sumimasen, kyou wa go-ji kara tomodachi no hikkoshi o tetsudau youji ga arimasu kara, mata kondo onegaishimasu.",
        vi: "Xin lỗi nhé, hôm nay từ 5 giờ tôi có việc bận phụ bạn chuyển nhà rồi, nên hẹn anh dịp khác nha."
      }
    ]
  },
  drills: [
    {
      id: "jp22-d1",
      viPrompt: "Người phụ nữ tóc dài ở đằng kia là vợ của giám đốc. (奥さん)",
      hint: "Đặt あの ở đầu cụm định ngữ: あの + 髪が長い + 女の人は...",
      jpAnswer: "あの髪が長い女の人は社長の奥さんです。",
      readingAnswer: "あのかみがながいおんなのひとはしゃちょうのおくさんです。",
      romajiAnswer: "Ano kami ga nagai onna no hito wa shachou no okusan desu.",
      acceptedAnswers: [
        "あの髪が長い女の人は社長の奥さんです。",
        "あのかみがながいおんなのひとはしゃちょうのおくさんです。",
        "あそこにいる髪が長い女の人は社長の奥さんです。"
      ],
      explain: "Trong mệnh đề định ngữ bổ nghĩa cho 女の人, chủ ngữ bộ phận 髪 đi với trợ từ が (髪が長い女の人)."
    },
    {
      id: "jp22-d2",
      viPrompt: "Công việc làm ra bản đồ thì vất vả. (大変)",
      hint: "Mệnh đề 'làm ra bản đồ' (地図を作る) đứng ngay trước 仕事は大変です",
      jpAnswer: "地図を作る仕事は大変です。",
      readingAnswer: "ちずをつくるしごとはたいへんです。",
      romajiAnswer: "Chizu o tsukuru shigoto wa taihen desu.",
      acceptedAnswers: [
        "地図を作る仕事は大変です。",
        "ちずをつくるしごとはたいへんです。"
      ],
      explain: "Động từ 作る ở thể từ điển bổ nghĩa trực tiếp cho danh từ 仕事 (công việc làm bản đồ)."
    },
    {
      id: "jp22-d3",
      viPrompt: "Hôm nay là ngày mà mọi người đi chùa. (お寺)",
      hint: "Mệnh đề みんなでお寺に行く bổ nghĩa cho danh từ 日 (ひ)",
      jpAnswer: "今日はみんなでお寺に行く日です。",
      readingAnswer: "きょうはみんなでおてらにいくひです。",
      romajiAnswer: "Kyou wa minna de otera ni iku hi desu.",
      acceptedAnswers: [
        "今日はみんなでお寺に行く日です。",
        "今日はみんなでお寺へ行く日です。",
        "きょうはみんなでおてらにいくひです。",
        "きょうはみんなでおてらへいくひです。"
      ],
      explain: "みんなで = tất cả mọi người cùng nhau; お寺に行く bổ nghĩa trực tiếp cho 日 (ngày mà mọi người đi chùa)."
    },
    {
      id: "jp22-d4",
      viPrompt: "Người đang mặc Kimono là bạn của tôi. (着ている)",
      hint: "Kimono mặc thân trên dùng 着物を着ている + 人は...",
      jpAnswer: "着物を着ている人は私の友達です。",
      readingAnswer: "きものをきているひとはわたしのともだちです。",
      romajiAnswer: "Kimono o kite iru hito wa watashi no tomodachi desu.",
      acceptedAnswers: [
        "着物を着ている人は私の友達です。",
        "きものをきているひとはわたしのともだちです。",
        "あの着物を着ている人は私の友達です。"
      ],
      explain: "Trang phục đang mặc trên người luôn dùng thể tiếp diễn trạng thái Vている (着物を着ている人)."
    },
    {
      id: "jp22-d5",
      viPrompt: "Người đeo kính ở trong lớp học là ai thế? (メガネ)",
      hint: "Đeo kính dùng メガネをかけている + 人は誰ですか",
      jpAnswer: "教室でメガネをかけている人は誰ですか。",
      readingAnswer: "きょうしつでメガネをかけているひとはだれですか。",
      romajiAnswer: "Kyoushitsu de megane o kakete iru hito wa dare desu ka.",
      acceptedAnswers: [
        "教室でメガネをかけている人は誰ですか。",
        "教室で眼鏡をかけている人は誰ですか。",
        "教室でめがねをかけている人はだれですか。",
        "きょうしつでメガネをかけているひとはだれですか。",
        "きょうしつでめがねをかけているひとはだれですか。"
      ],
      explain: "Với kính mắt (メガネ／眼鏡) bắt buộc dùng động từ かけます -> trạng thái đang đeo là かけている人."
    }
  ],
  quiz: [
    {
      id: "jp22-q1",
      q: "Chọn trợ từ đúng trong mệnh đề định ngữ: 「これは 母＿＿＿作ったケーキです。」",
      options: ["A. は", "B. が", "C. を", "D. に"],
      correct: 1,
      explain: "Chủ ngữ bên trong mệnh đề định ngữ bổ nghĩa cho danh từ bắt buộc dùng trợ từ が (hoặc の), KHÔNG dùng は."
    },
    {
      id: "jp22-q2",
      q: "Chọn động từ đúng: 「タオさんは 白い帽子を＿＿＿人です。」",
      options: ["A. 着ている", "B. 履いている", "C. かぶっている", "D. かけている"],
      correct: 2,
      explain: "Đội mũ (帽子 - ぼうし) dùng động từ かぶります -> đang đội mũ là かぶっている."
    },
    {
      id: "jp22-q3",
      q: "Chọn động từ đúng: 「ズン先生が＿＿＿靴は とてもかっこいいです。」",
      options: ["A. 着た", "B. 履いた", "C. かぶった", "D. かけた"],
      correct: 1,
      explain: "Đi giày (靴 - くつ) dùng động từ 履きます (はきます) -> quá khứ thể thường là 履いた."
    },
    {
      id: "jp22-q4",
      q: "Chọn câu đúng ngữ pháp:",
      options: [
        "A. きのう買ったの本はこれです。",
        "B. きのう買いました本はこれです。",
        "C. きのう買った本はこれです。",
        "D. きのう買うだった本はこれです。"
      ],
      correct: 2,
      explain: "Động từ bổ nghĩa cho danh từ phải ở Thể thông thường (買った) và đứng trực tiếp trước danh từ, tuyệt đối không chèn の."
    },
    {
      id: "jp22-q5",
      q: "Điền vào chỗ trống: 「今晩、恋人と映画を＿＿＿約束があります。」",
      options: ["A. 見に行く", "B. 見に行った", "C. 見に行きます", "D. 見に行くの"],
      correct: 0,
      explain: "Mẫu 'có cuộc hẹn làm gì' dùng động từ Thể từ điển Vる + 約束があります -> 見に行く約束があります."
    },
    {
      id: "jp22-q6",
      q: "Điền vào chỗ trống: 「私は 安くて＿＿＿家が欲しいです。」",
      options: ["A. 便利だ", "B. 便利な", "C. 便利の", "D. 便利"],
      correct: 1,
      explain: "Tính từ đuôi な khi đứng trước bổ nghĩa trực tiếp cho danh từ (家) giữ nguyên đuôi な: 便利な家."
    },
    {
      id: "jp22-q7",
      q: "Trong câu「ここはお酒を飲む＿＿＿です」, từ nào phù hợp nhất để chỉ 'nơi / chỗ'?",
      options: ["A. 人 (ひと)", "B. 日 (ひ)", "C. 所 (ところ)", "D. 物 (もの)"],
      correct: 2,
      explain: "ここは Vる 所 (ところ) です = Đây là nơi / chỗ làm V."
    },
    {
      id: "jp22-q8",
      q: "Câu chúc nào dùng trong dịp sinh nhật, lễ cưới hoặc năm mới?",
      options: [
        "A. おめでとうございます。",
        "B. ごちそうさまでした。",
        "C. お待たせいたしました。",
        "D. 仕方がありません。"
      ],
      correct: 0,
      explain: "おめでとうございます là câu chúc mừng trang trọng dùng trong các dịp vui như sinh nhật, đám cưới, năm mới."
    },
    {
      id: "jp22-q9",
      q: "Theo phần Văn hóa Bài 22, lễ hội「お盆祭り (おぼんまつり)」ở Nhật Bản có ý nghĩa gì?",
      options: [
        "A. Lễ hội ngắm hoa anh đào đầu xuân",
        "B. Lễ hội tưởng nhớ cha mẹ và tổ tiên (Lễ Vu Lan)",
        "C. Lễ Giáng sinh ăn gà KFC",
        "D. Lễ hội tuyết mùa đông"
      ],
      correct: 1,
      explain: "お盆祭り (Lễ hội Obon, khoảng 15/7) là lễ hội tưởng nhớ ông bà tổ tiên với phong tục làm ngựa dưa leo và bò cà tím (shoryoma)."
    },
    {
      id: "jp22-q10",
      q: "Chọn đáp án đúng: 「財布をなくしましたから、昼ご飯を＿＿＿お金がありません。」",
      options: ["A. 食べた", "B. 食べます", "C. 食べる", "D. 食べて"],
      correct: 2,
      explain: "Không có tiền để làm việc gì dùng Vる + お金がありません -> 食べるお金がありません."
    }
  ]
});

window.registerJpLesson({
  lesson: 23,
  phaseId: "jp_p5",
  title: "Bài 23: Cảm giác khi uống cafe (Mệnh đề thời gian とき & Điều kiện tất yếu と)",
  summary: "Làm chủ mệnh đề thời gian ～とき (Khi/Lúc...), phân biệt tinh tế Vるとき và Vたとき, mẫu điều kiện quy luật/thao tác máy móc/chỉ đường Vると、～, trợ từ を với động từ di chuyển qua địa điểm và các thủ tục cư trú bắt buộc tại Nhật.",
  videos: [
    "Bản sao của 1 Kanji.mp4_2_2.mp4",
    "Bản sao của 2 Từ vựng.mp4_2.mp4",
    "Bản sao của 3 Ngữ pháp.mp4_2_2.mp4",
    "Bản sao của 5 Hội thoại.mp4_2.mp4",
    "Bản sao của 6 Nghe hiểu.mp4_2.mp4",
    "Bản sao của 7 Đọc hiểu.mp4"
  ],
  vocab: [
    { id: "jp23-v1", kana: "ききます", kanji: "聞きます", romaji: "kikimasu", hanViet: "VĂN", meaning: "Hỏi (先生に聞きます = hỏi giáo viên) (Nhóm I)", group: "Động từ" },
    { id: "jp23-v2", kana: "まわします", kanji: "回します", romaji: "mawashimasu", hanViet: "HỒI", meaning: "Vặn, xoay (núm vặn) (Nhóm I)", group: "Động từ" },
    { id: "jp23-v3", kana: "ひきます", kanji: "引きます", romaji: "hikimasu", hanViet: "DẪN", meaning: "Kéo (cửa) (Nhóm I)", group: "Động từ" },
    { id: "jp23-v4", kana: "かえます", kanji: "変えます", romaji: "kaemasu", hanViet: "BIẾN", meaning: "Đổi, thay đổi (Nhóm II)", group: "Động từ" },
    { id: "jp23-v5", kana: "さわります", kanji: "触ります", romaji: "sawarimasu", hanViet: "XÚC", meaning: "Sờ, chạm vào (ドアに触ります) (Nhóm I)", group: "Động từ" },
    { id: "jp23-v6", kana: "うごきます", kanji: "動きます", romaji: "ugokimasu", hanViet: "ĐỘNG", meaning: "Chuyển động, chạy, hoạt động (máy móc) (Nhóm I)", group: "Động từ" },
    { id: "jp23-v7", kana: "あるきます", kanji: "歩きます", romaji: "arukimasu", hanViet: "BỘ", meaning: "Đi bộ (Nhóm I)", group: "Động từ di chuyển" },
    { id: "jp23-v8", kana: "わたります", kanji: "渡ります", romaji: "watarimasu", hanViet: "ĐỘ", meaning: "Đi qua, băng qua (cầu, đường) (Nhóm I)", group: "Động từ di chuyển" },
    { id: "jp23-v9", kana: "まがります", kanji: "曲がります", romaji: "magarimasu", hanViet: "KHÚC", meaning: "Rẽ, quẹo (右へ曲がります) (Nhóm I)", group: "Động từ di chuyển" },
    { id: "jp23-v10", kana: "おします", kanji: "押します", romaji: "oshimasu", hanViet: "ÁP", meaning: "Ấn, bấm, đẩy (nút bấm) (Nhóm I)", group: "Động từ" },
    { id: "jp23-v11", kana: "つかれます", kanji: "疲れます", romaji: "tsukaremasu", hanViet: "BÌ", meaning: "Mệt mỏi (Nhóm II)", group: "Động từ" },
    { id: "jp23-v12", kana: "ちゅういします", kanji: "注意します", romaji: "chuui shimasu", hanViet: "CHÚ Ý", meaning: "Chú ý, cẩn thận (車に注意します) (Nhóm III)", group: "Động từ" },
    { id: "jp23-v13", kana: "ながい", kanji: "長い", romaji: "nagai", hanViet: "TRƯỜNG", meaning: "Dài (Tính từ い)", group: "Tính từ" },
    { id: "jp23-v14", kana: "みじかい", kanji: "短い", romaji: "mijikai", hanViet: "ĐOẢN", meaning: "Ngắn (Tính từ い)", group: "Tính từ" },
    { id: "jp23-v15", kana: "ねむい", kanji: "眠い", romaji: "nemui", hanViet: "MIÊN", meaning: "Buồn ngủ (Tính từ い)", group: "Tính từ" },
    { id: "jp23-v16", kana: "こうさてん", kanji: "交差点", romaji: "kousaten", hanViet: "GIAO THOA ĐIỂM", meaning: "Ngã tư, giao lộ", group: "Đường phố & Giao thông" },
    { id: "jp23-v17", kana: "しんごう", kanji: "信号", romaji: "shingou", hanViet: "TÍN HIỆU", meaning: "Đèn tín hiệu giao thông", group: "Đường phố & Giao thông" },
    { id: "jp23-v18", kana: "はし", kanji: "橋", romaji: "hashi", hanViet: "KIỀU", meaning: "Cây cầu", group: "Đường phố & Giao thông" },
    { id: "jp23-v19", kana: "ちゅうしゃじょう", kanji: "駐車場", romaji: "chuushajou", hanViet: "TRÚ XA TRƯỜNG", meaning: "Bãi đỗ xe", group: "Đường phố & Giao thông" },
    { id: "jp23-v20", kana: "かど", kanji: "角", romaji: "kado", hanViet: "GIÁC", meaning: "Góc (góc phố, góc bàn)", group: "Đường phố & Giao thông" },
    { id: "jp23-v21", kana: "まっすぐ", kanji: "まっすぐ", romaji: "massugu", hanViet: "", meaning: "Thẳng (đi thẳng)", group: "Đường phố & Giao thông" },
    { id: "jp23-v22", kana: "～め", kanji: "～目", romaji: "~me", hanViet: "MỤC", meaning: "Thứ ~, số ~ (biểu thị thứ tự: 二つ目の角 = góc thứ hai)", group: "Đường phố & Giao thông" },
    { id: "jp23-v23", kana: "ほけんしょう", kanji: "保険証", romaji: "hokenshou", hanViet: "BẢO HIỂM CHỨNG", meaning: "Thẻ bảo hiểm y tế", group: "Đồ vật & Đời sống" },
    { id: "jp23-v24", kana: "こまかいおかね", kanji: "細かいお金", romaji: "komakai okane", hanViet: "TẾ KIM", meaning: "Tiền lẻ", group: "Đồ vật & Đời sống" },
    { id: "jp23-v25", kana: "でんち", kanji: "電池", romaji: "denchi", hanViet: "ĐIỆN TRÌ", meaning: "Cục pin", group: "Đồ vật & Đời sống" },
    { id: "jp23-v26", kana: "サイズ", kanji: "サイズ", romaji: "saizu", hanViet: "", meaning: "Kích cỡ (Size)", group: "Đồ vật & Đời sống" },
    { id: "jp23-v27", kana: "ボタン", kanji: "ボタン", romaji: "botan", hanViet: "", meaning: "Nút bấm, cúc áo", group: "Đồ vật & Đời sống" },
    { id: "jp23-v28", kana: "つまみ", kanji: "つまみ", romaji: "tsumami", hanViet: "", meaning: "Núm xoay, núm vặn điều chỉnh", group: "Đồ vật & Đời sống" },
    { id: "jp23-v29", kana: "てつづき", kanji: "手続き", romaji: "tetsuzuki", hanViet: "THỦ TỤC", meaning: "Thủ tục hành chính", group: "Văn hóa - Thủ tục cư trú" },
    { id: "jp23-v30", kana: "ざいりゅうカード", kanji: "在留カード", romaji: "zairyuu kaado", hanViet: "TẠI LƯU", meaning: "Thẻ lưu trú tại Nhật Bản", group: "Văn hóa - Thủ tục cư trú" },
    { id: "jp23-v31", kana: "しかくがいかつどうきょかしょう", kanji: "資格外活動許可証", romaji: "shikakugai katsudou kyokashou", hanViet: "TƯ CÁCH NGOẠI HOẠT ĐỘNG HỨA KHẢ CHỨNG", meaning: "Giấy phép hoạt động ngoài tư cách lưu trú (để đi làm thêm)", group: "Văn hóa - Thủ tục cư trú" },
    { id: "jp23-v32", kana: "しやくしょ", kanji: "市役所", romaji: "shiyakusho", hanViet: "THỊ DỊCH SỞ", meaning: "Tòa thị chính, trung tâm hành chính thành phố", group: "Văn hóa - Thủ tục cư trú" },
    { id: "jp23-v33", kana: "こくみんけんこうほけん", kanji: "国民健康保険", romaji: "kokumin kenkou hoken", hanViet: "QUỐC DÂN KIỆN KHANG BẢO HIỂM", meaning: "Bảo hiểm sức khỏe quốc dân (bắt buộc khi cư trú ở Nhật)", group: "Văn hóa - Thủ tục cư trú" }
  ],
  grammar: [
    {
      id: "jp23-g1",
      pattern: "（Vる・Vない・Aい・Aな＋な・N＋の）＋ とき、～",
      title: "1. Mệnh đề chỉ thời điểm: Khi / Lúc ~ thì...",
      explain: "とき (時) bản chất là một Danh từ chỉ thời điểm ('lúc / khi'), vì vậy mọi từ đứng trước bổ nghĩa cho とき đều tuân theo quy tắc bổ nghĩa danh từ: Động từ chia Vる/Vない/Vた, Tính từ い giữ い, Tính từ な giữ な, và Danh từ phải thêm の.",
      notes: [
        "Thời của mệnh đề trước とき KHÔNG phụ thuộc vào thời của vế chính phía sau (VD: 子供のとき、よく泳ぎました = Hồi còn nhỏ tôi thường bơi — vẫn dùng 子供のとき chứ không dùng 子供だったとき).",
        "Có thể thêm は sau とき (～ときは) khi muốn nhấn mạnh tình huống thường lệ."
      ],
      examples: [
        {
          jp: "道を渡るとき、車に気を付けます。",
          reading: "みちをわたるとき、くるまにきをつけます。",
          romaji: "Michi o wataru toki, kuruma ni ki o tsukemasu.",
          vi: "Khi băng qua đường, tôi chú ý xe ô tô."
        },
        {
          jp: "わからないとき、先生に聞きます。",
          reading: "わからないとき、せんせいにききます。",
          romaji: "Wakaranai toki, sensei ni kikimasu.",
          vi: "Khi không hiểu bài, tôi hỏi thầy cô giáo."
        },
        {
          jp: "暇なとき、映画を見ます。雨のとき、家で勉強します。",
          reading: "ひまなとき、えいがをみます。あめのとき、いえでべんきょうします。",
          romaji: "Hima na toki, eiga o mimasu. Ame no toki, ie de benkyou shimasu.",
          vi: "Lúc rảnh rỗi tôi xem phim. Lúc trời mưa tôi học bài ở nhà."
        }
      ]
    },
    {
      id: "jp23-g2",
      pattern: "Vる とき、～  vs.  Vた とき、～",
      title: "2. Phân biệt trạng thái chưa hoàn thành (Vるとき) và đã hoàn thành (Vたとき)",
      explain: "Vるとき diễn tả thời điểm TRƯỚC khi hoặc ĐANG chuẩn bị thực hiện V (hành động V chưa hoàn tất). Ngược lại, Vたとき diễn tả thời điểm SAU KHI hành động V đã hoàn thành xong.",
      notes: [
        "So sánh kinh điển: ご飯を食べるとき、「いただきます」と言います (Khi bắt đầu ăn cơm -> nói Itadakimasu) vs. ご飯を食べたとき、「ごちそうさまでした」と言います (Khi đã ăn cơm xong -> nói Gochisousama deshita).",
        "Tương tự: 家へ帰るとき (trên đường sắp về nhà) vs. 家へ帰ったとき (khi đã về tới nhà -> nói「ただいま」)."
      ],
      examples: [
        {
          jp: "ご飯を食べるとき、「いただきます」と言います。",
          reading: "ごはんをたべるとき、「いただきます」といいます。",
          romaji: "Gohan o taberu toki, 'Itadakimasu' to iimasu.",
          vi: "Khi chuẩn bị ăn cơm thì nói 'Itadakimasu'."
        },
        {
          jp: "ご飯を食べたとき、「ごちそうさまでした」と言います。",
          reading: "ごはんをたべたとき、「ごちそうさまでした」といいます。",
          romaji: "Gohan o tabeta toki, 'Gochisousama deshita' to iimasu.",
          vi: "Khi đã ăn cơm xong thì nói 'Gochisousama deshita'."
        },
        {
          jp: "起きたとき、「おはよう」と言います。",
          reading: "おきたとき、「おはよう」といいます。",
          romaji: "Okita toki, 'Ohayou' to iimasu.",
          vi: "Khi thức dậy rồi thì nói 'Chào buổi sáng'."
        }
      ]
    },
    {
      id: "jp23-g3",
      pattern: "Vる ／ Vない ＋ と、～",
      title: "3. Điều kiện tất yếu, quy luật tự nhiên & chỉ đường: Hễ ~ thì sẽ...",
      explain: "Diễn tả kết quả tất yếu xảy ra ngay khi có điều kiện phía trước: thao tác máy móc, hiện tượng tự nhiên hiển nhiên, hoặc chỉ dẫn đường đi.",
      notes: [
        "QUY TẮC SỐNG CÒN TRONG ĐỀ THI JLPT: Vế sau của ～と TUYỆT ĐỐI KHÔNG ĐƯỢC dùng câu mang ý chí, mong muốn, rủ rê, mệnh lệnh hay nhờ vả (KHÔNG dùng ～たいです / ～ましょう / ～てください / ～ませんか)!",
        "Nếu vế sau là mệnh lệnh/ý chí, phải đổi sang dùng ～とき (Bài 23) hoặc ～たら (Bài 25)."
      ],
      examples: [
        {
          jp: "つまみを回すと、音が大きくなります。",
          reading: "つまみをまわすと、おとがおおきくなります。",
          romaji: "Tsumami o mawasu to, oto ga ookiku narimasu.",
          vi: "Hễ vặn núm xoay này thì âm thanh sẽ to lên."
        },
        {
          jp: "春になると、桜が咲きます。",
          reading: "はるになると、さくらがさきます。",
          romaji: "Haru ni naru to, sakura ga sakimasu.",
          vi: "Hễ sang xuân là hoa anh đào nở."
        },
        {
          jp: "まっすぐ行くと、右に駐車場があります。",
          reading: "まっすぐいくと、みぎにちゅうしゃじょうがあります。",
          romaji: "Massugu iku to, migi ni chuushajou ga arimasu.",
          vi: "Hễ đi thẳng thì ở bên phải sẽ có bãi đỗ xe."
        }
      ]
    },
    {
      id: "jp23-g4",
      pattern: "N (Địa điểm) を V (Động từ di chuyển)",
      title: "4. Di chuyển băng qua, dọc theo, rẽ tại một không gian (Trợ từ を)",
      explain: "Các động từ di chuyển như 渡ります (băng qua), 歩きます (đi bộ qua), 走ります (chạy qua), 散歩します (đi dạo trong), 曲がります (rẽ tại)... dùng trợ từ を để chỉ không gian mà người/vật đi xuyên qua.",
      notes: [
        "Cấu trúc rẽ tại giao lộ/góc phố: 交差点／角 を 右へ（に）曲がります (Rẽ phải tại ngã tư / góc phố)."
      ],
      examples: [
        {
          jp: "交差点を右へ曲がります。",
          reading: "こうさてんをみぎへまがります。",
          romaji: "Kousaten o migi e magarimasu.",
          vi: "Rẽ phải ở ngã tư."
        },
        {
          jp: "公園を散歩します。",
          reading: "こうえんをさんぽします。",
          romaji: "Kouen o sanpo shimasu.",
          vi: "Đi dạo quanh công viên."
        },
        {
          jp: "この橋を渡ると、右に電話があります。",
          reading: "このはしをわたると、みぎにでんわがあります。",
          romaji: "Kono hashi o wataru to, migi ni denwa ga arimasu.",
          vi: "Hễ đi qua cây cầu này thì bên phải có bốt điện thoại."
        }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại thực tế Bài 23: Cảm giác khi uống cafe & Hỏi đường đi市役所",
    contextVi: "Buổi sáng Hào mua cafe tại máy bán hàng tự động cùng Sato để tỉnh táo rồi hỏi đường tới Tòa thị chính (市役所) làm thủ tục bảo hiểm.",
    lines: [
      {
        speaker: "ハオ",
        jp: "佐藤さん、朝眠いとき、いつも何をしますか。",
        reading: "さとうさん、あさねむいとき、いつもなにをしますか。",
        romaji: "Satou-san, asa nemui toki, itsumo nani o shimasu ka.",
        vi: "Anh Sato ơi, buổi sáng khi buồn ngủ anh thường làm gì?"
      },
      {
        speaker: "佐藤",
        jp: "眠いときは熱いコーヒーを飲みます。コーヒーを飲むと、すぐ元気になりますよ。",
        reading: "ねむいときはあついコーヒーをのみます。コーヒーをのむと、すぐげんきになりますよ。",
        romaji: "Nemui toki wa atsui koohii o nomimasu. Koohii o nomu to, sugu genki ni narimasu yo.",
        vi: "Lúc buồn ngủ tôi uống cà phê nóng. Hễ uống cà phê vào là tỉnh táo khỏe khoắn ngay đấy."
      },
      {
        speaker: "ハオ",
        jp: "いいですね。あっ、この機械はどうやって使いますか。細かいお金がありませんが…",
        reading: "いいですね。あっ、このきかいはどうやってつかいますか。こまかいおかねがありませんが…",
        romaji: "Ii desu ne. A', kono kikai wa dou yatte tsukaimasu ka. Komakai okane ga arimasen ga...",
        vi: "Hay quá. Á, chiếc máy này dùng thế nào vậy anh? Em không có tiền lẻ..."
      },
      {
        speaker: "佐藤",
        jp: "カードに触ると払うことができますよ。それから、この赤いボタンを押すとコーヒーが出ます。",
        reading: "カードにさわるとはらうことができますよ。それから、このあかいボタンをおすとコーヒーがでます。",
        romaji: "Kaado ni sawaru to harau koto ga dekimasu yo. Sorekara, kono akai botan o osu to koohii ga demasu.",
        vi: "Hễ chạm thẻ vào là thanh toán được đấy. Sau đó hễ bấm nút màu đỏ này là cà phê sẽ chảy ra."
      },
      {
        speaker: "ハオ",
        jp: "本当だ、便利ですね！ところで、これから保険証の手続きをしに市役所へ行くんですが、道を教えてください。",
        reading: "ほんとうだ、べんりですね！ところで、これからほけんしょうのてつづきをしにしやくしょへいくんですが、みちをおしえてください。",
        romaji: "Hontou da, benri desu ne! Tokorode, korekara hokenshou no tetsuzuki o shi ni shiyakusho e iku n desu ga, michi o oshiete kudasai.",
        vi: "Thật kìa, tiện quá! Nhân tiện, lát nữa em định tới Tòa thị chính làm thủ tục thẻ bảo hiểm, anh chỉ đường giúp em nhé."
      },
      {
        speaker: "佐藤",
        jp: "あの橋を渡って、二つ目の交差点を右へ曲がると、左に市役所がありますよ。",
        reading: "あのはしをわたって、ふたつめのこうさてんをみぎへまがると、ひだりにしやくしょがありますよ。",
        romaji: "Ano hashi o watatte, futatsu-me no kousaten o migi e magaru to, hidari ni shiyakusho ga arimasu yo.",
        vi: "Đi qua cây cầu kia, hễ rẽ phải ở ngã tư thứ hai thì bên trái sẽ có Tòa thị chính nhé."
      }
    ]
  },
  drills: [
    {
      id: "jp23-d1",
      viPrompt: "Khi lắp pin vào thì sẽ chạy. (入れる)",
      hint: "Thao tác máy móc tất yếu dùng Vる + と: 電池を入れると、...",
      jpAnswer: "電池を入れると、動きます。",
      readingAnswer: "でんちをいれると、うごきます。",
      romajiAnswer: "Denchi o ireru to, ugokimasu.",
      acceptedAnswers: [
        "電池を入れると、動きます。",
        "電池を入れると動きます。",
        "でんちをいれると、うごきます。",
        "でんちをいれるとうごきます。"
      ],
      explain: "Khi lắp pin vào máy móc chạy là kết quả tất yếu nên dùng Vると (電池を入れると、動きます)."
    },
    {
      id: "jp23-d2",
      viPrompt: "Hễ mà ấn nút này thì cửa sẽ mở. (ボタン)",
      hint: "Ấn nút ボタン + を押すと、ドアが開きます",
      jpAnswer: "ボタンを押すと、ドアが開きます。",
      readingAnswer: "ボタンをおすと、ドアがあきます。",
      romajiAnswer: "Botan o osu to, doa ga akimasu.",
      acceptedAnswers: [
        "ボタンを押すと、ドアが開きます。",
        "このボタンを押すと、ドアが開きます。",
        "ボタンを押すとドアが開きます。",
        "ボタンをおすと、ドアがあきます。",
        "ボタンをおすと、ドアがひらきます。",
        "このボタンをおすと、ドアがあきます。"
      ],
      explain: "Thao tác nút bấm máy móc dùng Vると: （この）ボタンを押すと、ドアが開きます (開きます đọc là あきます hoặc ひらきます)."
    },
    {
      id: "jp23-d3",
      viPrompt: "Khi buồn ngủ thì tôi sẽ đi dạo ở bên ngoài. (外で)",
      hint: "Tính từ い (眠い) giữ nguyên い + とき（は）",
      jpAnswer: "眠いときは外で散歩します。",
      readingAnswer: "ねむいときはそとでさんぽします。",
      romajiAnswer: "Nemui toki wa soto de sanpo shimasu.",
      acceptedAnswers: [
        "眠いときは外で散歩します。",
        "眠いとき、外で散歩します。",
        "眠い時は外で散歩します。",
        "ねむいときはそとでさんぽします。",
        "ねむいとき、そとでさんぽします。"
      ],
      explain: "眠い là tính từ đuôi い nên kết hợp trực tiếp với とき（は）: 眠いときは外で散歩します."
    },
    {
      id: "jp23-d4",
      viPrompt: "Nếu mà làm việc trong thời gian dài thì sẽ mệt. (疲れます)",
      hint: "Quy luật tự nhiên của cơ thể: 長い時間仕事をすると + 疲れます",
      jpAnswer: "長い時間仕事をすると疲れます。",
      readingAnswer: "ながいじかんしごとをするとつかれます。",
      romajiAnswer: "Nagai jikan shigoto o suru to tsukaremasu.",
      acceptedAnswers: [
        "長い時間仕事をすると疲れます。",
        "長い時間仕事をすると、疲れます。",
        "ながいじかんしごとをするとつかれます。",
        "ながいじかんしごとをすると、つかれます。"
      ],
      explain: "Làm việc thời gian dài tất yếu dẫn tới mệt mỏi -> dùng 長い時間仕事をすると疲れます."
    },
    {
      id: "jp23-d5",
      viPrompt: "Anh ấy vì bận rộn nên chẳng có thời gian chơi với con. (遊ぶ)",
      hint: "Kết hợp ～ですから với mẫu Bài 22: 子供と遊ぶ時間がありません",
      jpAnswer: "彼は忙しいですから、子供と遊ぶ時間がありません。",
      readingAnswer: "かれはいそがしいですから、こどもとあそぶじかんがありません。",
      romajiAnswer: "Kare wa isogashii desu kara, kodomo to asobu jikan ga arimasen.",
      acceptedAnswers: [
        "彼は忙しいですから、子供と遊ぶ時間がありません。",
        "彼は忙しいから、子供と遊ぶ時間がありません。",
        "かれはいそがしいですから、こどもとあそぶじかんがありません。"
      ],
      explain: "Ôn tập kết hợp mệnh đề lý do ～ですから và mệnh đề bổ nghĩa cho 時間: 子供と遊ぶ時間がありません."
    }
  ],
  quiz: [
    {
      id: "jp23-q1",
      q: "Chọn đáp án đúng: 「＿＿＿とき、いつも図書館で本を読みます。」",
      options: ["A. 暇", "B. 暇だ", "C. 暇な", "D. 暇の"],
      correct: 2,
      explain: "暇 là tính từ đuôi な nên khi bổ nghĩa cho とき bắt buộc phải giữ な: 暇なとき."
    },
    {
      id: "jp23-q2",
      q: "Chọn đáp án đúng: 「＿＿＿とき、よく川で泳ぎました。」",
      options: ["A. 子供", "B. 子供だ", "C. 子供な", "D. 子供の"],
      correct: 3,
      explain: "Danh từ 子供 khi đứng trước とき phải nối bằng trợ từ の: 子供のとき."
    },
    {
      id: "jp23-q3",
      q: "Điền dạng đúng để hợp ngữ cảnh: 「うちへ＿＿＿とき、『ただいま』と言います。」",
      options: ["A. 帰る", "B. 帰った", "C. 帰らない", "D. 帰って"],
      correct: 1,
      explain: "Câu『ただいま』(Con đã về rồi đây) chỉ nói SAU KHI đã đặt chân về tới nhà, nên phải dùng thể quá khứ 帰ったとき."
    },
    {
      id: "jp23-q4",
      q: "Câu nào sau đây SAI ngữ pháp khi dùng「～と」?",
      options: [
        "A. 冬になると、雪が降ります。",
        "B. このボタンを押すと、お釣りが出ます。",
        "C. 右へ曲がると、郵便局があります。",
        "D. 時間があると、映画を見に行きましょう。"
      ],
      correct: 3,
      explain: "Vế sau của ～と KHÔNG ĐƯỢC dùng câu rủ rê/ý chí/mệnh lệnh như 見に行きましょう (phải dùng 時間があったら hoặc 時間があるとき)."
    },
    {
      id: "jp23-q5",
      q: "Điền trợ từ đúng: 「あの白い橋＿＿＿渡って、二つ目の角＿＿＿左へ曲がってください。」",
      options: ["A. を ／ を", "B. に ／ で", "C. で ／ に", "D. へ ／ を"],
      correct: 0,
      explain: "Cả hai động từ di chuyển 渡ります (qua cầu) và 曲がります (rẽ ở góc đường) đều dùng trợ từ を cho địa điểm đi qua."
    },
    {
      id: "jp23-q6",
      q: "Điền trợ từ đúng: 「危ないですから、この機械＿＿＿触らないでください。」",
      options: ["A. を", "B. に", "C. で", "D. が"],
      correct: 1,
      explain: "Động từ 触ります (sờ, chạm vào cái gì) luôn đi với trợ từ に: 機械に触らないでください."
    },
    {
      id: "jp23-q7",
      q: "Điền trợ từ đúng: 「言葉の意味がわからないとき、先生＿＿＿聞きます。」",
      options: ["A. を", "B. が", "C. に", "D. で"],
      correct: 2,
      explain: "Hỏi ai đó dùng N (người) に 聞きます: 先生に聞きます."
    },
    {
      id: "jp23-q8",
      q: "Từ nào dưới đây có nghĩa là「Tiền lẻ」?",
      options: ["A. 保険証", "B. 駐車場", "C. 細かいお金", "D. 交差点"],
      correct: 2,
      explain: "細かいお金 (こまかいおかね) là tiền lẻ; 保険証 = thẻ bảo hiểm; 駐車場 = bãi đỗ xe; 交差点 = ngã tư."
    },
    {
      id: "jp23-q9",
      q: "Theo phần Văn hóa Bài 23, du học sinh muốn đi làm thêm hợp pháp ngoài giờ học ở Nhật cần xin giấy phép gì?",
      options: [
        "A. 資格外活動許可証 (しかくがいかつどうきょかしょう)",
        "B. 運転免許証 (うんてんめんきょしょう)",
        "C. 学生証 (がくせいしょう)",
        "D. 図書カード (としょカード)"
      ],
      correct: 0,
      explain: "資格外活動許可証 là Giấy phép hoạt động ngoài tư cách lưu trú, bắt buộc phải xin để du học sinh được đi làm thêm."
    },
    {
      id: "jp23-q10",
      q: "Sau khi nhận 在留カード (Thẻ lưu trú), người cư trú tại Nhật cần mang thẻ tới đâu để đăng ký địa chỉ và 国民健康保険?",
      options: ["A. 大使館 (Đại sứ quán)", "B. 市役所 (Tòa thị chính)", "C. 図書館 (Thư viện)", "D. 郵便局 (Bưu điện)"],
      correct: 1,
      explain: "Cư dân phải đem 在留カード tới 市役所 (Trung tâm hành chính thành phố / Tòa thị chính) nơi cư trú để đăng ký lưu trú và Bảo hiểm sức khỏe quốc dân."
    }
  ]
});

window.registerJpLesson({
  lesson: 24,
  phaseId: "jp_p5",
  title: "Bài 24: Làm ơn hãy nói tiếng Nhật (Cho – Nhận ân huệ Vてあげます・もらいます・くれます)",
  summary: "Làm chủ hệ thống động từ cho – nhận đồ vật (くれます) và cho – nhận hành động/ân huệ (Vてあげます・Vてもらいます・Vてくれます), cách nhờ vả lịch sự Vてくれませんか／Vてもらえませんか cùng các câu giao tiếp đời thường quanh bữa ăn.",
  videos: [
    "Bản sao của 2 Từ vựng.mp4_2_2.mp4",
    "Bản sao của 3 Ngữ pháp.mp4_2.mp4",
    "Bản sao của 4 Nâng cao Mina bài 24.MP4_2.mp4",
    "Bản sao của 5 Hội thoại.mp4_2_2.mp4",
    "Bản sao của 6 Nghe hiểu.mp4_2_2.mp4",
    "Bản sao của 7 Đọc hiểu.mp4"
  ],
  vocab: [
    { id: "jp24-v1", kana: "くれます", kanji: "くれます", romaji: "kuremasu", hanViet: "", meaning: "Cho, tặng (cho tôi hoặc người trong gia đình tôi) (Nhóm II)", group: "Động từ Cho - Nhận" },
    { id: "jp24-v2", kana: "くださいます", kanji: "くださいます", romaji: "kudasaimasu", hanViet: "", meaning: "Cho, tặng (tôi) — kính ngữ trang trọng của くれます", group: "Động từ Cho - Nhận" },
    { id: "jp24-v3", kana: "いただきます", kanji: "いただきます", romaji: "itadakimasu", hanViet: "ĐỈNH", meaning: "Nhận — khiêm nhường ngữ của もらいます", group: "Động từ Cho - Nhận" },
    { id: "jp24-v4", kana: "つれていきます", kanji: "連れて行きます", romaji: "tsurete ikimasu", hanViet: "LIÊN HÀNH", meaning: "Dẫn đi (dẫn ai đó đi tới đâu) (Nhóm I)", group: "Động từ" },
    { id: "jp24-v5", kana: "つれてきます", kanji: "連れて来ます", romaji: "tsurete kimasu", hanViet: "LIÊN LAI", meaning: "Dẫn đến (dẫn ai đó tới đây) (Nhóm III)", group: "Động từ" },
    { id: "jp24-v6", kana: "おくります", kanji: "送ります", romaji: "okurimasu", hanViet: "TỐNG", meaning: "Đưa đi, tiễn (人を駅まで送ります = tiễn ai ra ga) (Nhóm I)", group: "Động từ" },
    { id: "jp24-v7", kana: "しょうかいします", kanji: "紹介します", romaji: "shoukai shimasu", hanViet: "GIỚI THIỆU", meaning: "Giới thiệu (ai đó) (Nhóm III)", group: "Động từ" },
    { id: "jp24-v8", kana: "あんないします", kanji: "案内します", romaji: "annai shimasu", hanViet: "ÁN NỘI", meaning: "Hướng dẫn, dẫn đường, đưa đi tham quan (Nhóm III)", group: "Động từ" },
    { id: "jp24-v9", kana: "せつめいします", kanji: "説明します", romaji: "setsumei shimasu", hanViet: "THUYẾT MINH", meaning: "Giải thích, trình bày (Nhóm III)", group: "Động từ" },
    { id: "jp24-v10", kana: "いれます", kanji: "入れます", romaji: "iremasu", hanViet: "NHẬP", meaning: "Pha (cà phê, trà); cho thêm vào (muối, đường) (Nhóm II)", group: "Động từ" },
    { id: "jp24-v11", kana: "おかし", kanji: "お菓子", romaji: "okashi", hanViet: "QUẢ TỬ", meaning: "Bánh kẹo", group: "Đồ ăn & Đồ vật" },
    { id: "jp24-v12", kana: "おべんとう", kanji: "お弁当", romaji: "obentou", hanViet: "BIỆN ĐƯƠNG", meaning: "Cơm hộp", group: "Đồ ăn & Đồ vật" },
    { id: "jp24-v13", kana: "しお", kanji: "塩", romaji: "shio", hanViet: "DIÊM", meaning: "Muối", group: "Đồ ăn & Đồ vật" },
    { id: "jp24-v14", kana: "さとう", kanji: "砂糖", romaji: "satou", hanViet: "SA ĐƯỜNG", meaning: "Đường", group: "Đồ ăn & Đồ vật" },
    { id: "jp24-v15", kana: "ようふく", kanji: "洋服", romaji: "youfuku", hanViet: "DƯƠNG PHỤC", meaning: "Quần áo kiểu Tây, âu phục", group: "Đồ ăn & Đồ vật" },
    { id: "jp24-v16", kana: "ゆびわ", kanji: "指輪", romaji: "yubiwa", hanViet: "CHỈ LUÂN", meaning: "Chiếc nhẫn", group: "Đồ ăn & Đồ vật" },
    { id: "jp24-v17", kana: "ふとん", kanji: "布団", romaji: "futon", hanViet: "BỐ ĐOÀN", meaning: "Chăn đệm kiểu Nhật", group: "Đồ ăn & Đồ vật" },
    { id: "jp24-v18", kana: "おおさかじょう", kanji: "大阪城", romaji: "Oosaka-jou", hanViet: "ĐẠI PHẢN THÀNH", meaning: "Lâu đài Osaka", group: "Địa danh & Dịp lễ" },
    { id: "jp24-v19", kana: "ははのひ", kanji: "母の日", romaji: "Haha no hi", hanViet: "MẪU NHẬT", meaning: "Ngày của Mẹ", group: "Địa danh & Dịp lễ" },
    { id: "jp24-v20", kana: "よみかた", kanji: "読み方", romaji: "yomikata", hanViet: "ĐỘC PHƯƠNG", meaning: "Cách đọc", group: "Từ vựng mở rộng" },
    { id: "jp24-v21", kana: "つくりかた", kanji: "作り方", romaji: "tsukurikata", hanViet: "TÁC PHƯƠNG", meaning: "Cách làm, cách chế biến", group: "Từ vựng mở rộng" },
    { id: "jp24-v22", kana: "ぜんぶ", kanji: "全部", romaji: "zenbu", hanViet: "TOÀN BỘ", meaning: "Toàn bộ, tất cả", group: "Từ vựng mở rộng" },
    { id: "jp24-v23", kana: "おなじ", kanji: "同じ", romaji: "onaji", hanViet: "ĐỒNG", meaning: "Giống nhau (これと同じ布団 = cái chăn giống cái này)", group: "Từ vựng mở rộng" },
    { id: "jp24-v24", kana: "おなかがすいた", kanji: "お腹が空いた", romaji: "onaka ga suita", hanViet: "PHÚC KHÔNG", meaning: "Đói bụng quá!", group: "Văn hóa - Giao tiếp hàng ngày (3)" },
    { id: "jp24-v25", kana: "おなかがいっぱい", kanji: "お腹がいっぱい", romaji: "onaka ga ippai", hanViet: "PHÚC", meaning: "No bụng quá!", group: "Văn hóa - Giao tiếp hàng ngày (3)" },
    { id: "jp24-v26", kana: "のどがかわいた", kanji: "のどが渇いた", romaji: "nodo ga kawaita", hanViet: "KHÁT", meaning: "Khát nước quá!", group: "Văn hóa - Giao tiếp hàng ngày (3)" },
    { id: "jp24-v27", kana: "いただきます", kanji: "いただきます", romaji: "itadakimasu", hanViet: "", meaning: "Mời cả nhà dùng bữa ạ! (nói trước khi ăn)", group: "Văn hóa - Giao tiếp hàng ngày (3)" },
    { id: "jp24-v28", kana: "ごちそうさまでした", kanji: "ごちそうさまでした", romaji: "gochisousama deshita", hanViet: "", meaning: "Cảm ơn vì bữa ăn ngon ạ! (nói sau khi ăn)", group: "Văn hóa - Giao tiếp hàng ngày (3)" }
  ],
  grammar: [
    {
      id: "jp24-g1",
      pattern: "N1 (Người cho) が／は （わたしに） N2 (Vật) を くれます（くださいます）",
      title: "1. Ai đó tặng đồ vật cho TÔI (hoặc người thân trong gia đình tôi): ～くれます",
      explain: "Ở Bài 7, あげます dùng khi tôi tặng người khác hoặc người khác tặng nhau. Nhưng khi người khác tặng quà hướng VỀ PHÍA TÔI (わたし) hoặc người thân của tôi (父・母・兄・妹...), tiếng Nhật BẮT BUỘC dùng くれます (kính ngữ với bề trên: くださいます), KHÔNG dùng あげます!",
      notes: [
        "Vì くれます đã ngầm hiểu người nhận là phía 'tôi', cụm わたしに thường được lược bỏ.",
        "Lưu ý đồng nghĩa khi hỏi: だれがくれましたか (Ai đã tặng bạn?) = だれにもらいましたか (Bạn nhận được từ ai?)."
      ],
      examples: [
        {
          jp: "恋人が指輪をくれました。",
          reading: "こいびとがゆびわをくれました。",
          romaji: "Koibito ga yubiwa o kuremashita.",
          vi: "Người yêu đã tặng nhẫn cho tôi."
        },
        {
          jp: "父がお金をくれました。母が本をくれました。",
          reading: "ちちがおかねをくれました。ははがほんをくれました。",
          romaji: "Chichi ga okane o kuremashita. Haha ga hon o kuremashita.",
          vi: "Bố cho tôi tiền. Mẹ tặng tôi sách."
        },
        {
          jp: "社長が時計をくださいました。",
          reading: "しゃちょうがとけいをくださいました。",
          romaji: "Shachou ga tokei o kudasaimashita.",
          vi: "Giám đốc đã tặng cho tôi chiếc đồng hồ."
        }
      ]
    },
    {
      id: "jp24-g2",
      pattern: "N1 は N2 に Vてあげます",
      title: "2. Làm giúp ai điều gì (Trao đi hành động có ích): Vてあげます",
      explain: "Ghép Động từ thể て + あげます để diễn tả N1 làm một hành động V vì lợi ích và thiện ý dành cho N2 ('làm ~ giúp cho ai').",
      notes: [
        "Không dùng Vてあげます trực tiếp với cấp trên/giáo viên khi nói trước mặt họ vì dễ gây cảm giác bề trên ban ơn (khi đó dùng お手伝いしましょうか = Để em giúp thầy/anh nhé?)."
      ],
      examples: [
        {
          jp: "私は友達に日本語の勉強を教えてあげました。",
          reading: "わたしはともだちににほんごのべんきょうをおしえてあげました。",
          romaji: "Watashi wa tomodachi ni Nihongo no benkyou o oshiete agemashita.",
          vi: "Tôi đã chỉ dạy việc học tiếng Nhật cho người bạn."
        },
        {
          jp: "ランさんはATMの使い方がわかりませんから、説明してあげます。",
          reading: "ランさんはATMのつかいかたがわかりませんから、せつめいしてあげます。",
          romaji: "Ran-san wa ATM no tsukaikata ga wakarimasen kara, setsumei shite agemasu.",
          vi: "Vì Lan không biết cách dùng cây ATM nên tôi giải thích giúp bạn ấy."
        },
        {
          jp: "子供はお腹が空いていますから、ご飯を作ってあげます。",
          reading: "こどもはおなかがすいていますから、ごはんをつくってあげます。",
          romaji: "Kodomo wa onaka ga suite imasu kara, gohan o tsukutte agemasu.",
          vi: "Vì bọn trẻ đang đói bụng nên tôi nấu cơm cho chúng."
        }
      ]
    },
    {
      id: "jp24-g3",
      pattern: "N1 は N2 に Vてもらいます（Vていただきます）",
      title: "3. Nhận sự giúp đỡ từ ai (Được ai đó làm gì cho): Vてもらいます",
      explain: "Chủ ngữ N1 là NGƯỜI NHẬN lợi ích (thường là わたし, có thể lược bỏ), còn N2 (đi với に) là NGƯỜI THỰC HIỆN hành động giúp N1. Thể hiện lòng biết ơn khi mình nhờ và được ai đó giúp.",
      notes: [
        "Khi người giúp N2 là cấp trên, thầy cô, trưởng phòng... có thể dùng khiêm nhường ngữ trang trọng Vていただきます (VD: 課長に工場を案内していただきました)."
      ],
      examples: [
        {
          jp: "私は病気ですから、ズンさんに掃除してもらいました。",
          reading: "わたしはびょうきですから、ズンさんにそうじしてもらいました。",
          romaji: "Watashi wa byouki desu kara, Zun-san ni souji shite moraimashita.",
          vi: "Vì tôi bị ốm nên đã nhờ và được anh Dũng dọn dẹp giúp."
        },
        {
          jp: "私は中国語がわかりませんから、先生に手紙を読んでもらいました。",
          reading: "わたしはちゅうごくごがわかりませんから、せんせいにてがみをよんでもらいました。",
          romaji: "Watashi wa Chuugokugo ga wakarimasen kara, sensei ni tegami o yonde moraimashita.",
          vi: "Vì không biết tiếng Trung nên tôi đã nhờ thầy giáo đọc bức thư giúp."
        },
        {
          jp: "父に日本に連れて行ってもらいました。",
          reading: "ちちににほんにつれていってもらいました。",
          romaji: "Chichi ni Nihon ni tsurete itte moraimashita.",
          vi: "Tôi đã được bố dẫn đi Nhật Bản."
        }
      ]
    },
    {
      id: "jp24-g4",
      pattern: "N1 が／は （わたしに） Vてくれます ＆ Vてくれませんか／Vてもらえませんか",
      title: "4. Ai đó chủ động làm giúp tôi & Mẫu nhờ vả lịch sự: Có thể làm giúp tôi... không?",
      explain: "N1 が Vてくれます nhấn mạnh N1 (chủ ngữ đi với が) chủ động, tốt bụng làm hành động V giúp tôi (hoặc người nhà tôi). Từ đó phát triển thành mẫu câu nhờ vả cực kỳ lịch sự và tự nhiên: Vてくれませんか / Vてもらえませんか ('Anh/chị có thể làm giúp tôi... được không?').",
      notes: [
        "So sánh chủ ngữ: 友達に本を貸してもらいました (Tôi được bạn cho mượn -> Bạn đi với に) vs. 友達が本を貸してくれました (Bạn tốt bụng cho tôi mượn -> Bạn đi với が).",
        "Thang độ lịch sự khi nhờ vả ('Hộ cái...'): Vてくれる？ (thân mật) < Vてくれませんか < Vてもらえませんか (lịch sự, mềm mỏng hơn cả Vてください)."
      ],
      examples: [
        {
          jp: "日本人が地図を書いてくれました。",
          reading: "にほんじんがちずをかいてくれました。",
          romaji: "Nihonjin ga chizu o kaite kuremashita.",
          vi: "Một người Nhật đã vẽ bản đồ chỉ đường giúp tôi."
        },
        {
          jp: "おばあちゃんがお弁当を買ってくれました。",
          reading: "おばあちゃんがおべんとうをかってくれました。",
          romaji: "Obaachan ga obentou o katte kuremashita.",
          vi: "Bà đã mua cơm hộp cho tôi."
        },
        {
          jp: "すみません、電気を消してもらえませんか。",
          reading: "すみません、でんきをけしてもらえませんか。",
          romaji: "Sumimasen, denki o keshite moraemasen ka.",
          vi: "Xin lỗi, bạn có thể tắt đèn giúp tôi được không?"
        }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại thực tế Bài 24: Làm ơn hãy nói tiếng Nhật!",
    contextVi: "Nam sang Osaka thăm người bạn Nhật là Ken. Vì muốn luyện phản xạ tiếng Nhật, Nam nhờ Ken nói hoàn toàn bằng tiếng Nhật và hướng dẫn tham quan Lâu đài Osaka.",
    lines: [
      {
        speaker: "ケン",
        jp: "ナムさん、ようこそ大阪へ！英語で話しましょうか。",
        reading: "ナムさん、ようこそおおさかへ！えいごではなしましょうか。",
        romaji: "Namu-san, youkoso Oosaka e! Eigo de hanashimashou ka.",
        vi: "Chào mừng Nam đến với Osaka! Chúng mình nói chuyện bằng tiếng Anh nhé?"
      },
      {
        speaker: "ナム",
        jp: "日本語の練習をしたいですから、日本語で話してくれませんか。わからないとき、意味を教えてもらえませんか。",
        reading: "にほんごのれんしゅうをしたいですから、にほんごではなしてくれませんか。わからないとき、いみをおしえてもらえませんか。",
        romaji: "Nihongo no renshuu o shitai desu kara, Nihongo de hanashite kuremasen ka. Wakaranai toki, imi o oshiete moraemasen ka.",
        vi: "Vì mình muốn luyện tiếng Nhật nên làm ơn hãy nói bằng tiếng Nhật giúp mình được không? Lúc nào mình không hiểu, cậu giải thích ý nghĩa giúp mình nhé?"
      },
      {
        speaker: "ケン",
        jp: "もちろん！じゃあ、今日は大阪城を案内してあげますよ。",
        reading: "もちろん！じゃあ、きょうはおおさかじょうをあんないしてあげますよ。",
        romaji: "Mochiron! Jaa, kyou wa Oosaka-jou o annai shite agemasu yo.",
        vi: "Tất nhiên rồi! Vậy hôm nay mình sẽ dẫn cậu đi tham quan Lâu đài Osaka nhé."
      },
      {
        speaker: "ナム",
        jp: "ありがとう！あっ、もう１２時ですね。お腹が空いたなあ。",
        reading: "ありがとう！あっ、もうじゅうにじですね。おなかがすいたなあ。",
        romaji: "Arigatou! A', mou juuni-ji desu ne. Onaka ga suita naa.",
        vi: "Cảm ơn cậu! Á, đã 12 giờ rồi nhỉ. Đói bụng quá đi mất."
      },
      {
        speaker: "ケン",
        jp: "今朝、母がナムさんにもお弁当を作ってくれましたよ。公園で一緒に食べましょう！",
        reading: "けさ、ははがナムさんにもおべんとうをつくってくれましたよ。こうえんでいっしょにたべましょう！",
        romaji: "Kesa, haha ga Namu-san ni mo obentou o tsukutte kuremashita yo. Kouen de issho ni tabemashou!",
        vi: "Sáng nay mẹ mình có làm cơm hộp cho cả Nam nữa đấy. Chúng mình ra công viên cùng ăn nhé!"
      },
      {
        speaker: "ナム",
        jp: "えっ、本当？うれしいです！いただきます！",
        reading: "えっ、ほんとう？うれしいです！いただきます！",
        romaji: "E', hontou? Ureshii desu! Itadakimasu!",
        vi: "Hả, thật á? Vui quá! Xin phép dùng bữa ạ!"
      }
    ]
  },
  drills: [
    {
      id: "jp24-d1",
      viPrompt: "Vào ngày của Mẹ, tôi đã dẫn Mẹ đi tới Osaka. (連れていく)",
      hint: "Làm điều có ích cho Mẹ: 母の日にお母さんを大阪に + 連れていってあげました",
      jpAnswer: "母の日にお母さんを大阪に連れていってあげました。",
      readingAnswer: "ははのひにおかあさんをおおさかにつれていってあげました。",
      romajiAnswer: "Haha no hi ni okaasan o Oosaka ni tsurete itte agemashita.",
      acceptedAnswers: [
        "母の日にお母さんを大阪に連れていってあげました。",
        "母の日にお母さんを大阪に連れて行ってあげました。",
        "母の日に母を大阪に連れて行ってあげました。",
        "母の日にお母さんを大阪へ連れて行ってあげました。",
        "ははのひにおかあさんをおおさかにつれていってあげました。"
      ],
      explain: "Dẫn ai đi đâu dùng 人を Địa điểm に／へ 連れて行きます; làm vì niềm vui của mẹ nên chia Vてあげました."
    },
    {
      id: "jp24-d2",
      viPrompt: "Có thể cho thêm một chút muối và đường vào được không? (もうすこし)",
      hint: "Nhờ vả lịch sự với 入れてくれませんか (hoặc 入れてもらえませんか)",
      jpAnswer: "塩と砂糖をもうすこし入れてくれませんか。",
      readingAnswer: "しおとさとうをもうすこしいれてくれませんか。",
      romajiAnswer: "Shio to satou o mou sukoshi irete kuremasen ka.",
      acceptedAnswers: [
        "塩と砂糖をもうすこし入れてくれませんか。",
        "塩と砂糖をもう少し入れてくれませんか。",
        "塩と砂糖をもうすこし入れてもらえませんか。",
        "塩と砂糖をもう少し入れてもらえませんか。",
        "しおとさとうをもうすこしいれてくれませんか。"
      ],
      explain: "Cho thêm gia vị vào dùng 入れます -> nhờ ai làm giúp mình một cách lịch sự là 入れてくれませんか / 入れてもらえませんか."
    },
    {
      id: "jp24-d3",
      viPrompt: "Có thể chỉ cho tôi cách đọc và ý nghĩa của từ vựng này được không? (読み方)",
      hint: "この言葉の意味と読み方を + 教えてくれませんか",
      jpAnswer: "この言葉の意味と読み方を教えてくれませんか。",
      readingAnswer: "このことばのいみとよみかたをおしえてくれませんか。",
      romajiAnswer: "Kono kotoba no imi to yomikata o oshiete kuremasen ka.",
      acceptedAnswers: [
        "この言葉の意味と読み方を教えてくれませんか。",
        "この言葉の読み方と意味を教えてくれませんか。",
        "この言葉の意味と読み方を教えてもらえませんか。",
        "この言葉の読み方と意味を教えてもらえませんか。",
        "このことばのいみとよみかたをおしえてくれませんか。"
      ],
      explain: "Nhờ người nghe chỉ dạy cho mình một cách lịch sự dùng 教えてくれませんか (hoặc 教えてもらえませんか)."
    },
    {
      id: "jp24-d4",
      viPrompt: "Khi còn nhỏ, ai đã dạy bạn cách nấu ăn thế? (だれ)",
      hint: "子供の時、だれに + 料理の作り方を教えてもらいましたか",
      jpAnswer: "子供の時、だれに料理の作り方を教えてもらいましたか。",
      readingAnswer: "こどものとき、だれにりょうりのつくりかたをおしえてもらいましたか。",
      romajiAnswer: "Kodomo no toki, dare ni ryouri no tsukurikata o oshiete moraimashita ka.",
      acceptedAnswers: [
        "子供の時、だれに料理の作り方を教えてもらいましたか。",
        "子供のとき、だれに料理の作り方を教えてもらいましたか。",
        "子供の時、誰に料理の作り方を教えてもらいましたか。",
        "子供の時、だれが料理の作り方を教えてくれましたか。",
        "こどものとき、だれにりょうりのつくりかたをおしえてもらいましたか。"
      ],
      explain: "Khi hỏi 'Bạn được ai dạy cho?' dùng だれに～教えてもらいましたか (tương đương với だれが～教えてくれましたか)."
    },
    {
      id: "jp24-d5",
      viPrompt: "Có thể mua cho tôi cái chăn giống cái này được không? (同じ)",
      hint: "'Giống cái này' là これと同じ + ふとん + を買ってもらえませんか",
      jpAnswer: "これと同じふとんをかってもらえませんか。",
      readingAnswer: "これとおなじふとんをかってもらえませんか。",
      romajiAnswer: "Kore to onaji futon o katte moraemasen ka.",
      acceptedAnswers: [
        "これと同じふとんをかってもらえませんか。",
        "これと同じふとんを買ってもらえませんか。",
        "これと同じ布団を買ってもらえませんか。",
        "これと同じ布団を買ってくれませんか。",
        "これとおなじふとんをかってもらえませんか。"
      ],
      explain: "同じ (giống nhau) bổ nghĩa trực tiếp cho danh từ KHÔNG có の/な (これと同じふとん); nhờ mua giúp lịch sự dùng 買ってもらえませんか."
    }
  ],
  quiz: [
    {
      id: "jp24-q1",
      q: "Chọn động từ đúng: 「誕生日に 彼女が（わたしに）セーターを＿＿＿。」",
      options: ["A. あげました", "B. もらいました", "C. くれました", "D. やりました"],
      correct: 2,
      explain: "Khi người khác (彼女が) là chủ ngữ tặng quà hướng về phía TÔI (わたしに), bắt buộc dùng くれました."
    },
    {
      id: "jp24-q2",
      q: "Chọn trợ từ đúng: 「私は 田中さん＿＿＿大阪城を案内してもらいました。」",
      options: ["A. が", "B. に", "C. を", "D. で"],
      correct: 1,
      explain: "Với Vてもらいました, người thực hiện hành động giúp mình (田中さん) được đánh dấu bằng trợ từ に."
    },
    {
      id: "jp24-q3",
      q: "Chọn trợ từ đúng: 「雨のとき、チャンさん＿＿＿傘を貸してくれました。」",
      options: ["A. が", "B. に", "C. を", "D. へ"],
      correct: 0,
      explain: "Với Vてくれました, người làm giúp mình (チャンさん) đóng vai trò chủ ngữ của câu nên đi với trợ từ が (hoặc は)."
    },
    {
      id: "jp24-q4",
      q: "Bà lão xách hành lý nặng ở nhà ga, bạn xách giúp bà. Bạn kể lại việc mình làm như thế nào?",
      options: [
        "A. おばあさんに荷物を持ってあげました。",
        "B. おばあさんに荷物を持ってもらいました。",
        "C. おばあさんが荷物を持ってくれました。",
        "D. おばあさんに荷物をくれました。"
      ],
      correct: 0,
      explain: "Mình là người thực hiện hành động giúp người khác -> dùng N に Vてあげました (おばあさんに荷物を持ってあげました)."
    },
    {
      id: "jp24-q5",
      q: "Câu nào tương đương nghĩa với「だれがこの時計をくれましたか」?",
      options: [
        "A. だれにこの時計をあげましたか。",
        "B. だれがこの時計をもらいましたか。",
        "C. だれにこの時計をもらいましたか。",
        "D. だれとこの時計を買いましたか。"
      ],
      correct: 2,
      explain: "'Ai đã tặng bạn chiếc đồng hồ này?' (だれがくれましたか) đồng nghĩa hoàn toàn với 'Bạn nhận chiếc đồng hồ này từ ai?' (だれにもらいましたか)."
    },
    {
      id: "jp24-q6",
      q: "Chọn cách nối đúng với「同じ (おなじ)」: 'Chiếc áo sơ mi giống cái này'",
      options: [
        "A. これと同じのシャツ",
        "B. これと同じなシャツ",
        "C. これと同じシャツ",
        "D. これに同じだシャツ"
      ],
      correct: 2,
      explain: "同じ là từ đặc biệt: khi đứng trước bổ nghĩa cho danh từ thì gắn trực tiếp KHÔNG thêm の hay な -> これと同じシャツ."
    },
    {
      id: "jp24-q7",
      q: "Khi muốn nhờ đồng nghiệp kiểm tra báo cáo một cách lịch sự, mềm mỏng, câu nào tự nhiên nhất?",
      options: [
        "A. レポートを見てあげますか。",
        "B. レポートを見てもらえませんか。",
        "C. レポートを見てくれないだ。",
        "D. レポートを見てあげてください。"
      ],
      correct: 1,
      explain: "Vてもらえませんか (hoặc Vてくれませんか) là mẫu câu nhờ vả lịch sự, khiêm tốn và tự nhiên nhất trong giao tiếp công sở."
    },
    {
      id: "jp24-q8",
      q: "Động từ nào dùng cho hành động「Tiễn bạn ra sân bay / nhà ga」?",
      options: ["A. 送ります (おくります)", "B. 紹介します (しょうかいします)", "C. 説明します (せつめいします)", "D. 入れます (いれます)"],
      correct: 0,
      explain: "人を駅／空港まで送ります = đưa, tiễn ai đó ra ga / sân bay."
    },
    {
      id: "jp24-q9",
      q: "Khi ăn no căng bụng rồi, người Nhật thường nói câu nào trong giao tiếp hàng ngày?",
      options: [
        "A. お腹が空いた。",
        "B. お腹がいっぱい。",
        "C. のどが渇いた。",
        "D. いただきます。"
      ],
      correct: 1,
      explain: "お腹がいっぱい = No bụng quá! (お腹が空いた = Đói quá; のどが渇いた = Khát nước quá)."
    },
    {
      id: "jp24-q10",
      q: "Chọn kính ngữ đúng: 「課長に 新しい工場を案内して＿＿＿。」",
      options: ["A. あげました", "B. いただきました", "C. やりました", "D. くれました"],
      correct: 1,
      explain: "Vì có trợ từ に sau 課長 (Tôi được Trưởng phòng dẫn đi tham quan nhà máy), khiêm nhường ngữ trang trọng của もらいました là いただきました."
    }
  ]
});

window.registerJpLesson({
  lesson: 25,
  phaseId: "jp_p5",
  title: "Bài 25: Tương lai thì sẽ như thế nào (Giả định たら & Nghịch đảo ても)",
  summary: "Tổng kết chương trình JLPT N5 với câu điều kiện giả định （もし）～たら ('Nếu... thì...'), điều kiện thời gian Vたら ('Sau khi... xong thì...'), câu điều kiện nghịch đảo （いくら）～ても ('Cho dù... đi nữa thì vẫn...') và văn hóa giao tiếp lịch thiệp tại nhà hàng Nhật Bản.",
  videos: [
    "Bản sao của 1 Kanji.mp4_2.mp4",
    "Bản sao của 2 Từ vựng.mp4_2.mp4",
    "Bản sao của 3 Ngữ pháp.mp4_2_2.mp4",
    "Bản sao của 4 Nâng cao Mina bài 25.MP4_2.mp4",
    "Bản sao của 5  Hội thoại.mp4_2.mp4",
    "Bản sao của 6 Nghe hiểu.mp4",
    "Bản sao của 7   Đọc hiểu.mp4"
  ],
  vocab: [
    { id: "jp25-v1", kana: "かんがえます", kanji: "考えます", romaji: "kangaemasu", hanViet: "KHẢO", meaning: "Nghĩ, suy nghĩ, cân nhắc (Nhóm II)", group: "Động từ" },
    { id: "jp25-v2", kana: "つきます", kanji: "着きます", romaji: "tsukimasu", hanViet: "TRƯỚC", meaning: "Đến nơi (駅に着きます = đến ga) (Nhóm I)", group: "Động từ" },
    { id: "jp25-v3", kana: "りゅうがくします", kanji: "留学します", romaji: "ryuugaku shimasu", hanViet: "LƯU HỌC", meaning: "Đi du học (Nhóm III)", group: "Động từ" },
    { id: "jp25-v4", kana: "としをとります", kanji: "年を取ります", romaji: "toshi o torimasu", hanViet: "NIÊN THỦ", meaning: "Thêm tuổi, có tuổi, già đi (Nhóm I)", group: "Động từ" },
    { id: "jp25-v5", kana: "つきあいます", kanji: "付き合います", romaji: "tsukiaimasu", hanViet: "PHÓ HỢP", meaning: "Hẹn hò, giao lưu, đi cùng (Nhóm I)", group: "Động từ" },
    { id: "jp25-v6", kana: "からだ", kanji: "体", romaji: "karada", hanViet: "THỂ", meaning: "Cơ thể, thân thể, sức khỏe", group: "Đời sống & Xã hội" },
    { id: "jp25-v7", kana: "ちょうし", kanji: "調子", romaji: "choushi", hanViet: "ĐIỀU TỬ", meaning: "Tình trạng (sức khỏe, máy móc)", group: "Đời sống & Xã hội" },
    { id: "jp25-v8", kana: "グループ", kanji: "グループ", romaji: "guruupu", hanViet: "", meaning: "Nhóm, đoàn", group: "Đời sống & Xã hội" },
    { id: "jp25-v9", kana: "チャンス", kanji: "チャンス", romaji: "chansu", hanViet: "", meaning: "Cơ hội", group: "Đời sống & Xã hội" },
    { id: "jp25-v10", kana: "にほんせい", kanji: "日本製", romaji: "Nihon-sei", hanViet: "NHẬT BẢN CHẾ", meaning: "Hàng Nhật, sản xuất tại Nhật (Made in Japan)", group: "Đời sống & Xã hội" },
    { id: "jp25-v11", kana: "いちおくえん", kanji: "一億円", romaji: "ichioku-en", hanViet: "NHẤT ỨC VIÊN", meaning: "100 triệu yên", group: "Đời sống & Xã hội" },
    { id: "jp25-v12", kana: "きゅうりょう", kanji: "給料", romaji: "kyuuryou", hanViet: "CẤP LIỆU", meaning: "Tiền lương", group: "Đời sống & Xã hội" },
    { id: "jp25-v13", kana: "しんねん", kanji: "新年", romaji: "shinnen", hanViet: "TÂN NIÊN", meaning: "Năm mới", group: "Đời sống & Xã hội" },
    { id: "jp25-v14", kana: "じんじゃ", kanji: "神社", romaji: "jinja", hanViet: "THẦN XÃ", meaning: "Đền thờ Thần đạo (Shinto)", group: "Đời sống & Xã hội" },
    { id: "jp25-v15", kana: "いなか", kanji: "田舎", romaji: "inaka", hanViet: "ĐIỀN XÁ", meaning: "Quê, vùng nông thôn", group: "Đời sống & Xã hội" },
    { id: "jp25-v16", kana: "しょうらい", kanji: "将来", romaji: "shourai", hanViet: "TƯƠNG LAI", meaning: "Tương lai", group: "Đời sống & Xã hội" },
    { id: "jp25-v17", kana: "おかねもち", kanji: "お金持ち", romaji: "okanemochi", hanViet: "KIM TRÌ", meaning: "Người giàu có", group: "Đời sống & Xã hội" },
    { id: "jp25-v18", kana: "さきに", kanji: "先に", romaji: "saki ni", hanViet: "TIÊN", meaning: "Trước (先に行く = đi trước)", group: "Phó từ & Liên kết" },
    { id: "jp25-v19", kana: "もし", kanji: "もし", romaji: "moshi", hanViet: "", meaning: "Nếu, giả sử (đi kèm ～たら để nhấn mạnh giả định)", group: "Phó từ & Liên kết" },
    { id: "jp25-v20", kana: "いくら", kanji: "いくら", romaji: "ikura", hanViet: "", meaning: "Cho dù ~ thế nào / bao nhiêu đi nữa (đi kèm ～ても)", group: "Phó từ & Liên kết" },
    { id: "jp25-v21", kana: "てんちょう", kanji: "店長", romaji: "tenchou", hanViet: "ĐIẾM TRƯỞNG", meaning: "Quản lý cửa hàng, chủ quán", group: "Văn hóa - Nhà hàng Nhật Bản" },
    { id: "jp25-v22", kana: "てんいん", kanji: "店員", romaji: "ten'in", hanViet: "ĐIẾM VIÊN", meaning: "Nhân viên cửa hàng / nhà hàng", group: "Văn hóa - Nhà hàng Nhật Bản" },
    { id: "jp25-v23", kana: "スタッフ", kanji: "スタッフ", romaji: "sutaffu", hanViet: "", meaning: "Nhân viên (Staff)", group: "Văn hóa - Nhà hàng Nhật Bản" },
    { id: "jp25-v24", kana: "アルバイト", kanji: "アルバイト", romaji: "arubaito", hanViet: "", meaning: "Nhân viên làm thêm / Công việc làm thêm", group: "Văn hóa - Nhà hàng Nhật Bản" },
    { id: "jp25-v25", kana: "いらっしゃいませ", kanji: "いらっしゃいませ", romaji: "irasshaimase", hanViet: "", meaning: "Xin kính chào quý khách! (câu chào khi khách bước vào quán)", group: "Văn hóa - Nhà hàng Nhật Bản" },
    { id: "jp25-v26", kana: "おまたせいたしました", kanji: "お待たせいたしました", romaji: "omatase itashimashita", hanViet: "ĐÃI", meaning: "Rất xin lỗi vì đã để quý khách phải đợi ạ!", group: "Văn hóa - Nhà hàng Nhật Bản" },
    { id: "jp25-v27", kana: "ごゆっくり、どうぞ", kanji: "ごゆっくり、どうぞ", romaji: "goyukkuri, douzo", hanViet: "", meaning: "Xin mời quý khách cứ thong thả thưởng thức ạ!", group: "Văn hóa - Nhà hàng Nhật Bản" },
    { id: "jp25-v28", kana: "おかいけいおねがいします", kanji: "お会計お願いします", romaji: "okaikei onegaishimasu", hanViet: "HỘI KẾ NGUYỆN", meaning: "Làm ơn thanh toán giúp tôi! (cầm phiếu ra quầy tính tiền)", group: "Văn hóa - Nhà hàng Nhật Bản" }
  ],
  grammar: [
    {
      id: "jp25-g1",
      pattern: "（もし）Thể quá khứ thông thường (Vた・Aいかった・Aなだった・Nだった) ＋ ら、～",
      title: "1. Câu điều kiện giả định: Nếu..., giả sử... thì...",
      explain: "Đưa Động từ, Tính từ, Danh từ về Thể quá khứ ngắn (Thể た) rồi cộng thêm ら (kể cả phủ định: Vなかったら / Aいくなかったら / Aなじゃなかったら / Nじゃなかったら) để đặt giả thuyết 'Nếu ~ thì...'. Có thể thêm もし ở đầu câu để nhấn mạnh tính giả định.",
      notes: [
        "ƯU ĐIỂM VƯỢT TRỘI SO VỚI ～と (Bài 23): Vế chính phía sau ～たら hoàn toàn ĐƯỢC PHÉP dùng ý chí, mong muốn (～たいです), rủ rê (～ましょう), yêu cầu (～てください) hoặc câu hỏi!",
        "Cách chia nhanh: 降る → 降ったら; 降らない → 降らなかったら; 安い → 安かったら; いい → よかったら; 暇だ → 暇だったら; 雨だ → 雨だったら."
      ],
      examples: [
        {
          jp: "雨が降ったら、行きません。雨が降らなかったら、行きます。",
          reading: "あめがふったら、いきません。あめがふらなかったら、いきます。",
          romaji: "Ame ga futtara, ikimasen. Ame ga furanakattara, ikimasu.",
          vi: "Nếu trời mưa thì tôi không đi. Nếu trời không mưa thì tôi sẽ đi."
        },
        {
          jp: "もし一億円あったら、家を買います。",
          reading: "もしいちおくえんあったら、いえをかいます。",
          romaji: "Moshi ichioku-en attara, ie o kaimasu.",
          vi: "Giả sử nếu có 100 triệu yên thì tôi sẽ mua nhà."
        },
        {
          jp: "明日いい天気だったら、サッカーをしましょう。",
          reading: "あしたいいてんきだったら、サッカーをしましょう。",
          romaji: "Ashita ii tenki dattara, sakkaa o shimashou.",
          vi: "Ngày mai nếu thời tiết đẹp thì chúng mình cùng chơi bóng đá nhé."
        }
      ]
    },
    {
      id: "jp25-g2",
      pattern: "Vたら、～ (Khi / Sau khi ~ xong thì...)",
      title: "2. Điều kiện thời gian trong tương lai: Khi..., sau khi...",
      explain: "Khi sự việc ở vế trước chắc chắn sẽ đến theo trình tự thời gian (đến ga, tan làm, nhận lương, tròn 10 giờ, tốt nghiệp...), Vたら mang nghĩa 'Ngay khi / Sau khi V hoàn tất thì sẽ làm vế sau' (KHÔNG dùng kèm もし trong nghĩa này).",
      notes: [
        "Rất hay đi với các mốc hoàn thành như 駅に着いたら (khi tới ga), 仕事が終わったら (sau khi xong việc), １０時になったら (khi đến 10 giờ), 給料をもらったら (khi nhận lương)."
      ],
      examples: [
        {
          jp: "駅に着いたら、電話してください。",
          reading: "えきについたら、でんわしてください。",
          romaji: "Eki ni tsuitara, denwa shite kudasai.",
          vi: "Khi nào đến ga thì hãy gọi điện cho tôi nhé."
        },
        {
          jp: "１０時になったら、出かけましょう。",
          reading: "じゅうじになったら、でかけましょう。",
          romaji: "Juu-ji ni nattara, dekakemashou.",
          vi: "Khi nào đến 10 giờ thì chúng mình xuất phát nhé."
        },
        {
          jp: "給料をもらったら、あのゲームを買います。",
          reading: "きゅうりょうをもらったら、あのゲームをかいます。",
          romaji: "Kyuuryou o morattara, ano geemu o kaimasu.",
          vi: "Khi nào nhận lương tôi sẽ mua trò chơi đó."
        }
      ]
    },
    {
      id: "jp25-g3",
      pattern: "（いくら）Vて ／ Aいくて ／ Aなで ／ Nで ＋ も、～",
      title: "3. Câu điều kiện nghịch đảo: Cho dù..., mặc dù... đi nữa thì vẫn...",
      explain: "Ghép Thể て của Động từ / Tính từ / Danh từ + trợ từ も để diễn tả một kết quả trái ngược với kỳ vọng thông thường. Khi kết hợp với phó từ いくら ở đầu vế, câu nhấn mạnh mức độ 'Cho dù có ~ đến bao nhiêu đi chăng nữa thì vẫn...'.",
      notes: [
        "Cách chia khẳng định: 降ります → 降っても; 高い → 高くても; 便利だ → 便利でも; 日曜日だ → 日曜日でも.",
        "Cách chia phủ định: わからない → わからなくても; 高くない → 高くなくても; きれいじゃない → きれいじゃなくても; お金持ちじゃない → お金持ちじゃなくても."
      ],
      examples: [
        {
          jp: "雨が降っても、学校へ行きます。",
          reading: "あめがふっても、がっこうへいきます。",
          romaji: "Ame ga futtemo, gakkou e ikimasu.",
          vi: "Cho dù trời có mưa thì tôi vẫn đi học."
        },
        {
          jp: "先生、いくら考えても、分かりません。",
          reading: "せんせい、いくらかんがえても、わかりません。",
          romaji: "Sensei, ikura kangaetemo, wakarimasen.",
          vi: "Thưa thầy, em có suy nghĩ bao nhiêu đi nữa vẫn không hiểu được ạ."
        },
        {
          jp: "お金持ちじゃなくても、結婚します。",
          reading: "おかねもちじゃなくても、けっこんします。",
          romaji: "Okanemochi ja nakutemo, kekkon shimasu.",
          vi: "Dù không phải là người giàu có thì tôi vẫn kết hôn."
        }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại thực tế Bài 25: Tương lai thì sẽ như thế nào?",
    contextVi: "Tại một nhà hàng Nhật Bản, Thảo và thầy Shimakawa dùng bữa mừng hoàn thành khóa học N5 và chia sẻ ước mơ tương lai.",
    lines: [
      {
        speaker: "店員",
        jp: "いらっしゃいませ！お待たせいたしました。ごゆっくり、どうぞ。",
        reading: "いらっしゃいませ！おまたせいたしました。ごゆっくり、どうぞ。",
        romaji: "Irasshaimase! Omatase itashimashita. Goyukkuri, douzo.",
        vi: "Xin kính chào quý khách! Xin lỗi đã để quý khách đợi lâu. Mời quý khách thong thả thưởng thức ạ."
      },
      {
        speaker: "しまかわ先生",
        jp: "タオさん、今日でN5の勉強が終わりましたね。おめでとうございます！将来はどうしますか。",
        reading: "タオさん、きょうでエヌごのべんきょうがおわりましたね。おめでとうございます！しょうらいはどうしますか。",
        romaji: "Tao-san, kyou de Enu-go no benkyou ga owarimashita ne. Omedetou gozaimasu! Shourai wa dou shimasu ka.",
        vi: "Thảo ơi, vậy là hôm nay việc học N5 đã hoàn thành rồi nhỉ. Chúc mừng em! Tương lai sắp tới em dự định thế nào?"
      },
      {
        speaker: "タオ",
        jp: "ありがとうございます！大学を卒業したら、日本に留学したいと思っています。",
        reading: "ありがとうございます！だいがくをそつぎょうしたら、にほんにりゅうがくしたいとおもっています。",
        romaji: "Arigatou gozaimasu! Daigaku o sotsugyou shitara, Nihon ni ryuugaku shitai to omotte imasu.",
        vi: "Em cảm ơn thầy ạ! Sau khi tốt nghiệp đại học, em dự định muốn đi du học Nhật Bản."
      },
      {
        speaker: "しまかわ先生",
        jp: "いいですね！日本の生活は大変なこともありますが、大丈夫ですか。",
        reading: "いいですね！にほんのせいかつはたいへんなこともありますが、だいじょうぶですか。",
        romaji: "Ii desu ne! Nihon no seikatsu wa taihen na koto mo arimasu ga, daijoubu desu ka.",
        vi: "Tuyệt quá! Cuộc sống ở Nhật cũng có những điều vất vả, em có ổn không?"
      },
      {
        speaker: "タオ",
        jp: "はい、いくら難しくても、最後まで頑張ります！もし東京に着いたら、すぐ先生に連絡しますね。",
        reading: "はい、いくらむずかしくても、さいごまでがんばります！もしとうきょうについたら、すぐせんせいにれんらくしますね。",
        romaji: "Hai, ikura muzukashikutemo, saigo made ganbarimasu! Moshi Toukyou ni tsuitara, sugu sensei ni renraku shimasu ne.",
        vi: "Vâng, cho dù có khó khăn đến mấy em cũng sẽ cố gắng tới cùng! Khi nào tới Tokyo em sẽ liên lạc với thầy ngay ạ."
      },
      {
        speaker: "しまかわ先生",
        jp: "楽しみにしていますよ。さあ、今日は私が払います。すみません、お会計お願いします！",
        reading: "たのしみにしていますよ。さあ、きょうはわたしがはらいます。すみません、おかいけいおねがいします！",
        romaji: "Tanoshimi ni shite imasu yo. Saa, kyou wa watashi ga haraimasu. Sumimasen, okaikei onegaishimasu!",
        vi: "Thầy rất mong chờ đấy. Nào, bữa hôm nay để thầy khao nhé. Xin lỗi, cho tôi thanh toán với ạ!"
      }
    ]
  },
  drills: [
    {
      id: "jp25-d1",
      viPrompt: "Máy tính xách tay dù có đắt bao nhiêu đi nữa, tôi cũng sẽ mua hàng Nhật. (日本製)",
      hint: "Dùng いくら + 高くても (tính từ い bỏ い thêm くても) + 日本製を買います",
      jpAnswer: "パソコンはいくら高くても日本製を買います。",
      readingAnswer: "パソコンはいくらたかくてもにほんせいをかいます。",
      romajiAnswer: "Pasokon wa ikura takakutemo Nihon-sei o kaimasu.",
      acceptedAnswers: [
        "パソコンはいくら高くても日本製を買います。",
        "パソコンはいくら高くても、日本製を買います。",
        "ノートパソコンはいくら高くても日本製を買います。",
        "パソコンはいくらたかくてもにほんせいをかいます。"
      ],
      explain: "高い là tính từ đuôi い nên chia sang thể nghịch đảo là 高くても; đi kèm いくら nhấn mạnh 'dù có đắt bao nhiêu đi nữa'."
    },
    {
      id: "jp25-d2",
      viPrompt: "Giả sử nếu có tiền thì tôi muốn đi du học ở Nhật. (留学する)",
      hint: "Dùng もし、お金があったら + 日本に留学したいです",
      jpAnswer: "もし、お金があったら日本に留学したいです。",
      readingAnswer: "もし、おかねがあったらにほんにりゅうがくしたいです。",
      romajiAnswer: "Moshi, okane ga attara Nihon ni ryuugaku shitai desu.",
      acceptedAnswers: [
        "もし、お金があったら日本に留学したいです。",
        "もしお金があったら、日本に留学したいです。",
        "もしお金があったら日本へ留学したいです。",
        "もし、おかねがあったらにほんにりゅうがくしたいです。"
      ],
      explain: "Giả định với もし～たら cho phép vế sau biểu thị mong muốn Vたいです (日本に留学したいです)."
    },
    {
      id: "jp25-d3",
      viPrompt: "Công việc của tôi rất bận rộn. Nếu mà rảnh thì hãy giúp tôi với! (とても)",
      hint: "Tính từ な (暇) chia giả định là 暇だったら + 手伝ってください",
      jpAnswer: "私の仕事はとても忙しいです。暇だったら手伝ってください。",
      readingAnswer: "わたしのしごとはとてもいそがしいです。ひまだったらてつだってください。",
      romajiAnswer: "Watashi no shigoto wa totemo isogashii desu. Hima dattara tetsudatte kudasai.",
      acceptedAnswers: [
        "私の仕事はとても忙しいです。暇だったら手伝ってください。",
        "私の仕事はとても忙しいです。暇だったら、手伝ってください。",
        "わたしのしごとはとてもいそがしいです。ひまだったらてつだってください。"
      ],
      explain: "暇 là tính từ đuôi な nên quá khứ thông thường là 暇だった -> thêm ら thành 暇だったら ('Nếu rảnh thì...')."
    },
    {
      id: "jp25-d4",
      viPrompt: "Sau khi công việc kết thúc, cùng đi hát karaoke nhé! (終わる)",
      hint: "Điều kiện thời gian hoàn tất: 仕事が終わったら、一緒にカラオケに行きましょう",
      jpAnswer: "仕事が終わったら、一緒にカラオケに行きましょう。",
      readingAnswer: "しごとがおわったら、いっしょにカラオケにいきましょう。",
      romajiAnswer: "Shigoto ga owattara, issho ni karaoke ni ikimashou.",
      acceptedAnswers: [
        "仕事が終わったら、一緒にカラオケに行きましょう。",
        "仕事が終わったら一緒にカラオケに行きましょう。",
        "仕事が終わったら、一緒にカラオケへ行きましょう。",
        "しごとがおわったら、いっしょにカラオケにいきましょう。"
      ],
      explain: "終わります -> 終わったら ('Sau khi kết thúc xong thì...'); vế sau dùng câu rủ rê ～ましょう rất tự nhiên."
    },
    {
      id: "jp25-d5",
      viPrompt: "Cho dù đẹp trai đến mấy thì tôi vẫn không muốn kết hôn với anh ấy. (結婚)",
      hint: "Tính từ な (ハンサム) chia nghịch đảo là いくらハンサムでも + 彼と結婚したくない",
      jpAnswer: "いくらハンサムでも、彼と結婚したくない。",
      readingAnswer: "いくらハンサムでも、かれとけっこんしたくない。",
      romajiAnswer: "Ikura hansamu demo, kare to kekkon shitakunai.",
      acceptedAnswers: [
        "いくらハンサムでも、彼と結婚したくない。",
        "いくらハンサムでも、彼と結婚したくないです。",
        "いくらハンサムでも彼と結婚したくないです。",
        "いくらハンサムでも、かれとけっこんしたくない。",
        "いくらハンサムでも、かれとけっこんしたくないです。"
      ],
      explain: "ハンサム là tính từ đuôi な nên chia sang ～ても là ハンサムでも; kết hôn với ai dùng trợ từ と (彼と結婚したくない)."
    }
  ],
  quiz: [
    {
      id: "jp25-q1",
      q: "Chọn đáp án đúng: 「あした雨が＿＿＿、ハイキングに行きましょう。」",
      options: ["A. 降らなくても", "B. 降らなかったら", "C. 降らないと", "D. 降らないたら"],
      correct: 1,
      explain: "Phủ định của 降る ở thể quá khứ ngắn là 降らなかった -> thêm ら thành 降らなかったら ('Nếu ngày mai trời không mưa thì chúng mình đi leo núi nhé')."
    },
    {
      id: "jp25-q2",
      q: "Chọn cách chia đúng của tính từ「いい (tốt)」với「～たら」:",
      options: ["A. いかったら", "B. いいだったら", "C. よかったら", "D. よくたら"],
      correct: 2,
      explain: "Tính từ いい chia sang quá khứ luôn đổi thành よかった -> ghép ら là よかったら ('Nếu được / nếu tiện thì...')."
    },
    {
      id: "jp25-q3",
      q: "Điền vào chỗ trống: 「空港に＿＿＿、すぐ私に電話してください。」",
      options: ["A. 着くと", "B. 着いたら", "C. 着いても", "D. 着くたら"],
      correct: 1,
      explain: "Vì vế sau là câu yêu cầu 電話してください nên KHÔNG ĐƯỢC dùng 着くと, mà bắt buộc dùng 着いたら ('Khi nào đến sân bay thì hãy gọi cho tôi')."
    },
    {
      id: "jp25-q4",
      q: "Điền trợ từ đúng cho động từ 着きます: 「夜１０時にハノイ駅＿＿＿着きました。」",
      options: ["A. を", "B. で", "C. に", "D. と"],
      correct: 2,
      explain: "Động từ 着きます (đến nơi nào đó) luôn đánh dấu điểm đến bằng trợ từ に: 駅に着きます."
    },
    {
      id: "jp25-q5",
      q: "Chọn đáp án đúng: 「携帯は＿＿＿、私はあまり使いません。」",
      options: ["A. 便利でも", "B. 便利くて", "C. 便利なも", "D. 便利だったら"],
      correct: 0,
      explain: "便利 là tính từ đuôi な -> chia sang mẫu nghịch đảo 'Mặc dù tiện lợi nhưng tôi ít dùng' là 便利でも."
    },
    {
      id: "jp25-q6",
      q: "Chọn cặp phó từ đi kèm đúng chuẩn ngữ pháp:",
      options: [
        "A. もし ～ても ／ いくら ～たら",
        "B. もし ～たら ／ いくら ～ても",
        "C. たぶん ～たら ／ きっと ～ても",
        "D. そんなに ～たら ／ あまり ～ても"
      ],
      correct: 1,
      explain: "もし luôn đi cặp với ～たら (Nếu giả sử ~ thì...), còn いくら luôn đi cặp với ～ても (Cho dù ~ bao nhiêu đi nữa thì vẫn...)."
    },
    {
      id: "jp25-q7",
      q: "Chọn dạng đúng: 「日曜日＿＿＿、仕事をしなければなりません。」",
      options: ["A. でも", "B. ても", "C. くて", "D. だったらも"],
      correct: 0,
      explain: "Danh từ 日曜日 chia thể nghịch đảo là 日曜日でも ('Cho dù là Chủ nhật vẫn phải làm việc')."
    },
    {
      id: "jp25-q8",
      q: "Chọn đáp án đúng: 「お菓子の味が＿＿＿、全部食べます。」",
      options: [
        "A. おいしくないでも",
        "B. おいしくなくても",
        "C. おいしくなかったらも",
        "D. おいしくなくて"
      ],
      correct: 1,
      explain: "Phủ định của tính từ い (おいしくない) khi chia sang ～ても phải đổi ない → なくても: おいしくなくても ('Dù không ngon tôi vẫn ăn hết')."
    },
    {
      id: "jp25-q9",
      q: "Từ vựng「調子 (ちょうし)」trong câu「体の調子が悪いです」có nghĩa là gì?",
      options: ["A. Cơ hội", "B. Hàng Nhật", "C. Tình trạng (sức khỏe / máy móc)", "D. Tiền lương"],
      correct: 2,
      explain: "調子 (ちょうし) là tình trạng (体の調子が悪い = tình trạng cơ thể/sức khỏe không tốt)."
    },
    {
      id: "jp25-q10",
      q: "Theo phần Văn hóa Bài 25, khi muốn thanh toán tại nhà hàng Nhật Bản, khách cầm hóa đơn ra quầy và nói câu gì?",
      options: [
        "A. いらっしゃいませ。",
        "B. お待たせいたしました。",
        "C. ごゆっくり、どうぞ。",
        "D. お会計お願いします。"
      ],
      correct: 3,
      explain: "お会計お願いします (おかいけいおねがいします) nghĩa là 'Làm ơn thanh toán giúp tôi ạ!'."
    }
  ]
});
