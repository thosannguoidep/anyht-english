window.JapaneseN5Data = {
  title: "Tiếng Nhật JLPT N5 Toàn Diện — Lộ Trình Chuẩn Dũng Mori",
  subtitle: "Làm chủ Bảng chữ cái Kana • 25 Bài Minna no Nihongo × Dũng Mori • 20 Bài Chữ Hán (Âm Hán Việt) • Phòng Thi Thử JLPT N5 Thực Chiến",

  phases: [
    {
      id: "jp_p1",
      name: "Chặng 1 (Bài 01 – 05)",
      title: "Nhập Môn Giao Tiếp, Đồ Vật, Địa Điểm, Giờ Giấc & Ngày Tháng",
      desc: "Làm chủ câu danh từ は/です, đại từ chỉ định これ/それ/あれ, nơi chốn ここ/そこ/あそこ, cách đếm giờ phút và động từ di chuyển 行きます/来ます/帰ります."
    },
    {
      id: "jp_p2",
      name: "Chặng 2 (Bài 06 – 10)",
      title: "Hành Động Thường Ngày, Cho – Nhận, Tính Từ い/な & Sở Thích",
      desc: "Thực hành tân ngữ を, phương tiện で, tặng nhận あげます/もらいます, tính từ đuôi い – đuôi な, sở thích 好き/上手 và mẫu câu tồn tại あります/います."
    },
    {
      id: "jp_p3",
      name: "Chặng 3 (Bài 11 – 15)",
      title: "Lượng Từ, So Sánh Hơn – Nhất, Mong Muốn たい & Động Từ Thể て",
      desc: "Đếm đồ vật/người/thời lượng, so sánh hơn – nhất, diễn tả mong muốn ほしい/Vたい, chia thành thạo Động từ Thể て, Vてください, Vています và xin phép Vてもいいですか."
    },
    {
      id: "jp_p4",
      name: "Chặng 4 (Bài 16 – 20)",
      title: "Nối Câu Thể て, Thể Phủ Định ない, Khả Năng, Thể た & Thể Thông Thường",
      desc: "Nối chuỗi hành động/tính từ, khuyên bảo/bắt buộc Vないで/Vなければなりません, khả năng ことができます, kinh nghiệm Vたことがあります và giao tiếp Thể ngắn (普通形)."
    },
    {
      id: "jp_p5",
      name: "Chặng 5 (Bài 21 – 25)",
      title: "Nêu Quan Điểm, Mệnh Đề Định Ngữ, Khi とき, Cho Nhận Ân Huệ & Giả Định たら",
      desc: "Trích dẫn & nêu ý kiến と思います/と言いました, mệnh đề bổ nghĩa danh từ, mệnh đề thời gian とき/と, tặng nhận hành động Vてあげます/もらいます/くれます và điều kiện たら/ても."
    }
  ],

  kana: {
    // 46 Âm cơ bản (Seion) theo ma trận 5 cột Gojuon (null = ô trống trong bảng chuẩn)
    seionRows: [
      { row: "Hàng あ", cells: [
        { h: "あ", k: "ア", r: "a", tip: "Giống chữ A có nét vòng mềm bên dưới" },
        { h: "い", k: "イ", r: "i", tip: "Hai nét sổ song song như hai người đứng cạnh nhau" },
        { h: "う", k: "ウ", r: "u", tip: "Nét phẩy trên đầu và lưng cong chữ U" },
        { h: "え", k: "エ", r: "e", tip: "Katakana エ giống chữ Công (工)" },
        { h: "お", k: "オ", r: "o", tip: "Có dấu chấm nhỏ góc phải tạo âm O tròn" }
      ]},
      { row: "Hàng か", cells: [
        { h: "か", k: "カ", r: "ka", tip: "Giống chữ Lực (力) thêm dấu phẩy" },
        { h: "き", k: "キ", r: "ki", tip: "Hình chiếc chìa khóa (Key -> Ki)" },
        { h: "く", k: "ク", r: "ku", tip: "Hình mỏ chim Cúc cu đang há (<)" },
        { h: "け", k: "ケ", r: "ke", tip: "Nét sổ thẳng bên trái và nét ngang cắt qua" },
        { h: "こ", k: "コ", r: "ko", tip: "Hai nét ngang trên dưới ôm khoảng trống" }
      ]},
      { row: "Hàng さ", cells: [
        { h: "さ", k: "サ", r: "sa", tip: "Chú ý ngược hướng với chữ ち (chi)" },
        { h: "し", k: "シ", r: "shi", tip: "Hình chiếc móc câu; Katakana シ hất từ dưới lên" },
        { h: "す", k: "ス", r: "su", tip: "Có vòng xoắn nhỏ ở giữa buông thẳng xuống" },
        { h: "せ", k: "セ", r: "se", tip: "Bắt nguồn từ chữ Thế (世) trong Thế giới" },
        { h: "そ", k: "ソ", r: "so", tip: "Đường zích zắc liền nét; ソ phẩy từ trên xuống" }
      ]},
      { row: "Hàng た", cells: [
        { h: "た", k: "タ", r: "ta", tip: "Bên trái giống chữ t, bên phải giống chữ こ" },
        { h: "ち", k: "チ", r: "chi", tip: "Giống số 5 (đọc là 'chi')" },
        { h: "つ", k: "ツ", r: "tsu", tip: "Hình con sóng thần Tsunami cuộn tròn" },
        { h: "て", k: "テ", r: "te", tip: "Đường cong mềm như chữ T viết tay" },
        { h: "と", k: "ト", r: "to", tip: "Katakana ト giống cây cột cờ" }
      ]},
      { row: "Hàng な", cells: [
        { h: "な", k: "ナ", r: "na", tip: "Gồm chữ thập (+), dấu phẩy và vòng thắt nút" },
        { h: "に", k: "ニ", r: "ni", tip: "Katakana ニ chính là số 2 (Ni = 2)" },
        { h: "ぬ", k: "ヌ", r: "nu", tip: "Giống め nhưng có thêm đuôi xoắn tròn" },
        { h: "ね", k: "ネ", r: "ne", tip: "Có nét sổ thẳng bên trái và đuôi xoắn tròn" },
        { h: "の", k: "ノ", r: "no", tip: "Trợ từ sở hữu 'của' cực kỳ phổ biến" }
      ]},
      { row: "Hàng は", cells: [
        { h: "は", k: "ハ", r: "ha", tip: "Khi làm trợ từ chủ đề đọc là 'wa'!" },
        { h: "ひ", k: "ヒ", r: "hi", tip: "Hình khuôn miệng đang cười 'hi hi'" },
        { h: "ふ", k: "フ", r: "fu", tip: "Hình ngọn núi Phú Sĩ (Fuji); môi khép nhẹ thổi hơi" },
        { h: "へ", k: "ヘ", r: "he", tip: "Hiragana & Katakana giống hệt nhau; trợ từ đọc là 'e'" },
        { h: "ほ", k: "ホ", r: "ho", tip: "Giống は nhưng có 2 nét ngang (nhớ không thò đầu lên trên)" }
      ]},
      { row: "Hàng ま", cells: [
        { h: "ま", k: "マ", r: "ma", tip: "Hai nét ngang song song và vòng thắt bên dưới" },
        { h: "み", k: "ミ", r: "mi", tip: "Katakana ミ là 3 nét gạch chéo song song" },
        { h: "む", k: "ム", r: "mu", tip: "Có vòng xoắn và dấu phẩy bên phải" },
        { h: "め", k: "メ", r: "me", tip: "Nghĩa là đôi mắt (目 - me), không có đuôi xoắn như ぬ" },
        { h: "も", k: "モ", r: "mo", tip: "Hình lưỡi câu có 2 ngạnh ngang (trợ từ 'cũng')" }
      ]},
      { row: "Hàng や", cells: [
        { h: "や", k: "ヤ", r: "ya", tip: "Có thể viết nhỏ (ゃ) để ghép âm Kya, Sha, Cha..." },
        null,
        { h: "ゆ", k: "ユ", r: "yu", tip: "Hình chú cá bơi; viết nhỏ (ゅ) để ghép âm Kyu, Shu..." },
        null,
        { h: "よ", k: "ヨ", r: "yo", tip: "Viết nhỏ (ょ) để ghép âm Kyo, Sho, Cho..." }
      ]},
      { row: "Hàng ら", cells: [
        { h: "ら", k: "ラ", r: "ra", tip: "Giống số 5 nhưng nét trên tách rời" },
        { h: "り", k: "リ", r: "ri", tip: "Hai nét sổ thẳng song song, nét phải dài hơn" },
        { h: "る", k: "ル", r: "ru", tip: "Giống số 3 có vòng thắt tròn ở cuối" },
        { h: "れ", k: "レ", r: "re", tip: "Giống ね nhưng phần đuôi đá hất ra ngoài" },
        { h: "ろ", k: "ロ", r: "ro", tip: "Giống る nhưng KHÔNG có vòng thắt; ロ giống hình vuông" }
      ]},
      { row: "Hàng わ", cells: [
        { h: "わ", k: "ワ", r: "wa", tip: "Giống れ/ね nhưng đuôi uốn cong tròn vào trong" },
        null,
        null,
        null,
        { h: "を", k: "ヲ", r: "wo", tip: "Đọc là 'o' — chỉ dùng làm trợ từ tân ngữ trực tiếp!" }
      ]},
      { row: "Âm mũi ん", cells: [
        { h: "ん", k: "ン", r: "n", tip: "Không bao giờ đứng đầu từ; đọc là n/m/ng tùy âm đi sau" },
        null,
        null,
        null,
        null
      ]}
    ],

    // 25 Âm đục (Dakuon - Tenten ゛) & Âm bán đục (Handakuon - Maru ゜)
    dakuonRows: [
      { row: "Hàng が (k → g)", cells: [
        { h: "が", k: "ガ", r: "ga" }, { h: "ぎ", k: "ギ", r: "gi" }, { h: "ぐ", k: "グ", r: "gu" }, { h: "げ", k: "ゲ", r: "ge" }, { h: "ご", k: "ゴ", r: "go" }
      ]},
      { row: "Hàng ざ (s → z/j)", cells: [
        { h: "ざ", k: "ザ", r: "za" }, { h: "じ", k: "ジ", r: "ji" }, { h: "ず", k: "ズ", r: "zu" }, { h: "ぜ", k: "ゼ", r: "ze" }, { h: "ぞ", k: "ゾ", r: "zo" }
      ]},
      { row: "Hàng だ (t → d)", cells: [
        { h: "だ", k: "ダ", r: "da" }, { h: "ぢ", k: "ヂ", r: "ji" }, { h: "づ", k: "ヅ", r: "zu" }, { h: "で", k: "デ", r: "de" }, { h: "ど", k: "ド", r: "do" }
      ]},
      { row: "Hàng ば (h → b)", cells: [
        { h: "ば", k: "バ", r: "ba" }, { h: "び", k: "ビ", r: "bi" }, { h: "ぶ", k: "ブ", r: "bu" }, { h: "べ", k: "ベ", r: "be" }, { h: "ぼ", k: "ボ", r: "bo" }
      ]},
      { row: "Hàng ぱ (h → p)", cells: [
        { h: "ぱ", k: "パ", r: "pa" }, { h: "ぴ", k: "ピ", r: "pi" }, { h: "ぷ", k: "プ", r: "pu" }, { h: "ぺ", k: "ペ", r: "pe" }, { h: "ぽ", k: "ポ", r: "po" }
      ]}
    ],

    // 33 Âm ghép (Yoon - cột i + ゃ/ゅ/ょ nhỏ)
    yoonRows: [
      { row: "き + ゃゅょ", cells: [{ h: "きゃ", k: "キャ", r: "kya" }, { h: "きゅ", k: "キュ", r: "kyu" }, { h: "きょ", k: "キョ", r: "kyo" }] },
      { row: "ぎ + ゃゅょ", cells: [{ h: "ぎゃ", k: "ギャ", r: "gya" }, { h: "ぎゅ", k: "ギュ", r: "gyu" }, { h: "ぎょ", k: "ギョ", r: "gyo" }] },
      { row: "し + ゃゅょ", cells: [{ h: "しゃ", k: "シャ", r: "sha" }, { h: "しゅ", k: "シュ", r: "shu" }, { h: "しょ", k: "ショ", r: "sho" }] },
      { row: "じ + ゃゅょ", cells: [{ h: "じゃ", k: "ジャ", r: "ja" }, { h: "じゅ", k: "ジュ", r: "ju" }, { h: "じょ", k: "ジョ", r: "jo" }] },
      { row: "ち + ゃゅょ", cells: [{ h: "ちゃ", k: "チャ", r: "cha" }, { h: "ちゅ", k: "チュ", r: "chu" }, { h: "ちょ", k: "チョ", r: "cho" }] },
      { row: "に + ゃゅょ", cells: [{ h: "にゃ", k: "ニャ", r: "nya" }, { h: "にゅ", k: "ニュ", r: "nyu" }, { h: "にょ", k: "ニョ", r: "nyo" }] },
      { row: "ひ + ゃゅょ", cells: [{ h: "ひゃ", k: "ヒャ", r: "hya" }, { h: "ひゅ", k: "ヒュ", r: "hyu" }, { h: "ひょ", k: "ヒョ", r: "hyo" }] },
      { row: "び + ゃゅょ", cells: [{ h: "びゃ", k: "ビャ", r: "bya" }, { h: "びゅ", k: "ビュ", r: "byu" }, { h: "びょ", k: "ビョ", r: "byo" }] },
      { row: "ぴ + ゃゅょ", cells: [{ h: "ぴゃ", k: "ピャ", r: "pya" }, { h: "ぴゅ", k: "ピュ", r: "pyu" }, { h: "ぴょ", k: "ピョ", r: "pyo" }] },
      { row: "み + ゃゅょ", cells: [{ h: "みゃ", k: "ミャ", r: "mya" }, { h: "みゅ", k: "ミュ", r: "myu" }, { h: "みょ", k: "ミョ", r: "myo" }] },
      { row: "り + ゃゅょ", cells: [{ h: "りゃ", k: "リャ", r: "rya" }, { h: "りゅ", k: "リュ", r: "ryu" }, { h: "りょ", k: "リョ", r: "ryo" }] }
    ],

    // 5 Quy tắc phát âm cốt lõi từ Sách Bảng Chữ Cái Dũng Mori
    pronunciationRules: [
      {
        title: "1. Trường âm (長音 — Kéo dài nguyên âm gấp đôi = 2 phách)",
        desc: "Trong Hiragana: Cột あ + あ, Cột い + い, Cột う + う, Cột え + い (hoặc え), Cột お + う (hoặc お). Trong Katakana: Dùng dấu gạch ngang「ー」cho mọi nguyên âm.",
        examples: [
          { jp: "おばあさん", romaji: "obaasan", vi: "Bà (khác おばさん = Cô/Dì)" },
          { jp: "せんせい", romaji: "sensei", vi: "Thầy/Cô giáo (え + い kéo dài âm e)" },
          { jp: "おとうさん", romaji: "otousan", vi: "Bố (お + う kéo dài âm o)" },
          { jp: "コーヒー", romaji: "koohii", vi: "Cà phê (Katakana dùng dấu ー)" }
        ]
      },
      {
        title: "2. Âm ngắt (促音 — Chữ「っ / ッ」nhỏ gấp đôi phụ âm sau)",
        desc: "Chữ つ nhỏ (っ) không đọc thành 'tsu' mà tạo 1 nhịp nghỉ ngắn và nhân đôi phụ âm đứng ngay sau nó (k → kk, s → ss, t → tt, p → pp).",
        examples: [
          { jp: "きって", romaji: "kitte", vi: "Tem thư (khác きて = Hãy đến)" },
          { jp: "ざっし", romaji: "zasshi", vi: "Tạp chí" },
          { jp: "がっこう", romaji: "gakkou", vi: "Trường học (âm ngắt っ + trường âm う)" },
          { jp: "カップ", romaji: "kappu", vi: "Chiếc cốc" }
        ]
      },
      {
        title: "3. Âm mũi「ん / ン」biến âm linh hoạt theo âm đứng sau",
        desc: "Đọc thành /m/ trước p, b, m; đọc thành /n/ trước t, d, n, r, z; và đọc thành /ŋ/ (ng) trước k, g hoặc cuối từ.",
        examples: [
          { jp: "しんぶん", romaji: "shinbun (đọc shimbun)", vi: "Tờ báo" },
          { jp: "せんせい", romaji: "sensei", vi: "Giáo viên" },
          { jp: "にほんご", romaji: "nihongo", vi: "Tiếng Nhật" }
        ]
      },
      {
        title: "4. Ba trợ từ đọc khác mặt chữ (は → wa, へ → e, を → o)",
        desc: "Khi đóng vai trò Trợ từ ngữ pháp trong câu:「は」đọc là 'wa',「へ」đọc là 'e', và「を」luôn đọc là 'o'.",
        examples: [
          { jp: "わたしは ベトナムじんです。", romaji: "Watashi wa Betonamu-jin desu.", vi: "Tôi là người Việt Nam." },
          { jp: "にほんへ いきます。", romaji: "Nihon e ikimasu.", vi: "Tôi đi Nhật Bản." },
          { jp: "ほんを よみます。", romaji: "Hon o yomimasu.", vi: "Tôi đọc sách." }
        ]
      }
    ],

    videos: [
      "Bản sao của 01.Giới thiệu bảng chữ cái trong tiếng nhật - học tiếng nhật online dungmori.com.mp4.mp4_2.mp4",
      "Bản sao của 02. Bảng chữ cái tiếng nhật Hiragana A,I, U, E, O - Tiếng nhật online cho người mới bắt đầu.mp4.mp4_2.mp4",
      "Bản sao của 03. Hiragana Ta,Chi, Tsu, Te, To.mp4.mp4_2.mp4",
      "Bản sao của 04.Hiragana Ga,Gi,Gu,Ge,Go.mp4.mp4_2.mp4",
      "Bản sao của 05. Hiragana Kya,Kyu,Kyo,Gya,Gyu,Gyo.mp4.mp4_2.mp4",
      "Bản sao của 06.Cách đọc trong tiếng nhật.mp4.mp4_2.mp4",
      "Bản sao của 07.Cách phân biệt đơn giản -Từ có trường âm và không có trường âm..mp4.mp4_2.mp4",
      "Bản sao của 08.Sửa lỗi phát âm つ、ふ、ひ、しゃ、しゅ、しょ、じゃ、じゅ、じょ.mp4.mp4_2.mp4",
      "Bản sao của 10. học số đếm cùng với thầy shimakawa.mp4.mp4_2.mp4",
      "Bản sao của 11.Học số đếm giỏi hơn bằng cách đếm tiền Việt Nam.mp4.mp4_2.mp4",
      "Bản sao của 12. Các câu chào hỏi thường ngày.mp4.mp4_2.mp4",
      "Bản sao của Bảng chữ cái Katakana - 1.mp4_2.mp4"
    ]
  },

  lessons: [],
  kanjiChapters: [],
  mockExams: []
};

window.registerJpLesson = function (lessonObj) {
  if (!lessonObj || !lessonObj.lesson) return;
  var arr = window.JapaneseN5Data.lessons;
  var idx = arr.findIndex(function (x) { return x.lesson === lessonObj.lesson; });
  if (idx !== -1) arr[idx] = lessonObj;
  else {
    arr.push(lessonObj);
    arr.sort(function (a, b) { return a.lesson - b.lesson; });
  }
};

window.registerJpKanjiChapters = function (chapters) {
  if (!Array.isArray(chapters)) return;
  window.JapaneseN5Data.kanjiChapters = chapters;
};

window.registerJpMockExams = function (exams) {
  if (!Array.isArray(exams)) return;
  window.JapaneseN5Data.mockExams = exams;
};
