// Chặng 3 (Bài 11 – 15): Lượng Từ, So Sánh Hơn – Nhất, Mong Muốn たい & Động Từ Thể て
// Giáo trình chuẩn Dũng Mori × Minna no Nihongo N5

window.registerJpLesson({
  lesson: 11,
  phaseId: "jp_p3",
  title: "Bài 11: Biểu đồ số lượng học sinh (Lượng từ & Số đếm)",
  summary: "Làm chủ hệ thống số đếm và lượng từ tiếng Nhật (đồ vật nói chung ひとつ～とお, người, máy móc, vật mỏng, vật thon dài, con vật, quyển sách), cách hỏi khoảng thời gian どのくらいかかりますか, tần suất làm việc gì ～に～回 và trợ từ giới hạn だけ.",
  videos: [
    "Bản sao của 1 Kanji bài 1.mp4_2.mp4",
    "Bản sao của 2 Từ vựng.mp4_2.mp4",
    "Bản sao của 3 Ngữ pháp.mp4_2.mp4",
    "Bản sao của 4  Nâng cao Mina 11- -おにいさん は おにです。-.MP4_2.mp4",
    "Bản sao của 5 Hội thoại.mp4_2.mp4",
    "Bản sao của 6 Nghe hiểu.mp4_2.mp4",
    "Bản sao của 7 Đọc hiểu.mp4_2.mp4"
  ],
  vocab: [
    { id: "jp11-v1", kana: "おにいさん", kanji: "お兄さん", romaji: "oniisan", hanViet: "HUYNH", meaning: "anh trai (của người khác / cách gọi anh mình)", group: "Gia đình & Con người" },
    { id: "jp11-v2", kana: "おねえさん", kanji: "お姉さん", romaji: "oneesan", hanViet: "TỶ", meaning: "chị gái (của người khác / cách gọi chị mình)", group: "Gia đình & Con người" },
    { id: "jp11-v3", kana: "おとうと", kanji: "弟", romaji: "otouto", hanViet: "ĐỆ", meaning: "em trai (của mình)", group: "Gia đình & Con người" },
    { id: "jp11-v4", kana: "いもうと", kanji: "妹", romaji: "imouto", hanViet: "MUỘI", meaning: "em gái (của mình)", group: "Gia đình & Con người" },
    { id: "jp11-v5", kana: "こいびと", kanji: "恋人", romaji: "koibito", hanViet: "LUYẾN NHÂN", meaning: "người yêu", group: "Gia đình & Con người" },
    { id: "jp11-v6", kana: "アイスクリーム", kanji: "", romaji: "aisukuriimu", hanViet: "", meaning: "kem", group: "Đồ vật & Địa điểm" },
    { id: "jp11-v7", kana: "はがき", kanji: "葉書", romaji: "hagaki", hanViet: "DIỆP THƯ", meaning: "bưu thiếp", group: "Đồ vật & Địa điểm" },
    { id: "jp11-v8", kana: "ほんだな", kanji: "本棚", romaji: "hondana", hanViet: "BẢN BẰNG", meaning: "giá sách", group: "Đồ vật & Địa điểm" },
    { id: "jp11-v9", kana: "りょう", kanji: "寮", romaji: "ryou", hanViet: "LIÊU", meaning: "ký túc xá", group: "Đồ vật & Địa điểm" },
    { id: "jp11-v10", kana: "いなか", kanji: "田舎", romaji: "inaka", hanViet: "ĐIỀN XÁ", meaning: "quê, nông thôn", group: "Đồ vật & Địa điểm" },
    { id: "jp11-v11", kana: "どうぶつ", kanji: "動物", romaji: "doubutsu", hanViet: "ĐỘNG VẬT", meaning: "động vật", group: "Đồ vật & Địa điểm" },
    { id: "jp11-v12", kana: "ひるね", kanji: "昼寝", romaji: "hirune", hanViet: "TRÚ TẨM", meaning: "ngủ trưa", group: "Đồ vật & Địa điểm" },
    { id: "jp11-v13", kana: "おく", kanji: "奥", romaji: "oku", hanViet: "ÁO", meaning: "bên trong cùng, góc trong", group: "Đồ vật & Địa điểm" },
    { id: "jp11-v14", kana: "がいこく", kanji: "外国", romaji: "gaikoku", hanViet: "NGOẠI QUỐC", meaning: "nước ngoài", group: "Đồ vật & Địa điểm" },
    { id: "jp11-v15", kana: "ひとつ", kanji: "一つ", romaji: "hitotsu", hanViet: "NHẤT", meaning: "1 cái (đếm đồ vật nói chung)", group: "Số đếm chung (1–10)" },
    { id: "jp11-v16", kana: "ふたつ", kanji: "二つ", romaji: "futatsu", hanViet: "NHỊ", meaning: "2 cái", group: "Số đếm chung (1–10)" },
    { id: "jp11-v17", kana: "みっつ", kanji: "三つ", romaji: "mittsu", hanViet: "TAM", meaning: "3 cái", group: "Số đếm chung (1–10)" },
    { id: "jp11-v18", kana: "よっつ", kanji: "四つ", romaji: "yottsu", hanViet: "TỨ", meaning: "4 cái", group: "Số đếm chung (1–10)" },
    { id: "jp11-v19", kana: "いつつ", kanji: "五つ", romaji: "itsutsu", hanViet: "NGŨ", meaning: "5 cái", group: "Số đếm chung (1–10)" },
    { id: "jp11-v20", kana: "むっつ", kanji: "六つ", romaji: "muttsu", hanViet: "LỤC", meaning: "6 cái", group: "Số đếm chung (1–10)" },
    { id: "jp11-v21", kana: "ななつ", kanji: "七つ", romaji: "nanatsu", hanViet: "THẤT", meaning: "7 cái", group: "Số đếm chung (1–10)" },
    { id: "jp11-v22", kana: "やっつ", kanji: "八つ", romaji: "yattsu", hanViet: "BÁT", meaning: "8 cái", group: "Số đếm chung (1–10)" },
    { id: "jp11-v23", kana: "ここのつ", kanji: "九つ", romaji: "kokonotsu", hanViet: "CỬU", meaning: "9 cái", group: "Số đếm chung (1–10)" },
    { id: "jp11-v24", kana: "とお", kanji: "十", romaji: "too", hanViet: "THẬP", meaning: "10 cái (từ 11 trở lên dùng số đếm thường)", group: "Số đếm chung (1–10)" },
    { id: "jp11-v25", kana: "いくつ", kanji: "幾つ", romaji: "ikutsu", hanViet: "CƠ", meaning: "mấy cái, bao nhiêu cái (hoặc hỏi tuổi)", group: "Số đếm chung (1–10)" },
    { id: "jp11-v26", kana: "ひとり", kanji: "一人", romaji: "hitori", hanViet: "NHẤT NHÂN", meaning: "1 người", group: "Lượng từ & Thời lượng" },
    { id: "jp11-v27", kana: "ふたり", kanji: "二人", romaji: "futari", hanViet: "NHỊ NHÂN", meaning: "2 người", group: "Lượng từ & Thời lượng" },
    { id: "jp11-v28", kana: "～にん", kanji: "～人", romaji: "~nin", hanViet: "NHÂN", meaning: "~ người (từ 3 người trở lên; chú ý 4 người = よにん)", group: "Lượng từ & Thời lượng" },
    { id: "jp11-v29", kana: "～だい", kanji: "～台", romaji: "~dai", hanViet: "ĐÀI", meaning: "~ chiếc, cái (máy móc, xe cộ)", group: "Lượng từ & Thời lượng" },
    { id: "jp11-v30", kana: "～まい", kanji: "～枚", romaji: "~mai", hanViet: "MAI", meaning: "~ tờ, tấm, chiếc (vật mỏng: giấy, vé, áo sơ mi, đĩa)", group: "Lượng từ & Thời lượng" },
    { id: "jp11-v31", kana: "～かい", kanji: "～回", romaji: "~kai", hanViet: "HỒI", meaning: "~ lần (1, 6, 8, 10 biến âm: いっかい, ろっかい, はっかい/はちかい, じっかい/じゅっかい)", group: "Lượng từ & Thời lượng" },
    { id: "jp11-v32", kana: "～じかん", kanji: "～時間", romaji: "~jikan", hanViet: "THỜI GIAN", meaning: "~ tiếng đồng hồ (chú ý 4 tiếng = よじかん, 9 tiếng = くじかん)", group: "Lượng từ & Thời lượng" },
    { id: "jp11-v33", kana: "～しゅうかん", kanji: "～週間", romaji: "~shuukan", hanViet: "CHU GIAN", meaning: "~ tuần (1 tuần = いっしゅうかん)", group: "Lượng từ & Thời lượng" },
    { id: "jp11-v34", kana: "～かげつ", kanji: "～か月", romaji: "~kagetsu", hanViet: "CÁ NGUYỆT", meaning: "~ tháng (1 tháng = いっかげつ, 6 tháng = ろっかげつ)", group: "Lượng từ & Thời lượng" },
    { id: "jp11-v35", kana: "～ねん", kanji: "～年", romaji: "~nen", hanViet: "NIÊN", meaning: "~ năm (4 năm = よねん)", group: "Lượng từ & Thời lượng" },
    { id: "jp11-v36", kana: "どのぐらい", kanji: "", romaji: "donogurai", hanViet: "", meaning: "bao lâu, bao nhiêu (cũng nói どのくらい)", group: "Phó từ & Động từ" },
    { id: "jp11-v37", kana: "～ぐらい", kanji: "", romaji: "~gurai", hanViet: "", meaning: "khoảng ~ (đi sau lượng từ; cũng nói ～くらい)", group: "Phó từ & Động từ" },
    { id: "jp11-v38", kana: "ぜんぶで", kanji: "全部で", romaji: "zenbu de", hanViet: "TOÀN BỘ", meaning: "tổng cộng", group: "Phó từ & Động từ" },
    { id: "jp11-v39", kana: "～だけ", kanji: "", romaji: "~dake", hanViet: "", meaning: "chỉ ~", group: "Phó từ & Động từ" },
    { id: "jp11-v40", kana: "やすみます", kanji: "休みます", romaji: "yasumimasu", hanViet: "HƯU", meaning: "nghỉ, nghỉ ngơi (Nhóm I: やすむ)", group: "Phó từ & Động từ" },
    { id: "jp11-v41", kana: "います", kanji: "居ます", romaji: "imasu", hanViet: "CƯ", meaning: "có (con cái, người/động vật); ở [日本にいます] (Nhóm II)", group: "Phó từ & Động từ" },
    { id: "jp11-v42", kana: "かかります", kanji: "掛かります", romaji: "kakarimasu", hanViet: "QUẢI", meaning: "mất, tốn (thời gian, tiền bạc - Nhóm I: かかる)", group: "Phó từ & Động từ" },
    { id: "jp11-v43", kana: "キャベツ", kanji: "", romaji: "kyabetsu", hanViet: "", meaning: "bắp cải", group: "Văn hóa: Rau củ quả (野菜・果物)" },
    { id: "jp11-v44", kana: "はくさい", kanji: "白菜", romaji: "hakusai", hanViet: "BẠCH THÁI", meaning: "cải thảo", group: "Văn hóa: Rau củ quả (野菜・果物)" },
    { id: "jp11-v45", kana: "かぼちゃ", kanji: "南瓜", romaji: "kabocha", hanViet: "NAM QUA", meaning: "bí ngô", group: "Văn hóa: Rau củ quả (野菜・果物)" },
    { id: "jp11-v46", kana: "キュウリ", kanji: "胡瓜", romaji: "kyuuri", hanViet: "HỒ QUA", meaning: "dưa chuột", group: "Văn hóa: Rau củ quả (野菜・果物)" },
    { id: "jp11-v47", kana: "トマト", kanji: "", romaji: "tomato", hanViet: "", meaning: "cà chua", group: "Văn hóa: Rau củ quả (野菜・果物)" },
    { id: "jp11-v48", kana: "とうもろこし", kanji: "", romaji: "toumorokoshi", hanViet: "", meaning: "ngô, bắp", group: "Văn hóa: Rau củ quả (野菜・果物)" },
    { id: "jp11-v49", kana: "じゃがいも", kanji: "", romaji: "jagaimo", hanViet: "", meaning: "khoai tây", group: "Văn hóa: Rau củ quả (野菜・果物)" },
    { id: "jp11-v50", kana: "すいか", kanji: "西瓜", romaji: "suika", hanViet: "TÂY QUA", meaning: "dưa hấu", group: "Văn hóa: Rau củ quả (野菜・果物)" },
    { id: "jp11-v51", kana: "いちご", kanji: "苺", romaji: "ichigo", hanViet: "MÔI", meaning: "dâu tây", group: "Văn hóa: Rau củ quả (野菜・果物)" },
    { id: "jp11-v52", kana: "キウイ", kanji: "", romaji: "kiui", hanViet: "", meaning: "quả kiwi", group: "Văn hóa: Rau củ quả (野菜・果物)" }
  ],
  grammar: [
    {
      id: "jp11-g1",
      pattern: "N + が/を + Lượng từ + V ます",
      title: "1. Cách dùng số đếm & lượng từ trong câu động từ",
      explain: "Trong tiếng Nhật, lượng từ (số đếm kèm hậu tố chỉ loại vật) thường đứng SAU trợ từ が hoặc を và đứng ngay TRƯỚC động từ để bổ nghĩa cho động từ đó.",
      notes: [
        "Đếm chung đồ vật (1–10): ひとつ (1), ふたつ (2), みっつ (3), よっつ (4), いつつ (5), むっつ (6), ななつ (7), やっつ (8), ここのつ (9), とお (10). Hỏi: いくつ. Từ 11 trở lên dùng số đếm thông thường.",
        "Đếm người: ひとり (1 người), ふたり (2 người), さんにん (3), よにん (4 - không đọc よんにん), ごにん (5)... Hỏi: なんにん (何人).",
        "Các hậu tố quan trọng: ～まい (vật mỏng: áo, giấy, vé, đĩa), ～だい (máy móc, xe cộ), ～ほん/ぽん/ぼん (vật thon dài: bút, chai, ô), ～ひき/ぴき/びき (con vật nhỏ: chó, mèo, cá), ～さつ (sách vở), ～はい/ぱい/ばい (cốc, chén), ～そく (đôi giày, tất).",
        "Không đặt trợ từ を sau lượng từ: Nói りんごを ３つ 買いました (KHÔNG nói りんごを ３つを 買いました)."
      ],
      examples: [
        {
          jp: "クラスに 学生が ２５人 います。",
          reading: "くらすに がくせいが にじゅうごにん います。",
          romaji: "Kurasu ni gakusei ga nijuu-go-nin imasu.",
          vi: "Trong lớp có 25 học sinh."
        },
        {
          jp: "机の上に 本が 八冊 あります。",
          reading: "つくえのうえに ほんが はっさつ あります。",
          romaji: "Tsukue no ue ni hon ga hassatsu arimasu.",
          vi: "Ở trên bàn có 8 quyển sách."
        },
        {
          jp: "みかんを 五つ 食べました。",
          reading: "みかんを いつつ たべました。",
          romaji: "Mikan o itsutsu tabemashita.",
          vi: "Tôi đã ăn 5 quả quýt."
        }
      ]
    },
    {
      id: "jp11-g2",
      pattern: "どのくらい V ますか ／ Khoảng thời gian + (ぐらい) V ます",
      title: "2. Hỏi khoảng thời gian & chi phí: どのくらい（どのぐらい）",
      explain: "Dùng どのくらい (hoặc どのぐらい) để hỏi mất bao lâu hoặc làm việc gì trong khoảng thời gian bao lâu. Đi với động từ かかります để diễn tả tốn bao nhiêu thời gian/tiền bạc.",
      notes: [
        "Khi đi với động từ できます (hoàn thành/xong) hoặc おわります (kết thúc): Có trợ từ で (どのくらいで できますか = Mất bao lâu thì xong?) hỏi về THỜI GIAN; Không có で (どのくらい できましたか = Làm được bao nhiêu rồi?) hỏi về MỨC ĐỘ / SỐ LƯỢNG %.",
        "Hỏi tốn bao nhiêu tiền: いくら かかりますか。"
      ],
      examples: [
        {
          jp: "ハノイから ダナンまで バスで どのくらい かかりますか。",
          reading: "はのいから だなんまで ばすで どのくらい かかりますか。",
          romaji: "Hanoi kara Danan made basu de donokurai kakarimasu ka.",
          vi: "Từ Hà Nội đến Đà Nẵng đi bằng xe buýt mất khoảng bao lâu?"
        },
        {
          jp: "四年ぐらい 日本語を 勉強しました。",
          reading: "よねんぐらい にほんごを べんきょうしました。",
          romaji: "Yonen gurai Nihongo o benkyou shimashita.",
          vi: "Tôi đã học tiếng Nhật khoảng 4 năm."
        },
        {
          jp: "料理は ３０分ぐらいで できます。",
          reading: "りょうりは さんじゅっぷんぐらいで できます。",
          romaji: "Ryouri wa sanjuppun gurai de dekimasu.",
          vi: "Món ăn khoảng 30 phút nữa là xong."
        }
      ]
    },
    {
      id: "jp11-g3",
      pattern: "Khoảng thời gian + に + Số lần (～回) + V ます",
      title: "3. Tần suất làm việc gì trong một khoảng thời gian",
      explain: "Trợ từ に đặt sau lượng từ chỉ khoảng thời gian (１日, １週間, １か月, １年) kết hợp với ～回 (số lần) để biểu thị tần suất thực hiện hành động.",
      notes: [
        "Biến âm của ～回 (かい): １回 (いっかい), ６回 (ろっかい), ８回 (はっかい / はちかい), １０回 (じっかい / じゅっかい). Hỏi: 何回 (なんかい = mấy lần)."
      ],
      examples: [
        {
          jp: "一日に 三回 この薬を 飲みます。",
          reading: "いちにちに さんかい このくすりを のみます。",
          romaji: "Ichinichi ni sankai kono kusuri o nomimasu.",
          vi: "Một ngày tôi uống thuốc này 3 lần."
        },
        {
          jp: "一週間に 一回 図書館へ 行きます。",
          reading: "いっしゅうかんに いっかい としょかんへ いきます。",
          romaji: "Isshuukan ni ikkai toshokan e ikimasu.",
          vi: "Một tuần tôi đi thư viện 1 lần."
        }
      ]
    },
    {
      id: "jp11-g4",
      pattern: "Lượng từ / Danh từ + だけ",
      title: "4. Trợ từ giới hạn だけ (Chỉ ~)",
      explain: "だけ đặt sau lượng từ hoặc danh từ để nhấn mạnh sự giới hạn 'chỉ có bấy nhiêu / chỉ đối tượng đó thôi' (mang sắc thái khách quan, dùng được cả với câu khẳng định và phủ định).",
      notes: [
        "だけ có thể thay thế cho các trợ từ は, が, を đứng sau danh từ.",
        "ぜんぶで + Giá tiền / Số lượng + です: Tổng cộng là ~."
      ],
      examples: [
        {
          jp: "私は 野菜を 食べません。肉だけ 食べます。",
          reading: "わたしは やさいを たべません。にくだけ たべます。",
          romaji: "Watashi wa yasai o tabemasen. Niku dake tabemasu.",
          vi: "Tôi không ăn rau. Tôi chỉ ăn thịt thôi."
        },
        {
          jp: "このクラスは 女の子が 一人だけ います。",
          reading: "このくらすは おんなのこが ひとりだけ います。",
          romaji: "Kono kurasu wa onnanoko ga hitori dake imasu.",
          vi: "Lớp học này chỉ có đúng 1 bạn nữ."
        },
        {
          jp: "図書館の 休みは 水曜日だけです。",
          reading: "としょかんの やすみは すいようびだけです。",
          romaji: "Toshokan no yasumi wa suiyoubi dake desu.",
          vi: "Ngày nghỉ của thư viện chỉ có thứ Tư thôi."
        }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại thực tế Bài 11: Lớp học tiếng Nhật & Gửi đồ về quê",
    contextVi: "Minh hỏi chuyện thầy Mori về số lượng học sinh trong lớp N5 và thời gian gửi bưu thiếp từ Nhật Bản về Việt Nam.",
    lines: [
      {
        speaker: "ミン",
        jp: "森先生、このクラスに 学生が 何人 いますか。",
        reading: "もりせんせい、このくらすに がくせいが なんにん いますか。",
        romaji: "Mori-sensei, kono kurasu ni gakusei ga nan-nin imasu ka.",
        vi: "Thầy Mori ơi, lớp này có bao nhiêu học sinh ạ?"
      },
      {
        speaker: "森先生",
        jp: "全部で 二十四人 いますよ。男の子は 四人だけです。",
        reading: "ぜんぶで にじゅうよにん いますよ。おとこのこは よにんだけです。",
        romaji: "Zenbu de nijuu-yonin imasu yo. Otokonoko wa yonin dake desu.",
        vi: "Tổng cộng có 24 người đấy. Nam sinh thì chỉ có 4 bạn thôi."
      },
      {
        speaker: "ミン",
        jp: "そうですか。一週間に 何回 日本語の授業が ありますか。",
        reading: "そうですか。いっしゅうかんに なんかい にほんごのじゅぎょうが ありますか。",
        romaji: "Sou desu ka. Isshuukan ni nankai Nihongo no jugyou ga arimasu ka.",
        vi: "Thế ạ. Một tuần có mấy buổi học tiếng Nhật ạ?"
      },
      {
        speaker: "森先生",
        jp: "一週間に 三回 あります。ミンさんは どのくらい 日本語を 勉強しましたか。",
        reading: "いっしゅうかんに さんかい あります。みんさんは どのくらい にほんごを べんきょうしましたか。",
        romaji: "Isshuukan ni sankai arimasu. Min-san wa donokurai Nihongo o benkyou shimashita ka.",
        vi: "Một tuần có 3 buổi. Minh đã học tiếng Nhật được bao lâu rồi?"
      },
      {
        speaker: "ミン",
        jp: "三か月ぐらい 勉強しました。先生、日本から ベトナムまで はがきは どのくらい かかりますか。",
        reading: "さんかげつぐらい べんきょうしました。せんせい、にほんから べとなむまで はがきは どのくらい かかりますか。",
        romaji: "Sankagetsu gurai benkyou shimashita. Sensei, Nihon kara Betonamu made hagaki wa donokurai kakarimasu ka.",
        vi: "Em học được khoảng 3 tháng rồi ạ. Thầy ơi, gửi bưu thiếp từ Nhật về Việt Nam mất khoảng bao lâu ạ?"
      },
      {
        speaker: "森先生",
        jp: "飛行機で 一週間ぐらい かかりますよ。",
        reading: "ひこうきで いっしゅうかんぐらい かかりますよ。",
        romaji: "Hikouki de isshuukan gurai kakarimasu yo.",
        vi: "Gửi bằng đường hàng không thì mất khoảng 1 tuần nhé."
      }
    ]
  },
  drills: [
    {
      id: "jp11-d1",
      viPrompt: "Từ Hà Nội tới Đà Nẵng mất khoảng 8 tiếng. （かかります）",
      hint: "Dùng ハノイから ダナンまで + ８時間 + かかります",
      jpAnswer: "ハノイからダナンまで８時間かかります。",
      readingAnswer: "はのいからだなんまではちじかんかかります。",
      romajiAnswer: "Hanoi kara Danan made hachijikan kakarimasu.",
      acceptedAnswers: [
        "ハノイからダナンまで８時間かかります。",
        "ハノイからダナンまで8時間かかります。",
        "ハノイからダナンまで８時間ぐらいかかります。",
        "ハノイからダナンまで八時間かかります。",
        "はのいからだなんまではちじかんかかります。"
      ],
      explain: "Mẫu câu A から B まで + Khoảng thời gian + かかります diễn tả từ địa điểm A đến B tốn bao lâu."
    },
    {
      id: "jp11-d2",
      viPrompt: "Trong góc phòng có giá sách.（奥に）",
      hint: "Góc/bên trong phòng = 部屋の奥に; giá sách (vật vô tri) dùng あります",
      jpAnswer: "部屋の奥に本棚があります。",
      readingAnswer: "へやのおくにほんだながあります。",
      romajiAnswer: "Heya no oku ni hondana ga arimasu.",
      acceptedAnswers: [
        "部屋の奥に本棚があります。",
        "へやのおくにほんだながあります。"
      ],
      explain: "奥（おく）là bên trong cùng/góc phòng. Giá sách (本棚 - ほんだな) là đồ vật nên dùng động từ tồn tại あります."
    },
    {
      id: "jp11-d3",
      viPrompt: "Ở đằng kia có rất nhiều động vật. （動物）",
      hint: "Động vật (sinh vật sống) dùng trợ từ が + たくさん + います",
      jpAnswer: "あそこに動物がたくさんいます。",
      readingAnswer: "あそこにどうぶつがたくさんいます。",
      romajiAnswer: "Asoko ni doubutsu ga takusan imasu.",
      acceptedAnswers: [
        "あそこに動物がたくさんいます。",
        "あそこに動物がたくさんいます",
        "あそこにどうぶつがたくさんいます。"
      ],
      explain: "動物（どうぶつ）là sinh vật có sự sống nên bắt buộc dùng います (không dùng あります). たくさん đặt trước động từ."
    },
    {
      id: "jp11-d4",
      viPrompt: "Tất cả đây là đồ ăn nước ngoài. （ぜんぶ）",
      hint: "これはぜんぶ + 外国（がいこく）の食べ物です",
      jpAnswer: "これはぜんぶ、がいこくの食べ物です。",
      readingAnswer: "これはぜんぶ、がいこくのたべものです。",
      romajiAnswer: "Kore wa zenbu, gaikoku no tabemono desu.",
      acceptedAnswers: [
        "これはぜんぶ、がいこくの食べ物です。",
        "これはぜんぶがいこくの食べ物です。",
        "これは全部、外国の食べ物です。",
        "これは全部外国の食べ物です。",
        "これはぜんぶ、がいこくのたべものです。"
      ],
      explain: "ぜんぶ (全部 - tất cả/toàn bộ) đóng vai trò phó từ bổ nghĩa cho cả mệnh đề danh từ phía sau."
    },
    {
      id: "jp11-d5",
      viPrompt: "Hôm qua tôi đã ăn 3 quả táo. （３つ）",
      hint: "Lượng từ ３つ（みっつ）đặt SAU trợ từ を và TRƯỚC động từ 食べました",
      jpAnswer: "昨日りんごを３つ食べました。",
      readingAnswer: "きのうりんごをみっつたべました。",
      romajiAnswer: "Kinou ringo o mittsu tabemashita.",
      acceptedAnswers: [
        "昨日りんごを３つ食べました。",
        "昨日りんごを3つ食べました。",
        "昨日、りんごを３つ食べました。",
        "昨日りんごを三つ食べました。",
        "きのうりんごをみっつたべました。"
      ],
      explain: "Trật tự chuẩn của lượng từ: Tân ngữ (りんご) + を + Lượng từ (３つ = みっつ) + Động từ (食べました)."
    }
  ],
  quiz: [
    {
      id: "jp11-q1",
      q: "Cách đọc đúng của「４人」(4 người) và「４時間」(4 tiếng) lần lượt là gì?",
      options: [
        "A. よにん ・ よじかん",
        "B. よんにん ・ よんじかん",
        "C. しにん ・ しじかん",
        "D. よったり ・ よっつじかん"
      ],
      correct: 0,
      explain: "Trường hợp đặc biệt cần nhớ kỹ: 4 người đọc là よにん (KHÔNG có ん ở giữa) và 4 tiếng đọc là よじかん."
    },
    {
      id: "jp11-q2",
      q: "Khi đếm「áo sơ mi (シャツ), bưu thiếp (はがき), vé (チケット)」ta dùng hậu tố lượng từ nào?",
      options: [
        "A. ～台（だい）",
        "B. ～枚（まい）",
        "C. ～本（ほん）",
        "D. ～冊（さつ）"
      ],
      correct: 1,
      explain: "～枚（まい）dùng để đếm các vật mỏng, phẳng như giấy, bưu thiếp, vé, tem, áo sơ mi, đĩa."
    },
    {
      id: "jp11-q3",
      q: "Chọn câu đúng ngữ pháp tiếng Nhật:",
      options: [
        "A. みかんを いつつを 買いました。",
        "B. いつつの みかんが 買いました。",
        "C. みかんを いつつ 買いました。",
        "D. みかんが いつつを 買いました。"
      ],
      correct: 2,
      explain: "Lượng từ (いつつ = 5 quả) đứng sau trợ từ を và đứng trực tiếp trước động từ 買いました mà KHÔNG thêm を lần nữa."
    },
    {
      id: "jp11-q4",
      q: "Đếm đồ vật nói chung:「８つ」(8 cái) và「１０」(10 cái) đọc là gì?",
      options: [
        "A. はっつ ・ じゅっつ",
        "B. やっつ ・ とお",
        "C. ななつ ・ ここのつ",
        "D. むっつ ・ とお"
      ],
      correct: 1,
      explain: "Trong bộ đếm thuần Nhật 1–10: 6 = むっつ, 7 = ななつ, 8 = やっつ, 9 = ここのつ, 10 = とお (không có つ ở số 10!)."
    },
    {
      id: "jp11-q5",
      q: "Điền vào chỗ trống:「一週間（　　）二回、日本語の森で 日本語を 勉強します。」",
      options: [
        "A. で",
        "B. を",
        "C. に",
        "D. へ"
      ],
      correct: 2,
      explain: "Mẫu tần suất: [Khoảng thời gian] + に + [Số lần] + V ます (Một tuần học tiếng Nhật 2 lần)."
    },
    {
      id: "jp11-q6",
      q: "Đếm vật thon dài (bút, chai bia, chiếc ô): cặp nào dưới đây biến âm ĐÚNG?",
      options: [
        "A. １本（いちほん）・ ３本（さんほん）・ ６本（ろくほん）",
        "B. １本（いっぽん）・ ３本（さんぼん）・ ６本（ろっぽん）",
        "C. １本（いっぽん）・ ３本（さんぽん）・ ６本（ろくぼん）",
        "D. １本（いちぼん）・ ３本（さんぼん）・ ６本（ろっぽん）"
      ],
      correct: 1,
      explain: "Với hậu tố ～本: số 1, 6, 8, 10 biến âm thành ～っぽん (いっぽん, ろっぽん, はっぽん, じゅっぽん); số 3 biến âm đục thành さんぼん."
    },
    {
      id: "jp11-q7",
      q: "Hai câu「料理は どのくらいで できますか」và「料理は どのくらい できましたか」khác nhau thế nào?",
      options: [
        "A. Câu 1 hỏi mất bao lâu thì xong; câu 2 hỏi đã làm xong được bao nhiêu phần rồi",
        "B. Câu 1 hỏi giá tiền; câu 2 hỏi thời gian",
        "C. Hai câu hoàn toàn giống nhau",
        "D. Câu 1 sai ngữ pháp vì thừa で"
      ],
      correct: 0,
      explain: "Theo lưu ý ngữ pháp Bài 11: どのくらいで + できます/おわります hỏi về khoảng thời gian để hoàn tất; không có で thì hỏi về khối lượng/mức độ % đã hoàn thành."
    },
    {
      id: "jp11-q8",
      q: "Điền từ thích hợp:「休みの日は 日曜日（　　）です。」(Ngày nghỉ chỉ có Chủ nhật thôi.)",
      options: [
        "A. ぐらい",
        "B. ぜんぶ",
        "C. だけ",
        "D. ごろ"
      ],
      correct: 2,
      explain: "Danh từ + だけ mang nghĩa 'chỉ ~' (chỉ có Chủ nhật)."
    },
    {
      id: "jp11-q9",
      q: "Tôi nuôi 3 con chó:「犬を ３匹 飼います。」Từ「３匹」đọc là gì?",
      options: [
        "A. さんひき",
        "B. さんぴき",
        "C. さんびき",
        "D. みっぴき"
      ],
      correct: 2,
      explain: "Đếm con vật nhỏ dùng ～匹（ひき）: 1 = いっぴき, 3 = さんびき (âm đục b), 6 = ろっぴき, 8 = はっぴき, 10 = じゅっぴき."
    },
    {
      id: "jp11-q10",
      q: "Trong mục Văn hóa Bài 11, cặp từ vựng rau quả nào dưới đây chính xác?",
      options: [
        "A. すいか (dưa chuột) ・ いちご (bí ngô)",
        "B. すいか (dưa hấu) ・ いちご (dâu tây)",
        "C. かぼちゃ (bắp cải) ・ はくさい (khoai tây)",
        "D. じゃがいも (cà chua) ・ とうもろこし (cải thảo)"
      ],
      correct: 1,
      explain: "すいか (西瓜) là dưa hấu, いちご là dâu tây; còn かぼちゃ là bí ngô, はくさい là cải thảo, じゃがいも là khoai tây, とうもろこし là ngô."
    }
  ]
});

window.registerJpLesson({
  lesson: 12,
  phaseId: "jp_p3",
  title: "Bài 12: Du lịch đảo Okinawa (Quá khứ tính từ & So sánh hơn – nhất)",
  summary: "Chia thành thạo thì quá khứ của danh từ, tính từ đuôi な (でした／じゃありませんでした) và tính từ đuôi い (かったです／くなかったです); làm chủ 3 mẫu câu so sánh cốt lõi: A hơn B (より), chọn giữa 2 đối tượng (どちらが～／のほうが) và so sánh bậc nhất (の中で～が一番).",
  videos: [
    "Bản sao của 1 Kanji.mp4_2.mp4",
    "Bản sao của 2  Từ vựng.mp4_2.mp4",
    "Bản sao của 3 Ngữ pháp.mp4_2_2.mp4",
    "Bản sao của 4 Nâng cao Mina bài 12.MP4_2.mp4",
    "Bản sao của 5 Hội thoại.mp4_2_2.mp4",
    "Bản sao của 6 Nghe hiểu.mp4_2_2.mp4",
    "Bản sao của 7 Đọc hiểu.mp4"
  ],
  vocab: [
    { id: "jp12-v1", kana: "かんたん［な］", kanji: "簡単［な］", romaji: "kantan", hanViet: "GIẢN ĐƠN", meaning: "đơn giản, dễ", group: "Tính từ miêu tả" },
    { id: "jp12-v2", kana: "ちかい", kanji: "近い", romaji: "chikai", hanViet: "CẬN", meaning: "gần", group: "Tính từ miêu tả" },
    { id: "jp12-v3", kana: "とおい", kanji: "遠い", romaji: "tooi", hanViet: "VIỄN", meaning: "xa", group: "Tính từ miêu tả" },
    { id: "jp12-v4", kana: "はやい", kanji: "早い・速い", romaji: "hayai", hanViet: "TẢO / TỐC", meaning: "sớm (早い), nhanh (速い)", group: "Tính từ miêu tả" },
    { id: "jp12-v5", kana: "おそい", kanji: "遅い", romaji: "osoi", hanViet: "TRÌ", meaning: "muộn, chậm", group: "Tính từ miêu tả" },
    { id: "jp12-v6", kana: "おおい", kanji: "多い", romaji: "ooi", hanViet: "ĐA", meaning: "nhiều [人が 多い = đông người]", group: "Tính từ miêu tả" },
    { id: "jp12-v7", kana: "すくない", kanji: "少ない", romaji: "sukunai", hanViet: "THIỂU", meaning: "ít [人が 少ない = vắng/ít người]", group: "Tính từ miêu tả" },
    { id: "jp12-v8", kana: "あたたかい", kanji: "暖かい", romaji: "atatakai", hanViet: "NOÃN", meaning: "ấm áp", group: "Tính từ miêu tả" },
    { id: "jp12-v9", kana: "すずしい", kanji: "涼しい", romaji: "suzushii", hanViet: "LƯƠNG", meaning: "mát mẻ", group: "Tính từ miêu tả" },
    { id: "jp12-v10", kana: "あまい", kanji: "甘い", romaji: "amai", hanViet: "CAM", meaning: "ngọt", group: "Tính từ miêu tả" },
    { id: "jp12-v11", kana: "からい", kanji: "辛い", romaji: "karai", hanViet: "TÂN", meaning: "cay", group: "Tính từ miêu tả" },
    { id: "jp12-v12", kana: "おもい", kanji: "重い", romaji: "omoi", hanViet: "TRỌNG", meaning: "nặng", group: "Tính từ miêu tả" },
    { id: "jp12-v13", kana: "かるい", kanji: "軽い", romaji: "karui", hanViet: "KHINH", meaning: "nhẹ", group: "Tính từ miêu tả" },
    { id: "jp12-v14", kana: "～がいい", kanji: "～が良い", romaji: "~ga ii", hanViet: "LƯƠNG", meaning: "thích, chọn ~ hơn [コーヒーがいい = chọn cà phê]", group: "Tính từ miêu tả" },
    { id: "jp12-v15", kana: "せがたかい", kanji: "背が高い", romaji: "se ga takai", hanViet: "BỐI CAO", meaning: "cao (dùng cho vóc dáng người)", group: "Tính từ miêu tả" },
    { id: "jp12-v16", kana: "きせつ", kanji: "季節", romaji: "kisetsu", hanViet: "QUÝ TIẾT", meaning: "mùa (trong năm)", group: "Mùa & Thời tiết" },
    { id: "jp12-v17", kana: "はる", kanji: "春", romaji: "haru", hanViet: "XUÂN", meaning: "mùa xuân", group: "Mùa & Thời tiết" },
    { id: "jp12-v18", kana: "なつ", kanji: "夏", romaji: "natsu", hanViet: "HẠ", meaning: "mùa hè", group: "Mùa & Thời tiết" },
    { id: "jp12-v19", kana: "あき", kanji: "秋", romaji: "aki", hanViet: "THU", meaning: "mùa thu", group: "Mùa & Thời tiết" },
    { id: "jp12-v20", kana: "ふゆ", kanji: "冬", romaji: "fuyu", hanViet: "ĐÔNG", meaning: "mùa đông", group: "Mùa & Thời tiết" },
    { id: "jp12-v21", kana: "てんき", kanji: "天気", romaji: "tenki", hanViet: "THIÊN KHÍ", meaning: "thời tiết", group: "Mùa & Thời tiết" },
    { id: "jp12-v22", kana: "あめ", kanji: "雨", romaji: "ame", hanViet: "VŨ", meaning: "mưa, cơn mưa", group: "Mùa & Thời tiết" },
    { id: "jp12-v23", kana: "ゆき", kanji: "雪", romaji: "yuki", hanViet: "TUYẾT", meaning: "tuyết", group: "Mùa & Thời tiết" },
    { id: "jp12-v24", kana: "くもり", kanji: "曇り", romaji: "kumori", hanViet: "ĐÀM", meaning: "trời nhiều mây, âm u", group: "Mùa & Thời tiết" },
    { id: "jp12-v25", kana: "くうこう", kanji: "空港", romaji: "kuukou", hanViet: "KHÔNG CẢNG", meaning: "sân bay", group: "Danh từ & Sự kiện" },
    { id: "jp12-v26", kana: "うみ", kanji: "海", romaji: "umi", hanViet: "HẢI", meaning: "biển, đại dương", group: "Danh từ & Sự kiện" },
    { id: "jp12-v27", kana: "せかい", kanji: "世界", romaji: "sekai", hanViet: "THẾ GIỚI", meaning: "thế giới", group: "Danh từ & Sự kiện" },
    { id: "jp12-v28", kana: "パーティー", kanji: "", romaji: "paatii", hanViet: "", meaning: "bữa tiệc", group: "Danh từ & Sự kiện" },
    { id: "jp12-v29", kana: "［お］まつり", kanji: "［お］祭り", romaji: "[o]matsuri", hanViet: "TẾ", meaning: "lễ hội", group: "Danh từ & Sự kiện" },
    { id: "jp12-v30", kana: "しけん", kanji: "試験", romaji: "shiken", hanViet: "THÍ NGHIỆM", meaning: "kỳ thi, bài thi", group: "Danh từ & Sự kiện" },
    { id: "jp12-v31", kana: "りんご", kanji: "林檎", romaji: "ringo", hanViet: "LÂM CẦM", meaning: "quả táo", group: "Danh từ & Sự kiện" },
    { id: "jp12-v32", kana: "みかん", kanji: "蜜柑", romaji: "mikan", hanViet: "MẬT CAM", meaning: "quả quýt", group: "Danh từ & Sự kiện" },
    { id: "jp12-v33", kana: "いちばん", kanji: "一番", romaji: "ichiban", hanViet: "NHẤT PHIÊN", meaning: "nhất, số một", group: "Từ để hỏi & Phó từ so sánh" },
    { id: "jp12-v34", kana: "どちら", kanji: "", romaji: "dochira", hanViet: "", meaning: "cái nào, đằng nào (chọn 1 trong 2)", group: "Từ để hỏi & Phó từ so sánh" },
    { id: "jp12-v35", kana: "どちらも", kanji: "", romaji: "dochiramo", hanViet: "", meaning: "cả hai, cái nào cũng", group: "Từ để hỏi & Phó từ so sánh" },
    { id: "jp12-v36", kana: "ずっと", kanji: "", romaji: "zutto", hanViet: "", meaning: "(hơn) hẳn (nhấn mạnh chênh lệch khi so sánh)", group: "Từ để hỏi & Phó từ so sánh" },
    { id: "jp12-v37", kana: "はじめて", kanji: "初めて", romaji: "hajimete", hanViet: "SƠ", meaning: "lần đầu tiên", group: "Từ để hỏi & Phó từ so sánh" },
    { id: "jp12-v38", kana: "さくら", kanji: "桜", romaji: "sakura", hanViet: "ANH", meaning: "hoa anh đào (nở cuối tháng 3 – đầu tháng 4)", group: "Văn hóa: Bốn mùa Nhật Bản" },
    { id: "jp12-v39", kana: "はなみ", kanji: "花見", romaji: "hanami", hanViet: "HOA KIẾN", meaning: "ngắm hoa anh đào [花見をします]", group: "Văn hóa: Bốn mùa Nhật Bản" },
    { id: "jp12-v40", kana: "こうよう", kanji: "紅葉", romaji: "kouyou", hanViet: "HỒNG DIỆP", meaning: "mùa lá đỏ (tháng 9 – tháng 11)", group: "Văn hóa: Bốn mùa Nhật Bản" },
    { id: "jp12-v41", kana: "ゆかた", kanji: "浴衣", romaji: "yukata", hanViet: "DỤC Y", meaning: "áo Yukata truyền thống mặc dịp lễ hội/thu", group: "Văn hóa: Bốn mùa Nhật Bản" }
  ],
  grammar: [
    {
      id: "jp12-g1",
      pattern: "N / A(な) + でした・じゃありませんでした ｜ A(い) かったです・くなかったです",
      title: "1. Thì quá khứ của Danh từ, Tính từ đuôi な và Tính từ đuôi い",
      explain: "Để miêu tả tính chất, trạng thái hoặc thời tiết trong quá khứ: Danh từ & Tính từ đuôi な đổi です → でした (phủ định: じゃありませんでした). Tính từ đuôi い bỏ い + かったです (phủ định: bỏ い + くなかったです).",
      notes: [
        "Bất quy tắc bắt buộc nhớ: いい (tốt) → よかったです (đã tốt) ／ よくなかったです (đã không tốt). Tuyệt đối không nói いかったです!",
        "Câu hỏi cảm nhận về sự việc đã qua: ～は どうでしたか (Thế nào / Đã ra sao?)."
      ],
      examples: [
        {
          jp: "昨日の天気は 雨でした。",
          reading: "きのうのてんきは あめでした。",
          romaji: "Kinou no tenki wa ame deshita.",
          vi: "Thời tiết hôm qua là trời mưa."
        },
        {
          jp: "試験は 難しくなかったです。",
          reading: "しけんは むずかしくなかったです。",
          romaji: "Shiken wa muzukashikunakatta desu.",
          vi: "Bài thi đã không khó."
        },
        {
          jp: "おとといの パーティーは あまり 楽しくなかったです。",
          reading: "おとといの ぱーてぃーは あまり たのしくなかったです。",
          romaji: "Ototoi no paatii wa amari tanoshikunakatta desu.",
          vi: "Bữa tiệc hôm kia đã không vui lắm."
        }
      ]
    },
    {
      id: "jp12-g2",
      pattern: "A は B より（ずっと） Adj です",
      title: "2. So sánh hơn: A ~ hơn (hẳn) B",
      explain: "Dùng trợ từ より đặt ngay sau chuẩn so sánh B để diễn tả A có tính chất vượt hơn B. Thêm phó từ ずっと trước tính từ để nhấn mạnh 'hơn hẳn'.",
      notes: [
        "Cũng có thể đảo vế chuẩn lên trước: B より A のほうが Adj です (So với B thì phía A ~ hơn)."
      ],
      examples: [
        {
          jp: "飛行機は バイクより ずっと 速いです。",
          reading: "ひこうきは ばいくより ずっと はやいです。",
          romaji: "Hikouki wa baiku yori zutto hayai desu.",
          vi: "Máy bay nhanh hơn hẳn xe máy."
        },
        {
          jp: "中国は ベトナムより ずっと 人が 多いです。",
          reading: "ちゅうごくは べとなむより ずっと ひとが おおいです。",
          romaji: "Chuugoku wa Betonamu yori zutto hito ga ooi desu.",
          vi: "Trung Quốc đông người hơn hẳn Việt Nam."
        }
      ]
    },
    {
      id: "jp12-g3",
      pattern: "A と B と どちらが Adj ですか → A のほうが Adj です ／ どちらも Adj です",
      title: "3. So sánh lựa chọn giữa 2 đối tượng (どちらが)",
      explain: "Khi so sánh hoặc chọn lựa giữa ĐÚNG 2 đối tượng A và B (bất kể là người, vật, địa điểm hay thời gian), ta luôn dùng nghi vấn từ どちら.",
      notes: [
        "Khi chọn A: A のほうが Adj です (Phía A ~ hơn).",
        "Khi cả 2 ngang nhau: どちらも Adj です (Cả hai đều ~)."
      ],
      examples: [
        {
          jp: "日本語と 英語と どちらが 難しいですか。— どちらも 難しいです。",
          reading: "にほんごと えいごと どちらが むずかしいですか。— どちらも むずかしいです。",
          romaji: "Nihongo to Eigo to dochira ga muzukashii desu ka. — Dochiramo muzukashii desu.",
          vi: "Giữa tiếng Nhật và tiếng Anh thì tiếng nào khó hơn? — Cả hai đều khó."
        },
        {
          jp: "サッカーと 野球と どちらが 好きですか。— サッカーのほうが 好きです。",
          reading: "さっかーと やきゅうと どちらが すきですか。— さっかーのほうが すきです。",
          romaji: "Sakkaa to yakyuu to dochira ga suki desu ka. — Sakkaa no hou ga suki desu.",
          vi: "Giữa bóng đá và bóng chày bạn thích môn nào hơn? — Tôi thích bóng đá hơn."
        }
      ]
    },
    {
      id: "jp12-g4",
      pattern: "N（の中）で [Từ để hỏi / A] が 一番 Adj ですか / です",
      title: "4. So sánh bậc nhất (Trong phạm vi N thì A là ~ nhất)",
      explain: "Xác định một tập hợp/phạm vi từ 3 đối tượng trở lên bằng N（の中）で, sau đó dùng trợ từ が + 一番（いちばん）+ Tính từ để chỉ đối tượng đứng đầu.",
      notes: [
        "Chọn đúng từ để hỏi theo phạm vi N: Người → だれが; Vật/Món ăn/Môn thể thao → なにが; Địa điểm → どこが; Thời gian/Mùa/Tháng → いつが (hoặc 何月が); Chọn trong nhóm vật cụ thể trước mặt (この中で) → どれが."
      ],
      examples: [
        {
          jp: "日本の食べ物の中で、ラーメンが 一番 おいしいです。",
          reading: "にほんのたべもののなかで、らーめんが いちばん おいしいです。",
          romaji: "Nihon no tabemono no naka de, raamen ga ichiban oishii desu.",
          vi: "Trong các món ăn Nhật Bản, mì Ramen là ngon nhất."
        },
        {
          jp: "日本の一年で 二月が 一番 寒いです。",
          reading: "にほんのいちねんで にがつが いちばん さむいです。",
          romaji: "Nihon no ichinen de nigatsu ga ichiban samui desu.",
          vi: "Trong một năm ở Nhật thì tháng 2 là lạnh nhất."
        }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại thực tế Bài 12: Chuyến du lịch đảo Okinawa",
    contextVi: "Lan vừa trở về sau chuyến du lịch Okinawa lần đầu tiên và kể lại trải nghiệm thời tiết, biển đảo cho anh Tanaka.",
    lines: [
      {
        speaker: "田中",
        jp: "ランさん、沖縄旅行は どうでしたか。",
        reading: "らんさん、おきなわりょこうは どうでしたか。",
        romaji: "Ran-san, Okinawa ryokou wa dou deshita ka.",
        vi: "Lan ơi, chuyến du lịch Okinawa thế nào?"
      },
      {
        speaker: "ラン",
        jp: "とても 楽しかったです。海が きれいでしたし、天気も よかったです。",
        reading: "とても たのしかったです。うみが きれいでしたし、てんきも よかったです。",
        romaji: "Totemo tanoshikatta desu. Umi ga kirei deshita shi, tenki mo yokatta desu.",
        vi: "Đã rất vui anh ạ. Biển đẹp mà thời tiết cũng đẹp nữa."
      },
      {
        speaker: "田中",
        jp: "沖縄は 東京より ずっと 暖かかったですか。",
        reading: "おきなわは とうきょうより ずっと あたたかかったですか。",
        romaji: "Okinawa wa Toukyou yori zutto atatakakatta desu ka.",
        vi: "Okinawa có ấm hơn hẳn Tokyo không?"
      },
      {
        speaker: "ラン",
        jp: "はい、東京より ずっと 暖かかったです。でも、空港から ホテルまで ちょっと 遠かったです。",
        reading: "はい、とうきょうより ずっと あたたかかったです。でも、くうこうから ほてるまで ちょっと とおかったです。",
        romaji: "Hai, Toukyou yori zutto atatakakatta desu. Demo, kuukou kara hoteru made chotto tookatta desu.",
        vi: "Vâng, ấm hơn hẳn Tokyo ạ. Nhưng từ sân bay về khách sạn thì hơi xa một chút."
      },
      {
        speaker: "田中",
        jp: "日本の季節で ランさんは いつが 一番 好きですか。",
        reading: "にほんのきせつで らんさんは いつが いちばん すきですか。",
        romaji: "Nihon no kisetsu de Ran-san wa itsu ga ichiban suki desu ka.",
        vi: "Trong các mùa của Nhật Bản thì Lan thích mùa nào nhất?"
      },
      {
        speaker: "ラン",
        jp: "秋が 一番 好きです。涼しいですから、紅葉も とても きれいです。",
        reading: "あきが いちばん すきです。すずしいですから、こうようも とても きれいです。",
        romaji: "Aki ga ichiban suki desu. Suzushii desu kara, kouyou mo totemo kirei desu.",
        vi: "Em thích mùa thu nhất ạ. Vì trời mát mẻ, mà lá đỏ cũng rất đẹp."
      }
    ]
  },
  drills: [
    {
      id: "jp12-d1",
      viPrompt: "Trong chỗ này cái nào tốt nhất?（どれ）",
      hint: "Trong chỗ này = この中で; tốt nhất = 一番いいですか",
      jpAnswer: "この中でどれが一番いいですか。",
      readingAnswer: "このなかでどれがいちばんいいですか。",
      romajiAnswer: "Kono naka de dore ga ichiban ii desu ka.",
      acceptedAnswers: [
        "この中でどれが一番いいですか。",
        "この中で、どれが一番いいですか。",
        "このなかでどれがいちばんいいですか。"
      ],
      explain: "Khi chọn 1 vật tốt nhất trong nhóm cụ thể từ 3 vật trở lên trước mặt (この中で), dùng nghi vấn từ どれ + が + 一番いいですか."
    },
    {
      id: "jp12-d2",
      viPrompt: "Giữa táo và cam (quýt) thì bạn thích loại quả nào?（どちら）",
      hint: "りんごと みかん（と）、どちらが 好きですか",
      jpAnswer: "りんごとみかん、どちらが好きですか。",
      readingAnswer: "りんごとみかん、どちらがすきですか。",
      romajiAnswer: "Ringo to mikan, dochira ga suki desu ka.",
      acceptedAnswers: [
        "りんごとみかん、どちらが好きですか。",
        "りんごとみかんとどちらが好きですか。",
        "りんごとみかんと、どちらが好きですか。",
        "りんごとみかん、どちらがすきですか。"
      ],
      explain: "So sánh lựa chọn giữa 2 đối tượng (りんごとみかん) luôn dùng どちらが 好きですか."
    },
    {
      id: "jp12-d3",
      viPrompt: "Hôm qua trời rất lạnh.（とても）",
      hint: "Quá khứ của tính từ đuôi い: 寒い（さむい）→ 寒かったです",
      jpAnswer: "きのうはとても寒かったです。",
      readingAnswer: "きのうはとてもさむかったです。",
      romajiAnswer: "Kinou wa totemo samukatta desu.",
      acceptedAnswers: [
        "きのうはとても寒かったです。",
        "昨日はとても寒かったです。",
        "きのうはとてもさむかったです。"
      ],
      explain: "Tính từ đuôi い ở quá khứ khẳng định: bỏ い thêm かったです (寒い → 寒かったです)."
    },
    {
      id: "jp12-d4",
      viPrompt: "Nhật Bản đông người hơn Việt Nam.（人が多い）",
      hint: "A は B より + 人が多いです",
      jpAnswer: "日本はベトナムより人が多いです。",
      readingAnswer: "にほんはべとなむよりひとがおおいです。",
      romajiAnswer: "Nihon wa Betonamu yori hito ga ooi desu.",
      acceptedAnswers: [
        "日本はベトナムより人が多いです。",
        "にほんはベトナムよりひとがおおいです。",
        "にほんはべとなむよりひとがおおいです。"
      ],
      explain: "Mẫu so sánh hơn: 日本は (A) + ベトナムより (hơn B) + 人が多いです (đông người)."
    },
    {
      id: "jp12-d5",
      viPrompt: "Kì thi năm nay đơn giản hơn năm ngoái. （簡単）",
      hint: "今年の試験は 去年の試験より 簡単です",
      jpAnswer: "今年の試験は去年の試験より簡単です。",
      readingAnswer: "ことしのしけんはきょねんのしけんよりかんたんです。",
      romajiAnswer: "Kotoshi no shiken wa kyonen no shiken yori kantan desu.",
      acceptedAnswers: [
        "今年の試験は去年の試験より簡単です。",
        "今年の試験は去年より簡単です。",
        "ことしのしけんはきょねんのしけんよりかんたんです。"
      ],
      explain: "今年の試験 (kỳ thi năm nay) so sánh với 去年の試験 (kỳ thi năm ngoái) qua trợ từ より và tính từ đuôi な 簡単（かんたん）."
    }
  ],
  quiz: [
    {
      id: "jp12-q1",
      q: "Dạng quá khứ khẳng định và quá khứ phủ định của tính từ「いい」(tốt) là gì?",
      options: [
        "A. いかったです ・ いくなかったです",
        "B. よかったです ・ よくなかったです",
        "C. いいでした ・ いいじゃありませんでした",
        "D. よいでした ・ よくありませんでした"
      ],
      correct: 1,
      explain: "いい là tính từ bất quy tắc duy nhất biến gốc thành よ khi chia: よかったです (đã tốt) và よくなかったです (đã không tốt)."
    },
    {
      id: "jp12-q2",
      q: "Chọn đáp án đúng:「昨日の試験は 簡単（　　　）。」(Bài thi hôm qua đã không dễ.)",
      options: [
        "A. じゃありませんでした",
        "B. くなかったです",
        "C. くないでした",
        "D. じゃなかったでした"
      ],
      correct: 0,
      explain: "簡単（かんたん）là tính từ đuôi な, nên quá khứ phủ định lịch sự là 簡単じゃありませんでした (hoặc ではありませんでした)."
    },
    {
      id: "jp12-q3",
      q: "Điền trợ từ đúng:「飛行機は 車（　　）ずっと 速いです。」",
      options: [
        "A. ほど",
        "B. のほうが",
        "C. より",
        "D. のなかで"
      ],
      correct: 2,
      explain: "A は B より（ずっと）Adj です: Máy bay nhanh hơn hẳn ô tô."
    },
    {
      id: "jp12-q4",
      q: "Khi hỏi sự lựa chọn giữa 2 người:「田中先生と 鈴木先生と（　　）が いけめんですか。」ta dùng từ nào?",
      options: [
        "A. だれ",
        "B. どれ",
        "C. なに",
        "D. どちら"
      ],
      correct: 3,
      explain: "Khi so sánh giữa ĐÚNG 2 đối tượng (kể cả người, vật hay nơi chốn), tiếng Nhật luôn dùng どちら (KHÔNG dùng だれ hay どれ)."
    },
    {
      id: "jp12-q5",
      q: "Điền từ để hỏi đúng:「一年で（　　）が 一番 涼しいですか。」",
      options: [
        "A. どこ",
        "B. いつ",
        "C. どれ",
        "D. なに"
      ],
      correct: 1,
      explain: "Phạm vi 一年で (trong một năm) hỏi về thời điểm/mùa nên dùng nghi vấn từ いつ (khi nào/mùa nào)."
    },
    {
      id: "jp12-q6",
      q: "「コーヒーと お茶と どちらが 好きですか。」— Cách trả lời tự nhiên khi thích cả hai là:",
      options: [
        "A. どちらも 好きです。",
        "B. どれでも 好きです。",
        "C. ぜんぶ 好きです。",
        "D. ふたつ 好きです。"
      ],
      correct: 0,
      explain: "どちらも + Khẳng định/Phủ định mang nghĩa 'cả hai đều ~'."
    },
    {
      id: "jp12-q7",
      q: "Điền trợ từ đúng vào 2 chỗ trống:「スポーツ（　　）サッカー（　　）一番 おもしろいです。」",
      options: [
        "A. に ・ は",
        "B. で ・ が",
        "C. を ・ が",
        "D. の ・ は"
      ],
      correct: 1,
      explain: "Mẫu so sánh nhất: Phạm vi + で (hoặc の中で) + Đối tượng + が + 一番 + Tính từ."
    },
    {
      id: "jp12-q8",
      q: "Cặp tính từ trái nghĩa nào dưới đây KHÔNG chính xác?",
      options: [
        "A. おもい (nặng) ↔ かるい (nhẹ)",
        "B. ちかい (gần) ↔ とおい (xa)",
        "C. あたたかい (ấm) ↔ すずしい (mát)",
        "D. あまい (cay) ↔ からい (ngọt)"
      ],
      correct: 3,
      explain: "あまい（甘い）là ngọt, còn からい（辛い）mới là cay (bị đảo ngược nghĩa)."
    },
    {
      id: "jp12-q9",
      q: "Câu「おとといのパーティーは どうでしたか。」hỏi về điều gì?",
      options: [
        "A. Bữa tiệc hôm kia tổ chức ở đâu?",
        "B. Bữa tiệc hôm kia như thế nào?",
        "C. Bữa tiệc ngày mốt lúc mấy giờ?",
        "D. Ai đã đến bữa tiệc hôm qua?"
      ],
      correct: 1,
      explain: "おととい là hôm kia; ～は どうでしたか dùng để hỏi cảm nhận/đánh giá về một sự kiện đã diễn ra."
    },
    {
      id: "jp12-q10",
      q: "Theo phần Văn hóa Bài 12, từ「紅葉（こうよう）」đặc trưng cho mùa nào tại Nhật Bản?",
      options: [
        "A. 春（はる）— Mùa xuân",
        "B. 夏（なつ）— Mùa hè",
        "C. 秋（あき）— Mùa thu",
        "D. 冬（ふゆ）— Mùa đông"
      ],
      correct: 2,
      explain: "紅葉（こうよう - lá đỏ）là biểu tượng đặc trưng của mùa thu Nhật Bản (từ tháng 9 đến tháng 11)."
    }
  ]
});

window.registerJpLesson({
  lesson: 13,
  phaseId: "jp_p3",
  title: "Bài 13: Giấc mơ trúng xổ số của tôi (Mong muốn ほしい・Vたい & Mục đích)",
  summary: "Diễn tả ước muốn sở hữu đồ vật/người với N が ほしいです, mong muốn thực hiện hành động với V ます → V たいです, cấu trúc đi/đến/về đâu để làm gì (V ます / Danh động từ + に 行きます) và cách dùng đại từ bất định どこか・なにか.",
  videos: [
    "Bản sao của 1 Kanji.mp4_2_2.mp4",
    "Bản sao của 2 Từ vựng.mp4_2.mp4",
    "Bản sao của 3 Ngữ pháp.mp4_2.mp4",
    "Bản sao của 4  Nâng cao Mina bài 13.MP4_2.mp4",
    "Bản sao của 5  Hội thoại.mp4_2.mp4",
    "Bản sao của 6 Nghe hiểu.mp4",
    "Bản sao của 7  Đọc hiểu.mp4"
  ],
  vocab: [
    { id: "jp13-v1", kana: "あそびます", kanji: "遊びます", romaji: "asobimasu", hanViet: "DU", meaning: "chơi, đi chơi (Nhóm I: あそぶ)", group: "Động từ" },
    { id: "jp13-v2", kana: "およぎます", kanji: "泳ぎます", romaji: "oyogimasu", hanViet: "VỊNH", meaning: "bơi (Nhóm I: およぐ)", group: "Động từ" },
    { id: "jp13-v3", kana: "むかえます", kanji: "迎えます", romaji: "mukaemasu", hanViet: "NGHÊNH", meaning: "đón (Nhóm II: むかえる)", group: "Động từ" },
    { id: "jp13-v4", kana: "つかれます", kanji: "疲れます", romaji: "tsukaremasu", hanViet: "BÌ", meaning: "mệt mỏi (Nhóm II: つかれる)", group: "Động từ" },
    { id: "jp13-v5", kana: "だします", kanji: "出します", romaji: "dashimasu", hanViet: "XUẤT", meaning: "gửi (thư), nộp (Nhóm I: だす)", group: "Động từ" },
    { id: "jp13-v6", kana: "はいります", kanji: "入ります", romaji: "hairimasu", hanViet: "NHẬP", meaning: "vào [喫茶店に 入ります] (Nhóm I: はいる)", group: "Động từ" },
    { id: "jp13-v7", kana: "でます", kanji: "出ます", romaji: "demasu", hanViet: "XUẤT", meaning: "ra, rời khỏi [喫茶店を 出ます] (Nhóm II: でる)", group: "Động từ" },
    { id: "jp13-v8", kana: "けっこんします", kanji: "結婚します", romaji: "kekkon shimasu", hanViet: "KẾT HÔN", meaning: "kết hôn, lập gia đình, cưới (Nhóm III)", group: "Động từ" },
    { id: "jp13-v9", kana: "かいものします", kanji: "買い物します", romaji: "kaimono shimasu", hanViet: "MÃI VẬT", meaning: "mua sắm, mua hàng (Nhóm III)", group: "Động từ" },
    { id: "jp13-v10", kana: "しょくじします", kanji: "食事します", romaji: "shokuji shimasu", hanViet: "THỰC SỰ", meaning: "dùng bữa, ăn uống (Nhóm III)", group: "Động từ" },
    { id: "jp13-v11", kana: "さんぽします", kanji: "散歩します", romaji: "sanpo shimasu", hanViet: "TẢN BỘ", meaning: "đi dạo [公園を 散歩します] (Nhóm III)", group: "Động từ" },
    { id: "jp13-v12", kana: "ほしい", kanji: "欲しい", romaji: "hoshii", hanViet: "DỤC", meaning: "muốn có (tính từ đuôi い)", group: "Tính từ cảm xúc" },
    { id: "jp13-v13", kana: "さびしい", kanji: "寂しい", romaji: "sabishii", hanViet: "TỊCH", meaning: "buồn, cô đơn", group: "Tính từ cảm xúc" },
    { id: "jp13-v14", kana: "ねむい", kanji: "眠い", romaji: "nemui", hanViet: "MIÊN", meaning: "buồn ngủ", group: "Tính từ cảm xúc" },
    { id: "jp13-v15", kana: "びじゅつ", kanji: "美術", romaji: "bijutsu", hanViet: "MỸ THUẬT", meaning: "mỹ thuật", group: "Hoạt động & Danh từ" },
    { id: "jp13-v16", kana: "つり", kanji: "釣り", romaji: "tsuri", hanViet: "ĐIẾU", meaning: "việc câu cá [釣りをします]", group: "Hoạt động & Danh từ" },
    { id: "jp13-v17", kana: "スキー", kanji: "", romaji: "sukii", hanViet: "", meaning: "trượt tuyết [スキーをします]", group: "Hoạt động & Danh từ" },
    { id: "jp13-v18", kana: "プール", kanji: "", romaji: "puuru", hanViet: "", meaning: "bể bơi, hồ bơi", group: "Hoạt động & Danh từ" },
    { id: "jp13-v19", kana: "かわ", kanji: "川", romaji: "kawa", hanViet: "XUYÊN", meaning: "con sông", group: "Hoạt động & Danh từ" },
    { id: "jp13-v20", kana: "さしみ", kanji: "刺身", romaji: "sashimi", hanViet: "THÍCH THÂN", meaning: "món gỏi cá sống Sashimi", group: "Hoạt động & Danh từ" },
    { id: "jp13-v21", kana: "ぎゅうにゅう", kanji: "牛乳", romaji: "gyuunyuu", hanViet: "NGƯU NHŨ", meaning: "sữa bò", group: "Hoạt động & Danh từ" },
    { id: "jp13-v22", kana: "こうちょう", kanji: "校長", romaji: "kouchou", hanViet: "HIỆU TRƯỞNG", meaning: "hiệu trưởng", group: "Xã hội & Đại từ bất định" },
    { id: "jp13-v23", kana: "けいざい", kanji: "経済", romaji: "keizai", hanViet: "KINH TẾ", meaning: "kinh tế", group: "Xã hội & Đại từ bất định" },
    { id: "jp13-v24", kana: "しやくしょ", kanji: "市役所", romaji: "shiyakusho", hanViet: "THỊ DỊCH SỞ", meaning: "tòa thị chính, ủy ban thành phố", group: "Xã hội & Đại từ bất định" },
    { id: "jp13-v25", kana: "なにか", kanji: "何か", romaji: "nanika", hanViet: "HÀ", meaning: "cái gì đó", group: "Xã hội & Đại từ bất định" },
    { id: "jp13-v26", kana: "どこか", kanji: "", romaji: "dokoka", hanViet: "", meaning: "đâu đó, chỗ nào đó", group: "Xã hội & Đại từ bất định" },
    { id: "jp13-v27", kana: "また", kanji: "", romaji: "mata", hanViet: "", meaning: "lại (lần nữa)", group: "Xã hội & Đại từ bất định" },
    { id: "jp13-v28", kana: "アパート", kanji: "", romaji: "apaato", hanViet: "", meaning: "khu nhà tập thể / căn hộ thấp tầng", group: "Văn hóa: Nhà ở Nhật Bản (日本の家)" },
    { id: "jp13-v29", kana: "マンション", kanji: "", romaji: "manshon", hanViet: "", meaning: "khu chung cư cao tầng kiên cố", group: "Văn hóa: Nhà ở Nhật Bản (日本の家)" },
    { id: "jp13-v30", kana: "いっこだて", kanji: "一戸建て", romaji: "ikkodate", hanViet: "NHẤT HỘ KIẾN", meaning: "nhà riêng nguyên căn", group: "Văn hóa: Nhà ở Nhật Bản (日本の家)" },
    { id: "jp13-v31", kana: "たたみ", kanji: "畳", romaji: "tatami", hanViet: "ĐIỆP", meaning: "chiếu cói Tatami truyền thống", group: "Văn hóa: Nhà ở Nhật Bản (日本の家)" },
    { id: "jp13-v32", kana: "おしいれ", kanji: "押入れ", romaji: "oshiire", hanViet: "ÁP NHẬP", meaning: "tủ âm tường đựng chăn đệm", group: "Văn hóa: Nhà ở Nhật Bản (日本の家)" }
  ],
  grammar: [
    {
      id: "jp13-g1",
      pattern: "（私は） N が ほしいです ／ ほしくないです",
      title: "1. Mong muốn sở hữu cái gì: N が ほしいです",
      explain: "ほしい là tính từ đuôi い diễn tả ước muốn có được một đồ vật, tiền bạc, thời gian hoặc mối quan hệ (bạn bè, người yêu). Đối tượng mong muốn đi với trợ từ が.",
      notes: [
        "Phủ định: N が ほしくないです (không muốn có). Quá khứ: N が ほしかったです.",
        "Hỏi: 何が（一番）ほしいですか (Bạn muốn có cái gì nhất?).",
        "Chú ý ngôi thứ 3: Trong giao tiếp chuẩn, khi tường thuật mong muốn của người thứ 3 thường dùng N を 欲しがっています (VD: 義さんは 車を 欲しがっています), tuy nhiên trong bài dịch sơ cấp câu đơn vẫn gặp 彼は～が欲しいです."
      ],
      examples: [
        {
          jp: "今、私は お金が 一番 ほしいです。",
          reading: "いま、わたしは おかねが いちばん ほしいです。",
          romaji: "Ima, watashi wa okane ga ichiban hoshii desu.",
          vi: "Bây giờ tôi muốn có tiền nhất."
        },
        {
          jp: "私は 彼女が ほしくないです。",
          reading: "わたしは かのじょが ほしくないです。",
          romaji: "Watashi wa kanojo ga hoshikunai desu.",
          vi: "Tôi không muốn có bạn gái."
        }
      ]
    },
    {
      id: "jp13-g2",
      pattern: "（私は） N を／が V(bỏ ます) + たいです",
      title: "2. Mong muốn làm việc gì: V たいです",
      explain: "Bỏ đuôi ます của động từ rồi cộng たいです để diễn tả mong muốn thực hiện hành động của bản thân. Đuôi たい biến đổi giống hệt một tính từ đuôi い (たくないです ／ たかったです ／ たくなかったです).",
      notes: [
        "Với ngoại động từ (食べます, 飲みます, 買います...), tân ngữ có thể đi với を hoặc が đều đúng (すしが 食べたいです ＝ すしを 食べたいです). Các trợ từ khác như へ, に, で, と giữ nguyên!",
        "Không muốn làm gì cả: 何も V たくないです (VD: 何も したくないです = Tôi chẳng muốn làm gì cả).",
        "Ngôi thứ 3: Dùng V(bỏ ます) + たがっています (VD: パク先生は ベトナム人と 結婚したがっています)."
      ],
      examples: [
        {
          jp: "眠いですから、コーヒーを 飲みたいです。",
          reading: "ねむいですから、こーひーを のみたいです。",
          romaji: "Nemui desu kara, koohii o nomitai desu.",
          vi: "Vì buồn ngủ nên tôi muốn uống cà phê."
        },
        {
          jp: "また 日本へ 行きたいです。",
          reading: "また にほんへ いきたいです。",
          romaji: "Mata Nihon e ikitai desu.",
          vi: "Tôi lại muốn đi Nhật Bản."
        }
      ]
    },
    {
      id: "jp13-g3",
      pattern: "Địa điểm へ + [V(bỏ ます) ／ Danh động từ N] + に 行きます・来ます・帰ります",
      title: "3. Đi / đến / về đâu ĐỂ làm gì (Mục đích của sự di chuyển)",
      explain: "Trợ từ に đặt ngay sau động từ bỏ ます (hoặc danh từ chỉ hành động như 買い物, 散歩, 勉強, 釣り, スキー) để chỉ mục đích của hành động di chuyển 行きます, 来ます, 帰ります.",
      notes: [
        "Với động từ Nhóm III (N します): Có 2 cách nói tương đương —「日本語を 勉強しに 行きます」hoặc「日本語の 勉強に 行きます」.",
        "Danh từ sự kiện như 花見 (ngắm hoa), 釣り (câu cá), 買い物 (mua sắm) gắn trực tiếp với に: 川へ 釣りに 行きます."
      ],
      examples: [
        {
          jp: "スーパーへ パンと 牛乳を 買いに 行きます。",
          reading: "すーぱーへ ぱんと ぎゅうにゅうを かいに いきます。",
          romaji: "Suupaa e pan to gyuunyuu o kai ni ikimasu.",
          vi: "Tôi đi siêu thị để mua bánh mì và sữa bò."
        },
        {
          jp: "実家へ 両親に 会いに 帰ります。",
          reading: "じっかへ りょうしんに あいに かえります。",
          romaji: "Jikka e ryoushin ni ai ni kaerimasu.",
          vi: "Tôi về nhà bố mẹ đẻ để gặp bố mẹ."
        },
        {
          jp: "日本へ 日本語の 勉強に 行きます。",
          reading: "にほんへ にほんごの べんきょうに いきます。",
          romaji: "Nihon e Nihongo no benkyou ni ikimasu.",
          vi: "Tôi đi Nhật để học tiếng Nhật."
        }
      ]
    },
    {
      id: "jp13-g4",
      pattern: "どこか（へ） ／ なにか（を）",
      title: "4. Đại từ bất định: どこか (nơi nào đó) & なにか (cái gì đó)",
      explain: "どこか chỉ một địa điểm không xác định rõ ('đâu đó'); なにか chỉ một vật/thứ không xác định rõ ('cái gì đó').",
      notes: [
        "Các trợ từ へ (sau どこか) và を, が (sau なにか) có thể được lược bỏ trong hội thoại tự nhiên (VD: なにか 食べますか ／ 夏休みに どこか 遊びに 行きましたか). Các trợ từ khác như で, に không được lược bỏ."
      ],
      examples: [
        {
          jp: "夏休みに どこかへ 遊びに 行きましたか。",
          reading: "なつやすみに どこかへ あそびに いきましたか。",
          romaji: "Natsuyasumi ni dokoka e asobi ni ikimashita ka.",
          vi: "Kỳ nghỉ hè bạn có đi chơi đâu đó không?"
        },
        {
          jp: "暑いですね。なにか 冷たい物を 飲みたいですか。",
          reading: "あついですね。なにか つめたいものを のみたいですか。",
          romaji: "Atsui desu ne. Nanika tsumetai mono o nomitai desu ka.",
          vi: "Trời nóng nhỉ. Bạn có muốn uống thứ gì đó mát lạnh không?"
        }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại thực tế Bài 13: Giấc mơ trúng xổ số của tôi",
    contextVi: "Hùng và Mai trò chuyện giờ nghỉ trưa về những điều muốn có và những nơi muốn đi nếu có thật nhiều tiền và kỳ nghỉ dài.",
    lines: [
      {
        speaker: "マイ",
        jp: "フンさん、今、何が 一番 ほしいですか。",
        reading: "ふんさん、いま、なにが いちばん ほしいですか。",
        romaji: "Fun-san, ima, nani ga ichiban hoshii desu ka.",
        vi: "Hùng ơi, bây giờ cậu muốn có cái gì nhất?"
      },
      {
        speaker: "フン",
        jp: "そうですね。大きな 一戸建ての 家が ほしいです。マイさんは？",
        reading: "そうですね。おおきな いっこだての いえが ほしいです。まいさんは？",
        romaji: "Sou desu ne. Ookina ikkodate no ie ga hoshii desu. Mai-san wa?",
        vi: "Để xem nào. Tớ muốn có một căn nhà riêng thật rộng. Còn Mai?"
      },
      {
        speaker: "マイ",
        jp: "私は 長い 休みが ほしいです。北海道へ スキーに 行きたいですから。",
        reading: "わたしは ながい やすみが ほしいです。ほっかいどうへ すきーに いきたいですから。",
        romaji: "Watashi wa nagai yasumi ga hoshii desu. Hokkaidou e sukii ni ikitai desu kara.",
        vi: "Tớ muốn có một kỳ nghỉ dài. Vì tớ muốn đi Hokkaido để trượt tuyết."
      },
      {
        speaker: "フン",
        jp: "いいですね！私も 日本へ おいしい 刺身を 食べに 行きたいです。",
        reading: "いいですね！わたしも にほんへ おいしい さしみを たべに いきたいです。",
        romaji: "Ii desu ne! Watashi mo Nihon e oishii sashimi o tabe ni ikitai desu.",
        vi: "Tuyệt quá nhỉ! Tớ cũng muốn đi Nhật để ăn món Sashimi thật ngon."
      },
      {
        speaker: "マイ",
        jp: "もう １２時ですね。おなかが すきましたから、なにか 食べに 行きませんか。",
        reading: "もう じゅうにじですね。おなかが すきましたから、なにか たべに いきませんか。",
        romaji: "Mou juuniji desu ne. Onaka ga sukimashita kara, nanika tabe ni ikimasen ka.",
        vi: "Đã 12 giờ rồi nhỉ. Đói bụng rồi nên mình đi ăn cái gì đó không?"
      },
      {
        speaker: "フン",
        jp: "ええ、駅の近くの レストランへ 食事しに 行きましょう。",
        reading: "ええ、えきのちかくの れすとらんへ しょくじしに いきましょう。",
        romaji: "Ee, eki no chikaku no resutoran e shokuji shi ni ikimashou.",
        vi: "Ừ, mình đến nhà hàng gần nhà ga dùng bữa thôi!"
      }
    ]
  },
  drills: [
    {
      id: "jp13-d1",
      viPrompt: "Tôi muốn sống ở một căn nhà mới. （住む）",
      hint: "Sống ở đâu dùng trợ từ に; 住みます → 住みたいです",
      jpAnswer: "新しい家に住みたいです。",
      readingAnswer: "あたらしいいえにすみたいです。",
      romajiAnswer: "Atarashii ie ni sumitai desu.",
      acceptedAnswers: [
        "新しい家に住みたいです。",
        "私は新しい家に住みたいです。",
        "あたらしいいえにすみたいです。"
      ],
      explain: "Động từ 住む（すみます - sống ở）đi với trợ từ に chỉ nơi cư trú; bỏ ます + たいです → 住みたいです."
    },
    {
      id: "jp13-d2",
      viPrompt: "Tôi lại muốn tới Nhật. （また）",
      hint: "また + 日本へ + 行きたいです",
      jpAnswer: "また日本へ行きたいです。",
      readingAnswer: "またにほんへいきたいです。",
      romajiAnswer: "Mata Nihon e ikitai desu.",
      acceptedAnswers: [
        "また日本へ行きたいです。",
        "また日本に行きたいです。",
        "またにほんへいきたいです。"
      ],
      explain: "Phó từ また (lại/lần nữa) đặt đầu câu; 行きます bỏ ます + たいです → 行きたいです."
    },
    {
      id: "jp13-d3",
      viPrompt: "Anh ấy muốn có cái ô tô mới.（欲しい）",
      hint: "彼は + 新しい車が + 欲しいです",
      jpAnswer: "彼は新しい車が欲しいです。",
      readingAnswer: "かれはあたらしいくるまがほしいです。",
      romajiAnswer: "Kare wa atarashii kuruma ga hoshii desu.",
      acceptedAnswers: [
        "彼は新しい車が欲しいです。",
        "彼は新しい車がほしいです。",
        "彼は新しい車を欲しがっています。",
        "かれはあたらしいくるまがほしいです。"
      ],
      explain: "Đáp án chính thức trong sách bài tập Dũng Mori dùng 彼は新しい車が欲しいです (ngoài ra trong giao tiếp thực tế ngôi thứ 3 cũng dùng 新しい車を欲しがっています)."
    },
    {
      id: "jp13-d4",
      viPrompt: "Cuối tuần trước, tôi đã ra sông câu cá với con. （釣りに）",
      hint: "先週の週末 + 子供と + 川へ + 釣りに + 行きました",
      jpAnswer: "先週の週末、子供と川へ釣りに行きました。",
      readingAnswer: "せんしゅうのしゅうまつ、こどもとかわへつりにいきました。",
      romajiAnswer: "Senshuu no shuumatsu, kodomo to kawa e tsuri ni ikimashita.",
      acceptedAnswers: [
        "先週の週末、子供と川へ釣りに行きました。",
        "先週の週末 子供と川へ釣りに行きました。",
        "先週の週末子供と川へ釣りに行きました。",
        "せんしゅうのしゅうまつ、こどもとかわへつりにいきました。"
      ],
      explain: "釣り（つり - việc câu cá）là danh từ chỉ hoạt động nên kết hợp trực tiếp với に 行きました để chỉ mục đích đi câu cá."
    },
    {
      id: "jp13-d5",
      viPrompt: "Cậu đã đi chơi đâu trong kì nghỉ xuân vậy?（春休み）",
      hint: "春休みに + どこかへ + 遊びに + 行きましたか",
      jpAnswer: "春休みにどこかへ遊びに行きましたか。",
      readingAnswer: "はるやすみにどこかへあそびにいきましたか。",
      romajiAnswer: "Haruyasumi ni dokoka e asobi ni ikimashita ka.",
      acceptedAnswers: [
        "春休みにどこかへ遊びに行きましたか。",
        "春休みにどこか遊びに行きましたか。",
        "春休みにどこへ遊びに行きましたか。",
        "はるやすみにどこかへあそびにいきましたか。"
      ],
      explain: "遊びます bỏ ます thành 遊び + に 行きましたか (đã đi chơi). どこか（へ）diễn tả 'đi đâu đó' trong kỳ nghỉ xuân."
    }
  ],
  quiz: [
    {
      id: "jp13-q1",
      q: "Chọn trợ từ đúng:「私は 新しい パソコン（　　）ほしいです。」",
      options: [
        "A. を",
        "B. が",
        "C. に",
        "D. で"
      ],
      correct: 1,
      explain: "ほしい là tính từ đuôi い nên đối tượng muốn sở hữu luôn đi với trợ từ が (KHÔNG dùng を với ほしいです)."
    },
    {
      id: "jp13-q2",
      q: "Dạng phủ định đúng của「すしが 食べたいです」là gì?",
      options: [
        "A. すしが 食べたくないです。",
        "B. すしが 食べたいじゃありません。",
        "C. すしが 食べないたいです。",
        "D. すしが 食べたくありませんでした。"
      ],
      correct: 0,
      explain: "V たい chia giống hệt tính từ đuôi い: bỏ い + くないです → 食べたくないです (không muốn ăn)."
    },
    {
      id: "jp13-q3",
      q: "Chọn câu đúng ngữ pháp cho nghĩa:「Tôi đến thư viện để mượn sách.」",
      options: [
        "A. 図書館へ 本を 借りますに 行きます。",
        "B. 図書館へ 本を 借りに 行きます。",
        "C. 図書館に 本の 借りに 行きます。",
        "D. 図書館で 本を 借りに 行きます。"
      ],
      correct: 1,
      explain: "Mẫu mục đích di chuyển: Địa điểm へ + V(bỏ ます) + に 行きます. 借ります bỏ ます còn 借り + に 行きます."
    },
    {
      id: "jp13-q4",
      q: "Trong các câu sau, câu nào sử dụng「勉強」SAI ngữ pháp?",
      options: [
        "A. 日本へ 経済を 勉強しに 行きます。",
        "B. 日本へ 経済の 勉強に 行きます。",
        "C. 日本へ 経済を 勉強に 行きます。",
        "D. 日本で 経済を 勉強したいです。"
      ],
      correct: 2,
      explain: "Nếu dùng danh từ 勉強 + に 行きます thì phải nối danh từ trước bằng の (経済の勉強に行きます); nếu dùng trợ từ を thì phải có し (経済を勉強しに行きます)."
    },
    {
      id: "jp13-q5",
      q: "Điền vào chỗ trống:「駅へ 先生を（　　）に 行きます。」(Tôi ra ga để đón thầy giáo.)",
      options: [
        "A. むかえ",
        "B. むかい",
        "C. むかえる",
        "D. むかえり"
      ],
      correct: 0,
      explain: "Động từ đón là 迎えます（むかえます - Nhóm II）, bỏ ます còn むかえ + に 行きます."
    },
    {
      id: "jp13-q6",
      q: "Chọn câu tự nhiên nhất khi rủ/hỏi người khác trong trời nắng nóng:「のどが かわきましたね。（　　）飲みたいですか。」",
      options: [
        "A. どこか",
        "B. なにか",
        "C. だれか",
        "D. いつか"
      ],
      correct: 1,
      explain: "なにか（何か - thứ gì đó/cái gì đó）lược bỏ trợ từ を đứng trước 飲みたいですか (Bạn có muốn uống gì đó không?)."
    },
    {
      id: "jp13-q7",
      q: "Khi nói「Tôi không muốn làm gì cả (vì mệt)」, câu nào dưới đây đúng?",
      options: [
        "A. なにか したくないです。",
        "B. なにも したくないです。",
        "C. なにが したくないです。",
        "D. なにも したいです。"
      ],
      correct: 1,
      explain: "なにも (cái gì cũng không) luôn đi với vị ngữ phủ định したくないです = không muốn làm gì cả."
    },
    {
      id: "jp13-q8",
      q: "Cặp động từ trái nghĩa「vào quán giải khát」và「ra khỏi quán giải khát」đi với trợ từ nào đúng?",
      options: [
        "A. 喫茶店を 入ります ・ 喫茶店に 出ます",
        "B. 喫茶店に 入ります ・ 喫茶店を 出ます",
        "C. 喫茶店で 入ります ・ 喫茶店から 出ます",
        "D. 喫茶店へ 入ります ・ 喫茶店へ 出ます"
      ],
      correct: 1,
      explain: "Điểm ngữ pháp kinh điển JLPT N5: Vào đâu dùng に 入ります; Rời khỏi/ra khỏi đâu dùng を 出ます!"
    },
    {
      id: "jp13-q9",
      q: "Khi tường thuật mong muốn của ngôi thứ 3 theo sách Dũng Mori:「Dung校長は 韓国へ（　　）。」",
      options: [
        "A. 行きたがっています",
        "B. 行くほしいです",
        "C. 行きたいでした",
        "D. 行きにたいです"
      ],
      correct: 0,
      explain: "Với ngôi thứ 3, V たい đổi thành V(bỏ ます) + たがっています (行きたがっています = đang muốn đi)."
    },
    {
      id: "jp13-q10",
      q: "Trong mục Văn hóa Bài 13 về Nhà ở Nhật Bản,「一戸建て（いっこだて）」và「押入れ（おしいれ）」nghĩa là gì?",
      options: [
        "A. Khu chung cư cao tầng & chiếu Tatami",
        "B. Nhà riêng nguyên căn & tủ âm tường đựng chăn đệm",
        "C. Nhà tập thể & ban công phơi đồ",
        "D. Ký túc xá & giá để giày"
      ],
      correct: 1,
      explain: "一戸建て là nhà riêng nguyên căn; 押入れ là tủ âm tường truyền thống dùng để cất chăn đệm ふとん."
    }
  ]
});

window.registerJpLesson({
  lesson: 14,
  phaseId: "jp_p3",
  title: "Bài 14: Bức thư bằng hình ảnh của tôi (Động từ Thể て, Vてください & Vています)",
  summary: "Nắm vững bảng quy tắc vàng chia Động từ Thể て cho cả 3 nhóm (Nhóm I biến âm って・んで・して・いて・いで + ngoại lệ 行って, Nhóm II và Nhóm III), mẫu câu yêu cầu lịch sự V てください, hành động đang diễn ra V ています và lời đề nghị giúp đỡ V ましょうか.",
  videos: [
    "Bản sao của 1 Kanji.mp4_2.mp4",
    "Bản sao của 3 Ngữ pháp 1.mp4_2.mp4",
    "Bản sao của 4 Ngữ pháp 2.mp4_2.mp4",
    "Bản sao của 5 Nâng cao Mina bài 14+15.MP4_2.mp4",
    "Bản sao của 8 Đọc hiểu.mp4_2.mp4"
  ],
  vocab: [
    { id: "jp14-v1", kana: "てつだいます", kanji: "手伝います", romaji: "tetsudaimasu", hanViet: "THỦ TRUYỀN", meaning: "giúp, giúp đỡ (Nhóm I: てつだう → てつだって)", group: "Động từ Nhóm I" },
    { id: "jp14-v2", kana: "けします", kanji: "消します", romaji: "keshimasu", hanViet: "TIÊU", meaning: "tắt (điện, điều hòa), xóa (Nhóm I: けす → けして)", group: "Động từ Nhóm I" },
    { id: "jp14-v3", kana: "はなします", kanji: "話します", romaji: "hanashimasu", hanViet: "THOẠI", meaning: "nói, nói chuyện (Nhóm I: はなす → はなして)", group: "Động từ Nhóm I" },
    { id: "jp14-v4", kana: "まちます", kanji: "待ちます", romaji: "machimasu", hanViet: "ĐÃI", meaning: "đợi, chờ (Nhóm I: まつ → まって)", group: "Động từ Nhóm I" },
    { id: "jp14-v5", kana: "もちます", kanji: "持ちます", romaji: "mochimasu", hanViet: "TRÌ", meaning: "mang, cầm (Nhóm I: もつ → もって)", group: "Động từ Nhóm I" },
    { id: "jp14-v6", kana: "とります", kanji: "取ります", romaji: "torimasu", hanViet: "THỦ", meaning: "lấy, chuyển giúp (Nhóm I: とる → とって)", group: "Động từ Nhóm I" },
    { id: "jp14-v7", kana: "ふります", kanji: "降ります", romaji: "furimasu", hanViet: "GIÁNG", meaning: "(mưa, tuyết) rơi [雨が 降ります] (Nhóm I: ふる → ふって)", group: "Động từ Nhóm I" },
    { id: "jp14-v8", kana: "まがります", kanji: "曲がります", romaji: "magarimasu", hanViet: "KHÚC", meaning: "rẽ, quẹo [右へ/に 曲がります] (Nhóm I: まがる → まがって)", group: "Động từ Nhóm I" },
    { id: "jp14-v9", kana: "いそぎます", kanji: "急ぎます", romaji: "isogimasu", hanViet: "CẤP", meaning: "nhanh, gấp, vội (Nhóm I: いそぐ → いそいで)", group: "Động từ Nhóm I" },
    { id: "jp14-v10", kana: "よびます", kanji: "呼びます", romaji: "yobimasu", hanViet: "HÔ", meaning: "gọi (taxi, tên) (Nhóm I: よぶ → よんで)", group: "Động từ Nhóm I" },
    { id: "jp14-v11", kana: "おしえます", kanji: "教えます", romaji: "oshiemasu", hanViet: "GIÁO", meaning: "nói, cho biết, dạy (Nhóm II: おしえる → おしえて)", group: "Động từ Nhóm II & III" },
    { id: "jp14-v12", kana: "つけます", kanji: "付けます", romaji: "tsukemasu", hanViet: "PHỤ", meaning: "bật (điện, điều hòa) (Nhóm II: つける → つけて)", group: "Động từ Nhóm II & III" },
    { id: "jp14-v13", kana: "あけます", kanji: "開けます", romaji: "akemasu", hanViet: "KHAI", meaning: "mở (cửa, cửa sổ) (Nhóm II: あける → あけて)", group: "Động từ Nhóm II & III" },
    { id: "jp14-v14", kana: "しめます", kanji: "閉めます", romaji: "shimemasu", hanViet: "BẾ", meaning: "đóng (cửa, cửa sổ) (Nhóm II: しめる → しめて)", group: "Động từ Nhóm II & III" },
    { id: "jp14-v15", kana: "とめます", kanji: "止めます", romaji: "tomemasu", hanViet: "CHỈ", meaning: "dừng, đỗ (xe) (Nhóm II: とめる → とめて)", group: "Động từ Nhóm II & III" },
    { id: "jp14-v16", kana: "みせます", kanji: "見せます", romaji: "misemasu", hanViet: "KIẾN", meaning: "cho xem, xuất trình (Nhóm II: みせる → みせて)", group: "Động từ Nhóm II & III" },
    { id: "jp14-v17", kana: "はじめます", kanji: "始めます", romaji: "hajimemasu", hanViet: "THỦY", meaning: "bắt đầu (Nhóm II: はじめる → はじめて)", group: "Động từ Nhóm II & III" },
    { id: "jp14-v18", kana: "コピーします", kanji: "", romaji: "kopii shimasu", hanViet: "", meaning: "photocopy, sao chép (Nhóm III → コピーして)", group: "Động từ Nhóm II & III" },
    { id: "jp14-v19", kana: "しお", kanji: "塩", romaji: "shio", hanViet: "DIÊM", meaning: "muối", group: "Đồ vật đời sống" },
    { id: "jp14-v20", kana: "さとう", kanji: "砂糖", romaji: "satou", hanViet: "SA ĐƯỜNG", meaning: "đường", group: "Đồ vật đời sống" },
    { id: "jp14-v21", kana: "ふとん", kanji: "布団", romaji: "futon", hanViet: "BỐ ĐOÀN", meaning: "chăn, đệm kiểu Nhật", group: "Đồ vật đời sống" },
    { id: "jp14-v22", kana: "まど", kanji: "窓", romaji: "mado", hanViet: "SONG", meaning: "cửa sổ", group: "Đồ vật đời sống" },
    { id: "jp14-v23", kana: "ドア", kanji: "", romaji: "doa", hanViet: "", meaning: "cửa ra vào", group: "Đồ vật đời sống" },
    { id: "jp14-v24", kana: "エアコン", kanji: "", romaji: "eakon", hanViet: "", meaning: "máy điều hòa", group: "Đồ vật đời sống" },
    { id: "jp14-v25", kana: "チケット", kanji: "", romaji: "chiketto", hanViet: "", meaning: "vé", group: "Đồ vật đời sống" },
    { id: "jp14-v26", kana: "きって", kanji: "切手", romaji: "kitte", hanViet: "THIẾT THỦ", meaning: "tem thư", group: "Đồ vật đời sống" },
    { id: "jp14-v27", kana: "ふうとう", kanji: "封筒", romaji: "fuutou", hanViet: "PHONG ĐỒNG", meaning: "phong bì", group: "Đồ vật đời sống" },
    { id: "jp14-v28", kana: "げんきん", kanji: "現金", romaji: "genkin", hanViet: "HIỆN KIM", meaning: "tiền mặt", group: "Đồ vật đời sống" },
    { id: "jp14-v29", kana: "なまえ", kanji: "名前", romaji: "namae", hanViet: "DANH TIỀN", meaning: "tên", group: "Thông tin & Phó từ" },
    { id: "jp14-v30", kana: "じゅうしょ", kanji: "住所", romaji: "juusho", hanViet: "TRÚ SỞ", meaning: "địa chỉ", group: "Thông tin & Phó từ" },
    { id: "jp14-v31", kana: "でんわばんごう", kanji: "電話番号", romaji: "denwa bangou", hanViet: "ĐIỆN THOẠI PHIÊN HIỆU", meaning: "số điện thoại", group: "Thông tin & Phó từ" },
    { id: "jp14-v32", kana: "ことば", kanji: "言葉", romaji: "kotoba", hanViet: "NGÔN DIỆP", meaning: "từ ngữ, tiếng", group: "Thông tin & Phó từ" },
    { id: "jp14-v33", kana: "よみかた", kanji: "読み方", romaji: "yomikata", hanViet: "ĐỘC PHƯƠNG", meaning: "cách đọc", group: "Thông tin & Phó từ" },
    { id: "jp14-v34", kana: "いみ", kanji: "意味", romaji: "imi", hanViet: "Ý VỊ", meaning: "ý nghĩa", group: "Thông tin & Phó từ" },
    { id: "jp14-v35", kana: "～かた", kanji: "～方", romaji: "~kata", hanViet: "PHƯƠNG", meaning: "cách làm ~ (gắn sau V bỏ ます)", group: "Thông tin & Phó từ" },
    { id: "jp14-v36", kana: "おなじ", kanji: "同じ", romaji: "onaji", hanViet: "ĐỒNG", meaning: "giống nhau", group: "Thông tin & Phó từ" },
    { id: "jp14-v37", kana: "ゆっくり", kanji: "", romaji: "yukkuri", hanViet: "", meaning: "chậm rãi, thong thả, thoải mái", group: "Thông tin & Phó từ" },
    { id: "jp14-v38", kana: "すぐ", kanji: "", romaji: "sugu", hanViet: "", meaning: "ngay, lập tức", group: "Thông tin & Phó từ" },
    { id: "jp14-v39", kana: "あとで", kanji: "後で", romaji: "ato de", hanViet: "HẬU", meaning: "sau, lát nữa", group: "Thông tin & Phó từ" },
    { id: "jp14-v40", kana: "もうすこし", kanji: "もう少し", romaji: "mou sukoshi", hanViet: "THIỂU", meaning: "thêm một chút nữa", group: "Thông tin & Phó từ" },
    { id: "jp14-v41", kana: "もう～", kanji: "", romaji: "mou~", hanViet: "", meaning: "thêm ~ (đi trước lượng từ: もう一杯 = thêm 1 cốc nữa)", group: "Thông tin & Phó từ" },
    { id: "jp14-v42", kana: "いいですよ", kanji: "", romaji: "ii desu yo", hanViet: "", meaning: "Được chứ. / Được ạ.", group: "Thông tin & Phó từ" },
    { id: "jp14-v43", kana: "びょういん", kanji: "病院", romaji: "byouin", hanViet: "BỆNH VIỆN", meaning: "bệnh viện (gặp trực tiếp gọi bác sĩ là 先生)", group: "Văn hóa: Bệnh viện (病院)" },
    { id: "jp14-v44", kana: "ほけんしょう", kanji: "保険証", romaji: "hokenshou", hanViet: "BẢO HIỂM CHỨNG", meaning: "thẻ bảo hiểm y tế (giảm 70% viện phí tại Nhật)", group: "Văn hóa: Bệnh viện (病院)" },
    { id: "jp14-v45", kana: "いたい", kanji: "痛い", romaji: "itai", hanViet: "THỐNG", meaning: "đau [ここが 痛いです = đau ở đây]", group: "Văn hóa: Bệnh viện (病院)" },
    { id: "jp14-v46", kana: "のど", kanji: "喉", romaji: "nodo", hanViet: "HẦU", meaning: "cổ họng [のどが 痛いです = đau họng]", group: "Văn hóa: Bệnh viện (病院)" },
    { id: "jp14-v47", kana: "おなか", kanji: "お腹", romaji: "onaka", hanViet: "PHÚC", meaning: "bụng [おなかが 痛いです = đau bụng]", group: "Văn hóa: Bệnh viện (病院)" }
  ],
  grammar: [
    {
      id: "jp14-g1",
      pattern: "Nhóm I (って・んで・して・いて・いで) ｜ Nhóm II (bỏ ます + て) ｜ Nhóm III (して・きて)",
      title: "1. Quy tắc chia Động từ Thể て (て形)",
      explain: "Thể て là nền tảng quan trọng bậc nhất của ngữ pháp N5–N4. Cách chia phụ thuộc vào nhóm động từ (dựa theo âm ngay trước ます hoặc đuôi thể từ điển):",
      notes: [
        "Nhóm I — A. Đuôi う、つ、る (い、ち、り + ます) → って: 買う→買って, 待つ→待って, 取る→取って, 帰る→帰って.",
        "Nhóm I — B. Đuôi む、ぶ、ぬ (み、び、に + ます) → んで: 飲む→飲んで, 遊ぶ→遊んで, 呼ぶ→呼んで, 死ぬ→死んで.",
        "Nhóm I — C. Đuôi す (し + ます) → して: 話す→話して, 消す→消して.",
        "Nhóm I — D. Đuôi く (き + ます) → いて: 書く→書いて, 聞く→聞いて. NGOẠI LỆ DUY NHẤT: 行く（いきます）→ 行って（いって）!",
        "Nhóm I — E. Đuôi ぐ (ぎ + ます) → いで: 泳ぐ→泳いで, 急ぐ→急いで.",
        "Nhóm II (âm cột e trước ます + các động từ đặc biệt 見る, 起きる, 借りる, 足りる, 浴びる, できる, いる) → Bỏ ます + て: 教えます→教えて, 見ます→見て, 借ります→借りて.",
        "Nhóm III: します → して (コピーします → コピーして); 来ます（きます）→ 来て（きて）."
      ],
      examples: [
        {
          jp: "買う → 買って ／ 飲む → 飲んで ／ 話す → 話して",
          reading: "かう → かって ／ のむ → のんで ／ はなす → はなして",
          romaji: "kau -> katte / nomu -> nonde / hanasu -> hanashite",
          vi: "Minh họa biến âm Nhóm I: う/つ/る → って, む/ぶ/ぬ → んで, す → して."
        },
        {
          jp: "聞く → 聞いて ／ 行く → 行って（特例） ／ 泳ぐ → 泳いで",
          reading: "きく → きいて ／ いく → いって ／ およぐ → およいで",
          romaji: "kiku -> kiite / iku -> itte / oyogu -> oyoide",
          vi: "Minh họa biến âm く → いて (riêng 行く → 行って) và ぐ → いで."
        }
      ]
    },
    {
      id: "jp14-g2",
      pattern: "V てください",
      title: "2. Yêu cầu, nhờ vả hoặc mời mọc lịch sự: Hãy làm ~ đi!",
      explain: "Dùng V てください khi nhờ vả, hướng dẫn hoặc yêu cầu người nghe thực hiện một hành động một cách lịch sự. Khi nhờ vả thường thêm すみませんが ở đầu câu.",
      notes: [
        "Phân biệt với Danh từ + を + ください (Cho tôi xin/mua vật N): チケットを ２枚 ください."
      ],
      examples: [
        {
          jp: "すみませんが、エアコンを つけて ください。",
          reading: "すみませんが、えあこんを つけて ください。",
          romaji: "Sumimasen ga, eakon o tsukete kudasai.",
          vi: "Xin lỗi, phiền bạn bật máy điều hòa giúp tôi với."
        },
        {
          jp: "あのう、すみませんが、彼女の 電話番号を 教えて ください。",
          reading: "あのう、すみませんが、かのじょの でんわばんごうを おしえて ください。",
          romaji: "Anou, sumimasen ga, kanojo no denwa bangou o oshiete kudasai.",
          vi: "À xin lỗi, làm ơn cho tôi biết số điện thoại của cô ấy."
        }
      ]
    },
    {
      id: "jp14-g3",
      pattern: "V ています（今、～ています）",
      title: "3. Hành động đang diễn ra tại thời điểm nói: Đang ~",
      explain: "V ています biểu thị một hành động hoặc hiện tượng tự nhiên đang diễn ra ngay lúc nói (thường đi kèm phó từ 今 - bây giờ).",
      notes: [
        "Hỏi: 今、何を していますか (Bây giờ bạn đang làm gì?).",
        "Phủ định: V ていません (VD: いいえ、今 勉強していません). Hiện tượng thời tiết đang diễn ra: 雨が 降っています (Trời đang mưa)."
      ],
      examples: [
        {
          jp: "娘は 今、寝ています。",
          reading: "むすめは いま、ねています。",
          romaji: "Musume wa ima, nete imasu.",
          vi: "Con gái tôi bây giờ đang ngủ."
        },
        {
          jp: "フンさんは ホアさんと 話しています。",
          reading: "ふんさんは ほあさんと はなしています。",
          romaji: "Fun-san wa Hoa-san to hanashite imasu.",
          vi: "Anh Hùng đang nói chuyện với chị Hoa."
        }
      ]
    },
    {
      id: "jp14-g4",
      pattern: "V(bỏ ます) + ましょうか",
      title: "4. Đề nghị làm giúp người nghe: Để tôi làm ~ giúp bạn nhé!",
      explain: "Khi thấy đối phương đang gặp khó khăn hoặc cần hỗ trợ, người nói chủ động đưa ra lời đề nghị giúp đỡ bằng mẫu V ましょうか.",
      notes: [
        "Cách đáp lại khi nhận lời giúp: すみません、お願いします (Xin lỗi làm phiền bạn, nhờ bạn nhé).",
        "Cách từ chối khéo léo, lịch sự: いいえ、けっこうです (Không, tôi ổn rồi / không cần đâu ạ)."
      ],
      examples: [
        {
          jp: "その荷物、重いですね。持ちましょうか。— すみません、お願いします。",
          reading: "そのにもつ、おもいですね。もちましょうか。— すみません、おねがいします。",
          romaji: "Sono nimotsu, omoi desu ne. Mochimashou ka. — Sumimasen, onegaishimasu.",
          vi: "Hành lý đó nặng nhỉ. Để tôi xách giúp nhé? — Xin lỗi làm phiền, nhờ bạn giúp nhé."
        },
        {
          jp: "タクシーを 呼びましょうか。— いいえ、結構です。",
          reading: "たくしーを よびましょうか。— いいえ、けっこうです。",
          romaji: "Takushii o yobimashou ka. — Iie, kekkou desu.",
          vi: "Để tôi gọi taxi giúp nhé? — Dạ thôi, không cần đâu ạ."
        }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại thực tế Bài 14: Gửi thư tại bưu điện & Đề nghị giúp đỡ",
    contextVi: "Nam ra bưu điện gửi bức thư kèm tranh vẽ về Việt Nam và được nhân viên hướng dẫn viết địa chỉ, dán tem.",
    lines: [
      {
        speaker: "ナム",
        jp: "すみません、この手紙を ベトナムへ 送りたいです。読み方を 教えて ください。",
        reading: "すみません、このてがみを べとなむへ おくりたいです。よみかたを おしえて ください。",
        romaji: "Sumimasen, kono tegami o Betonamu e okuritai desu. Yomikata o oshiete kudasai.",
        vi: "Xin lỗi, tôi muốn gửi bức thư này về Việt Nam. Làm ơn chỉ giúp tôi cách đọc chỗ này."
      },
      {
        speaker: "駅員・局員",
        jp: "ここは「住所」と 読みます。ここに 名前と 電話番号を 書いて ください。",
        reading: "ここは「じゅうしょ」と よみます。ここに なまえと でんわばんごうを かいて ください。",
        romaji: "Koko wa 'juusho' to yomimasu. Koko ni namae to denwa bangou o kaite kudasai.",
        vi: "Chỗ này đọc là 'Juusho' (địa chỉ). Xin hãy viết tên và số điện thoại vào đây."
      },
      {
        speaker: "ナム",
        jp: "はい、わかりました。すみません、もう 少し ゆっくり 話して ください。",
        reading: "はい、わかりました。すみません、もう すこし ゆっくり はなして ください。",
        romaji: "Hai, wakarimashita. Sumimasen, mou sukoshi yukkuri hanashite kudasai.",
        vi: "Vâng, tôi hiểu rồi. Xin lỗi, làm ơn hãy nói chậm hơn một chút nữa ạ."
      },
      {
        speaker: "駅員・局員",
        jp: "いいですよ。封筒に この切手を 貼って ください。現金で 払って くださいね。",
        reading: "いいですよ。ふうとうに このきってを はって ください。げんきんで はらって くださいね。",
        romaji: "Ii desu yo. Fuutou ni kono kitte o hatte kudasai. Genkin de haratte kudasai ne.",
        vi: "Được chứ ạ. Hãy dán con tem này lên phong bì. Và vui lòng thanh toán bằng tiền mặt nhé."
      },
      {
        speaker: "ナム",
        jp: "あっ、外は 雨が 降っていますね。",
        reading: "あっ、そとは あめが ふっていますね。",
        romaji: "A', soto wa ame ga futte imasu ne.",
        vi: "Ôi, bên ngoài trời đang mưa rồi nhỉ."
      },
      {
        speaker: "駅員・局員",
        jp: "本当ですね。傘が ありますか。タクシーを 呼びましょうか。",
        reading: "ほんとうですね。かさが ありますか。たくしーを よびましょうか。",
        romaji: "Hontou desu ne. Kasa ga arimasu ka. Takushii o yobimashou ka.",
        vi: "Đúng thật nhỉ. Anh có ô không? Để tôi gọi taxi giúp anh nhé?"
      }
    ]
  },
  drills: [
    {
      id: "jp14-d1",
      viPrompt: "Xin hãy thanh toán bằng tiền mặt! （現金）",
      hint: "Bằng tiền mặt = 現金で; 払います（はらう）→ 払って + ください",
      jpAnswer: "現金で払ってください。",
      readingAnswer: "げんきんではらってください。",
      romajiAnswer: "Genkin de haratte kudasai.",
      acceptedAnswers: [
        "現金で払ってください。",
        "げんきんで払ってください。",
        "げんきんではらってください。"
      ],
      explain: "Phương tiện thanh toán dùng trợ từ で (現金で). Động từ 払う kết thúc bằng う (Nhóm I) chia thể て thành 払って + ください."
    },
    {
      id: "jp14-d2",
      viPrompt: "Hãy cho tôi 2 cái vé xem phim. （ください）",
      hint: "Vé là vật mỏng dùng ～枚（まい）: 映画のチケットを ２枚 ください",
      jpAnswer: "映画のチケットを２枚ください。",
      readingAnswer: "えいがのチケットをにまいください。",
      romajiAnswer: "Eiga no chiketto o nimai kudasai.",
      acceptedAnswers: [
        "映画のチケットを２枚ください。",
        "映画のチケットを2枚ください。",
        "映画のチケットを二枚ください。",
        "えいがのチケットをにまいください。"
      ],
      explain: "Khi mua/xin đồ vật dùng N を + Lượng từ + ください. Vé (チケット) là vật mỏng nên đếm bằng 枚（まい）."
    },
    {
      id: "jp14-d3",
      viPrompt: "Vì trời nóng, hãy mở cửa sổ ra. （暑い）",
      hint: "暑いですから、窓を 開けてください",
      jpAnswer: "暑いですから、窓を開けてください。",
      readingAnswer: "あついですから、まどをあけてください。",
      romajiAnswer: "Atsui desu kara, mado o akete kudasai.",
      acceptedAnswers: [
        "暑いですから、窓を開けてください。",
        "暑いですから窓を開けてください。",
        "あついですから、まどをあけてください。"
      ],
      explain: "暑いですから nêu lý do 'vì trời nóng'; 開けます (Nhóm II) bỏ ます + てください → 開けてください."
    },
    {
      id: "jp14-d4",
      viPrompt: "Hãy dán tem vào phong bì. （貼る）",
      hint: "Đích dán lên dùng trợ từ に: ふうとうに 切手を 貼ってください",
      jpAnswer: "ふうとうに切手を貼ってください。",
      readingAnswer: "ふうとうにきってをはってください。",
      romajiAnswer: "Fuutou ni kitte o hatte kudasai.",
      acceptedAnswers: [
        "ふうとうに切手を貼ってください。",
        "封筒に切手を貼ってください。",
        "ふうとうにきってをはってください。"
      ],
      explain: "貼る（はる - dán）là động từ Nhóm I kết thúc bằng る nên chia thể て thành 貼って（はって）. Dán cái gì vào đâu: Địa điểm に + Vật を + 貼ります."
    },
    {
      id: "jp14-d5",
      viPrompt: "Xin lỗi, hãy nói chậm lại một chút! （もう少し）",
      hint: "すみません、もう少し + ゆっくり + 話してください",
      jpAnswer: "すみません、もう少しゆっくり話してください。",
      readingAnswer: "すみません、もうすこしゆっくりはなしてください。",
      romajiAnswer: "Sumimasen, mou sukoshi yukkuri hanashite kudasai.",
      acceptedAnswers: [
        "すみません、もう少しゆっくり話してください。",
        "すみませんが、もう少しゆっくり話してください。",
        "すみません、もうすこしゆっくりはなしてください。"
      ],
      explain: "もう少し（もうすこし - thêm một chút nữa）+ ゆっくり（chậm rãi）bổ nghĩa cho 話してください (話す → 話して)."
    }
  ],
  quiz: [
    {
      id: "jp14-q1",
      q: "Động từ「行きます」(đi) khi chuyển sang Thể て sẽ viết như thế nào?",
      options: [
        "A. 行いて（いいて）",
        "B. 行って（いって）",
        "C. 行いで（いいで）",
        "D. 行きて（いきて）"
      ],
      correct: 1,
      explain: "行く là ngoại lệ duy nhất của đuôi く: KHÔNG chia thành 行いて mà bắt buộc chia thành 行って（いって）!"
    },
    {
      id: "jp14-q2",
      q: "Nhóm động từ nào dưới đây TẤT CẢ đều chia sang Thể て bằng đuôi「んで」?",
      options: [
        "A. のみます ・ よびます ・ あそびます",
        "B. まちます ・ もちます ・ とります",
        "C. はなします ・ けします ・ だします",
        "D. いそぎます ・ およぎます ・ ききます"
      ],
      correct: 0,
      explain: "Các động từ Nhóm I có âm み、び、に trước ます (đuôi む、ぶ、ぬ) đều biến thành んで: 飲んで, 呼んで, 遊んで."
    },
    {
      id: "jp14-q3",
      q: "Cặp động từ「帰ります」(trở về) và「借ります」(mượn) chia sang Thể て lần lượt là:",
      options: [
        "A. 帰りて ・ 借りて",
        "B. 帰って ・ 借って",
        "C. 帰って ・ 借りて",
        "D. 帰りて ・ 借って"
      ],
      correct: 2,
      explain: "Bẫy phân loại nhóm kinh điển: 帰ります（かえる）thuộc Nhóm I → 帰って; còn 借ります（かりる）là động từ đặc biệt Nhóm II → 借りて."
    },
    {
      id: "jp14-q4",
      q: "Chọn câu đúng cho tình huống: Thấy trời đang mưa to ngay lúc này.",
      options: [
        "A. 今、雨が 降ります。",
        "B. 今、雨が 降っています。",
        "C. 今、雨が 降ってください。",
        "D. 今、雨を 降っています。"
      ],
      correct: 1,
      explain: "Hiện tượng đang diễn ra trước mắt tại thời điểm nói dùng V ています; mưa rơi là tự động từ nên đi với trợ từ が: 雨が 降っています."
    },
    {
      id: "jp14-q5",
      q: "Khi đồng nghiệp hỏi「荷物を 持ちましょうか。」và bạn muốn từ chối lịch sự, bạn đáp thế nào?",
      options: [
        "A. いいえ、結構です。",
        "B. いいえ、持ってください。",
        "C. はい、結構です。",
        "D. いいえ、だめです。"
      ],
      correct: 0,
      explain: "いいえ、結構です（けっこうです）là cách từ chối lời mời/lời đề nghị giúp đỡ lịch sự và tự nhiên nhất trong tiếng Nhật."
    },
    {
      id: "jp14-q6",
      q: "Điền dạng đúng của động từ「急ぎます」(vội/khẩn trương):「時間が ありませんから、（　　）ください。」",
      options: [
        "A. 急いて（いそいて）",
        "B. 急いで（いそいで）",
        "C. 急って（いそって）",
        "D. 急ぎて（いそぎて）"
      ],
      correct: 1,
      explain: "急ぎます (đuôi ぐ - Nhóm I) khi sang Thể て biến ぐ → いで (có tenten): 急いでください (Hãy nhanh lên!)."
    },
    {
      id: "jp14-q7",
      q: "Chỉ đường bằng tiếng Nhật:「Hãy rẽ phải ở ngã tư kia」— trợ từ đi với 曲がります là gì?",
      options: [
        "A. 右を 曲がってください。",
        "B. 右で 曲がってください。",
        "C. 右へ（に） 曲がってください。",
        "D. 右から 曲がってください。"
      ],
      correct: 2,
      explain: "Rẽ sang hướng nào dùng trợ từ chỉ hướng へ hoặc に: 右へ（に）曲がってください."
    },
    {
      id: "jp14-q8",
      q: "Muốn nhờ nhân viên cho xem chiếc túi kia, ta nói:",
      options: [
        "A. すみません、そのかばんを 見てください。",
        "B. すみません、そのかばんを 見せてください。",
        "C. すみません、そのかばんを 見ましょうか。",
        "D. すみません、そのかばんが 見せています。"
      ],
      correct: 1,
      explain: "見ます là tự mình xem/nhìn; 見せます（みせます - Nhóm II）mới là 'cho xem / xuất trình' → 見せてください."
    },
    {
      id: "jp14-q9",
      q: "Từ「読み方（よみかた）」được cấu tạo theo quy tắc nào và có nghĩa là gì?",
      options: [
        "A. V(bỏ ます) + 方 = Cách đọc",
        "B. V て + 方 = Người đang đọc",
        "C. V る + 方 = Nơi đọc sách",
        "D. N + 方 = Quyển sách đọc"
      ],
      correct: 0,
      explain: "Động từ bỏ ます + 方（かた）biến thành danh từ chỉ 'cách làm việc gì đó': 読みます → 読み方 (cách đọc), 書き方 (cách viết), 使い方 (cách dùng)."
    },
    {
      id: "jp14-q10",
      q: "Theo phần Văn hóa Bài 14 (Bệnh viện tại Nhật), điều nào sau đây ĐÚNG?",
      options: [
        "A. Khi nói chuyện trực tiếp với bác sĩ ta gọi là 医者さん; thẻ bảo hiểm là パスポート",
        "B. Khi nói chuyện trực tiếp với bác sĩ ta gọi là 先生; xuất trình 保険証 được giảm 70% viện phí",
        "C. Đau bụng nói là のどが痛いです; đau họng nói là おなかが痛いです",
        "D. Thẻ bảo hiểm 保険証 ở Nhật không giảm tiền khám bệnh"
      ],
      correct: 1,
      explain: "医者 chỉ dùng để nói về nghề nghiệp; khi gọi trực tiếp bác sĩ phải gọi là 先生. Xuất trình thẻ bảo hiểm 保険証（ほけんしょう）bệnh nhân chỉ phải trả 30% viện phí."
    }
  ]
});

window.registerJpLesson({
  lesson: 15,
  phaseId: "jp_p3",
  title: "Bài 15: Thời gian cố gắng để thành công (Xin phép Vてもいい, Cấm Vてはいけません & Trạng thái)",
  summary: "Thành thạo mẫu câu xin phép và cho phép V てもいいですか (lịch sự: V てもよろしいですか), mẫu câu cấm đoán quy tắc V てはいけません, mở rộng V ています để chỉ trạng thái kết quả đang tiếp diễn (住んでいます・知っています・結婚しています・持っています) và nghề nghiệp/thói quen lặp lại.",
  videos: [
    "Bản sao của 1 Kanji.mp4_2_2.mp4",
    "Bản sao của 2 Từ vựng.mp4_2.mp4",
    "Bản sao của 3  Ngữ pháp.mp4_2.mp4",
    "Bản sao của 4 Hội thoại.mp4_2.mp4",
    "Bản sao của 5 Nghe hiểu.mp4_2.mp4",
    "Bản sao của 6 Đọc hiểu.mp4_2.mp4"
  ],
  vocab: [
    { id: "jp15-v1", kana: "つかいます", kanji: "使います", romaji: "tsukaimasu", hanViet: "SỬ", meaning: "dùng, sử dụng (Nhóm I: つかう → つかって)", group: "Động từ" },
    { id: "jp15-v2", kana: "たちます", kanji: "立ちます", romaji: "tachimasu", hanViet: "LẬP", meaning: "đứng (Nhóm I: たつ → たって)", group: "Động từ" },
    { id: "jp15-v3", kana: "すわります", kanji: "座ります", romaji: "suwarimasu", hanViet: "TỌA", meaning: "ngồi [いすに 座ります] (Nhóm I: すわる → すわって)", group: "Động từ" },
    { id: "jp15-v4", kana: "うります", kanji: "売ります", romaji: "urimasu", hanViet: "MẠI", meaning: "bán (Nhóm I: うる → うって)", group: "Động từ" },
    { id: "jp15-v5", kana: "つくります", kanji: "作ります", romaji: "tsukurimasu", hanViet: "TÁC", meaning: "làm, chế tạo, sản xuất (Nhóm I: つくる → つくって)", group: "Động từ" },
    { id: "jp15-v6", kana: "おきます", kanji: "置きます", romaji: "okimasu", hanViet: "TRÍ", meaning: "đặt, để [ここに 置きます] (Nhóm I: おく → おいて)", group: "Động từ" },
    { id: "jp15-v7", kana: "しります", kanji: "知ります", romaji: "shirimasu", hanViet: "TRI", meaning: "biết [知っています = biết; 知りません = không biết] (Nhóm I: しる → しって)", group: "Động từ" },
    { id: "jp15-v8", kana: "すみます", kanji: "住みます", romaji: "sumimasu", hanViet: "TRÚ", meaning: "sống, cư trú [ハノイに 住んでいます] (Nhóm I: すむ → すんで)", group: "Động từ" },
    { id: "jp15-v9", kana: "やめます", kanji: "辞めます", romaji: "yamemasu", hanViet: "TỪ", meaning: "bỏ, thôi [会社を 辞めます = nghỉ việc công ty] (Nhóm II: やめる → やめて)", group: "Động từ" },
    { id: "jp15-v10", kana: "チェックします", kanji: "", romaji: "chekku shimasu", hanViet: "", meaning: "kiểm tra (Nhóm III → チェックして)", group: "Động từ" },
    { id: "jp15-v11", kana: "けんきゅうします", kanji: "研究します", romaji: "kenkyuu shimasu", hanViet: "NGHIÊN CỨU", meaning: "nghiên cứu (Nhóm III → 研究して)", group: "Động từ" },
    { id: "jp15-v12", kana: "りょこうします", kanji: "旅行します", romaji: "ryokou shimasu", hanViet: "LỮ HÀNH", meaning: "đi du lịch (Nhóm III → 旅行して)", group: "Động từ" },
    { id: "jp15-v13", kana: "あぶない", kanji: "危ない", romaji: "abunai", hanViet: "NGUY", meaning: "nguy hiểm", group: "Tính từ & Trạng thái" },
    { id: "jp15-v14", kana: "どくしん", kanji: "独身", romaji: "dokushin", hanViet: "ĐỘC THÂN", meaning: "độc thân", group: "Tính từ & Trạng thái" },
    { id: "jp15-v15", kana: "かいぎちゅう", kanji: "会議中", romaji: "kaigichuu", hanViet: "HỘI NGHỊ TRUNG", meaning: "đang trong cuộc họp", group: "Tính từ & Trạng thái" },
    { id: "jp15-v16", kana: "にっき", kanji: "日記", romaji: "nikki", hanViet: "NHẬT KÝ", meaning: "nhật ký", group: "Tài liệu & Đời sống" },
    { id: "jp15-v17", kana: "しりょう", kanji: "資料", romaji: "shiryou", hanViet: "TƯ LIỆU", meaning: "tài liệu, tư liệu", group: "Tài liệu & Đời sống" },
    { id: "jp15-v18", kana: "かいとうようし", kanji: "解答用紙", romaji: "kaitou youshi", hanViet: "GIẢI ĐÁP DỤNG CHỈ", meaning: "giấy ghi đáp án, phiếu trả lời", group: "Tài liệu & Đời sống" },
    { id: "jp15-v19", kana: "カタログ", kanji: "", romaji: "katarogu", hanViet: "", meaning: "quyển danh mục sản phẩm (catalogue)", group: "Tài liệu & Đời sống" },
    { id: "jp15-v20", kana: "フェイスブック", kanji: "", romaji: "feisubukku", hanViet: "", meaning: "Facebook", group: "Tài liệu & Đời sống" },
    { id: "jp15-v21", kana: "ファイル", kanji: "", romaji: "fairu", hanViet: "", meaning: "tệp, cặp tài liệu (file)", group: "Tài liệu & Đời sống" },
    { id: "jp15-v22", kana: "ソフト", kanji: "", romaji: "sofuto", hanViet: "", meaning: "phần mềm", group: "Tài liệu & Đời sống" },
    { id: "jp15-v23", kana: "じこくひょう", kanji: "時刻表", romaji: "jikokuhyou", hanViet: "THỜI KHẮC BIỂU", meaning: "bảng giờ tàu chạy", group: "Tài liệu & Đời sống" },
    { id: "jp15-v24", kana: "どうが", kanji: "動画", romaji: "douga", hanViet: "ĐỘNG HỌA", meaning: "video", group: "Tài liệu & Đời sống" },
    { id: "jp15-v25", kana: "ケーキ", kanji: "", romaji: "keeki", hanViet: "", meaning: "bánh ngọt, bánh kem", group: "Đồ ăn & Sinh hoạt" },
    { id: "jp15-v26", kana: "［お］かし", kanji: "［お］菓子", romaji: "[o]kashi", hanViet: "QUẢ TỬ", meaning: "bánh kẹo", group: "Đồ ăn & Sinh hoạt" },
    { id: "jp15-v27", kana: "ふく", kanji: "服", romaji: "fuku", hanViet: "PHỤC", meaning: "quần áo", group: "Đồ ăn & Sinh hoạt" },
    { id: "jp15-v28", kana: "みち", kanji: "道", romaji: "michi", hanViet: "ĐẠO", meaning: "con đường", group: "Đồ ăn & Sinh hoạt" },
    { id: "jp15-v29", kana: "せんもん", kanji: "専門", romaji: "senmon", hanViet: "CHUYÊN MÔN", meaning: "chuyên môn, chuyên ngành", group: "Đồ ăn & Sinh hoạt" },
    { id: "jp15-v30", kana: "しゅうまつ", kanji: "週末", romaji: "shuumatsu", hanViet: "CHU MẠT", meaning: "cuối tuần", group: "Đồ ăn & Sinh hoạt" },
    { id: "jp15-v31", kana: "スーツ", kanji: "", romaji: "suutsu", hanViet: "", meaning: "bộ vest, âu phục công sở", group: "Văn hóa: Quần áo & Thử đồ (服)" },
    { id: "jp15-v32", kana: "しちゃくします", kanji: "試着します", romaji: "shichaku shimasu", hanViet: "THÍ TRƯỚC", meaning: "mặc thử đồ [試着してもいいですか]", group: "Văn hóa: Quần áo & Thử đồ (服)" },
    { id: "jp15-v33", kana: "しちゃくしつ", kanji: "試着室", romaji: "shichakushitsu", hanViet: "THÍ TRƯỚC THẤT", meaning: "phòng thử đồ", group: "Văn hóa: Quần áo & Thử đồ (服)" },
    { id: "jp15-v34", kana: "Ｔシャツ", kanji: "", romaji: "tiishatsu", hanViet: "", meaning: "áo phông (T-shirt)", group: "Văn hóa: Quần áo & Thử đồ (服)" },
    { id: "jp15-v35", kana: "ワイシャツ", kanji: "", romaji: "waishatsu", hanViet: "", meaning: "áo sơ mi trắng", group: "Văn hóa: Quần áo & Thử đồ (服)" },
    { id: "jp15-v36", kana: "ズボン", kanji: "", romaji: "zubon", hanViet: "", meaning: "quần dài, quần âu", group: "Văn hóa: Quần áo & Thử đồ (服)" },
    { id: "jp15-v37", kana: "うわぎ", kanji: "上着", romaji: "uwagi", hanViet: "THƯỢNG TRƯỚC", meaning: "áo khoác ngoài", group: "Văn hóa: Quần áo & Thử đồ (服)" }
  ],
  grammar: [
    {
      id: "jp15-g1",
      pattern: "V ても いいです（か） ／ V ても よろしいですか",
      title: "1. Cho phép & Xin phép làm việc gì: Làm ~ cũng được / Làm ~ có được không?",
      explain: "V ても いいです diễn tả sự cho phép ('làm ~ cũng được'). Thêm か ở cuối (V ても いいですか) dùng để xin phép một cách lịch sự.",
      notes: [
        "Thể lịch sự trang trọng hơn (dùng với cấp trên, thầy cô, khách hàng): V ても よろしいですか (và V ても かまいません = V ても いいです).",
        "Cách đồng ý: ええ、いいですよ ／ はい、どうぞ.",
        "Cách từ chối khéo của người Nhật: すみません、ちょっと…（～から） (Xin lỗi, hơi bất tiện một chút... vì ~); chỉ dùng いいえ、いけません (Không được!) khi nói về nội quy cấm đoán hoặc bề trên nói với bề dưới."
      ],
      examples: [
        {
          jp: "すみませんが、先に 帰っても いいですか。— ええ、いいですよ。",
          reading: "すみませんが、さきに かえっても いいですか。— ええ、いいですよ。",
          romaji: "Sumimasen ga, saki ni kaette mo ii desu ka. — Ee, ii desu yo.",
          vi: "Xin lỗi, em về trước có được không ạ? — Ừ, được chứ."
        },
        {
          jp: "先生、明日 用事が ありますから、学校を 休んでも よろしいですか。",
          reading: "せんせい、あした ようじが ありますから、がっこうを やすんでも よろしいですか。",
          romaji: "Sensei, ashita youji ga arimasu kara, gakkou o yasunde mo yoroshii desu ka.",
          vi: "Thưa thầy, ngày mai em có việc bận nên em xin phép nghỉ học có được không ạ?"
        }
      ]
    },
    {
      id: "jp15-g2",
      pattern: "V ては いけません",
      title: "2. Cấm đoán / Nội quy: Không được phép làm ~",
      explain: "Dùng V ては いけません để nêu quy định cấm, luật lệ nơi công cộng hoặc lời nhắc nhở nghiêm khắc rằng không được làm việc gì.",
      notes: [
        "Không dùng trực tiếp V てはいけません để từ chối cấp trên hoặc người lớn tuổi (hãy dùng すみません、ちょっと… hoặc nêu lý do)."
      ],
      examples: [
        {
          jp: "教室で タバコを 吸っては いけません。",
          reading: "きょうしつで たばこを すっては いけません。",
          romaji: "Kyoushitsu de tabako o sutte wa ikemasen.",
          vi: "Không được hút thuốc ở trong phòng học."
        },
        {
          jp: "会議中ですから、話しては いけません。",
          reading: "かいぎちゅうですから、はなしては いけません。",
          romaji: "Kaigichuu desu kara, hanashite wa ikemasen.",
          vi: "Vì đang trong cuộc họp nên không được nói chuyện riêng."
        }
      ]
    },
    {
      id: "jp15-g3",
      pattern: "V ています（Trạng thái kết quả & Nghề nghiệp / Tập quán lặp lại）",
      title: "3. V ています chỉ trạng thái hiện tại, nghề nghiệp & thói quen dài hạn",
      explain: "Ngoài nghĩa 'đang làm ngay lúc nói' (Bài 14), V ています còn có 2 chức năng cực kỳ quan trọng trong JLPT N5: (3.1) Hành động đã xảy ra trong quá khứ nhưng KẾT QUẢ vẫn tồn tại ở hiện tại; (3.2) Nghề nghiệp, tập quán, thói quen lặp đi lặp lại trong thời gian dài.",
      notes: [
        "4 động từ trạng thái bắt buộc dùng V ています: 知っています (biết), 住んでいます (đang sống ở), 結婚しています (đã kết hôn / có gia đình), 持っています (đang có / sở hữu / mang theo).",
        "CỰC KỲ LƯU Ý: Phủ định của 知っています là 知りません (Tôi không biết) — TUYỆT ĐỐI KHÔNG nói 知っていません!",
        "Tổng hợp các động từ đi với trợ từ に (điểm đích/vị trí tồn tại kết quả): ～に 入ります (vào), ～に 座ります (ngồi vào), ～に 乗ります (lên xe), ～に 登ります (leo lên), ～に 着きます (đến nơi), ここに 車を 止めます / 置きます / 名前を 書きます (đỗ xe / đặt đồ / viết tên vào đâu)."
      ],
      examples: [
        {
          jp: "彼の 電話番号を 知っていますか。— いいえ、知りません。",
          reading: "かれの でんわばんごうを しっていますか。— いいえ、しりません。",
          romaji: "Kare no denwa bangou o shitte imasu ka. — Iie, shirimasen.",
          vi: "Bạn có biết số điện thoại của anh ấy không? — Không, tôi không biết."
        },
        {
          jp: "リンさんは FPT会社で 働いています。",
          reading: "りんさんは えふぴーてぃーがいしゃで はたらいています。",
          romaji: "Rin-san wa FPT-gaisha de hataraite imasu.",
          vi: "Bạn Linh đang làm việc tại công ty FPT."
        },
        {
          jp: "日本語の森で 日本語を 教えています。",
          reading: "にほんごのもりで にほんごを おしえています。",
          romaji: "Nihongo no Mori de Nihongo o oshiete imasu.",
          vi: "Tôi đang dạy tiếng Nhật tại Dũng Mori (Nihongo no Mori)."
        }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại thực tế Bài 15: Thử áo vest đi làm & Câu chuyện nghề nghiệp",
    contextVi: "Tuấn chuẩn bị đi làm tại công ty IT ở Tokyo nên vào cửa hàng mua một bộ vest (スーツ) và trò chuyện cùng nhân viên bán hàng.",
    lines: [
      {
        speaker: "トゥアン",
        jp: "すみません、この黒い スーツを 試着しても いいですか。",
        reading: "すみません、このくろい すーつを しちゃくしても いいですか。",
        romaji: "Sumimasen, kono kuroi suutsu o shichaku shite mo ii desu ka.",
        vi: "Xin lỗi, tôi mặc thử bộ vest màu đen này có được không ạ?"
      },
      {
        speaker: "店員",
        jp: "はい、いいですよ。試着室は そちらです。かばんは ここに 置いても いいですよ。",
        reading: "はい、いいですよ。しちゃくしつは そちらです。かばんは ここに おいても いいですよ。",
        romaji: "Hai, ii desu yo. Shichakushitsu wa sochira desu. Kaban wa koko ni oite mo ii desu yo.",
        vi: "Vâng, được chứ ạ. Phòng thử đồ ở phía kia ạ. Cặp sách thì quý khách để ở đây cũng được ạ."
      },
      {
        speaker: "トゥアン",
        jp: "ありがとうございます。あのう、試着室で 写真を 撮っても いいですか。",
        reading: "ありがとうございます。あのう、しちゃくしつで しゃしんを とっても いいですか。",
        romaji: "Arigatou gozaimasu. Anou, shichakushitsu de shashin o totte mo ii desu ka.",
        vi: "Cảm ơn bạn. À, tôi chụp ảnh trong phòng thử đồ có được không?"
      },
      {
        speaker: "店員",
        jp: "すみません、店の中では 写真を 撮っては いけません。",
        reading: "すみません、みせのなかでは しゃしんを とっては いけません。",
        romaji: "Sumimasen, mise no naka dewa shashin o totte wa ikemasen.",
        vi: "Xin lỗi quý khách, ở trong cửa hàng thì không được phép chụp ảnh ạ."
      },
      {
        speaker: "トゥアン",
        jp: "わかりました。来月から 東京の会社で ITを 研究しますから、スーツが ほしいです。",
        reading: "わかりました。らいげつから とうきょうのかいしゃで あいてぃーを けんきゅうしますから、すーつが ほしいです。",
        romaji: "Wakarimashita. Raigetsu kara Toukyou no kaisha de IT o kenkyuu shimasu kara, suutsu ga hoshii desu.",
        vi: "Tôi hiểu rồi. Vì từ tháng sau tôi sẽ nghiên cứu IT tại một công ty ở Tokyo nên tôi muốn mua một bộ vest."
      },
      {
        speaker: "店員",
        jp: "いいですね！今、どこに 住んでいますか。このワイシャツも 一緒に いかがですか。",
        reading: "いいですね！いま、どこに すんでいますか。このわいしゃつも いっしょに いかがですか。",
        romaji: "Ii desu ne! Ima, doko ni sunde imasu ka. Kono waishatsu mo issho ni ikaga desu ka.",
        vi: "Tuyệt quá ạ! Hiện tại anh đang sống ở đâu? Anh có muốn xem thêm chiếc áo sơ mi trắng này cùng bộ luôn không ạ?"
      }
    ]
  },
  drills: [
    {
      id: "jp15-d1",
      viPrompt: "Tôi viết nhật kí mỗi ngày. （日記）",
      hint: "Thói quen lặp lại mỗi ngày dùng V ています: 毎日 + 日記を + 書いています",
      jpAnswer: "毎日日記を書いています。",
      readingAnswer: "まいにちにっきをかいています。",
      romajiAnswer: "Mainichi nikki o kaite imasu.",
      acceptedAnswers: [
        "毎日日記を書いています。",
        "毎日日記を書いています",
        "毎日、日記を書いています。",
        "まいにちにっきをかいています。"
      ],
      explain: "Hành động lặp đi lặp lại thành thói quen dài hạn (毎日 - mỗi ngày) được biểu thị bằng V ています (書く → 書いています)."
    },
    {
      id: "jp15-d2",
      viPrompt: "Cuối tuần tôi thường ăn bánh kẹo. （いつも）",
      hint: "週末は + いつも + お菓子を + 食べています",
      jpAnswer: "週末はいつもお菓子を食べています。",
      readingAnswer: "しゅうまつはいつもおかしをたべています。",
      romajiAnswer: "Shuumatsu wa itsumo okashi o tabete imasu.",
      acceptedAnswers: [
        "週末はいつもお菓子を食べています。",
        "しゅうまつはいつもおかしをたべています。"
      ],
      explain: "Tập quán/thói quen thường xuyên vào mỗi dịp cuối tuần (週末はいつも) dùng V ています (食べます → 食べています)."
    },
    {
      id: "jp15-d3",
      viPrompt: "Bây giờ tôi đang sống ở Hà Nội. （住む）",
      hint: "Nơi cư trú dùng trợ từ に + 住んでいます",
      jpAnswer: "今ハノイに住んでいます。",
      readingAnswer: "いまはのいにすんでいます。",
      romajiAnswer: "Ima Hanoi ni sunde imasu.",
      acceptedAnswers: [
        "今ハノイに住んでいます。",
        "今、ハノイに住んでいます。",
        "いまハノイに住んでいます。",
        "いまはのいにすんでいます。"
      ],
      explain: "Động từ 住む (Nhóm I: すむ → すんで) khi nói về nơi đang sinh sống hiện tại luôn chia ở dạng trạng thái kết quả 住んでいます."
    },
    {
      id: "jp15-d4",
      viPrompt: "Không được phép sử dụng điện thoại trong giờ học. （使う）",
      hint: "Trong giờ học = 授業の中で; 使う → 使っては いけません",
      jpAnswer: "授業の中で携帯を使ってはいけません。",
      readingAnswer: "じゅぎょうのなかでけいたいをつかってはいけません。",
      romajiAnswer: "Jugyou no naka de keitai o tsukatte wa ikemasen.",
      acceptedAnswers: [
        "授業の中で携帯を使ってはいけません。",
        "授業中、携帯を使ってはいけません。",
        "じゅぎょうのなかでけいたいをつかってはいけません。"
      ],
      explain: "使う（つかう - Nhóm I đuôi う）→ 使って + はいけません diễn tả quy định cấm sử dụng điện thoại di động (携帯) trong giờ học."
    },
    {
      id: "jp15-d5",
      viPrompt: "Ngồi ghế này cũng được.（座る）",
      hint: "このいすは（／に） + 座っても いいです",
      jpAnswer: "このいすは座ってもいいです。",
      readingAnswer: "このいすはすわってもいいです。",
      romajiAnswer: "Kono isu wa suwatte mo ii desu.",
      acceptedAnswers: [
        "このいすは座ってもいいです。",
        "このいすに座ってもいいです。",
        "この椅子は座ってもいいです。",
        "この椅子に座ってもいいです。",
        "このいすはすわってもいいです。"
      ],
      explain: "座る（すわる - Nhóm I đuôi る）→ 座って + もいいです (ngồi cũng được). Khi đưa このいす lên làm chủ đề câu thì dùng trợ từ は (hoặc giữ に)."
    }
  ],
  quiz: [
    {
      id: "jp15-q1",
      q: "Cách trả lời ĐÚNG ngữ pháp cho câu hỏi「ハノイ大学を 知っていますか。」khi bạn KHÔNG biết là:",
      options: [
        "A. いいえ、知っていません。",
        "B. いいえ、知りません。",
        "C. いいえ、知らなくてもいいです。",
        "D. いいえ、知りませんでした。"
      ],
      correct: 1,
      explain: "Quy tắc sống còn JLPT N5: Khẳng định dùng 知っています, nhưng phủ định 'không biết' bắt buộc phải dùng 知りません (TUYỆT ĐỐI KHÔNG dùng 知っていません)."
    },
    {
      id: "jp15-q2",
      q: "Chọn cách nói xin phép lịch sự, trang trọng nhất khi hỏi sếp (社長):",
      options: [
        "A. 社長、私が ファイルを チェックしても よろしいですか。",
        "B. 社長、私が ファイルを チェックして ください。",
        "C. 社長、私が ファイルを チェックしては いけません。",
        "D. 社長、私が ファイルを チェックしたいですか。"
      ],
      correct: 0,
      explain: "V ても よろしいですか là dạng kính ngữ lịch sự hơn của V ても いいですか khi xin phép cấp trên hoặc giáo viên."
    },
    {
      id: "jp15-q3",
      q: "Điền vào chỗ trống:「まだ 子供ですから、お酒を（　　）は いけません。」",
      options: [
        "A. 飲みて",
        "B. 飲んで",
        "C. 飲って",
        "D. 飲いで"
      ],
      correct: 1,
      explain: "飲みます (đuôi む - Nhóm I) → 飲んで + は いけません (Vì vẫn còn là trẻ con nên không được uống rượu)."
    },
    {
      id: "jp15-q4",
      q: "Điền trợ từ đúng cho cặp câu:「ここに 車を 止めても いいですか。」và「このいすに 座っても いいですか。」",
      options: [
        "A. Cả 2 câu đều dùng trợ từ に đúng chuẩn",
        "B. Phải sửa に thành で ở cả 2 câu",
        "C. Câu 1 đúng nhưng câu 2 phải dùng を",
        "D. Phải sửa に thành へ ở cả 2 câu"
      ],
      correct: 0,
      explain: "Các động từ chỉ vị trí tồn tại của chủ thể/đồ vật sau hành động như 座ります (ngồi vào), 止めます (đỗ xe vào), 置きます (đặt vào), 入ります (bước vào) đều đi với trợ từ に!"
    },
    {
      id: "jp15-q5",
      q: "Câu nào dưới đây diễn tả đúng nghĩa:「Thầy hiệu trưởng Dũng đã kết hôn rồi (hiện đang có gia đình)」?",
      options: [
        "A. ズン校長は 結婚します。",
        "B. ズン校長は 結婚しています。",
        "C. ズン校長は 独身しています。",
        "D. ズン校長は 結婚してもいいです。"
      ],
      correct: 1,
      explain: "結婚しています chỉ trạng thái kết quả ở hiện tại: đã kết hôn và hiện đang có gia đình (trái với 独身です = đang độc thân)."
    },
    {
      id: "jp15-q6",
      q: "Dạng Thể て đúng của 4 động từ「置く・売る・知る・辞める」lần lượt là:",
      options: [
        "A. 置いて ・ 売って ・ 知って ・ 辞めて",
        "B. 置って ・ 売りて ・ 知りて ・ 辞って",
        "C. 置いて ・ 売って ・ 知りて ・ 辞めて",
        "D. 置いで ・ 売って ・ 知って ・ 辞って"
      ],
      correct: 0,
      explain: "置く (Nhóm I く→いて) → 置いて; 売る (Nhóm I る→って) → 売って; 知る (Nhóm I る→って) → 知って; 辞める (Nhóm II bỏ る+て) → 辞めて."
    },
    {
      id: "jp15-q7",
      q: "Điền từ vựng đúng:「試験の時、友達の（　　　）を 見ては いけません。」(Khi thi không được nhìn tờ giấy ghi đáp án của bạn.)",
      options: [
        "A. 時刻表（じこくひょう）",
        "B. カタログ",
        "C. 解答用紙（かいとうようし）",
        "D. 日記（にっき）"
      ],
      correct: 2,
      explain: "解答用紙（かいとうようし）là giấy ghi đáp án / phiếu trả lời bài thi; 時刻表 là bảng giờ tàu chạy."
    },
    {
      id: "jp15-q8",
      q: "Khi khách tham quan hỏi ở bảo tàng「ここで 写真を 撮っても いいですか。」và bạn muốn từ chối nhẹ nhàng theo văn hóa Nhật:",
      options: [
        "A. すみません、ちょっと…",
        "B. ええ、いいですよ。",
        "C. はい、撮ってください。",
        "D. いいえ、知りません。"
      ],
      correct: 0,
      explain: "すみません、ちょっと… là cách từ chối khéo léo, giảm nhẹ sự gay gắt rất phổ biến trong giao tiếp tiếng Nhật."
    },
    {
      id: "jp15-q9",
      q: "Khi hỏi nghề nghiệp hiện tại「お仕事は 何ですか。」, câu trả lời nào dưới đây tự nhiên và đúng ngữ pháp nhất?",
      options: [
        "A. 日本語の森で 日本語を 教えています。",
        "B. 日本語の森で 日本語を 教えてもいいです。",
        "C. 日本語の森に 日本語を 教えました。",
        "D. 日本語の森で 日本語を 教えてはいけません。"
      ],
      correct: 0,
      explain: "V ています dùng để nói về công việc, nghề nghiệp ổn định đang làm ở hiện tại (働いています, 教えています, 研究しています, 売っています)."
    },
    {
      id: "jp15-q10",
      q: "Theo phần Văn hóa Bài 15 về Trang phục (服), khi muốn xin mặc thử chiếc áo sơ mi trắng ở cửa hàng, ta nói:",
      options: [
        "A. すみません、このワイシャツを 試着室しても いいですか。",
        "B. すみません、このワイシャツを 試着しても いいですか。",
        "C. すみません、このズボンを 試着しても いいですか。",
        "D. すみません、この上着を 売っても いいですか。"
      ],
      correct: 1,
      explain: "ワイシャツ là áo sơ mi trắng, 試着します（しちゃくします）là mặc thử đồ → このワイシャツを 試着しても いいですか (còn 試着室 là phòng thử đồ)."
    }
  ]
});
