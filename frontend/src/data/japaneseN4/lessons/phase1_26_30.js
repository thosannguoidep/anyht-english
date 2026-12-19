// Dũng Mori × Minna no Nihongo II — JLPT N4 Curriculum — Phase 1 (Lessons 26 – 30)
// 100% faithful to "Giáo trình N4 Dũng Mori & Minna no Nihongo II" (Từ vựng • Ngữ pháp • Đọc hiểu & Hội thoại • Luyện dịch mẫu câu • Đề kiểm tra tổng hợp)

window.registerJpN4Lesson({
  lesson: 26,
  phaseId: "jp4_p1",
  title: "Bài 26: Giải thích lý do & Nhờ vả lịch sự (～んです・～ていただけませんか)",
  summary: "① Thể thông thường + んです（んですか・んですが） • ② Vていただけませんか • ③ Từ để hỏi + Vたらいいですか • ④ N は [好き／嫌い／上手／下手] です・あります",
  videos: [
    "2. Ngữ pháp - Google Drive.mp4",
    "3. giới thiệu 185 bộ thủ chữ hán cơ bản trong tiếng nhật.mp4",
    "4. Nghe hiểu - Google Drive.mp4",
    "4. Từ vựng.mp4",
    "5. Đọc hiểu - Google Drive.mp4",
    "7. Hội thoại.mp4",
    "videoplayback.mp4"
  ],
  vocab: [
    { id: "jp26-v1", kana: "みます", kanji: "見ます", romaji: "mimasu", hanViet: "KIẾN", meaning: "Xem, nhìn, kiểm tra", group: "1. Động từ" },
    { id: "jp26-v2", kana: "みます", kanji: "診ます", romaji: "mimasu", hanViet: "CHẨN", meaning: "Khám bệnh, chẩn đoán", group: "1. Động từ" },
    { id: "jp26-v3", kana: "さがします", kanji: "捜します", romaji: "sagashimasu", hanViet: "SƯU", meaning: "Tìm, tìm kiếm (đồ vật bị thất lạc, đánh mất)", group: "1. Động từ" },
    { id: "jp26-v4", kana: "さがします", kanji: "探します", romaji: "sagashimasu", hanViet: "THÁM", meaning: "Tìm, tìm kiếm (công việc, nhà trọ, người...)", group: "1. Động từ" },
    { id: "jp26-v5", kana: "おくれます", kanji: "遅れます", romaji: "okuremasu", hanViet: "TRÌ", meaning: "Trễ, muộn (giờ hẹn, chuyến tàu: 時間に遅れます)", group: "1. Động từ" },
    { id: "jp26-v6", kana: "まにあいます", kanji: "間に合います", romaji: "maniaimasu", hanViet: "GIAN HỢP", meaning: "Kịp giờ (cuộc họp, chuyến tàu: 会議に間に合います)", group: "1. Động từ" },
    { id: "jp26-v7", kana: "やります", kanji: "", romaji: "yarimasu", hanViet: "", meaning: "Làm (bài tập, công việc: 宿題をやります)", group: "1. Động từ" },
    { id: "jp26-v8", kana: "ひろいます", kanji: "拾います", romaji: "hiroimasu", hanViet: "THẬP", meaning: "Nhặt, lượm (nhặt rác: ごみを拾います)", group: "1. Động từ" },
    { id: "jp26-v9", kana: "れんらくします", kanji: "連絡します", romaji: "renraku shimasu", hanViet: "LIÊN LẠC", meaning: "Liên lạc, báo tin (学校に連絡します)", group: "1. Động từ" },
    { id: "jp26-v10", kana: "かたづきます", kanji: "片付きます", romaji: "katazukimasu", hanViet: "PHIẾN PHÓ", meaning: "Được dọn dẹp gọn gàng, ngăn nắp (đồ đạc, phòng ốc)", group: "1. Động từ" },
    { id: "jp26-v11", kana: "だします", kanji: "出します", romaji: "dashimasu", hanViet: "XUẤT", meaning: "Đổ, mang ra (đổ rác: ごみを出します)", group: "1. Động từ" },
    { id: "jp26-v12", kana: "ちがいます", kanji: "違います", romaji: "chigaimasu", hanViet: "VI", meaning: "Khác, sai, không phải", group: "1. Động từ" },

    { id: "jp26-v13", kana: "うんどうかい", kanji: "運動会", romaji: "undoukai", hanViet: "VẬN ĐỘNG HỘI", meaning: "Hội thi thể thao, đại hội thể thao", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v14", kana: "ぼんおどり", kanji: "盆踊り", romaji: "bon'odori", hanViet: "BỒN VŨ", meaning: "Điệu múa lễ hội Obon truyền thống", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v15", kana: "フリーマーケット", kanji: "", romaji: "furii maaketto", hanViet: "", meaning: "Chợ đồ cũ, chợ trời", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v16", kana: "ばしょ", kanji: "場所", romaji: "basho", hanViet: "TRƯỜNG SỞ", meaning: "Nơi chốn, địa điểm", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v17", kana: "ボランティア", kanji: "", romaji: "borantia", hanViet: "", meaning: "Hoạt động tình nguyện, tình nguyện viên", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v18", kana: "さいふ", kanji: "財布", romaji: "saifu", hanViet: "TÀI BỐ", meaning: "Cái ví", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v19", kana: "ごみ", kanji: "", romaji: "gomi", hanViet: "", meaning: "Rác", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v20", kana: "もえるごみ", kanji: "燃えるごみ", romaji: "moeru gomi", hanViet: "NHIÊN", meaning: "Rác cháy được", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v21", kana: "おきば", kanji: "置き場", romaji: "okiba", hanViet: "TRÍ TRƯỜNG", meaning: "Chỗ để, nơi tập kết (ごみ置き場: nơi để rác)", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v22", kana: "よこ", kanji: "横", romaji: "yoko", hanViet: "HOÀNH", meaning: "Bên cạnh, chiều ngang", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v23", kana: "びん", kanji: "瓶", romaji: "bin", hanViet: "BÌNH", meaning: "Cái chai, lọ thủy tinh", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v24", kana: "かん", kanji: "缶", romaji: "kan", hanViet: "PHẪU", meaning: "Cái lon, hộp kim loại", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v25", kana: "こっかいぎじどう", kanji: "国会議事堂", romaji: "kokkai gijidou", hanViet: "QUỐC HỘI NGHỊ SỰ ĐƯỜNG", meaning: "Tòa nhà Quốc hội Nhật Bản", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v26", kana: "へいじつ", kanji: "平日", romaji: "heijitsu", hanViet: "BÌNH NHẬT", meaning: "Ngày thường (các ngày làm việc trong tuần)", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v27", kana: "おおさかべん", kanji: "大阪弁", romaji: "Oosaka-ben", hanViet: "ĐẠI PHẢN BIỆN", meaning: "Tiếng địa phương vùng Osaka", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v28", kana: "ほうげん", kanji: "方言", romaji: "hougen", hanViet: "PHƯƠNG NGÔN", meaning: "Phương ngữ, tiếng địa phương", group: "2. Sự kiện, Địa điểm & Đời sống" },
    { id: "jp26-v29", kana: "ガスがいしゃ", kanji: "ガス会社", romaji: "gasu-gaisha", hanViet: "HỘI XÃ", meaning: "Công ty cung cấp khí ga", group: "2. Sự kiện, Địa điểm & Đời sống" },

    { id: "jp26-v30", kana: "うちゅう", kanji: "宇宙", romaji: "uchuu", hanViet: "VŨ TRỤ", meaning: "Vũ trụ", group: "3. Chủ đề Vũ trụ & Đọc hiểu" },
    { id: "jp26-v31", kana: "うちゅうせん", kanji: "宇宙船", romaji: "uchuusen", hanViet: "VŨ TRỤ THUYỀN", meaning: "Tàu vũ trụ", group: "3. Chủ đề Vũ trụ & Đọc hiểu" },
    { id: "jp26-v32", kana: "うちゅうひこうし", kanji: "宇宙飛行士", romaji: "uchuu hikoushi", hanViet: "VŨ TRỤ PHI HÀNH SĨ", meaning: "Phi hành gia, nhà du hành vũ trụ", group: "3. Chủ đề Vũ trụ & Đọc hiểu" },
    { id: "jp26-v33", kana: "うちゅうステーション", kanji: "宇宙ステーション", romaji: "uchuu suteeshon", hanViet: "VŨ TRỤ", meaning: "Trạm vũ trụ", group: "3. Chủ đề Vũ trụ & Đọc hiểu" },
    { id: "jp26-v34", kana: "じゅうりょく", kanji: "重力", romaji: "juuryoku", hanViet: "TRỌNG LỰC", meaning: "Trọng lực", group: "3. Chủ đề Vũ trụ & Đọc hiểu" },

    { id: "jp26-v35", kana: "きぶんがいい", kanji: "気分がいい", romaji: "kibun ga ii", hanViet: "KHÍ PHÂN", meaning: "Tâm trạng sảng khoái, trong người khỏe khoắn dễ chịu", group: "4. Cảm xúc, Phó từ & Giao tiếp" },
    { id: "jp26-v36", kana: "きぶんがわるい", kanji: "気分が悪い", romaji: "kibun ga warui", hanViet: "KHÍ PHÂN ÁC", meaning: "Khó chịu trong người, buồn nôn, tâm trạng không tốt", group: "4. Cảm xúc, Phó từ & Giao tiếp" },
    { id: "jp26-v37", kana: "こわい", kanji: "怖い", romaji: "kowai", hanViet: "PHỐ", meaning: "Sợ, đáng sợ", group: "4. Cảm xúc, Phó từ & Giao tiếp" },
    { id: "jp26-v38", kana: "こんど", kanji: "今度", romaji: "kondo", hanViet: "KIM ĐỘ", meaning: "Lần tới, dịp tới, lần này", group: "4. Cảm xúc, Phó từ & Giao tiếp" },
    { id: "jp26-v39", kana: "ずいぶん", kanji: "", romaji: "zuibun", hanViet: "", meaning: "Khá là, tương đối, rất", group: "4. Cảm xúc, Phó từ & Giao tiếp" },
    { id: "jp26-v40", kana: "ちょくせつ", kanji: "直接", romaji: "chokusetsu", hanViet: "TRỰC TIẾP", meaning: "Trực tiếp", group: "4. Cảm xúc, Phó từ & Giao tiếp" },
    { id: "jp26-v41", kana: "いつでも", kanji: "", romaji: "itsudemo", hanViet: "", meaning: "Bất cứ lúc nào, lúc nào cũng", group: "4. Cảm xúc, Phó từ & Giao tiếp" },
    { id: "jp26-v42", kana: "どこでも", kanji: "", romaji: "dokodemo", hanViet: "", meaning: "Bất cứ nơi đâu, ở đâu cũng", group: "4. Cảm xúc, Phó từ & Giao tiếp" },
    { id: "jp26-v43", kana: "だれでも", kanji: "", romaji: "daredemo", hanViet: "", meaning: "Bất cứ ai, ai cũng", group: "4. Cảm xúc, Phó từ & Giao tiếp" },
    { id: "jp26-v44", kana: "なんでも", kanji: "", romaji: "nandemo", hanViet: "", meaning: "Bất cứ cái gì, cái gì cũng", group: "4. Cảm xúc, Phó từ & Giao tiếp" },
    { id: "jp26-v45", kana: "こんな～／そんな～／あんな～", kanji: "", romaji: "konna / sonna / anna", hanViet: "", meaning: "Như thế này / Như thế đó / Như thế kia (đi trước danh từ)", group: "4. Cảm xúc, Phó từ & Giao tiếp" },
    { id: "jp26-v46", kana: "～さま", kanji: "～様", romaji: "-sama", hanViet: "DẠNG", meaning: "Ngài, vị, quý khách ~ (cách gọi tôn kính hơn ～さん)", group: "4. Cảm xúc, Phó từ & Giao tiếp" }
  ],
  grammar: [
    {
      id: "jp26-g1",
      pattern: "Thể thông thường (Vる・Vた・Vない・Aい / Aな・Nな) + んです",
      title: "1. Giải thích nguyên nhân, tình huống & tìm hiểu sự tình (～んです／～んですか)",
      explain: "「～んです」(văn nói) và「～のです」(văn viết) dùng để giải thích lý do, hoàn cảnh thực tế hoặc hỏi xác nhận nguyên nhân của điều mình vừa nhìn/nghe thấy. Lưu ý: Danh từ và Tính từ đuôi な ở hiện tại khẳng định phải đổi「だ」thành「な」trước khi cộng「んです」(ví dụ: 病気なんです、下手なんです).",
      notes: [
        "「どうして + ～んですか」dùng hỏi lý do; câu trả lời dùng「～んです」để giải thích (không thêm から ở cuối).",
        "「どうしたんですか」(Có chuyện gì thế? / Sao thế?) dùng khi thấy đối phương có biểu hiện bất thường.",
        "Không dùng「～んです」khi chỉ trần thuật một sự thật hiển nhiên đơn thuần (ví dụ giới thiệu tên: マイです, không nói マイなんです)."
      ],
      examples: [
        { jp: "どうして遅れたんですか。— バスが来なかったんです。", reading: "どうして おくれたんですか。— バスが こなかったんです。", romaji: "Doushite okureta n desu ka. — Basu ga konakatta n desu.", vi: "Tại sao bạn đến muộn thế? — Tại xe buýt mãi không đến." },
        { jp: "どうしたんですか。— ちょっと気分が悪いんです。", reading: "どうしたんですか。— ちょっと きぶんが わるいんです。", romaji: "Dou shita n desu ka. — Chotto kibun ga warui n desu.", vi: "Bạn làm sao thế? — Tôi cảm thấy hơi khó chịu trong người." },
        { jp: "いつもワープロで手紙を書くんですか。— ええ、私は字が下手なんです。", reading: "いつも ワープロで てがみを かくんですか。— ええ、わたしは じが へたなんです。", romaji: "Itsumo waapuro de tegami o kaku n desu ka. — Ee, watashi wa ji ga heta na n desu.", vi: "Lúc nào anh cũng soạn thư bằng máy chữ à? — Vâng, vì chữ viết tay của tôi xấu lắm." }
      ]
    },
    {
      id: "jp26-g2",
      pattern: "～んですが、…",
      title: "2. Mào đầu lịch sự trước khi nhờ vả, xin lời khuyên hoặc từ chối (～んですが)",
      explain: "Đặt「～んですが」ở vế đầu để trình bày bối cảnh hoặc khó khăn của bản thân một cách mềm mỏng, dè dặt nhằm dẫn dắt người nghe vào lời nhờ vả, câu hỏi xin chỉ dẫn hoặc lời xin phép ở vế sau.",
      notes: [
        "Khi tình huống đã quá rõ ràng với cả hai bên, vế sau có thể được lược bỏ (ví dụ: お風呂の使い方がよくわからないんですが…。).",
        "Thường kết hợp trực tiếp với「～ていただけませんか」hoặc「Từ để hỏi + Vたらいいですか」ở vế sau."
      ],
      examples: [
        { jp: "日本語で手紙を書いたんですが、ちょっと見ていただけませんか。", reading: "にほんごで てがみを かいたんですが、ちょっと みていただけませんか。", romaji: "Nihongo de tegami o kaita n desu ga, chotto mite itadakemasen ka.", vi: "Em vừa viết bức thư bằng tiếng Nhật, anh/chị xem qua giúp em một chút được không ạ?" },
        { jp: "NHKを見学したいんですが、どうしたらいいですか。", reading: "エヌエイチケイを けんがくしたいんですが、どうしたらいいですか。", romaji: "NHK o kengaku shitai n desu ga, dou shitara ii desu ka.", vi: "Tôi muốn đăng ký tham quan đài NHK thì nên làm thế nào ạ?" },
        { jp: "たばこを吸ってもいいですか。— すみません。ここは禁煙なんです。", reading: "たばこを すってもいいですか。— すみません。ここは きんえんなんです。", romaji: "Tabako o sutte mo ii desu ka. — Sumimasen. Koko wa kin'en na n desu.", vi: "Tôi hút thuốc có được không? — Xin lỗi, khu vực này cấm hút thuốc ạ." }
      ]
    },
    {
      id: "jp26-g3",
      pattern: "Vて いただけませんか",
      title: "3. Nhờ vả lịch sự, trang trọng (Anh/chị vui lòng ~ giúp tôi được không ạ?)",
      explain: "Là mẫu câu nhờ vả lịch sự và nhã nhặn hơn nhiều so với「Vてください」. Thường dùng khi nhờ người trên, thầy cô, cấp trên, khách hàng hoặc người chưa thân thiết giúp đỡ một việc gì đó.",
      notes: [
        "Thứ bậc độ lịch sự tăng dần: Vてくれる？ < Vてくれませんか < Vてください < Vていただけませんか.",
        "Tránh dùng「Vてください」với thầy cô/cấp trên vì dễ mang sắc thái mệnh lệnh; hãy đổi sang「Vていただけませんか」."
      ],
      examples: [
        { jp: "先生、この漢字の読み方を教えていただけませんか。", reading: "せんせい、このかんじの よみかたを おしえていただけませんか。", romaji: "Sensei, kono kanji no yomikata o oshiete itadakemasen ka.", vi: "Thầy ơi, thầy có thể chỉ giúp em cách đọc chữ Hán này được không ạ?" },
        { jp: "細かいお金がないんですが、200円貸していただけませんか。", reading: "こまかい おかねが ないんですが、にひゃくえん かしていただけませんか。", romaji: "Komakai okane ga nai n desu ga, nihyaku-en kashite itadakemasen ka.", vi: "Tôi không có sẵn tiền lẻ, anh/chị cho tôi mượn 200 yên được không ạ?" },
        { jp: "この文法をもう少し詳しく説明していただけませんか。", reading: "このぶんぽうを もうすこし くわしく せつめいしていただけませんか。", romaji: "Kono bunpou o mou sukoshi kuwashiku setsumei shite itadakemasen ka.", vi: "Thầy/cô có thể giải thích mẫu ngữ pháp này chi tiết hơn một chút được không ạ?" }
      ]
    },
    {
      id: "jp26-g4",
      pattern: "Từ để hỏi + Vたら いいですか",
      title: "4. Xin lời khuyên, chỉ dẫn (Tôi nên làm ~ ở đâu / khi nào / thế nào?)",
      explain: "Ghép từ để hỏi (どこで、いつ、だれに、何を、どうやって、どう…) với động từ chia thể「～たら」+「いいですか」khi người nói phân vân không biết nên xử lý ra sao và muốn xin lời khuyên hoặc hướng dẫn cụ thể từ người nghe.",
      notes: [
        "Khi đưa ra lời khuyên đáp lại, thường dùng「～たらいいですよ」hoặc nhẹ nhàng hơn là「～たらいいと思います」."
      ],
      examples: [
        { jp: "どこでカメラを買ったらいいですか。— 秋葉原で買ったらいいと思います。", reading: "どこで カメラを かったらいいですか。— あきはばらで かったらいいと おもいます。", romaji: "Doko de kamera o kattara ii desu ka. — Akihabara de kattara ii to omoimasu.", vi: "Tôi nên mua máy ảnh ở đâu thì tốt nhỉ? — Tôi nghĩ bạn nên mua ở Akihabara." },
        { jp: "ファクスの調子が悪いんですが、どこに連絡したらいいですか。", reading: "ファクスの ちょうしが わるいんですが、どこに れんらくしたらいいですか。", romaji: "Fakusu no choushi ga warui n desu ga, doko ni renraku shitara ii desu ka.", vi: "Máy fax đang gặp trục trặc, tôi nên liên hệ tới đâu bây giờ ạ?" },
        { jp: "財布をなくしたんですが、どうしたらいいですか。", reading: "さいふを なくしたんですが、どうしたらいいですか。", romaji: "Saifu o nakushita n desu ga, dou shitara ii desu ka.", vi: "Tôi bị mất ví rồi, bây giờ tôi nên làm thế nào ạ?" }
      ]
    },
    {
      id: "jp26-g5",
      pattern: "N（đối tượng）は [好き／嫌い／上手／下手] です・あります",
      title: "5. Đưa đối tượng của が lên làm chủ đề nhấn mạnh với trợ từ「は」",
      explain: "Các tính từ/động từ vốn đi với trợ từ「が」(như 好き、嫌い、上手、下手、あります) khi muốn đưa đối tượng đó lên làm chủ đề câu hoặc nhấn mạnh sắc thái đối chiếu (nhất là trong câu phủ định giải thích lý do), ta thay「が」bằng「は」.",
      notes: [
        "Thường xuất hiện trong cấu trúc từ chối khéo kèm giải thích:「スポーツはあまり好きじゃないんです」「料理はあまり上手じゃないんです」."
      ],
      examples: [
        { jp: "運動会に参加しますか。— いいえ。スポーツはあまり好きじゃないんです。", reading: "うんどうあいに さんかしますか。— いいえ。スポーツは あまり すきじゃないんです。", romaji: "Undoukai ni sanka shimasu ka. — Iie. Supootsu wa amari suki ja nai n desu.", vi: "Bạn có tham gia hội thao không? — Không, thể thao thì tôi không thích lắm." },
        { jp: "自分で食事を作るんですか。— いいえ、料理はあまり上手じゃないんです。", reading: "じぶんで しょくじを つくるんですか。— いいえ、りょうりは あまり じょうずじゃないんです。", romaji: "Jibun de shokuji o tsukuru n desu ka. — Iie, ryouri wa amari jouzu ja nai n desu.", vi: "Bạn thường tự nấu bữa ăn à? — Không, chuyện nấu nướng thì tôi không khéo lắm." }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 26: Cuộc sống trên Trạm Vũ trụ (宇宙ステーションの生活)",
    context: "Phóng viên trò chuyện với một phi hành gia về sinh hoạt thường ngày đầy thú vị trên Trạm Vũ trụ cách Trái Đất 400km (trích Đọc hiểu Bài 26).",
    contextVi: "Phóng viên trò chuyện với một phi hành gia về sinh hoạt thường ngày đầy thú vị trên Trạm Vũ trụ cách Trái Đất 400km (trích Đọc hiểu Bài 26).",
    lines: [
      {
        speaker: "記者",
        jp: "宇宙ステーションはどこにあるんですか。",
        reading: "うちゅうステーションは どこに あるんですか。",
        romaji: "Uchuu suteeshon wa doko ni aru n desu ka.",
        vi: "Trạm vũ trụ nằm ở đâu vậy ạ?"
      },
      {
        speaker: "飛行士",
        jp: "地球から400キロ上を飛んでいます。90分で1回地球を回っていますから、1日に16回朝と夜が来るんですよ。",
        reading: "ちきゅうから よんひゃくキロうえを とんでいます。きゅうじゅっぷんで いっかい ちきゅうを まわっていますから、いちにちに じゅうろっかい あさと よるが くるんですよ。",
        romaji: "Chikyuu kara yonhyaku-kiro ue o tonde imasu. Kyuujuppun de ikkai chikyuu o mawatte imasu kara, ichinichi ni juurokkai asa to yoru ga kuru n desu yo.",
        vi: "Trạm bay ở độ cao 400km phía trên Trái Đất. Cứ 90 phút lại quay một vòng quanh Trái Đất nên một ngày có tới 16 lần sáng và tối đấy."
      },
      {
        speaker: "記者",
        jp: "どうして宇宙ステーションの中ではいつも「泳いで」いるんですか。",
        reading: "どうして うちゅうステーションの なかでは いつも「およいで」いるんですか。",
        romaji: "Doushite uchuu suteeshon no naka dewa itsumo 'oyoide' iru n desu ka.",
        vi: "Tại sao ở bên trong trạm vũ trụ mọi người lúc nào cũng 'bơi' lơ lửng thế ạ?"
      },
      {
        speaker: "飛行士",
        jp: "宇宙は重力がありませんから、歩くことができないんです。中では普通の服を着ていますよ。",
        reading: "うちゅうは じゅうりょくが ありませんから、あるくことが できないんです。なかでは ふつうの ふくを きていますよ。",
        romaji: "Uchuu wa juuryoku ga arimasen kara, aruku koto ga dekinai n desu. Naka dewa futsuu no fuku o kite imasu yo.",
        vi: "Vì ngoài vũ trụ không có trọng lực nên không thể đi bộ được. Ở bên trong trạm chúng tôi vẫn mặc quần áo bình thường đấy."
      },
      {
        speaker: "記者",
        jp: "服は洗濯するんですか。お風呂やシャワーはどうしているんですか。",
        reading: "ふくは せんたくするんですか。おふろや シャワーは どうしているんですか。",
        romaji: "Fuku wa sentaku suru n desu ka. Ofuro ya shawaa wa dou shite iru n desu ka.",
        vi: "Quần áo có giặt không ạ? Còn tắm bồn hay tắm vòi hoa sen thì làm thế nào ạ?"
      },
      {
        speaker: "飛行士",
        jp: "宇宙では水が大切ですから、洗濯しません。お風呂もシャワーもありませんから、代わりに体をふきます。",
        reading: "うちゅうでは みずが たいせつですから、せんたくしません。おふろも シャワーも ありませんから、かわりに からだを ふきます。",
        romaji: "Uchuu dewa mizu ga taisetsu desu kara, sentaku shimasen. Ofuro mo shawaa mo arimasen kara, kawari ni karada o fukimasu.",
        vi: "Ở ngoài vũ trụ nước rất quý giá nên không giặt đồ. Bồn tắm và vòi sen cũng không có, thay vào đó chúng tôi lau người."
      },
      {
        speaker: "記者",
        jp: "雑誌で読んだんですが、宇宙で生活すると、背が高くなるんですか。",
        reading: "ざっしで よんだんですが、うちゅうで せいかつすると、せが たかくなるんですか。",
        romaji: "Zasshi de yonda n desu ga, uchuu de seikatsu suru to, se ga takaku naru n desu ka.",
        vi: "Tôi có đọc trên tạp chí thấy bảo sống ngoài vũ trụ thì chiều cao sẽ tăng lên có đúng không ạ?"
      },
      {
        speaker: "飛行士",
        jp: "ええ、1センチから7センチぐらい高くなります。でも、地球へ帰ったら、前と同じになりますよ。",
        reading: "ええ、いっセンチから ななセンチぐらい たかくなります。でも、ちきゅうへ かえったら、まえと おなじに なりますよ。",
        romaji: "Ee, issenchi kara nanasenchi gurai takaku narimasu. Demo, chikyuu e kaettara, mae to onaji ni narimasu yo.",
        vi: "Vâng, sẽ cao thêm khoảng từ 1 đến 7 cm. Nhưng khi trở về Trái Đất thì sẽ quay lại như cũ thôi."
      }
    ]
  },
  drills: [
    {
      id: "jp26-d1",
      viPrompt: "Thầy ơi, thầy chỉ giúp em cách đọc chữ Hán này được không ạ? (読み方・教えていただけませんか)",
      hint: "せんせい、このかんじの よみかたを + Vていただけませんか",
      jpAnswer: "先生、この漢字の読み方を教えていただけませんか。",
      readingAnswer: "せんせい、このかんじのよみかたをおしえていただけませんか。",
      romajiAnswer: "Sensei, kono kanji no yomikata o oshiete itadakemasen ka.",
      acceptedAnswers: [
        "先生、この漢字の読み方を教えていただけませんか",
        "せんせい、このかんじのよみかたをおしえていただけませんか",
        "この漢字の読み方を教えていただけませんか",
        "sensei, kono kanji no yomikata o oshiete itadakemasen ka"
      ],
      explain: "Khi nhờ thầy cô hoặc người trên giúp đỡ, dùng mẫu lịch sự「Vていただけませんか」thay cho「Vてください」."
    },
    {
      id: "jp26-d2",
      viPrompt: "Tại sao bạn đến muộn thế? — Tại xe buýt không đến. (遅れたんですか・来なかったんです)",
      hint: "どうして + おくれたんですか。バスが + こなかったんです。",
      jpAnswer: "どうして遅れたんですか。バスが来なかったんです。",
      readingAnswer: "どうしておくれたんですか。バスがこなかったんです。",
      romajiAnswer: "Doushite okureta n desu ka. Basu ga konakatta n desu.",
      acceptedAnswers: [
        "どうして遅れたんですか。バスが来なかったんです",
        "どうしておくれたんですか。バスがこなかったんです",
        "doushite okureta n desu ka. basu ga konakatta n desu",
        "doushite okuretandesuka. basu ga konakattandesu"
      ],
      explain: "Hỏi nguyên nhân trong quá khứ dùng「どうして + Vた + んですか」, câu trả lời giải thích lý do dùng「Vなかった + んです」."
    },
    {
      id: "jp26-d3",
      viPrompt: "Tôi bị mất ví rồi, tôi nên làm thế nào bây giờ? (財布をなくしたんですが)",
      hint: "さいふをなくしたんですが、+ どうしたらいいですか",
      jpAnswer: "財布をなくしたんですが、どうしたらいいですか。",
      readingAnswer: "さいふをなくしたんですが、どうしたらいいですか。",
      romajiAnswer: "Saifu o nakushita n desu ga, dou shitara ii desu ka.",
      acceptedAnswers: [
        "財布をなくしたんですが、どうしたらいいですか",
        "さいふをなくしたんですが、どうしたらいいですか",
        "saifu o nakushita n desu ga, dou shitara ii desu ka"
      ],
      explain: "Mào đầu tình huống khó khăn bằng「～んですが」rồi xin lời khuyên/chỉ dẫn bằng「どうしたらいいですか」."
    },
    {
      id: "jp26-d4",
      viPrompt: "Tôi muốn học tiếng Nhật ở trung tâm nào thì tốt nhỉ? (どこの日本語センターで)",
      hint: "どこのにほんごセンターで + べんきょうしたらいいですか",
      jpAnswer: "どこの日本語センターで勉強したらいいですか。",
      readingAnswer: "どこのにほんごセンターでべんきょうしたらいいですか。",
      romajiAnswer: "Doko no Nihongo sentaa de benkyou shitara ii desu ka.",
      acceptedAnswers: [
        "どこの日本語センターで勉強したらいいですか",
        "どこのにほんごセンターでべんきょうしたらいいですか",
        "doko no nihongo sentaa de benkyou shitara ii desu ka"
      ],
      explain: "Xin lời khuyên chọn địa điểm bằng「Từ để hỏi + Vたらいいですか」(勉強します → 勉強したらいいですか)."
    },
    {
      id: "jp26-d5",
      viPrompt: "Ngày mai tôi chuyển nhà, bạn giúp tôi một tay được không? (引っ越しするんですが・手伝って)",
      hint: "あした ひっこしするんですが、+ てつだっていただけませんか",
      jpAnswer: "明日引っ越しするんですが、手伝っていただけませんか。",
      readingAnswer: "あしたひっこしするんですが、てつだっていただけませんか。",
      romajiAnswer: "Ashita hikkoshi suru n desu ga, tetsudatte itadakemasen ka.",
      acceptedAnswers: [
        "明日引っ越しするんですが、手伝っていただけませんか",
        "あしたひっこしするんですが、てつだっていただけませんか",
        "明日引越しするんですが、手伝っていただけませんか",
        "ashita hikkoshi suru n desu ga, tetsudatte itadakemasen ka"
      ],
      explain: "Kết hợp chuẩn mực「Vる + んですが」(nêu hoàn cảnh) với「Vていただけませんか」(lời nhờ lịch sự)."
    }
  ],
  quiz: [
    {
      id: "jp26-q1",
      q: "Câu 1: シャワーのお湯（ ＿ ）出ません。",
      options: ["A. を", "B. に", "C. が", "D. で"],
      correct: 2,
      explain: "Tự động từ「出ます」(chảy ra) đi với trợ từ「が」để chỉ chủ thể phát sinh hiện tượng: お湯が出ません (nước nóng không chảy ra)."
    },
    {
      id: "jp26-q2",
      q: "Câu 2: A: 何を（ ＿ ）んですか。 — B: ここに置いた新聞がないんです。",
      options: ["A. 捜している", "B. 捜します", "C. 捜した", "D. 捜しない"],
      correct: 0,
      explain: "Trước「んですか」phải là thể thông thường; hỏi về hành động đang diễn ra trước mắt dùng「Vている + んですか」."
    },
    {
      id: "jp26-q3",
      q: "Câu 3: A: どうしてケーキを食べないんですか。 — B: 実はダイエットを（ ＿ ）です。",
      options: ["A. しているから", "B. しましたん", "C. しないん", "D. しているん"],
      correct: 3,
      explain: "Giải thích lý do cho trạng thái hiện tại (đang ăn kiêng) dùng「ダイエットをしているんです」."
    },
    {
      id: "jp26-q4",
      q: "Câu 4: ファクスの調子が悪いんですが、どこに連絡（ ＿ ）ですか。",
      options: ["A. するん", "B. したん", "C. したらいい", "D. してもいい"],
      correct: 2,
      explain: "Mẫu xin chỉ dẫn/lời khuyên:「Từ để hỏi (どこに) + Vたらいいですか」(Tôi nên liên lạc tới đâu?)."
    },
    {
      id: "jp26-q5",
      q: "Câu 5: 細かいお金がないんですが、200円（ ＿ ）いただけませんか。",
      options: ["A. 貸して", "B. 借りて", "C. 貸す", "D. 借りる"],
      correct: 0,
      explain: "Nhờ đối phương cho mình vay/mượn dùng「貸していただけませんか」(Anh/chị cho tôi mượn được không ạ?)."
    },
    {
      id: "jp26-q6",
      q: "Câu 6: A: 自分で食事を作るんですか。 — B: いいえ、料理はあまり上手（ ＿ ）です。",
      options: ["A. くないん", "B. じゃないん", "C. じゃなん", "D. くなん"],
      correct: 1,
      explain: "「上手」là tính từ đuôi な, thể thông thường phủ định là「上手じゃない」+「んです」→「上手じゃないんです」."
    },
    {
      id: "jp26-q7",
      q: "Câu 7: A: 食事に行きませんか。 — B: すみません、今ちょっと気分が（ ＿ ）んです。",
      options: ["A. 悪い", "B. いい", "C. ない", "D. いっぱい"],
      correct: 0,
      explain: "Từ chối lời rủ đi ăn vì trong người đang khó chịu/mệt:「気分が悪いんです」."
    },
    {
      id: "jp26-q8",
      q: "Câu 8: A: いつもワープロで手紙を書くんですか。 — B: ええ、私は字が下手（ ＿ ）んです。",
      options: ["A. だ", "B. も", "C. な", "D. い"],
      correct: 2,
      explain: "Tính từ đuôi な ở khẳng định hiện tại khi đi trước「んです」phải đổi「だ」thành「な」:「下手なんです」."
    },
    {
      id: "jp26-q9",
      q: "Câu 9: 渡辺さん、その靴いいですね。私もそんな靴が（ ＿ ）ですが、どこで買ったんですか。",
      options: ["A. ほしん", "B. ほしいん", "C. ほし", "D. 買う"],
      correct: 1,
      explain: "Tính từ đuôi い「ほしい」giữ nguyên「い」cộng trực tiếp với「んですが」→「ほしいんですが」."
    },
    {
      id: "jp26-q10",
      q: "Câu 10: 「大切なものをなくしてしまったことがありますか。」— Cách đọc đúng của từ「大切」là:",
      options: ["A. たいせつ", "B. だいせっつ", "C. だいせいつ", "D. だいせつ"],
      correct: 0,
      explain: "「大切」(ĐẠI THIẾT - quan trọng, quý giá) đọc là「たいせつ」(không có tenten ở chữ た)."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 27,
  phaseId: "jp4_p1",
  title: "Bài 27: Thể khả năng & Nghe nhìn tự nhiên (可能形・見えます・聞こえます)",
  summary: "① Động từ thể khả năng & N が V(khả năng) • ② Phân biệt 見えます／見られます & 聞こえます／聞けます • ③ できます (hoàn thành, có mới) • ④ Trợ từ は (đối chiếu) & も • ⑤ N しか + Phủ định",
  videos: [
    "01. Chữ hán .mp4",
    "02. Ngữ pháp .mp4",
    "04. Đọc hiểu .mp4",
    "05. Nghe hiểu .mp4",
    "Từ vựng 1.mp4",
    "Từ vựng 2.mp4"
  ],
  vocab: [
    { id: "jp27-v1", kana: "かいます", kanji: "飼います", romaji: "kaimasu", hanViet: "TỰ", meaning: "Nuôi (thú cưng, vật nuôi)", group: "1. Động từ" },
    { id: "jp27-v2", kana: "たてます", kanji: "建てます", romaji: "tatemasu", hanViet: "KIẾN", meaning: "Xây, xây dựng (nhà cửa, công trình)", group: "1. Động từ" },
    { id: "jp27-v3", kana: "はしります", kanji: "走ります", romaji: "hashirimasu", hanViet: "TẨU", meaning: "Chạy (chạy trên đường: 道を走ります)", group: "1. Động từ" },
    { id: "jp27-v4", kana: "とります", kanji: "取ります", romaji: "torimasu", hanViet: "THỦ", meaning: "Lấy, xin (xin nghỉ phép: 休みを取ります)", group: "1. Động từ" },
    { id: "jp27-v5", kana: "みえます", kanji: "見えます", romaji: "miemasu", hanViet: "KIẾN", meaning: "Nhìn thấy (hình ảnh tự nhiên lọt vào tầm mắt)", group: "1. Động từ" },
    { id: "jp27-v6", kana: "きこえます", kanji: "聞こえます", romaji: "kikoemasu", hanViet: "VĂN", meaning: "Nghe thấy (âm thanh tự nhiên lọt vào tai)", group: "1. Động từ" },
    { id: "jp27-v7", kana: "できます", kanji: "", romaji: "dekimasu", hanViet: "", meaning: "Được hoàn thành, xây xong, làm xong, có mới", group: "1. Động từ" },
    { id: "jp27-v8", kana: "ひらきます", kanji: "開きます", romaji: "hirakimasu", hanViet: "KHAI", meaning: "Mở, tổ chức (lớp học, hội thảo: 教室を開きます)", group: "1. Động từ" },
    { id: "jp27-v9", kana: "つけます", kanji: "付けます", romaji: "tsukemasu", hanViet: "PHÓ", meaning: "Gắn vào, lắp vào, đeo vào", group: "1. Động từ" },
    { id: "jp27-v10", kana: "とびます", kanji: "飛びます", romaji: "tobimasu", hanViet: "PHI", meaning: "Bay (bay trên bầu trời: 空を飛びます)", group: "1. Động từ" },

    { id: "jp27-v11", kana: "ペット", kanji: "", romaji: "petto", hanViet: "", meaning: "Thú cưng", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v12", kana: "とり", kanji: "鳥", romaji: "tori", hanViet: "ĐIỂU", meaning: "Con chim", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v13", kana: "こえ", kanji: "声", romaji: "koe", hanViet: "THANH", meaning: "Giọng nói, tiếng kêu (người, động vật)", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v14", kana: "なみ", kanji: "波", romaji: "nami", hanViet: "BA", meaning: "Sóng biển", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v15", kana: "はなび", kanji: "花火", romaji: "hanabi", hanViet: "HOA HỎA", meaning: "Pháo hoa", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v16", kana: "けしき", kanji: "景色", romaji: "keshiki", hanViet: "CẢNH SẮC", meaning: "Phong cảnh, cảnh đẹp", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v17", kana: "ひるま", kanji: "昼間", romaji: "hiruma", hanViet: "TRÚ GIAN", meaning: "Ban ngày", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v18", kana: "むかし", kanji: "昔", romaji: "mukashi", hanViet: "TÍCH", meaning: "Ngày xưa, thời xưa", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v19", kana: "どうぐ", kanji: "道具", romaji: "dougu", hanViet: "ĐẠO CỤ", meaning: "Dụng cụ, đồ nghề", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v20", kana: "じどうはんばいき", kanji: "自動販売機", romaji: "jidou hanbaiki", hanViet: "TỰ ĐỘNG PHIẾN MẠI CƠ", meaning: "Máy bán hàng tự động", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v21", kana: "つうしんはんばい", kanji: "通信販売", romaji: "tsuushin hanbai", hanViet: "THÔNG TÍN PHIẾN MẠI", meaning: "Bán hàng qua mạng / qua bưu điện", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v22", kana: "クリーニング", kanji: "", romaji: "kuriiningu", hanViet: "", meaning: "Giặt ủi, giặt khô", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v23", kana: "マンション", kanji: "", romaji: "manshon", hanViet: "", meaning: "Chung cư", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v24", kana: "だいどころ", kanji: "台所", romaji: "daidokoro", hanViet: "ĐÀI SỞ", meaning: "Nhà bếp", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v25", kana: "～きょうしつ", kanji: "～教室", romaji: "-kyoushitsu", hanViet: "GIÁO THẤT", meaning: "Lớp học ~ (ví dụ: 料理教室 = lớp học nấu ăn)", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v26", kana: "パーティールーム", kanji: "", romaji: "paatii ruumu", hanViet: "", meaning: "Phòng tiệc", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v27", kana: "ほんだな", kanji: "本棚", romaji: "hondana", hanViet: "BẢN BẰNG", meaning: "Giá sách, kệ sách", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v28", kana: "にちようだいく", kanji: "日曜大工", romaji: "nichiyou daiku", hanViet: "NHẬT DIỆU ĐẠI CÔNG", meaning: "Thợ mộc Chủ nhật (tự sửa/đóng đồ gỗ tại nhà dịp cuối tuần)", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v29", kana: "いえ", kanji: "家", romaji: "ie", hanViet: "GIA", meaning: "Ngôi nhà", group: "2. Thiên nhiên & Đời sống" },
    { id: "jp27-v30", kana: "そら", kanji: "空", romaji: "sora", hanViet: "KHÔNG", meaning: "Bầu trời", group: "2. Thiên nhiên & Đời sống" },

    { id: "jp27-v31", kana: "ゆめ", kanji: "夢", romaji: "yume", hanViet: "MỘNG", meaning: "Giấc mơ, ước mơ", group: "3. Văn hóa, Truyện tranh & Địa danh" },
    { id: "jp27-v32", kana: "まんが", kanji: "漫画", romaji: "manga", hanViet: "MẠN HỌA", meaning: "Truyện tranh Nhật Bản", group: "3. Văn hóa, Truyện tranh & Địa danh" },
    { id: "jp27-v33", kana: "しゅじんこう", kanji: "主人公", romaji: "shujinkou", hanViet: "CHỦ NHÂN CÔNG", meaning: "Nhân vật chính", group: "3. Văn hóa, Truyện tranh & Địa danh" },
    { id: "jp27-v34", kana: "かたち", kanji: "形", romaji: "katachi", hanViet: "HÌNH", meaning: "Hình dáng, hình dạng", group: "3. Văn hóa, Truyện tranh & Địa danh" },
    { id: "jp27-v35", kana: "ロボット", kanji: "", romaji: "robotto", hanViet: "", meaning: "Người máy, rô-bốt", group: "3. Văn hóa, Truyện tranh & Địa danh" },
    { id: "jp27-v36", kana: "ポケット", kanji: "", romaji: "poketto", hanViet: "", meaning: "Túi (áo, quần)", group: "3. Văn hóa, Truyện tranh & Địa danh" },
    { id: "jp27-v37", kana: "にんじゃ", kanji: "忍者", romaji: "ninja", hanViet: "NHẪN GIẢ", meaning: "Ninja (điệp viên thời xưa ở Nhật)", group: "3. Văn hóa, Truyện tranh & Địa danh" },
    { id: "jp27-v38", kana: "かんさいくうこう", kanji: "関西空港", romaji: "Kansai kuukou", hanViet: "QUAN TÂY KHÔNG CẢNG", meaning: "Sân bay quốc tế Kansai", group: "3. Văn hóa, Truyện tranh & Địa danh" },
    { id: "jp27-v39", kana: "あきはばら", kanji: "秋葉原", romaji: "Akihabara", hanViet: "THU DIỆP NGUYÊN", meaning: "Khu phố điện tử Akihabara ở Tokyo", group: "3. Văn hóa, Truyện tranh & Địa danh" },

    { id: "jp27-v40", kana: "すばらしい", kanji: "素晴らしい", romaji: "subarashii", hanViet: "TỐ TÌNH", meaning: "Tuyệt vời", group: "4. Tính từ, Phó từ & Trợ từ" },
    { id: "jp27-v41", kana: "ふしぎ（な）", kanji: "不思議（な）", romaji: "fushigi (na)", hanViet: "BẤT TƯ NGHỊ", meaning: "Kỳ diệu, thần kỳ, bí ẩn", group: "4. Tính từ, Phó từ & Trợ từ" },
    { id: "jp27-v42", kana: "だいすき（な）", kanji: "大好き（な）", romaji: "daisuki (na)", hanViet: "ĐẠI HẢO", meaning: "Rất thích", group: "4. Tính từ, Phó từ & Trợ từ" },
    { id: "jp27-v43", kana: "じゆうに", kanji: "自由に", romaji: "jiyuu ni", hanViet: "TỰ DO", meaning: "Một cách tự do, thoải mái", group: "4. Tính từ, Phó từ & Trợ từ" },
    { id: "jp27-v44", kana: "じぶん", kanji: "自分", romaji: "jibun", hanViet: "TỰ PHÂN", meaning: "Tự mình, bản thân", group: "4. Tính từ, Phó từ & Trợ từ" },
    { id: "jp27-v45", kana: "しょうらい", kanji: "将来", romaji: "shourai", hanViet: "TƯƠNG LAI", meaning: "Tương lai", group: "4. Tính từ, Phó từ & Trợ từ" },
    { id: "jp27-v46", kana: "いつか", kanji: "", romaji: "itsuka", hanViet: "", meaning: "Một ngày nào đó, lúc nào đó", group: "4. Tính từ, Phó từ & Trợ từ" },
    { id: "jp27-v47", kana: "たとえば", kanji: "例えば", romaji: "tatoeba", hanViet: "LỆ", meaning: "Ví dụ như", group: "4. Tính từ, Phó từ & Trợ từ" },
    { id: "jp27-v48", kana: "～ご", kanji: "～後", romaji: "-go", hanViet: "HẬU", meaning: "Sau ~ (ví dụ: 三日後 = 3 ngày sau)", group: "4. Tính từ, Phó từ & Trợ từ" },
    { id: "jp27-v49", kana: "～しか", kanji: "", romaji: "-shika", hanViet: "", meaning: "Chỉ ~ (luôn đi kèm động từ ở dạng phủ định)", group: "4. Tính từ, Phó từ & Trợ từ" }
  ],
  grammar: [
    {
      id: "jp27-g1",
      pattern: "N が + Động từ thể khả năng（可能形）",
      title: "1. Thể khả năng của động từ — Năng lực & Điều kiện thực hiện",
      explain: "Cách chia: Nhóm I đổi âm hàng「い」trước ます sang hàng「え」(書きます → 書けます); Nhóm II thêm「られ」trước ます (食べます → 食べられます); Nhóm III: 来ます → 来られます (こられます), します → できます. Khi chuyển sang câu khả năng, tân ngữ vốn đi với「を」thường chuyển sang trợ từ「が」(các trợ từ khác như へ、に、で giữ nguyên).",
      notes: [
        "Tất cả động từ sau khi chia sang thể khả năng đều biến đổi như động từ Nhóm II (書ける → 書けない → 書けた).",
        "Các động từ わかります, 知ります, あります, 見えます, 聞こえます KHÔNG chia sang thể khả năng.",
        "Hai ý nghĩa chính: ① Năng lực cá nhân (漢字が読めます) và ② Khả năng/điều kiện tại một địa điểm (この銀行でドルが換えられます)."
      ],
      examples: [
        { jp: "ハイさんは漢字が読めます。", reading: "ハイさんは かんじが よめます。", romaji: "Hai-san wa kanji ga yomemasu.", vi: "Anh Hải có thể đọc được chữ Hán." },
        { jp: "今日は車で来ましたから、お酒が飲めません。", reading: "きょうは くるまで きましたから、おさけが のめません。", romaji: "Kyou wa kuruma de kimashita kara, osake ga nomemasen.", vi: "Hôm nay vì đi ô tô đến nên tôi không uống được rượu." },
        { jp: "去年は忙しかったですから、長い休みが取れませんでした。", reading: "きょねんは いそがしかったですから、ながい やすみが とれませんでした。", romaji: "Kyonen wa isogashikatta desu kara, nagai yasumi ga toremasen deshita.", vi: "Năm ngoái vì bận rộn nên tôi đã không thể xin nghỉ dài ngày được." }
      ]
    },
    {
      id: "jp27-g2",
      pattern: "見えます・聞こえます  ≠  見られます・聞けます",
      title: "2. Phân biệt nghe/nhìn tự nhiên (見えます・聞こえます) và chủ động (見られます・聞けます)",
      explain: "「見えます」(nhìn thấy) và「聞こえます」(nghe thấy) diễn tả cảnh vật hoặc âm thanh tự nhiên lọt vào mắt/tai khi đủ điều kiện khách quan, không phụ thuộc ý chí người nói. Ngược lại,「見られます」và「聞けます」diễn tả việc người nói chủ động muốn xem/nghe và có phương tiện/điều kiện để thực hiện.",
      notes: [
        "Đối tượng nhìn thấy/nghe thấy đứng trước「が」: 富士山が見えます / 波の音が聞こえます."
      ],
      examples: [
        { jp: "新幹線から富士山が見えます。", reading: "しんかんせんから ふじさんが みえます。", romaji: "Shinkansen kara Fujisan ga miemasu.", vi: "Từ tàu Shinkansen có thể nhìn thấy núi Phú Sĩ (tự nhiên lọt vào tầm mắt)." },
        { jp: "新宿で今、黒澤の映画が見られます。", reading: "しんじゅくで いま、くろさわの えいがが みられます。", romaji: "Shinjuku de ima, Kurosawa no eiga ga miraremasu.", vi: "Hiện giờ ở Shinjuku có thể xem được phim của đạo diễn Kurosawa (rạp đang chiếu)." },
        { jp: "ここは静かですから、波の音がよく聞こえます。", reading: "ここは しずかですから、なみの おとが よく きこえます。", romaji: "Koko wa shizuka desu kara, nami no oto ga yoku kikoemasu.", vi: "Vì nơi này yên tĩnh nên nghe rất rõ tiếng sóng biển." }
      ]
    },
    {
      id: "jp27-g3",
      pattern: "N が できます（hoàn thành / xây xong / có mới）",
      title: "3. Nghĩa mở rộng của「できます」— Hoàn thành, ra đời, kết bạn mới",
      explain: "Ngoài nghĩa 'có thể làm được', tự động từ「できます」còn có nghĩa là một công trình được xây xong, một công việc/sửa chữa hoàn tất, bữa ăn đã nấu xong, hoặc có thêm bạn bè/người yêu mới.",
      notes: [
        "Chủ thể mới hình thành hoặc hoàn tất đi với trợ từ「が」(hoặc「は」khi hỏi thời điểm hoàn tất: 時計の修理はいつできますか)."
      ],
      examples: [
        { jp: "駅の前に大きいスーパーができました。", reading: "えきの まえに おおきい スーパーが できました。", romaji: "Eki no mae ni ookii suupaa ga dekimashita.", vi: "Ở trước nhà ga mới có một siêu thị lớn được xây xong." },
        { jp: "時計の修理はいつできますか。— 三日後にできます。", reading: "とけいの しゅうりは いつ できますか。— みっかごに できます。", romaji: "Tokei no shuuri wa itsu dekimasu ka. — Mikkago ni dekimasu.", vi: "Việc sửa đồng hồ bao giờ thì xong ạ? — Sau 3 ngày nữa sẽ xong." },
        { jp: "日本人の友達がたくさんできました。", reading: "にほんじんの ともだちが たくさん できました。", romaji: "Nihonjin no tomodachi ga takusan dekimashita.", vi: "Tôi đã kết thân được với rất nhiều người bạn Nhật." }
      ]
    },
    {
      id: "jp27-g4",
      pattern: "N1 は（＋）が、N2 は（－） / Trợ từ kép では・には・へは・からは",
      title: "4. Trợ từ「は」&「も」nhấn mạnh chủ đề và so sánh đối chiếu",
      explain: "Khi nhấn mạnh hoặc đặt hai đối tượng vào thế tương phản (N1 thì có/được, còn N2 thì không): nếu trợ từ gốc là「が」hoặc「を」thì thay hẳn bằng「は」(hoặc「も」); nếu trợ từ gốc là「で、に、へ、から、まで」thì ghép「は」hoặc「も」ngay sau trợ từ gốc (では、には、へは、からは、でも、にも…).",
      notes: [
        "Riêng trợ từ「へ」khi ghép với「も」có thể giữ hoặc lược bỏ「へ」: アメリカへ行きました。メキシコ（へ）も行きました。"
      ],
      examples: [
        { jp: "ひらがなは書けますが、カタカナは書けません。", reading: "ひらがなは かけますが、カタカナは かけません。", romaji: "Hiragana wa kakemasu ga, katakana wa kakemasen.", vi: "Chữ Hiragana thì tôi viết được, nhưng chữ Katakana thì không viết được." },
        { jp: "私の学校では中国語が習えます。", reading: "わたしの がっこうでは ちゅうごくごが ならえます。", romaji: "Watashi no gakkou dewa Chuugokugo ga naraemasu.", vi: "Ở trường của tôi thì có thể học được tiếng Trung Quốc." },
        { jp: "私の部屋から海が見えます。弟の部屋からも見えます。", reading: "わたしの へやから うみが みえます。おとうとの へやからも みえます。", romaji: "Watashi no heya kara umi ga miemasu. Otouto no heya kara mo miemasu.", vi: "Từ phòng tôi nhìn thấy biển. Từ phòng em trai tôi cũng nhìn thấy." }
      ]
    },
    {
      id: "jp27-g5",
      pattern: "N / Lượng từ + しか + Vません",
      title: "5.「～しか … ません」— Chỉ ~ mà thôi (nhấn mạnh sự ít ỏi)",
      explain: "「しか」luôn đi kèm động từ ở thể PHỦ ĐỊNH để diễn tả ý 'ngoài ~ ra thì không còn gì khác', nhấn mạnh cảm giác ít ỏi, chưa đủ (khác với「だけ + Vます」chỉ nêu giới hạn khách quan trung tính).",
      notes: [
        "「しか」thay thế trực tiếp cho「が」và「を」, nhưng đứng SAU các trợ từ khác (日曜日しか / ここにしか)."
      ],
      examples: [
        { jp: "ローマ字しか書けません。", reading: "ローマじしか かけません。", romaji: "Roomaji shika kakemasen.", vi: "Tôi chỉ viết được mỗi chữ Romaji thôi." },
        { jp: "夜どのくらい勉強しますか。— 30分ぐらいしか勉強しません。", reading: "よる どのくらい べんきょうしますか。— さんじゅっぷんぐらいしか べんきょうしません。", romaji: "Yoru dono kurai benkyou shimasu ka. — Sanjuppun gurai shika benkyou shimasen.", vi: "Buổi tối bạn học khoảng bao lâu? — Tôi chỉ học được có khoảng 30 phút thôi." }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 27: Sự thật thú vị về Ninja (昔の忍者)",
    context: "Bạn Minh và anh Sato trò chuyện khi tham quan ngôi nhà cổ của Ninja tại tỉnh Mie (dựa theo bài Đọc hiểu Bài 27).",
    contextVi: "Bạn Minh và anh Sato trò chuyện khi tham quan ngôi nhà cổ của Ninja tại tỉnh Mie (dựa theo bài Đọc hiểu Bài 27).",
    lines: [
      {
        speaker: "ミン",
        jp: "佐藤さん、映画や漫画の忍者は水の上を歩いたり、空を飛んだりしていますね。本当にできたんですか。",
        reading: "さとうさん、えいがや まんがの にんじゃは みずの うえを あるいたり、そらを とんだり していますね。ほんとうに できたんですか。",
        romaji: "Satou-san, eiga ya manga no ninja wa mizu no ue o aruitari, sora o tondari shite imasu ne. Hontou ni dekita n desu ka.",
        vi: "Anh Sato ơi, Ninja trong phim và truyện tranh hay đi trên mặt nước rồi bay trên bầu trời nhỉ. Ngày xưa họ làm được thật sao?"
      },
      {
        speaker: "佐藤",
        jp: "いや、実際は無理ですよ。でも、厳しい訓練をしましたから、普通の人ができないことができました。",
        reading: "いや、じっさいは むりですよ。でも、きびしい くんれんを しましたから、ふつうの ひとが できない ことが できました。",
        romaji: "Iya, jissai wa muri desu yo. Demo, kibishii kunren o shimashita kara, futsuu no hito ga dekinai koto ga dekimashita.",
        vi: "Không, thực tế thì không thể đâu. Nhưng vì họ khổ luyện rất khắt khe nên làm được nhiều điều người thường không làm nổi."
      },
      {
        speaker: "ミン",
        jp: "例えば、どんなことができたんですか。",
        reading: "たとえば、どんなことが できたんですか。",
        romaji: "Tatoeba, donna koto ga dekita n desu ka.",
        vi: "Ví dụ như họ đã có thể làm được những việc gì thế ạ?"
      },
      {
        speaker: "佐藤",
        jp: "高い壁を登れましたし、目や耳がよかったですから、遠い所がよく見えました。小さい音でもよく聞こえたんですよ。",
        reading: "たかい かべを のぼれましたし、めや みみが よかったですから、とおい ところが よく みえました。ちいさい おとでも よく きこえたんですよ。",
        romaji: "Takai kabe o noboremashita shi, me ya mimi ga yokatta desu kara, tooi tokoro ga yoku miemashita. Chiisai oto demo yoku kikoeta n desu yo.",
        vi: "Họ leo được tường cao, hơn nữa mắt và tai rất thính nên nhìn thấy rõ nơi xa. Dù là tiếng động nhỏ họ cũng nghe thấy rõ đấy."
      },
      {
        speaker: "ミン",
        jp: "すごいですね！あ、この忍者の家には秘密の部屋がありますね。",
        reading: "すごいですね！あ、この にんじゃの いえには ひみつの へやが ありますね。",
        romaji: "Sugoi desu ne! A, kono ninja no ie niwa himitsu no heya ga arimasu ne.",
        vi: "Tuyệt quá nhỉ! Á, trong ngôi nhà Ninja này còn có căn phòng bí mật nữa này."
      },
      {
        speaker: "佐藤",
        jp: "ええ、この小さい秘密の部屋から、隣や下の部屋の中が見られるんです。でも、今はもう忍者には会えませんね。",
        reading: "ええ、この ちいさい ひみつの へやから、となりや したの へやの なかが みられるんです。でも、いまは もう にんじゃには あえませんね。",
        romaji: "Ee, kono chiisai himitsu no heya kara, tonari ya shita no heya no naka ga mirareru n desu. Demo, ima wa mou ninja niwa aemasen ne.",
        vi: "Đúng vậy, từ căn phòng bí mật nhỏ này có thể quan sát được bên trong phòng cạnh và phòng dưới. Tiếc là thời nay không còn gặp được Ninja nữa nhỉ."
      }
    ]
  },
  drills: [
    {
      id: "jp27-d1",
      viPrompt: "Tôi có thể nói được tiếng Nhật, nhưng tiếng Anh thì không nói được. (話せますが・話せません)",
      hint: "にほんごは はなせますが、えいごは + はなせません",
      jpAnswer: "日本語は話せますが、英語は話せません。",
      readingAnswer: "にほんごははなせますが、えいごははなせません。",
      romajiAnswer: "Nihongo wa hanasemasu ga, Eigo wa hanasemasen.",
      acceptedAnswers: [
        "日本語は話せますが、英語は話せません",
        "にほんごははなせますが、えいごははなせません",
        "私は日本語は話せますが、英語は話せません",
        "nihongo wa hanasemasu ga, eigo wa hanasemasen"
      ],
      explain: "Động từ Nhóm I「話します」chia sang thể khả năng là「話せます」; dùng cặp「N1 は … が、N2 は …」để đối chiếu hai ngoại ngữ."
    },
    {
      id: "jp27-d2",
      viPrompt: "Từ cửa sổ tầng 2 có thể nhìn thấy pháo hoa của lễ hội. (お祭りの花火・見えます)",
      hint: "にかいの まどから おまつりの はなびが + みえます",
      jpAnswer: "2階の窓からお祭りの花火が見えます。",
      readingAnswer: "にかいのまどからおまつりのはなびがみえます。",
      romajiAnswer: "Nikai no mado kara omatsuri no hanabi ga miemasu.",
      acceptedAnswers: [
        "2階の窓からお祭りの花火が見えます",
        "二階の窓からお祭りの花火が見えます",
        "にかいのまどからおまつりのはなびがみえます",
        "nikai no mado kara omatsuri no hanabi ga miemasu"
      ],
      explain: "Pháo hoa tự nhiên lọt vào tầm mắt khi nhìn từ cửa sổ nên dùng「花火が見えます」."
    },
    {
      id: "jp27-d3",
      viPrompt: "Ở gần nhà ga mới có một chung cư lớn được xây xong. (大きいマンション・できました)",
      hint: "えきの ちかくに おおきい マンションが + できました",
      jpAnswer: "駅の近くに大きいマンションができました。",
      readingAnswer: "えきのちかくにおおきいマンションができました。",
      romajiAnswer: "Eki no chikaku ni ookii manshon ga dekimashita.",
      acceptedAnswers: [
        "駅の近くに大きいマンションができました",
        "えきのちかくにおおきいマンションができました",
        "eki no chikaku ni ookii manshon ga dekimashita"
      ],
      explain: "Dùng「N が できました」để diễn tả một tòa nhà/cửa hàng mới được hoàn thành."
    },
    {
      id: "jp27-d4",
      viPrompt: "Tôi chỉ viết được mỗi chữ Hiragana thôi. (ひらがなしか)",
      hint: "ひらがなしか + かけません",
      jpAnswer: "ひらがなしか書けません。",
      readingAnswer: "ひらがなしかかけません。",
      romajiAnswer: "Hiragana shika kakemasen.",
      acceptedAnswers: [
        "ひらがなしか書けません",
        "ひらがなしかかけません",
        "私はひらがなしか書けません",
        "hiragana shika kakemasen"
      ],
      explain: "「しか」thay thế cho trợ từ「が」và bắt buộc đi kèm vị ngữ phủ định:「書けません」."
    },
    {
      id: "jp27-d5",
      viPrompt: "Ở chung cư này không thể nuôi thú cưng được. (このマンションでは・飼えません)",
      hint: "このマンションでは ペットが + かえません",
      jpAnswer: "このマンションではペットが飼えません。",
      readingAnswer: "このマンションではペットがかえません。",
      romajiAnswer: "Kono manshon dewa petto ga kaemasen.",
      acceptedAnswers: [
        "このマンションではペットが飼えません",
        "このマンションではペットがかえません",
        "このマンションはペットが飼えません",
        "kono manshon dewa petto ga kaemasen"
      ],
      explain: "Nhấn mạnh phạm vi địa điểm bằng「では」và chia「飼います」(Nhóm I) sang phủ định khả năng「飼えません」."
    }
  ],
  quiz: [
    {
      id: "jp27-q1",
      q: "Câu 1: 今日は車で来ましたから、お酒（ ＿ ）飲めません。",
      options: ["A. を", "B. が", "C. しか", "D. も"],
      correct: 1,
      explain: "Với động từ thể khả năng「飲めません」, đối tượng「お酒」được đánh dấu bằng trợ từ「が」."
    },
    {
      id: "jp27-q2",
      q: "Câu 2: 自分で自転車が修理（ ＿ ）。",
      options: ["A. できます", "B. られます", "C. せます", "D. します"],
      correct: 0,
      explain: "Động từ Nhóm III「N + します」(修理します) chuyển sang thể khả năng là「N が + できます」(修理できます)."
    },
    {
      id: "jp27-q3",
      q: "Câu 3: A: 夜どのくらい勉強しますか。 — B: 30分ぐらい（ ＿ ）勉強しません。",
      options: ["A. だけ", "B. しか", "C. で", "D. を"],
      correct: 1,
      explain: "Cuối câu là phủ định「勉強しません」nên phải dùng「しか」(chỉ học được khoảng 30 phút thôi)."
    },
    {
      id: "jp27-q4",
      q: "Câu 4: A: 木村さんの住所と電話番号がわかりますか。 — B: 住所はわかりますが、電話番号（ ＿ ）わかりません。",
      options: ["A. を", "B. が", "C. は", "D. しか"],
      correct: 2,
      explain: "So sánh đối chiếu hai đối tượng「住所」và「電話番号」dùng cấu trúc「N1 は … が、N2 は …」."
    },
    {
      id: "jp27-q5",
      q: "Câu 5: このマンション（ ＿ ）犬や猫など飼えません。",
      options: ["A. に", "B. が", "C. は", "D. を"],
      correct: 2,
      explain: "Đưa「このマンション」lên làm chủ đề nhấn mạnh của câu phủ định khả năng:「このマンションは（／では）…飼えません」."
    },
    {
      id: "jp27-q6",
      q: "Câu 6: A: 空港まで電車で（ ＿ ）。 — B: ええ、電車で行けます。バスでも行けますよ！",
      options: ["A. 行けますか", "B. 行きますか", "C. 行きませんか", "D. 行ってもいいですか"],
      correct: 0,
      explain: "Câu trả lời xác nhận khả năng đi lại bằng「行けます」nên câu hỏi là「空港まで電車で行けますか」."
    },
    {
      id: "jp27-q7",
      q: "Câu 7: 去年は忙しかったですから、長い休みが（ ＿ ）。",
      options: ["A. 取りません", "B. 取りませんでした", "C. 取れません", "D. 取れませんでした"],
      correct: 3,
      explain: "「去年」(năm ngoái - quá khứ) + không thể xin nghỉ dài ngày:「取ります」→「取れませんでした」."
    },
    {
      id: "jp27-q8",
      q: "Câu 8: ここは波の音がよく（ ＿ ）。",
      options: ["A. 聞けます", "B. 聞こえます", "C. 聞きます", "D. 聞いています"],
      correct: 1,
      explain: "Tiếng sóng biển tự nhiên vọng vào tai ở nơi yên tĩnh/gần biển nên dùng「聞こえます」."
    },
    {
      id: "jp27-q9",
      q: "Câu 9: 天気がいい時、ここから富士山が（ ＿ ）。",
      options: ["A. 見ています", "B. 見たいです", "C. 見られます", "D. 見えます"],
      correct: 3,
      explain: "Khi trời đẹp, núi Phú Sĩ tự nhiên hiện ra trong tầm mắt từ vị trí này nên dùng「見えます」."
    },
    {
      id: "jp27-q10",
      q: "Câu 10: 「私の兄は銀行員です。」— Cách đọc đúng của từ「銀行員」là:",
      options: ["A. ぎんこいん", "B. きんこいん", "C. きんこういん", "D. ぎんこういん"],
      correct: 3,
      explain: "「銀行員」(NGÂN HÀNG VIÊN - nhân viên ngân hàng) có trường âm ở「こう」và biến âm「ぎん」: ぎんこういん."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 28,
  phaseId: "jp4_p1",
  title: "Bài 28: Hành động đồng thời & Liệt kê lý do (～ながら・～し・～ています)",
  summary: "① V1(bỏ ます) ながら、V2 (vừa ~ vừa ~) • ② Vています (thói quen thường nhật) • ③ Thể thông thường + し、～ (liệt kê tính chất & lý do) • ④ Liên từ それに (hơn nữa) & それで (vì thế nên)",
  videos: [
    "01. Chữ hán - Google Drive.mp4",
    "chữ hán.mp4",
    "nghe hiểu.mp4",
    "từ vựng 1.mp4",
    "từ vựng 2.mp4",
    "đọc hiểu.mp4"
  ],
  vocab: [
    { id: "jp28-v1", kana: "うれます", kanji: "売れます", romaji: "uremasu", hanViet: "MẠI", meaning: "Bán chạy, bán được (パンがよく売れます)", group: "1. Động từ" },
    { id: "jp28-v2", kana: "おどります", kanji: "踊ります", romaji: "odorimasu", hanViet: "VŨ", meaning: "Nhảy, khiêu vũ, múa", group: "1. Động từ" },
    { id: "jp28-v3", kana: "かみます", kanji: "噛みます", romaji: "kamimasu", hanViet: "GIẢO", meaning: "Nhai, cắn (nhai kẹo cao su: ガムをかみます)", group: "1. Động từ" },
    { id: "jp28-v4", kana: "えらびます", kanji: "選びます", romaji: "erabimasu", hanViet: "TUYỂN", meaning: "Chọn, lựa chọn", group: "1. Động từ" },
    { id: "jp28-v5", kana: "かよいます", kanji: "通います", romaji: "kayoimasu", hanViet: "THÔNG", meaning: "Đi lại thường xuyên (đi học, đi làm: 大学に通います)", group: "1. Động từ" },
    { id: "jp28-v6", kana: "メモします", kanji: "", romaji: "memo shimasu", hanViet: "", meaning: "Ghi chép lại, tốc ký", group: "1. Động từ" },
    { id: "jp28-v7", kana: "おしゃべりします", kanji: "", romaji: "oshaberi shimasu", hanViet: "", meaning: "Trò chuyện, tán gẫu", group: "1. Động từ" },

    { id: "jp28-v8", kana: "まじめ（な）", kanji: "真面目（な）", romaji: "majime (na)", hanViet: "CHÂN DIỆN MỤC", meaning: "Nghiêm túc, chăm chỉ, đàng hoàng", group: "2. Tính từ & Phẩm chất" },
    { id: "jp28-v9", kana: "ねっしん（な）", kanji: "熱心（な）", romaji: "nesshin (na)", hanViet: "NHIỆT TÂM", meaning: "Nhiệt tình, sốt sắng, tâm huyết", group: "2. Tính từ & Phẩm chất" },
    { id: "jp28-v10", kana: "やさしい", kanji: "優しい", romaji: "yasashii", hanViet: "ƯU", meaning: "Hiền lành, dịu dàng, tử tế", group: "2. Tính từ & Phẩm chất" },
    { id: "jp28-v11", kana: "えらい", kanji: "偉い", romaji: "erai", hanViet: "VĨ", meaning: "Giỏi giang, đáng ngưỡng mộ, vĩ đại", group: "2. Tính từ & Phẩm chất" },
    { id: "jp28-v12", kana: "ちょうどいい", kanji: "丁度いい", romaji: "choudo ii", hanViet: "ĐINH ĐỘ", meaning: "Vừa vặn, vừa khít, vừa đúng", group: "2. Tính từ & Phẩm chất" },
    { id: "jp28-v13", kana: "むりょう", kanji: "無料", romaji: "muryou", hanViet: "VÔ LIỆU", meaning: "Miễn phí", group: "2. Tính từ & Phẩm chất" },

    { id: "jp28-v14", kana: "しゅうかん", kanji: "習慣", romaji: "shuukan", hanViet: "TẬP QUÁN", meaning: "Tập quán, thói quen", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v15", kana: "けいけん", kanji: "経験", romaji: "keiken", hanViet: "KINH NGHIỆM", meaning: "Kinh nghiệm", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v16", kana: "ちから", kanji: "力", romaji: "chikara", hanViet: "LỰC", meaning: "Sức mạnh, sức lực", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v17", kana: "にんき", kanji: "人気", romaji: "ninki", hanViet: "NHÂN KHÍ", meaning: "Sự nổi tiếng, được hâm mộ (学生に人気があります)", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v18", kana: "かたち", kanji: "形", romaji: "katachi", hanViet: "HÌNH", meaning: "Hình dáng, kiểu dáng", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v19", kana: "いろ", kanji: "色", romaji: "iro", hanViet: "SẮC", meaning: "Màu sắc", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v20", kana: "あじ", kanji: "味", romaji: "aji", hanViet: "VỊ", meaning: "Hương vị, mùi vị", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v21", kana: "ガム", kanji: "", romaji: "gamu", hanViet: "", meaning: "Kẹo cao su", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v22", kana: "しなもの", kanji: "品物", romaji: "shinamono", hanViet: "PHẨM VẬT", meaning: "Hàng hóa, mặt hàng", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v23", kana: "ねだん", kanji: "値段", romaji: "nedan", hanViet: "TRỊ ĐOẠN", meaning: "Giá cả", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v24", kana: "きゅうりょう", kanji: "給料", romaji: "kyuuryou", hanViet: "CẤP LIỆU", meaning: "Tiền lương", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v25", kana: "ボーナス", kanji: "", romaji: "boonasu", hanViet: "", meaning: "Tiền thưởng", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v26", kana: "ばんぐみ", kanji: "番組", romaji: "bangumi", hanViet: "PHIÊN TỔ", meaning: "Chương trình (truyền hình, phát thanh)", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v27", kana: "ドラマ", kanji: "", romaji: "dorama", hanViet: "", meaning: "Phim truyền hình, kịch", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v28", kana: "しょうせつ", kanji: "小説", romaji: "shousetsu", hanViet: "TIỂU THUYẾT", meaning: "Tiểu thuyết", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v29", kana: "しょうせつか", kanji: "小説家", romaji: "shousetsuka", hanViet: "TIỂU THUYẾT GIA", meaning: "Tiểu thuyết gia, nhà văn", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v30", kana: "かしゅ", kanji: "歌手", romaji: "kashu", hanViet: "CA THỦ", meaning: "Ca sĩ", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v31", kana: "かんりにん", kanji: "管理人", romaji: "kanrinin", hanViet: "QUẢN LÝ NHÂN", meaning: "Người quản lý (tòa nhà, khu trọ)", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v32", kana: "むすこ／むすこさん", kanji: "息子／息子さん", romaji: "musuko / musukosan", hanViet: "TỨC TỬ", meaning: "Con trai mình / Con trai người khác", group: "3. Con người, Công việc & Nghệ thuật" },
    { id: "jp28-v33", kana: "むすめ／むすめさん", kanji: "娘／娘さん", romaji: "musume / musumesan", hanViet: "NƯƠNG", meaning: "Con gái mình / Con gái người khác", group: "3. Con người, Công việc & Nghệ thuật" },

    { id: "jp28-v34", kana: "じぶん", kanji: "自分", romaji: "jibun", hanViet: "TỰ PHÂN", meaning: "Bản thân, tự mình", group: "4. Phó từ, Liên từ & Giao tiếp" },
    { id: "jp28-v35", kana: "しょうらい", kanji: "将来", romaji: "shourai", hanViet: "TƯƠNG LAI", meaning: "Tương lai", group: "4. Phó từ, Liên từ & Giao tiếp" },
    { id: "jp28-v36", kana: "しばらく", kanji: "", romaji: "shibaraku", hanViet: "", meaning: "Một lát, một khoảng thời gian ngắn", group: "4. Phó từ, Liên từ & Giao tiếp" },
    { id: "jp28-v37", kana: "たいてい", kanji: "", romaji: "taitei", hanViet: "", meaning: "Thường, thông thường, phần lớn", group: "4. Phó từ, Liên từ & Giao tiếp" },
    { id: "jp28-v38", kana: "それに", kanji: "", romaji: "soreni", hanViet: "", meaning: "Hơn nữa, thêm vào đó", group: "4. Phó từ, Liên từ & Giao tiếp" },
    { id: "jp28-v39", kana: "それで", kanji: "", romaji: "sorede", hanViet: "", meaning: "Vì thế, do đó, bởi vậy nên", group: "4. Phó từ, Liên từ & Giao tiếp" },
    { id: "jp28-v40", kana: "ホームステイ", kanji: "", romaji: "hoomusutei", hanViet: "", meaning: "Ở trọ cùng gia đình bản xứ (homestay)", group: "4. Phó từ, Liên từ & Giao tiếp" },
    { id: "jp28-v41", kana: "かいわ", kanji: "会話", romaji: "kaiwa", hanViet: "HỘI THOẠI", meaning: "Hội thoại, đàm thoại", group: "4. Phó từ, Liên từ & Giao tiếp" },
    { id: "jp28-v42", kana: "おしらせ", kanji: "お知らせ", romaji: "oshirase", hanViet: "TRI", meaning: "Thông báo", group: "4. Phó từ, Liên từ & Giao tiếp" },
    { id: "jp28-v43", kana: "たいいくかん", kanji: "体育館", romaji: "taiikukan", hanViet: "THỂ DỤC QUÁN", meaning: "Nhà thi đấu thể chất", group: "4. Phó từ, Liên từ & Giao tiếp" },
    { id: "jp28-v44", kana: "ちょっとおねがいがあるんですが", kanji: "ちょっとお願いがあるんですが", romaji: "chotto onegai ga aru n desu ga", hanViet: "NGUYỆN", meaning: "Tôi có chút việc muốn nhờ anh/chị...", group: "4. Phó từ, Liên từ & Giao tiếp" }
  ],
  grammar: [
    {
      id: "jp28-g1",
      pattern: "V1（bỏ ます）＋ ながら、V2",
      title: "1.「～ながら」— Vừa làm V1, vừa làm V2 (hai hành động đồng thời)",
      explain: "Diễn tả cùng một chủ thể thực hiện đồng thời hai hành động trong cùng một khoảng thời gian, trong đó V2 đứng sau là HÀNH ĐỘNG CHÍNH, còn V1 đứng trước「ながら」là hành động phụ đi kèm.",
      notes: [
        "Không dùng các động từ khoảnh khắc (như 起きます、死にます、立ちます…) ở vị trí V1.",
        "Thì và thể của cả câu do động từ chính V2 ở cuối câu quyết định (ví dụ: 本を読みながらバスを待っていました)."
      ],
      examples: [
        { jp: "音楽を聞きながら食事します。", reading: "おんがくを ききながら しょくじします。", romaji: "Ongaku o kikinagara shokuji shimasu.", vi: "Tôi vừa nghe nhạc vừa dùng bữa." },
        { jp: "働きながら日本語を勉強しています。", reading: "はたらきながら にほんごを べんきょうしています。", romaji: "Hatarakinagara Nihongo o benkyou shite imasu.", vi: "Tôi đang vừa đi làm vừa học tiếng Nhật." },
        { jp: "いつも友達と昼ご飯を食べながらおしゃべりしています。", reading: "いつも ともだちと ひるごはんを たべながら おしゃべりしています。", romaji: "Itsumo tomodachi to hirugohan o tabenagara oshaberi shite imasu.", vi: "Tôi luôn vừa ăn trưa vừa trò chuyện cùng bạn bè." }
      ]
    },
    {
      id: "jp28-g2",
      pattern: "いつも / 毎日 / 毎週 + Vています（thói quen：Vていました）",
      title: "2.「Vています」diễn tả thói quen lặp đi lặp lại thường nhật",
      explain: "Ngoài nghĩa 'đang diễn ra',「Vています」còn diễn tả một tập quán, thói quen lặp lại đều đặn của cá nhân ở hiện tại. Nếu là thói quen trong quá khứ (nay không còn nữa), dùng「Vていました」.",
      notes: [
        "Thường đi kèm các trạng từ chỉ tần suất: いつも、毎日、毎朝、毎週、たいてい、暇な時、学生の時…"
      ],
      examples: [
        { jp: "毎朝ジョギングをしています。", reading: "まいあさ ジョギングを しています。", romaji: "Maiasa jogingu o shite imasu.", vi: "Sáng nào tôi cũng chạy bộ." },
        { jp: "暇な時、いつも音楽を聞いています。", reading: "ひまな とき、いつも おんがくを きいています。", romaji: "Hima na toki, itsumo ongaku o kiite imasu.", vi: "Khi rảnh rỗi tôi thường xuyên nghe nhạc." },
        { jp: "学生の時、よく小説を読んでいましたが、会社に入ってから、ほとんど読みません。", reading: "がくせいの とき、よく しょうせつを よんでいましたが、かいしゃに はいってから、ほとんど よみません。", romaji: "Gakusei no toki, yoku shousetsu o yonde imashita ga, kaisha ni haitte kara, hotondo yomimasen.", vi: "Hồi còn là sinh viên tôi rất hay đọc tiểu thuyết, nhưng từ khi vào công ty thì hầu như không đọc nữa." }
      ]
    },
    {
      id: "jp28-g3",
      pattern: "Thể thông thường (Vる・Vた・Vない・Aい / Aな・N ＋ だし) + し、～",
      title: "3.「～し、～し、…」— Liệt kê các đặc điểm cùng chiều hoặc nhiều lý do",
      explain: "Dùng để: ① Liệt kê song song nhiều ưu điểm (hoặc nhiều nhược điểm) từ cùng một góc nhìn ('vừa ~, lại vừa ~'); ② Đưa ra nhiều nguyên nhân dẫn tới kết luận ở vế sau. Với Danh từ và Tính từ đuôi な phải có「だ」trước「し」(まじめだし、熱心だし).",
      notes: [
        "Trong câu「～し、～し」, trợ từ「が／を」thường được đổi thành「も」(値段も安いし、味もいいし…) để nhấn mạnh sự cộng hưởng của nhiều yếu tố.",
        "Đôi khi chỉ nêu「～し…」rồi bỏ lửng cuối câu để từ chối khéo (出張も多いし、試験もあるし…。)."
      ],
      examples: [
        { jp: "ワット先生は熱心だし、まじめだし、経験もあります。", reading: "ワットせんせいは ねっしんだし、まじめだし、けいけんも あります。", romaji: "Watto-sensei wa nesshin da shi, majime da shi, keiken mo arimasu.", vi: "Thầy Watt vừa nhiệt tình, vừa nghiêm túc, lại còn có kinh nghiệm nữa." },
        { jp: "荷物も多いし、雨も降っているし、タクシーで帰ります。", reading: "にもつも おおいし、あめも ふっているし、タクシーで かえります。", romaji: "Nimotsu mo ooi shi, ame mo futte iru shi, takushii de kaerimasu.", vi: "Hành lý vừa nhiều, trời lại đang mưa nữa nên tôi sẽ về bằng taxi." },
        { jp: "私は経験もないし、パソコンも使えないし、この仕事は無理です。", reading: "わたしは けいけんも ないし、パソコンも つかえないし、このしごとは むりです。", romaji: "Watashi wa keiken mo nai shi, pasokon mo tsukaenai shi, kono shigoto wa muri desu.", vi: "Tôi kinh nghiệm đã không có, máy tính cũng không dùng được nên công việc này là quá sức." }
      ]
    },
    {
      id: "jp28-g4",
      pattern: "それに (Hơn nữa)  &  それで (Vì thế nên)",
      title: "4. Phân biệt liên từ「それに」và「それで」",
      explain: "「それに」(Hơn nữa, thêm vào đó) dùng để bổ sung thêm một thông tin/lý do cùng chiều vào chuỗi liệt kê「～し、～し、それに…」.「それで」(Vì thế nên, thảo nào mà) dùng để nối nguyên nhân ở trước với KẾT QUẢ THỰC TẾ đã xảy ra ở phía sau.",
      notes: [
        "Khác với「ですから」, vế sau của「それで」CHỈ diễn tả sự thật khách quan/kết quả đã xảy ra, KHÔNG dùng cho câu mệnh lệnh, rủ rê hay ý chí (không nói: それで早く帰りましょう ×)."
      ],
      examples: [
        { jp: "この料理はおいしいし、簡単だし、それに子どもも好きなんです。", reading: "このりょうりは おいしいし、かんたんだし、それに こどもも すきなんです。", romaji: "Kono ryouri wa oishii shi, kantan da shi, soreni kodomo mo suki na n desu.", vi: "Món này vừa ngon, vừa dễ làm, hơn nữa bọn trẻ cũng rất thích." },
        { jp: "このレストランは値段も安いし、おいしいんです。— それで人が多いんですね。", reading: "このレストランは ねだんも やすいし、おいしいんです。— それで ひとが おおいんですね。", romaji: "Kono resutoran wa nedan mo yasui shi, oishii n desu. — Sorede hito ga ooi n desu ne.", vi: "Nhà hàng này giá vừa rẻ lại vừa ngon. — Thảo nào mà đông khách thế nhỉ." },
        { jp: "私の国は桜も少ないし、花見の習慣もないし、それで花見をしたことがありません。", reading: "わたしの くには さくらも すくないし、はなみの しゅうかんも ないし、それで はなみを したことが ありません。", romaji: "Watashi no kuni wa sakura mo sukunai shi, hanami no shuukan mo nai shi, sorede hanami o shita koto ga arimasen.", vi: "Đất nước tôi hoa anh đào vừa ít, tập quán ngắm hoa cũng không có, vì thế nên tôi chưa từng đi ngắm hoa bao giờ." }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 28: Bữa trưa bạn ăn ở đâu và ăn gì? (昼ごはんはどこで？何を？)",
    context: "Cuộc phỏng vấn ngắn với anh Nakamura (nhân viên công ty), cô Okamoto (nội trợ) và bạn Trang (du học sinh) về thói quen ăn trưa hàng ngày (trích Đọc hiểu Bài 28).",
    contextVi: "Cuộc phỏng vấn ngắn với anh Nakamura (nhân viên công ty), cô Okamoto (nội trợ) và bạn Trang (du học sinh) về thói quen ăn trưa hàng ngày (trích Đọc hiểu Bài 28).",
    lines: [
      {
        speaker: "インタビュアー",
        jp: "中村さんは、いつも昼ごはんはどこで食べていますか。",
        reading: "なかむらさんは、いつも ひるごはんは どこで たべていますか。",
        romaji: "Nakamura-san wa, itsumo hirugohan wa doko de tabete imasu ka.",
        vi: "Anh Nakamura này, bữa trưa anh thường ăn ở đâu thế?"
      },
      {
        speaker: "中村",
        jp: "たいてい社員食堂で食べています。安いし、それにメニューを見ると、料理のカロリーがわかるんです。",
        reading: "たいてい しゃいんしょくどうで たべています。やすいし、それに メニューを みると、りょうりの カロリーが わかるんです。",
        romaji: "Taitei shain shokudou de tabete imasu. Yasui shi, soreni menyuu o miru to, ryouri no karorii ga wakaru n desu.",
        vi: "Tôi thường ăn ở nhà ăn nhân viên. Vừa rẻ, hơn nữa nhìn vào thực đơn là biết được lượng calo của món ăn."
      },
      {
        speaker: "インタビュアー",
        jp: "岡本さんはいかがですか。",
        reading: "おかもとさんは いかがですか。",
        romaji: "Okamoto-san wa ikaga desu ka.",
        vi: "Còn chị Okamoto thì sao ạ?"
      },
      {
        speaker: "岡本",
        jp: "普段は一人でテレビを見ながら食べています。でも、週に1回ダンス教室に通っていますから、その日は友達とおしゃべりしながらレストランで食べます。",
        reading: "ふだんは ひとりで テレビを みながら たべています。でも、しゅうに いっかい ダンスきょうしつに かよっていますから、そのひは ともだちと おしゃべりしながら レストランで たべます。",
        romaji: "Fudan wa hitori de terebi o minagara tabete imasu. Demo, shuu ni ikkai dansu kyoushitsu ni kayotte imasu kara, sono hi wa tomodachi to oshaberi shinagara resutoran de tabemasu.",
        vi: "Ngày thường tôi vừa xem tivi một mình vừa ăn. Nhưng vì mỗi tuần một lần tôi đi học lớp khiêu vũ, nên hôm đó tôi vừa trò chuyện cùng bạn bè vừa ăn ở nhà hàng."
      },
      {
        speaker: "インタビュアー",
        jp: "日本語学校の学生のチャンさんは、いつもどこでお昼を買っていますか。",
        reading: "にほんごがっこうの がくせいの チャンさんは、いつも どこで おひるを かっていますか。",
        romaji: "Nihongo gakkou no gakusei no Chan-san wa, itsumo doko de ohiru o katte imasu ka.",
        vi: "Còn bạn Trang, học viên trường Nhật ngữ, bạn thường mua bữa trưa ở đâu?"
      },
      {
        speaker: "チャン",
        jp: "いつも学校の近くの弁当屋で買っています。メニューも多いし、あまり高くないし、それにおかずもごはんも温かいですから。",
        reading: "いつも がっこうの ちかくの べんとうやで かっています。メニューも おおいし、あまり たかくないし、それに おかずも ごはんも あたたかいですから。",
        romaji: "Itsumo gakkou no chikaku no bentouya de katte imasu. Menyuu mo ooi shi, amari takakunai shi, soreni okazu mo gohan mo atatakai desu kara.",
        vi: "Em luôn mua ở tiệm cơm hộp gần trường ạ. Thực đơn vừa phong phú, giá không đắt lắm, hơn nữa cả thức ăn lẫn cơm đều nóng hổi."
      }
    ]
  },
  drills: [
    {
      id: "jp28-d1",
      viPrompt: "Tôi đang vừa làm thêm vừa theo học đại học. (アルバイトをしながら・大学に通っています)",
      hint: "アルバイトを + しながら + だいがくに かよっています",
      jpAnswer: "アルバイトをしながら大学に通っています。",
      readingAnswer: "アルバイトをしながらだいがくにかよっています。",
      romajiAnswer: "Arubaito o shinagara daigaku ni kayotte imasu.",
      acceptedAnswers: [
        "アルバイトをしながら大学に通っています",
        "アルバイトをしながらだいがくにかよっています",
        "私はアルバイトをしながら大学に通っています",
        "arubaito o shinagara daigaku ni kayotte imasu"
      ],
      explain: "「します」bỏ ます cộng「ながら」→「アルバイトをしながら」; hành động chính là đi học đại học thường xuyên「大学に通っています」."
    },
    {
      id: "jp28-d2",
      viPrompt: "Chúng ta vừa uống trà vừa nói chuyện nhé? (お茶を飲みながら・話しませんか)",
      hint: "おちゃを のみながら + はなしませんか",
      jpAnswer: "お茶を飲みながら話しませんか。",
      readingAnswer: "おちゃをのみながらはなしませんか。",
      romajiAnswer: "Ocha o nominagara hanashimasen ka.",
      acceptedAnswers: [
        "お茶を飲みながら話しませんか",
        "おちゃをのみながらはなしませんか",
        "ocha o nominagara hanashimasen ka"
      ],
      explain: "V1「飲みます」→「飲みながら」, kết hợp mẫu mời mọc lịch sự「話しませんか」."
    },
    {
      id: "jp28-d3",
      viPrompt: "Cô ấy vừa nghiêm túc, vừa nhiệt tình nên tôi nghĩ sẽ sớm giỏi tiếng Nhật thôi. (まじめだし・熱心だし)",
      hint: "かのじょは まじめだし、ねっしんだし、はやく にほんごが じょうずに なると おもいます",
      jpAnswer: "彼女はまじめだし、熱心だし、早く日本語が上手になると思います。",
      readingAnswer: "かのじょはまじめだし、ねっしんだし、はやくにほんごがじょうずになるとおもいます。",
      romajiAnswer: "Kanojo wa majime da shi, nesshin da shi, hayaku Nihongo ga jouzu ni naru to omoimasu.",
      acceptedAnswers: [
        "彼女はまじめだし、熱心だし、早く日本語が上手になると思います",
        "かのじょはまじめだし、ねっしんだし、はやくにほんごがじょうずになるとおもいます",
        "kanojo wa majime da shi, nesshin da shi, hayaku nihongo ga jouzu ni naru to omoimasu"
      ],
      explain: "Tính từ đuôi な「まじめ」「熱心」khi nối bằng「し」phải chia về thể thông thường có「だ」: まじめだし、熱心だし."
    },
    {
      id: "jp28-d4",
      viPrompt: "Tôi vừa đọc sách vừa đợi xe buýt. (本を読みながら・待っていました)",
      hint: "ほんを よみながら バスを まっていました",
      jpAnswer: "本を読みながらバスを待っていました。",
      readingAnswer: "ほんをよみながらバスをまっていました。",
      romajiAnswer: "Hon o yominagara basu o matte imashita.",
      acceptedAnswers: [
        "本を読みながらバスを待っていました",
        "ほんをよみながらバスをまっていました",
        "hon o yominagara basu o matte imashita"
      ],
      explain: "Đợi xe buýt là hành động chính đặt ở V2「バスを待っていました」, đọc sách là hành động phụ đi kèm「本を読みながら」."
    },
    {
      id: "jp28-d5",
      viPrompt: "Nhà hàng này giá vừa rẻ lại vừa ngon. — Thảo nào mà đông người nhỉ! (値段も安いし・それで)",
      hint: "このレストランは ねだんも やすいし、おいしいんです。それで ひとが おおいんですね。",
      jpAnswer: "このレストランは値段も安いし、おいしいんです。それで人が多いんですね。",
      readingAnswer: "このレストランはねだんもやすいし、おいしいんです。それでひとがおおいんですね。",
      romajiAnswer: "Kono resutoran wa nedan mo yasui shi, oishii n desu. Sorede hito ga ooi n desu ne.",
      acceptedAnswers: [
        "このレストランは値段も安いし、おいしいんです。それで人が多いんですね",
        "このレストランはねだんもやすいし、おいしいんです。それでひとがおおいんですね",
        "kono resutoran wa nedan mo yasui shi, oishii n desu. sorede hito ga ooi n desu ne"
      ],
      explain: "Dùng「それで」để rút ra kết quả thực tế từ các nguyên nhân nêu trước đó ('Thảo nào / vì thế mà đông người nhỉ')."
    }
  ],
  quiz: [
    {
      id: "jp28-q1",
      q: "Câu 1: いつも友達と昼ご飯を（ ＿ ）ながらおしゃべりしています。",
      options: ["A. 食べ", "B. 食べる", "C. 食べない", "D. 食べて"],
      correct: 0,
      explain: "Trước「ながら」phải là động từ bỏ「ます」: 食べます → 食べながら."
    },
    {
      id: "jp28-q2",
      q: "Câu 2: 学生の時、よく小説を（ ＿ ）が、会社に入ってから、ほとんど読みません。",
      options: ["A. 読みました", "B. 読んでいました", "C. 読んでいます", "D. 読んだ"],
      correct: 1,
      explain: "Diễn tả một thói quen lặp đi lặp lại trong quá khứ (hồi còn là sinh viên) dùng「Vていました」."
    },
    {
      id: "jp28-q3",
      q: "Câu 3: 私は経験（ ＿ ）ないし、パソコン（ ＿ ）使えないし、この仕事は無理です。",
      options: ["A. を", "B. は", "C. も", "D. に"],
      correct: 2,
      explain: "Trong cấu trúc liệt kê nhiều lý do「～し、～し」, trợ từ「も」được dùng thay cho「が／を」để nhấn mạnh ('kinh nghiệm cũng không có, máy tính cũng không dùng được')."
    },
    {
      id: "jp28-q4",
      q: "Câu 4: 彼女はまじめ（ ＿ ）し、熱心（ ＿ ）し、早く日本語が上手になると思います。",
      options: ["A. な", "B. だ", "C. です", "D. いい"],
      correct: 1,
      explain: "Tính từ đuôi な khi đứng trước「し」phải chia ở thể thông thường khẳng định là「だ」: まじめだし、熱心だし."
    },
    {
      id: "jp28-q5",
      q: "Câu 5: A: よくこの料理を作るんですね。 — B: ええ、おいしいし、簡単だし、（ ＿ ）子どもも好きなんです。",
      options: ["A. だけど", "B. それに", "C. それは", "D. これは"],
      correct: 1,
      explain: "Bổ sung thêm một lý do cùng chiều vào chuỗi liệt kê「～し、～し」dùng liên từ「それに」(hơn nữa)."
    },
    {
      id: "jp28-q6",
      q: "Câu 6: 仕事もおもしろいし、給料も高いし、将来（ ＿ ）この会社で働きたいです。",
      options: ["A. が", "B. は", "C. に", "D. の"],
      correct: 1,
      explain: "Nhấn mạnh mốc thời gian tương lai làm chủ đề cho mong muốn của bản thân:「将来はこの会社で働きたいです」."
    },
    {
      id: "jp28-q7",
      q: "Câu 7: 車も（ ＿ ）し、力も（ ＿ ）し、弟に引っ越しを手伝ってもらいます。",
      options: ["A. あります", "B. ありません", "C. ある", "D. ない"],
      correct: 3,
      explain: "Trước「し」dùng thể thông thường; vì không có xe và không có sức nên phải nhờ em trai giúp →「車もないし、力もないし」."
    },
    {
      id: "jp28-q8",
      q: "Câu 8: 本を（ ＿ ）ながらバスを待っていました。",
      options: ["A. 読み", "B. 読んで", "C. 読んだ", "D. 読む"],
      correct: 0,
      explain: "「読みます」bỏ「ます」+「ながら」→「本を読みながら」(vừa đọc sách vừa đợi xe buýt)."
    },
    {
      id: "jp28-q9",
      q: "Câu 9: 私の国は桜も少ないし、花見の習慣もないし、（ ＿ ）花見をしたことがありません。",
      options: ["A. それでも", "B. それに", "C. それで", "D. それにも"],
      correct: 2,
      explain: "Nối các nguyên nhân phía trước với kết quả thực tế 'chưa từng đi ngắm hoa' ở phía sau dùng「それで」(vì thế nên)."
    },
    {
      id: "jp28-q10",
      q: "Câu 10: 「この店のバインミーはよく売れています。」— Cách đọc đúng của「売れて」là:",
      options: ["A. られて", "B. うれて", "C. よみれて", "D. あれて"],
      correct: 1,
      explain: "Động từ「売れます」(bán chạy) đọc là「うれます」, chia thể て là「うれて」."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 29,
  phaseId: "jp4_p1",
  title: "Bài 29: Tự động từ chỉ trạng thái & Sự hoàn tất, Nuối tiếc (自動詞＋ています・～てしまいます)",
  summary: "① N が／は V(tự động từ) ています (trạng thái kết quả) • ② Vてしまいます／しまいました (hoàn tất / lỡ ~ mất rồi) • ③ Khẩu ngữ ～ちゃう／～じゃう • ④ ありました (tìm thấy rồi) & どこかで／どこかに",
  videos: [
    "04. Đọc hiểu - Google Drive.mp4",
    "05. Nghe hiểu - Google Drive.mp4",
    "chữ hán.mp4",
    "ngữ pháp.mp4",
    "từ vựng 1.mp4",
    "từ vựng 2.mp4"
  ],
  vocab: [
    { id: "jp29-v1", kana: "あきます", kanji: "開きます", romaji: "akimasu", hanViet: "KHAI", meaning: "Mở (cửa mở: ドアが開きます)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v2", kana: "しまります", kanji: "閉まります", romaji: "shimarimasu", hanViet: "BẾ", meaning: "Đóng (cửa đóng: ドアが閉まります)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v3", kana: "つきます", kanji: "", romaji: "tsukimasu", hanViet: "", meaning: "Bật, sáng lên (đèn/điều hòa bật: 電気がつきます)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v4", kana: "きえます", kanji: "消えます", romaji: "kiemasu", hanViet: "TIÊU", meaning: "Tắt, biến mất (đèn tắt: 電気が消えます)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v5", kana: "こみます", kanji: "込みます", romaji: "komimasu", hanViet: "NHẬP", meaning: "Đông đúc, tắc nghẽn (đường đông: 道が込みます)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v6", kana: "すきます", kanji: "空きます", romaji: "sukimasu", hanViet: "KHÔNG", meaning: "Vắng, thoáng (tàu/đường vắng: 電車が空きます)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v7", kana: "こわれます", kanji: "壊れます", romaji: "kowaremasu", hanViet: "HOẠI", meaning: "Hỏng, gãy hỏng (ghế, ô, máy móc: 椅子が壊れます)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v8", kana: "われます", kanji: "割れます", romaji: "waremasu", hanViet: "CÁT", meaning: "Vỡ, bể (cốc, đĩa, kính: コップが割れます)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v9", kana: "おれます", kanji: "折れます", romaji: "oremasu", hanViet: "CHIẾT", meaning: "Gãy (cành cây, đũa, chìa khóa: 枝が折れます)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v10", kana: "やぶれます", kanji: "破れます", romaji: "yaburemasu", hanViet: "PHÁ", meaning: "Rách (túi, giấy, áo: 袋が破れます)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v11", kana: "よごれます", kanji: "汚れます", romaji: "yogoremasu", hanViet: "Ô", meaning: "Bẩn, dơ (quần áo, cốc: 服が汚れます)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v12", kana: "つきます", kanji: "付きます", romaji: "tsukimasu", hanViet: "PHÓ", meaning: "Có gắn, đính kèm, bám dính (ポケットが付きます)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v13", kana: "はずれます", kanji: "外れます", romaji: "hazuremasu", hanViet: "NGOẠI", meaning: "Tuột, đứt, bung ra (tuột cúc áo: ボタンが外れます)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v14", kana: "とまります", kanji: "止まります", romaji: "tomarimasu", hanViet: "CHỈ", meaning: "Dừng lại, ngừng chạy (đồng hồ, tàu, xe: 時計が止まります)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v15", kana: "かかります", kanji: "掛かります", romaji: "kakarimasu", hanViet: "QUẢI", meaning: "Khóa (cửa đã khóa: 鍵が掛かります)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v16", kana: "たおれます", kanji: "倒れます", romaji: "taoremasu", hanViet: "ĐẢO", meaning: "Đổ, ngã xuống (cây cối, tòa nhà)", group: "1. Tự động từ chỉ trạng thái" },
    { id: "jp29-v17", kana: "もえます", kanji: "燃えます", romaji: "moemasu", hanViet: "NHIÊN", meaning: "Cháy", group: "1. Tự động từ chỉ trạng thái" },

    { id: "jp29-v18", kana: "まちがえます", kanji: "間違えます", romaji: "machigaemasu", hanViet: "GIAN VI", meaning: "Nhầm, sai (nhầm đường, nhầm số: 道を間違えます)", group: "2. Tha động từ & Hành động" },
    { id: "jp29-v19", kana: "おとします", kanji: "落とします", romaji: "otoshimasu", hanViet: "LẠC", meaning: "Đánh rơi, làm rớt (đánh rơi ví: 財布を落とします)", group: "2. Tha động từ & Hành động" },
    { id: "jp29-v20", kana: "ふきます", kanji: "拭きます", romaji: "fukimasu", hanViet: "THỨC", meaning: "Lau, chùi", group: "2. Tha động từ & Hành động" },
    { id: "jp29-v21", kana: "とりかえます", kanji: "取り替えます", romaji: "torikaemasu", hanViet: "THỦ THẾ", meaning: "Thay mới, đổi mới", group: "2. Tha động từ & Hành động" },
    { id: "jp29-v22", kana: "かたづけます", kanji: "片付けます", romaji: "katazukemasu", hanViet: "PHIẾN PHÓ", meaning: "Dọn dẹp, thu xếp gọn gàng", group: "2. Tha động từ & Hành động" },
    { id: "jp29-v23", kana: "さします", kanji: "指します", romaji: "sashimasu", hanViet: "CHỈ", meaning: "Chỉ (kim đồng hồ chỉ giờ)", group: "2. Tha động từ & Hành động" },

    { id: "jp29-v24", kana: "さら（おさら）", kanji: "皿（お皿）", romaji: "sara (osara)", hanViet: "MÃNH", meaning: "Cái đĩa", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v25", kana: "ちゃわん", kanji: "茶碗", romaji: "chawan", hanViet: "TRÀ UYỂN", meaning: "Bát ăn cơm, chén trà", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v26", kana: "コップ", kanji: "", romaji: "koppu", hanViet: "", meaning: "Cái cốc", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v27", kana: "ガラス", kanji: "", romaji: "garasu", hanViet: "", meaning: "Kính, thủy tinh", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v28", kana: "ふくろ", kanji: "袋", romaji: "fukuro", hanViet: "ĐẠI", meaning: "Cái túi, bao đựng", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v29", kana: "しょるい", kanji: "書類", romaji: "shorui", hanViet: "THƯ LOẠI", meaning: "Giấy tờ, tài liệu, hồ sơ", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v30", kana: "えだ", kanji: "枝", romaji: "eda", hanViet: "CHI", meaning: "Cành cây", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v31", kana: "えきいん", kanji: "駅員", romaji: "ekiin", hanViet: "DỊCH VIÊN", meaning: "Nhân viên nhà ga", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v32", kana: "こうばん", kanji: "交番", romaji: "kouban", hanViet: "GIAO PHIÊN", meaning: "Đồn cảnh sát, bốt cảnh sát", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v33", kana: "スピーチ", kanji: "", romaji: "supiichi", hanViet: "", meaning: "Bài phát biểu, bài hùng biện", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v34", kana: "へんじ", kanji: "返事", romaji: "henji", hanViet: "PHẢN SỰ", meaning: "Câu trả lời, hồi âm", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v35", kana: "わすれもの", kanji: "忘れ物", romaji: "wasuremono", hanViet: "VONG VẬT", meaning: "Đồ bỏ quên", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v36", kana: "あみだな", kanji: "網棚", romaji: "amidana", hanViet: "VÕNG BẰNG", meaning: "Giá để hành lý phía trên ghế tàu điện", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v37", kana: "じしん", kanji: "地震", romaji: "jishin", hanViet: "ĐỊA CHẤN", meaning: "Động đất", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v38", kana: "かべ", kanji: "壁", romaji: "kabe", hanViet: "BÍCH", meaning: "Bức tường", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v39", kana: "はり", kanji: "針", romaji: "hari", hanViet: "CHÂM", meaning: "Cây kim, kim đồng hồ", group: "3. Đồ vật, Nhà ga & Sự cố" },
    { id: "jp29-v40", kana: "えきまえ", kanji: "駅前", romaji: "ekimae", hanViet: "DỊCH TIỀN", meaning: "Khu vực trước nhà ga", group: "3. Đồ vật, Nhà ga & Sự cố" },

    { id: "jp29-v41", kana: "～がわ", kanji: "～側", romaji: "-gawa", hanViet: "TRẮC", meaning: "Phía, bên ~ (右側 = phía bên phải)", group: "4. Vị trí, Phó từ & Giao tiếp" },
    { id: "jp29-v42", kana: "～へん", kanji: "～辺", romaji: "-hen", hanViet: "BIÊN", meaning: "Vùng, khu vực quanh ~ (この辺 = quanh đây)", group: "4. Vị trí, Phó từ & Giao tiếp" },
    { id: "jp29-v43", kana: "このくらい", kanji: "", romaji: "kono kurai", hanViet: "", meaning: "Cỡ chừng này, khoảng tầm này", group: "4. Vị trí, Phó từ & Giao tiếp" },
    { id: "jp29-v44", kana: "たしか", kanji: "確か", romaji: "tashika", hanViet: "XÁC", meaning: "Chắc là, nếu tôi nhớ không lầm thì", group: "4. Vị trí, Phó từ & Giao tiếp" },
    { id: "jp29-v45", kana: "おさきにどうぞ", kanji: "お先にどうぞ", romaji: "osaki ni douzo", hanViet: "TIÊN", meaning: "Xin mời anh/chị cứ đi/về trước ạ", group: "4. Vị trí, Phó từ & Giao tiếp" },
    { id: "jp29-v46", kana: "おぼえていません", kanji: "覚えていません", romaji: "oboete imasen", hanViet: "GIÁC", meaning: "Tôi không nhớ", group: "4. Vị trí, Phó từ & Giao tiếp" },
    { id: "jp29-v47", kana: "ああ、よかった", kanji: "", romaji: "aa, yokatta", hanViet: "", meaning: "Ôi, may quá!", group: "4. Vị trí, Phó từ & Giao tiếp" }
  ],
  grammar: [
    {
      id: "jp29-g1",
      pattern: "N が（／は） + Tự động từ（自動詞）ています",
      title: "1. Tự động từ + ています — Miêu tả trạng thái kết quả đang hiện hữu",
      explain: "Khi các tự động từ khoảnh khắc (開きます、閉まります、つきます、消えます、壊れます、割れます、破れます、汚れます、外れます、止まります…) chia sang「Vています」, câu diễn tả sự việc đã xảy ra và KẾT QUẢ trạng thái đó đang tồn tại ngay trước mắt người nói.",
      notes: [
        "Miêu tả khách quan sự vật vừa phát hiện dùng trợ từ「が」(窓が割れています). Khi chỉ định cụ thể một vật làm chủ đề (この～、その～、あの～) thì dùng「は」(この椅子は壊れています).",
        "Nếu trạng thái đó được quan sát tại một thời điểm trong quá khứ, dùng「Vていました」(今朝の道は込んでいました)."
      ],
      examples: [
        { jp: "窓が割れています。", reading: "まどが われています。", romaji: "Mado ga warete imasu.", vi: "Cửa sổ đang bị vỡ." },
        { jp: "エアコンがついていますから、窓を開けないでください。", reading: "エアコンが ついていますから、まどを あけないでください。", romaji: "Eakon ga tsuite imasu kara, mado o akenaide kudasai.", vi: "Vì điều hòa đang bật nên xin đừng mở cửa sổ." },
        { jp: "このかばんにはポケットがたくさん付いています。", reading: "このかばんには ポケットが たくさん ついています。", romaji: "Kono kaban niwa poketto ga takusan tsuite imasu.", vi: "Chiếc cặp này có đính rất nhiều ngăn túi." }
      ]
    },
    {
      id: "jp29-g2",
      pattern: "Vて しまいます / Vて しまいました（Hoàn tất triệt để）",
      title: "2.「Vてしまいます／しまいました」— Hoàn thành xong xuôi, triệt để",
      explain: "Nhấn mạnh một hành động đã được làm xong hoàn toàn (Vてしまいました) hoặc quyết tâm sẽ giải quyết dứt điểm một việc trước một mốc thời gian tương lai (Vてしまいます).",
      notes: [
        "Thường đi kèm các phó từ「もう」(đã rồi),「全部」(toàn bộ), hoặc mốc hạn chót「～までに」."
      ],
      examples: [
        { jp: "漢字の宿題はもう全部やってしまいました。", reading: "かんじの しゅくだいは もう ぜんぶ やってしまいました。", romaji: "Kanji no shukudai wa mou zenbu yatte shimaimashita.", vi: "Bài tập chữ Hán thì tôi đã làm xong hết sạch rồi." },
        { jp: "その本、面白いですか。— ええ、私はもう読んでしまいましたから、貸しましょうか。", reading: "そのほん、おもしろいですか。— ええ、わたしは もう よんでしまいましたから、かしましょうか。", romaji: "Sono hon, omoshiroi desu ka. — Ee, watashi wa mou yonde shimaimashita kara, kashimashou ka.", vi: "Cuốn sách đó có hay không? — Có chứ, tôi đọc xong hết rồi nên để tôi cho bạn mượn nhé?" },
        { jp: "昼ごはんまでにレポートを書いてしまいます。", reading: "ひるごはんまでに レポートを かいてしまいます。", romaji: "Hirugohan made ni repooto o kaite shimaimasu.", vi: "Tôi sẽ viết xong xuôi bản báo cáo trước bữa trưa." }
      ]
    },
    {
      id: "jp29-g3",
      pattern: "Vて しまいました（Khẩu ngữ: ～ちゃう／～じゃう）",
      title: "3.「Vてしまいました」— Tiếc nuối, lỡ làm ~ mất rồi & Dạng rút gọn ～ちゃう",
      explain: "Diễn tả tâm trạng tiếc nuối, bối rối, ân hận của người nói khi một sự cố ngoài ý muốn xảy ra (đánh mất đồ, quên tên, đi nhầm đường, hỏng máy…). Trong hội thoại thân mật (Dũng Mori mở rộng):「～てしまう → ～ちゃう」(～てしまった → ～ちゃった) và「～でしまう → ～じゃう」(～でしまった → ～じゃった).",
      notes: [
        "Ví dụ rút gọn: 忘れてしまいました → 忘れちゃった; 飲んでしまいました → 飲んじゃった; 行ってしまいます → 行っちゃう."
      ],
      examples: [
        { jp: "パスポートをなくしてしまいました。", reading: "パスポートを なくしてしまいました。", romaji: "Pasupooto o nakushite shimaimashita.", vi: "Tôi lỡ làm mất hộ chiếu mất rồi." },
        { jp: "遅かったですね。どうしたんですか。— すみません、道を間違えてしまいました。", reading: "おそかったですね。どうしたんですか。— すみません、みちを まちがえてしまいました。", romaji: "Osokatta desu ne. Dou shita n desu ka. — Sumimasen, michi o machigaete shimaimashita.", vi: "Bạn đến muộn thế. Có chuyện gì vậy? — Xin lỗi, tôi lỡ đi nhầm đường mất." },
        { jp: "財布を忘れちゃった！", reading: "さいふを わすれちゃった！", romaji: "Saifu o wasurechatta!", vi: "Thôi chết, tớ lỡ để quên ví mất rồi! (khẩu ngữ thân mật)" }
      ]
    },
    {
      id: "jp29-g4",
      pattern: "あ、ありました！  &  どこかで / どこかに",
      title: "4.「ありました」(Đã tìm thấy rồi!) và「どこかで／どこかに」",
      explain: "①「ありました」ngoài nghĩa 'đã từng có ở quá khứ' còn dùng khi reo lên rằng mình ĐÃ TÌM THẤY món đồ bị thất lạc. ② Khác với「どこか（へ）」và「なにか（を）」có thể lược trợ từ, trợ từ「で」trong「どこかで」(làm gì ở đâu đó) và「に」trong「どこかに」(tồn tại ở đâu đó) TUYỆT ĐỐI KHÔNG được lược bỏ.",
      notes: [
        "Đánh rơi/mất ở đâu đó (hành động) → どこかで財布をなくしました. Có ở đâu đó (tồn tại) → どこかに電話がありませんか."
      ],
      examples: [
        { jp: "どこかで財布を落としてしまいました。", reading: "どこかで さいふを おとしてしまいました。", romaji: "Dokoka de saifu o otoshite shimaimashita.", vi: "Tôi đã lỡ đánh rơi chiếc ví ở đâu đó mất rồi." },
        { jp: "パンチはどこですか。— えーと、どこかにあると思います。", reading: "パンチは どこですか。— えーと、どこかに あると おもいます。", romaji: "Panchi wa doko desu ka. — Eeto, dokoka ni aru to omoimasu.", vi: "Cái dập lỗ ở đâu nhỉ? — Ờm, tôi nghĩ nó ở đâu đó quanh đây thôi." },
        { jp: "かばんを捜しています。…あ、ありました！", reading: "かばんを さがしています。…あ、ありました！", romaji: "Kaban o sagashite imasu. ...A, arimashita!", vi: "Tôi đang tìm chiếc cặp. ...A, thấy đây rồi!" }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 29: Những sự cố dở khóc dở cười ở Nhật (わたしの失敗)",
    context: "Ba người bạn Wright, John và Miguel kể cho nhau nghe những lần 'lỡ dại nhớ đời' của mình khi sống tại Nhật Bản (dựa theo bài Đọc hiểu Bài 29).",
    contextVi: "Ba người bạn Wright, John và Miguel kể cho nhau nghe những lần 'lỡ dại nhớ đời' của mình khi sống tại Nhật Bản (dựa theo bài Đọc hiểu Bài 29).",
    lines: [
      {
        speaker: "ライト",
        jp: "先週、友達のうちへ遊びに行ったんですが、大阪駅で来た電車にすぐ乗ってしまったんです。",
        reading: "せんしゅう、ともだちの うちへ あそびに いったんですが、おおさかえきで きた でんしゃに すぐ のってしまったんです。",
        romaji: "Senshuu, tomodachi no uchi e asobi ni itta n desu ga, Oosaka-eki de kita densha ni sugu notte shimatta n desu.",
        vi: "Tuần trước mình đến nhà bạn chơi, ở ga Osaka vừa thấy tàu tới là mình nhảy lên ngay."
      },
      {
        speaker: "ジョン",
        jp: "えっ、何か失敗したんですか。",
        reading: "えっ、なにか しっぱいしたんですか。",
        romaji: "E', nanika shippai shita n desu ka.",
        vi: "Ủa, cậu gặp sự cố gì à?"
      },
      {
        speaker: "ライト",
        jp: "ええ、それは特急電車でしたから、友達の駅を通り過ぎてしまいました。京都までどこにも止まらなかったんです。",
        reading: "ええ、それは とっきゅうでんしゃでしたから、ともだちの えきを とおりすぎてしまいました。きょうとまで どこにも とまらなかったんです。",
        romaji: "Ee, sore wa tokkyuu densha deshita kara, tomodachi no eki o toorisugite shimaimashita. Kyouto made doko ni mo tomaranakatta n desu.",
        vi: "Ừ, đó là tàu tốc hành đặc biệt nên chạy vụt qua luôn ga nhà bạn mình mất. Mãi tới tận Kyoto tàu mới dừng."
      },
      {
        speaker: "ジョン",
        jp: "それは大変でしたね。実は私も先週ホームステイした時、バスタブの中で体を洗って、汚れたお湯を全部捨ててしまいました。",
        reading: "それは たいへんでしたね。じつは わたしも せんしゅう ホームステイした とき、バスタブの なかで からだを あらって、よごれた おゆを ぜんぶ すててしまいました。",
        romaji: "Sore wa taihen deshita ne. Jitsu wa watashi mo senshuu hoomusutei shita toki, basutabu no naka de karada o aratte, yogoreta oyu o zenbu sutete shimaimashita.",
        vi: "Vất vả cho cậu quá. Thật ra tuần trước khi đi homestay, mình cũng lỡ kỳ cọ ngay trong bồn tắm rồi xả bỏ sạch nước nóng bị bẩn đi mất."
      },
      {
        speaker: "ミゲル",
        jp: "あ、日本のお風呂はバスタブの外で体を洗ってから入るんですよね。私も土曜日、友達に「土曜日はいいです」と言われて、友達の家へ行ってしまいました。",
        reading: "あ、にほんの おふろは バスタブの そとで からだを あらってから はいるんですよね。わたしも どようび、ともだちに「どようびは いいです」と いわれて、ともだちの いえへ いってしまいました。",
        romaji: "A, Nihon no ofuro wa basutabu no soto de karada o aratte kara hairu n desu yo ne. Watashi mo doyoubi, tomodachi ni 'doyoubi wa ii desu' to iwarete, tomodachi no ie e itte shimaimashita.",
        vi: "À, bồn tắm Nhật là phải tắm sạch bên ngoài rồi mới bước vào ngâm nhỉ. Hôm thứ Bảy mình cũng nghe bạn nói 'Thứ Bảy thì thôi khỏi cần đâu (いいです)' mà lại tưởng đồng ý nên lỡ mò tới nhà bạn mất."
      },
      {
        speaker: "ライト",
        jp: "それで、友達はうちにいたんですか。",
        reading: "それで、ともだちは うちに いたんですか。",
        romaji: "Sorede, tomodachi wa uchi ni ita n desu ka.",
        vi: "Thế rồi bạn cậu có ở nhà không?"
      },
      {
        speaker: "ミゲル",
        jp: "いいえ、家の電気は消えていましたし、ベルを押しても返事がありませんでしたよ。",
        reading: "いいえ、いえの でんきは きえていましたし、ベルを おしても へんじが ありませんでしたよ。",
        romaji: "Iie, ie no denki wa kiete imashita shi, beru o oshite mo henji ga arimasen deshita yo.",
        vi: "Không, đèn trong nhà tắt tối om, mà bấm chuông cũng chẳng có tiếng trả lời nào cả."
      }
    ]
  },
  drills: [
    {
      id: "jp29-d1",
      viPrompt: "Chiếc túi đang bị rách kìa. (袋・破れていますよ)",
      hint: "ふくろが + やぶれていますよ",
      jpAnswer: "袋が破れていますよ。",
      readingAnswer: "ふくろがやぶれていますよ。",
      romajiAnswer: "Fukuro ga yaburete imasu yo.",
      acceptedAnswers: [
        "袋が破れていますよ",
        "ふくろがやぶれていますよ",
        "袋が破れています",
        "fukuro ga yaburete imasu yo"
      ],
      explain: "Tự động từ「破れます」(rách) chia sang「破れています」để miêu tả trạng thái chiếc túi đang bị rách trước mắt."
    },
    {
      id: "jp29-d2",
      viPrompt: "Tôi đã lỡ để quên đồ trên giá hành lý của tàu điện mất rồi. (電車の網棚に・忘れ物を・してしまいました)",
      hint: "でんしゃの あみだなに わすれものを + してしまいました",
      jpAnswer: "電車の網棚に忘れ物をしてしまいました。",
      readingAnswer: "でんしゃのあみだなにわすれものをしてしまいました。",
      romajiAnswer: "Densha no amidana ni wasuremono o shite shimaimashita.",
      acceptedAnswers: [
        "電車の網棚に忘れ物をしてしまいました",
        "でんしゃのあみだなにわすれものをしてしまいました",
        "densha no amidana ni wasuremono o shite shimaimashita"
      ],
      explain: "Diễn tả sự tiếc nuối vì lỡ bỏ quên đồ trên giá hành lý tàu điện bằng「忘れ物をしてしまいました」."
    },
    {
      id: "jp29-d3",
      viPrompt: "Tôi đã đánh rơi ví ở đâu đó mất rồi. (どこかで・財布を落としてしまいました)",
      hint: "どこかで + さいふを おとしてしまいました",
      jpAnswer: "どこかで財布を落としてしまいました。",
      readingAnswer: "どこかでさいふをおとしてしまいました。",
      romajiAnswer: "Dokoka de saifu o otoshite shimaimashita.",
      acceptedAnswers: [
        "どこかで財布を落としてしまいました",
        "どこかでさいふをおとしてしまいました",
        "dokoka de saifu o otoshite shimaimashita"
      ],
      explain: "Giữ nguyên trợ từ「で」sau「どこか」(nơi xảy ra hành động đánh rơi) +「落としてしまいました」."
    },
    {
      id: "jp29-d4",
      viPrompt: "Vì đường tắc nên tôi đã không kịp giờ hẹn. (道が込んでいましたから・間に合いませんでした)",
      hint: "みちが こんでいましたから、やくそくの じかんに まにあいませんでした",
      jpAnswer: "道が込んでいましたから、約束の時間に間に合いませんでした。",
      readingAnswer: "みちがこんでいましたから、やくそくのじかんにまにあいませんでした。",
      romajiAnswer: "Michi ga konde imashita kara, yakusoku no jikan ni maniaimasen deshita.",
      acceptedAnswers: [
        "道が込んでいましたから、約束の時間に間に合いませんでした",
        "みちがこんでいましたから、やくそくのじかんにまにあいませんでした",
        "michi ga konde imashita kara, yakusoku no jikan ni maniaimasen deshita"
      ],
      explain: "Trạng thái đường đông tại thời điểm trong quá khứ dùng「道が込んでいました」."
    },
    {
      id: "jp29-d5",
      viPrompt: "Bánh ngọt nhận được từ anh Miller tôi đã ăn hết sạch rồi. (もう全部・食べてしまいました)",
      hint: "ミラーさんに もらった ケーキは もう ぜんぶ たべてしまいました",
      jpAnswer: "ミラーさんにもらったケーキはもう全部食べてしまいました。",
      readingAnswer: "ミラーさんにもらったケーキはもうぜんぶたべてしまいました。",
      romajiAnswer: "Miraa-san ni moratta keeki wa mou zenbu tabete shimaimashita.",
      acceptedAnswers: [
        "ミラーさんにもらったケーキはもう全部食べてしまいました",
        "ミラーさんにもらったケーキはもうぜんぶたべてしまいました",
        "もう全部食べてしまいました",
        "miraa-san ni moratta keeki wa mou zenbu tabete shimaimashita"
      ],
      explain: "Nhấn mạnh sự hoàn tất triệt để với「もう全部 + Vてしまいました」."
    }
  ],
  quiz: [
    {
      id: "jp29-q1",
      q: "Câu 1: このかばんにはポケット（ ＿ ）たくさん付いています。",
      options: ["A. に", "B. も", "C. が", "D. を"],
      correct: 2,
      explain: "Tự động từ chỉ trạng thái「付いています」(có gắn/đính kèm) đi với trợ từ「が」: ポケットがたくさん付いています."
    },
    {
      id: "jp29-q2",
      q: "Câu 2: 切符をなくしたら、駅員（ ＿ ）言ってください。",
      options: ["A. に", "B. を", "C. が", "D. も"],
      correct: 0,
      explain: "Nói/báo với ai dùng trợ từ「に」đánh dấu đối tượng tiếp nhận lời nói: 駅員に言ってください."
    },
    {
      id: "jp29-q3",
      q: "Câu 3: A: パンチはどこですか。 — B: えーと、（ ＿ ）あると思います。",
      options: ["A. どこかで", "B. どこに", "C. どこかに", "D. どこで"],
      correct: 2,
      explain: "Động từ tồn tại「ある」đi với「どこかに」(ở đâu đó — không được lược bỏ trợ từ に)."
    },
    {
      id: "jp29-q4",
      q: "Câu 4: あ、（ ＿ ）が破れていますよ。",
      options: ["A. コップ", "B. 木の枝", "C. 袋", "D. ボタン"],
      correct: 2,
      explain: "「破れます」(rách) dùng cho giấy, vải, túi (袋). コップ đi với 割れます (vỡ), 木の枝 đi với 折れます (gãy), ボタン đi với 外れます (tuột)."
    },
    {
      id: "jp29-q5",
      q: "Câu 5: エアコンが（ ＿ ）から、窓を開けないでください。",
      options: ["A. つきます", "B. つきました", "C. つけます", "D. ついています"],
      correct: 3,
      explain: "Diễn tả trạng thái điều hòa hiện đang bật dùng tự động từ「ついています」."
    },
    {
      id: "jp29-q6",
      q: "Câu 6: この牛乳は砂糖（ ＿ ）入っています。",
      options: ["A. は", "B. を", "C. に", "D. が"],
      correct: 3,
      explain: "Tự động từ「入っています」(có chứa/pha sẵn bên trong) đi với trợ từ「が」: 砂糖が入っています."
    },
    {
      id: "jp29-q7",
      q: "Câu 7: あの人の名前、この間聞いたんですが、忘れて（ ＿ ）。",
      options: ["A. います", "B. します", "C. しまいました", "D. しまいません"],
      correct: 2,
      explain: "Thể hiện sự tiếc nuối vì lỡ quên mất tên người đó rồi:「忘れてしまいました」."
    },
    {
      id: "jp29-q8",
      q: "Câu 8: A: その本、面白いですか。 — B: ええ、私はもう（ ＿ ）から、貸しましょうか。",
      options: ["A. 読みます", "B. 読みません", "C. 読んでしまいます", "D. 読んでしまいました"],
      correct: 3,
      explain: "Đã đọc xong hoàn toàn cuốn sách rồi nên sẵn sàng cho mượn:「もう読んでしまいました」."
    },
    {
      id: "jp29-q9",
      q: "Câu 9: A: 遅かったですね。どうしたんですか。 — B: すみません、道を間違えて（ ＿ ）。",
      options: ["A. います", "B. いたんです", "C. しまいます", "D. しまいました"],
      correct: 3,
      explain: "Xin lỗi vì lỡ đi nhầm đường trong quá khứ:「道を間違えてしまいました」."
    },
    {
      id: "jp29-q10",
      q: "Câu 10: 「家賃は1か月10万円くらいです。」— Cách đọc đúng của từ「家賃」(tiền thuê nhà) là:",
      options: ["A. かちん", "B. うちちん", "C. いえちん", "D. やちん"],
      correct: 3,
      explain: "「家賃」(GIA NHẪM - tiền thuê nhà) có cách đọc đặc biệt là「やちん」."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 30,
  phaseId: "jp4_p1",
  title: "Bài 30: Trạng thái sắp đặt có chủ đích & Chuẩn bị trước (～てあります・～ておきます)",
  summary: "① N1 に N2 が V(tha) てあります (trạng thái sắp đặt) • ② もう V(tha) てあります (đã chuẩn bị sẵn) • ③ Vておきます／～とく (chuẩn bị trước / giữ nguyên trạng thái) • ④ まだ Vています (vẫn còn đang ~)",
  videos: [
    "02. Ngữ pháp - Google Drive.mp4",
    "05. Nghe hiểu - Google Drive.mp4",
    "chữ hán.mp4",
    "từ vựng 1.mp4",
    "từ vựng 2.mp4",
    "đọc hiểu.mp4"
  ],
  vocab: [
    { id: "jp30-v1", kana: "はります", kanji: "貼ります", romaji: "harimasu", hanViet: "THIẾP", meaning: "Dán, đính (dán áp phích, dán tem)", group: "1. Tha động từ sắp đặt & Chuẩn bị" },
    { id: "jp30-v2", kana: "かけます", kanji: "掛けます", romaji: "kakemasu", hanViet: "QUẢI", meaning: "Treo (treo đồng hồ, tranh, mũ lên tường)", group: "1. Tha động từ sắp đặt & Chuẩn bị" },
    { id: "jp30-v3", kana: "かざります", kanji: "飾ります", romaji: "kazarimasu", hanViet: "SỨC", meaning: "Trang trí, trưng bày (hoa, búp bê)", group: "1. Tha động từ sắp đặt & Chuẩn bị" },
    { id: "jp30-v4", kana: "ならべます", kanji: "並べます", romaji: "narabemasu", hanViet: "TỊNH", meaning: "Xếp thành hàng, bày biện (ghế, bát đĩa)", group: "1. Tha động từ sắp đặt & Chuẩn bị" },
    { id: "jp30-v5", kana: "うえます", kanji: "植えます", romaji: "uemasu", hanViet: "THỰC", meaning: "Trồng (trồng cây, hoa)", group: "1. Tha động từ sắp đặt & Chuẩn bị" },
    { id: "jp30-v6", kana: "もどします", kanji: "戻します", romaji: "modoshimasu", hanViet: "LỆ", meaning: "Đưa về, trả lại chỗ cũ (元の所に戻します)", group: "1. Tha động từ sắp đặt & Chuẩn bị" },
    { id: "jp30-v7", kana: "まとめます", kanji: "", romaji: "matomemasu", hanViet: "", meaning: "Gom lại, tổng hợp, tóm tắt", group: "1. Tha động từ sắp đặt & Chuẩn bị" },
    { id: "jp30-v8", kana: "かたづけます", kanji: "片付けます", romaji: "katazukemasu", hanViet: "PHIẾN PHÓ", meaning: "Dọn dẹp, sắp xếp ngăn nắp", group: "1. Tha động từ sắp đặt & Chuẩn bị" },
    { id: "jp30-v9", kana: "しまいます", kanji: "", romaji: "shimaimasu", hanViet: "", meaning: "Cất đi, cất vào (tủ, ngăn kéo)", group: "1. Tha động từ sắp đặt & Chuẩn bị" },
    { id: "jp30-v10", kana: "きめます", kanji: "決めます", romaji: "kimemasu", hanViet: "QUYẾT", meaning: "Quyết định", group: "1. Tha động từ sắp đặt & Chuẩn bị" },
    { id: "jp30-v11", kana: "しらせます", kanji: "知らせます", romaji: "shirasemasu", hanViet: "TRI", meaning: "Thông báo, báo tin cho biết", group: "1. Tha động từ sắp đặt & Chuẩn bị" },
    { id: "jp30-v12", kana: "そうだんします", kanji: "相談します", romaji: "soudan shimasu", hanViet: "TƯƠNG ĐÀM", meaning: "Bàn bạc, thảo luận, hỏi ý kiến", group: "1. Tha động từ sắp đặt & Chuẩn bị" },
    { id: "jp30-v13", kana: "よしゅうします", kanji: "予習します", romaji: "yoshuu shimasu", hanViet: "DỰ TẬP", meaning: "Soạn bài, chuẩn bị bài mới trước khi lên lớp", group: "1. Tha động từ sắp đặt & Chuẩn bị" },
    { id: "jp30-v14", kana: "ふくしゅうします", kanji: "復習します", romaji: "fukushuu shimasu", hanViet: "PHỤC TẬP", meaning: "Ôn tập lại bài cũ", group: "1. Tha động từ sắp đặt & Chuẩn bị" },
    { id: "jp30-v15", kana: "そのままにします", kanji: "", romaji: "sono mama ni shimasu", hanViet: "", meaning: "Cứ để nguyên như thế", group: "1. Tha động từ sắp đặt & Chuẩn bị" },
    { id: "jp30-v16", kana: "めがさめます", kanji: "目が覚めます", romaji: "me ga samemasu", hanViet: "MỤC GIÁC", meaning: "Tỉnh giấc, thức giấc", group: "1. Tha động từ sắp đặt & Chuẩn bị" },

    { id: "jp30-v17", kana: "じゅぎょう", kanji: "授業", romaji: "jugyou", hanViet: "THỤ NGHIỆP", meaning: "Giờ học, tiết học", group: "2. Học tập, Kế hoạch & Văn phòng" },
    { id: "jp30-v18", kana: "こうぎ", kanji: "講義", romaji: "kougi", hanViet: "GIẢNG NGHĨA", meaning: "Bài giảng (bậc đại học)", group: "2. Học tập, Kế hoạch & Văn phòng" },
    { id: "jp30-v19", kana: "ミーティング", kanji: "", romaji: "miitingu", hanViet: "", meaning: "Cuộc họp ngắn", group: "2. Học tập, Kế hoạch & Văn phòng" },
    { id: "jp30-v20", kana: "よてい", kanji: "予定", romaji: "yotei", hanViet: "DỰ ĐỊNH", meaning: "Kế hoạch, dự định, lịch trình", group: "2. Học tập, Kế hoạch & Văn phòng" },
    { id: "jp30-v21", kana: "よていひょう", kanji: "予定表", romaji: "yoteihyou", hanViet: "DỰ ĐỊNH BIỂU", meaning: "Bảng kế hoạch, lịch công tác, thời gian biểu", group: "2. Học tập, Kế hoạch & Văn phòng" },
    { id: "jp30-v22", kana: "おしらせ", kanji: "お知らせ", romaji: "oshirase", hanViet: "TRI", meaning: "Bản thông báo", group: "2. Học tập, Kế hoạch & Văn phòng" },
    { id: "jp30-v23", kana: "あんないしょ", kanji: "案内書", romaji: "annaisho", hanViet: "ÁN NỘI THƯ", meaning: "Tài liệu hướng dẫn, sách chỉ dẫn", group: "2. Học tập, Kế hoạch & Văn phòng" },
    { id: "jp30-v24", kana: "カレンダー", kanji: "", romaji: "karendaa", hanViet: "", meaning: "Lịch, tờ lịch", group: "2. Học tập, Kế hoạch & Văn phòng" },
    { id: "jp30-v25", kana: "ポスター", kanji: "", romaji: "posutaa", hanViet: "", meaning: "Áp phích, tờ quảng cáo", group: "2. Học tập, Kế hoạch & Văn phòng" },
    { id: "jp30-v26", kana: "きぼう", kanji: "希望", romaji: "kibou", hanViet: "HY VỌNG", meaning: "Nguyện vọng, mong muốn", group: "2. Học tập, Kế hoạch & Văn phòng" },

    { id: "jp30-v27", kana: "おこさん", kanji: "お子さん", romaji: "okosan", hanViet: "TỬ", meaning: "Con (cách gọi tôn trọng con của người khác)", group: "3. Đồ đạc & Không gian nhà cửa" },
    { id: "jp30-v28", kana: "ごみばこ", kanji: "ごみ箱", romaji: "gomibako", hanViet: "HƯƠNG", meaning: "Thùng rác", group: "3. Đồ đạc & Không gian nhà cửa" },
    { id: "jp30-v29", kana: "にんぎょう", kanji: "人形", romaji: "ningyou", hanViet: "NHÂN HÌNH", meaning: "Búp bê", group: "3. Đồ đạc & Không gian nhà cửa" },
    { id: "jp30-v30", kana: "かびん", kanji: "花瓶", romaji: "kabin", hanViet: "HOA BÌNH", meaning: "Lọ hoa, bình hoa", group: "3. Đồ đạc & Không gian nhà cửa" },
    { id: "jp30-v31", kana: "かがみ", kanji: "鏡", romaji: "kagami", hanViet: "KÍNH", meaning: "Cái gương", group: "3. Đồ đạc & Không gian nhà cửa" },
    { id: "jp30-v32", kana: "ひきだし", kanji: "引き出し", romaji: "hikidashi", hanViet: "DẪN XUẤT", meaning: "Ngăn kéo", group: "3. Đồ đạc & Không gian nhà cửa" },
    { id: "jp30-v33", kana: "げんかん", kanji: "玄関", romaji: "genkan", hanViet: "HUYỀN QUAN", meaning: "Sảnh hiên, cửa ra vào nhà Nhật", group: "3. Đồ đạc & Không gian nhà cửa" },
    { id: "jp30-v34", kana: "ろうか", kanji: "廊下", romaji: "rouka", hanViet: "LANG HẠ", meaning: "Hành lang", group: "3. Đồ đạc & Không gian nhà cửa" },
    { id: "jp30-v35", kana: "かべ", kanji: "壁", romaji: "kabe", hanViet: "BÍCH", meaning: "Bức tường", group: "3. Đồ đạc & Không gian nhà cửa" },
    { id: "jp30-v36", kana: "いけ", kanji: "池", romaji: "ike", hanViet: "TRÌ", meaning: "Cái ao, hồ nước nhỏ", group: "3. Đồ đạc & Không gian nhà cửa" },
    { id: "jp30-v37", kana: "もとのところ", kanji: "元の所", romaji: "moto no tokoro", hanViet: "NGUYÊN SỞ", meaning: "Chỗ cũ, vị trí ban đầu", group: "3. Đồ đạc & Không gian nhà cửa" },
    { id: "jp30-v38", kana: "まわり", kanji: "周り", romaji: "mawari", hanViet: "CHU", meaning: "Xung quanh", group: "3. Đồ đạc & Không gian nhà cửa" },
    { id: "jp30-v39", kana: "まんなか", kanji: "真ん中", romaji: "mannaka", hanViet: "CHÂN TRUNG", meaning: "Chính giữa, trung tâm", group: "3. Đồ đạc & Không gian nhà cửa" },
    { id: "jp30-v40", kana: "すみ", kanji: "隅", romaji: "sumi", hanViet: "NGUNG", meaning: "Góc (bên trong phòng, góc bàn)", group: "3. Đồ đạc & Không gian nhà cửa" },

    { id: "jp30-v41", kana: "まるい", kanji: "丸い", romaji: "marui", hanViet: "HOÀN", meaning: "Tròn", group: "4. Thiên nhiên, Cảm xúc & Giao tiếp" },
    { id: "jp30-v42", kana: "つき", kanji: "月", romaji: "tsuki", hanViet: "NGUYỆT", meaning: "Mặt trăng", group: "4. Thiên nhiên, Cảm xúc & Giao tiếp" },
    { id: "jp30-v43", kana: "ちきゅう", kanji: "地球", romaji: "chikyuu", hanViet: "ĐỊA CẦU", meaning: "Trái Đất", group: "4. Thiên nhiên, Cảm xúc & Giao tiếp" },
    { id: "jp30-v44", kana: "うれしい", kanji: "", romaji: "ureshii", hanViet: "", meaning: "Vui mừng, hạnh phúc", group: "4. Thiên nhiên, Cảm xúc & Giao tiếp" },
    { id: "jp30-v45", kana: "いや（な）", kanji: "", romaji: "iya (na)", hanViet: "", meaning: "Chán ghét, không ưa, khó chịu", group: "4. Thiên nhiên, Cảm xúc & Giao tiếp" },
    { id: "jp30-v46", kana: "まだ", kanji: "", romaji: "mada", hanViet: "", meaning: "Vẫn còn (+ khẳng định) / Vẫn chưa (+ phủ định)", group: "4. Thiên nhiên, Cảm xúc & Giao tiếp" },
    { id: "jp30-v47", kana: "～ほど", kanji: "", romaji: "-hodo", hanViet: "", meaning: "Khoảng chừng ~", group: "4. Thiên nhiên, Cảm xúc & Giao tiếp" },
    { id: "jp30-v48", kana: "すると", kanji: "", romaji: "suruto", hanViet: "", meaning: "Thế rồi, ngay sau đó", group: "4. Thiên nhiên, Cảm xúc & Giao tiếp" },
    { id: "jp30-v49", kana: "ごくろうさま", kanji: "ご苦労様", romaji: "gokurousama", hanViet: "KHỔ LAO DẠNG", meaning: "Anh/chị đã vất vả rồi (cấp trên khen ngợi cấp dưới)", group: "4. Thiên nhiên, Cảm xúc & Giao tiếp" }
  ],
  grammar: [
    {
      id: "jp30-g1",
      pattern: "N1（địa điểm）に N2 が + Tha động từ（他動詞）てあります",
      title: "1.「V(tha) てあります」— Trạng thái tồn tại do bàn tay con người sắp đặt có chủ đích",
      explain: "Diễn tả kết quả của một hành động do ai đó CỐ Ý thực hiện nhằm mục đích cụ thể (trang trí, thông báo, cất giữ…) vẫn đang hiện hữu trước mắt. Động từ dùng ở đây luôn là THA ĐỘNG TỪ, nhưng tân ngữ N2 được chuyển sang trợ từ「が」(hoặc đưa lên đầu câu làm chủ đề「N2 は N1 に Vてあります」).",
      notes: [
        "So sánh với Bài 29:「窓が開いています」(Tự động từ — chỉ tả khách quan cửa đang mở) ≠「窓が開けてあります」(Tha động từ — ai đó cố tình mở sẵn cửa cho thoáng khí).",
        "Không chia「Vてあります」ở dạng mệnh lệnh hay quá khứ khi tả trạng thái hiện tại."
      ],
      examples: [
        { jp: "壁に帽子が掛けてあります。", reading: "かべに ぼうしが かけてあります。", romaji: "Kabe ni boushi ga kakete arimasu.", vi: "Trên tường có treo sẵn chiếc mũ." },
        { jp: "テーブルの周りにいすが並べてあります。", reading: "テーブルの まわりに いすが ならべてあります。", romaji: "Teeburu no mawari ni isu ga narabete arimasu.", vi: "Xung quanh bàn có xếp sẵn những chiếc ghế." },
        { jp: "ミラーさんから来た手紙は机の引き出しにしまってあります。", reading: "ミラーさんから きた てがみは つくえの ひきだしに しまってあります。", romaji: "Miraa-san kara kita tegami wa tsukue no hikidashi ni shimatte arimasu.", vi: "Bức thư gửi từ anh Miller thì được cất kỹ trong ngăn kéo bàn." }
      ]
    },
    {
      id: "jp30-g2",
      pattern: "もう N は／を + Tha động từ（他動詞）てあります",
      title: "2.「もう V(tha) てあります」— Đã chuẩn bị sẵn sàng xong xuôi rồi",
      explain: "Khi trả lời câu hỏi về công tác chuẩn bị (đặt khách sạn, mua vé, báo lịch họp, dọn phòng…), dùng「もう Vてあります」để nhấn mạnh việc đó không chỉ làm rồi mà kết quả chuẩn bị hiện đã sẵn sàng hoàn hảo.",
      notes: [
        "Tập trung vào KẾT QUẢ SẴN SÀNG ở thời điểm nói (ví dụ: ホテルはもう予約してあります = Khách sạn đã đặt sẵn rồi, cứ yên tâm!)."
      ],
      examples: [
        { jp: "ホテルはもう予約してあります。", reading: "ホテルは もう よやくしてあります。", romaji: "Hoteru wa mou yoyaku shite arimasu.", vi: "Khách sạn thì tôi đã đặt sẵn sàng rồi." },
        { jp: "旅行の切符はもう買いましたか。— はい、もう買ってあります。", reading: "りょこうの きっぷは もう かいましたか。— はい、もう かってあります。", romaji: "Ryokou no kippu wa mou kaimashita ka. — Hai, mou katte arimasu.", vi: "Vé cho chuyến du lịch bạn mua chưa? — Vâng, tôi mua sẵn rồi." }
      ]
    },
    {
      id: "jp30-g3",
      pattern: "Vて おきます（Khẩu ngữ: ～とく／～といて）",
      title: "3.「Vておきます」— Làm trước để chuẩn bị / Dọn dẹp sau khi dùng / Cứ để nguyên thế",
      explain: "Ba cách dùng cốt lõi của「Vておきます」: ① Thực hiện trước một hành động để chuẩn bị cho việc sắp tới (予習しておきます); ② Thực hiện biện pháp xử lý/thu dọn sau khi dùng xong để sẵn sàng cho lần sau (元の所に戻しておきます); ③ Duy trì, giữ nguyên một trạng thái tạm thời (そのままにしておいてください).",
      notes: [
        "Trong khẩu ngữ hàng ngày,「～ておきます」thường rút gọn thành「～ときます」(～ておいて → ～といて; ～でおいて → ～どいて), ví dụ: そこに置いといてください / ドアを開けといて.",
        "Khác với「Vてあります」(chỉ trạng thái),「Vておきます」chỉ HÀNH ĐỘNG nên chia được ở quá khứ (～ておきました) và yêu cầu (～ておいてください)."
      ],
      examples: [
        { jp: "授業の前に、予習しておきます。", reading: "じゅぎょうの まえに、よしゅうしておきます。", romaji: "Jugyou no mae ni, yoshuu shite okimasu.", vi: "Trước giờ học, tôi chuẩn bị bài mới trước." },
        { jp: "はさみを使ったら、元の所に戻しておいてください。", reading: "はさみを つかったら、もとの ところに もどしておいてください。", romaji: "Hasami o tsukattara, moto no tokoro ni modoshite oite kudasai.", vi: "Dùng kéo xong bạn nhớ cất trả lại chỗ cũ nhé." },
        { jp: "明日会議がありますから、いすはこのままにしておいてください。", reading: "あした かいぎが ありますから、いすは このままに しておいてください。", romaji: "Ashita kaigi ga arimasu kara, isu wa kono mama ni shite oite kudasai.", vi: "Vì ngày mai có cuộc họp nên ghế cứ để nguyên như thế này giúp tôi nhé." }
      ]
    },
    {
      id: "jp30-g4",
      pattern: "まだ + Vています  &  それは ～ですね",
      title: "4.「まだ Vています」(Vẫn còn đang ~) & Phản hồi cảm thán「それは～」",
      explain: "①「まだ」đi với động từ khẳng định「Vています」có nghĩa là 'vẫn còn đang tiếp diễn' (trời vẫn đang mưa, tôi vẫn đang dùng…). ② Đại từ「それ」trong「それはいいですね／それはおめでとうございます／それはいけませんね」thay thế cho toàn bộ câu chuyện người đối diện vừa chia sẻ để bày tỏ sự đồng cảm.",
      notes: [
        "Phân biệt:「まだ見ています」(vẫn đang xem) ≠「まだ見ていません」(vẫn chưa xem)."
      ],
      examples: [
        { jp: "テレビを消してもいいですか。— いいえ、まだ見ていますから、そのままにしておいてください。", reading: "テレビを けしてもいいですか。— いいえ、まだ みていますから、そのままに しておいてください。", romaji: "Terebi o keshite mo ii desu ka. — Iie, mada mite imasu kara, sono mama ni shite oite kudasai.", vi: "Tôi tắt tivi được không? — Đừng, tôi vẫn đang xem nên cứ để nguyên thế nhé." },
        { jp: "来月から大阪の本社に転勤なんです。— それはおめでとうございます。", reading: "らいげつから おおさかの ほんしゃに てんきんなんです。— それは おめでとうございます。", romaji: "Raigetsu kara Oosaka no honsha ni tenkin na n desu. — Sore wa omedetou gozaimasu.", vi: "Từ tháng sau tôi chuyển công tác về trụ sở chính ở Osaka đấy. — Thế thì xin chúc mừng anh nhé!" }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 30: Ngôi nhà có 560 chiếc đồng hồ (日本でいちばん時計が多い家)",
    context: "Cuộc trò chuyện thú vị với ông Akashige ở thành phố Fukuyama (tỉnh Hiroshima) — chủ nhân ngôi nhà sưu tầm 560 chiếc đồng hồ cổ (dựa theo bài Đọc hiểu Bài 30).",
    contextVi: "Cuộc trò chuyện thú vị với ông Akashige ở thành phố Fukuyama (tỉnh Hiroshima) — chủ nhân ngôi nhà sưu tầm 560 chiếc đồng hồ cổ (dựa theo bài Đọc hiểu Bài 30).",
    lines: [
      {
        speaker: "記者",
        jp: "赤繁さんのうちには、壁にたくさんの時計が掛けてありますね。全部でいくつあるんですか。",
        reading: "あかしげさんの うちには、かべに たくさんの とけいが かけてありますね。ぜんぶで いくつ あるんですか。",
        romaji: "Akashige-san no uchi niwa, kabe ni takusan no tokei ga kakete arimasu ne. Zenbu de ikutsu aru n desu ka.",
        vi: "Trong nhà bác Akashige trên tường treo nhiều đồng hồ quá nhỉ. Tổng cộng có bao nhiêu chiếc vậy ạ?"
      },
      {
        speaker: "赤繁",
        jp: "時間を音で知らせる時計が560あります。もう部屋がいっぱいで、押し入れにも積んでありますよ。",
        reading: "じかんを おとで しらせる とけいが ごひゃくろくじゅう あります。もう へやが いっぱいで、おしいれにも つんでありますよ。",
        romaji: "Jikan o oto de shiraseru tokei ga gohyaku-rokujuu arimasu. Mou heya ga ippai de, oshiire ni mo tsunde arimasu yo.",
        vi: "Có 560 chiếc đồng hồ điểm chuông báo giờ đấy. Các phòng đều chật kín rồi nên trong tủ tường cũng xếp chồng đầy bên trong."
      },
      {
        speaker: "記者",
        jp: "ほとんど古い時計ですね。そのままにしておいても動きますか。",
        reading: "ほとんど ふるい とけいですね。そのままに しておいても うごきますか。",
        romaji: "Hotondo furui tokei desu ne. Sono mama ni shite oite mo ugokimasu ka.",
        vi: "Hầu hết đều là đồng hồ cổ nhỉ. Cứ để nguyên như thế chúng có chạy không ạ?"
      },
      {
        speaker: "赤繁",
        jp: "いいえ、そのままにしておくと、止まってしまいますから、毎日1日中ねじを巻いています。",
        reading: "いいえ、そのままに しておくと、とまってしまいますから、まいにち いちにちじゅう ねじを まいています。",
        romaji: "Iie, sono mama ni shite oku to, tomatte shimaimasu kara, mainichi ichinichijuu neji o maite imasu.",
        vi: "Không đâu, nếu cứ để nguyên thì chúng sẽ dừng chạy mất, nên ngày nào suốt cả ngày tôi cũng phải lên dây cót."
      },
      {
        speaker: "記者",
        jp: "夜は時計の音がうるさくないですか。将来、時計の博物館を作りたいと思っていますか。",
        reading: "よるは とけいの おとが うるさくないですか。しょうらい、とけいの はくぶつかんを つくりたいと おもっていますか。",
        romaji: "Yoru wa tokei no oto ga urusakunai desu ka. Shourai, tokei no hakubutsukan o tsukuritai to omotte imasu ka.",
        vi: "Ban đêm tiếng đồng hồ có ồn không bác? Tương lai bác có muốn lập một bảo tàng đồng hồ không ạ?"
      },
      {
        speaker: "赤繁",
        jp: "好きな時計の音ですから、音楽と同じですよ。博物館は作りたいですが、今はお金がありませんから、しばらくこのままにしておきます。",
        reading: "すきな とけいの おとですから、おんがくと おなじですよ。はくぶつかんは つくりたいですが、いまは おかねが ありませんから、しばらく このままに しておきます。",
        romaji: "Suki na tokei no oto desu kara, ongaku to onaji desu yo. Hakubutsukan wa tsukuritai desu ga, ima wa okane ga arimasen kara, shibaraku kono mama ni shite okimasu.",
        vi: "Vì là tiếng đồng hồ mình yêu thích nên nghe chẳng khác nào âm nhạc cả. Bảo tàng thì tôi cũng muốn mở, nhưng hiện chưa có kinh phí nên tạm thời tôi cứ để nguyên thế này đã."
      }
    ]
  },
  drills: [
    {
      id: "jp30-d1",
      viPrompt: "Ở góc phòng có đặt sẵn thùng rác. (部屋の隅に・ごみ箱が置いてあります)",
      hint: "へやの すみに ごみばこが + おいてあります",
      jpAnswer: "部屋の隅にごみ箱が置いてあります。",
      readingAnswer: "へやのすみにごみばこがおいてあります。",
      romajiAnswer: "Heya no sumi ni gomibako ga oite arimasu.",
      acceptedAnswers: [
        "部屋の隅にごみ箱が置いてあります",
        "部屋のすみごみ箱が置いてあります",
        "部屋のすみにごみ箱が置いてあります",
        "へやのすみにごみばこがおいてあります",
        "heya no sumi ni gomibako ga oite arimasu"
      ],
      explain: "Tha động từ「置きます」(đặt) chia sang「置いてあります」với tân ngữ đi cùng「が」để diễn tả trạng thái được bố trí có chủ đích."
    },
    {
      id: "jp30-d2",
      viPrompt: "Trên lịch có ghi sẵn kế hoạch của tháng này. (カレンダーに・今月の予定が書いてあります)",
      hint: "カレンダーに こんげつの よていが + かいてあります",
      jpAnswer: "カレンダーに今月の予定が書いてあります。",
      readingAnswer: "カレンダーにこんげつのよていがかいてあります。",
      romajiAnswer: "Karendaa ni kongetsu no yotei ga kaite arimasu.",
      acceptedAnswers: [
        "カレンダーに今月の予定が書いてあります",
        "カレンダーにこんげつのよていがかいてあります",
        "karendaa ni kongetsu no yotei ga kaite arimasu"
      ],
      explain: "Ai đó đã chủ động ghi lịch trình lên tờ lịch để theo dõi nên dùng「予定が書いてあります」."
    },
    {
      id: "jp30-d3",
      viPrompt: "Trước khi đi du lịch, tôi sẽ mua vé trước. (旅行の前に・切符を買っておきます)",
      hint: "りょこうの まえに きっぷを + かっておきます",
      jpAnswer: "旅行の前に切符を買っておきます。",
      readingAnswer: "りょこうのまえにきっぷをかっておきます。",
      romajiAnswer: "Ryokou no mae ni kippu o katte okimasu.",
      acceptedAnswers: [
        "旅行の前に切符を買っておきます",
        "りょこうのまえにきっぷをかっておきます",
        "旅行のまえに切符を買っておきます",
        "ryokou no mae ni kippu o katte okimasu"
      ],
      explain: "Thực hiện hành động chuẩn bị trước cho chuyến du lịch dùng「Vておきます」: 切符を買っておきます."
    },
    {
      id: "jp30-d4",
      viPrompt: "Dùng kéo xong bạn hãy cất trả lại chỗ cũ nhé. (元の所に・戻しておいてください)",
      hint: "はさみを つかったら、もとの ところに もどしておいてください",
      jpAnswer: "はさみを使ったら、元の所に戻しておいてください。",
      readingAnswer: "はさみをつかったら、もとのところにもどしておいてください。",
      romajiAnswer: "Hasami o tsukattara, moto no tokoro ni modoshite oite kudasai.",
      acceptedAnswers: [
        "はさみを使ったら、元の所に戻しておいてください",
        "はさみをつかったら、もとのところにもどしておいてください",
        "hasami o tsukattara, moto no tokoro ni modoshite oite kudasai"
      ],
      explain: "Xử lý/thu dọn đồ vật về vị trí ban đầu sau khi dùng để tiện cho lần tới:「元の所に戻しておいてください」."
    },
    {
      id: "jp30-d5",
      viPrompt: "Vì tôi vẫn đang sử dụng nên xin cứ để nguyên như thế. (まだ使っていますから・そのままにしておいてください)",
      hint: "まだ つかっていますから、そのままに しておいてください",
      jpAnswer: "まだ使っていますから、そのままにしておいてください。",
      readingAnswer: "まだつかっていますから、そのままにしておいてください。",
      romajiAnswer: "Mada tsukatte imasu kara, sono mama ni shite oite kudasai.",
      acceptedAnswers: [
        "まだ使っていますから、そのままにしておいてください",
        "まだつかっていますから、そのままにしておいてください",
        "mada tsukatte imasu kara, sono mama ni shite oite kudasai"
      ],
      explain: "Kết hợp「まだ Vています」(vẫn còn đang dùng) với「そのままにしておいてください」(cứ để nguyên trạng thái đó)."
    }
  ],
  quiz: [
    {
      id: "jp30-q1",
      q: "Câu 1: 封筒に切手を（ ＿ ）ください。",
      options: ["A. 掛けて", "B. 飾って", "C. 貼って", "D. 置いて"],
      correct: 2,
      explain: "Dán tem lên phong bì dùng động từ「貼ります」(はります → 貼ってください)."
    },
    {
      id: "jp30-q2",
      q: "Câu 2: 壁に帽子が（ ＿ ）あります。",
      options: ["A. 掛けて", "B. かぶって", "C. 貼って", "D. 置いて"],
      correct: 0,
      explain: "Treo mũ/đồng hồ lên tường dùng tha động từ「掛けます」→「壁に帽子が掛けてあります」."
    },
    {
      id: "jp30-q3",
      q: "Câu 3: 部屋はもう（ ＿ ）。",
      options: ["A. 片付けましたか", "B. 洗いましたか", "C. まとめましたか", "D. 拾いましたか"],
      correct: 0,
      explain: "Dọn dẹp phòng ốc ngăn nắp dùng động từ「片付けます」(部屋はもう片付けましたか)."
    },
    {
      id: "jp30-q4",
      q: "Câu 4: わたしが借りたお金はすぐ（ ＿ ）。",
      options: ["A. 戻します", "B. 払います", "C. あげます", "D. 返します"],
      correct: 3,
      explain: "Trả lại tiền/đồ đã vay mượn của người khác dùng「返します」(かえします), còn「戻します」là đặt đồ vật về vị trí cũ."
    },
    {
      id: "jp30-q5",
      q: "Câu 5: 部屋の（ ＿ ）にごみ箱が置いてあります。",
      options: ["A. すみ", "B. 上", "C. かど", "D. 下"],
      correct: 0,
      explain: "Góc bên trong căn phòng dùng「隅」(すみ), còn「角」(かど) là góc ngoài/ngã rẽ đường phố hoặc góc nhọn bàn."
    },
    {
      id: "jp30-q6",
      q: "Câu 6: 交番に町の地図が貼って（ ＿ ）。",
      options: ["A. おきます", "B. おきました", "C. あります", "D. ありました"],
      correct: 2,
      explain: "Cấu trúc「N1 に N2 が V(tha) てあります」miêu tả trạng thái tấm bản đồ đang được dán sẵn ở đồn cảnh sát."
    },
    {
      id: "jp30-q7",
      q: "Câu 7: はさみを使ったら、元の所に戻して（ ＿ ）ください。",
      options: ["A. あって", "B. 帰って", "C. おいて", "D. 来て"],
      correct: 2,
      explain: "Cất đồ về vị trí cũ để chuẩn bị cho lần dùng sau dùng「Vておいてください」: 戻しておいてください."
    },
    {
      id: "jp30-q8",
      q: "Câu 8: A: テレビを消してもいいですか。 — B: いいえ、（ ＿ ）見ていますから、そのままにしておいてください。",
      options: ["A. まだ", "B. 今", "C. もう", "D. あと"],
      correct: 0,
      explain: "「まだ + Vています」diễn tả hành động vẫn còn đang tiếp diễn:「まだ見ていますから」(vì tôi vẫn đang xem)."
    },
    {
      id: "jp30-q9",
      q: "Câu 9: テーブルの周り（ ＿ ）いすが並べてあります。",
      options: ["A. で", "B. の", "C. を", "D. に"],
      correct: 3,
      explain: "Địa điểm tồn tại của trạng thái「Vてあります」được đánh dấu bằng trợ từ「に」: テーブルの周りにいすが並べてあります."
    },
    {
      id: "jp30-q10",
      q: "Câu 10: 明日会議がありますから、いすはこのままに（ ＿ ）おいてください。",
      options: ["A. する", "B. して", "C. した", "D. し"],
      correct: 1,
      explain: "Cụm cố định「このままにしておいてください」(xin cứ để nguyên như thế này)."
    }
  ]
});
