// Dũng Mori × Minna no Nihongo II JLPT N4 Curriculum — Phase 4 (Lessons 41 – 45)
// Chặng 4: Cho – Nhận Kính Trọng • Mục Đích ～ために/～のに • Trực Quan ～そうです • Mức Độ ～すぎます • Giả Định ～ばあい & Nghịch Đảo ～のに

window.registerJpN4Lesson({
  lesson: 41,
  phaseId: "jp4_p4",
  title: "Bài 41: Biếu tặng & Cho – Nhận kính trọng (いただきます・くださいます・やります)",
  summary: "① さしあげます・いただきます・くださいます・やります • ② Vていただきます・Vてくださいます・Vてやります • ③ Vてくださいませんか (Nhờ vả lịch sự) • ④ N1 に N2 を V (Mua/Tặng làm quà kỷ niệm)",
  videos: [
    "05. Nghe hiểu - Google Drive.mp4",
    "chữ hán.mp4",
    "ngữ pháp.mp4",
    "từ vựng 1.mp4",
    "từ vựng.mp4",
    "đọc hiểu.mp4"
  ],
  vocab: [
    { id: "jp41-v1", kana: "いただきます", kanji: "頂きます", romaji: "itadakimasu", hanViet: "ĐÍNH", meaning: "Nhận (khiêm nhường ngữ của もらいます)", group: "1. Động từ cho – nhận & Giao tiếp" },
    { id: "jp41-v2", kana: "くださいます", kanji: "下さいます", romaji: "kudasaimasu", hanViet: "HẠ", meaning: "Cho, tặng (tôn kính ngữ của くれます)", group: "1. Động từ cho – nhận & Giao tiếp" },
    { id: "jp41-v3", kana: "さしあげます", kanji: "差し上げます", romaji: "sashiagemasu", hanViet: "SAI THƯỢNG", meaning: "Biếu, tặng (khiêm nhường ngữ của あげます)", group: "1. Động từ cho – nhận & Giao tiếp" },
    { id: "jp41-v4", kana: "やります", kanji: "", romaji: "yarimasu", hanViet: "", meaning: "Cho (dùng với em nhỏ, động vật, cây cối)", group: "1. Động từ cho – nhận & Giao tiếp" },
    { id: "jp41-v5", kana: "よびます", kanji: "呼びます", romaji: "yobimasu", hanViet: "HÔ", meaning: "Gọi, mời", group: "1. Động từ cho – nhận & Giao tiếp" },
    { id: "jp41-v6", kana: "とりかえます", kanji: "取り替えます", romaji: "torikaemasu", hanViet: "THỦ THẾ", meaning: "Đổi, thay thế", group: "1. Động từ cho – nhận & Giao tiếp" },
    { id: "jp41-v7", kana: "しんせつにします", kanji: "親切にします", romaji: "shinsetsu ni shimasu", hanViet: "THÂN THIẾT", meaning: "Giúp đỡ, đối xử tử tế/thân thiện", group: "1. Động từ cho – nhận & Giao tiếp" },
    { id: "jp41-v8", kana: "あずかります", kanji: "預かります", romaji: "azukarimasu", hanViet: "DỰ", meaning: "Giữ giùm, bảo quản, trông nom", group: "1. Động từ cho – nhận & Giao tiếp" },
    { id: "jp41-v9", kana: "たすかります", kanji: "助かります", romaji: "tasukarimasu", hanViet: "TRỢ", meaning: "Được giúp đỡ, thật may quá, đỡ quá", group: "1. Động từ cho – nhận & Giao tiếp" },
    { id: "jp41-v10", kana: "たすけます", kanji: "助けます", romaji: "tasukemasu", hanViet: "TRỢ", meaning: "Cứu, giúp đỡ", group: "1. Động từ cho – nhận & Giao tiếp" },
    { id: "jp41-v11", kana: "いじめます", kanji: "苛めます", romaji: "ijimemasu", hanViet: "HÀ", meaning: "Bắt nạt, ăn hiếp, chọc phá", group: "1. Động từ cho – nhận & Giao tiếp" },
    { id: "jp41-v12", kana: "くらします", kanji: "暮らします", romaji: "kurashimasu", hanViet: "MỘ", meaning: "Sống, sinh hoạt", group: "1. Động từ cho – nhận & Giao tiếp" },

    { id: "jp41-v13", kana: "かわいい", kanji: "可愛い", romaji: "kawaii", hanViet: "KHẢ ÁI", meaning: "Dễ thương, xinh xắn, đáng yêu", group: "2. Quà tặng & Đồ vật hàng ngày" },
    { id: "jp41-v14", kana: "おいわい", kanji: "お祝い", romaji: "oiwai", hanViet: "CHÚC", meaning: "Quà mừng, lễ mừng (お祝いをします: mừng)", group: "2. Quà tặng & Đồ vật hàng ngày" },
    { id: "jp41-v15", kana: "おとしだま", kanji: "お年玉", romaji: "otoshidama", hanViet: "NIÊN NGỌC", meaning: "Tiền mừng tuổi, tiền lì xì", group: "2. Quà tặng & Đồ vật hàng ngày" },
    { id: "jp41-v16", kana: "おみまい", kanji: "お見舞い", romaji: "omimai", hanViet: "KIẾN VŨ", meaning: "Việc thăm hỏi người ốm, quà thăm bệnh", group: "2. Quà tặng & Đồ vật hàng ngày" },
    { id: "jp41-v17", kana: "おもちゃ", kanji: "", romaji: "omocha", hanViet: "", meaning: "Đồ chơi", group: "2. Quà tặng & Đồ vật hàng ngày" },
    { id: "jp41-v18", kana: "えほん", kanji: "絵本", romaji: "ehon", hanViet: "HỘI BẢN", meaning: "Sách tranh, truyện tranh thiếu nhi", group: "2. Quà tặng & Đồ vật hàng ngày" },
    { id: "jp41-v19", kana: "えはがき", kanji: "絵はがき", romaji: "ehagaki", hanViet: "HỘI", meaning: "Bưu ảnh, bưu thiếp có hình", group: "2. Quà tặng & Đồ vật hàng ngày" },
    { id: "jp41-v20", kana: "ドライバー", kanji: "", romaji: "doraibaa", hanViet: "", meaning: "Tua-vít, cái vặn ốc", group: "2. Quà tặng & Đồ vật hàng ngày" },
    { id: "jp41-v21", kana: "ハンカチ", kanji: "", romaji: "hankachi", hanViet: "", meaning: "Khăn tay", group: "2. Quà tặng & Đồ vật hàng ngày" },
    { id: "jp41-v22", kana: "くつした", kanji: "靴下", romaji: "kutsushita", hanViet: "NGOA HẠ", meaning: "Tất, vớ", group: "2. Quà tặng & Đồ vật hàng ngày" },
    { id: "jp41-v23", kana: "てぶくろ", kanji: "手袋", romaji: "tebukuro", hanViet: "THỦ ĐẠI", meaning: "Găng tay, bao tay", group: "2. Quà tặng & Đồ vật hàng ngày" },
    { id: "jp41-v24", kana: "ゆびわ", kanji: "指輪", romaji: "yubiwa", hanViet: "CHỈ LUÂN", meaning: "Nhẫn", group: "2. Quà tặng & Đồ vật hàng ngày" },
    { id: "jp41-v25", kana: "バッグ", kanji: "", romaji: "baggu", hanViet: "", meaning: "Túi xách", group: "2. Quà tặng & Đồ vật hàng ngày" },

    { id: "jp41-v26", kana: "そふ", kanji: "祖父", romaji: "sofu", hanViet: "TỔ PHỤ", meaning: "Ông (của mình)", group: "3. Gia đình & Học tập" },
    { id: "jp41-v27", kana: "そぼ", kanji: "祖母", romaji: "sobo", hanViet: "TỔ MẪU", meaning: "Bà (của mình)", group: "3. Gia đình & Học tập" },
    { id: "jp41-v28", kana: "まご", kanji: "孫", romaji: "mago", hanViet: "TÔN", meaning: "Cháu (ông bà gọi cháu)", group: "3. Gia đình & Học tập" },
    { id: "jp41-v29", kana: "おじ", kanji: "叔父／伯父", romaji: "oji", hanViet: "THÚC PHỤ / BÁ PHỤ", meaning: "Chú, bác, cậu (của mình)", group: "3. Gia đình & Học tập" },
    { id: "jp41-v30", kana: "おじさん", kanji: "叔父さん／伯父さん", romaji: "ojisan", hanViet: "THÚC PHỤ / BÁ PHỤ", meaning: "Chú, bác, cậu (của người khác)", group: "3. Gia đình & Học tập" },
    { id: "jp41-v31", kana: "おば", kanji: "叔母／伯母", romaji: "oba", hanViet: "THÚC MẪU / BÁ MẪU", meaning: "Cô, dì, bác gái (của mình)", group: "3. Gia đình & Học tập" },
    { id: "jp41-v32", kana: "おばさん", kanji: "叔母さん／伯母さん", romaji: "obasan", hanViet: "THÚC MẪU / BÁ MẪU", meaning: "Cô, dì, bác gái (của người khác)", group: "3. Gia đình & Học tập" },
    { id: "jp41-v33", kana: "きょうみ", kanji: "興味", romaji: "kyoumi", hanViet: "HỨNG VỊ", meaning: "Sự quan tâm, hứng thú (興味があります)", group: "3. Gia đình & Học tập" },
    { id: "jp41-v34", kana: "じょうほう", kanji: "情報", romaji: "jouhou", hanViet: "TÌNH BÁO", meaning: "Thông tin", group: "3. Gia đình & Học tập" },
    { id: "jp41-v35", kana: "ぶんぽう", kanji: "文法", romaji: "bunpou", hanViet: "VĂN PHÁP", meaning: "Ngữ pháp", group: "3. Gia đình & Học tập" },
    { id: "jp41-v36", kana: "はつおん", kanji: "発音", romaji: "hatsuon", hanViet: "PHÁT ÂM", meaning: "Phát âm", group: "3. Gia đình & Học tập" },

    { id: "jp41-v37", kana: "さる", kanji: "猿", romaji: "saru", hanViet: "VIÊN", meaning: "Con khỉ", group: "4. Truyện kể, Tự nhiên & Giao tiếp" },
    { id: "jp41-v38", kana: "かめ", kanji: "亀", romaji: "kame", hanViet: "QUY", meaning: "Con rùa", group: "4. Truyện kể, Tự nhiên & Giao tiếp" },
    { id: "jp41-v39", kana: "えさ", kanji: "餌", romaji: "esa", hanViet: "NHĨ", meaning: "Mồi, thức ăn cho vật nuôi", group: "4. Truyện kể, Tự nhiên & Giao tiếp" },
    { id: "jp41-v40", kana: "むかしばなし", kanji: "昔話", romaji: "mukashibanashi", hanViet: "TÍCH THOẠI", meaning: "Truyện cổ tích, chuyện ngày xưa", group: "4. Truyện kể, Tự nhiên & Giao tiếp" },
    { id: "jp41-v41", kana: "おしろ", kanji: "お城", romaji: "oshiro", hanViet: "THÀNH", meaning: "Lâu đài, tòa thành", group: "4. Truyện kể, Tự nhiên & Giao tiếp" },
    { id: "jp41-v42", kana: "おひめさま", kanji: "お姫様", romaji: "ohimesama", hanViet: "CƠ DẠNG", meaning: "Công chúa", group: "4. Truyện kể, Tự nhiên & Giao tiếp" },
    { id: "jp41-v43", kana: "りく", kanji: "陸", romaji: "riku", hanViet: "LỤC", meaning: "Đất liền, lục địa", group: "4. Truyện kể, Tự nhiên & Giao tiếp" },
    { id: "jp41-v44", kana: "けむり", kanji: "煙", romaji: "kemuri", hanViet: "YÊN", meaning: "Khói", group: "4. Truyện kể, Tự nhiên & Giao tiếp" },
    { id: "jp41-v45", kana: "まっしろ", kanji: "真っ白", romaji: "masshiro", hanViet: "CHÂN BẠCH", meaning: "Trắng xóa, trắng tinh (tính từ な)", group: "4. Truyện kể, Tự nhiên & Giao tiếp" },
    { id: "jp41-v46", kana: "なかみ", kanji: "中身", romaji: "nakami", hanViet: "TRUNG THÂN", meaning: "Phần bên trong, nội dung", group: "4. Truyện kể, Tự nhiên & Giao tiếp" },
    { id: "jp41-v47", kana: "おととし", kanji: "一昨年", romaji: "ototoshi", hanViet: "NHẤT TẠC NIÊN", meaning: "Năm kia (2 năm trước)", group: "4. Truyện kể, Tự nhiên & Giao tiếp" },
    { id: "jp41-v48", kana: "せんじつ", kanji: "先日", romaji: "senjitsu", hanViet: "TIÊN NHẬT", meaning: "Hôm trước, mấy hôm vừa rồi", group: "4. Truyện kể, Tự nhiên & Giao tiếp" },
    { id: "jp41-v49", kana: "もうしわけありません", kanji: "申し訳ありません", romaji: "moushiwake arimasen", hanViet: "THÂN DỊCH", meaning: "Thành thật xin lỗi (kính trọng hơn すみません)", group: "4. Truyện kể, Tự nhiên & Giao tiếp" }
  ],
  grammar: [
    {
      id: "jp41-g1",
      pattern: "さしあげます・いただきます・くださいます・やります",
      title: "1. Cho và nhận đồ vật theo thứ bậc xã hội",
      explain: "Nâng cấp từ Bài 7 & 24, tiếng Nhật phân biệt rõ địa vị giữa người cho và người nhận:\n• さしあげます (biếu/tặng): Tôi cho người bề trên (thay cho あげます).\n• やります (cho): Tôi cho em nhỏ, con cái, động vật hoặc tưới cây (thay cho あげます).\n• いただきます (nhận): Tôi nhận từ người bề trên (thay cho もらいます).\n• くださいます (cho/tặng tôi): Người bề trên cho tôi hoặc người thân của tôi (thay cho くれます).",
      notes: [
        "Ngày nay với con cái/em nhỏ, người Nhật cũng thường dùng あげます thay cho やります để nghe mềm mại hơn; nhưng với động vật (犬にえさをやる) và cây cối (花に水をやる) bắt buộc dùng やります.",
        "Với くださいます, người bề trên làm chủ ngữ đi với trợ từ が/は: 部長が私にお土産をくださいました。"
      ],
      examples: [
        { jp: "私は 先生に ベトナムの お土産を さしあげました。", reading: "わたしは せんせいに ベトナムの おみやげを さしあげました。", romaji: "Watashi wa sensei ni Betonamu no omiyage o sashiagemashita.", vi: "Tôi đã biếu thầy giáo món quà quê Việt Nam." },
        { jp: "私は 部長に 珍しい 果物を いただきました。", reading: "わたしは ぶちょうに めずらしい くだものを いただきました。", romaji: "Watashi wa buchou ni mezurashii kudamono o itadakimashita.", vi: "Tôi đã được trưởng phòng tặng hoa quả quý." },
        { jp: "社長が 私の 息子に おもちゃを くださいました。", reading: "しゃちょうが わたしの むすこに おもちゃを くださいました。", romaji: "Shachou ga watashi no musuko ni omocha o kudasaimashita.", vi: "Giám đốc đã tặng đồ chơi cho con trai tôi." }
      ]
    },
    {
      id: "jp41-g2",
      pattern: "Vて いただきます ／ Vて くださいます ／ Vて やります",
      title: "2. Cho và nhận hành động theo thứ bậc (Làm giúp / Được giúp)",
      explain: "Kết hợp động từ thể て với các động từ cho – nhận kính ngữ/hạ ngữ để thể hiện lòng biết ơn hoặc sự chăm sóc:\n• N に Vていただきます: Tôi được người bề trên làm giúp V.\n• N が Vてくださいます: Người bề trên chủ động làm giúp tôi (hoặc người nhà tôi) việc V.\n• N に/を Vてやります: Tôi làm V cho em nhỏ, con cái, vật nuôi hoặc cây cối.",
      notes: [
        "Tuyệt đối tránh nói trực tiếp「Vてさしあげましょうか」với cấp trên vì mang sắc thái ban ơn, thiếu khiêm tốn; thay vào đó dùng mẫu khiêm nhường「お/ご～しましょうか」(ví dụ: お持ちしましょうか).",
        "Chú ý phân biệt trợ từ:「田中先生に教えていただきました」(Tôi làm chủ ngữ) ≠「田中先生が教えてくださいました」(Thầy Tanaka làm chủ ngữ)."
      ],
      examples: [
        { jp: "私は 課長に 手紙の 間違いを 直して いただきました。", reading: "わたしは かちょうに てがみの まちがいを なおして いただきました。", romaji: "Watashi wa kachou ni tegami no machigai o naoshite itadakimashita.", vi: "Tôi được tổ trưởng sửa giúp những lỗi sai trong bức thư." },
        { jp: "部長は 私を 駅まで 車で 送って くださいました。", reading: "ぶちょうは わたしを えきまで くるまで おくって くださいました。", romaji: "Buchou wa watashi o eki made kuruma de okutte kudasaimashita.", vi: "Trưởng phòng đã đưa tôi ra tận nhà ga bằng ô tô." },
        { jp: "私は 犬を 散歩に 連れて 行って やりました。", reading: "わたしは いぬを さんぽに つれて いって やりました。", romaji: "Watashi wa inu o sanpo ni tsurete itte yarimashita.", vi: "Tôi dẫn chú chó đi dạo." }
      ]
    },
    {
      id: "jp41-g3",
      pattern: "Vて くださいませんか",
      title: "3. Lời nhờ vả, đề nghị lịch sự (Anh/chị vui lòng ~ giúp tôi được không?)",
      explain: "Mẫu「Vてくださいませんか」dùng để nhờ vả hoặc đề nghị người nghe làm một việc gì đó một cách lịch sự, nhẹ nhàng hơn「Vてください」, chỉ đứng sau mức trang trọng nhất là「Vていただけませんか」(Bài 26).",
      notes: [
        "Thang độ lịch sự tăng dần khi nhờ vả: Vてくれますか ＜ Vてくれませんか / Vてもらえませんか ＜ Vてくださいませんか ＜ Vていただけませんか.",
        "Thường mở đầu bằng câu dẫn tình huống「～んですが、...」để lời nhờ vả tự nhiên, khéo léo hơn."
      ],
      examples: [
        { jp: "コピー機の 使い方を 教えて くださいませんか。", reading: "コピーきの つかいかたを おしえて くださいませんか。", romaji: "Kopiiki no tsukaikata o oshiete kudasaimasen ka.", vi: "Anh/chị vui lòng chỉ giúp tôi cách sử dụng máy photocopy được không ạ?" },
        { jp: "よく 聞こえないんですが、もう少し 大きい 声で 話して くださいませんか。", reading: "よく きこえないんですが、もうすこし おおきい こえで はなして くださいませんか。", romaji: "Yoku kikoenai n desu ga, mou sukoshi ookii koe de hanashite kudasaimasen ka.", vi: "Tôi nghe không rõ lắm, anh/chị làm ơn nói to hơn một chút được không ạ?" }
      ]
    },
    {
      id: "jp41-g4",
      pattern: "N1 に N2 を V",
      title: "4. Trợ từ「に」chỉ mục đích làm quà tặng, kỷ niệm (Để làm ~)",
      explain: "Trợ từ「に」đặt sau các danh từ chỉ dịp lễ, sự kiện, mục đích tặng quà (お祝い、お土産、プレゼント、記念、お礼、挨拶...) mang ý nghĩa 'làm quà ~', 'để kỷ niệm ~'.",
      notes: [
        "Các cụm cố định rất hay gặp trong JLPT N4: 結婚のお祝いに (làm quà mừng cưới), 旅行のお土産に (làm quà đi du lịch về), 記念に写真を撮る (chụp ảnh để làm kỷ niệm), お礼に (để cảm tạ)."
      ],
      examples: [
        { jp: "田中部長が 結婚の お祝いに この 花瓶を くださいました。", reading: "たなかぶちょうが けっこんの おいわいに この かびんを くださいました。", romaji: "Tanaka-buchou ga kekkon no oiwai ni kono kabin o kudasaimashita.", vi: "Trưởng phòng Tanaka đã tặng tôi chiếc bình hoa này làm quà mừng cưới." },
        { jp: "北海道の お土産に かわいい 人形を 買いました。", reading: "ほっかいどうの おみやげに かわいい にんぎょうを かいました。", romaji: "Hokkaidou no omiyage ni kawaii ningyou o kaimashita.", vi: "Tôi đã mua một con búp bê dễ thương làm quà chuyến đi Hokkaido." }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 41: Quà mừng của Trưởng phòng & Robot bầu bạn (ロボットといっしょ)",
    context: "Minh trò chuyện với cô Sato về món quà được trưởng phòng tặng và bài báo thú vị về các chú robot chăm sóc người cao tuổi tại Nhật Bản.",
    contextVi: "Minh trò chuyện với cô Sato về món quà được trưởng phòng tặng và bài báo thú vị về các chú robot chăm sóc người cao tuổi tại Nhật Bản.",
    lines: [
      {
        speaker: "佐藤",
        jp: "ミンさん、すてきな 手袋ですね。どこで 買ったんですか。",
        reading: "ミンさん、すてきな てぶくろですね。どこで かったんですか。",
        romaji: "Min-san, suteki na tebukuro desu ne. Doko de katta n desu ka.",
        vi: "Bạn Minh ơi, đôi găng tay đẹp quá nhỉ. Bạn đã mua ở đâu thế?"
      },
      {
        speaker: "ミン",
        jp: "実は、誕生日の お祝いに 田中部長が くださったんです。",
        reading: "じつは、たんじょうびの おいわいに たなかぶちょうが くださったんです。",
        romaji: "Jitsu wa, tanjoubi no oiwai ni Tanaka-buchou ga kudasatta n desu.",
        vi: "Thực ra là trưởng phòng Tanaka đã tặng tôi nhân dịp mừng sinh nhật đấy ạ."
      },
      {
        speaker: "佐藤",
        jp: "へえ、いいですね。ところで、ミンさんは 何の 本を 読んでいるんですか。",
        reading: "へえ、いいですね。ところで、ミンさんは なんの ほんを よんでいるんですか。",
        romaji: "Hee, ii desu ne. Tokorode, Min-san wa nan no hon o yonde iru n desu ka.",
        vi: "Ồ, thích thật đấy. Nhân tiện, Minh đang đọc sách gì vậy?"
      },
      {
        speaker: "ミン",
        jp: "日本の ロボットについての 本です。先日、大学の 先生に 貸して いただきました。",
        reading: "にほんの ロボットについての ほんです。せんじつ、だいがくの せんせいに かして いただきました。",
        romaji: "Nihon no robotto ni tsuite no hon desu. Senjitsu, daigaku no sensei ni kashite itadakimashita.",
        vi: "Là cuốn sách về robot của Nhật Bản ạ. Hôm trước tôi được thầy giáo ở trường đại học cho mượn."
      },
      {
        speaker: "佐藤",
        jp: "日本では お年寄りの 世話を したり、体操を 教えて くれたりする ロボットが 人気ですね。",
        reading: "にほんでは おとしよりの せわを したり、たいそうを おしえて くれたりする ロボットが にんきですね。",
        romaji: "Nihon dewa otoshiyori no sewa o shitari, taisou o oshiete kuretari suru robotto ga ninki desu ne.",
        vi: "Ở Nhật, những chú robot chăm sóc người lớn tuổi hay dạy tập thể dục đang rất được ưa chuộng nhỉ."
      },
      {
        speaker: "ミン",
        jp: "ええ、えさを やらなくても いいし、便利ですね。すみません、この 漢字の 読み方を 教えて くださいませんか。",
        reading: "ええ、えさを やらなくても いいし、べんりですね。すみません、この かんじの よみかたを おしえて くださいませんか。",
        romaji: "Ee, esa o yaranakute mo ii shi, benri desu ne. Sumimasen, kono kanji no yomikata o oshiete kudasaimasen ka.",
        vi: "Vâng, không cần phải cho ăn mà lại tiện lợi nữa. Xin lỗi, chị vui lòng chỉ giúp tôi cách đọc chữ Hán này được không ạ?"
      }
    ]
  },
  drills: [
    {
      id: "jp41-d1",
      viPrompt: "Tôi đã được trưởng phòng tặng quà lưu niệm. (お土産・いただきました)",
      hint: "私は + 部長に + お土産を + いただきました",
      jpAnswer: "私は部長にお土産をいただきました。",
      readingAnswer: "わたしはぶちょうにおみやげをいただきました。",
      romajiAnswer: "Watashi wa buchou ni omiyage o itadakimashita.",
      acceptedAnswers: [
        "私は部長にお土産をいただきました",
        "わたしはぶちょうにおみやげをいただきました",
        "部長にお土産をいただきました",
        "ぶちょうにおみやげをいただきました",
        "watashi wa buchou ni omiyage o itadakimashita"
      ],
      explain: "Khi nhận đồ vật từ người bề trên (trưởng phòng), dùng khiêm nhường ngữ「いただきました」thay cho もらいました."
    },
    {
      id: "jp41-d2",
      viPrompt: "Thầy giáo đã sửa phát âm giúp tôi. (発音・直してくださいました)",
      hint: "先生が + 発音を + 直して + くださいました",
      jpAnswer: "先生が発音を直してくださいました。",
      readingAnswer: "せんせいがはつおんをなおしてくださいました。",
      romajiAnswer: "Sensei ga hatsuon o naoshite kudasaimashita.",
      acceptedAnswers: [
        "先生が発音を直してくださいました",
        "せんせいがはつおんをなおしてくださいました",
        "先生は発音を直してくださいました",
        "せんせいははつおんをなおしてくださいました",
        "sensei ga hatsuon o naoshite kudasaimashita"
      ],
      explain: "Người bề trên (thầy giáo) làm chủ ngữ thực hiện hành động giúp người nói nên dùng「Vてくださいました」."
    },
    {
      id: "jp41-d3",
      viPrompt: "Tôi đã đọc sách tranh cho em gái nghe. (絵本・読んでやりました)",
      hint: "私は + 妹に + 絵本を + 読んでやりました",
      jpAnswer: "私は妹に絵本を読んでやりました。",
      readingAnswer: "わたしはいもうとにえほんをよんでやりました。",
      romajiAnswer: "Watashi wa imouto ni ehon o yonde yarimashita.",
      acceptedAnswers: [
        "私は妹に絵本を読んでやりました",
        "わたしはいもうとにえほんをよんでやりました",
        "妹に絵本を読んでやりました",
        "いもうとにえほんをよんでやりました",
        "watashi wa imouto ni ehon o yonde yarimashita"
      ],
      explain: "Thực hiện hành động cho em nhỏ trong gia đình dùng mẫu「Vてやりました」(hoặc Vてあげました)."
    },
    {
      id: "jp41-d4",
      viPrompt: "Anh/chị làm ơn chỉ giúp tôi cách sử dụng máy photocopy được không ạ? (コピー機の使い方)",
      hint: "コピー機の使い方を + 教えてくださいませんか",
      jpAnswer: "コピー機の使い方を教えてくださいませんか。",
      readingAnswer: "コピーきのつかいかたをおしえてくださいませんか。",
      romajiAnswer: "Kopiiki no tsukaikata o oshiete kudasaimasen ka.",
      acceptedAnswers: [
        "コピー機の使い方を教えてくださいませんか",
        "コピーきのつかいかたをおしえてくださいませんか",
        "kopiiki no tsukaikata o oshiete kudasaimasen ka"
      ],
      explain: "Dùng mẫu「Vてくださいませんか」để đưa ra lời nhờ vả, yêu cầu lịch sự."
    },
    {
      id: "jp41-d5",
      viPrompt: "Anh Tanaka đã tặng tôi chiếc đĩa này làm quà mừng cưới. (結婚のお祝いに)",
      hint: "田中さんが + 結婚のお祝いに + このお皿を + くださいました",
      jpAnswer: "田中さんが結婚のお祝いにこのお皿をくださいました。",
      readingAnswer: "たなかさんがけっこんのおいわいにこのおさらをくださいました。",
      romajiAnswer: "Tanaka-san ga kekkon no oiwai ni kono osara o kudasaimashita.",
      acceptedAnswers: [
        "田中さんが結婚のお祝いにこのお皿をくださいました",
        "たなかさんがけっこんのおいわいにこのおさらをくださいました",
        "tanaka-san ga kekkon no oiwai ni kono osara o kudasaimashita",
        "tanaka san ga kekkon no oiwai ni kono osara o kudasaimashita"
      ],
      explain: "Trợ từ「に」trong「結婚のお祝いに」biểu thị mục đích 'để làm quà mừng cưới'."
    }
  ],
  quiz: [
    {
      id: "jp41-q1",
      q: "Câu 1: 私は 中村課長に 京都を 案内して（ ＿ ）。",
      options: ["A. くださいました", "B. いただきました", "C. さしあげました", "D. やりました"],
      correct: 1,
      explain: "Chủ ngữ là「私は」, người thực hiện hành động là cấp trên「中村課長に」nên phải dùng「Vていただきました」(được tổ trưởng hướng dẫn)."
    },
    {
      id: "jp41-q2",
      q: "Câu 2: この 花瓶は 結婚（ ＿ ）お祝い（ ＿ ）中村さんが くださいました。",
      options: ["A. の ／ に", "B. に ／ を", "C. の ／ で", "D. と ／ に"],
      correct: 0,
      explain: "Cụm「結婚のお祝いに」(làm quà mừng cưới): の nối 2 danh từ, に chỉ mục đích quà tặng."
    },
    {
      id: "jp41-q3",
      q: "Câu 3: 毎日 庭の 花に 水を（ ＿ ）のは 私の 仕事です。",
      options: ["A. くださる", "B. いただく", "C. やる", "D. くれる"],
      correct: 2,
      explain: "Đối tượng nhận là cây cối (庭の花) nên dùng động từ「やる」(tưới nước cho hoa)."
    },
    {
      id: "jp41-q4",
      q: "Câu 4: これは 高校の 先生が（ ＿ ）日本語の 辞書で、とても 便利です。",
      options: ["A. いただいた", "B. くださった", "C. さしあげた", "D. もらった"],
      correct: 1,
      explain: "Người bề trên「高校の先生」đi với trợ từ「が」làm chủ ngữ cho tặng người nói nên dùng tôn kính ngữ「くださった」."
    },
    {
      id: "jp41-q5",
      q: "Câu 5: 昨日 課長に 車で 送って（ ＿ ）ので、とても 助かりました。",
      options: ["A. くださった", "B. さしあげた", "C. いただいた", "D. くれた"],
      correct: 2,
      explain: "Đi với「課長に」(tổ trưởng) và người nói là người nhận ơn nên dùng「送っていただいた」."
    },
    {
      id: "jp41-q6",
      q: "Câu 6: すみません。中国語の 手紙が 読めないんですが、翻訳して（ ＿ ）。",
      options: ["A. くださいませんか", "B. やりませんか", "C. さしあげませんか", "D. いただきませんか"],
      correct: 0,
      explain: "Mẫu câu nhờ vả lịch sự là「Vてくださいませんか」(hoặc Vていただけませんか, không dùng いただきませんか)."
    },
    {
      id: "jp41-q7",
      q: "Câu 7: 私は 日本の 小説（ ＿ ）興味が あります。",
      options: ["A. を", "B. に", "C. で", "D. へ"],
      correct: 1,
      explain: "Cấu trúc cố định「N に興味があります」: có hứng thú / quan tâm đến N."
    },
    {
      id: "jp41-q8",
      q: "Câu 8: セーターの サイズを 間違えたので、店の 人に（ ＿ ）もらいました。",
      options: ["A. いじめて", "B. くらして", "C. とりかえて", "D. あずかって"],
      correct: 2,
      explain: "Nhầm cỡ áo len nên nhờ nhân viên cửa hàng đổi lại:「取り替えてもらいました」."
    },
    {
      id: "jp41-q9",
      q: "Câu 9: お正月に 祖父に いただいた（ ＿ ）で、新しい 靴を 買いました。",
      options: ["A. お見舞い", "B. お年玉", "C. 絵はがき", "D. 昔話"],
      correct: 1,
      explain: "Dịp Tết (お正月) nhận từ ông nội thì là tiền mừng tuổi「お年玉」(おとしだま)."
    },
    {
      id: "jp41-q10",
      q: "Câu 10: Cách đọc đúng của từ gạch chân trong câu「<u>先日</u>、部長の 奥さんに お茶を 教えて いただきました」là:",
      options: ["A. さきひ", "B. せんび", "C. せんじつ", "D. ぜんじつ"],
      correct: 2,
      explain: "「先日」(TIÊN NHẬT) đọc là「せんじつ」, nghĩa là hôm trước / mấy hôm vừa rồi."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 42,
  phaseId: "jp4_p4",
  title: "Bài 42: Mục đích hành động & Công dụng (～ために・～のに)",
  summary: "① Vる / Nの + ために (Để / Vì mục đích) • ② Vるの / N + に (Dùng để / Tiện cho / Tốn...) • ③ Lượng từ + は (Ít nhất là) • ④ Lượng từ + も (Tận / Những...)",
  videos: [
    "04. Đọc hiểu - Google Drive.mp4",
    "chữ hán.mp4",
    "nghe hiểu.mp4",
    "ngữ pháp.mp4",
    "từ vựng 2.mp4",
    "từ vựng.mp4"
  ],
  vocab: [
    { id: "jp42-v1", kana: "つつみます", kanji: "包みます", romaji: "tsutsumimasu", hanViet: "BAO", meaning: "Bọc, gói", group: "1. Động từ & Tính từ" },
    { id: "jp42-v2", kana: "わかします", kanji: "沸かします", romaji: "wakashimasu", hanViet: "PHÍ", meaning: "Đun sôi", group: "1. Động từ & Tính từ" },
    { id: "jp42-v3", kana: "まぜます", kanji: "混ぜます", romaji: "mazemasu", hanViet: "HỖN", meaning: "Trộn, khuấy", group: "1. Động từ & Tính từ" },
    { id: "jp42-v4", kana: "けいさんします", kanji: "計算します", romaji: "keisan shimasu", hanViet: "KẾ TOÁN", meaning: "Tính toán", group: "1. Động từ & Tính từ" },
    { id: "jp42-v5", kana: "あつい", kanji: "厚い", romaji: "atsui", hanViet: "HẬU", meaning: "Dày", group: "1. Động từ & Tính từ" },
    { id: "jp42-v6", kana: "うすい", kanji: "薄い", romaji: "usui", hanViet: "BẠC", meaning: "Mỏng", group: "1. Động từ & Tính từ" },
    { id: "jp42-v7", kana: "いっしょうけんめい", kanji: "一生懸命", romaji: "isshoukenmei", hanViet: "NHẤT SINH HUYỀN MỆNH", meaning: "Chăm chỉ, hết sức cố gắng", group: "1. Động từ & Tính từ" },

    { id: "jp42-v8", kana: "べんごし", kanji: "弁護士", romaji: "bengoshi", hanViet: "BIỆN HỘ SĨ", meaning: "Luật sư", group: "2. Xã hội, Học thuật & Nghề nghiệp" },
    { id: "jp42-v9", kana: "おんがくか", kanji: "音楽家", romaji: "ongakuka", hanViet: "ÂM NHẠC GIA", meaning: "Nhạc sĩ, nhà âm nhạc", group: "2. Xã hội, Học thuật & Nghề nghiệp" },
    { id: "jp42-v10", kana: "きょういく", kanji: "教育", romaji: "kyouiku", hanViet: "GIÁO DỤC", meaning: "Giáo dục", group: "2. Xã hội, Học thuật & Nghề nghiệp" },
    { id: "jp42-v11", kana: "れきし", kanji: "歴史", romaji: "rekishi", hanViet: "LỊCH SỬ", meaning: "Lịch sử", group: "2. Xã hội, Học thuật & Nghề nghiệp" },
    { id: "jp42-v12", kana: "ぶんか", kanji: "文化", romaji: "bunka", hanViet: "VĂN HÓA", meaning: "Văn hóa", group: "2. Xã hội, Học thuật & Nghề nghiệp" },
    { id: "jp42-v13", kana: "しゃかい", kanji: "社会", romaji: "shakai", hanViet: "XÃ HỘI", meaning: "Xã hội", group: "2. Xã hội, Học thuật & Nghề nghiệp" },
    { id: "jp42-v14", kana: "ほうりつ", kanji: "法律", romaji: "houritsu", hanViet: "PHÁP LUẬT", meaning: "Pháp luật", group: "2. Xã hội, Học thuật & Nghề nghiệp" },
    { id: "jp42-v15", kana: "せんそう", kanji: "戦争", romaji: "sensou", hanViet: "CHIẾN TRANH", meaning: "Chiến tranh", group: "2. Xã hội, Học thuật & Nghề nghiệp" },
    { id: "jp42-v16", kana: "へいわ", kanji: "平和", romaji: "heiwa", hanViet: "BÌNH HÒA", meaning: "Hòa bình", group: "2. Xã hội, Học thuật & Nghề nghiệp" },
    { id: "jp42-v17", kana: "もくてき", kanji: "目的", romaji: "mokuteki", hanViet: "MỤC ĐÍCH", meaning: "Mục đích", group: "2. Xã hội, Học thuật & Nghề nghiệp" },
    { id: "jp42-v18", kana: "あんぜん", kanji: "安全", romaji: "anzen", hanViet: "AN TOÀN", meaning: "An toàn", group: "2. Xã hội, Học thuật & Nghề nghiệp" },
    { id: "jp42-v19", kana: "ろんぶん", kanji: "論文", romaji: "ronbun", hanViet: "LUẬN VĂN", meaning: "Luận văn", group: "2. Xã hội, Học thuật & Nghề nghiệp" },
    { id: "jp42-v20", kana: "かんけい", kanji: "関係", romaji: "kankei", hanViet: "QUAN HỆ", meaning: "Quan hệ, mối liên hệ", group: "2. Xã hội, Học thuật & Nghề nghiệp" },
    { id: "jp42-v21", kana: "こくれん", kanji: "国連", romaji: "Kokuren", hanViet: "QUỐC LIÊN", meaning: "Liên Hợp Quốc (viết tắt của 国際連合)", group: "2. Xã hội, Học thuật & Nghề nghiệp" },
    { id: "jp42-v22", kana: "ちょうさ", kanji: "調査", romaji: "chousa", hanViet: "ĐIỀU TRA", meaning: "Điều tra, khảo sát", group: "2. Xã hội, Học thuật & Nghề nghiệp" },

    { id: "jp42-v23", kana: "ミキサー", kanji: "", romaji: "mikisaa", hanViet: "", meaning: "Máy xay sinh tố, máy trộn", group: "3. Dụng cụ gia đình & Đời sống" },
    { id: "jp42-v24", kana: "やかん", kanji: "薬缶", romaji: "yakan", hanViet: "DƯỢC PHẪU", meaning: "Ấm đun nước", group: "3. Dụng cụ gia đình & Đời sống" },
    { id: "jp42-v25", kana: "せんぬき", kanji: "栓抜き", romaji: "sennuki", hanViet: "XUYÊN BẠT", meaning: "Cái mở nút chai", group: "3. Dụng cụ gia đình & Đời sống" },
    { id: "jp42-v26", kana: "かんきり", kanji: "缶切り", romaji: "kankiri", hanViet: "PHẪU THIẾT", meaning: "Cái mở đồ hộp", group: "3. Dụng cụ gia đình & Đời sống" },
    { id: "jp42-v27", kana: "かんづめ", kanji: "缶詰", romaji: "kanzume", hanViet: "PHẪU CẬT", meaning: "Đồ hộp", group: "3. Dụng cụ gia đình & Đời sống" },
    { id: "jp42-v28", kana: "ふろしき", kanji: "風呂敷", romaji: "furoshiki", hanViet: "PHONG LỮ PHU", meaning: "Khăn vuông truyền thống dùng để gói đồ", group: "3. Dụng cụ gia đình & Đời sống" },
    { id: "jp42-v29", kana: "そろばん", kanji: "算盤", romaji: "soroban", hanViet: "TOÁN BÀN", meaning: "Bàn tính gảy", group: "3. Dụng cụ gia đình & Đời sống" },
    { id: "jp42-v30", kana: "たいおんけい", kanji: "体温計", romaji: "taionkei", hanViet: "THỂ ÔN KẾ", meaning: "Cặp nhiệt độ, nhiệt kế", group: "3. Dụng cụ gia đình & Đời sống" },
    { id: "jp42-v31", kana: "なべ", kanji: "鍋", romaji: "nabe", hanViet: "OA", meaning: "Cái nồi, món lẩu", group: "3. Dụng cụ gia đình & Đời sống" },
    { id: "jp42-v32", kana: "どんぶり", kanji: "丼", romaji: "donburi", hanViet: "ĐẢM", meaning: "Bát tô to", group: "3. Dụng cụ gia đình & Đời sống" },
    { id: "jp42-v33", kana: "ざいりょう", kanji: "材料", romaji: "zairyou", hanViet: "TÀI LIỆU", meaning: "Nguyên liệu, vật liệu", group: "3. Dụng cụ gia đình & Đời sống" },
    { id: "jp42-v34", kana: "いし", kanji: "石", romaji: "ishi", hanViet: "THẠCH", meaning: "Đá, sỏi", group: "3. Dụng cụ gia đình & Đời sống" },

    { id: "jp42-v35", kana: "データ", kanji: "", romaji: "deeta", hanViet: "", meaning: "Dữ liệu", group: "4. Thực phẩm, Công việc & Từ nối" },
    { id: "jp42-v36", kana: "ファイル", kanji: "", romaji: "fairu", hanViet: "", meaning: "Tập tin, bìa kẹp hồ sơ", group: "4. Thực phẩm, Công việc & Từ nối" },
    { id: "jp42-v37", kana: "ローン", kanji: "", romaji: "roon", hanViet: "", meaning: "Khoản vay, trả góp", group: "4. Thực phẩm, Công việc & Từ nối" },
    { id: "jp42-v38", kana: "セット", kanji: "", romaji: "setto", hanViet: "", meaning: "Bộ, set", group: "4. Thực phẩm, Công việc & Từ nối" },
    { id: "jp42-v39", kana: "カップラーメン", kanji: "", romaji: "kappu raamen", hanViet: "", meaning: "Mì ly ăn liền", group: "4. Thực phẩm, Công việc & Từ nối" },
    { id: "jp42-v40", kana: "しょくひん", kanji: "食品", romaji: "shokuhin", hanViet: "THỰC PHẨM", meaning: "Thực phẩm", group: "4. Thực phẩm, Công việc & Từ nối" },
    { id: "jp42-v41", kana: "ピラミッド", kanji: "", romaji: "piramiddo", hanViet: "", meaning: "Kim tự tháp", group: "4. Thực phẩm, Công việc & Từ nối" },
    { id: "jp42-v42", kana: "なぜ", kanji: "何故", romaji: "naze", hanViet: "HÀ CỐ", meaning: "Tại sao (trang trọng hơn どうして)", group: "4. Thực phẩm, Công việc & Từ nối" },
    { id: "jp42-v43", kana: "～のかわりに", kanji: "～の代わりに", romaji: "...no kawari ni", hanViet: "ĐẠI", meaning: "Thay cho ~, thay mặt ~", group: "4. Thực phẩm, Công việc & Từ nối" },
    { id: "jp42-v44", kana: "どこででも", kanji: "", romaji: "doko de demo", hanViet: "", meaning: "Ở bất cứ nơi đâu", group: "4. Thực phẩm, Công việc & Từ nối" }
  ],
  grammar: [
    {
      id: "jp42-g1",
      pattern: "Vる ／ Nの ＋ ために、～",
      title: "1. Biểu thị mục đích hoặc lợi ích (Để ~ / Vì ~)",
      explain: "Mẫu「～ために」diễn tả mục đích rõ ràng mà chủ ngữ chủ động hướng tới, hoặc hành động vì lợi ích của đối tượng N:\n• Động từ thể từ điển (Vる) có ý chí + ために: Để làm V (cùng một chủ ngữ thực hiện cả 2 vế).\n• Danh từ + のために: Để phục vụ mục đích N (引っ越しのために) hoặc vì lợi ích của N (家族のために、健康のために).",
      notes: [
        "Phân biệt cực kỳ quan trọng với「～ように」(Bài 36):「～ために」đi với động từ CÓ Ý CHÍ (買うために、弁護士になるために), còn「～ように」đi với động từ KHÔNG Ý CHÍ / thể khả năng / thể phủ định (買えるように、上手になるように、忘れないように).",
        "Chú ý động từ なります:「弁護士になるために」(trở thành luật sư — mục tiêu ý chí) nhưng「日本語が上手になるように」(trở nên giỏi tiếng Nhật — biến đổi năng lực)."
      ],
      examples: [
        { jp: "自分の 店を 持つ ために、貯金して います。", reading: "じぶんの みせを もつ ために、ちょきんして います。", romaji: "Jibun no mise o motsu tame ni, chokin shite imasu.", vi: "Tôi đang tiết kiệm tiền để mở cửa hàng của riêng mình." },
        { jp: "弁護士に なる ために、法律を 勉強して います。", reading: "べんごしに なる ために、ほうりつを べんきょうして います。", romaji: "Bengoshi ni naru tame ni, houritsu o benkyou shite imasu.", vi: "Tôi đang học luật để trở thành luật sư." },
        { jp: "健康の ために、毎朝 ジョギングを して います。", reading: "けんこうの ために、まいあさ ジョギングを して います。", romaji: "Kenkou no tame ni, maiasa jogingu o shite imasu.", vi: "Vì sức khỏe, sáng nào tôi cũng chạy bộ." }
      ]
    },
    {
      id: "jp42-g2",
      pattern: "Vるの ／ N ＋ に（使います・いいです・便利です・役に立ちます・時間がかかります）",
      title: "2. Công dụng, đánh giá sự tiện lợi & chi phí/thời gian cần cho mục đích",
      explain: "Trợ từ「に」đặt sau danh từ N hoặc cụm động từ danh từ hóa「Vるの」để chỉ công dụng, tiêu chuẩn đánh giá hoặc mức tiêu tốn cho việc đó. Đi kèm nhóm vị ngữ đặc trưng: 使います (dùng để), いいです (tốt cho), 便利です / 不便です (tiện / bất tiện cho), 役に立ちます (hữu ích cho), 必要です / 要ります (cần cho), 時間/お金がかかります (tốn thời gian/tiền bạc để).",
      notes: [
        "Bắt buộc phải có「の」danh từ hóa sau động từ thể từ điển trước trợ từ に: 沸かすのに使います (KHÔNG nói 沸かすに使います).",
        "Nếu là danh từ thì cộng trực tiếp với に (không có の): 旅行に便利です、買い物に不便です."
      ],
      examples: [
        { jp: "やかんは お湯を 沸かすのに 使います。", reading: "やかんは おゆを わかすのに つかいます。", romaji: "Yakan wa oyu o wakasu no ni tsukaimasu.", vi: "Ấm nước được dùng để đun sôi nước." },
        { jp: "この かばんは ポケットが 多くて、旅行に 便利です。", reading: "この かばんは ポケットが おおくて、りょこうに べんりです。", romaji: "Kono kaban wa poketto ga ookute, ryokou ni benri desu.", vi: "Chiếc túi này có nhiều ngăn nên rất tiện cho việc đi du lịch." },
        { jp: "電子辞書は 漢字の 読み方を 調べるのに 役に 立ちます。", reading: "でんしじしょは かんじの よみかたを しらべるのに やくに たちます。", romaji: "Denshi jisho wa kanji no yomikata o shiraberu no ni yaku ni tachimasu.", vi: "Từ điển điện tử rất hữu ích trong việc tra cách đọc chữ Hán." }
      ]
    },
    {
      id: "jp42-g3",
      pattern: "Số lượng từ ＋ は",
      title: "3. Ước lượng mức tối thiểu (Ít nhất là ~)",
      explain: "Khi gắn trợ từ「は」ngay sau một từ chỉ số lượng (tiền bạc, thời gian, số người...), câu mang sắc thái ước tính mức thấp nhất cần thiết để thực hiện việc gì đó ('ít nhất cũng phải tốn / cần ~').",
      notes: [
        "Khi có lượng từ cụ thể đi với かかります hoặc 要ります, trợ từ が được lược bỏ hoặc thay luôn bằng は."
      ],
      examples: [
        { jp: "日本では 結婚式を するのに 200万円は 要ります。", reading: "にほんでは けっこんしきを するのに にひゃくまんえんは いります。", romaji: "Nihon dewa kekkonshiki o suru no ni nihyakuman-en wa irimasu.", vi: "Ở Nhật, để tổ chức đám cưới thì cần ít nhất là 2 triệu Yên." },
        { jp: "道が 混んで いなくても、会社まで 1時間は かかります。", reading: "みちが こんで いなくても、かいしゃまで いちじかんは かかります。", romaji: "Michi ga konde inakute mo, kaisha made ichijikan wa kakarimasu.", vi: "Dù đường không tắc thì đến công ty cũng mất ít nhất 1 tiếng." }
      ]
    },
    {
      id: "jp42-g4",
      pattern: "Số lượng từ ＋ も",
      title: "4. Nhấn mạnh con số lớn bất ngờ (Tận ~ / Những ~)",
      explain: "Khi gắn trợ từ「も」ngay sau một từ chỉ số lượng, người nói bày tỏ cảm xúc ngạc nhiên hoặc cảm thấy số lượng/thời gian/chi phí đó là quá nhiều so với dự kiến ('mất tận ~', 'những ~').",
      notes: [
        "So sánh trực tiếp:「2時間はかかります」(mất ít nhất 2 tiếng — ước lượng tối thiểu) vs.「2時間もかかりました」(mất tận 2 tiếng đồng hồ — cảm thán lâu quá)."
      ],
      examples: [
        { jp: "駅まで 行くのに 2時間も かかりました。", reading: "えきまで いくのに にじかんも かかりました。", romaji: "Eki made iku no ni nijikan mo kakarimashita.", vi: "Để đi tới nhà ga đã mất tận 2 tiếng đồng hồ." },
        { jp: "一番 大きい ピラミッドを 造るのに 石が 270万個も 使われました。", reading: "いちばん おおきい ピラミッドを つくるのに いしが にひゃくななじゅうまんこも つかわれました。", romaji: "Ichiban ookii piramiddo o tsukuru no ni ishi ga nihyaku-nanajuuman-ko mo tsukawaremashita.", vi: "Để xây kim tự tháp lớn nhất, người ta đã dùng tới tận 2 triệu 700 nghìn khối đá." }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 42: Thói quen ăn thịt và Bảo vệ Trái Đất (肉を食べると)",
    context: "Lan đang thu thập tài liệu viết luận văn về môi trường và trao đổi với thầy giáo về mối liên hệ giữa tiêu thụ thịt và rừng trên thế giới.",
    contextVi: "Lan đang thu thập tài liệu viết luận văn về môi trường và trao đổi với thầy giáo về mối liên hệ giữa tiêu thụ thịt và rừng trên thế giới.",
    lines: [
      {
        speaker: "先生",
        jp: "ランさん、ずいぶん 厚い 本を 読んで いますね。何の ためですか。",
        reading: "ランさん、ずいぶん あつい ほんを よんで いますね。なんの ためですか。",
        romaji: "Ran-san, zuibun atsui hon o yonde imasu ne. Nan no tame desu ka.",
        vi: "Bạn Lan đang đọc cuốn sách dày ghê nhỉ. Để phục vụ mục đích gì thế?"
      },
      {
        speaker: "ラン",
        jp: "地球の 環境について 論文を 書く ために、データを 集めて いるんです。",
        reading: "ちきゅうの かんきょうについて ろんぶんを かく ために、データを あつめて いるんです。",
        romaji: "Chikyuu no kankyou ni tsuite ronbun o kaku tame ni, deeta o atsumete iru n desu.",
        vi: "Em đang thu thập dữ liệu để viết luận văn về môi trường Trái Đất ạ."
      },
      {
        speaker: "先生",
        jp: "どんな 調査の データが ありましたか。",
        reading: "どんな ちょうさの データが ありましたか。",
        romaji: "Donna chousa no deeta ga arimashita ka.",
        vi: "Em đã tìm được dữ liệu khảo sát như thế nào?"
      },
      {
        speaker: "ラン",
        jp: "1キロの 牛肉を 作るのに、11キロの 穀物と 2万リットルの 水は 必要だそうです。",
        reading: "いちキロの ぎゅうにくを つくるのに、じゅういちキロの こくもつと にまんリットルの みずは ひつようだそうです。",
        romaji: "Ichi-kiro no gyuuniku o tsukuru no ni, juuichi-kiro no kokumotsu to niman-rittoru no mizu wa hitsuyou da sou desu.",
        vi: "Nghe nói để sản xuất ra 1 kg thịt bò thì cần ít nhất 11 kg ngũ cốc và 20.000 lít nước ạ."
      },
      {
        speaker: "先生",
        jp: "2万リットルも 要るんですか。牛を 飼う 草地を 作る ために、森の 木も 切られて いますね。",
        reading: "にまんリットルも いるんですか。うしを かう くさちを つくる ために、もりの きも きられて いますね。",
        romaji: "Niman-rittoru mo iru n desu ka. Ushi o kau kusachi o tsukuru tame ni, mori no ki mo kirarete imasu ne.",
        vi: "Cần tận 20.000 lít cơ à! Để tạo đồng cỏ chăn nuôi bò thì cây rừng cũng đang bị đốn hạ nữa nhỉ."
      },
      {
        speaker: "ラン",
        jp: "はい。人や 地球を 守る ために、私たちの 食生活を 考えなければ なりませんね。",
        reading: "はい。ひとや ちきゅうを まもる ために、わたしたちの しょくせいかつを かんがえなければ なりませんね。",
        romaji: "Hai. Hito ya chikyuu o mamoru tame ni, watashitachi no shokuseikatsu o kangaenakereba narimasen ne.",
        vi: "Vâng ạ. Để bảo vệ con người và Trái Đất, chúng ta phải suy ngẫm lại thói quen ăn uống của mình thầy nhỉ."
      }
    ]
  },
  drills: [
    {
      id: "jp42-d1",
      viPrompt: "Tôi đang tiết kiệm tiền để mua ô tô. (車を買うために)",
      hint: "車を + 買うために、貯金しています",
      jpAnswer: "車を買うために、貯金しています。",
      readingAnswer: "くるまをかうために、ちょきんしています。",
      romajiAnswer: "Kuruma o kau tame ni, chokin shite imasu.",
      acceptedAnswers: [
        "車を買うために、貯金しています",
        "車を買うために貯金しています",
        "くるまをかうために、ちょきんしています",
        "くるまをかうためにちょきんしています",
        "kuruma o kau tame ni, chokin shite imasu",
        "kuruma o kau tame ni chokin shite imasu"
      ],
      explain: "Động từ có ý chí「買う」ở thể từ điển +「ために」diễn tả mục đích chủ định của hành động tiết kiệm tiền."
    },
    {
      id: "jp42-d2",
      viPrompt: "Tôi đang học luật để trở thành luật sư. (弁護士・法律)",
      hint: "弁護士になるために、法律を勉強しています",
      jpAnswer: "弁護士になるために、法律を勉強しています。",
      readingAnswer: "べんごしになるために、ほうりつをべんきょうしています。",
      romajiAnswer: "Bengoshi ni naru tame ni, houritsu o benkyou shite imasu.",
      acceptedAnswers: [
        "弁護士になるために、法律を勉強しています",
        "弁護士になるために法律を勉強しています",
        "べんごしになるために、ほうりつをべんきょうしています",
        "べんごしになるためにほうりつをべんきょうしています",
        "bengoshi ni naru tame ni, houritsu o benkyou shite imasu",
        "bengoshi ni naru tame ni houritsu o benkyou shite imasu"
      ],
      explain: "「弁護士になる」(trở thành luật sư) là mục tiêu ý chí nên đi với「ために」(không dùng ように)."
    },
    {
      id: "jp42-d3",
      viPrompt: "Nhiệt kế được dùng để đo nhiệt độ cơ thể / cơn sốt. (体温計・熱を測る)",
      hint: "体温計は + 熱を測るのに + 使います",
      jpAnswer: "体温計は熱を測るのに使います。",
      readingAnswer: "たいおんけいはねつをはかるのにつかいます。",
      romajiAnswer: "Taionkei wa netsu o hakaru no ni tsukaimasu.",
      acceptedAnswers: [
        "体温計は熱を測るのに使います",
        "たいおんけいはねつをはかるのにつかいます",
        "taionkei wa netsu o hakaru no ni tsukaimasu"
      ],
      explain: "Nói về công dụng của đồ vật dùng mẫu「Vる + のに + 使います」."
    },
    {
      id: "jp42-d4",
      viPrompt: "Ở Nhật, để tổ chức lễ cưới thì cần ít nhất 2 triệu Yên. (200万円は要ります)",
      hint: "日本では結婚式をするのに + 200万円は要ります",
      jpAnswer: "日本では結婚式をするのに200万円は要ります。",
      readingAnswer: "にほんではけっこんしきをするのににひゃくまんえんはいります。",
      romajiAnswer: "Nihon dewa kekkonshiki o suru no ni nihyakuman-en wa irimasu.",
      acceptedAnswers: [
        "日本では結婚式をするのに200万円は要ります",
        "にほんではけっこんしきをするのに200まんえんはいります",
        "にほんではけっこんしきをするのににひゃくまんえんはいります",
        "nihon dewa kekkonshiki o suru no ni nihyakuman-en wa irimasu",
        "nihon dewa kekkonshiki o suru no ni 200man-en wa irimasu"
      ],
      explain: "「結婚式をするのに」(để làm đám cưới) +「200万円は要ります」(cần ít nhất 2 triệu Yên, trợ từ は chỉ mức tối thiểu)."
    },
    {
      id: "jp42-d5",
      viPrompt: "Để đi đến nhà ga đã mất tận 2 tiếng đồng hồ. (2時間もかかりました)",
      hint: "駅まで行くのに + 2時間もかかりました",
      jpAnswer: "駅まで行くのに2時間もかかりました。",
      readingAnswer: "えきまでいくのににじかんもかかりました。",
      romajiAnswer: "Eki made iku no ni nijikan mo kakarimashita.",
      acceptedAnswers: [
        "駅まで行くのに2時間もかかりました",
        "駅まで行くのに２時間もかかりました",
        "えきまでいくのににじかんもかかりました",
        "えきまでいくのに2じかんもかかりました",
        "eki made iku no ni nijikan mo kakarimashita",
        "eki made iku no ni 2jikan mo kakarimashita"
      ],
      explain: "Số lượng từ +「も」diễn tả sự ngạc nhiên vì tốn quá nhiều thời gian ('mất tận 2 tiếng')."
    }
  ],
  quiz: [
    {
      id: "jp42-q1",
      q: "Câu 1: うちを（ ＿ ）ために、貯金して います。",
      options: ["A. たてる", "B. たてた", "C. たてたい", "D. たてます"],
      correct: 0,
      explain: "Trước「ために」chỉ mục đích, động từ chia ở thể từ điển (Vる):「たてるために」(để xây nhà)."
    },
    {
      id: "jp42-q2",
      q: "Câu 2: 健康（ ＿ ）ために、毎日 ジョギングを するように して います。",
      options: ["A. な", "B. に", "C. の", "D. は"],
      correct: 2,
      explain: "Danh từ kết hợp với「ために」qua trợ từ「の」:「健康のために」(vì sức khỏe)."
    },
    {
      id: "jp42-q3",
      q: "Câu 3: 音楽家に（ ＿ ）ために、ドイツへ 留学します。",
      options: ["A. なる", "B. なった", "C. なりたい", "D. なるの"],
      correct: 0,
      explain: "「音楽家になるために」: Động từ なる ở thể từ điển đứng trước ために biểu thị mục tiêu trở thành nhạc sĩ."
    },
    {
      id: "jp42-q4",
      q: "Câu 4: 父は（ ＿ ）ために、40年も 働きました。",
      options: ["A. 仕事の", "B. 仕事する", "C. 家族の", "D. 家族に"],
      correct: 2,
      explain: "「家族のために」(vì lợi ích của gia đình), bố đã làm việc suốt 40 năm."
    },
    {
      id: "jp42-q5",
      q: "Câu 5: パソコンは 仕事（ ＿ ）必要です。",
      options: ["A. が", "B. で", "C. では", "D. に"],
      correct: 3,
      explain: "Danh từ +「に必要です」: cần thiết cho công việc."
    },
    {
      id: "jp42-q6",
      q: "Câu 6: 駅まで 行くのに 2時間（ ＿ ）かかりました。",
      options: ["A. が", "B. も", "C. を", "D. に"],
      correct: 1,
      explain: "Lượng từ +「も」nhấn mạnh thời gian tốn nhiều hơn dự tính ('mất tận 2 tiếng')."
    },
    {
      id: "jp42-q7",
      q: "Câu 7: この 箱は 書類の 整理（ ＿ ）いいです。",
      options: ["A. が", "B. で", "C. に", "D. では"],
      correct: 2,
      explain: "Danh từ +「にいいです」: phù hợp / tốt cho việc sắp xếp tài liệu."
    },
    {
      id: "jp42-q8",
      q: "Câu 8: 今日中に 届く（ ＿ ）、速達で 出して ください。",
      options: ["A. ために", "B. ため", "C. ように", "D. よう"],
      correct: 2,
      explain: "「届く」(thư đến nơi) là tự động từ không ý chí và khác chủ ngữ với vế sau nên bắt buộc dùng「ように」."
    },
    {
      id: "jp42-q9",
      q: "Câu 9: 5時に 帰れる（ ＿ ）、急いで 仕事を します。",
      options: ["A. ように", "B. ために", "C. よう", "D. ため"],
      correct: 0,
      explain: "「帰れる」là động từ thể khả năng (không ý chí) nên phải đi với「ように」(để có thể về lúc 5 giờ)."
    },
    {
      id: "jp42-q10",
      q: "Câu 10: 風呂敷（ふろしき）は 物を（ ＿ ）のに 使います。",
      options: ["A. 沸かす", "B. 混ぜる", "C. 包む", "D. 計算する"],
      correct: 2,
      explain: "Khăn 風呂敷 được dùng để gói/bọc đồ vật:「物を包むのに使います」."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 43,
  phaseId: "jp4_p4",
  title: "Bài 43: Phỏng đoán trực quan (～そうです) & Đi đâu làm gì rồi về (Vてきます)",
  summary: "① Vます (bỏ ます) + そうです (Sắp sửa ~) • ② Tính từ い/な + そうです (Trông có vẻ ~; いい → よさそう) • ③ Phủ định ～なさそうです • ④ Vてきます (Đi làm V rồi quay lại / Bắt đầu biến đổi)",
  videos: [
    "04. Đọc hiểu - Google Drive.mp4",
    "chữ hán.mp4",
    "nghe hiểu.mp4",
    "ngữ pháp.mp4",
    "từ vựng 2.mp4",
    "từ vựng.mp4"
  ],
  vocab: [
    { id: "jp43-v1", kana: "ふえます", kanji: "増えます", romaji: "fuemasu", hanViet: "TĂNG", meaning: "Tăng, tăng lên (số lượng, xuất khẩu)", group: "1. Động từ biến đổi & Sự cố" },
    { id: "jp43-v2", kana: "へります", kanji: "減ります", romaji: "herimasu", hanViet: "GIẢM", meaning: "Giảm, giảm xuống (số lượng, xuất khẩu)", group: "1. Động từ biến đổi & Sự cố" },
    { id: "jp43-v3", kana: "あがります", kanji: "上がります", romaji: "agarimasu", hanViet: "THƯỢNG", meaning: "Tăng lên (giá cả, nhiệt độ)", group: "1. Động từ biến đổi & Sự cố" },
    { id: "jp43-v4", kana: "さがります", kanji: "下がります", romaji: "sagarimasu", hanViet: "HẠ", meaning: "Giảm xuống, hạ xuống (giá cả, nhiệt độ, sốt)", group: "1. Động từ biến đổi & Sự cố" },
    { id: "jp43-v5", kana: "きれます", kanji: "切れます", romaji: "kiremasu", hanViet: "THIẾT", meaning: "Đứt (dây, quai), hết hạn", group: "1. Động từ biến đổi & Sự cố" },
    { id: "jp43-v6", kana: "とれます", kanji: "取れます", romaji: "toremasu", hanViet: "THỦ", meaning: "Tuột, bung ra (cúc áo, quai)", group: "1. Động từ biến đổi & Sự cố" },
    { id: "jp43-v7", kana: "おちます", kanji: "落ちます", romaji: "ochimasu", hanViet: "LẠC", meaning: "Rơi, rớt", group: "1. Động từ biến đổi & Sự cố" },
    { id: "jp43-v8", kana: "なくなります", kanji: "無くなります", romaji: "nakunarimasu", hanViet: "VÔ", meaning: "Hết, cạn (xăng, tiền, dầu gội), mất", group: "1. Động từ biến đổi & Sự cố" },

    { id: "jp43-v9", kana: "じょうぶ", kanji: "丈夫", romaji: "joubu", hanViet: "TRƯỢNG PHU", meaning: "Chắc chắn, bền, khỏe mạnh (tính từ な)", group: "2. Tính từ đánh giá & Cảm xúc" },
    { id: "jp43-v10", kana: "へん", kanji: "変", romaji: "hen", hanViet: "BIẾN", meaning: "Lạ, kỳ quặc (tính từ な)", group: "2. Tính từ đánh giá & Cảm xúc" },
    { id: "jp43-v11", kana: "しあわせ", kanji: "幸せ", romaji: "shiawase", hanViet: "HẠNH", meaning: "Hạnh phúc (tính từ な)", group: "2. Tính từ đánh giá & Cảm xúc" },
    { id: "jp43-v12", kana: "てきとう", kanji: "適当", romaji: "tekitou", hanViet: "THÍCH ĐƯƠNG", meaning: "Thích hợp, vừa phải (tính từ な)", group: "2. Tính từ đánh giá & Cảm xúc" },
    { id: "jp43-v13", kana: "うまい", kanji: "旨い／上手い", romaji: "umai", hanViet: "CHỈ / THƯỢNG THỦ", meaning: "Ngon (khẩu ngữ của おいしい); giỏi, khéo", group: "2. Tính từ đánh giá & Cảm xúc" },
    { id: "jp43-v14", kana: "まずい", kanji: "不味い", romaji: "mazui", hanViet: "BẤT VỊ", meaning: "Dở, không ngon", group: "2. Tính từ đánh giá & Cảm xúc" },
    { id: "jp43-v15", kana: "つまらない", kanji: "", romaji: "tsumaranai", hanViet: "", meaning: "Nhàm chán, buồn tẻ, không thú vị", group: "2. Tính từ đánh giá & Cảm xúc" },
    { id: "jp43-v16", kana: "さびしい", kanji: "寂しい", romaji: "sabishii", hanViet: "TỊCH", meaning: "Buồn, cô đơn, vắng vẻ", group: "2. Tính từ đánh giá & Cảm xúc" },

    { id: "jp43-v17", kana: "ガソリン", kanji: "", romaji: "gasorin", hanViet: "", meaning: "Xăng", group: "3. Đời sống, Thiết bị & Xã hội" },
    { id: "jp43-v18", kana: "ひ", kanji: "火", romaji: "hi", hanViet: "HỎA", meaning: "Lửa", group: "3. Đời sống, Thiết bị & Xã hội" },
    { id: "jp43-v19", kana: "だんぼう", kanji: "暖房", romaji: "danbou", hanViet: "NOÃN PHÒNG", meaning: "Hệ thống sưởi, máy sưởi ấm", group: "3. Đời sống, Thiết bị & Xã hội" },
    { id: "jp43-v20", kana: "れいぼう", kanji: "冷房", romaji: "reibou", hanViet: "LÃNH PHÒNG", meaning: "Máy điều hòa làm mát", group: "3. Đời sống, Thiết bị & Xã hội" },
    { id: "jp43-v21", kana: "センス", kanji: "", romaji: "sensu", hanViet: "", meaning: "Khiếu thẩm mỹ, gu (センスがあります)", group: "3. Đời sống, Thiết bị & Xã hội" },
    { id: "jp43-v22", kana: "かいいん", kanji: "会員", romaji: "kaiin", hanViet: "HỘI VIÊN", meaning: "Thành viên, hội viên", group: "3. Đời sống, Thiết bị & Xã hội" },
    { id: "jp43-v23", kana: "ねんれい", kanji: "年齢", romaji: "nenrei", hanViet: "NIÊN LINH", meaning: "Tuổi tác, độ tuổi", group: "3. Đời sống, Thiết bị & Xã hội" },
    { id: "jp43-v24", kana: "しゅうにゅう", kanji: "収入", romaji: "shuunyuu", hanViet: "THU NHẬP", meaning: "Thu nhập", group: "3. Đời sống, Thiết bị & Xã hội" },
    { id: "jp43-v25", kana: "ばら", kanji: "薔薇", romaji: "bara", hanViet: "TƯỜNG VI", meaning: "Hoa hồng", group: "3. Đời sống, Thiết bị & Xã hội" },
    { id: "jp43-v26", kana: "ドライブ", kanji: "", romaji: "doraibu", hanViet: "", meaning: "Việc lái xe ô tô đi dạo/đi chơi", group: "3. Đời sống, Thiết bị & Xã hội" },

    { id: "jp43-v27", kana: "いまにも", kanji: "今にも", romaji: "ima ni mo", hanViet: "KIM", meaning: "(Trông như) sắp ~ đến nơi rồi", group: "4. Phó từ & Từ vựng Đọc hiểu" },
    { id: "jp43-v28", kana: "ぴったり", kanji: "", romaji: "pittari", hanViet: "", meaning: "Vừa vặn, vừa khít, rất hợp", group: "4. Phó từ & Từ vựng Đọc hiểu" },
    { id: "jp43-v29", kana: "そのうえ", kanji: "その上", romaji: "sono ue", hanViet: "THƯỢNG", meaning: "Hơn thế nữa, thêm vào đó", group: "4. Phó từ & Từ vựng Đọc hiểu" },
    { id: "jp43-v30", kana: "わあ", kanji: "", romaji: "waa", hanViet: "", meaning: "Ôi, chà! (cảm thán khi ngạc nhiên/thích thú)", group: "4. Phó từ & Từ vựng Đọc hiểu" },
    { id: "jp43-v31", kana: "～といいます", kanji: "～と言います", romaji: "...to iimasu", hanViet: "NGÔN", meaning: "Tên là ~, được gọi là ~", group: "4. Phó từ & Từ vựng Đọc hiểu" },
    { id: "jp43-v32", kana: "はっけんします", kanji: "発見します", romaji: "hakken shimasu", hanViet: "PHÁT KIẾN", meaning: "Phát hiện, tìm ra", group: "4. Phó từ & Từ vựng Đọc hiểu" },
    { id: "jp43-v33", kana: "かって", kanji: "勝手", romaji: "katte", hanViet: "THẮNG THỦ", meaning: "Ích kỷ, tự tiện (tính từ な)", group: "4. Phó từ & Từ vựng Đọc hiểu" },
    { id: "jp43-v34", kana: "きせい", kanji: "規制", romaji: "kisei", hanViet: "QUY CHẾ", meaning: "Quy định kiểm soát, chế tài", group: "4. Phó từ & Từ vựng Đọc hiểu" },
    { id: "jp43-v35", kana: "うめ", kanji: "梅", romaji: "ume", hanViet: "MAI", meaning: "Hoa mơ, quả mơ", group: "4. Phó từ & Từ vựng Đọc hiểu" },
    { id: "jp43-v36", kana: "ふるさと", kanji: "故郷", romaji: "furusato", hanViet: "CỐ HƯƠNG", meaning: "Quê hương", group: "4. Phó từ & Từ vựng Đọc hiểu" }
  ],
  grammar: [
    {
      id: "jp43-g1",
      pattern: "Vます（bỏ ます）＋ そうです",
      title: "1. Phán đoán sự việc sắp sửa xảy ra (Trông sắp ~ đến nơi rồi)",
      explain: "Khi quan sát tình hình trước mắt (mây đen kéo đến, cúc áo lỏng chỉ, túi đồ quá nặng...) và dự đoán một sự việc sắp xảy ra ngay lập tức hoặc trong tương lai gần, ta bỏ「ます」của động từ rồi cộng với「そうです」.",
      notes: [
        "Thường đi kèm các phó từ chỉ thời điểm cận kề: 今にも (ngay bây giờ, sắp đến nơi rồi), もうすぐ (sắp sửa), これから (từ giờ trở đi).",
        "Đừng nhầm với mẫu truyền đạt nghe nói ở Bài 47 (雨が降るそうです = Nghe nói trời sẽ mưa; còn 雨が降りそうです = Nhìn trời thấy sắp mưa rồi)."
      ],
      examples: [
        { jp: "今にも 雨が 降りそうです。", reading: "いまにも あめが ふりそうです。", romaji: "Ima ni mo ame ga furisou desu.", vi: "Trời trông như sắp mưa đến nơi rồi." },
        { jp: "あ、シャツの ボタンが とれそうですよ。", reading: "あ、シャツの ボタンが とれそうですよ。", romaji: "A, shatsu no botan ga toresou desu yo.", vi: "A, cúc áo sơ mi của bạn sắp tuột rồi kìa." },
        { jp: "ガソリンが なくなりそうですから、あそこで 入れましょう。", reading: "ガソリンが なくなりそうですから、あそこで いれましょう。", romaji: "Gasorin ga nakunarisou desu kara, asoko de iremashou.", vi: "Xăng sắp hết rồi nên chúng ta hãy đổ ở đằng kia đi." }
      ]
    },
    {
      id: "jp43-g2",
      pattern: "Aい（bỏ い）／ Aな（bỏ な）＋ そうです",
      title: "2. Nhận định qua vẻ bề ngoài (Trông có vẻ ~)",
      explain: "Diễn tả ấn tượng, suy đoán của người nói khi nhìn bề ngoài của sự vật hoặc biểu cảm của người khác mà chưa trực tiếp kiểm chứng:\n• Tính từ đuôi い: bỏ い + そうです (おいしい → おいしそうです).\n• Ngoại lệ đặc biệt: いい → よさそうです (có vẻ tốt/hợp).\n• Tính từ đuôi な: bỏ な + そうです (丈夫な → 丈夫そうです).",
      notes: [
        "Khi miêu tả cảm xúc của NGƯỜI KHÁC (うれしい、悲しい、寂しい...), không nói trực tiếp「ハイさんはうれしいです」mà phải dùng「ハイさんはうれしそうです」(Anh Hải trông có vẻ vui).",
        "Không dùng với tính từ chỉ màu sắc hay ngoại hình thấy rõ ngay bằng mắt (赤い、きれい). Riêng「かわいそう」mang nghĩa 'đáng thương / tội nghiệp', không phải 'có vẻ dễ thương'!",
        "Khi bổ nghĩa cho danh từ:「Aそうな + N」(おいしそうなケーキ); khi bổ nghĩa cho động từ:「Aそうに + V」(おいしそうに食べています)."
      ],
      examples: [
        { jp: "この ケーキは おいしそうですね。", reading: "この ケーキは おいしそうですね。", romaji: "Kono keeki wa oishisou desu ne.", vi: "Chiếc bánh ngọt này trông có vẻ ngon nhỉ." },
        { jp: "彼女は 頭が よさそうです。", reading: "かのじょは あたまが よさそうです。", romaji: "Kanojo wa atama ga yosasou desu.", vi: "Cô ấy trông có vẻ thông minh." },
        { jp: "この かばんは 丈夫そうです。", reading: "この かばんは じょうぶそうです。", romaji: "Kono kaban wa joubusou desu.", vi: "Chiếc cặp này trông có vẻ bền chắc." }
      ]
    },
    {
      id: "jp43-g3",
      pattern: "～なさそうです（Phủ định của ～そうです）",
      title: "3. Nhận định phủ định qua quan sát (Trông có vẻ không ~)",
      explain: "Khi muốn nói 'trông có vẻ không ~', ta biến đuôi「ない」thành「なさそうです」:\n• Tính từ い: ～くない → ～くなさそうです (おいしくない → おいしくなさそうです).\n• Tính từ な: ～じゃない → ～じゃなさそうです (暇じゃない → 暇じゃなさそうです).\n• Động từ ない / ない (không có): お金がない → お金がなさそうです; 降りそうもない / 降らなさそうです.",
      notes: [
        "Đây là điểm bẫy rất hay ra trong đề thi JLPT N4: chữ「ない」khi ghép với そうです phải chèn thêm「さ」thành「なさそうです」."
      ],
      examples: [
        { jp: "この カレーは 辛そうですが、実は 辛くなさそうです。", reading: "この カレーは からそうですが、じつは からくなさそうです。", romaji: "Kono karee wa karasou desu ga, jitsu wa karakunasasou desu.", vi: "Món cà ri này nhìn tưởng cay nhưng thực ra trông có vẻ không cay lắm." },
        { jp: "あの 人は 日本人じゃ なさそうですね。", reading: "あの ひとは にほんじんじゃ なさそうですね。", romaji: "Ano hito wa Nihonjin ja nasasou desu ne.", vi: "Người kia trông có vẻ không phải là người Nhật nhỉ." }
      ]
    },
    {
      id: "jp43-g4",
      pattern: "Vて 来ます（Vてきます）",
      title: "4. Đi đến đâu làm gì rồi quay lại (Đi ~ một chút rồi về)",
      explain: "Mẫu「Vてきます」kết hợp chuỗi 3 hành động trong một cụm từ: ① Đi tới địa điểm khác → ② Thực hiện hành động V ở đó → ③ Quay trở lại vị trí ban đầu (nơi người nghe đang đợi).\nNgoài ra, nếu không nêu hành động cụ thể thì dùng「N へ行ってきます」(đi tới N rồi về) hoặc「ちょっと出かけてきます」(đi ra ngoài một chút rồi về).",
      notes: [
        "Địa điểm thực hiện hành động V đi với trợ từ「で」: スーパーで牛乳を買ってきます (Tôi đi siêu thị mua sữa rồi về). Nếu lấy đồ từ một nơi mang về thì dùng trợ từ「から」: 台所からコップを取ってきます.",
        "Nghĩa mở rộng trong Dũng Mori N4:「Vてきた」còn diễn tả một sự thay đổi bắt đầu xuất hiện tiến gần tới hiện tại (雨が降ってきた = Trời bắt đầu đổ mưa rồi; お腹が空いてきた = Bụng bắt đầu đói rồi)."
      ],
      examples: [
        { jp: "ちょっと コーヒーを 買って 来ますから、ここで 待って いて くださいね。", reading: "ちょっと コーヒーを かって きますから、ここで まって いて くださいね。", romaji: "Chotto koohii o katte kimasu kara, koko de matte ite kudasai ne.", vi: "Tôi đi mua cà phê một lát rồi về ngay, bạn hãy đợi ở đây nhé." },
        { jp: "空港へ 行く バスの 乗り場は どこか、あの 店で 聞いて 来ます。", reading: "くうこうへ いく バスの のりばは どこか、あの みせで きいて きます。", romaji: "Kuukou e iku basu no noriba wa doko ka, ano mise de kiite kimasu.", vi: "Để tôi qua cửa hàng đằng kia hỏi xem bến xe buýt đi sân bay ở đâu rồi quay lại." },
        { jp: "冬休みに ガラパゴスへ 行って きました。", reading: "ふゆやすみに ガラパゴスへ いって きました。", romaji: "Fuyuyasumi ni Garapagosu e itte kimashita.", vi: "Kỳ nghỉ đông vừa rồi tôi đã đi quần đảo Galápagos về." }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 43: Thư thăm hỏi từ chuyến đi Galápagos (お元気ですか)",
    context: "Hiroshi (田中博) gọi điện trò chuyện với dì Asako (佐藤朝子) sau chuyến du lịch kỷ niệm thời đại học tới quần đảo Galápagos.",
    contextVi: "Hiroshi (田中博) gọi điện trò chuyện với dì Asako (佐藤朝子) sau chuyến du lịch kỷ niệm thời đại học tới quần đảo Galápagos.",
    lines: [
      {
        speaker: "博",
        jp: "おばさん、お元気ですか。冬休みは 大学生活 最後の 休みなので、ガラパゴスへ 行って きました。",
        reading: "おばさん、おげんきですか。ふゆやすみは だいがくせいかつ さいごの やすみなので、ガラパゴスへ いって きました。",
        romaji: "Obasan, ogenki desu ka. Fuyuyasumi wa daigaku seikatsu saigo no yasumi na node, Garapagosu e itte kimashita.",
        vi: "Dì ơi, dì có khỏe không ạ? Vì kỳ nghỉ đông vừa rồi là kỳ nghỉ cuối cùng của đời sinh viên nên cháu đã đi quần đảo Galápagos về đấy ạ."
      },
      {
        speaker: "朝子",
        jp: "写真を 見ましたよ！とても 楽しそうですね。ガラパゴスの カメは どうでしたか。",
        reading: "しゃしんを みましたよ！とても たのしそうですね。ガラパゴスの カメは どうでしたか。",
        romaji: "Shashin o mimashita yo! Totemo tanoshisou desu ne. Garapagosu no kame wa dou deshita ka.",
        vi: "Dì xem ảnh rồi nhé! Trông cháu có vẻ vui quá nhỉ. Những chú rùa ở Galápagos thế nào hả cháu?"
      },
      {
        speaker: "博",
        jp: "自然の 中で カメや イグアナが 暮らして いて、とても 幸せそうでした。",
        reading: "しぜんの なかで カメや イグアナが くらして いて、とても しあわせそうでした。",
        romaji: "Shizen no naka de kame ya iguana ga kurashite ite, totemo shiawasesou deshita.",
        vi: "Rùa và kỳ nhông sống giữa thiên nhiên trông vô cùng hạnh phúc dì ạ."
      },
      {
        speaker: "朝子",
        jp: "いい 思い出が できましたね。こちらは 少しずつ 暖かくなって、もうすぐ 梅が 咲きそうです。",
        reading: "いい おもいでが できましたね。こちらは すこしずつ あたたかくなって、もうすぐ うめが さきそうです。",
        romaji: "Ii omoide ga dekimashita ne. Kochira wa sukoshizutsu atatakaku natte, mousugu ume ga sakisou desu.",
        vi: "Cháu đã có kỷ niệm thật đẹp nhỉ. Chỗ dì trời ấm dần lên từng chút một, hoa mơ sắp sửa nở rồi."
      },
      {
        speaker: "博",
        jp: "そうですか。こちらは 今晩から 雪が 降りそうですから、かぜを ひかないように 気をつけます。",
        reading: "そうですか。こちらは こんばんから ゆきが ふりそうですから、かぜを ひかないように きをつけます。",
        romaji: "Sou desu ka. Kochira wa konban kara yuki ga furisou desu kara, kaze o hikanai you ni ki o tsukemasu.",
        vi: "Thế ạ. Chỗ cháu từ tối nay có vẻ sắp có tuyết rơi nên cháu sẽ chú ý để không bị cảm lạnh."
      },
      {
        speaker: "朝子",
        jp: "卒業試験が 終わったら、遊びに 来てね。博君が 好きな 肉じゃがを 作って 待って いますよ。",
        reading: "そつぎょうしけんが おわったら、あそびに きてね。ひろしくんが すきな にくじゃがを つくって まって いますよ。",
        romaji: "Sotsugyou shiken ga owattara, asobi ni kite ne. Hiroshi-kun ga suki na nikujaga o tsukutte matte imasu yo.",
        vi: "Khi nào thi tốt nghiệp xong thì ghé dì chơi nhé. Dì sẽ nấu món thịt hầm khoai tây mà Hiroshi thích rồi đợi cháu đấy."
      }
    ]
  },
  drills: [
    {
      id: "jp43-d1",
      viPrompt: "Trời trông như sắp mưa đến nơi rồi. (今にも・降りそうです)",
      hint: "今にも + 雨が + 降りそうです",
      jpAnswer: "今にも雨が降りそうです。",
      readingAnswer: "いまにもあめがふりそうです。",
      romajiAnswer: "Ima ni mo ame ga furisou desu.",
      acceptedAnswers: [
        "今にも雨が降りそうです",
        "いまにもあめがふりそうです",
        "ima ni mo ame ga furisou desu",
        "imanimo ame ga furisou desu"
      ],
      explain: "Động từ 降ります bỏ ます + そうです kết hợp phó từ 今にも diễn tả sự việc sắp sửa xảy ra ngay trước mắt."
    },
    {
      id: "jp43-d2",
      viPrompt: "Món ăn anh Hải nấu trông có vẻ ngon. (ハイさんが作った料理)",
      hint: "ハイさんが作った料理は + おいしそうです",
      jpAnswer: "ハイさんが作った料理はおいしそうです。",
      readingAnswer: "ハイさんがつくったりょうりはおいしそうです。",
      romajiAnswer: "Hai-san ga tsukutta ryouri wa oishisou desu.",
      acceptedAnswers: [
        "ハイさんが作った料理はおいしそうです",
        "ハイさんがつくったりょうりはおいしそうです",
        "hai-san ga tsukutta ryouri wa oishisou desu",
        "hai san ga tsukutta ryouri wa oishisou desu"
      ],
      explain: "Tính từ đuôi い「おいしい」bỏ い +「そうです」để nhận xét vẻ bề ngoài ngon mắt của món ăn."
    },
    {
      id: "jp43-d3",
      viPrompt: "Cô ấy trông có vẻ thông minh. (頭がいい → よさそうです)",
      hint: "彼女は + 頭が + よさそうです",
      jpAnswer: "彼女は頭がよさそうです。",
      readingAnswer: "かのじょはあたまがよさそうです。",
      romajiAnswer: "Kanojo wa atama ga yosasou desu.",
      acceptedAnswers: [
        "彼女は頭がよさそうです",
        "かのじょはあたまがよさそうです",
        "kanojo wa atama ga yosasou desu"
      ],
      explain: "Tính từ đặc biệt「いい」khi đi với そうです phải biến đổi thành「よさそうです」."
    },
    {
      id: "jp43-d4",
      viPrompt: "Chiếc bàn này trông có vẻ bền chắc. (丈夫そうです)",
      hint: "この机は + 丈夫そうです",
      jpAnswer: "この机は丈夫そうです。",
      readingAnswer: "このつくえはじょうぶそうです。",
      romajiAnswer: "Kono tsukue wa joubusou desu.",
      acceptedAnswers: [
        "この机は丈夫そうです",
        "このつくえはじょうぶそうです",
        "kono tsukue wa joubusou desu"
      ],
      explain: "Tính từ đuôi な「丈夫（な）」bỏ な cộng trực tiếp với「そうです」(không có な hay だ ở giữa)."
    },
    {
      id: "jp43-d5",
      viPrompt: "Tôi đi siêu thị mua sữa rồi sẽ về ngay. (スーパーで・買って来ます)",
      hint: "スーパーで + 牛乳を + 買って来ます",
      jpAnswer: "スーパーで牛乳を買って来ます。",
      readingAnswer: "スーパーでぎゅうにゅうをかってきます。",
      romajiAnswer: "Suupaa de gyuunyuu o katte kimasu.",
      acceptedAnswers: [
        "スーパーで牛乳を買って来ます",
        "スーパーで牛乳を買ってきます",
        "スーパーでぎゅうにゅうをかってきます",
        "suupaa de gyuunyuu o katte kimasu"
      ],
      explain: "Địa điểm thực hiện hành động đi kèm trợ từ「で」+「Vて来ます」(đi mua rồi quay lại)."
    }
  ],
  quiz: [
    {
      id: "jp43-q1",
      q: "Câu 1: A: 財布から お金が（ ＿ ）そうですよ。\nB: あ、ほんとうだ。どうも。",
      options: ["A. 落ちた", "B. 落ちる", "C. 落ちている", "D. 落ち"],
      correct: 3,
      explain: "Dự đoán tiền sắp rơi khỏi ví: động từ 落ちます bỏ ます + そうです →「落ちそうです」."
    },
    {
      id: "jp43-q2",
      q: "Câu 2: 20キロも 入れたから、袋の ひもが（ ＿ ）そうです。",
      options: ["A. 切れ", "B. 切れる", "C. 切れている", "D. 切れた"],
      correct: 0,
      explain: "Quai túi sắp đứt vì bỏ tận 20kg: 切れます bỏ ます + そうです →「切れそうです」."
    },
    {
      id: "jp43-q3",
      q: "Câu 3: 急ぎましょう。時間に（ ＿ ）そうですよ。",
      options: ["A. 遅れた", "B. 遅れる", "C. 遅れ", "D. 遅れてしまう"],
      correct: 2,
      explain: "Sắp trễ giờ đến nơi rồi: 遅れます bỏ ます + そうです →「遅れそうです」."
    },
    {
      id: "jp43-q4",
      q: "Câu 4: どうしたんですか。気分が（ ＿ ）そうですね。",
      options: ["A. 悪い", "B. 悪", "C. 悪くなる", "D. 悪くなった"],
      correct: 1,
      explain: "Tính từ đuôi い「悪い」bỏ い + そうです →「気分が悪そうですね」(Trông sắc mặt bạn có vẻ không khỏe nhỉ)."
    },
    {
      id: "jp43-q5",
      q: "Câu 5: この 料理は（ ＿ ）ですね。お母さんが 作ったんですか。",
      options: ["A. おいしいそう", "B. おいしそう", "C. おいしくそう", "D. おいしかったそう"],
      correct: 1,
      explain: "Tính từ おいしい bỏ い + そう →「おいしそうですね」(Trông ngon quá nhỉ)."
    },
    {
      id: "jp43-q6",
      q: "Câu 6: あの ひもは（ ＿ ）そうですね。",
      options: ["A. 丈夫", "B. 丈夫な", "C. 丈夫だ", "D. 丈夫だった"],
      correct: 0,
      explain: "Tính từ đuôi な ghép trực tiếp thân từ với そうです (không có な hay だ):「丈夫そうですね」."
    },
    {
      id: "jp43-q7",
      q: "Câu 7: 空港へ 行く バスの 乗り場は どこか、あの 店で 聞いて（ ＿ ）。",
      options: ["A. 来ます", "B. 行きます", "C. 帰ります", "D. 出かけます"],
      correct: 0,
      explain: "Mẫu「聞いて来ます」diễn tả việc đi lại đằng kia hỏi thông tin rồi quay về chỗ hiện tại."
    },
    {
      id: "jp43-q8",
      q: "Câu 8: 親に しかられたから、彼女が 今にも（ ＿ ）そうです。",
      options: ["A. 泣いた", "B. 泣く", "C. 泣き", "D. 泣いて"],
      correct: 2,
      explain: "Phó từ「今にも」đi với「Vます (bỏ ます) + そうです」:「今にも泣きそうです」(sắp khóc đến nơi rồi)."
    },
    {
      id: "jp43-q9",
      q: "Câu 9: A: スーパーに 行って きます。\nB: じゃあ、パンを 買って（ ＿ ）ね。",
      options: ["A. もどって", "B. 来て", "C. かえって", "D. 行って"],
      correct: 1,
      explain: "Nhờ người sắp đi siêu thị mua bánh mì mang về:「パンを買って来てね」."
    },
    {
      id: "jp43-q10",
      q: "Câu 10: この 人形は お土産に ちょうど（ ＿ ）そうですね。",
      options: ["A. いい", "B. よい", "C. よさ", "D. よく"],
      correct: 2,
      explain: "Tính từ「いい」khi kết hợp với そうです bắt buộc đổi thành「よさそうですね」."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 44,
  phaseId: "jp4_p4",
  title: "Bài 44: Quá mức (～すぎます), Dễ/Khó (～やすい・～にくい) & Quyết định lựa chọn (Nにします)",
  summary: "① Vます / Tính từ い・な + すぎます (Quá ~) • ② Vます + やすいです / にくいです (Dễ / Khó ~) • ③ Aいく / Aなに / Nに + します (Làm cho trở nên ~) • ④ N にします (Chọn N) & Trạng từ hóa Aく/Aに + V",
  videos: [
    "01. Chữ hán - Google Drive.mp4",
    "04. Đọc hiểu - Google Drive.mp4",
    "nghe hiểu.mp4",
    "ngữ pháp.mp4",
    "từ vựng 2.mp4",
    "từ vựng.mp4"
  ],
  vocab: [
    { id: "jp44-v1", kana: "なきます", kanji: "泣きます", romaji: "nakimasu", hanViet: "KHẤP", meaning: "Khóc", group: "1. Động từ trạng thái & Hành động" },
    { id: "jp44-v2", kana: "わらいます", kanji: "笑います", romaji: "waraimasu", hanViet: "TIẾU", meaning: "Cười", group: "1. Động từ trạng thái & Hành động" },
    { id: "jp44-v3", kana: "かわきます", kanji: "乾きます", romaji: "kawakimasu", hanViet: "CAN", meaning: "Khô (quần áo, khăn)", group: "1. Động từ trạng thái & Hành động" },
    { id: "jp44-v4", kana: "ぬれます", kanji: "濡れます", romaji: "nuremasu", hanViet: "NHU", meaning: "Ướt", group: "1. Động từ trạng thái & Hành động" },
    { id: "jp44-v5", kana: "すべります", kanji: "滑ります", romaji: "suberimasu", hanViet: "HOẠT", meaning: "Trượt, trơn trượt", group: "1. Động từ trạng thái & Hành động" },
    { id: "jp44-v6", kana: "おきます", kanji: "起きます", romaji: "okimasu", hanViet: "KHỞI", meaning: "Xảy ra (tai nạn, sự cố)", group: "1. Động từ trạng thái & Hành động" },
    { id: "jp44-v7", kana: "ちょうせつします", kanji: "調節します", romaji: "chousetsu shimasu", hanViet: "ĐIỀU TIẾT", meaning: "Điều chỉnh (nhiệt độ, độ đậm nhạt, âm lượng)", group: "1. Động từ trạng thái & Hành động" },
    { id: "jp44-v8", kana: "いやがります", kanji: "嫌がります", romaji: "iyagarimasu", hanViet: "HIỀM", meaning: "Ghét, tỏ ra khó chịu/không thích", group: "1. Động từ trạng thái & Hành động" },
    { id: "jp44-v9", kana: "わかれます", kanji: "別れます", romaji: "wakaremasu", hanViet: "BIỆT", meaning: "Chia tay, chia cách", group: "1. Động từ trạng thái & Hành động" },

    { id: "jp44-v10", kana: "あんぜん", kanji: "安全", romaji: "anzen", hanViet: "AN TOÀN", meaning: "An toàn (tính từ な)", group: "2. Tính từ & Mức độ – Số lượng" },
    { id: "jp44-v11", kana: "ていねい", kanji: "丁寧", romaji: "teinei", hanViet: "ĐINH NINH", meaning: "Lịch sự, cẩn thận, tỉ mỉ (tính từ な)", group: "2. Tính từ & Mức độ – Số lượng" },
    { id: "jp44-v12", kana: "こまかい", kanji: "細かい", romaji: "komakai", hanViet: "TẾ", meaning: "Nhỏ, vụn, chi tiết (tiền lẻ, chữ nhỏ)", group: "2. Tính từ & Mức độ – Số lượng" },
    { id: "jp44-v13", kana: "こい", kanji: "濃い", romaji: "koi", hanViet: "NỒNG", meaning: "Đậm (màu sắc), đặc, mặn/nồng (vị)", group: "2. Tính từ & Mức độ – Số lượng" },
    { id: "jp44-v14", kana: "うすい", kanji: "薄い", romaji: "usui", hanViet: "BẠC", meaning: "Nhạt, loãng (màu sắc, mùi vị)", group: "2. Tính từ & Mức độ – Số lượng" },
    { id: "jp44-v15", kana: "りょう", kanji: "量", romaji: "ryou", hanViet: "LƯỢNG", meaning: "Lượng, số lượng, khẩu phần", group: "2. Tính từ & Mức độ – Số lượng" },
    { id: "jp44-v16", kana: "～ばい", kanji: "～倍", romaji: "-bai", hanViet: "BỘI", meaning: "~ lần (2倍: gấp đôi)", group: "2. Tính từ & Mức độ – Số lượng" },
    { id: "jp44-v17", kana: "はんぶん", kanji: "半分", romaji: "hanbun", hanViet: "BÁN PHẦN", meaning: "Một nửa, phân nửa", group: "2. Tính từ & Mức độ – Số lượng" },

    { id: "jp44-v18", kana: "くうき", kanji: "空気", romaji: "kuuki", hanViet: "KHÔNG KHÍ", meaning: "Không khí", group: "3. Ẩm thực, Khách sạn & Sinh hoạt" },
    { id: "jp44-v19", kana: "なみだ", kanji: "涙", romaji: "namida", hanViet: "LỆ", meaning: "Nước mắt", group: "3. Ẩm thực, Khách sạn & Sinh hoạt" },
    { id: "jp44-v20", kana: "わしょく", kanji: "和食", romaji: "washoku", hanViet: "HÒA THỰC", meaning: "Món ăn kiểu Nhật", group: "3. Ẩm thực, Khách sạn & Sinh hoạt" },
    { id: "jp44-v21", kana: "ようしょく", kanji: "洋食", romaji: "youshoku", hanViet: "DƯƠNG THỰC", meaning: "Món ăn kiểu Âu / đồ Tây", group: "3. Ẩm thực, Khách sạn & Sinh hoạt" },
    { id: "jp44-v22", kana: "おかず", kanji: "", romaji: "okazu", hanViet: "", meaning: "Thức ăn mặn ăn kèm với cơm", group: "3. Ẩm thực, Khách sạn & Sinh hoạt" },
    { id: "jp44-v23", kana: "シングル", kanji: "", romaji: "shinguru", hanViet: "", meaning: "Phòng đơn (khách sạn)", group: "3. Ẩm thực, Khách sạn & Sinh hoạt" },
    { id: "jp44-v24", kana: "ツイン", kanji: "", romaji: "tsuin", hanViet: "", meaning: "Phòng đôi 2 giường đơn", group: "3. Ẩm thực, Khách sạn & Sinh hoạt" },
    { id: "jp44-v25", kana: "たんす", kanji: "箪笥", romaji: "tansu", hanViet: "ĐƠN TƯ", meaning: "Tủ đựng quần áo", group: "3. Ẩm thực, Khách sạn & Sinh hoạt" },
    { id: "jp44-v26", kana: "せんたくもの", kanji: "洗濯物", romaji: "sentakumono", hanViet: "TẨY TRẠC VẬT", meaning: "Đồ giặt, quần áo đem giặt", group: "3. Ẩm thực, Khách sạn & Sinh hoạt" },
    { id: "jp44-v27", kana: "りゆう", kanji: "理由", romaji: "riyuu", hanViet: "LÝ DO", meaning: "Lý do", group: "3. Ẩm thực, Khách sạn & Sinh hoạt" },

    { id: "jp44-v28", kana: "カット", kanji: "", romaji: "katto", hanViet: "", meaning: "Việc cắt tóc", group: "4. Tiệm cắt tóc & Văn hóa – Đọc hiểu" },
    { id: "jp44-v29", kana: "シャンプー", kanji: "", romaji: "shanpuu", hanViet: "", meaning: "Dầu gội đầu, việc gội đầu", group: "4. Tiệm cắt tóc & Văn hóa – Đọc hiểu" },
    { id: "jp44-v30", kana: "ショート", kanji: "", romaji: "shooto", hanViet: "", meaning: "Kiểu tóc ngắn", group: "4. Tiệm cắt tóc & Văn hóa – Đọc hiểu" },
    { id: "jp44-v31", kana: "どうなさいますか", kanji: "", romaji: "dou nasaimasu ka", hanViet: "", meaning: "Quý khách muốn làm gì ạ? (kính ngữ của どうしますか)", group: "4. Tiệm cắt tóc & Văn hóa – Đọc hiểu" },
    { id: "jp44-v32", kana: "どういうふうになさいますか", kanji: "", romaji: "dou iu fuu ni nasaimasu ka", hanViet: "", meaning: "Quý khách muốn làm theo kiểu như thế nào ạ?", group: "4. Tiệm cắt tóc & Văn hóa – Đọc hiểu" },
    { id: "jp44-v33", kana: "～みたいにしてください", kanji: "", romaji: "...mitai ni shite kudasai", hanViet: "", meaning: "Xin hãy làm giống như ~", group: "4. Tiệm cắt tóc & Văn hóa – Đọc hiểu" },
    { id: "jp44-v34", kana: "これでよろしいでしょうか", kanji: "", romaji: "kore de yoroshii deshou ka", hanViet: "", meaning: "Như thế này đã được chưa ạ?", group: "4. Tiệm cắt tóc & Văn hóa – Đọc hiểu" },
    { id: "jp44-v35", kana: "おつかれさまでした", kanji: "お疲れさまでした", romaji: "otsukaresama deshita", hanViet: "BÌ", meaning: "Cảm ơn quý khách / anh chị đã vất vả rồi", group: "4. Tiệm cắt tóc & Văn hóa – Đọc hiểu" },
    { id: "jp44-v36", kana: "じゅんじょ", kanji: "順序", romaji: "junjo", hanViet: "THUẬN TỰ", meaning: "Thứ tự, trình tự", group: "4. Tiệm cắt tóc & Văn hóa – Đọc hiểu" },
    { id: "jp44-v37", kana: "ひょうげん", kanji: "表現", romaji: "hyougen", hanViet: "BIỂU HIỆN", meaning: "Cách diễn đạt, biểu hiện", group: "4. Tiệm cắt tóc & Văn hóa – Đọc hiểu" },
    { id: "jp44-v38", kana: "たとえば", kanji: "例えば", romaji: "tatoeba", hanViet: "LỆ", meaning: "Ví dụ như", group: "4. Tiệm cắt tóc & Văn hóa – Đọc hiểu" },
    { id: "jp44-v39", kana: "えんぎがわるい", kanji: "縁起が悪い", romaji: "engi ga warui", hanViet: "DUYÊN KHỞI / ÁC", meaning: "Điềm xấu, xui xẻo", group: "4. Tiệm cắt tóc & Văn hóa – Đọc hiểu" },
    { id: "jp44-v40", kana: "えいよう", kanji: "栄養", romaji: "eiyou", hanViet: "DINH DƯỠNG", meaning: "Dinh dưỡng", group: "4. Tiệm cắt tóc & Văn hóa – Đọc hiểu" }
  ],
  grammar: [
    {
      id: "jp44-g1",
      pattern: "Vます（bỏ ます）／ Aい（bỏ い）／ Aな（bỏ な）＋ すぎます",
      title: "1. Biểu thị mức độ vượt quá giới hạn (Quá ~)",
      explain: "Mẫu「～すぎます」diễn tả một hành động hoặc trạng thái vượt quá mức bình thường/cần thiết, thường mang hàm ý không tốt hoặc không vừa ý:\n• Động từ bỏ ます + すぎます: 飲みすぎます (uống quá nhiều), 働きすぎます (làm việc quá sức).\n• Tính từ い bỏ い + すぎます: 大きすぎます (quá to), 高すぎます (quá đắt).\n• Tính từ な bỏ な + すぎます: 複雑すぎます (quá phức tạp).",
      notes: [
        "Bản thân「すぎます」là động từ nhóm II nên chia sang các thể dễ dàng: 飲みすぎた (đã uống quá nhiều), 食べすぎないでください (đừng ăn quá nhiều), 重すぎて持てません (nặng quá nên không xách nổi)."
      ],
      examples: [
        { jp: "ゆうべ お酒を 飲みすぎました。今 頭が 痛いです。", reading: "ゆうべ おさけを のみすぎました。いま あたまが いたいです。", romaji: "Yuube osake o nomisugimashita. Ima atama ga itai desu.", vi: "Tối qua tôi đã uống quá nhiều rượu. Bây giờ đầu vẫn còn đau." },
        { jp: "この かばんは 重すぎて、持てません。", reading: "この かばんは おもすぎて、もてません。", romaji: "Kono kaban wa omosugite, motemasen.", vi: "Chiếc cặp này nặng quá, không xách nổi." },
        { jp: "説明が 複雑すぎて、ぜんぜん 分かりません。", reading: "せつめいが ふくざつすぎて、ぜんぜん わかりません。", romaji: "Setsumei ga fukuzatsusugite, zenzen wakarimasen.", vi: "Lời giải thích quá phức tạp nên tôi hoàn toàn không hiểu." }
      ]
    },
    {
      id: "jp44-g2",
      pattern: "Vます（bỏ ます）＋ やすいです ／ にくいです",
      title: "2. Mức độ dễ hoặc khó thực hiện / dễ hoặc khó xảy ra (Dễ ~ / Khó ~)",
      explain: "Gắn「やすいです」hoặc「にくいです」vào sau thân động từ (bỏ ます) với 2 nét nghĩa:\n1) Chủ quan thao tác: Dễ hoặc khó làm việc gì (使いやすい = dễ dùng; 飲みにくい = khó uống).\n2) Khách quan tính chất: Sự vật dễ hoặc khó biến đổi sang trạng thái nào đó (白いシャツは汚れやすい = áo trắng dễ bẩn; 雨の日は洗濯物が乾きにくい = ngày mưa đồ giặt khó khô).",
      notes: [
        "Cụm「～やすい / ～にくい」biến đổi ngữ pháp giống hệt một tính từ đuôi い: 飲みやすくなります (trở nên dễ uống), 割れにくくて安全です (khó vỡ nên an toàn)."
      ],
      examples: [
        { jp: "この パソコンは 軽くて、使いやすいです。", reading: "この パソコンは かるくて、つかいやすいです。", romaji: "Kono pasokon wa karukute, tsukaiyasui desu.", vi: "Chiếc máy tính này nhẹ nên rất dễ sử dụng." },
        { jp: "この 辞書は 字が 小さくて、見にくいです。", reading: "この じしょは じが ちいさくて、みにくいです。", romaji: "Kono jisho wa ji ga chiisakute, minikui desu.", vi: "Cuốn từ điển này chữ nhỏ nên khó nhìn." },
        { jp: "雨の 日は 洗濯物が 乾きにくいです。", reading: "あめの ひは せんたくものが かわきにくいです。", romaji: "Ame no hi wa sentakumono ga kawakinikui desu.", vi: "Vào những ngày mưa thì quần áo khó khô." }
      ]
    },
    {
      id: "jp44-g3",
      pattern: "Aい（～く）／ Aな（～に）／ N に ＋ します",
      title: "3. Chủ động tác động làm biến đổi trạng thái (Làm cho trở nên ~)",
      explain: "Đối lập với「～く/～になります」(tự nhiên trở nên — Bài 19), mẫu「N を Aく / Aに / N2 にします」diễn tả việc con người chủ động điều chỉnh, thay đổi đối tượng sang trạng thái mới (vặn nhỏ âm thanh, dọn sạch phòng, giảm lượng muối đi một nửa...).",
      notes: [
        "So sánh cặp tự – tha: 音が大きくなります (âm thanh to lên) ↔ 音を大きくします (vặn to âm thanh lên); 部屋がきれいになりました (phòng trở nên sạch) ↔ 部屋をきれいにしました (dọn phòng cho sạch)."
      ],
      examples: [
        { jp: "赤ちゃんが 寝て いますから、テレビの 音を 小さく して ください。", reading: "あかちゃんが ねて いますから、テレビの おとを ちいさく して ください。", romaji: "Akachan ga nete imasu kara, terebi no oto o chiisaku shite kudasai.", vi: "Vì em bé đang ngủ nên xin hãy vặn nhỏ tiếng tivi xuống." },
        { jp: "パーティーの 前に 部屋を きれいに します。", reading: "パーティーの まえに へやを きれいに します。", romaji: "Paatii no mae ni heya o kirei ni shimasu.", vi: "Trước bữa tiệc, tôi dọn dẹp căn phòng cho sạch đẹp." },
        { jp: "塩の 量を 半分に しました。", reading: "しおの りょうを はんぶんに しました。", romaji: "Shio no ryou o hanbun ni shimashita.", vi: "Tôi đã giảm lượng muối xuống còn một nửa." }
      ]
    },
    {
      id: "jp44-g4",
      pattern: "N に します ＆ Aく／Aに ＋ V",
      title: "4. Đưa ra lựa chọn/quyết định (Chọn N) & Biến tính từ thành trạng từ bổ nghĩa cho V",
      explain: "•「N にします」: Biểu thị sự lựa chọn, gọi món hoặc quyết định của người nói ('Tôi chọn N', 'Quyết định vào dịp N').\n•「Aい → Aく + V」/「Aな → Aに + V」: Biến tính từ thành phó từ (trạng từ) đứng ngay trước động từ thường để miêu tả cách thức thực hiện hành động (cắt mỏng, giải thích chi tiết, nói chuyện lịch sự, đi bộ nhẹ nhàng...).",
      notes: [
        "「N にします」rất thông dụng tại nhà hàng, khách sạn, cuộc họp: 晩ご飯は和食にします (Bữa tối tôi chọn món Nhật); 会議は明日にします (Cuộc họp để ngày mai)."
      ],
      examples: [
        { jp: "部屋は シングルに しますか、ツインに しますか。— シングルに します。", reading: "へやは シングルに しますか、ツインに しますか。— シングルに します。", romaji: "Heya wa shinguru ni shimasu ka, tsuin ni shimasu ka. — Shinguru ni shimasu.", vi: "Quý khách chọn phòng đơn hay phòng đôi ạ? — Tôi chọn phòng đơn." },
        { jp: "パンを 薄く 切って ください。サンドイッチを 作りますから。", reading: "パンを うすく きって ください。サンドイッチを つくりますから。", romaji: "Pan o usuku kitte kudasai. Sandoitchi o tsukurimasu kara.", vi: "Hãy cắt bánh mì thành lát mỏng giúp tôi, vì tôi sẽ làm bánh sandwich." },
        { jp: "社長には もっと 丁寧に 話した ほうが いいですよ。", reading: "しゃちょうには もっと ていねいに はなした ほうが いいですよ。", romaji: "Shachou niwa motto teinei ni hanashita hou ga ii desu yo.", vi: "Với giám đốc thì bạn nên nói chuyện lịch sự hơn đấy." }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 44: Hành trình món Cà ri Nhật Bản (日本のカレー)",
    context: "Nam và bạn người Nhật là Kenta đi ăn tối và trò chuyện về lịch sử thú vị của món Cà ri cơm (カレーライス) tại Nhật Bản.",
    contextVi: "Nam và bạn người Nhật là Kenta đi ăn tối và trò chuyện về lịch sử thú vị của món Cà ri cơm (カレーライス) tại Nhật Bản.",
    lines: [
      {
        speaker: "健太",
        jp: "ナムさん、今晩は 和食と 洋食と どちらに しますか。",
        reading: "ナムさん、こんばんは わしょくと ようしょくと どちらに しますか。",
        romaji: "Namu-san, konban wa washoku to youshoku to dochira ni shimasu ka.",
        vi: "Nam ơi, tối nay chúng mình chọn món Nhật hay món Âu đây?"
      },
      {
        speaker: "ナム",
        jp: "日本の カレーライスに しましょう！日本の カレーは 辛すぎなくて、とても 食べやすいですから。",
        reading: "にほんの カレーライスに しましょう！にほんの カレーは からすぎなくて、とても たべやすいですから。",
        romaji: "Nihon no karee raisu ni shimashou! Nihon no karee wa karasuginakute, totemo tabeyasui desu kara.",
        vi: "Chúng mình chọn món cơm cà ri Nhật đi! Vì cà ri Nhật không quá cay nên rất dễ ăn."
      },
      {
        speaker: "健太",
        jp: "いいですね。実は カレーは 明治時代の 初めに イギリスから 日本に 紹介されたんですよ。",
        reading: "いいですね。じつは カレーは めいじじだいの はじめに イギリスから にほんに しょうかいされたんですよ。",
        romaji: "Ii desu ne. Jitsu wa karee wa Meiji jidai no hajime ni Igirisu kara Nihon ni shoukai sareta n desu yo.",
        vi: "Hay đấy. Thực ra món cà ri được giới thiệu từ nước Anh vào Nhật từ đầu thời Minh Trị đấy."
      },
      {
        speaker: "ナム",
        jp: "へえ、インドからじゃ ないんですか。その ころから みんな よく 食べて いたんですか。",
        reading: "へえ、インドからじゃ ないんですか。その ころから みんな よく たべて いたんですか。",
        romaji: "Hee, Indo kara ja nai n desu ka. Sono koro kara minna yoku tabete ita n desu ka.",
        vi: "Ồ, không phải từ Ấn Độ trực tiếp sang sao? Từ hồi đó mọi người đã hay ăn rồi à?"
      },
      {
        speaker: "健太",
        jp: "いいえ、初めは 値段が 高すぎましたから、普通の 人は あまり 食べられませんでした。",
        reading: "いいえ、はじめは ねだんが たかすぎましたから、ふつうの ひとは あまり たべられませんでした。",
        romaji: "Iie, hajime wa nedan ga takasugimashita kara, futsuu no hito wa amari taberaremasendeshita.",
        vi: "Không đâu, ban đầu vì giá đắt quá nên người dân bình thường không mấy khi ăn được."
      },
      {
        speaker: "ナム",
        jp: "なるほど。その後 カレールウが できて、だれでも 簡単に 作りやすく なったんですね。",
        reading: "なるほど。そのあと カレールウが できて、だれでも かんたんに つくりやすく なったんですね。",
        romaji: "Naruhodo. Sono ato karee ruu ga dekite, dare demo kantan ni tsukuriyasuku natta n desu ne.",
        vi: "Ra là vậy. Sau đó viên sốt cà ri ra đời nên ai cũng dễ dàng nấu một cách đơn giản hơn nhỉ."
      }
    ]
  },
  drills: [
    {
      id: "jp44-d1",
      viPrompt: "Chiếc áo len này quá rộng (quá to). (大きすぎます)",
      hint: "このセーターは + 大きすぎます",
      jpAnswer: "このセーターは大きすぎます。",
      readingAnswer: "このセーターはおおきすぎます。",
      romajiAnswer: "Kono seetaa wa ookisugimasu.",
      acceptedAnswers: [
        "このセーターは大きすぎます",
        "このセーターはおおきすぎます",
        "kono seetaa wa ookisugimasu"
      ],
      explain: "Tính từ đuôi い「大きい」bỏ い +「すぎます」biểu thị kích cỡ vượt quá mức phù hợp."
    },
    {
      id: "jp44-d2",
      viPrompt: "Chiếc máy tính cá nhân này rất dễ sử dụng. (使いやすいです)",
      hint: "このパソコンは + 使いやすいです",
      jpAnswer: "このパソコンは使いやすいです。",
      readingAnswer: "このパソコンはつかいやすいです。",
      romajiAnswer: "Kono pasokon wa tsukaiyasui desu.",
      acceptedAnswers: [
        "このパソコンは使いやすいです",
        "このパソコンはつかいやすいです",
        "このコンピューターは使いやすいです",
        "このコンピューターはつかいやすいです",
        "kono pasokon wa tsukaiyasui desu"
      ],
      explain: "Động từ 使います bỏ ます +「やすいです」diễn tả việc dễ dàng thao tác, sử dụng."
    },
    {
      id: "jp44-d3",
      viPrompt: "Vào ngày mưa thì đồ giặt khó khô. (洗濯物・乾きにくいです)",
      hint: "雨の日は + 洗濯物が + 乾きにくいです",
      jpAnswer: "雨の日は洗濯物が乾きにくいです。",
      readingAnswer: "あめのひはせんたくものがかわきにくいです。",
      romajiAnswer: "Ame no hi wa sentakumono ga kawakinikui desu.",
      acceptedAnswers: [
        "雨の日は洗濯物が乾きにくいです",
        "あめのひはせんたくものがかわきにくいです",
        "ame no hi wa sentakumono ga kawakinikui desu"
      ],
      explain: "Động từ 乾きます bỏ ます +「にくいです」diễn tả tính chất khó khô của quần áo khi trời mưa."
    },
    {
      id: "jp44-d4",
      viPrompt: "Màu bản photocopy đậm quá nên hãy chỉnh nhạt đi một chút. (濃すぎます・薄くして)",
      hint: "コピーの色が濃すぎますから、もう少し薄くしてください",
      jpAnswer: "コピーの色が濃すぎますから、もう少し薄くしてください。",
      readingAnswer: "コピーのいろがこすぎますから、もうすこしうすくしてください。",
      romajiAnswer: "Kopii no iro ga kosugimasu kara, mou sukoshi usuku shite kudasai.",
      acceptedAnswers: [
        "コピーの色が濃すぎますから、もう少し薄くしてください",
        "コピーの色が濃すぎますからもう少し薄くしてください",
        "コピーのいろがこすぎますから、もうすこしうすくしてください",
        "コピーのいろがこすぎますからもうすこしうすくしてください",
        "kopii no iro ga kosugimasu kara, mou sukoshi usuku shite kudasai"
      ],
      explain: "Kết hợp「濃い → 濃すぎます」(quá đậm) và「薄い → 薄くしてください」(hãy làm cho nhạt bớt)."
    },
    {
      id: "jp44-d5",
      viPrompt: "Bữa tối chúng ta chọn món Nhật nhé. (晩ご飯・和食にしましょう)",
      hint: "晩ご飯は + 和食に + しましょう",
      jpAnswer: "晩ご飯は和食にしましょう。",
      readingAnswer: "ばんごはんはわしょくにしましょう。",
      romajiAnswer: "Bangohan wa washoku ni shimashou.",
      acceptedAnswers: [
        "晩ご飯は和食にしましょう",
        "晩ごはんは和食にしましょう",
        "ばんごはんはわしょくにしましょう",
        "bangohan wa washoku ni shimashou"
      ],
      explain: "Mẫu「N にします / N にしましょう」dùng khi quyết định chọn món ăn, phòng ở, lịch trình."
    }
  ],
  quiz: [
    {
      id: "jp44-q1",
      q: "Câu 1: 笑い（ ＿ ）、涙が 出て しまいました。",
      options: ["A. すぎて", "B. やすいで", "C. にくくて", "D. そうに"],
      correct: 0,
      explain: "「笑いすぎて、涙が出てしまいました」: Vì cười quá nhiều nên chảy cả nước mắt."
    },
    {
      id: "jp44-q2",
      q: "Câu 2: お酒を（ ＿ ）ないように して ください。",
      options: ["A. 飲みすぎる", "B. 飲みすぎ", "C. 飲みすぎた", "D. 飲みすぎて"],
      correct: 1,
      explain: "「すぎます」là động từ nhóm II nên khi chia sang thể ない chỉ cần bỏ ます + ない:「飲みすぎないように」."
    },
    {
      id: "jp44-q3",
      q: "Câu 3: この アパートは 家賃が（ ＿ ）すぎますから、借りられません。",
      options: ["A. 高い", "B. 高く", "C. 高", "D. 高さ"],
      correct: 2,
      explain: "Tính từ đuôi い bỏ い + すぎます:「高すぎます」(tiền thuê nhà đắt quá)."
    },
    {
      id: "jp44-q4",
      q: "Câu 4: ワット先生の 話は いつも 丁寧で、（ ＿ ）やすいです。",
      options: ["A. 分かる", "B. 分かり", "C. 分かって", "D. 分からない"],
      correct: 1,
      explain: "Thân động từ bỏ ます + やすいです:「分かりやすいです」(rất dễ hiểu)."
    },
    {
      id: "jp44-q5",
      q: "Câu 5: 雪の 日は 道が 滑り（ ＿ ）ですから、気をつけて 歩いて ください。",
      options: ["A. にくい", "B. やすい", "C. すぎる", "D. たい"],
      correct: 1,
      explain: "Ngày tuyết rơi đường dễ trơn trượt nên dùng「滑りやすいです」."
    },
    {
      id: "jp44-q6",
      q: "Câu 6: そんなに たくさん 食べられませんから、量を 半分（ ＿ ）して ください。",
      options: ["A. く", "B. を", "C. に", "D. で"],
      correct: 2,
      explain: "Danh từ「半分」+「にしてください」: xin hãy giảm khẩu phần xuống còn một nửa."
    },
    {
      id: "jp44-q7",
      q: "Câu 7: 授業中ですから、廊下は（ ＿ ）歩いて ください。",
      options: ["A. 静かな", "B. 静かで", "C. 静かく", "D. 静かに"],
      correct: 3,
      explain: "Tính từ đuôi な đổi な thành に để làm trạng từ bổ nghĩa cho động từ 歩く:「静かに歩いてください」."
    },
    {
      id: "jp44-q8",
      q: "Câu 8: よく 見えるように、黒板の 字を（ ＿ ）書きました。",
      options: ["A. 大きく", "B. 大きな", "C. 大きいに", "D. 大きいで"],
      correct: 0,
      explain: "Tính từ đuôi い đổi い thành く để bổ nghĩa cho động từ 書きました:「大きく書きました」(đã viết chữ thật to)."
    },
    {
      id: "jp44-q9",
      q: "Câu 9: 土曜日は 都合が 悪いので、会議は 日曜日に（ ＿ ）いただけませんか。",
      options: ["A. なって", "B. して", "C. すぎて", "D. きめて"],
      correct: 1,
      explain: "Mẫu quyết định/chuyển lịch sang thời điểm N:「日曜日にする」→ nhờ vả lịch sự「日曜にしていただけませんか」."
    },
    {
      id: "jp44-q10",
      q: "Câu 10: Cách đọc đúng của các chữ Hán gạch chân trong câu「<u>お客様</u>、こちらの <u>荷物</u>は <u>船便</u>で よろしいでしょうか」là:",
      options: [
        "A. おきゃくさま ／ にぶつ ／ ふねべん",
        "B. おきゃくさま ／ にもつ ／ ふなべん",
        "C. おきゃくさま ／ にもつ ／ ふなびん",
        "D. おきやくさま ／ にもつ ／ ふねびん"
      ],
      correct: 2,
      explain: "Đề Test Chữ Hán Dũng Mori: お客様 (おきゃくさま) • 荷物 (にもつ) • 船便 (ふなびん — đường tàu biển)."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 45,
  phaseId: "jp4_p4",
  title: "Bài 45: Tình huống giả định (～場合は) & Nghịch đảo bất mãn (～のに)",
  summary: "① Vる・Vた・Vない + 場合は (Trong trường hợp ~) • ② Aい / Aな / Nの + 場合は (Khi gặp tình huống ~) • ③ Thể thông thường (Aな/N + な) + のに (Thế mà / Vậy mà...) • ④ Phân biệt ～のに với ～が・～ても・～ので",
  videos: [
    "02. Ngữ pháp - Google Drive.mp4",
    "04. Đọc hiểu - Google Drive.mp4",
    "05. Nghe hiểu - Google Drive.mp4",
    "chứ hán.mp4",
    "từ vựng 2.mp4",
    "từ vựng.mp4"
  ],
  vocab: [
    { id: "jp45-v1", kana: "あやまります", kanji: "謝ります", romaji: "ayamarimasu", hanViet: "TẠ", meaning: "Xin lỗi, tạ lỗi", group: "1. Động từ xử lý tình huống & Sinh hoạt" },
    { id: "jp45-v2", kana: "あいます", kanji: "遭います", romaji: "aimasu", hanViet: "TAO", meaning: "Gặp phải (tai nạn: 事故に遭います)", group: "1. Động từ xử lý tình huống & Sinh hoạt" },
    { id: "jp45-v3", kana: "しんじます", kanji: "信じます", romaji: "shinjimasu", hanViet: "TÍN", meaning: "Tin, tin tưởng", group: "1. Động từ xử lý tình huống & Sinh hoạt" },
    { id: "jp45-v4", kana: "よういします", kanji: "用意します", romaji: "youi shimasu", hanViet: "DỤNG Ý", meaning: "Chuẩn bị, sửa soạn sẵn", group: "1. Động từ xử lý tình huống & Sinh hoạt" },
    { id: "jp45-v5", kana: "キャンセルします", kanji: "", romaji: "kyanseru shimasu", hanViet: "", meaning: "Hủy, hủy bỏ (đặt phòng, lịch hẹn)", group: "1. Động từ xử lý tình huống & Sinh hoạt" },
    { id: "jp45-v6", kana: "うまくいきます", kanji: "", romaji: "umaku ikimasu", hanViet: "", meaning: "Diễn ra tốt đẹp, suôn sẻ, thuận lợi", group: "1. Động từ xử lý tình huống & Sinh hoạt" },
    { id: "jp45-v7", kana: "ゆうしょうします", kanji: "優勝します", romaji: "yuushou shimasu", hanViet: "ƯU THẮNG", meaning: "Đoạt chức vô địch, giành giải nhất", group: "1. Động từ xử lý tình huống & Sinh hoạt" },
    { id: "jp45-v8", kana: "ねむります", kanji: "眠ります", romaji: "nemurimasu", hanViet: "MIÊN", meaning: "Ngủ", group: "1. Động từ xử lý tình huống & Sinh hoạt" },
    { id: "jp45-v9", kana: "めがさめます", kanji: "目が覚めます", romaji: "me ga samemasu", hanViet: "MỤC GIÁC", meaning: "Tỉnh giấc, mở mắt tỉnh dậy", group: "1. Động từ xử lý tình huống & Sinh hoạt" },
    { id: "jp45-v10", kana: "なります", kanji: "鳴ります", romaji: "narimasu", hanViet: "MINH", meaning: "Reo, kêu, đổ chuông (đồng hồ, chuông điện thoại)", group: "1. Động từ xử lý tình huống & Sinh hoạt" },
    { id: "jp45-v11", kana: "セットします", kanji: "", romaji: "setto shimasu", hanViet: "", meaning: "Cài đặt, hẹn giờ (đồng hồ báo thức)", group: "1. Động từ xử lý tình huống & Sinh hoạt" },

    { id: "jp45-v12", kana: "ほしょうしょ", kanji: "保証書", romaji: "hoshousho", hanViet: "BẢO CHỨNG THƯ", meaning: "Giấy bảo hành", group: "2. Giấy tờ, Sự kiện & Thiết bị" },
    { id: "jp45-v13", kana: "りょうしゅうしょ", kanji: "領収書", romaji: "ryoushuusho", hanViet: "LĨNH THU THƯ", meaning: "Hóa đơn, biên lai thu tiền", group: "2. Giấy tờ, Sự kiện & Thiết bị" },
    { id: "jp45-v14", kana: "おくりもの", kanji: "贈り物", romaji: "okurimono", hanViet: "TẶNG VẬT", meaning: "Quà tặng (贈り物をします: tặng quà)", group: "2. Giấy tờ, Sự kiện & Thiết bị" },
    { id: "jp45-v15", kana: "まちがいでんわ", kanji: "間違い電話", romaji: "machigai denwa", hanViet: "GIAN VI ĐIỆN THOẠI", meaning: "Cuộc điện thoại gọi nhầm số", group: "2. Giấy tờ, Sự kiện & Thiết bị" },
    { id: "jp45-v16", kana: "キャンプ", kanji: "", romaji: "kyanpu", hanViet: "", meaning: "Cắm trại, hội trại", group: "2. Giấy tờ, Sự kiện & Thiết bị" },
    { id: "jp45-v17", kana: "ちゅうし", kanji: "中止", romaji: "chuushi", hanViet: "TRUNG CHỈ", meaning: "Hoãn, hủy bỏ, đình chỉ (sự kiện, trận đấu)", group: "2. Giấy tờ, Sự kiện & Thiết bị" },
    { id: "jp45-v18", kana: "てん", kanji: "点", romaji: "ten", hanViet: "ĐIỂM", meaning: "Điểm, điểm số", group: "2. Giấy tờ, Sự kiện & Thiết bị" },
    { id: "jp45-v19", kana: "レバー", kanji: "", romaji: "rebaa", hanViet: "", meaning: "Cần gạt, tay gạt", group: "2. Giấy tờ, Sự kiện & Thiết bị" },
    { id: "jp45-v20", kana: "～えんさつ", kanji: "～円札", romaji: "-en satsu", hanViet: "VIÊN TRÁT", meaning: "Tờ tiền giấy mệnh giá ~ Yên (一万円札)", group: "2. Giấy tờ, Sự kiện & Thiết bị" },
    { id: "jp45-v21", kana: "めざましどけい", kanji: "目覚まし時計", romaji: "mezamashidokei", hanViet: "MỤC GIÁC THỜI KẾ", meaning: "Đồng hồ báo thức", group: "2. Giấy tờ, Sự kiện & Thiết bị" },

    { id: "jp45-v22", kana: "かかり", kanji: "係", romaji: "kakari", hanViet: "HỆ", meaning: "Người phụ trách, bộ phận phụ trách", group: "3. Con người, Thi đấu & Phó từ" },
    { id: "jp45-v23", kana: "かかりいん", kanji: "係員", romaji: "kakariin", hanViet: "HỆ VIÊN", meaning: "Nhân viên phụ trách", group: "3. Con người, Thi đấu & Phó từ" },
    { id: "jp45-v24", kana: "だいがくせい", kanji: "大学生", romaji: "daigakusei", hanViet: "ĐẠI HỌC SINH", meaning: "Sinh viên đại học", group: "3. Con người, Thi đấu & Phó từ" },
    { id: "jp45-v25", kana: "コース", kanji: "", romaji: "koosu", hanViet: "", meaning: "Đường chạy (marathon), lộ trình, khóa học", group: "3. Con người, Thi đấu & Phó từ" },
    { id: "jp45-v26", kana: "スタート", kanji: "", romaji: "sutaato", hanViet: "", meaning: "Xuất phát, bắt đầu", group: "3. Con người, Thi đấu & Phó từ" },
    { id: "jp45-v27", kana: "なやみ", kanji: "悩み", romaji: "nayami", hanViet: "NÃO", meaning: "Nỗi trăn trở, điều lo âu phiền muộn", group: "3. Con người, Thi đấu & Phó từ" },
    { id: "jp45-v28", kana: "かいとう", kanji: "回答", romaji: "kaitou", hanViet: "HỒI ĐÁP", meaning: "Câu trả lời, lời giải đáp", group: "3. Con người, Thi đấu & Phó từ" },
    { id: "jp45-v29", kana: "ちゃんと", kanji: "", romaji: "chanto", hanViet: "", meaning: "Đàng hoàng, chỉnh tề, đúng đắn, hẳn hoi", group: "3. Con người, Thi đấu & Phó từ" },
    { id: "jp45-v30", kana: "きゅうに", kanji: "急に", romaji: "kyuu ni", hanViet: "CẤP", meaning: "Đột ngột, gấp, thình lình", group: "3. Con người, Thi đấu & Phó từ" },
    { id: "jp45-v31", kana: "それでも", kanji: "", romaji: "soredemo", hanViet: "", meaning: "Dẫu vậy, tuy nhiên, thế mà vẫn", group: "3. Con người, Thi đấu & Phó từ" },

    { id: "jp45-v32", kana: "たのしみにしています", kanji: "楽しみにしています", romaji: "tanoshimi ni shite imasu", hanViet: "LẠC", meaning: "Rất mong chờ, háo hức chờ đợi", group: "4. Khẩn cấp 119 & Giao tiếp" },
    { id: "jp45-v33", kana: "いじょうです", kanji: "以上です", romaji: "ijou desu", hanViet: "DĨ THƯỢNG", meaning: "Trên đây là tất cả / Xin hết ạ", group: "4. Khẩn cấp 119 & Giao tiếp" },
    { id: "jp45-v34", kana: "ばあい", kanji: "場合", romaji: "baai", hanViet: "TRƯỜNG HỢP", meaning: "Trường hợp, tình huống", group: "4. Khẩn cấp 119 & Giao tiếp" },
    { id: "jp45-v35", kana: "きゅうきゅうしゃ", kanji: "救急車", romaji: "kyuukyuusha", hanViet: "CỨU CẤP XA", meaning: "Xe cứu thương, xe cấp cứu", group: "4. Khẩn cấp 119 & Giao tiếp" },
    { id: "jp45-v36", kana: "しょうぼうしゃ", kanji: "消防車", romaji: "shoubousha", hanViet: "TIÊU PHÒNG XA", meaning: "Xe cứu hỏa", group: "4. Khẩn cấp 119 & Giao tiếp" },
    { id: "jp45-v37", kana: "しょうぼうしょ", kanji: "消防署", romaji: "shoubousho", hanViet: "TIÊU PHÒNG THỰ", meaning: "Trạm cứu hỏa, sở phòng cháy chữa cháy", group: "4. Khẩn cấp 119 & Giao tiếp" },
    { id: "jp45-v38", kana: "おちつきます", kanji: "落ち着きます", romaji: "ochitsukimasu", hanViet: "LẠC TRƯỚC", meaning: "Bình tĩnh lại, trấn tĩnh", group: "4. Khẩn cấp 119 & Giao tiếp" },
    { id: "jp45-v39", kana: "あわてます", kanji: "慌てます", romaji: "awatemasu", hanViet: "HOẢNG", meaning: "Hoảng hốt, luống cuống, vội vàng", group: "4. Khẩn cấp 119 & Giao tiếp" },
    { id: "jp45-v40", kana: "ひじょう", kanji: "非常", romaji: "hijou", hanViet: "PHI THƯỜNG", meaning: "Khẩn cấp, bất thường (非常の場合: trường hợp khẩn cấp)", group: "4. Khẩn cấp 119 & Giao tiếp" }
  ],
  grammar: [
    {
      id: "jp45-g1",
      pattern: "Vる ／ Vた ／ Vない ＋ 場合は、～",
      title: "1. Giả định tình huống với động từ (Trong trường hợp ~)",
      explain: "「場合」(trường hợp) là một danh từ, nên động từ đứng trước nó chia ở thể thông thường (Vる、Vた、Vない). Mệnh đề trước「～場合は」nêu lên một tình huống giả định (thường là sự cố, ngoại lệ ít xảy ra), còn mệnh đề sau chỉ dẫn cách xử lý, ứng phó khi tình huống đó xảy ra.",
      notes: [
        "Khác với ～ば hay ～と, vế sau của「～場合は」KHÔNG bị giới hạn — có thể tự do dùng câu yêu cầu (～てください), lời khuyên (～たほうがいい), nghĩa vụ (～なければなりません), cấm chỉ (～ないでください)...",
        "Chia đúng thời của động từ trước 場合は: hành động sắp làm → Vる場合は (お見舞いに行く場合は); sự cố đã xảy ra xong → Vた場合は (時間に遅れた場合は、事故が起きた場合は); sự việc không xảy ra → Vない場合は (間に合わない場合は)."
      ],
      examples: [
        { jp: "会議に 間に 合わない 場合は、連絡して ください。", reading: "かいぎに まに あわない 場合は、れんらくして ください。", romaji: "Kaigi ni ma ni awanai baai wa, renraku shite kudasai.", vi: "Trong trường hợp không đến kịp cuộc họp thì xin hãy liên lạc." },
        { jp: "時間に 遅れた 場合は、会場に 入れません。", reading: "じかんに おくれた ばあいは、かいじょうに はいれません。", romaji: "Jikan ni okureta baai wa, kaijou ni hairemasen.", vi: "Trong trường hợp đến trễ giờ thì sẽ không được vào hội trường." },
        { jp: "途中で コピーを やめたい 場合は、この ボタンを 押します。", reading: "とちゅうで コピーを やめたい ばあいは、この ボタンを おします。", romaji: "Tochuu de kopii o yametai baai wa, kono botan o oshimasu.", vi: "Trong trường hợp muốn dừng photocopy giữa chừng thì bấm nút này." }
      ]
    },
    {
      id: "jp45-g2",
      pattern: "Aい ／ Aな ＋ な ／ N ＋ の ＋ 場合は、～",
      title: "2. Giả định tình huống với tính từ và danh từ (Trong trường hợp ~)",
      explain: "Vì「場合」là danh từ nên cách nối với tính từ và danh từ tuân theo đúng quy tắc bổ nghĩa danh từ:\n• Tính từ đuôi い: giữ nguyên い + 場合は (調子が悪い場合は).\n• Tính từ đuôi な: giữ「な」+ 場合は (領収書が必要な場合は).\n• Danh từ: thêm trợ từ「の」+ 場合は (火事や地震の場合は、雨の場合は).",
      notes: [
        "Cực kỳ chú ý phân biệt trong trắc nghiệm JLPT N4:「必要な場合は」(tính từ な → dùng な) ≠「病気の場合は / 地震の場合は」(danh từ → bắt buộc dùng の, KHÔNG dùng だ hay な)."
      ],
      examples: [
        { jp: "ファクスの 調子が 悪い 場合は、どうしたら いいですか。", reading: "ファクスの ちょうしが わるい ばあいは、どうしたら いいですか。", romaji: "Fakusu no choushi ga warui baai wa, dou shitara ii desu ka.", vi: "Trong trường hợp máy fax bị trục trặc thì tôi nên làm thế nào?" },
        { jp: "領収書が 必要な 場合は、係に 言って ください。", reading: "りょうしゅうしょが ひつような ばあいは、かかりに いって ください。", romaji: "Ryoushuusho ga hitsuyou na baai wa, kakari ni itte kudasai.", vi: "Trong trường hợp cần hóa đơn thì hãy báo với nhân viên phụ trách." },
        { jp: "火事や 地震の 場合は、エレベーターを 使わないで ください。", reading: "かじや じしんの ばあいは、エレベーターを つかわないで ください。", romaji: "Kaji ya jishin no baai wa, erebeetaa o tsukawanaide kudasai.", vi: "Trong trường hợp hỏa hoạn hay động đất, tuyệt đối không sử dụng thang máy." }
      ]
    },
    {
      id: "jp45-g3",
      pattern: "V ／ Aい ／ Aな＋な ／ N＋な ＋ のに、～",
      title: "3. Nghịch đảo trái kỳ vọng kèm cảm xúc bất mãn, tiếc nuối, ngạc nhiên (Thế mà / Vậy mà...)",
      explain: "Mẫu「～のに」dùng khi kết quả ở mệnh đề 2 xảy ra trái ngược hoàn toàn với điều lẽ ra phải thế theo mệnh đề 1, mang đậm cảm xúc chủ quan của người nói như bất mãn, trách móc, tiếc nuối hoặc ngạc nhiên.\nCách chia trước のに: Động từ & Tính từ い ở thể thông thường; riêng Tính từ な và Danh từ ở hiện tại khẳng định phải đổi「だ」thành「な」+ のに (日曜日なのに、静かなのに).",
      notes: [
        "Quy tắc vàng: Danh từ + なのに (日曜日なのに = Hôm nay là Chủ Nhật thế mà...; 25歳なのに = Đã 25 tuổi rồi vậy mà...), tuyệt đối KHÔNG dùng だのに!"
      ],
      examples: [
        { jp: "約束を したのに、彼女は 来ませんでした。", reading: "やくそくを したのに、かのじょは きませんでした。", romaji: "Yakusoku o shita noni, kanojo wa kimasendeshita.", vi: "Đã hẹn ước rồi thế mà cô ấy lại không đến." },
        { jp: "今日は 日曜日なのに、働かなければ なりません。", reading: "きょうは にちようびなのに、はたらかなければ なりません。", romaji: "Kyou wa nichiyoubi na noni, hatarakanakereba narimasen.", vi: "Hôm nay là Chủ Nhật vậy mà tôi vẫn phải đi làm." },
        { jp: "目覚まし時計を セットしたのに、今朝 鳴りませんでした。", reading: "めざましどけいを セットしたのに、けさ なりませんでした。", romaji: "Mezamashidokei o setto shita noni, kesa narimasendeshita.", vi: "Tôi đã hẹn giờ đồng hồ báo thức rồi thế mà sáng nay nó lại không kêu." }
      ]
    },
    {
      id: "jp45-g4",
      pattern: "Phân biệt ～のに với ～が・～ても・～ので",
      title: "4. Điều kiện sử dụng「～のに」& Kết hợp chuỗi「～のに、～ので」",
      explain: "1) So với「～ても」: Vế trước「～のに」bắt buộc phải là SỰ THẬT thực tế (đã/đang xảy ra hoặc lịch trình chắc chắn), không dùng cho giả định tương lai (không nói 明日雨が降るのに行きますか → phải dùng 降っても).\n2) So với「～が」:「～が」chỉ nối 2 vế đối lập trung tính khách quan (部屋は狭いですが、きれいです) và dùng được với câu khuyên nhủ/nhờ vả (難しいですが、頑張ってください), trong khi「～のに」chỉ dùng khi có sự bất mãn/ngạc nhiên, không dùng để cổ vũ hay nhờ vả ở vế sau.\n3) Kết hợp với「～ので」: Ta thường gặp câu 3 vế「A のに、B ので、C」(Mặc dù A thế mà vì B nên đành chịu kết quả C).",
      notes: [
        "Ví dụ mẫu câu 3 vế kinh điển của Bài 45: 先月買ったのに、保証書をなくしたので、無料で修理してもらえませんでした (Mới mua tháng trước thế mà vì làm mất giấy bảo hành nên không được sửa miễn phí)."
      ],
      examples: [
        { jp: "雨が 降って いるのに、彼は 釣りに 行きました。", reading: "あめが ふって いるのに、かれは つりに いきました。", romaji: "Ame ga futte iru noni, kare wa tsuri ni ikimashita.", vi: "Trời đang mưa rành rành thế mà anh ấy vẫn đi câu cá." },
        { jp: "この 店は 狭くて 汚いのに、おいしいので、いつも 混んで います。", reading: "この みせは せまくて きたないのに、おいしいので、いつも こんで います。", romaji: "Kono mise wa semakute kitanai noni, oishii node, itsumo konde imasu.", vi: "Quán này vừa chật vừa cũ thế mà vì đồ ăn ngon nên lúc nào cũng đông khách." }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 45: Cách gọi cấp cứu 119 bình tĩnh khi khẩn cấp (119番に電話をかける)",
    context: "Buổi hướng dẫn kỹ năng sống tại Nhật: Nhân viên trạm cứu hỏa (消防署の人) giải thích cho lưu học sinh Hoa cách gọi số khẩn cấp 119.",
    contextVi: "Buổi hướng dẫn kỹ năng sống tại Nhật: Nhân viên trạm cứu hỏa (消防署の人) giải thích cho lưu học sinh Hoa cách gọi số khẩn cấp 119.",
    lines: [
      {
        speaker: "ホア",
        jp: "すみません。日本で 急に 病気に なったり、けがを したり した 場合は、何番に 電話を かけますか。",
        reading: "すみません。にほんで きゅうに びょうきに なったり、けがを したり した ばあいは、なんばんに でんわを かけますか。",
        romaji: "Sumimasen. Nihon de kyuu ni byouki ni nattari, kega o shitari shita baai wa, nanban ni denwa o kakemasu ka.",
        vi: "Xin lỗi anh. Ở Nhật, trong trường hợp đột nhiên bị bệnh hoặc bị thương nặng thì phải gọi điện đến số mấy ạ?"
      },
      {
        speaker: "消防署の人",
        jp: "すぐ 119番に かけて ください。病気の 場合は 救急車、火事の 場合は 消防車を 呼びます。",
        reading: "すぐ ひゃくじゅうきゅうばんに かけて ください。びょうきの ばあいは きゅうきゅうしゃ、かじの ばあいは しょうぼうしゃを よびます。",
        romaji: "Sugu hyakujuukyuuban ni kakete kudasai. Byouki no baai wa kyuukyuusha, kaji no baai wa shoubousha o yobimasu.",
        vi: "Hãy gọi ngay tới số 119 nhé. Trường hợp bệnh tật/chấn thương thì gọi xe cứu thương, còn trường hợp hỏa hoạn thì gọi xe cứu hỏa."
      },
      {
        speaker: "ホア",
        jp: "でも、私の 日本語は まだ 下手ですから、非常の 場合に ちゃんと 話せるか どうか 心配です。",
        reading: "でも、わたしの にほんごは まだ へたですから、ひじょうの ばあいに ちゃんと はなせるか どうか しんぱいです。",
        romaji: "Demo, watashi no Nihongo wa mada heta desu kara, hijou no baai ni chanto hanaseru ka douka shinpai desu.",
        vi: "Nhưng tiếng Nhật của em vẫn còn kém nên em lo không biết trong trường hợp khẩn cấp có nói rõ ràng được không."
      },
      {
        speaker: "消防署の人",
        jp: "日本人も 慌てて いるので、電話を したのに、うまく 住所を 言えない 場合が よく あるんですよ。",
        reading: "にほんじんも あわてて いるので、でんわを したのに、うまく じゅうしょを いえない ばあいが よく あるんですよ。",
        romaji: "Nihonjin mo awatete iru node, denwa o shita noni, umaku juusho o ienai baai ga yoku aru n desu yo.",
        vi: "Ngay cả người Nhật vì hoảng hốt nên dù đã gọi điện rồi thế mà không nói trôi chảy nổi địa chỉ cũng xảy ra thường xuyên đấy."
      },
      {
        speaker: "ホア",
        jp: "そうなんですか。そういう 場合は、どうすれば いいでしょうか。",
        reading: "そうなんですか。そういう ばあいは、どうすれば いいでしょうか。",
        romaji: "Sou nan desu ka. Sou iu baai wa, dou sureba ii deshou ka.",
        vi: "Vậy sao ạ! Trong trường hợp như thế thì nên làm thế nào thì tốt ạ?"
      },
      {
        speaker: "消防署の人",
        jp: "電話の そばに 住所と 名前、電話番号を 書いた メモを はって おいて ください。慌てて いても 落ち着いて 読めますよ。",
        reading: "でんわの そばに じゅうしょと なまえ、でんわばんごうを かいた メモを はって おいて ください。あわてて いても おちついて よめますよ。",
        romaji: "Denwa no soba ni juusho to namae, denwa bangou o kaita memo o hatte oite kudasai. Awatete ite mo ochitsuite yomemasu yo.",
        vi: "Em hãy dán sẵn tờ giấy ghi chú địa chỉ, họ tên và số điện thoại ngay cạnh điện thoại nhé. Dù có luống cuống thì vẫn bình tĩnh đọc theo được."
      }
    ]
  },
  drills: [
    {
      id: "jp45-d1",
      viPrompt: "Trong trường hợp không đến kịp buổi họp, xin hãy liên lạc. (間に合わない場合は)",
      hint: "会議に + 間に合わない場合は、連絡してください",
      jpAnswer: "会議に間に合わない場合は、連絡してください。",
      readingAnswer: "かいぎにまにあわないばあいは、れんらくしてください。",
      romajiAnswer: "Kaigi ni ma ni awanai baai wa, renraku shite kudasai.",
      acceptedAnswers: [
        "会議に間に合わない場合は、連絡してください",
        "会議に間に合わない場合は連絡してください",
        "かいぎにまにあわないばあいは、れんらくしてください",
        "かいぎにまにあわないばあいはれんらくしてください",
        "kaigi ni ma ni awanai baai wa, renraku shite kudasai",
        "kaigi ni ma ni awanai baai wa renraku shite kudasai"
      ],
      explain: "Động từ phủ định thể thông thường「間に合わない」+「場合は」chỉ dẫn cách xử lý nếu không kịp giờ họp."
    },
    {
      id: "jp45-d2",
      viPrompt: "Trong trường hợp cần hóa đơn thì hãy nói với người phụ trách. (領収書が必要な場合は)",
      hint: "領収書が必要な場合は、係に言ってください",
      jpAnswer: "領収書が必要な場合は、係に言ってください。",
      readingAnswer: "りょうしゅうしょがひつようなばあいは、かかりにいってください。",
      romajiAnswer: "Ryoushuusho ga hitsuyou na baai wa, kakari ni itte kudasai.",
      acceptedAnswers: [
        "領収書が必要な場合は、係に言ってください",
        "領収書が必要な場合は係に言ってください",
        "りょうしゅうしょがひつようなばあいは、かかりにいってください",
        "りょうしゅうしょがひつようなばあいはかかりにいってください",
        "ryoushuusho ga hitsuyou na baai wa, kakari ni itte kudasai"
      ],
      explain: "Tính từ đuôi な「必要」giữ nguyên「な」trước danh từ「場合は」."
    },
    {
      id: "jp45-d3",
      viPrompt: "Trong trường hợp động đất thì xin hãy tắt lửa ngay lập tức. (地震の場合は)",
      hint: "地震の場合は、すぐ火を消してください",
      jpAnswer: "地震の場合は、すぐ火を消してください。",
      readingAnswer: "じしんのばあいは、すぐひをけしてください。",
      romajiAnswer: "Jishin no baai wa, sugu hi o keshite kudasai.",
      acceptedAnswers: [
        "地震の場合は、すぐ火を消してください",
        "地震の場合はすぐ火を消してください",
        "じしんのばあいは、すぐひをけしてください",
        "じしんのばあいはすぐひをけしてください",
        "jishin no baai wa, sugu hi o keshite kudasai"
      ],
      explain: "Danh từ「地震」nối với「場合は」bằng trợ từ「の」:「地震の場合は」."
    },
    {
      id: "jp45-d4",
      viPrompt: "Hôm nay là Chủ Nhật vậy mà tôi vẫn phải làm việc. (日曜日なのに)",
      hint: "今日は日曜日なのに、働かなければなりません",
      jpAnswer: "今日は日曜日なのに、働かなければなりません。",
      readingAnswer: "きょうはにちようびなのに、はたらかなければなりません。",
      romajiAnswer: "Kyou wa nichiyoubi na noni, hatarakanakereba narimasen.",
      acceptedAnswers: [
        "今日は日曜日なのに、働かなければなりません",
        "今日は日曜日なのに働かなければなりません",
        "きょうはにちようびなのに、はたらかなければなりません",
        "きょうはにちようびなのにはたらかなければなりません",
        "kyou wa nichiyoubi na noni, hatarakanakereba narimasen"
      ],
      explain: "Danh từ「日曜日」đứng trước「のに」phải thêm「な」→「日曜日なのに」để bày tỏ sự bất mãn khi Chủ Nhật vẫn phải đi làm."
    },
    {
      id: "jp45-d5",
      viPrompt: "Đã hứa rồi thế mà tại sao bạn lại không đến? (約束をしたのに)",
      hint: "約束をしたのに、どうして来なかったんですか",
      jpAnswer: "約束をしたのに、どうして来なかったんですか。",
      readingAnswer: "やくそくをしたのに、どうしてこなかったんですか。",
      romajiAnswer: "Yakusoku o shita noni, doushite konakatta n desu ka.",
      acceptedAnswers: [
        "約束をしたのに、どうして来なかったんですか",
        "約束をしたのにどうして来なかったんですか",
        "約束したのに、どうして来なかったんですか",
        "やくそくをしたのに、どうしてこなかったんですか",
        "やくそくしたのに、どうしてこなかったんですか",
        "yakusoku o shita noni, doushite konakatta n desu ka"
      ],
      explain: "Động từ quá khứ thể ngắn「約束をした」+「のに」diễn tả sự trách móc khi đối phương không giữ lời hẹn."
    }
  ],
  quiz: [
    {
      id: "jp45-q1",
      q: "Câu 1: これは パソコンの（ ＿ ）です。なくさないで ください。",
      options: ["A. ほけんしょう", "B. りょうしゅうしょ", "C. ほしょうしょ", "D. あんないしょ"],
      correct: 2,
      explain: "Khi mua máy tính cần giữ kỹ giấy bảo hành「保証書」(ほしょうしょ) để được sửa miễn phí khi hỏng."
    },
    {
      id: "jp45-q2",
      q: "Câu 2: 旅行に 行けなくなったので、ホテルの 予約を（ ＿ ）。",
      options: ["A. 中止です", "B. キャンセルします", "C. 呼びます", "D. セットします"],
      correct: 1,
      explain: "Hủy đặt phòng khách sạn dùng cụm「ホテルの予約をキャンセルします」."
    },
    {
      id: "jp45-q3",
      q: "Câu 3: 交通事故が（ ＿ ）場合は、すぐ 警察や 救急車に 連絡します。",
      options: ["A. 起きる", "B. 起きない", "C. 起きて", "D. 起きた"],
      correct: 3,
      explain: "Liên lạc cảnh sát sau khi tai nạn đã xảy ra nên dùng thể quá khứ thông thường「起きた場合は」."
    },
    {
      id: "jp45-q4",
      q: "Câu 4: ベトナムで お見舞いに（ ＿ ）場合は、どんな 手土産が いいですか。",
      options: ["A. 行く", "B. 行って", "C. 行こう", "D. 行かない"],
      correct: 0,
      explain: "Khi chuẩn bị đi thăm người ốm nên dùng động từ thể từ điển trước 場合は:「お見舞いに行く場合は」."
    },
    {
      id: "jp45-q5",
      q: "Câu 5: （ ＿ ）場合は、無理を しないで、学校へ 来なくても いいです。",
      options: ["A. 病気", "B. 病気の", "C. 病気な", "D. 病気だ"],
      correct: 1,
      explain: "「病気」là danh từ nên khi nối với danh từ 場合は phải thêm trợ từ「の」:「病気の場合は」."
    },
    {
      id: "jp45-q6",
      q: "Câu 6: 日曜日（ ＿ ）休まないで、働いて いるんですか。",
      options: ["A. だのに", "B. ので", "C. なのに", "D. で"],
      correct: 2,
      explain: "Danh từ「日曜日」+「なのに」diễn tả sự ngạc nhiên trước việc trái thông lệ (Chủ Nhật thế mà không nghỉ vẫn làm việc)."
    },
    {
      id: "jp45-q7",
      q: "Câu 7: なかなか 熱が（ ＿ ）場合は、この 薬を 飲んで ください。",
      options: ["A. 上がらない", "B. 上がる", "C. 下がる", "D. 下がらない"],
      correct: 3,
      explain: "Trong trường hợp mãi mà cơn sốt không hạ xuống (熱が下がらない場合は) thì hãy uống thuốc này."
    },
    {
      id: "jp45-q8",
      q: "Câu 8: 試験の 問題は 易しかった（ ＿ ）、あまり うまく できませんでした。",
      options: ["A. ので", "B. のが", "C. のに", "D. のを"],
      correct: 2,
      explain: "Đề thi dễ thế mà lại không làm tốt được — hai vế nghịch đảo kèm sự tiếc nuối nên chọn「のに」."
    },
    {
      id: "jp45-q9",
      q: "Câu 9: もうすぐ 4月（ ＿ ）、まだ 寒くて 桜が 咲いて いません。",
      options: ["A. なのに", "B. ので", "C. ですから", "D. だから"],
      correct: 0,
      explain: "Danh từ「4月」+「なのに」: Sắp sang tháng 4 đến nơi rồi thế mà trời vẫn lạnh và hoa anh đào chưa nở."
    },
    {
      id: "jp45-q10",
      q: "Câu 10: （ ＿ ）場合は、すぐ 火を 消して ください。",
      options: ["A. じしん", "B. じしんで", "C. じしんの", "D. じしんだ"],
      correct: 2,
      explain: "Danh từ「じしん（地震）」kết hợp với「場合は」qua trợ từ「の」:「じしんの場合は」."
    }
  ]
});
