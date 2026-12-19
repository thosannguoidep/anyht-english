// Dũng Mori × Minna no Nihongo II JLPT N4 Curriculum — Phase 3 (Lessons 36 – 40)
// Chặng 3: Mục đích ～ように, Thể Bị Động (受身形), Danh từ hóa の, Nguyên nhân ～て/～ので & Câu hỏi gián tiếp ～か/～かどうか

window.registerJpN4Lesson({
  lesson: 36,
  phaseId: "jp4_p3",
  title: "Bài 36: Mục đích ～ように, Biến đổi năng lực ～ようになります & Thói quen ～ようにしています",
  summary: "① V1(る／ない) ように、V2 • ② Vるように／Vなく なります • ③ V(る／ない) ようにしています • ④ V(る／ない) ようにしてください • ⑤ N1 とか N2（とか）",
  videos: [
    "01. Chữ hán - Google Drive.mp4",
    "02. Ngữ pháp - Google Drive.mp4",
    "nghe hiểu.mp4",
    "từ vựng 2.mp4",
    "từ vựng.mp4",
    "đọc hiểu.mp4"
  ],
  vocab: [
    { id: "jp36-v1", kana: "とどきます", kanji: "届きます", romaji: "todokimasu", hanViet: "ĐÁO", meaning: "Được gửi đến, được chuyển đến (hành lý, thư từ)", group: "1. Động từ & Biến đổi trạng thái" },
    { id: "jp36-v2", kana: "でます", kanji: "出ます", romaji: "demasu", hanViet: "XUẤT", meaning: "Tham gia, tham dự (trận đấu: 試合に出ます)", group: "1. Động từ & Biến đổi trạng thái" },
    { id: "jp36-v3", kana: "うちます", kanji: "打ちます", romaji: "uchimasu", hanViet: "ĐẢ", meaning: "Đánh máy, gõ phím (ワープロ／パソコンを打ちます)", group: "1. Động từ & Biến đổi trạng thái" },
    { id: "jp36-v4", kana: "ちょきんします", kanji: "貯金します", romaji: "chokin shimasu", hanViet: "TRỮ KIM", meaning: "Tiết kiệm tiền, để dành tiền", group: "1. Động từ & Biến đổi trạng thái" },
    { id: "jp36-v5", kana: "ふとります", kanji: "太ります", romaji: "futorimasu", hanViet: "THÁI", meaning: "Béo lên, tăng cân", group: "1. Động từ & Biến đổi trạng thái" },
    { id: "jp36-v6", kana: "やせます", kanji: "痩せます", romaji: "yasemasu", hanViet: "SẤU", meaning: "Gầy đi, giảm cân", group: "1. Động từ & Biến đổi trạng thái" },
    { id: "jp36-v7", kana: "すぎます", kanji: "過ぎます", romaji: "sugimasu", hanViet: "QUÁ", meaning: "Quá, vượt qua (giờ giấc: ７時を過ぎます)", group: "1. Động từ & Biến đổi trạng thái" },
    { id: "jp36-v8", kana: "なれます", kanji: "慣れます", romaji: "naremasu", hanViet: "QUÁN", meaning: "Quen với, thích nghi với (習慣に慣れます)", group: "1. Động từ & Biến đổi trạng thái" },
    { id: "jp36-v9", kana: "はこびます", kanji: "運びます", romaji: "hakobimasu", hanViet: "VẬN", meaning: "Vận chuyển, chuyên chở", group: "1. Động từ & Biến đổi trạng thái" },
    { id: "jp36-v10", kana: "とびます", kanji: "飛びます", romaji: "tobimasu", hanViet: "PHI", meaning: "Bay", group: "1. Động từ & Biến đổi trạng thái" },
    { id: "jp36-v11", kana: "チャレンジします", kanji: "", romaji: "charenji shimasu", hanViet: "", meaning: "Thử thách, chinh phục (～にチャレンジします)", group: "1. Động từ & Biến đổi trạng thái" },
    { id: "jp36-v12", kana: "していらっしゃいます", kanji: "", romaji: "shite irasshaimasu", hanViet: "", meaning: "Đang làm (tôn kính ngữ của しています)", group: "1. Động từ & Biến đổi trạng thái" },

    { id: "jp36-v13", kana: "かたい", kanji: "硬い／固い", romaji: "katai", hanViet: "NGẠNH / CỐ", meaning: "Cứng, rắn", group: "2. Tính từ, Phó từ & Biểu đạt" },
    { id: "jp36-v14", kana: "やわらかい", kanji: "軟らかい", romaji: "yawarakai", hanViet: "NHUYỄN", meaning: "Mềm", group: "2. Tính từ, Phó từ & Biểu đạt" },
    { id: "jp36-v15", kana: "とくべつ（な）", kanji: "特別（な）", romaji: "tokubetsu (na)", hanViet: "ĐẶC BIỆT", meaning: "Đặc biệt", group: "2. Tính từ, Phó từ & Biểu đạt" },
    { id: "jp36-v16", kana: "あんぜん（な）", kanji: "安全（な）", romaji: "anzen (na)", hanViet: "AN TOÀN", meaning: "An toàn", group: "2. Tính từ, Phó từ & Biểu đạt" },
    { id: "jp36-v17", kana: "やっと", kanji: "", romaji: "yatto", hanViet: "", meaning: "Cuối cùng thì (sau nhiều nỗ lực chờ đợi)", group: "2. Tính từ, Phó từ & Biểu đạt" },
    { id: "jp36-v18", kana: "かなり", kanji: "", romaji: "kanari", hanViet: "", meaning: "Khá, tương đối (mức độ cao hơn 少し)", group: "2. Tính từ, Phó từ & Biểu đạt" },
    { id: "jp36-v19", kana: "かならず", kanji: "必ず", romaji: "kanarazu", hanViet: "TẤT", meaning: "Nhất định, luôn luôn (đi với câu khẳng định)", group: "2. Tính từ, Phó từ & Biểu đạt" },
    { id: "jp36-v20", kana: "ぜったいに", kanji: "絶対に", romaji: "zettai ni", hanViet: "TUYỆT ĐỐI", meaning: "Tuyệt đối (thường đi với phủ định: 絶対に～ない)", group: "2. Tính từ, Phó từ & Biểu đạt" },
    { id: "jp36-v21", kana: "じょうずに", kanji: "上手に", romaji: "jouzu ni", hanViet: "THƯỢNG THỦ", meaning: "Một cách giỏi giang, khéo léo", group: "2. Tính từ, Phó từ & Biểu đạt" },
    { id: "jp36-v22", kana: "できるだけ", kanji: "", romaji: "dekiru dake", hanViet: "", meaning: "Cố gắng hết mức có thể, trong khả năng có thể", group: "2. Tính từ, Phó từ & Biểu đạt" },
    { id: "jp36-v23", kana: "このごろ", kanji: "この頃", romaji: "konogoro", hanViet: "KHOẢNH", meaning: "Gần đây, dạo này", group: "2. Tính từ, Phó từ & Biểu đạt" },
    { id: "jp36-v24", kana: "そのほうが～", kanji: "", romaji: "sono hou ga...", hanViet: "", meaning: "Làm như thế thì ~ hơn", group: "2. Tính từ, Phó từ & Biểu đạt" },
    { id: "jp36-v25", kana: "～とか、～とか", kanji: "", romaji: "...toka, ...toka", hanViet: "", meaning: "Nào là ~, nào là ~ (liệt kê ví dụ trong hội thoại)", group: "2. Tính từ, Phó từ & Biểu đạt" },

    { id: "jp36-v26", kana: "でんし～", kanji: "電子～", romaji: "denshi-", hanViet: "ĐIỆN TỬ", meaning: "～ điện tử (ví dụ: 電子辞書 = kim từ điển)", group: "3. Sức khỏe, Thể thao & Đời sống" },
    { id: "jp36-v27", kana: "けいたい～", kanji: "携帯～", romaji: "keitai-", hanViet: "HUỀ ĐỚI", meaning: "～ cầm tay, di động (携帯電話)", group: "3. Sức khỏe, Thể thao & Đời sống" },
    { id: "jp36-v28", kana: "こうじょう", kanji: "工場", romaji: "koujou", hanViet: "CÔNG TRƯỜNG", meaning: "Nhà máy, phân xưởng", group: "3. Sức khỏe, Thể thao & Đời sống" },
    { id: "jp36-v29", kana: "けんこう", kanji: "健康", romaji: "kenkou", hanViet: "KIỆN KHANG", meaning: "Sức khỏe", group: "3. Sức khỏe, Thể thao & Đời sống" },
    { id: "jp36-v30", kana: "けんどう", kanji: "剣道", romaji: "kendou", hanViet: "KIẾM ĐẠO", meaning: "Kiếm đạo Nhật Bản", group: "3. Sức khỏe, Thể thao & Đời sống" },
    { id: "jp36-v31", kana: "すいえい", kanji: "水泳", romaji: "suiei", hanViet: "THỦY VỊNH", meaning: "Môn bơi lội", group: "3. Sức khỏe, Thể thao & Đời sống" },
    { id: "jp36-v32", kana: "タンゴ", kanji: "", romaji: "tango", hanViet: "", meaning: "Điệu nhảy Tango", group: "3. Sức khỏe, Thể thao & Đời sống" },
    { id: "jp36-v33", kana: "まいしゅう", kanji: "毎週", romaji: "maishuu", hanViet: "MỖI CHU", meaning: "Hàng tuần", group: "3. Sức khỏe, Thể thao & Đời sống" },
    { id: "jp36-v34", kana: "まいつき", kanji: "毎月", romaji: "maitsuki", hanViet: "MỖI NGUYỆT", meaning: "Hàng tháng", group: "3. Sức khỏe, Thể thao & Đời sống" },
    { id: "jp36-v35", kana: "まいとし／まいねん", kanji: "毎年", romaji: "maitoshi / mainen", hanViet: "MỖI NIÊN", meaning: "Hàng năm", group: "3. Sức khỏe, Thể thao & Đời sống" },
    { id: "jp36-v36", kana: "おきゃくさま", kanji: "お客様", romaji: "okyakusama", hanViet: "KHÁCH DẠNG", meaning: "Quý khách, khách hàng", group: "3. Sức khỏe, Thể thao & Đời sống" },
    { id: "jp36-v37", kana: "きもち", kanji: "気持ち", romaji: "kimochi", hanViet: "KHÍ TRÌ", meaning: "Cảm giác, tâm trạng, tinh thần", group: "3. Sức khỏe, Thể thao & Đời sống" },

    { id: "jp36-v38", kana: "のりもの", kanji: "乗り物", romaji: "norimono", hanViet: "THỪA VẬT", meaning: "Phương tiện giao thông, đi lại", group: "4. Phương tiện, Lịch sử & Vũ trụ" },
    { id: "jp36-v39", kana: "れきし", kanji: "歴史", romaji: "rekishi", hanViet: "LỊCH SỬ", meaning: "Lịch sử", group: "4. Phương tiện, Lịch sử & Vũ trụ" },
    { id: "jp36-v40", kana: "～せいき", kanji: "～世紀", romaji: "-seiki", hanViet: "THẾ KỶ", meaning: "Thế kỷ ～", group: "4. Phương tiện, Lịch sử & Vũ trụ" },
    { id: "jp36-v41", kana: "とおく", kanji: "遠く", romaji: "tooku", hanViet: "VIỄN", meaning: "Xa, nơi xa", group: "4. Phương tiện, Lịch sử & Vũ trụ" },
    { id: "jp36-v42", kana: "きしゃ", kanji: "汽車", romaji: "kisha", hanViet: "KHÍ XA", meaning: "Tàu hỏa chạy bằng hơi nước", group: "4. Phương tiện, Lịch sử & Vũ trụ" },
    { id: "jp36-v43", kana: "きせん", kanji: "汽船", romaji: "kisen", hanViet: "KHÍ THUYỀN", meaning: "Tàu thủy chạy bằng hơi nước", group: "4. Phương tiện, Lịch sử & Vũ trụ" },
    { id: "jp36-v44", kana: "おおぜいの（ひと）", kanji: "大勢の（人）", romaji: "oozei no (hito)", hanViet: "ĐẠI THẾ (NHÂN)", meaning: "Đông người, nhiều người", group: "4. Phương tiện, Lịch sử & Vũ trụ" },
    { id: "jp36-v45", kana: "うちゅう", kanji: "宇宙", romaji: "uchuu", hanViet: "VŨ TRỤ", meaning: "Vũ trụ", group: "4. Phương tiện, Lịch sử & Vũ trụ" },
    { id: "jp36-v46", kana: "ちきゅう", kanji: "地球", romaji: "chikyuu", hanViet: "ĐỊA CẦU", meaning: "Trái đất", group: "4. Phương tiện, Lịch sử & Vũ trụ" }
  ],
  grammar: [
    {
      id: "jp36-g1",
      pattern: "V1（る／ない）ように、V2",
      title: "1. Chỉ mục đích hướng tới trạng thái: Để V1 thì làm V2",
      explain: "V1 biểu thị một trạng thái là mục tiêu hướng tới, còn V2 biểu thị hành động có ý chí nhằm đạt được mục tiêu đó. Dịch là: 'Để (có thể / không bị) V1, tôi thực hiện V2'.",
      notes: [
        "V1 PHẢI là động từ phi ý chí (không phụ thuộc trực tiếp ý muốn chủ quan): động từ thể khả năng (話せる、読める、泳げる), động từ tự động/trạng thái (わかる、見える、聞こえる、届く、治る、なる), hoặc động từ ở thể phủ định (忘れない、風邪をひかない、遅れない).",
        "Không dùng V1 là động từ có ý chí ở thể từ điển (ví dụ KHÔNG nói 勉強するように mà phải dùng 勉強するために ở Bài 42)."
      ],
      examples: [
        { jp: "新聞が読めるように、漢字を勉強しています。", reading: "しんぶんがよめるように、かんじをべんきょうしています。", romaji: "Shinbun ga yomeru you ni, kanji o benkyou shite imasu.", vi: "Tôi đang học chữ Hán để có thể đọc được báo." },
        { jp: "先生の声がよく聞こえるように、前の席に座りましょう。", reading: "せんせいのこえがよくきこえるように、まえのせきにすわりましょう。", romaji: "Sensei no koe ga yoku kikoeru you ni, mae no seki ni suwarimashou.", vi: "Chúng ta hãy ngồi ở hàng ghế đầu để nghe rõ giọng của thầy giáo." },
        { jp: "大切な約束を忘れないように、メモしておきます。", reading: "たいせつなやくそくをわすれないように、メモしておきます。", romaji: "Taisetsu na yakusoku o wasurenai you ni, memo shite okimasu.", vi: "Tôi ghi chú sẵn để không quên cuộc hẹn quan trọng." }
      ]
    },
    {
      id: "jp36-g2",
      pattern: "V（る）ように なります ／ V（ない→なく）なります",
      title: "2. Sự biến đổi năng lực & thói quen: Đã có thể làm được / Không còn làm được nữa",
      explain: "Diễn tả sự chuyển biến từ trạng thái không thể làm được sang có thể làm được (～ようになります), hoặc ngược lại từ làm được sang không thể làm được nữa (～なくなります).",
      notes: [
        "Thường đi với động từ thể khả năng hoặc わかる・見える・聞こえる. Ngoài ra, khi đi với động từ thường (食べる、歩く...), mẫu này diễn tả một thói quen mới được hình thành hoặc một thói quen cũ không còn nữa.",
        "Khi trả lời phủ định cho câu hỏi「～ようになりましたか」, phải trả lời「いいえ、まだ V(khả năng)ません」(ví dụ: いいえ、まだ書けません), tuyệt đối không dùng まだ～なっていません."
      ],
      examples: [
        { jp: "毎日練習しましたから、やっと泳げるようになりました。", reading: "まいにちれんしゅうしましたから、やっとおよげるようになりました。", romaji: "Mainichi renshuu shimashita kara, yatto oyogeru you ni narimashita.", vi: "Vì luyện tập mỗi ngày nên cuối cùng tôi đã có thể bơi được." },
        { jp: "太りましたから、好きな服が着られなくなりました。", reading: "ふとりましたから、すきなふくがきられなくなりました。", romaji: "Futorimashita kara, suki na fuku ga kirarenaku narimashita.", vi: "Vì béo lên nên tôi không còn mặc vừa bộ đồ yêu thích nữa." },
        { jp: "漢字が書けるようになりましたか。— いいえ、まだあまり書けません。", reading: "かんじがかけるようになりましたか。— いいえ、まだあまりかけません。", romaji: "Kanji ga kakeru you ni narimashita ka. — Iie, mada amari kakemasen.", vi: "Bạn đã viết được chữ Hán chưa? — Chưa, tôi vẫn chưa viết được mấy." }
      ]
    },
    {
      id: "jp36-g3",
      pattern: "V（る／ない）ように しています",
      title: "3. Nỗ lực duy trì thói quen đều đặn: Luôn cố gắng làm (hoặc không làm) V",
      explain: "Diễn tả việc người nói có ý thức cố gắng thực hiện (hoặc tránh thực hiện) một hành động một cách thường xuyên, liên tục như một thói quen tốt.",
      notes: [
        "Hay kết hợp với các phó từ chỉ mức độ & tần suất như 毎日 (mỗi ngày), 毎月 (mỗi tháng), 必ず (nhất định), できるだけ (cố hết mức có thể)."
      ],
      examples: [
        { jp: "毎晩寝る前に、必ず歯を磨くようにしています。", reading: "まいばんねるまえに、かならずはをみがくようにしています。", romaji: "Maiban neru mae ni, kanarazu ha o migaku you ni shite imasu.", vi: "Tôi luôn cố gắng đánh răng mỗi tối trước khi đi ngủ." },
        { jp: "歯に悪いですから、甘い物を食べないようにしています。", reading: "はにわるいですから、あまいものをたべないようにしています。", romaji: "Ha ni warui desu kara, amai mono o tabenai you ni shite imasu.", vi: "Vì không tốt cho răng nên tôi cố gắng không ăn đồ ngọt." },
        { jp: "できるだけ毎月５万円ずつ貯金するようにしています。", reading: "できるだけまいつきごまんえんずつちょきんするようにしています。", romaji: "Dekiru dake maitsuki goman-en zutsu chokin suru you ni shite imasu.", vi: "Tôi cố gắng hết sức tiết kiệm đều đặn mỗi tháng 5 vạn yên." }
      ]
    },
    {
      id: "jp36-g4",
      pattern: "V（る／ない）ように してください",
      title: "4. Lời khuyên, yêu cầu lịch sự & lâu dài: Xin hãy cố gắng làm (hoặc đừng làm) V",
      explain: "Là cách đề nghị gián tiếp, mềm mỏng và lịch sự hơn Vてください／Vないでください, dùng khi khuyên nhủ hoặc nhắc nhở ai duy trì một thói quen hay lưu ý trong một dịp cụ thể.",
      notes: [
        "QUAN TRỌNG: Không dùng「～ようにしてください」để sai bảo/nhờ vả một hành động ngay tức khắc tại thời điểm nói! Ví dụ: 'Lấy giúp lọ muối' hoặc 'Hãy tới văn phòng ngay bây giờ' phải dùng「塩を取ってください」「今すぐ来てください」."
      ],
      examples: [
        { jp: "健康のために、もっと野菜を食べるようにしてください。", reading: "けんこうのために、もっとやさいをたべるようにしてください。", romaji: "Kenkou no tame ni, motto yasai o taberu you ni shite kudasai.", vi: "Vì sức khỏe, bạn hãy chú ý ăn nhiều rau hơn thường xuyên nhé." },
        { jp: "あしたは絶対に時間に遅れないようにしてください。", reading: "あしたはぜったいにじかんにおくれないようにしてください。", romaji: "Ashita wa zettai ni jikan ni okurenai you ni shite kudasai.", vi: "Ngày mai xin hãy chú ý tuyệt đối đừng đến trễ giờ." },
        { jp: "夜１０時を過ぎたら、電話をかけないようにしてください。", reading: "よるじゅうじをすぎたら、でんわをかけないようにしてください。", romaji: "Yoru juuji o sugitara, denwa o kakenai you ni shite kudasai.", vi: "Khi đã quá 10 giờ đêm, xin hãy lưu ý đừng gọi điện thoại." }
      ]
    },
    {
      id: "jp36-g5",
      pattern: "N1 とか N2（とか）",
      title: "5. Liệt kê ví dụ trong văn nói thân mật: Nào là N1, nào là N2...",
      explain: "Dùng để đưa ra một vài ví dụ tiêu biểu tương tự như trợ từ「や」, nhưng「とか」mang sắc thái hội thoại đời thường, tự nhiên hơn.",
      notes: [
        "Khác với「や」(chỉ đặt giữa các danh từ),「とか」có thể đặt sau cả danh từ cuối cùng (N1 とか N2 とか) để bỏ lửng, ngụ ý vẫn còn nhiều ví dụ tương tự khác."
      ],
      examples: [
        { jp: "どんなスポーツをしていますか。— テニスとか水泳とか…。", reading: "どんなスポーツをしていますか。— テニスとかすいえいとか…。", romaji: "Donna supootsu o shite imasu ka. — Tenisu toka suiei toka...", vi: "Bạn đang chơi môn thể thao nào thế? — À, nào là tennis, bơi lội..." },
        { jp: "子どもはケーキとかチョコレートとか、甘い物が好きですね。", reading: "こどもはケーキとかチョコレートとか、あまいものがすきですね。", romaji: "Kodomo wa keeki toka chokoreeto toka, amai mono ga suki desu ne.", vi: "Trẻ con rất thích đồ ngọt như là bánh kem hay sô-cô-la nhỉ." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại Bài 36: Bí quyết giữ gìn sức khỏe & Luyện đọc tiếng Nhật",
    context: "Cô Yamada hỏi thăm anh Miller về thói quen rèn luyện sức khỏe và sự tiến bộ khi đọc bài báo tiếng Nhật về thế giới động vật.",
    contextVi: "Cô Yamada hỏi thăm anh Miller về thói quen rèn luyện sức khỏe và sự tiến bộ khi đọc bài báo tiếng Nhật về thế giới động vật.",
    lines: [
      {
        speaker: "山田",
        jp: "ミラーさん、このごろとてもお元気そうですね。何か特別なことをしていらっしゃいますか。",
        reading: "ミラーさん、このごろとてもおげんきそうですね。なにかとくべつなことをしていらっしゃいますか。",
        romaji: "Miraa-san, konogoro totemo ogenki sou desu ne. Nanika tokubetsu na koto o shite irasshaimasu ka.",
        vi: "Anh Miller, dạo này trông anh khỏe khoắn quá nhỉ. Anh có đang tập luyện gì đặc biệt không ạ?"
      },
      {
        speaker: "ミラー",
        jp: "いいえ、特別なことはしていませんが、毎週水泳とかジョギングとかをするようにしています。",
        reading: "いいえ、とくべつなことはしていませんが、まいしゅうすいえいとかジョギングとかをするようにしています。",
        romaji: "Iie, tokubetsu na koto wa shite imasen ga, maishuu suiei toka jogingu toka o suru you ni shite imasu.",
        vi: "Không, tôi chẳng làm gì đặc biệt đâu, nhưng hàng tuần tôi đều cố gắng đi bơi hoặc chạy bộ."
      },
      {
        speaker: "山田",
        jp: "すごいですね。もう速く泳げるようになりましたか。",
        reading: "すごいですね。もうはやくおよげるようになりましたか。",
        romaji: "Sugoi desu ne. Mou hayaku oyogeru you ni narimashita ka.",
        vi: "Tuyệt quá nhỉ. Anh đã có thể bơi nhanh được chưa?"
      },
      {
        speaker: "ミラー",
        jp: "ええ、毎日少しずつ練習しましたから、やっと５００メートル泳げるようになりました。",
        reading: "ええ、まいにちすこしずつれんしゅうしましたから、やっとごひゃくメートルおよげるようになりました。",
        romaji: "Ee, mainichi sukoshizutsu renshuu shimashita kara, yatto gohyaku-meetoru oyogeru you ni narimashita.",
        vi: "Vâng, nhờ luyện tập từng chút mỗi ngày nên cuối cùng tôi đã bơi được 500 mét rồi."
      },
      {
        speaker: "山田",
        jp: "いいですね！ところで、その本は何ですか。",
        reading: "いいですね！ところで、そのほんはなんですか。",
        romaji: "Ii desu ne! Tokorode, sono hon wa nan desu ka.",
        vi: "Hay quá! Nhân tiện, cuốn sách anh đang cầm là sách gì thế?"
      },
      {
        speaker: "ミラー",
        jp: "『動物の目』という本です。シマウマは後ろまで見えるように、目が顔の横に付いているんですよ。日本語の本がもっと読めるように、毎日１ページずつ読んでいます。",
        reading: "『どうぶつのめ』というほんです。シマウマはうしろまでみえるように、めがかおのよこについているんですよ。にほんごのほんがもっとよめるように、まいにちいちページずつよんでいます。",
        romaji: "'Doubutsu no Me' to iu hon desu. Shimauma wa ushiro made mieru you ni, me ga kao no yoko ni tsuite iru n desu yo. Nihongo no hon ga motto yomeru you ni, mainichi ichi-peeji zutsu yonde imasu.",
        vi: "Là cuốn 'Đôi mắt động vật' ạ. Ngựa vằn có mắt nằm ở hai bên mặt để nhìn thấy được tận phía sau đấy. Để có thể đọc sách tiếng Nhật tốt hơn, mỗi ngày tôi đều đọc từng trang một."
      }
    ]
  },
  drills: [
    {
      id: "jp36-d1",
      viPrompt: "Tôi đang học chữ Hán để có thể đọc được báo. (新聞・読める)",
      hint: "新聞が + 読めるように、漢字を + 勉強しています",
      jpAnswer: "新聞が読めるように、漢字を勉強しています。",
      readingAnswer: "しんぶんがよめるように、かんじをべんきょうしています。",
      romajiAnswer: "Shinbun ga yomeru you ni, kanji o benkyou shite imasu.",
      acceptedAnswers: [
        "新聞が読めるように、漢字を勉強しています",
        "新聞が読めるように漢字を勉強しています",
        "しんぶんがよめるように、かんじをべんきょうしています",
        "しんぶんがよめるようにかんじをべんきょうしています",
        "新聞が読めるように、漢字を勉強します",
        "shinbun ga yomeru you ni, kanji o benkyou shite imasu"
      ],
      explain: "Động từ「読める」ở thể khả năng (trạng thái phi ý chí) đi với「ように」để chỉ mục tiêu của việc học chữ Hán."
    },
    {
      id: "jp36-d2",
      viPrompt: "Cuối cùng tôi đã có thể nói được tiếng Nhật. (やっと・話せる)",
      hint: "日本語が + やっと + 話せるようになりました",
      jpAnswer: "日本語がやっと話せるようになりました。",
      readingAnswer: "にほんごがやっとはなせるようになりました。",
      romajiAnswer: "Nihongo ga yatto hanaseru you ni narimashita.",
      acceptedAnswers: [
        "日本語がやっと話せるようになりました",
        "やっと日本語が話せるようになりました",
        "にほんごがやっとはなせるようになりました",
        "やっとにほんごがはなせるようになりました",
        "nihongo ga yatto hanaseru you ni narimashita",
        "yatto nihongo ga hanaseru you ni narimashita"
      ],
      explain: "Phó từ「やっと」(cuối cùng thì) rất hay đi kèm「V(khả năng)ようになりました」để diễn tả thành quả sau thời gian dài nỗ lực."
    },
    {
      id: "jp36-d3",
      viPrompt: "Vì bị ốm nên tôi đã không thể đi du lịch được nữa. (病気に なりました・行けなく)",
      hint: "病気になりましたから、旅行に + 行けなくなりました",
      jpAnswer: "病気になりましたから、旅行に行けなくなりました。",
      readingAnswer: "びょうきになりましたから、りょこうにいけなくなりました。",
      romajiAnswer: "Byouki ni narimashita kara, ryokou ni ikenaku narimashita.",
      acceptedAnswers: [
        "病気になりましたから、旅行に行けなくなりました",
        "病気になりましたから旅行に行けなくなりました",
        "びょうきになりましたから、りょこうにいけなくなりました",
        "びょうきになりましたからりょこうにいけなくなりました",
        "byouki ni narimashita kara, ryokou ni ikenaku narimashita"
      ],
      explain: "Đổi đuôi「い」của thể phủ định khả năng「行けない」thành「行けなくなりました」để chỉ sự mất đi khả năng thực hiện việc gì."
    },
    {
      id: "jp36-d4",
      viPrompt: "Vì không tốt cho răng nên tôi cố gắng không ăn đồ ngọt. (歯に悪い・甘い物)",
      hint: "歯に悪いですから、甘い物を + 食べないようにしています",
      jpAnswer: "歯に悪いですから、甘い物を食べないようにしています。",
      readingAnswer: "はにわるいですから、あまいものをたべないようにしています。",
      romajiAnswer: "Ha ni warui desu kara, amai mono o tabenai you ni shite imasu.",
      acceptedAnswers: [
        "歯に悪いですから、甘い物を食べないようにしています",
        "歯に悪いですから甘い物を食べないようにしています",
        "歯に悪いですから、甘いものを食べないようにしています",
        "はにわるいですから、あまいものをたべないようにしています",
        "ha ni warui desu kara, amai mono o tabenai you ni shite imasu"
      ],
      explain: "Mẫu「Vないようにしています」diễn tả ý thức kiên trì kiêng/tránh một thói quen không tốt."
    },
    {
      id: "jp36-d5",
      viPrompt: "Khi nghỉ làm, xin hãy chú ý nhất định phải liên lạc nhé. (仕事を休むとき・必ず)",
      hint: "仕事を休むときは、必ず + 連絡するようにしてください",
      jpAnswer: "仕事を休むときは、必ず連絡するようにしてください。",
      readingAnswer: "しごとをやすむときは、かならずれんらくするようにしてください。",
      romajiAnswer: "Shigoto o yasumu toki wa, kanarazu renraku suru you ni shite kudasai.",
      acceptedAnswers: [
        "仕事を休むときは、必ず連絡するようにしてください",
        "仕事を休むときは必ず連絡するようにしてください",
        "しごとをやすむときは、かならずれんらくするようにしてください",
        "shigoto o yasumu toki wa, kanarazu renraku suru you ni shite kudasai"
      ],
      explain: "Dùng「必ず Vるようにしてください」để dặn dò lịch sự một quy tắc cần tuân thủ mỗi khi rơi vào tình huống đó."
    }
  ],
  quiz: [
    {
      id: "jp36-q1",
      q: "Câu 1: 新聞が（ ＿ ）ように、漢字を勉強しています。",
      options: ["A. 読める", "B. 読まない", "C. 読む", "D. 読んだ"],
      correct: 0,
      explain: "Trước「ように」(để có thể...) phải là động từ phi ý chí / thể khả năng「読める」(có thể đọc được báo)."
    },
    {
      id: "jp36-q2",
      q: "Câu 2: 毎日聞いていますから、テレビのニュースが（ ＿ ）ようになりました。",
      options: ["A. わかれる", "B. わかった", "C. わかる", "D. わかっている"],
      correct: 2,
      explain: "Bản thân động từ「わかる」đã mang nghĩa trạng thái/năng lực (hiểu được), không chia sang わかれる mà ghép trực tiếp「わかるようになりました」."
    },
    {
      id: "jp36-q3",
      q: "Câu 3: 病気になりましたから、来週の旅行に（ ＿ ）なりました。",
      options: ["A. 行けるように", "B. 行けないに", "C. 行けなく", "D. 行くように"],
      correct: 2,
      explain: "Từ chỗ đi được chuyển sang không thể đi được nữa:「行けない」bỏ「い」+「くなります」→「行けなくなりました」."
    },
    {
      id: "jp36-q4",
      q: "Câu 4: 今すぐ事務所へ（ ＿ ）ください。",
      options: ["A. 行くようにして", "B. 来て", "C. 来るようにして", "D. 帰るようにして"],
      correct: 1,
      explain: "Yêu cầu thực hiện hành động ngay lập tức (今すぐ) KHÔNG được dùng「～ようにしてください」, mà phải dùng trực tiếp「来てください」."
    },
    {
      id: "jp36-q5",
      q: "Câu 5: 日本語が（ ＿ ）話せるようになりました。",
      options: ["A. ぜんぜん", "B. なかなか", "C. かならず", "D. やっと"],
      correct: 3,
      explain: "「やっと」(cuối cùng thì) đi với câu khẳng định「話せるようになりました」diễn tả kết quả đạt được sau nhiều cố gắng."
    },
    {
      id: "jp36-q6",
      q: "Câu 6: 日本の習慣（ ＿ ）やっと慣れました。",
      options: ["A. に", "B. が", "C. を", "D. で"],
      correct: 0,
      explain: "Động từ「慣れます」(quen với cái gì) luôn đi với trợ từ「に」: 日本の習慣に慣れました."
    },
    {
      id: "jp36-q7",
      q: "Câu 7: このスーパーでは夜７時（ ＿ ）過ぎたら、食べ物が安くなります。",
      options: ["A. を", "B. が", "C. に", "D. の"],
      correct: 0,
      explain: "Động từ「過ぎます」(vượt qua mốc thời gian nào) đi với trợ từ「を」: ７時を過ぎたら."
    },
    {
      id: "jp36-q8",
      q: "Câu 8: 来週テニスの試合（ ＿ ）出る予定です。",
      options: ["A. を", "B. が", "C. に", "D. で"],
      correct: 2,
      explain: "Khi mang nghĩa tham gia/tham dự giải đấu hay cuộc thi,「出ます」đi với trợ từ「に」: 試合に出ます."
    },
    {
      id: "jp36-q9",
      q: "Câu 9: A:「ショパンの曲が弾けるようになりましたか。」— B:「いいえ、まだ（ ＿ ）。」",
      options: ["A. 弾けませんでした", "B. 弾けていません", "C. 弾けません", "D. 弾けるようになりません"],
      correct: 2,
      explain: "Câu trả lời phủ định chuẩn xác cho「～ようになりましたか」là「いいえ、まだ + V(khả năng)ません」(いいえ、まだ弾けません)."
    },
    {
      id: "jp36-q10",
      q: "Câu 10: Cách đọc đúng của từ gạch chân trong câu「不思議な世界へようこそ！」là gì?",
      options: ["A. ふじぎ", "B. ぶうしぎ", "C. ふうじき", "D. ふしぎ"],
      correct: 3,
      explain: "「不思議」(BẤT TƯ NGHỊ — kỳ diệu, bí ẩn) đọc là「ふしぎ」(trích Test Chữ Hán Bài 36 Dũng Mori)."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 37,
  phaseId: "jp4_p3",
  title: "Bài 37: Thể Bị Động (受身形) — Bị động trực tiếp, phiền toái & Bị động sự vật",
  summary: "① Cách chia Động từ Thể Bị động (受身形) • ② N1 は N2 に V(bị động) • ③ N1 は N2 に N3 を V(bị động) • ④ N(vật) が／は V(bị động) • ⑤ N1 は N2 によって V(bị động) • ⑥ N から／N で 造られます",
  videos: [
    "02. Ngữ pháp - Google Drive.mp4",
    "04. Đọc hiểu - Google Drive.mp4",
    "05. Nghe hiểu - Google Drive.mp4",
    "chữ hán.mp4",
    "từ vựng 1.mp4",
    "từ vựng.mp4"
  ],
  vocab: [
    { id: "jp37-v1", kana: "ほめます", kanji: "褒めます", romaji: "homemasu", hanViet: "BAO", meaning: "Khen, khen ngợi", group: "1. Động từ giao tiếp & Tác động" },
    { id: "jp37-v2", kana: "しかります", kanji: "叱ります", romaji: "shikarimasu", hanViet: "SẤT", meaning: "Mắng, la rầy", group: "1. Động từ giao tiếp & Tác động" },
    { id: "jp37-v3", kana: "さそいます", kanji: "誘います", romaji: "sasoimasu", hanViet: "DỤ", meaning: "Mời, rủ rê", group: "1. Động từ giao tiếp & Tác động" },
    { id: "jp37-v4", kana: "おこします", kanji: "起こします", romaji: "okoshimasu", hanViet: "KHỞI", meaning: "Đánh thức, gọi dậy", group: "1. Động từ giao tiếp & Tác động" },
    { id: "jp37-v5", kana: "しょうたいします", kanji: "招待します", romaji: "shoutai shimasu", hanViet: "CHIÊU ĐÃI", meaning: "Mời (đến dự tiệc, sự kiện)", group: "1. Động từ giao tiếp & Tác động" },
    { id: "jp37-v6", kana: "たのみます", kanji: "頼みます", romaji: "tanomimasu", hanViet: "LẠI", meaning: "Nhờ vả, yêu cầu", group: "1. Động từ giao tiếp & Tác động" },
    { id: "jp37-v7", kana: "ちゅういします", kanji: "注意します", romaji: "chuui shimasu", hanViet: "CHÚ Ý", meaning: "Chú ý, nhắc nhở, cảnh báo", group: "1. Động từ giao tiếp & Tác động" },
    { id: "jp37-v8", kana: "とります", kanji: "盗ります", romaji: "torimasu", hanViet: "ĐẠO", meaning: "Ăn trộm, lấy cắp, móc túi", group: "1. Động từ giao tiếp & Tác động" },
    { id: "jp37-v9", kana: "ふみます", kanji: "踏みます", romaji: "fumimasu", hanViet: "ĐẠP", meaning: "Giẫm, đạp lên (足を踏みます)", group: "1. Động từ giao tiếp & Tác động" },
    { id: "jp37-v10", kana: "こわします", kanji: "壊します", romaji: "kowashimasu", hanViet: "HOẠI", meaning: "Phá hỏng, làm hỏng, phá dỡ", group: "1. Động từ giao tiếp & Tác động" },
    { id: "jp37-v11", kana: "よごします", kanji: "汚します", romaji: "yogoshimasu", hanViet: "Ô", meaning: "Làm bẩn, vấy bẩn", group: "1. Động từ giao tiếp & Tác động" },

    { id: "jp37-v12", kana: "おこないます", kanji: "行います", romaji: "okonaimasu", hanViet: "HÀNH", meaning: "Tổ chức, tiến hành, thực hiện", group: "2. Sáng tạo, Thương mại & Kỹ thuật" },
    { id: "jp37-v13", kana: "ゆしゅつします", kanji: "輸出します", romaji: "yushutsu shimasu", hanViet: "DU XUẤT", meaning: "Xuất khẩu", group: "2. Sáng tạo, Thương mại & Kỹ thuật" },
    { id: "jp37-v14", kana: "ゆにゅうします", kanji: "輸入します", romaji: "yunyuu shimasu", hanViet: "DU NHẬP", meaning: "Nhập khẩu", group: "2. Sáng tạo, Thương mại & Kỹ thuật" },
    { id: "jp37-v15", kana: "ほんやくします", kanji: "翻訳します", romaji: "honyaku shimasu", hanViet: "PHIÊN DỊCH", meaning: "Biên dịch, dịch thuật (sách, văn bản)", group: "2. Sáng tạo, Thương mại & Kỹ thuật" },
    { id: "jp37-v16", kana: "はつめいします", kanji: "発明します", romaji: "hatsumei shimasu", hanViet: "PHÁT MINH", meaning: "Phát minh", group: "2. Sáng tạo, Thương mại & Kỹ thuật" },
    { id: "jp37-v17", kana: "はっけんします", kanji: "発見します", romaji: "hakken shimasu", hanViet: "PHÁT KIẾN", meaning: "Phát hiện, tìm ra, khám phá", group: "2. Sáng tạo, Thương mại & Kỹ thuật" },
    { id: "jp37-v18", kana: "せっけいします", kanji: "設計します", romaji: "sekkei shimasu", hanViet: "THIẾT KẾ", meaning: "Thiết kế (công trình, máy móc)", group: "2. Sáng tạo, Thương mại & Kỹ thuật" },
    { id: "jp37-v19", kana: "うめたてます", kanji: "埋め立てます", romaji: "umetatemasu", hanViet: "MAI LẬP", meaning: "San lấp (biển, đầm lầy để tạo đất)", group: "2. Sáng tạo, Thương mại & Kỹ thuật" },
    { id: "jp37-v20", kana: "りようします", kanji: "利用します", romaji: "riyou shimasu", hanViet: "LỢI DỤNG", meaning: "Sử dụng, tận dụng", group: "2. Sáng tạo, Thương mại & Kỹ thuật" },
    { id: "jp37-v21", kana: "ほります", kanji: "彫ります", romaji: "horimasu", hanViet: "ĐIÊU", meaning: "Chạm, khắc, điêu khắc", group: "2. Sáng tạo, Thương mại & Kỹ thuật" },
    { id: "jp37-v22", kana: "ねむります", kanji: "眠ります", romaji: "nemurimasu", hanViet: "MIÊN", meaning: "Ngủ, say giấc", group: "2. Sáng tạo, Thương mại & Kỹ thuật" },

    { id: "jp37-v23", kana: "こめ", kanji: "米", romaji: "kome", hanViet: "MỄ", meaning: "Lúa gạo", group: "3. Nguyên liệu, Con người & Xã hội" },
    { id: "jp37-v24", kana: "むぎ", kanji: "麦", romaji: "mugi", hanViet: "MẠCH", meaning: "Lúa mì, lúa mạch", group: "3. Nguyên liệu, Con người & Xã hội" },
    { id: "jp37-v25", kana: "せきゆ", kanji: "石油", romaji: "sekiyu", hanViet: "THẠCH DẦU", meaning: "Dầu mỏ", group: "3. Nguyên liệu, Con người & Xã hội" },
    { id: "jp37-v26", kana: "げんりょう", kanji: "原料", romaji: "genryou", hanViet: "NGUYÊN LIỆU", meaning: "Nguyên liệu thô", group: "3. Nguyên liệu, Con người & Xã hội" },
    { id: "jp37-v27", kana: "どろぼう", kanji: "泥棒", romaji: "dorobou", hanViet: "NÊ BỔNG", meaning: "Kẻ trộm, tên cắp", group: "3. Nguyên liệu, Con người & Xã hội" },
    { id: "jp37-v28", kana: "けいかん", kanji: "警官", romaji: "keikan", hanViet: "CẢNH QUAN", meaning: "Cảnh sát", group: "3. Nguyên liệu, Con người & Xã hội" },
    { id: "jp37-v29", kana: "けんちくか", kanji: "建築家", romaji: "kenchikuka", hanViet: "KIẾN TRÚC GIA", meaning: "Kiến trúc sư", group: "3. Nguyên liệu, Con người & Xã hội" },
    { id: "jp37-v30", kana: "かがくしゃ", kanji: "科学者", romaji: "kagakusha", hanViet: "KHOA HỌC GIẢ", meaning: "Nhà khoa học", group: "3. Nguyên liệu, Con người & Xã hội" },
    { id: "jp37-v31", kana: "なかま", kanji: "仲間", romaji: "nakama", hanViet: "TRỌNG GIAN", meaning: "Bạn bè, đồng đội, đồng nghiệp", group: "3. Nguyên liệu, Con người & Xã hội" },
    { id: "jp37-v32", kana: "デート", kanji: "", romaji: "deeto", hanViet: "", meaning: "Cuộc hẹn hò", group: "3. Nguyên liệu, Con người & Xã hội" },
    { id: "jp37-v33", kana: "まんが", kanji: "漫画", romaji: "manga", hanViet: "MẠN HỌA", meaning: "Truyện tranh", group: "3. Nguyên liệu, Con người & Xã hội" },

    { id: "jp37-v34", kana: "せかいじゅう", kanji: "世界中", romaji: "sekaijuu", hanViet: "THẾ GIỚI TRUNG", meaning: "Khắp thế giới, toàn thế giới", group: "4. Không gian, Kiến trúc & Biểu đạt" },
    { id: "jp37-v35", kana: "～じゅう", kanji: "～中", romaji: "-juu", hanViet: "TRUNG", meaning: "Khắp ～, suốt ～ (日本中 = khắp nước Nhật)", group: "4. Không gian, Kiến trúc & Biểu đạt" },
    { id: "jp37-v36", kana: "ぎじゅつ", kanji: "技術", romaji: "gijutsu", hanViet: "KỸ THUẬT", meaning: "Kỹ thuật, công nghệ", group: "4. Không gian, Kiến trúc & Biểu đạt" },
    { id: "jp37-v37", kana: "とち", kanji: "土地", romaji: "tochi", hanViet: "THỔ ĐỊA", meaning: "Đất đai, vùng đất", group: "4. Không gian, Kiến trúc & Biểu đạt" },
    { id: "jp37-v38", kana: "そうおん", kanji: "騒音", romaji: "souon", hanViet: "TAO ÂM", meaning: "Tiếng ồn", group: "4. Không gian, Kiến trúc & Biểu đạt" },
    { id: "jp37-v39", kana: "アクセス", kanji: "", romaji: "akusesu", hanViet: "", meaning: "Giao thông kết nối, đường đi đến", group: "4. Không gian, Kiến trúc & Biểu đạt" },
    { id: "jp37-v40", kana: "ごうか（な）", kanji: "豪華（な）", romaji: "gouka (na)", hanViet: "HÀO HOA", meaning: "Hào hoa, lộng lẫy, sang trọng", group: "4. Không gian, Kiến trúc & Biểu đạt" },
    { id: "jp37-v41", kana: "ちょうこく", kanji: "彫刻", romaji: "choukoku", hanViet: "ĐIÊU KHẮC", meaning: "Tác phẩm điêu khắc, nghệ thuật điêu khắc", group: "4. Không gian, Kiến trúc & Biểu đạt" },
    { id: "jp37-v42", kana: "ねずみ", kanji: "鼠", romaji: "nezumi", hanViet: "THỬ", meaning: "Con chuột", group: "4. Không gian, Kiến trúc & Biểu đạt" },
    { id: "jp37-v43", kana: "いっぴきもいません", kanji: "一匹もいません", romaji: "ippiki mo imasen", hanViet: "NHẤT THẤT", meaning: "Không có lấy một con nào cả", group: "4. Không gian, Kiến trúc & Biểu đạt" },
    { id: "jp37-v44", kana: "いっしょうけんめい", kanji: "一生懸命", romaji: "isshoukenmei", hanViet: "NHẤT SINH HUYỀN MỆNH", meaning: "Chăm chỉ hết sức, nỗ lực hết mình", group: "4. Không gian, Kiến trúc & Biểu đạt" },
    { id: "jp37-v45", kana: "～によって", kanji: "", romaji: "...ni yotte", hanViet: "", meaning: "Bởi ～, do ～ (tác giả, nhà phát minh)", group: "4. Không gian, Kiến trúc & Biểu đạt" },
    { id: "jp37-v46", kana: "よかったですね", kanji: "", romaji: "yokatta desu ne", hanViet: "", meaning: "Thật may quá nhỉ! / Mừng cho bạn nhé!", group: "4. Không gian, Kiến trúc & Biểu đạt" }
  ],
  grammar: [
    {
      id: "jp37-g1",
      pattern: "Động từ Thể Bị Động（受身形：～れる／～られる）",
      title: "1. Quy tắc chia Động từ sang Thể Bị Động (受身形)",
      explain: "Thể bị động dùng khi đứng từ góc nhìn của người hoặc vật chịu tác động của hành động. Sau khi chia sang bị động, mọi động từ đều biến đổi như động từ Nhóm II (～ます → ～る／～ない／～て／～た).",
      notes: [
        "Nhóm I: Đổi âm cột [い] trước ます sang cột [あ] tương ứng + れます (riêng「い」đổi thành「わ」: 言います → 言われます、書きます → 書かれます、踏みます → 踏まれます、待ちます → 待たれます).",
        "Nhóm II: Bỏ ます + られます (褒めます → 褒められます、見ます → 見られます — giống hệt hình thức thể khả năng nhưng khác ngữ cảnh).",
        "Nhóm III: 来ます（きます） → 来られます（こられます）；します → されます（発明します → 発明されます）."
      ],
      examples: [
        { jp: "今朝、私は母に６時に起こされました。", reading: "けさ、わたしはははにろくじにおこされました。", romaji: "Kesa, watashi wa haha ni roku-ji ni okosaremashita.", vi: "Sáng nay tôi được/bị mẹ đánh thức lúc 6 giờ." },
        { jp: "課長に呼ばれて、新しい仕事を頼まれました。", reading: "かちょうによばれて、あたらしいしごとをたのまれました。", romaji: "Kachou ni yobarete, atarashii shigoto o tanomaremashita.", vi: "Tôi được trưởng phòng gọi lên và giao phó công việc mới." }
      ]
    },
    {
      id: "jp37-g2",
      pattern: "N1（người）は N2（người / động vật）に V（bị động）",
      title: "2. Câu bị động trực tiếp: N1 bị / được N2 làm gì",
      explain: "Khi N2 thực hiện hành động tác động trực tiếp lên N1, ta đưa người chịu tác động N1 lên làm chủ đề「は」, còn chủ thể gây ra hành động N2 đi với trợ từ「に」.",
      notes: [
        "Mẫu này dùng được cho cả việc tích cực lẫn tiêu cực (được khen 褒められる, được mời デートに誘われる, bị mắng 叱られる, bị chó cắn 犬にかまれる)."
      ],
      examples: [
        { jp: "私は先生に褒められました。", reading: "わたしはせんせいにほめられました。", romaji: "Watashi wa sensei ni homeraremashita.", vi: "Tôi được thầy giáo khen." },
        { jp: "私は渡辺さんにデートに誘われました。", reading: "わたしはわたなべさんにデートにさそわれました。", romaji: "Watashi wa Watanabe-san ni deeto ni sasowaremashita.", vi: "Tôi được anh/chị Watanabe mời đi hẹn hò." },
        { jp: "子どものとき、よく父に叱られました。", reading: "こどものとき、よくちちにしかられました。", romaji: "Kodomo no toki, yoku chichi ni shikararemashita.", vi: "Hồi còn nhỏ, tôi hay bị bố mắng." }
      ]
    },
    {
      id: "jp37-g3",
      pattern: "N1（người）は N2 に N3（vật sở hữu / bộ phận）を V（bị động）",
      title: "3. Câu bị động gián tiếp (Bị động phiền toái): N1 bị N2 làm hỏng/tác động vào N3",
      explain: "Khi N2 tác động vào vật sở hữu hoặc một bộ phận cơ thể (N3) của N1 khiến N1 chịu thiệt hại hay bực mình, người Nhật đưa CHỦ SỞ HỮU N1 lên làm chủ đề「は」, còn N3 giữ nguyên trợ từ「を」.",
      notes: [
        "TUYỆT ĐỐI KHÔNG đưa đồ vật của mình lên làm chủ đề trong câu bị động thiệt hại (KHÔNG nói 私のパソコンは弟に壊されました, mà phải nói 私は弟にパソコンを壊されました).",
        "Nếu hành động của N2 mang lại lợi ích và lòng biết ơn (ví dụ bạn sửa giúp xe đạp), KHÔNG dùng thể bị động mà phải dùng「～てもらいました」(友達に自転車を修理してもらいました)."
      ],
      examples: [
        { jp: "私は弟にパソコンを壊されました。", reading: "わたしはおとうとにパソコンをこわされました。", romaji: "Watashi wa otouto ni pasokon o kowasaremashita.", vi: "Tôi bị em trai làm hỏng máy tính." },
        { jp: "電車の中で誰かに足を踏まれました。", reading: "でんしゃのなかでだれかにあしをふまれました。", romaji: "Densha no naka de dareka ni ashi o fumaremashita.", vi: "Tôi bị ai đó giẫm vào chân ở trên tàu điện." },
        { jp: "私は泥棒にお金とかばんを取られました。", reading: "わたしはどろぼうにおかねとかばんをとられました。", romaji: "Watashi wa dorobou ni okane to kaban o toraremashita.", vi: "Tôi bị kẻ trộm lấy mất tiền và cặp sách." }
      ]
    },
    {
      id: "jp37-g4",
      pattern: "N（sự vật / sự kiện）が／は V（bị động）",
      title: "4. Câu bị động với chủ ngữ là sự vật, sự kiện (ẩn tác nhân)",
      explain: "Khi không cần nêu rõ ai là người thực hiện (hoặc chủ thể là tập thể chung), ta đưa sự vật/sự kiện lên làm chủ ngữ với「が」(thông tin mới/phát hiện) hoặc chủ đề với「は」(nhận định chung).",
      notes: [
        "Rất hay dùng trong bản tin thời sự, thông báo sự kiện, thương mại: 開かれます (được tổ chức), 行われます (được tiến hành), 建てられました (được xây dựng), 輸出されています (đang được xuất khẩu)."
      ],
      examples: [
        { jp: "フランスで昔の日本の絵が発見されました。", reading: "フランスでむかしのにほんのえがはっけんされました。", romaji: "Furansu de mukashi no Nihon no e ga hakken saremashita.", vi: "Một bức tranh cổ của Nhật Bản đã được phát hiện tại Pháp." },
        { jp: "日本の車は世界中へ輸出されています。", reading: "にほんのくるまはせかいじゅうへゆしゅつされています。", romaji: "Nihon no kuruma wa sekaijuu e yushutsu sarete imasu.", vi: "Ô tô của Nhật Bản đang được xuất khẩu đi khắp thế giới." },
        { jp: "４年に１回オリンピックが行われます。", reading: "よねんにいっかいオリンピックがおこなわれます。", romaji: "Yonen ni ikkai Orinpikku ga okonawaremasu.", vi: "Cứ 4 năm một lần Thế vận hội Olympic lại được tổ chức." }
      ]
    },
    {
      id: "jp37-g5",
      pattern: "N1 は N2（tác giả / nhà phát minh）によって V（bị động）",
      title: "5. Bị động sáng tạo, phát minh: N1 được tạo ra / phát minh bởi N2",
      explain: "Khi nói về một tác phẩm, công trình, phát minh hay khám phá lịch sử (書く、描く、発明する、発見する、設計する), người sáng tạo ra nó (N2) được đánh dấu bằng「によって」thay vì「に」.",
      notes: [
        "Không dùng「によって」cho các hành động đời thường như mắng, khen, giẫm chân, trộm cắp."
      ],
      examples: [
        { jp: "電話はグラハム・ベルによって発明されました。", reading: "でんわはグラハム・ベルによってはつめいされました。", romaji: "Denwa wa Gurahamu Beru ni yotte hatsumei saremashita.", vi: "Điện thoại được phát minh bởi Graham Bell." },
        { jp: "『源氏物語』は紫式部によって書かれました。", reading: "『げんじものがたり』はむらさきしきぶによってかかれました。", romaji: "'Genji Monogatari' wa Murasaki Shikibu ni yotte kakaremashita.", vi: "Truyện 'Genji Monogatari' được viết bởi bà Murasaki Shikibu." },
        { jp: "関西空港はイタリア人の建築家によって設計されました。", reading: "かんさいくうこうはイタリアじんのけんちくかによってせっけいされました。", romaji: "Kansai Kuukou wa Itaria-jin no kenchikuka ni yotte sekkei saremashita.", vi: "Sân bay Kansai được thiết kế bởi một kiến trúc sư người Ý." }
      ]
    },
    {
      id: "jp37-g6",
      pattern: "N1 は N2 から 造られます ／ N2 で 造られます",
      title: "6. Phân biệt nguyên liệu「から」và vật liệu「で」khi chế tạo",
      explain: "Cả hai đều dịch là 'được làm từ/bằng N2', nhưng khác nhau ở mức độ biến đổi bản chất của nguyên liệu.",
      notes: [
        "Dùng「から」(nguyên liệu biến đổi chất): Trải qua quá trình lên men/chế biến hóa học nên nhìn bằng mắt thường không còn thấy nguyên liệu gốc (gạo → rượu, lúa mạch → bia, nho → rượu vang, dầu mỏ → nhựa).",
        "Dùng「で」(vật liệu giữ nguyên chất): Nhìn mắt thường vẫn nhận ra vật liệu cấu thành (gỗ → bàn/nhà/cầu, đá → tượng, giấy → hoa giấy)."
      ],
      examples: [
        { jp: "ビールは麦から造られます。お酒は米から造られます。", reading: "ビールはむぎからつくられます。おさけはこめからつくられます。", romaji: "Biiru wa mugi kara tsukuraremasu. Osake wa kome kara tsukuraremasu.", vi: "Bia được làm từ lúa mạch. Rượu sake được làm từ gạo." },
        { jp: "昔、日本の家や橋は木で造られていました。", reading: "むかし、にほんのいえやはしはきでつくられていました。", romaji: "Mukashi, Nihon no ie ya hashi wa ki de tsukurarete imashita.", vi: "Ngày xưa, nhà cửa và cầu cống ở Nhật được xây dựng bằng gỗ." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại Bài 37: Kỷ lục Marathon 55 năm & Công trình nổi tiếng",
    context: "Thầy Sato và bạn Tuấn trò chuyện về câu chuyện lịch sử của vận động viên Olympic Kanaguri Shizou và kiến trúc sân bay Kansai.",
    contextVi: "Thầy Sato và bạn Tuấn trò chuyện về câu chuyện lịch sử của vận động viên Olympic Kanaguri Shizou và kiến trúc sân bay Kansai.",
    lines: [
      {
        speaker: "佐藤",
        jp: "トゥアンさん、日本で初めてオリンピックのマラソン選手に選ばれた人を知っていますか。",
        reading: "トゥアンさん、にほんではじめてオリンピックのマラソンせんしゅにえらばれたひとをしっていますか。",
        romaji: "Tuan-san, Nihon de hajimete Orinpikku no marason senshu ni erabareta hito o shitte imasu ka.",
        vi: "Tuấn này, em có biết người đầu tiên ở Nhật được chọn làm tuyển thủ marathon Olympic là ai không?"
      },
      {
        speaker: "トゥアン",
        jp: "はい、今日読解の本で読みました！１９１２年のストックホルム大会に出た金栗四三さんですね。",
        reading: "はい、きょうどっかいのほんでよみました！せんきゅうひゃくじゅうにねんのストックホルムたいかいにでたかなぐりしぞうさんですね。",
        romaji: "Hai, kyou dokkai no hon de yomimashita! Sen-kyuuhyaku-juuni-nen no Sutokkuhorumu taikai ni deta Kanaguri Shizou-san desu ne.",
        vi: "Dạ có, hôm nay em vừa đọc trong sách Đọc hiểu ạ! Đó là ông Kanaguri Shizou tham dự Thế vận hội Stockholm năm 1912 phải không thầy?"
      },
      {
        speaker: "佐藤",
        jp: "そうです。試合の日がとても暑かったので、途中で倒れてしまいましたが、近くに住んでいた親切な人に助けられました。",
        reading: "そうです。しあいのひがとてもあつかったので、とちゅうでたおれてしまいましたが、ちかくにすんでいたしんせつなひとにたすけられました。",
        romaji: "Sou desu. Shiai no hi ga totemo atsukatta node, tochuu de taorete shimaimashita ga, chikaku ni sunde ita shinsetsu na hito ni tasukeraremashita.",
        vi: "Đúng vậy. Vì ngày thi đấu trời quá nóng nên ông ấy bị ngất dọc đường, nhưng đã được một người dân tốt bụng sống gần đó cứu giúp."
      },
      {
        speaker: "トゥアン",
        jp: "そして５５年後、７５歳のときにまたスウェーデンへ招待されて、やっとゴールインしたんですよね。",
        reading: "そしてごじゅうごねんご、ななじゅうごさいのときにまたスウェーデンへしょうたいされて、やっとゴールインしたんですよね。",
        romaji: "Soshite gojuugo-nen go, nanajuugo-sai no toki ni mata Suweeden e shoutai sarete, yatto gooruin shita n desu yo ne.",
        vi: "Và 55 năm sau, khi 75 tuổi ông ấy lại được mời sang Thụy Điển và cuối cùng đã cán đích thành công nhỉ!"
      },
      {
        speaker: "佐藤",
        jp: "ええ、競技場で大勢の人に迎えられて、「５５年かかった一番長い試合」として今でも世界中で話されています。",
        reading: "ええ、きょうぎじょうでおおぜいのひとにむかえられて、「ごじゅうごねんかかったいちばんながいしあい」としていまでもせかいじゅうではなされています。",
        romaji: "Ee, kyougijou de oozei no hito ni mukaerarete, 'gojuugo-nen kakatta ichiban nagai shiai' to shite ima demo sekaijuu de hanasarete imasu.",
        vi: "Ừ, ông được đông đảo khán giả chào đón tại sân vận động, và đến tận nay câu chuyện vẫn được kể lại khắp thế giới như 'trận đấu dài nhất mất 55 năm'."
      },
      {
        speaker: "トゥアン",
        jp: "本当に感動しました。来月、私は大阪へ旅行に行きますから、海が埋め立てられて造られた関西空港も見てみたいです！",
        reading: "ほんとうにかんどうしました。らいげつ、わたしはおおさかへりょこうにいきますから、うみがうめたてられてつくられたかんさいくうこうもみてみたいです！",
        romaji: "Hontou ni kandou shimashita. Raigetsu, watashi wa Oosaka e ryokou ni ikimasu kara, umi ga umetaterarete tsukurareta Kansai Kuukou mo mite mitai desu!",
        vi: "Thật sự rất cảm động ạ. Tháng sau em sẽ đi du lịch Osaka, nên em cũng muốn tận mắt ngắm sân bay Kansai — công trình được xây dựng nhờ san lấp biển!"
      }
    ]
  },
  drills: [
    {
      id: "jp37-d1",
      viPrompt: "Tôi đã được trưởng phòng khen. (課長・褒められました)",
      hint: "私は + 課長に + 褒められました",
      jpAnswer: "私は課長に褒められました。",
      readingAnswer: "わたしはかちょうにほめられました。",
      romajiAnswer: "Watashi wa kachou ni homeraremashita.",
      acceptedAnswers: [
        "私は課長に褒められました",
        "わたしはかちょうにほめられました",
        "課長に褒められました",
        "かちょうにほめられました",
        "watashi wa kachou ni homeraremashita"
      ],
      explain: "Câu bị động trực tiếp: người nhận tác động「私」làm chủ đề「は」, người thực hiện hành động「課長」đi với「に」+ 褒められました."
    },
    {
      id: "jp37-d2",
      viPrompt: "Tôi bị trẻ con làm bẩn bộ vest mới. (子ども・新しいスーツ・汚されました)",
      hint: "私は + 子どもに + 新しいスーツを + 汚されました",
      jpAnswer: "私は子どもに新しいスーツを汚されました。",
      readingAnswer: "わたしはこどもにあたらしいスーツをよごされました。",
      romajiAnswer: "Watashi wa kodomo ni atarashii suutsu o yogosaremashita.",
      acceptedAnswers: [
        "私は子どもに新しいスーツを汚されました",
        "私は子供に新しいスーツを汚されました",
        "わたしはこどもにあたらしいスーツをよごされました",
        "watashi wa kodomo ni atarashii suutsu o yogosaremashita"
      ],
      explain: "Bị động gián tiếp (phiền toái): Chủ sở hữu「私は」+ người gây ra「子どもに」+ vật bị làm bẩn「新しいスーツを」+「汚されました」."
    },
    {
      id: "jp37-d3",
      viPrompt: "Điện thoại được phát minh bởi ông Bell. (電話・ベル・発明されました)",
      hint: "電話は + ベルによって + 発明されました",
      jpAnswer: "電話はベルによって発明されました。",
      readingAnswer: "でんわはベルによってはつめいされました。",
      romajiAnswer: "Denwa wa Beru ni yotte hatsumei saremashita.",
      acceptedAnswers: [
        "電話はベルによって発明されました",
        "でんわはベルによってはつめいされました",
        "電話はグラハム・ベルによって発明されました",
        "denwa wa beru ni yotte hatsumei saremashita"
      ],
      explain: "Khi nêu tên nhà phát minh, nhà khoa học hay tác giả sáng tạo, dùng「によって」thay cho「に」."
    },
    {
      id: "jp37-d4",
      viPrompt: "Ô tô của Nhật Bản đang được xuất khẩu đi khắp thế giới. (日本の車・世界中・輸出されています)",
      hint: "日本の車は + 世界中へ + 輸出されています",
      jpAnswer: "日本の車は世界中へ輸出されています。",
      readingAnswer: "にほんのくるまはせかいじゅうへゆしゅつされています。",
      romajiAnswer: "Nihon no kuruma wa sekaijuu e yushutsu sarete imasu.",
      acceptedAnswers: [
        "日本の車は世界中へ輸出されています",
        "日本の車は世界中に輸出されています",
        "にほんのくるまはせかいじゅうへゆしゅつされています",
        "にほんのくるまはせかいじゅうにゆしゅつされています",
        "nihon no kuruma wa sekaijuu e yushutsu sarete imasu"
      ],
      explain: "Bị động với chủ đề là sự vật「日本の車は」và trạng thái đang diễn ra liên tục「輸出されています」."
    },
    {
      id: "jp37-d5",
      viPrompt: "Bia được làm từ lúa mạch. (ビール・麦・造られます)",
      hint: "ビールは + 麦から + 造られます",
      jpAnswer: "ビールは麦から造られます。",
      readingAnswer: "ビールはむぎからつくられます。",
      romajiAnswer: "Biiru wa mugi kara tsukuraremasu.",
      acceptedAnswers: [
        "ビールは麦から造られます",
        "ビールは麦から作られます",
        "ビールはむぎからつくられます",
        "biiru wa mugi kara tsukuraremasu"
      ],
      explain: "Lúa mạch qua quá trình lên men biến đổi chất thành bia (nhìn mắt thường không thấy hạt lúa mạch nữa) nên bắt buộc dùng「から」."
    }
  ],
  quiz: [
    {
      id: "jp37-q1",
      q: "Câu 1: Động từ「誘います」(さそいます — mời, rủ) khi chia sang Thể Bị Động sẽ là gì?",
      options: ["A. さそられます", "B. さそわれます", "C. さそいられます", "D. さそれます"],
      correct: 1,
      explain: "Động từ nhóm I kết thúc bằng「い」trước ます khi chuyển sang hàng [あ] phải đổi thành「わ」+ れます →「誘われます」(さそわれます)."
    },
    {
      id: "jp37-q2",
      q: "Câu 2: けさ、電車の中でだれかに足（ ＿ ）踏まれました。",
      options: ["A. が", "B. は", "C. を", "D. に"],
      correct: 2,
      explain: "Trong câu bị động gián tiếp, bộ phận cơ thể / vật sở hữu của người chịu thiệt hại giữ nguyên trợ từ「を」: 足を踏まれました."
    },
    {
      id: "jp37-q3",
      q: "Câu 3: この教会は有名な建築家（ ＿ ）設計されました。",
      options: ["A. によって", "B. にとって", "C. について", "D. として"],
      correct: 0,
      explain: "Với các động từ sáng tạo/thiết kế/phát minh (設計する、発明する、書く), tác giả thực hiện đi với「によって」."
    },
    {
      id: "jp37-q4",
      q: "Câu 4: 日本酒（お酒）は米（ ＿ ）造られますが、この机は木（ ＿ ）造られました。",
      options: ["A. で ／ から", "B. から ／ で", "C. に ／ で", "D. から ／ から"],
      correct: 1,
      explain: "Gạo lên men thành rượu (biến đổi chất) dùng「から」; gỗ đóng thành bàn (giữ nguyên chất gỗ, nhìn thấy rõ) dùng「で」."
    },
    {
      id: "jp37-q5",
      q: "Câu 5: Khi muốn nói 'Em trai làm hỏng máy tính của tôi (khiến tôi bực mình)', câu nào tự nhiên nhất trong tiếng Nhật?",
      options: [
        "A. 私のパソコンは弟に壊されました。",
        "B. 私は弟にパソコンを壊されました。",
        "C. 私は弟をパソコンに壊されました。",
        "D. 私は弟にパソコンが壊してもらいました。"
      ],
      correct: 1,
      explain: "Trong câu bị động phiền toái, người chịu thiệt hại (私は) phải làm chủ đề, người gây ra đi với「に」và đồ vật đi với「を」."
    },
    {
      id: "jp37-q6",
      q: "Câu 6: 雨の日、山田さんに車で駅まで（ ＿ ）、とても助かりました。",
      options: ["A. 送られて", "B. 送らせて", "C. 送ってもらって", "D. 送りられて"],
      correct: 2,
      explain: "Khi nhận được sự giúp đỡ của người khác và cảm thấy biết ơn (助かりました), ta dùng「～てもらいます」chứ KHÔNG dùng thể bị động."
    },
    {
      id: "jp37-q7",
      q: "Câu 7: きのう、泥棒に財布とお金を（ ＿ ）。",
      options: ["A. 取られました", "B. 取ってもらいました", "C. 取りました", "D. 取れました"],
      correct: 0,
      explain: "Bị kẻ trộm lấy mất ví và tiền là câu bị động thiệt hại: 泥棒に財布とお金を取られました."
    },
    {
      id: "jp37-q8",
      q: "Câu 8: 来月、東京で国際会議が（ ＿ ）。",
      options: ["A. 行います", "B. 行われます", "C. 行られます", "D. 行かれます"],
      correct: 1,
      explain: "「行います」(おこないます — tổ chức, tiến hành) thuộc nhóm I kết thúc bằng「い」→ bị động là「行われます」(おこなわれます)."
    },
    {
      id: "jp37-q9",
      q: "Câu 9: Động từ nhóm III「連れて来ます」(つれてきます — dẫn đến) chia sang thể bị động ngắn (thể thông thường) là gì?",
      options: ["A. 連れて来られる（つれてきられる）", "B. 連れて来られる（つれてこられる）", "C. 連れて来れる（つれてこれる）", "D. 連れて来される（つれてこされる）"],
      correct: 1,
      explain: "「来ます」(きます) khi chia sang bị động đổi thành「来られます」và bắt buộc đọc là「こられます」(thể ngắn: つれてこられる)."
    },
    {
      id: "jp37-q10",
      q: "Câu 10: このお寺は江戸時代（ ＿ ）建てられました。",
      options: ["A. を", "B. で", "C. に", "D. によって"],
      correct: 2,
      explain: "「江戸時代」là mốc thời gian lịch sử nên dùng trợ từ chỉ thời điểm「に」(được xây dựng vào thời kỳ Edo)."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 38,
  phaseId: "jp4_p3",
  title: "Bài 38: Danh Từ Hóa Với Trợ Từ「の」— のは・のが・のを & Câu Nhấn Mạnh",
  summary: "① Vる のは Adj です • ② Vる のが Adj です • ③ Vる のを 忘れました • ④ [Thể thông thường] のを 知っていますか • ⑤ [Thể thông thường] のは N です",
  videos: [
    "05. Nghe hiểu - Google Drive.mp4",
    "chữ hán.mp4",
    "ngữ pháp.mp4",
    "từ vựng 2.mp4",
    "từ vựng.mp4",
    "đọc hiểu.mp4"
  ],
  vocab: [
    { id: "jp38-v1", kana: "そだてます", kanji: "育てます", romaji: "sodatemasu", hanViet: "DỤC", meaning: "Nuôi dưỡng, trồng trọt, chăm bón", group: "1. Động từ sinh hoạt & Công việc" },
    { id: "jp38-v2", kana: "はこびます", kanji: "運びます", romaji: "hakobimasu", hanViet: "VẬN", meaning: "Chở, vận chuyển, khuân vác", group: "1. Động từ sinh hoạt & Công việc" },
    { id: "jp38-v3", kana: "なくなります", kanji: "亡くなります", romaji: "nakunarimasu", hanViet: "VONG", meaning: "Mất, qua đời (cách nói trang trọng của 死にます)", group: "1. Động từ sinh hoạt & Công việc" },
    { id: "jp38-v4", kana: "にゅういんします", kanji: "入院します", romaji: "nyuuin shimasu", hanViet: "NHẬP VIỆN", meaning: "Nhập viện", group: "1. Động từ sinh hoạt & Công việc" },
    { id: "jp38-v5", kana: "たいいんします", kanji: "退院します", romaji: "taiin shimasu", hanViet: "THOÁI VIỆN", meaning: "Xuất viện, ra viện", group: "1. Động từ sinh hoạt & Công việc" },
    { id: "jp38-v6", kana: "いれます", kanji: "入れます", romaji: "iremasu", hanViet: "NHẬP", meaning: "Bật (công tắc, nguồn điện: 電源を入れます)", group: "1. Động từ sinh hoạt & Công việc" },
    { id: "jp38-v7", kana: "きります", kanji: "切ります", romaji: "kirimasu", hanViet: "THIẾT", meaning: "Tắt, ngắt (nguồn điện: 電源を切ります)", group: "1. Động từ sinh hoạt & Công việc" },
    { id: "jp38-v8", kana: "かけます", kanji: "掛けます", romaji: "kakemasu", hanViet: "QUẢI", meaning: "Khóa (ổ khóa: かぎを掛けます)", group: "1. Động từ sinh hoạt & Công việc" },
    { id: "jp38-v9", kana: "せいりします", kanji: "整理します", romaji: "seiri shimasu", hanViet: "CHỈNH LÝ", meaning: "Sắp xếp, dọn dẹp gọn gàng", group: "1. Động từ sinh hoạt & Công việc" },
    { id: "jp38-v10", kana: "おします", kanji: "押します", romaji: "oshimasu", hanViet: "ÁP", meaning: "Đóng dấu, ấn (はんこを押します)", group: "1. Động từ sinh hoạt & Công việc" },
    { id: "jp38-v11", kana: "にています", kanji: "似ています", romaji: "nite imasu", hanViet: "TỰ", meaning: "Giống nhau (ngoại hình, tính cách: 母に似ています)", group: "1. Động từ sinh hoạt & Công việc" },
    { id: "jp38-v12", kana: "せわをします", kanji: "世話をします", romaji: "sewa o shimasu", hanViet: "THẾ THOẠI", meaning: "Chăm sóc, giúp đỡ", group: "1. Động từ sinh hoạt & Công việc" },
    { id: "jp38-v13", kana: "じかんがたちます", kanji: "時間がたちます", romaji: "jikan ga tachimasu", hanViet: "THỜI GIAN", meaning: "Thời gian trôi qua", group: "1. Động từ sinh hoạt & Công việc" },
    { id: "jp38-v14", kana: "けんかします", kanji: "喧嘩します", romaji: "kenka shimasu", hanViet: "HUYÊN HOA", meaning: "Cãi nhau, đánh nhau", group: "1. Động từ sinh hoạt & Công việc" },

    { id: "jp38-v15", kana: "きもちがいい", kanji: "気持ちがいい", romaji: "kimochi ga ii", hanViet: "KHÍ TRÌ", meaning: "Dễ chịu, sảng khoái, thoải mái", group: "2. Tính từ, Tính cách & Cảm giác" },
    { id: "jp38-v16", kana: "きもちがわるい", kanji: "気持ちが悪い", romaji: "kimochi ga warui", hanViet: "KHÍ TRÌ ÁC", meaning: "Khó chịu, buồn nôn, ghê rợn", group: "2. Tính từ, Tính cách & Cảm giác" },
    { id: "jp38-v17", kana: "おおきな～", kanji: "大きな～", romaji: "ookina-", hanViet: "ĐẠI", meaning: "～ to, ～ lớn (luôn đứng trực tiếp trước danh từ)", group: "2. Tính từ, Tính cách & Cảm giác" },
    { id: "jp38-v18", kana: "ちいさな～", kanji: "小さな～", romaji: "chiisana-", hanViet: "TIỂU", meaning: "～ nhỏ, ～ bé (luôn đứng trực tiếp trước danh từ)", group: "2. Tính từ, Tính cách & Cảm giác" },
    { id: "jp38-v19", kana: "おとなしい", kanji: "大人しい", romaji: "otonashii", hanViet: "ĐẠI NHÂN", meaning: "Hiền lành, trầm tính, ngoan ngoãn", group: "2. Tính từ, Tính cách & Cảm giác" },
    { id: "jp38-v20", kana: "だいすき（な）", kanji: "大好き（な）", romaji: "daisuki (na)", hanViet: "ĐẠI HẢO", meaning: "Rất thích, yêu thích nhất", group: "2. Tính từ, Tính cách & Cảm giác" },
    { id: "jp38-v21", kana: "ふしぎ（な）", kanji: "不思議（な）", romaji: "fushigi (na)", hanViet: "BẤT TƯ NGHỊ", meaning: "Kỳ lạ, bí ẩn, kỳ diệu", group: "2. Tính từ, Tính cách & Cảm giác" },
    { id: "jp38-v22", kana: "せいかく", kanji: "性格", romaji: "seikaku", hanViet: "TÍNH CÁCH", meaning: "Tính cách", group: "2. Tính từ, Tính cách & Cảm giác" },
    { id: "jp38-v23", kana: "きちんと", kanji: "", romaji: "kichinto", hanViet: "", meaning: "Ngăn nắp, chỉn chu, đàng hoàng, đúng quy củ", group: "2. Tính từ, Tính cách & Cảm giác" },

    { id: "jp38-v24", kana: "あかちゃん", kanji: "赤ちゃん", romaji: "akachan", hanViet: "XÍCH", meaning: "Em bé sơ sinh", group: "3. Gia đình, Trường học & Địa điểm" },
    { id: "jp38-v25", kana: "ふたご", kanji: "双子", romaji: "futago", hanViet: "SONG TỬ", meaning: "Cặp sinh đôi", group: "3. Gia đình, Trường học & Địa điểm" },
    { id: "jp38-v26", kana: "しまい", kanji: "姉妹", romaji: "shimai", hanViet: "TỶ MUỘI", meaning: "Chị em gái", group: "3. Gia đình, Trường học & Địa điểm" },
    { id: "jp38-v27", kana: "しょうがっこう", kanji: "小学校", romaji: "shougakkou", hanViet: "TIỂU HỌC HIỆU", meaning: "Trường tiểu học", group: "3. Gia đình, Trường học & Địa điểm" },
    { id: "jp38-v28", kana: "ちゅうがっこう", kanji: "中学校", romaji: "chuugakkou", hanViet: "TRUNG HỌC HIỆU", meaning: "Trường trung học cơ sở", group: "3. Gia đình, Trường học & Địa điểm" },
    { id: "jp38-v29", kana: "～ねんせい", kanji: "～年生", romaji: "-nensei", hanViet: "NIÊN SINH", meaning: "Học sinh / Sinh viên năm thứ ～ (５年生 = lớp 5)", group: "3. Gia đình, Trường học & Địa điểm" },
    { id: "jp38-v30", kana: "クラス", kanji: "", romaji: "kurasu", hanViet: "", meaning: "Lớp học", group: "3. Gia đình, Trường học & Địa điểm" },
    { id: "jp38-v31", kana: "えきまえ", kanji: "駅前", romaji: "ekimae", hanViet: "DỊCH TIỀN", meaning: "Khu vực trước nhà ga", group: "3. Gia đình, Trường học & Địa điểm" },
    { id: "jp38-v32", kana: "かいがん", kanji: "海岸", romaji: "kaigan", hanViet: "HẢI NGẠN", meaning: "Bờ biển", group: "3. Gia đình, Trường học & Địa điểm" },

    { id: "jp38-v33", kana: "うそ", kanji: "嘘", romaji: "uso", hanViet: "HƯ", meaning: "Lời nói dối (うそをつきます／言います)", group: "4. Văn phòng & Giao tiếp công sở" },
    { id: "jp38-v34", kana: "しょるい", kanji: "書類", romaji: "shorui", hanViet: "THƯ LOẠI", meaning: "Giấy tờ, tài liệu, hồ sơ", group: "4. Văn phòng & Giao tiếp công sở" },
    { id: "jp38-v35", kana: "でんげん", kanji: "電源", romaji: "dengen", hanViet: "ĐIỆN NGUỒN", meaning: "Nguồn điện, công tắc nguồn", group: "4. Văn phòng & Giao tiếp công sở" },
    { id: "jp38-v36", kana: "～せい", kanji: "～製", romaji: "-sei", hanViet: "CHẾ", meaning: "Sản xuất tại ～ / Làm bằng ～ (ドイツ製 = hàng Đức)", group: "4. Văn phòng & Giao tiếp công sở" },
    { id: "jp38-v37", kana: "かいらん", kanji: "回覧", romaji: "kairan", hanViet: "HỒI LÃM", meaning: "Tập thông báo lưu hành nội bộ", group: "4. Văn phòng & Giao tiếp công sở" },
    { id: "jp38-v38", kana: "けんきゅうしつ", kanji: "研究室", romaji: "kenkyuushitsu", hanViet: "NGHIÊN CỨU THẤT", meaning: "Phòng nghiên cứu", group: "4. Văn phòng & Giao tiếp công sở" },
    { id: "jp38-v39", kana: "はんこ", kanji: "判子", romaji: "hanko", hanViet: "PHÁN TỬ", meaning: "Con dấu cá nhân", group: "4. Văn phòng & Giao tiếp công sở" },
    { id: "jp38-v40", kana: "あ、いけない", kanji: "", romaji: "a, ikenai", hanViet: "", meaning: "Ôi thôi chết rồi! / Hỏng mất rồi! (khi chợt nhớ ra sai sót)", group: "4. Văn phòng & Giao tiếp công sở" },
    { id: "jp38-v41", kana: "おさきに（しつれいします）", kanji: "お先に（失礼します）", romaji: "osaki ni (shitsurei shimasu)", hanViet: "TIÊN (THẤT LỄ)", meaning: "Tôi xin phép về trước ạ", group: "4. Văn phòng & Giao tiếp công sở" }
  ],
  grammar: [
    {
      id: "jp38-g1",
      pattern: "V（る）のは Tính từ です",
      title: "1. Danh từ hóa động từ làm chủ đề nhận xét: Việc làm V thì...",
      explain: "Thêm trợ từ「の」sau động từ thể từ điển (hoặc thể thông thường) để biến cụm động từ thành một danh từ. Đặt trước「は」khi muốn đưa ra đánh giá, nhận xét chung về hành động đó.",
      notes: [
        "Thường đi với các tính từ miêu tả tính chất khách quan: おもしろい (thú vị), 楽しい (vui), 難しい (khó), 簡単 (dễ), 大変 (vất vả), 危険／危ない (nguy hiểm), 気持ちがいい (dễ chịu), 体によくない (không tốt cho sức khỏe)."
      ],
      examples: [
        { jp: "テニスをするのはとてもおもしろいです。", reading: "テニスをするのはとてもおもしろいです。", romaji: "Tenisu o suru no wa totemo omoshiroi desu.", vi: "Việc chơi quần vợt rất thú vị." },
        { jp: "働きながら子どもを育てるのは大変です。", reading: "はたらきながらこどもをそだてるのはたいへんです。", romaji: "Hatarakinagara kodomo o sodateru no wa taihen desu.", vi: "Vừa đi làm vừa nuôi dạy con cái thì rất vất vả." },
        { jp: "自分の気持ちを外国語で伝えるのは難しいと思います。", reading: "じぶんのきもちをがいこくごでつたえるのはむずかしいとおもいます。", romaji: "Jibun no kimochi o gaikokugo de tsutaeru no wa muzukashii to omoimasu.", vi: "Tôi nghĩ việc truyền đạt cảm xúc của mình bằng ngoại ngữ là rất khó." }
      ]
    },
    {
      id: "jp38-g2",
      pattern: "V（る）のが Tính từ（好き／嫌い／上手／下手／速い／遅い）です",
      title: "2. Sở thích, năng khiếu & tốc độ thực hiện hành động",
      explain: "Khi vị ngữ là các tính từ chỉ sở thích (好き、嫌い), năng lực/kỹ năng (上手、下手) hoặc tốc độ (速い、遅い、早い), cụm động từ danh từ hóa bằng「の」đi với trợ từ「が」.",
      notes: [
        "Khi muốn đối chiếu hai hành động ngược nhau (ví dụ: Xem thì thích nhưng chơi thì dở), trợ từ「が」được đổi thành「は」để nhấn mạnh sự tương phản: 見るのは好きですが、やるのは下手です."
      ],
      examples: [
        { jp: "私は花を育てるのが好きです。", reading: "わたしははなをそだてるのがすきです。", romaji: "Watashi wa hana o sodateru no ga suki desu.", vi: "Tôi thích trồng và chăm sóc hoa." },
        { jp: "マリアさんはプレゼントを選ぶのが上手です。", reading: "マリアさんはプレゼントをえらぶのがじょうずです。", romaji: "Maria-san wa purezento o erabu no ga jouzu desu.", vi: "Bạn Maria rất khéo chọn quà tặng." },
        { jp: "東京の人は歩くのが速いです。", reading: "とうきょうのひとはあるくのがはやいです。", romaji: "Toukyou no hito wa aruku no ga hayai desu.", vi: "Người ở Tokyo đi bộ rất nhanh." }
      ]
    },
    {
      id: "jp38-g3",
      pattern: "V（る）のを 忘れました",
      title: "3. Quên thực hiện một hành động: Quên làm V",
      explain: "Diễn tả việc đáng lẽ phải làm hành động V nhưng lại quên mất chưa thực hiện.",
      notes: [
        "Phân biệt:「かぎを忘れました」(để quên chìa khóa) ≠「かぎを掛けるのを忘れました」(quên khóa cửa)."
      ],
      examples: [
        { jp: "帰るとき、コピー機の電源を切るのを忘れました。", reading: "かえるとき、コピーきのでんげんをきるのをわすれました。", romaji: "Kaeru toki, kopiiki no dengen o kiru no o wasuremashita.", vi: "Lúc ra về tôi đã quên tắt nguồn máy photocopy." },
        { jp: "手紙を出しましたが、切手を貼るのを忘れてしまいました。", reading: "てがみをだしましたが、きってをはるのをわすれてしまいました。", romaji: "Tegami o dashimashita ga, kitte o haru no o wasurete shimaimashita.", vi: "Tôi đã gửi thư đi nhưng lại lỡ quên dán tem mất rồi." }
      ]
    },
    {
      id: "jp38-g4",
      pattern: "[Mệnh đề thể thông thường] のを 知っていますか",
      title: "4. Hỏi và xác nhận thông tin: Bạn có biết việc ~ không?",
      explain: "Dùng trợ từ「の」để đóng gói toàn bộ một mệnh đề sự kiện (chia ở thể thông thường) làm tân ngữ của「知っていますか」.",
      notes: [
        "Quy tắc kết hợp trước「の」: Động từ & Tính từ đuôi い giữ nguyên thể thông thường; Tính từ đuôi な và Danh từ ở hiện tại khẳng định phải đổi「だ」thành「な」(ví dụ: 暇なのを、休みなのを).",
        "Khi trả lời 'Không, tôi không biết (bây giờ bạn nói tôi mới biết)', phải dùng thì quá khứ「いいえ、知りませんでした」(KHÔNG dùng いいえ、知りません)."
      ],
      examples: [
        { jp: "駅前に大きなレストランができたのを知っていますか。— いいえ、知りませんでした。", reading: "えきまえにおおきなレストランができたのをしっていますか。— いいえ、しりませんでした。", romaji: "Ekimae ni ookina resutoran ga dekita no o shitte imasu ka. — Iie, shirimasen deshita.", vi: "Bạn có biết trước nhà ga mới mở một nhà hàng lớn không? — Không, giờ tôi mới biết đấy." },
        { jp: "来月、佐藤さんが会社をやめるのを知っていますか。", reading: "らいげつ、さとうさんがかいしゃをやめるのをしっていますか。", romaji: "Raigetsu, Satou-san ga kaisha o yameru no o shitte imasu ka.", vi: "Bạn có biết chuyện tháng sau anh Sato sẽ nghỉ việc ở công ty không?" }
      ]
    },
    {
      id: "jp38-g5",
      pattern: "[Mệnh đề thể thông thường] のは N です",
      title: "5. Câu chẻ nhấn mạnh thông tin N & Phân biệt「の」với「こと」",
      explain: "Đưa thông tin đã biết vào mệnh đề trước「のは」và đặt thông tin trọng tâm muốn nhấn mạnh (thời gian, địa điểm, người, sự vật N) ngay trước「です」.",
      notes: [
        "Cũng nhớ quy tắc Tính từ đuôi な / Danh từ +「な」+「のは」(ví dụ: 一番大切なのは健康です).",
        "KHÔNG dùng「の」thay cho「こと」trong 3 cấu trúc cố định: ① Vることができます (có thể), ② Vたことがあります (đã từng), ③ 趣味／夢は Vることです (sở thích/ước mơ là...)."
      ],
      examples: [
        { jp: "私が生まれたのは北海道の小さな町です。", reading: "わたしがうまれたのはほっかいどうのちいさなまちです。", romaji: "Watashi ga umareta no wa Hokkaidou no chiisana machi desu.", vi: "Nơi tôi sinh ra là một thị trấn nhỏ ở Hokkaido." },
        { jp: "１年で一番忙しいのは１２月です。", reading: "いちねんでいちばんいそがしいのはじゅうにがつです。", romaji: "Ichinen de ichiban isogashii no wa juunigatsu desu.", vi: "Tháng bận rộn nhất trong năm là tháng 12." },
        { jp: "私が日本へ来たのは去年の３月です。", reading: "わたしがにほんへきたのはきょねんのさんがつです。", romaji: "Watashi ga Nihon e kita no wa kyonen no sangatsu desu.", vi: "Thời điểm tôi sang Nhật là vào tháng 3 năm ngoái." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại Bài 38: Công việc văn phòng & Khảo sát『Thứ muốn xóa bỏ nhất』",
    context: "Tanaka và Karina vừa xử lý tập thông báo ở văn phòng vừa trò chuyện vui về bài khảo sát 'Thứ người Nhật muốn xóa bỏ nhất'.",
    contextVi: "Tanaka và Karina vừa xử lý tập thông báo ở văn phòng vừa trò chuyện vui về bài khảo sát 'Thứ người Nhật muốn xóa bỏ nhất'.",
    lines: [
      {
        speaker: "田中",
        jp: "カリナさん、この回覧を見たら、名前の下にはんこを押すのを忘れないでくださいね。",
        reading: "カリナさん、このかいらんをみたら、なまえのしたにはんこをおすのをわすれないでくださいね。",
        romaji: "Karina-san, kono kairan o mitara, namae no shita ni hanko o osu no o wasurenaide kudasai ne.",
        vi: "Bạn Karina ơi, xem xong tập thông báo lưu hành này thì đừng quên đóng dấu xuống dưới tên mình nhé."
      },
      {
        speaker: "カリナ",
        jp: "あ、いけない！きのう出した書類に名前を書くのを忘れてしまいました。",
        reading: "あ、いけない！きのうだしたしょるいになまえをかくのをわすれてしまいました。",
        romaji: "A, ikenai! Kinou dashita shorui ni namae o kaku no o wasurete shimaimashita.",
        vi: "Ôi thôi chết rồi! Em lỡ quên ghi tên vào tập hồ sơ nộp hôm qua mất rồi."
      },
      {
        speaker: "田中",
        jp: "大丈夫ですよ。私がきちんと整理しておきましたから。ところで、カリナさんは雑誌を読むのが好きですか。",
        reading: "だいじょうぶですよ。わたしがきちんとせいりしておきましたから。ところで、カリナさんはざっしをよむのがすきですか。",
        romaji: "Daijoubu desu yo. Watashi ga kichinto seiri shite okimashita kara. Tokorode, Karina-san wa zasshi o yomu no ga suki desu ka.",
        vi: "Không sao đâu, tôi đã sắp xếp lại cẩn thận giúp bạn rồi. Nhân tiện, Karina có thích đọc tạp chí không?"
      },
      {
        speaker: "カリナ",
        jp: "ええ、大好きです。さっき『一番消したいもの』というアンケートを読んだんですが、とてもおもしろかったですよ。",
        reading: "ええ、だいすきです。さっき『いちばんけしたいもの』というアンケートをよんだんですが、とてもおもしろかったですよ。",
        romaji: "Ee, daisuki desu. Sakki 'Ichiban keshitai mono' to iu ankeeto o yonda n desu ga, totemo omoshirokatta desu yo.",
        vi: "Dạ rất thích ạ. Vừa nãy em đọc bài khảo sát 'Thứ bạn muốn xóa bỏ nhất', thú vị lắm anh ạ."
      },
      {
        speaker: "田中",
        jp: "へえ、日本人が一番消したいと思っているのは何ですか。",
        reading: "へえ、にほんじんがいちばんけしたいとおもっているのはなんですか。",
        romaji: "Hee, Nihonjin ga ichiban keshitai to omotte iru no wa nan desu ka.",
        vi: "Ồ, thứ mà người Nhật muốn xóa bỏ nhất là gì thế?"
      },
      {
        speaker: "カリナ",
        jp: "一番多いのは「今までにした恥ずかしいこと」で、子どもたちが一番消したいのは「学校の成績」だそうです！",
        reading: "いちばんおおいのは「いままでにしたはずかしいこと」で、こどもたちがいちばんけしたいのは「がっこうのせいせき」だそうです！",
        romaji: "Ichiban ooi no wa 'ima made ni shita hazukashii koto' de, kodomotachi ga ichiban keshitai no wa 'gakkou no seiseki' da sou desu!",
        vi: "Nhiều nhất là 'những chuyện xấu hổ từng làm từ trước tới nay', còn thứ bọn trẻ muốn xóa nhất nghe nói là 'bảng điểm ở trường' đấy ạ!"
      }
    ]
  },
  drills: [
    {
      id: "jp38-d1",
      viPrompt: "Đêm khuya đi bộ một mình thì nguy hiểm. (夜遅く・一人で歩く・危ない)",
      hint: "夜遅く一人で + 歩くのは + 危ないです",
      jpAnswer: "夜遅く一人で歩くのは危ないです。",
      readingAnswer: "よるおそくひとりであるくのはあぶないです。",
      romajiAnswer: "Yoru osoku hitori de aruku no wa abunai desu.",
      acceptedAnswers: [
        "夜遅く一人で歩くのは危ないです",
        "夜遅く１人で歩くのは危ないです",
        "よるおそくひとりであるくのはあぶないです",
        "yoru osoku hitori de aruku no wa abunai desu"
      ],
      explain: "Danh từ hóa cụm động từ「夜遅く一人で歩く」bằng「のは」để đưa ra nhận xét chung「危ないです」."
    },
    {
      id: "jp38-d2",
      viPrompt: "Tôi kém khoản sắp xếp đồ đạc. (整理します・下手)",
      hint: "私は + 整理するのが + 下手です",
      jpAnswer: "私は整理するのが下手です。",
      readingAnswer: "わたしはせいりするのがへたです。",
      romajiAnswer: "Watashi wa seiri suru no ga heta desu.",
      acceptedAnswers: [
        "私は整理するのが下手です",
        "わたしはせいりするのがへたです",
        "整理するのが下手です",
        "せいりするのがへたです",
        "watashi wa seiri suru no ga heta desu"
      ],
      explain: "Trước các tính từ chỉ năng lực/sở thích như 上手・下手・好き・嫌い, cụm động từ danh từ hóa đi với「のが」."
    },
    {
      id: "jp38-d3",
      viPrompt: "Khi ra về, xin đừng quên tắt nguồn máy photocopy. (帰るとき・コピー機の電源を切る)",
      hint: "帰るときは、コピー機の電源を + 切るのを + 忘れないでください",
      jpAnswer: "帰るときは、コピー機の電源を切るのを忘れないでください。",
      readingAnswer: "かえるときは、コピーきのでんげんをきるのをわすれないでください。",
      romajiAnswer: "Kaeru toki wa, kopiiki no dengen o kiru no o wasurenaide kudasai.",
      acceptedAnswers: [
        "帰るときは、コピー機の電源を切るのを忘れないでください",
        "帰るときはコピー機の電源を切るのを忘れないでください",
        "帰るとき、コピー機の電源を切るのを忘れないでください",
        "かえるときは、コピーきのでんげんをきるのをわすれないでください",
        "kaeru toki wa, kopiiki no dengen o kiru no o wasurenaide kudasai"
      ],
      explain: "「電源を切る」(tắt nguồn điện) +「のを忘れないでください」(xin đừng quên làm việc đó)."
    },
    {
      id: "jp38-d4",
      viPrompt: "Tôi đã không biết chuyện con trai ông Ogawa thi đỗ đại học. (小川さんの息子さん・大学に合格しました)",
      hint: "小川さんの息子さんが大学に + 合格したのを + 知りませんでした",
      jpAnswer: "小川さんの息子さんが大学に合格したのを知りませんでした。",
      readingAnswer: "おがわさんのむすこさんがだいがくにごうかくしたのをしりませんでした。",
      romajiAnswer: "Ogawa-san no musukosan ga daigaku ni goukaku shita no o shirimasen deshita.",
      acceptedAnswers: [
        "小川さんの息子さんが大学に合格したのを知りませんでした",
        "おがわさんのむすこさんがだいがくにごうかくしたのをしりませんでした",
        "ogawa-san no musukosan ga daigaku ni goukaku shita no o shirimasen deshita"
      ],
      explain: "Sự việc đã xảy ra chia ở thể quá khứ thông thường「合格した」+「のを知りませんでした」(đã không biết)."
    },
    {
      id: "jp38-d5",
      viPrompt: "Thời điểm bố tôi qua đời là 3 năm trước. (父が亡くなりました・３年前)",
      hint: "父が + 亡くなったのは + ３年前です",
      jpAnswer: "父が亡くなったのは３年前です。",
      readingAnswer: "ちちがなくなったのはさんねんまえです。",
      romajiAnswer: "Chichi ga nakunatta no wa sannen mae desu.",
      acceptedAnswers: [
        "父が亡くなったのは３年前です",
        "父が亡くなったのは3年前です",
        "父が亡くなったのは三年前です",
        "ちちがなくなったのはさんねんまえです",
        "chichi ga nakunatta no wa sannen mae desu"
      ],
      explain: "Mẫu câu nhấn mạnh thời điểm N:「[Mệnh đề thể thông thường] のは + ３年前です」."
    }
  ],
  quiz: [
    {
      id: "jp38-q1",
      q: "Câu 1: 私は星を見る（ ＿ ）好きです。",
      options: ["A. のは", "B. のが", "C. のを", "D. ので"],
      correct: 1,
      explain: "Tính từ chỉ sở thích「好きです」đi với trợ từ「が」, nên cụm động từ danh từ hóa là「見るのが好きです」."
    },
    {
      id: "jp38-q2",
      q: "Câu 2: 外国語でスピーチをする（ ＿ ）とても難しいです。",
      options: ["A. のは", "B. のを", "C. のに", "D. こと"],
      correct: 0,
      explain: "Đưa hành động 'thuyết trình bằng ngoại ngữ' lên làm chủ đề nhận xét với「難しいです」dùng「するのは」."
    },
    {
      id: "jp38-q3",
      q: "Câu 3: 手紙を出しましたが、切手を貼る（ ＿ ）忘れてしまいました。",
      options: ["A. のが", "B. のは", "C. のを", "D. こと"],
      correct: 2,
      explain: "Quên thực hiện hành động nào đó dùng mẫu cố định「Vるのを忘れます」."
    },
    {
      id: "jp38-q4",
      q: "Câu 4: A:「先週、林さんが結婚したのを知っていますか。」— B:「いいえ、（ ＿ ）。」",
      options: ["A. 知っていません", "B. 知りません", "C. 知りませんでした", "D. 知らなかったです"],
      correct: 2,
      explain: "Khi nghe người khác báo tin mình chưa từng biết trước đó, người Nhật luôn đáp「いいえ、知りませんでした」(trước lúc bạn nói thì tôi đã không biết)."
    },
    {
      id: "jp38-q5",
      q: "Câu 5: １年で一番（ ＿ ）のは１２月です。",
      options: ["A. 忙しい", "B. 忙しかった", "C. 忙しいな", "D. 忙しくて"],
      correct: 0,
      explain: "Tính từ đuôi い kết hợp trực tiếp với「のは」ở thể thông thường: 一番忙しいのは１２月です."
    },
    {
      id: "jp38-q6",
      q: "Câu 6: 生活の中で一番（ ＿ ）のは健康です。",
      options: ["A. 大切", "B. 大切だ", "C. 大切な", "D. 大切の"],
      correct: 2,
      explain: "Tính từ đuôi な khi đứng trước trợ từ danh từ hóa「の」phải đổi「だ」thành「な」: 一番大切なのは健康です."
    },
    {
      id: "jp38-q7",
      q: "Câu 7: 私の趣味は古い切手を集める（ ＿ ）です。",
      options: ["A. の", "B. こと", "C. もの", "D. よう"],
      correct: 1,
      explain: "Khi vị ngữ định nghĩa trực tiếp danh từ chủ ngữ (私の趣味は ～ です), bắt buộc dùng「Vることです」, KHÔNG dùng「Vるのです」."
    },
    {
      id: "jp38-q8",
      q: "Câu 8: リーさんは漢字を５００字ぐらい読む（ ＿ ）ができます。",
      options: ["A. の", "B. よう", "C. こと", "D. もの"],
      correct: 2,
      explain: "Mẫu năng lực cố định là「Vることができます」, tuyệt đối không thay「こと」bằng「の」."
    },
    {
      id: "jp38-q9",
      q: "Câu 9: サッカーは見る（ ＿ ）好きですが、やる（ ＿ ）下手です。",
      options: ["A. のが ／ のが", "B. のは ／ のは", "C. のを ／ のを", "D. のが ／ のを"],
      correct: 1,
      explain: "Khi đặt hai hành động「見る」và「やる」trong thế đối lập tương phản qua「ですが」, trợ từ「が」chuyển thành「は」: 見るのは…、やるのは…."
    },
    {
      id: "jp38-q10",
      q: "Câu 10: 書類を入れた引き出しのかぎを（ ＿ ）のを忘れないようにしてください。",
      options: ["A. 入れる", "B. 切る", "C. 押す", "D. 掛ける"],
      correct: 3,
      explain: "Cụm từ vựng cố định Bài 38:「かぎを掛けます」(khóa ổ khóa);「電源を入れます／切ります」(bật/tắt nguồn);「はんこを押します」(đóng dấu)."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 39,
  phaseId: "jp4_p3",
  title: "Bài 39: Nguyên Nhân – Kết Quả Với ～て・～で・～ので & Giữa Chừng ～途中で",
  summary: "① Vて／Vなくて ＋ Cảm xúc / Trạng thái • ② Aい(くて)／Aな(で) ＋ Cảm xúc / Khả năng • ③ N(sự cố, thiên tai) で、～ • ④ [Thể thông thường] ので、～ • ⑤ [Vる／Nの] 途中で",
  videos: [
    "01. Chữ hán - Google Drive.mp4",
    "02. Ngữ pháp - Google Drive.mp4",
    "04. Đọc hiểu - Google Drive.mp4",
    "05. Nghe hiểu - Google Drive.mp4",
    "từ vựng 2.mp4",
    "từ vựng.mp4"
  ],
  vocab: [
    { id: "jp39-v1", kana: "こたえます", kanji: "答えます", romaji: "kotaemasu", hanViet: "ĐÁP", meaning: "Trả lời (câu hỏi: 質問に答えます)", group: "1. Động từ sự cố & Trạng thái" },
    { id: "jp39-v2", kana: "たおれます", kanji: "倒れます", romaji: "taoremasu", hanViet: "ĐẢO", meaning: "Đổ, sập, ngã gục (tòa nhà, cây cối, người)", group: "1. Động từ sự cố & Trạng thái" },
    { id: "jp39-v3", kana: "やけます", kanji: "焼けます", romaji: "yakemasu", hanViet: "THIÊU", meaning: "Bị cháy, bị thiêu rụi (家が焼けます); nướng chín", group: "1. Động từ sự cố & Trạng thái" },
    { id: "jp39-v4", kana: "とおります", kanji: "通ります", romaji: "toorimasu", hanViet: "THÔNG", meaning: "Đi qua, chạy qua (con đường: この道を通ります)", group: "1. Động từ sự cố & Trạng thái" },
    { id: "jp39-v5", kana: "しにます", kanji: "死にます", romaji: "shinimasu", hanViet: "TỬ", meaning: "Chết", group: "1. Động từ sự cố & Trạng thái" },
    { id: "jp39-v6", kana: "ぶつかります", kanji: "", romaji: "butsukarimasu", hanViet: "", meaning: "Đâm vào, va chạm vào (トラックにぶつかります)", group: "1. Động từ sự cố & Trạng thái" },
    { id: "jp39-v7", kana: "ならびます", kanji: "並びます", romaji: "narabimasu", hanViet: "TỊNH", meaning: "Xếp hàng", group: "1. Động từ sự cố & Trạng thái" },
    { id: "jp39-v8", kana: "ちこくします", kanji: "遅刻します", romaji: "chikoku shimasu", hanViet: "TRÌ KHẮC", meaning: "Đi muộn, đến trễ (giờ học, giờ làm)", group: "1. Động từ sự cố & Trạng thái" },
    { id: "jp39-v9", kana: "そうたいします", kanji: "早退します", romaji: "soutai shimasu", hanViet: "TẢO THOÁI", meaning: "Xin về sớm (trước giờ tan học / tan làm)", group: "1. Động từ sự cố & Trạng thái" },
    { id: "jp39-v10", kana: "りこんします", kanji: "離婚します", romaji: "rikon shimasu", hanViet: "LY HÔN", meaning: "Ly hôn", group: "1. Động từ sự cố & Trạng thái" },

    { id: "jp39-v11", kana: "びっくりします", kanji: "", romaji: "bikkuri shimasu", hanViet: "", meaning: "Ngạc nhiên, giật mình", group: "2. Cảm xúc & Tính từ đánh giá" },
    { id: "jp39-v12", kana: "がっかりします", kanji: "", romaji: "gakkari shimasu", hanViet: "", meaning: "Thất vọng, hụt hẫng", group: "2. Cảm xúc & Tính từ đánh giá" },
    { id: "jp39-v13", kana: "あんしんします", kanji: "安心します", romaji: "anshin shimasu", hanViet: "AN TÂM", meaning: "Yên tâm, nhẹ nhõm", group: "2. Cảm xúc & Tính từ đánh giá" },
    { id: "jp39-v14", kana: "うれしい", kanji: "嬉しい", romaji: "ureshii", hanViet: "HỶ", meaning: "Vui sướng, hạnh phúc", group: "2. Cảm xúc & Tính từ đánh giá" },
    { id: "jp39-v15", kana: "かなしい", kanji: "悲しい", romaji: "kanashii", hanViet: "BI", meaning: "Đau buồn, bi thương", group: "2. Cảm xúc & Tính từ đánh giá" },
    { id: "jp39-v16", kana: "はずかしい", kanji: "恥ずかしい", romaji: "hazukashii", hanViet: "SỈ", meaning: "Xấu hổ, ngượng ngùng", group: "2. Cảm xúc & Tính từ đánh giá" },
    { id: "jp39-v17", kana: "さびしい／さみしい", kanji: "寂しい", romaji: "sabishii / samishii", hanViet: "TỊCH", meaning: "Buồn, cô đơn, nhớ nhung", group: "2. Cảm xúc & Tính từ đánh giá" },
    { id: "jp39-v18", kana: "ふくざつ（な）", kanji: "複雑（な）", romaji: "fukuzatsu (na)", hanViet: "PHỨC TẠP", meaning: "Phức tạp, rắc rối", group: "2. Cảm xúc & Tính từ đánh giá" },
    { id: "jp39-v19", kana: "じゃま（な）", kanji: "邪魔（な）", romaji: "jama (na)", hanViet: "TÀ MA", meaning: "Cản trở, vướng víu, làm phiền", group: "2. Cảm xúc & Tính từ đánh giá" },
    { id: "jp39-v20", kana: "きたない", kanji: "汚い", romaji: "kitanai", hanViet: "Ô", meaning: "Bẩn, dơ bẩn", group: "2. Cảm xúc & Tính từ đánh giá" },

    { id: "jp39-v21", kana: "じしん", kanji: "地震", romaji: "jishin", hanViet: "ĐỊA CHẤN", meaning: "Động đất", group: "3. Thiên tai, Sự kiện & Sinh hoạt" },
    { id: "jp39-v22", kana: "たいふう", kanji: "台風", romaji: "taifuu", hanViet: "ĐÀI PHONG", meaning: "Bão", group: "3. Thiên tai, Sự kiện & Sinh hoạt" },
    { id: "jp39-v23", kana: "かじ", kanji: "火事", romaji: "kaji", hanViet: "HỎA SỰ", meaning: "Hỏa hoạn, vụ cháy", group: "3. Thiên tai, Sự kiện & Sinh hoạt" },
    { id: "jp39-v24", kana: "じこ", kanji: "事故", romaji: "jiko", hanViet: "SỰ CỐ", meaning: "Tai nạn, sự cố (交通事故 = tai nạn giao thông)", group: "3. Thiên tai, Sự kiện & Sinh hoạt" },
    { id: "jp39-v25", kana: "おみあい", kanji: "お見合い", romaji: "omiai", hanViet: "KIẾN HỢP", meaning: "Cuộc xem mắt, mai mối", group: "3. Thiên tai, Sự kiện & Sinh hoạt" },
    { id: "jp39-v26", kana: "でんわだい", kanji: "電話代", romaji: "denwadai", hanViet: "ĐIỆN THOẠI ĐẠI", meaning: "Tiền cước điện thoại", group: "3. Thiên tai, Sự kiện & Sinh hoạt" },
    { id: "jp39-v27", kana: "～だい", kanji: "～代", romaji: "-dai", hanViet: "ĐẠI", meaning: "Tiền ～, chi phí ～ (ホテル代 = tiền khách sạn)", group: "3. Thiên tai, Sự kiện & Sinh hoạt" },
    { id: "jp39-v28", kana: "フロント", kanji: "", romaji: "furonto", hanViet: "", meaning: "Quầy tiếp tân, lễ tân khách sạn", group: "3. Thiên tai, Sự kiện & Sinh hoạt" },
    { id: "jp39-v29", kana: "～ごうしつ", kanji: "～号室", romaji: "-goushitsu", hanViet: "HIỆU THẤT", meaning: "Phòng số ～", group: "3. Thiên tai, Sự kiện & Sinh hoạt" },
    { id: "jp39-v30", kana: "あせ", kanji: "汗", romaji: "ase", hanViet: "HÃN", meaning: "Mồ hôi (汗をかきます = đổ mồ hôi)", group: "3. Thiên tai, Sự kiện & Sinh hoạt" },
    { id: "jp39-v31", kana: "タオル", kanji: "", romaji: "taoru", hanViet: "", meaning: "Khăn mặt, khăn bông", group: "3. Thiên tai, Sự kiện & Sinh hoạt" },
    { id: "jp39-v32", kana: "せっけん", kanji: "石鹸", romaji: "sekken", hanViet: "THẠCH KIỂM", meaning: "Xà phòng, bánh xà bông", group: "3. Thiên tai, Sự kiện & Sinh hoạt" },
    { id: "jp39-v33", kana: "トラック", kanji: "", romaji: "torakku", hanViet: "", meaning: "Xe tải", group: "3. Thiên tai, Sự kiện & Sinh hoạt" },
    { id: "jp39-v34", kana: "おおぜい", kanji: "大勢", romaji: "oozei", hanViet: "ĐẠI THẾ", meaning: "Đông người (dùng như phó từ: 人が大勢います)", group: "3. Thiên tai, Sự kiện & Sinh hoạt" },

    { id: "jp39-v35", kana: "とちゅう（で）", kanji: "途中（で）", romaji: "tochuu (de)", hanViet: "ĐỒ TRUNG", meaning: "Giữa đường, giữa chừng, đang lúc", group: "4. Giao tiếp & Từ vựng Đọc hiểu (万次郎)" },
    { id: "jp39-v36", kana: "おつかれさまでした", kanji: "お疲れ様でした", romaji: "otsukaresama deshita", hanViet: "BÌ DẠNG", meaning: "Anh/chị đã vất vả rồi (lời chào khi xong việc/ra về)", group: "4. Giao tiếp & Từ vựng Đọc hiểu (万次郎)" },
    { id: "jp39-v37", kana: "うかがいます", kanji: "伺います", romaji: "ukagaimasu", hanViet: "TỰ", meaning: "Xin phép đến thăm / hỏi (khiêm nhường ngữ của 行きます・聞きます)", group: "4. Giao tiếp & Từ vựng Đọc hiểu (万次郎)" },
    { id: "jp39-v38", kana: "むじんとう", kanji: "無人島", romaji: "mujintou", hanViet: "VÔ NHÂN ĐẢO", meaning: "Đảo hoang không người ở", group: "4. Giao tiếp & Từ vựng Đọc hiểu (万次郎)" },
    { id: "jp39-v39", kana: "せんちょう", kanji: "船長", romaji: "senchou", hanViet: "THUYỀN TRƯỞNG", meaning: "Thuyền trưởng", group: "4. Giao tiếp & Từ vựng Đọc hiểu (万次郎)" },
    { id: "jp39-v40", kana: "こうかい", kanji: "航海", romaji: "koukai", hanViet: "HÀNG HẢI", meaning: "Chuyến hải trình, đi biển", group: "4. Giao tiếp & Từ vựng Đọc hiểu (万次郎)" },
    { id: "jp39-v41", kana: "ばくふ", kanji: "幕府", romaji: "bakufu", hanViet: "MẠC PHỦ", meaning: "Chính quyền Mạc phủ (thời Edo)", group: "4. Giao tiếp & Từ vựng Đọc hiểu (万次郎)" },
    { id: "jp39-v42", kana: "きんしします", kanji: "禁止します", romaji: "kinshi shimasu", hanViet: "CẤM CHỈ", meaning: "Cấm, nghiêm cấm", group: "4. Giao tiếp & Từ vựng Đọc hiểu (万次郎)" },
    { id: "jp39-v43", kana: "ぼうえき", kanji: "貿易", romaji: "boueki", hanViet: "MẬU DỊCH", meaning: "Ngoại thương, mậu dịch quốc tế", group: "4. Giao tiếp & Từ vựng Đọc hiểu (万次郎)" }
  ],
  grammar: [
    {
      id: "jp39-g1",
      pattern: "Vて ／ Vなくて、～（Cảm xúc / Trạng thái / Sự việc quá khứ）",
      title: "1. Nguyên nhân bằng động từ thể て: Vì làm (không làm) V nên...",
      explain: "Mệnh đề trước chia ở thể て (khẳng định: Vて; phủ định: Vない → Vなくて) chỉ nguyên nhân trực tiếp dẫn đến cảm xúc, trạng thái hoặc kết quả ngoài ý muốn ở mệnh đề sau.",
      notes: [
        "Vế sau CHỈ ĐƯỢC DÙNG 3 nhóm vị ngữ phi ý chí: ① Từ chỉ cảm xúc/tâm trạng (びっくりする、安心する、がっかりする、困る、うれしい、寂しい、恥ずかしい、残念だ); ② Động từ khả năng / trạng thái (行けない、わからない、見えない); ③ Sự việc khách quan đã xảy ra trong quá khứ (遅れてしまいました、叱られました).",
        "Mệnh đề trước phải xảy ra TRƯỚC mệnh đề sau theo trình tự thời gian."
      ],
      examples: [
        { jp: "ニュースを聞いて、びっくりしました。", reading: "ニュースをきいて、びっくりしました。", romaji: "Nyuusu o kiite, bikkuri shimashita.", vi: "Nghe bản tin xong tôi đã vô cùng ngạc nhiên." },
        { jp: "家族に会えなくて、寂しいです。", reading: "かぞくにあえなくて、さびしいです。", romaji: "Kazoku ni aenakute, sabishii desu.", vi: "Vì không gặp được gia đình nên tôi thấy buồn và nhớ nhà." },
        { jp: "授業に遅れて、先生に叱られました。", reading: "じゅぎょうにおくれて、せんせいにしかられました。", romaji: "Jugyou ni okurete, sensei ni shikararemashita.", vi: "Vì vào lớp muộn nên tôi đã bị thầy giáo mắng." }
      ]
    },
    {
      id: "jp39-g2",
      pattern: "Aい（～くて）／ Aな（～で）、～",
      title: "2. Nguyên nhân từ tính từ: Vì có tính chất A nên...",
      explain: "Tính từ đuôi い đổi「い → くて」, tính từ đuôi な đổi「な → で」để nối nguyên nhân với kết quả phi ý chí ở vế sau.",
      notes: [
        "TUYỆT ĐỐI KHÔNG dùng ý chí, mệnh lệnh, rủ rê, xin phép ở vế sau (～たい、～てください、～ないでください、～ましょう、～つもり). Nếu vế sau có ý chí, bắt buộc phải dùng「～から」hoặc「～ので」(ví dụ: 危ないですから、機械に触らないでください)."
      ],
      examples: [
        { jp: "土曜日は都合が悪くて、行けません。", reading: "どようびはつごうがわるくて、いけません。", romaji: "Doyoubi wa tsugou ga warukute, ikemasen.", vi: "Vì thứ Bảy tôi không thu xếp được thời gian nên không thể đi được." },
        { jp: "話が複雑で、よくわかりませんでした。", reading: "はなしがふくざつで、よくわかりませんでした。", romaji: "Hanashi ga fukuzatsu de, yoku wakarimasen deshita.", vi: "Vì câu chuyện phức tạp nên tôi đã không hiểu rõ lắm." },
        { jp: "このコーヒーは熱くて、飲めません。", reading: "このコーヒーはあつくて、のめません。", romaji: "Kono koohii wa atsukute, nomemasen.", vi: "Cốc cà phê này nóng quá nên tôi không uống được." }
      ]
    },
    {
      id: "jp39-g3",
      pattern: "N（sự cố / thiên tai / bệnh tật）で、～",
      title: "3. Trợ từ「で」chỉ nguyên nhân khách quan từ danh từ",
      explain: "Đặt trợ từ「で」ngay sau các danh từ chỉ thiên tai, tai nạn, sự kiện hoặc bệnh tật (地震、台風、火事、事故、病気、仕事...) để diễn tả nguyên nhân gây ra một hậu quả khách quan.",
      notes: [
        "Tương tự mẫu 1 & 2, vế sau của「N で」là kết quả khách quan/trạng thái quá khứ, KHÔNG dùng cho hành động chủ ý tương lai (không nói 病気であした休みます mà phải nói 病気なので／病気ですから、あした休みます)."
      ],
      examples: [
        { jp: "地震でビルが倒れました。", reading: "じしんでビルがたおれました。", romaji: "Jishin de biru ga taoremashita.", vi: "Tòa nhà đã bị sập do động đất." },
        { jp: "台風で木が倒れて、電車が止まりました。", reading: "たいふうできがたおれて、でんしゃがとまりました。", romaji: "Taifuu de ki ga taorete, densha ga tomarimashita.", vi: "Do bão nên cây bị đổ và tàu điện đã ngừng chạy." },
        { jp: "病気で先週会社を休みました。", reading: "びょうきでせんしゅうかいしゃをやすみました。", romaji: "Byouki de senshuu kaisha o yasumimashita.", vi: "Tuần trước tôi đã nghỉ làm vì bị ốm." }
      ]
    },
    {
      id: "jp39-g4",
      pattern: "[Thể thông thường（Aな・N → な）] ので、～",
      title: "4. Trình bày lý do khách quan, mềm mỏng & lịch sự với「ので」",
      explain: "Khác với「から」(nhấn mạnh lý do chủ quan),「ので」trình bày mối quan hệ nhân quả một cách tự nhiên, khách quan và khiêm tốn, làm mềm câu nói nên cực kỳ phù hợp khi xin phép, nhờ vả, xin lỗi hoặc giải thích lý do cá nhân.",
      notes: [
        "Cách chia trước「ので」: Động từ & Tính từ đuôi い để ở thể thông thường; Tính từ đuôi な và Danh từ ở hiện tại khẳng định phải đổi「だ」thành「な」+ ので (ví dụ: 暇なので、病気なので).",
        "Có thể dùng với câu nhờ vả, xin phép lịch sự ở vế sau (～てもいいですか、～ていただけませんか), nhưng KHÔNG dùng với câu mệnh lệnh thô hoặc cấm chỉ (触るな！)."
      ],
      examples: [
        { jp: "日本語がわからないので、英語で話していただけませんか。", reading: "にほんごがわからないので、えいごではなしていただけませんか。", romaji: "Nihongo ga wakaranai node, Eigo de hanashite itadakemasen ka.", vi: "Vì tôi không hiểu tiếng Nhật nên anh/chị vui lòng nói bằng tiếng Anh giúp tôi được không ạ?" },
        { jp: "用事があるので、お先に失礼します。", reading: "ようじがあるので、おさきにしつれいします。", romaji: "Youji ga aru node, osaki ni shitsurei shimasu.", vi: "Vì có chút việc bận nên tôi xin phép về trước ạ." },
        { jp: "ちょっと邪魔なので、この箱を片付けてもいいですか。", reading: "ちょっとじゃまなので、このはこをかたづけてもいいですか。", romaji: "Chotto jama na node, kono hako o katadzukete mo ii desu ka.", vi: "Vì hơi vướng một chút nên tôi dọn chiếc thùng này đi có được không ạ?" }
      ]
    },
    {
      id: "jp39-g5",
      pattern: "[V（る）／ N の] 途中で",
      title: "5. Trên đường đi / Giữa chừng sự việc: ～途中で",
      explain: "Diễn tả một sự việc khác bất ngờ xảy ra hoặc được thực hiện khi đang ở giữa hành trình di chuyển hoặc giữa lúc một sự kiện đang diễn ra.",
      notes: [
        "Động từ luôn chia ở thể từ điển (行く途中で、来る途中で、帰る途中で); Danh từ nối bằng trợ từ「の」(マラソンの途中で、買い物の途中で)."
      ],
      examples: [
        { jp: "実は来る途中で事故があって、バスが遅れてしまったんです。", reading: "じつはくるとちゅうでじこがあって、バスがおくれてしまったんです。", romaji: "Jitsu wa kuru tochuu de jiko ga atte, basu ga okurete shimatta n desu.", vi: "Thật ra là trên đường tới đây có xảy ra tai nạn nên xe buýt đã bị trễ mất." },
        { jp: "マラソンの途中で気分が悪くなりました。", reading: "マラソンのとちゅうできぶんがわるくなりました。", romaji: "Marason no tochuu de kibun ga waruku narimashita.", vi: "Giữa chừng cuộc chạy marathon thì tôi cảm thấy khó chịu trong người." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại Bài 39: Sự cố trên đường đi làm & Câu chuyện Manjirou",
    context: "Anh Nam giải thích lý do đến muộn vì sự cố giao thông trên đường và buổi chiều xin phép trưởng phòng về sớm để đi bệnh viện.",
    contextVi: "Anh Nam giải thích lý do đến muộn vì sự cố giao thông trên đường và buổi chiều xin phép trưởng phòng về sớm để đi bệnh viện.",
    lines: [
      {
        speaker: "ナム",
        jp: "課長、おはようございます。遅くなって、本当にすみません。",
        reading: "かちょう、おはようございます。おそくなって、ほんとうにすみません。",
        romaji: "Kachou, ohayou gozaimasu. Osoku natte, hontou ni sumimasen.",
        vi: "Chào buổi sáng Trưởng phòng ạ. Em thành thật xin lỗi vì đã đến muộn."
      },
      {
        speaker: "課長",
        jp: "ナムさん、どうしたんですか。何かあったんですか。",
        reading: "ナムさん、どうしたんですか。なにかあったんですか。",
        romaji: "Namu-san, dou shita n desu ka. Nanika atta n desu ka.",
        vi: "Nam đấy à, có chuyện gì thế? Đã xảy ra việc gì sao?"
      },
      {
        speaker: "ナム",
        jp: "実は会社へ来る途中で交通事故があって、電車が３０分も遅れてしまったんです。",
        reading: "じつはかいしゃへくるとちゅうでこうつうじこがあって、でんしゃがさんじゅっぷんもおくれてしまったんです。",
        romaji: "Jitsu wa kaisha e kuru tochuu de koutsuu jiko ga atte, densha ga sanjuppun mo okurete shimatta n desu.",
        vi: "Thật ra là trên đường đến công ty đã xảy ra tai nạn giao thông, khiến tàu điện bị trễ mất tận 30 phút ạ."
      },
      {
        speaker: "課長",
        jp: "そうだったんですか。連絡がなかったので、心配していましたよ。けががなくて、安心しました。",
        reading: "そうだったんですか。れんらくがなかったので、しんぱいしていましたよ。けががなくて、あんしんしました。",
        romaji: "Sou datta n desu ka. Renraku ga nakatta node, shinpai shite imashita yo. Kega ga nakute, anshin shimashita.",
        vi: "Ra là vậy. Vì không thấy cậu liên lạc nên tôi đã lo lắng đấy. Cậu không bị thương là tôi yên tâm rồi."
      },
      {
        speaker: "ナム",
        jp: "すみません、電車の中がすごく込んでいて、電話がかけられませんでした。あのう、課長、今日の午後、病院へ行くので、４時に早退してもいいですか。",
        reading: "すみません、でんしゃのなかがすごくこんでいて、でんわがかけられませんでした。あのう、かちょう、きょうのごご、びょういんへいくので、よじにそうたいしてもいいですか。",
        romaji: "Sumimasen, densha no naka ga sugoku konde ite, denwa ga kakeraremasen deshita. Anou, kachou, kyou no gogo, byouin e iku node, yo-ji ni soutai shite mo ii desu ka.",
        vi: "Em xin lỗi, trong toa tàu đông nghẹt nên em không thể gọi điện được ạ. À thưa Trưởng phòng, chiều nay vì phải đi bệnh viện nên em xin phép về sớm lúc 4 giờ có được không ạ?"
      },
      {
        speaker: "課長",
        jp: "ええ、いいですよ。お大事にね。帰るとき、お疲れ様でしたとフロントに声をかけてくださいね。",
        reading: "ええ、いいですよ。おだいじにね。かえるとき、おつかれさまでしたとフロントにこえをかけてくださいね。",
        romaji: "Ee, ii desu yo. Odaiji ni ne. Kaeru toki, otsukaresama deshita to furonto ni koe o kakete kudasai ne.",
        vi: "Ừ, được chứ. Giữ gìn sức khỏe nhé. Lúc về nhớ chào quầy lễ tân một tiếng nhé."
      }
    ]
  },
  drills: [
    {
      id: "jp39-d1",
      viPrompt: "Nghe giọng khỏe mạnh của mẹ qua điện thoại, tôi đã yên tâm. (電話で母の元気な声を聞いて・安心しました)",
      hint: "電話で母の元気な声を + 聞いて、+ 安心しました",
      jpAnswer: "電話で母の元気な声を聞いて、安心しました。",
      readingAnswer: "でんわでははのげんきなこえをきいて、あんしんしました。",
      romajiAnswer: "Denwa de haha no genki na koe o kiite, anshin shimashita.",
      acceptedAnswers: [
        "電話で母の元気な声を聞いて、安心しました",
        "電話で母の元気な声を聞いて安心しました",
        "でんわでははのげんきなこえをきいて、あんしんしました",
        "denwa de haha no genki na koe o kiite, anshin shimashita"
      ],
      explain: "Động từ thể て「聞いて」diễn tả nguyên nhân dẫn đến cảm xúc nhẹ nhõm「安心しました」ở vế sau."
    },
    {
      id: "jp39-d2",
      viPrompt: "Vì không trả lời được câu hỏi nên tôi đã rất xấu hổ. (質問に答えられなくて・恥ずかしかったです)",
      hint: "質問に + 答えられなくて、+ 恥ずかしかったです",
      jpAnswer: "質問に答えられなくて、恥ずかしかったです。",
      readingAnswer: "しつもんにこたえられなくて、はずかしかったです。",
      romajiAnswer: "Shitsumon ni kotaerarenakute, hazukashikatta desu.",
      acceptedAnswers: [
        "質問に答えられなくて、恥ずかしかったです",
        "質問に答えられなくて恥ずかしかったです",
        "しつもんにこたえられなくて、はずかしかったです",
        "shitsumon ni kotaerarenakute, hazukashikatta desu"
      ],
      explain: "Phủ định của「答えられる」là「答えられない」→ đổi sang「答えられなくて」để nối với tính từ cảm xúc quá khứ「恥ずかしかったです」."
    },
    {
      id: "jp39-d3",
      viPrompt: "Do động đất nên cây cầu đã bị hỏng. (地震・橋が壊れました)",
      hint: "地震で + 橋が + 壊れました",
      jpAnswer: "地震で橋が壊れました。",
      readingAnswer: "じしんではしがこわれました。",
      romajiAnswer: "Jishin de hashi ga kowaremashita.",
      acceptedAnswers: [
        "地震で橋が壊れました",
        "地震で、橋が壊れました",
        "じしんではしがこわれました",
        "jishin de hashi ga kowaremashita"
      ],
      explain: "Danh từ chỉ thiên tai「地震」đi với trợ từ「で」để chỉ nguyên nhân gây ra sự cố「橋が壊れました」."
    },
    {
      id: "jp39-d4",
      viPrompt: "Vì có đám cưới của bạn nên tôi xin phép về sớm có được không ạ? (友達の結婚式があります・早退してもいいですか)",
      hint: "友達の結婚式が + あるので、+ 早退してもいいですか",
      jpAnswer: "友達の結婚式があるので、早退してもいいですか。",
      readingAnswer: "ともだちのけっこんしきがあるので、そうたいしてもいいですか。",
      romajiAnswer: "Tomodachi no kekkonshiki ga aru node, soutai shite mo ii desu ka.",
      acceptedAnswers: [
        "友達の結婚式があるので、早退してもいいですか",
        "友達の結婚式があるので早退してもいいですか",
        "友達の結婚式がありますので、早退してもいいですか",
        "ともだちのけっこんしきがあるので、そうたいしてもいいですか",
        "tomodachi no kekkonshiki ga aru node, soutai shite mo ii desu ka"
      ],
      explain: "Khi nêu lý do cá nhân để xin phép (～てもいいですか), dùng「～ので」giúp câu nói mềm mỏng, lịch sự."
    },
    {
      id: "jp39-d5",
      viPrompt: "Trên đường từ trường về, tôi đã bị mắc mưa. (学校から帰る途中・雨に降られました)",
      hint: "学校から + 帰る途中で + 雨に降られました",
      jpAnswer: "学校から帰る途中で雨に降られました。",
      readingAnswer: "がっこうからかえるとちゅうであめにふられました。",
      romajiAnswer: "Gakkou kara kaeru tochuu de ame ni furaremashita.",
      acceptedAnswers: [
        "学校から帰る途中で雨に降られました",
        "学校から帰る途中で、雨に降られました",
        "がっこうからかえるとちゅうであめにふられました",
        "gakkou kara kaeru tochuu de ame ni furaremashita"
      ],
      explain: "Động từ thể từ điển「帰る」+「途中で」(trên đường về) kết hợp bị động phiền toái「雨に降られました」(bị mưa trút xuống/mắc mưa)."
    }
  ],
  quiz: [
    {
      id: "jp39-q1",
      q: "Câu 1: 富士山がはっきり見えて、（ ＿ ）。",
      options: ["A. 写真を撮りました", "B. うれしかったです", "C. 写真を取りましょう", "D. 見に行きたいです"],
      correct: 1,
      explain: "Sau mệnh đề nguyên nhân「Vて」(見えて) KHÔNG dùng hành động có ý chí hay rủ rê/mong muốn, mà dùng tính từ cảm xúc「うれしかったです」."
    },
    {
      id: "jp39-q2",
      q: "Câu 2: 漢字の形が（ ＿ ）、なかなか覚えられません。",
      options: ["A. 複雑くて", "B. 複雑に", "C. 複雑で", "D. 複雑なで"],
      correct: 2,
      explain: "「複雑」(phức tạp) là tính từ đuôi な nên khi nối nguyên nhân ta đổi「な」thành「で」: 複雑で、なかなか覚えられません."
    },
    {
      id: "jp39-q3",
      q: "Câu 3: きのうの夜、台風（ ＿ ）寝られませんでした。",
      options: ["A. で", "B. に", "C. を", "D. と"],
      correct: 0,
      explain: "Danh từ chỉ thiên tai「台風」đi với trợ từ「で」để chỉ nguyên nhân dẫn đến trạng thái không thể ngủ được."
    },
    {
      id: "jp39-q4",
      q: "Câu 4: あしたは（ ＿ ）ので、買い物に行こうと思っています。",
      options: ["A. 暇", "B. 暇だ", "C. 暇な", "D. 暇で"],
      correct: 2,
      explain: "Tính từ đuôi な và Danh từ khi đứng trước「ので」ở hiện tại khẳng định phải thêm「な」: 暇なので."
    },
    {
      id: "jp39-q5",
      q: "Câu 5: Câu nào sau đây SAI ngữ pháp?",
      options: [
        "A. 危ないですから、機械に触らないでください。",
        "B. 危ないので、機械に触らないでください。",
        "C. 危なくて、機械に触らないでください。",
        "D. 危ないから、機械に触るな。"
      ],
      correct: 2,
      explain: "Câu C sai vì vế sau là câu yêu cầu/ngăn cấm có ý chí「～ないでください」, tuyệt đối không được dùng「危なくて」để nối nguyên nhân."
    },
    {
      id: "jp39-q6",
      q: "Câu 6: 会社へ（ ＿ ）途中で、高校の友達に会いました。",
      options: ["A. 行った", "B. 行って", "C. 行く", "D. 行きの"],
      correct: 2,
      explain: "Trước「途中で」(trên đường đi...) động từ luôn phải ở thể từ điển (Vる): 会社へ行く途中で."
    },
    {
      id: "jp39-q7",
      q: "Câu 7: マラソン（ ＿ ）途中で、足が痛くなりました。",
      options: ["A. に", "B. で", "C. を", "D. の"],
      correct: 3,
      explain: "Khi kết hợp với danh từ, ta dùng trợ từ「の」trước「途中で」: マラソンの途中で (giữa lúc chạy marathon)."
    },
    {
      id: "jp39-q8",
      q: "Câu 8: 日本は物価が高くて、（ ＿ ）。",
      options: ["A. 買い物をしません", "B. 困っています", "C. アルバイトをしましょう", "D. 節約してください"],
      correct: 1,
      explain: "Sau「高くて」chỉ được dùng trạng thái/cảm xúc phi ý chí là「困っています」(đang khốn đốn/khó khăn), các đáp án còn lại đều mang ý chí."
    },
    {
      id: "jp39-q9",
      q: "Câu 9: 漢字がわからない（ ＿ ）、ひらがなで書いてもいいですか。",
      options: ["A. ので", "B. くて", "C. で", "D. なのに"],
      correct: 0,
      explain: "Trình bày lý do nhẹ nhàng để xin phép「～てもいいですか」dùng「わからないので」."
    },
    {
      id: "jp39-q10",
      q: "Câu 10: テストに落ちて、（ ＿ ）しました。",
      options: ["A. びっくり", "B. 安心", "C. がっかり", "D. きちんと"],
      correct: 2,
      explain: "Thi trượt (テストに落ちて) dẫn đến tâm trạng thất vọng, hụt hẫng:「がっかりしました」."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 40,
  phaseId: "jp4_p3",
  title: "Bài 40: Câu Hỏi Gián Tiếp ～か・～かどうか, Thử Làm Vてみます & Danh Từ Hóa Tính Từ ～さ",
  summary: "① Từ nghi vấn ＋ Thể thông thường ＋ か、～ • ② Thể thông thường ＋ かどうか、～ • ③ Vてみます (Thử làm V) • ④ Tính từ đuôi い（bỏ い）＋ さ • ⑤ Số lượng ＋ 以上／以下",
  videos: [
    "01. Chữ hán - Google Drive.mp4",
    "02. Ngữ pháp - Google Drive.mp4",
    "04. Đọc hiểu - Google Drive.mp4",
    "05. Nghe hiểu - Google Drive.mp4",
    "từ vựng 1.mp4",
    "từ vựng 2.mp4"
  ],
  vocab: [
    { id: "jp40-v1", kana: "かぞえます", kanji: "数えます", romaji: "kazoemasu", hanViet: "SỐ", meaning: "Đếm", group: "1. Động từ đo đếm, kiểm tra & di chuyển" },
    { id: "jp40-v2", kana: "はかります", kanji: "測ります／量ります", romaji: "hakarimasu", hanViet: "TRẮC / LƯỢNG", meaning: "Đo (chiều dài, độ cao, diện tích) / Cân (trọng lượng)", group: "1. Động từ đo đếm, kiểm tra & di chuyển" },
    { id: "jp40-v3", kana: "たしかめます", kanji: "確かめます", romaji: "tashikamemasu", hanViet: "XÁC", meaning: "Xác nhận, kiểm tra lại cho chắc chắn", group: "1. Động từ đo đếm, kiểm tra & di chuyển" },
    { id: "jp40-v4", kana: "あいます", kanji: "合います", romaji: "aimasu", hanViet: "HỢP", meaning: "Vừa vặn, phù hợp (kích cỡ: サイズが合います)", group: "1. Động từ đo đếm, kiểm tra & di chuyển" },
    { id: "jp40-v5", kana: "しゅっぱつします", kanji: "出発します", romaji: "shuppatsu shimasu", hanViet: "XUẤT PHÁT", meaning: "Xuất phát, khởi hành", group: "1. Động từ đo đếm, kiểm tra & di chuyển" },
    { id: "jp40-v6", kana: "とうちゃくします", kanji: "到着します", romaji: "touchaku shimasu", hanViet: "ĐÁO CHƯỚC", meaning: "Đến nơi, hạ cánh", group: "1. Động từ đo đếm, kiểm tra & di chuyển" },
    { id: "jp40-v7", kana: "よいます", kanji: "酔います", romaji: "yoimasu", hanViet: "TÚY", meaning: "Say (rượu, tàu xe: お酒に酔います)", group: "1. Động từ đo đếm, kiểm tra & di chuyển" },
    { id: "jp40-v8", kana: "つみます", kanji: "積みます", romaji: "tsumimasu", hanViet: "TÍCH", meaning: "Chất lên, xếp hàng hóa lên xe/tàu", group: "1. Động từ đo đếm, kiểm tra & di chuyển" },
    { id: "jp40-v9", kana: "うごかします", kanji: "動かします", romaji: "ugokashimasu", hanViet: "ĐỘNG", meaning: "Khởi động, cho chạy, di chuyển (máy móc, xe cộ)", group: "1. Động từ đo đếm, kiểm tra & di chuyển" },
    { id: "jp40-v10", kana: "いらっしゃいます", kanji: "", romaji: "irasshaimasu", hanViet: "", meaning: "Đến, đi, ở (tôn kính ngữ của 来ます・行きます・います)", group: "1. Động từ đo đếm, kiểm tra & di chuyển" },

    { id: "jp40-v11", kana: "きけん（な）", kanji: "危険（な）", romaji: "kiken (na)", hanViet: "NGUY HIỂM", meaning: "Nguy hiểm", group: "2. Kích thước, Đơn vị đo & Tính chất" },
    { id: "jp40-v12", kana: "ひつよう（な）", kanji: "必要（な）", romaji: "hitsuyou (na)", hanViet: "TẤT YẾU", meaning: "Cần thiết, thiết yếu", group: "2. Kích thước, Đơn vị đo & Tính chất" },
    { id: "jp40-v13", kana: "ながさ", kanji: "長さ", romaji: "nagasa", hanViet: "TRƯỜNG", meaning: "Chiều dài, độ dài", group: "2. Kích thước, Đơn vị đo & Tính chất" },
    { id: "jp40-v14", kana: "おもさ", kanji: "重さ", romaji: "omosa", hanViet: "TRỌNG", meaning: "Cân nặng, trọng lượng", group: "2. Kích thước, Đơn vị đo & Tính chất" },
    { id: "jp40-v15", kana: "たかさ", kanji: "高さ", romaji: "takasa", hanViet: "CAO", meaning: "Chiều cao, độ cao", group: "2. Kích thước, Đơn vị đo & Tính chất" },
    { id: "jp40-v16", kana: "おおきさ", kanji: "大きさ", romaji: "ookisa", hanViet: "ĐẠI", meaning: "Kích cỡ, kích thước, độ lớn", group: "2. Kích thước, Đơn vị đo & Tính chất" },
    { id: "jp40-v17", kana: "～びん", kanji: "～便", romaji: "-bin", hanViet: "TIỆN", meaning: "Chuyến bay số hiệu ～ (JL107便)", group: "2. Kích thước, Đơn vị đo & Tính chất" },
    { id: "jp40-v18", kana: "～ごう", kanji: "～号", romaji: "-gou", hanViet: "HIỆU", meaning: "Số hiệu ～ (tàu tốc hành, cơn bão: 台風６号)", group: "2. Kích thước, Đơn vị đo & Tính chất" },
    { id: "jp40-v19", kana: "～こ", kanji: "～個", romaji: "-ko", hanViet: "CÁ", meaning: "Cái, viên, quả (đếm vật nhỏ, tròn/khối)", group: "2. Kích thước, Đơn vị đo & Tính chất" },
    { id: "jp40-v20", kana: "～ほん（ぽん／ぼん）", kanji: "～本", romaji: "-hon (-pon / -bon)", hanViet: "BẢN", meaning: "Cây, chiếc, chai (đếm vật thon dài)", group: "2. Kích thước, Đơn vị đo & Tính chất" },
    { id: "jp40-v21", kana: "～はい（ぱい／ばい）", kanji: "～杯", romaji: "-hai (-pai / -bai)", hanViet: "BÔI", meaning: "Ly, cốc, chén, bát", group: "2. Kích thước, Đơn vị đo & Tính chất" },
    { id: "jp40-v22", kana: "～キロ／～グラム", kanji: "", romaji: "-kiro / -guramu", hanViet: "", meaning: "Ki-lô (kg, km) / Gam (g)", group: "2. Kích thước, Đơn vị đo & Tính chất" },
    { id: "jp40-v23", kana: "～センチ／～ミリ", kanji: "", romaji: "-senchi / -miri", hanViet: "", meaning: "Xăng-ti-mét (cm) / Mi-li-mét (mm)", group: "2. Kích thước, Đơn vị đo & Tính chất" },
    { id: "jp40-v24", kana: "～いじょう", kanji: "～以上", romaji: "-ijou", hanViet: "DĨ THƯỢNG", meaning: "Từ ～ trở lên (bao gồm cả mốc đó)", group: "2. Kích thước, Đơn vị đo & Tính chất" },
    { id: "jp40-v25", kana: "～いか", kanji: "～以下", romaji: "-ika", hanViet: "DĨ HẠ", meaning: "Từ ～ trở xuống (bao gồm cả mốc đó)", group: "2. Kích thước, Đơn vị đo & Tính chất" },

    { id: "jp40-v26", kana: "ぼうねんかい", kanji: "忘年会", romaji: "bounenkai", hanViet: "VONG NIÊN HỘI", meaning: "Tiệc tất niên cuối năm", group: "3. Tiệc tùng, Sự kiện & Học tập" },
    { id: "jp40-v27", kana: "しんねんかい", kanji: "新年会", romaji: "shinnenkai", hanViet: "TÂN NIÊN HỘI", meaning: "Tiệc tân niên đầu năm", group: "3. Tiệc tùng, Sự kiện & Học tập" },
    { id: "jp40-v28", kana: "にじかい", kanji: "二次会", romaji: "nijikai", hanViet: "NHỊ THỨ HỘI", meaning: "Tiệc tăng hai", group: "3. Tiệc tùng, Sự kiện & Học tập" },
    { id: "jp40-v29", kana: "たいかい", kanji: "大会", romaji: "taikai", hanViet: "ĐẠI HỘI", meaning: "Đại hội, giải đấu lớn", group: "3. Tiệc tùng, Sự kiện & Học tập" },
    { id: "jp40-v30", kana: "マラソン", kanji: "", romaji: "marason", hanViet: "", meaning: "Chạy Marathon", group: "3. Tiệc tùng, Sự kiện & Học tập" },
    { id: "jp40-v31", kana: "コンテスト", kanji: "", romaji: "kontesuto", hanViet: "", meaning: "Cuộc thi (スピーチコンテスト = cuộc thi hùng biện)", group: "3. Tiệc tùng, Sự kiện & Học tập" },
    { id: "jp40-v32", kana: "もうしこみ", kanji: "申し込み", romaji: "moushikomi", hanViet: "THÂN", meaning: "Sự đăng ký, đơn đăng ký", group: "3. Tiệc tùng, Sự kiện & Học tập" },
    { id: "jp40-v33", kana: "へんじ", kanji: "返事", romaji: "henji", hanViet: "PHẢN SỰ", meaning: "Hồi âm, câu trả lời", group: "3. Tiệc tùng, Sự kiện & Học tập" },
    { id: "jp40-v34", kana: "せいせき", kanji: "成績", romaji: "seiseki", hanViet: "THÀNH TÍCH", meaning: "Kết quả học tập, bảng điểm, thành tích", group: "3. Tiệc tùng, Sự kiện & Học tập" },

    { id: "jp40-v35", kana: "おもて", kanji: "表", romaji: "omote", hanViet: "BIỂU", meaning: "Mặt trước, mặt phải", group: "4. Đồ vật, Tình huống & Giao tiếp" },
    { id: "jp40-v36", kana: "うら", kanji: "裏", romaji: "ura", hanViet: "LÝ", meaning: "Mặt sau, mặt trái (封筒の裏 = mặt sau phong bì)", group: "4. Đồ vật, Tình huống & Giao tiếp" },
    { id: "jp40-v37", kana: "ほんとう", kanji: "本当", romaji: "hontou", hanViet: "BẢN ĐƯƠNG", meaning: "Sự thật, thật sự", group: "4. Đồ vật, Tình huống & Giao tiếp" },
    { id: "jp40-v38", kana: "まちがい", kanji: "間違い", romaji: "machigai", hanViet: "GIAN VI", meaning: "Lỗi sai, sự nhầm lẫn", group: "4. Đồ vật, Tình huống & Giao tiếp" },
    { id: "jp40-v39", kana: "きず", kanji: "傷", romaji: "kizu", hanViet: "THƯƠNG", meaning: "Vết thương, vết trầy xước", group: "4. Đồ vật, Tình huống & Giao tiếp" },
    { id: "jp40-v40", kana: "ズボン", kanji: "", romaji: "zubon", hanViet: "", meaning: "Quần dài, quần âu", group: "4. Đồ vật, Tình huống & Giao tiếp" },
    { id: "jp40-v41", kana: "ようす", kanji: "様子", romaji: "yousu", hanViet: "DẠNG TỬ", meaning: "Vẻ ngoài, tình hình, trạng thái", group: "4. Đồ vật, Tình huống & Giao tiếp" },
    { id: "jp40-v42", kana: "じけん", kanji: "事件", romaji: "jiken", hanViet: "SỰ KIỆN", meaning: "Vụ án, vụ việc", group: "4. Đồ vật, Tình huống & Giao tiếp" },
    { id: "jp40-v43", kana: "ばくだん", kanji: "爆弾", romaji: "bakudan", hanViet: "BẠO ĐẠN", meaning: "Quả bom", group: "4. Đồ vật, Tình huống & Giao tiếp" },
    { id: "jp40-v44", kana: "じょうしき", kanji: "常識", romaji: "joushiki", hanViet: "THƯỜNG THỨC", meaning: "Kiến thức thường thức, lẽ thường", group: "4. Đồ vật, Tình huống & Giao tiếp" },
    { id: "jp40-v45", kana: "ところで", kanji: "", romaji: "tokorode", hanViet: "", meaning: "Nhân tiện (dùng khi chuyển sang chủ đề mới)", group: "4. Đồ vật, Tình huống & Giao tiếp" },
    { id: "jp40-v46", kana: "どうでしょうか", kanji: "", romaji: "dou deshou ka", hanViet: "", meaning: "Thế nào ạ? (cách hỏi lịch sự hơn どうですか)", group: "4. Đồ vật, Tình huống & Giao tiếp" }
  ],
  grammar: [
    {
      id: "jp40-g1",
      pattern: "[Từ để hỏi ＋ Thể thông thường（bỏ だ）] か、～",
      title: "1. Lồng câu hỏi có từ nghi vấn vào trong câu văn",
      explain: "Để nhúng một câu hỏi có từ nghi vấn (いつ、どこ、だれ、なに、なぜ／どうして、どうやって、いくら、何時...) làm mệnh đề phụ trong câu lớn (biết, nhớ, kiểm tra, bàn bạc, quyết định...), ta chuyển vị ngữ câu hỏi về thể thông thường +「か」.",
      notes: [
        "QUY TẮC VÀNG: Với Tính từ đuôi な và Danh từ ở thì hiện tại khẳng định, PHẢI BỎ「だ」trước「か」(ví dụ: あの人はだれか、知っていますか — KHÔNG nói だれだか).",
        "Thường đi với các động từ chính ở vế sau: わかります、知っています、覚えています、調べます、確かめます、数えます、測ります、聞きます、考えます、決めます、話します."
      ],
      examples: [
        { jp: "JL107便は何時に到着するか、調べてください。", reading: "ジェーエルひゃくななびんはなんじにとうちゃくするか、しらべてください。", romaji: "JL-hyakunana-bin wa nanji ni touchaku suru ka, shirabete kudasai.", vi: "Hãy tra cứu giúp tôi xem chuyến bay JL107 hạ cánh lúc mấy giờ." },
        { jp: "きのう酔っていたので、どこへ行ったか、全然覚えていません。", reading: "きのうよっていたので、どこへいったか、ぜんぜんおぼえていません。", romaji: "Kinou yotte ita node, doko e itta ka, zenzen oboete imasen.", vi: "Vì hôm qua say quá nên tôi chẳng nhớ chút nào là mình đã đi đâu." },
        { jp: "結婚のお祝いは何がいいか、みんなで話しています。", reading: "けっこんのおいわいはなにがいいか、みんなではなしています。", romaji: "Kekkon no oiwai wa nani ga ii ka, minna de hanashite imasu.", vi: "Mọi người đang bàn nhau xem quà mừng đám cưới thì nên tặng gì." }
      ]
    },
    {
      id: "jp40-g2",
      pattern: "[Thể thông thường（bỏ だ）] かどうか、～",
      title: "2. Lồng câu hỏi Yes/No (Có ... hay là không): ～かどうか",
      explain: "Khi câu hỏi phụ KHÔNG có từ nghi vấn (câu hỏi Có/Không), ta chuyển vị ngữ về thể thông thường (Tính từ な và Danh từ bỏ「だ」) rồi gắn「かどうか」.",
      notes: [
        "Sắc thái「～ないかどうか」: Khi người nói hy vọng KHÔNG có lỗi sai hay vết xước và muốn kiểm tra để yên tâm, người Nhật dùng thể phủ định「間違いがないかどうか、調べてください」(Hãy kiểm tra xem có bị lỗi sai nào không)."
      ],
      examples: [
        { jp: "忘年会に出席するかどうか、２０日までに返事をください。", reading: "ぼうねんかいにしゅっせきするかどうか、はつかまでにへんじをください。", romaji: "Bounenkai ni shusseki suru ka dou ka, hatsuka made ni henji o kudasai.", vi: "Hãy trả lời cho tôi trước ngày 20 xem bạn có tham dự tiệc tất niên hay không." },
        { jp: "その話は本当かどうか、わかりません。", reading: "そのはなしはほんとうかどうか、わかりません。", romaji: "Sono hanashi wa hontou ka dou ka, wakarimasen.", vi: "Tôi không biết câu chuyện đó có phải là sự thật hay không." },
        { jp: "傷や間違いがないかどうか、もう一度確かめてください。", reading: "きずやまちがいがないかどうか、もういちどたしかめてください。", romaji: "Kizu ya machigai ga nai ka dou ka, mou ichido tashikamete kudasai.", vi: "Xin hãy kiểm tra xác nhận lại một lần nữa xem có vết xước hay lỗi sai nào không." }
      ]
    },
    {
      id: "jp40-g3",
      pattern: "Vて みます",
      title: "3. Làm thử một việc gì đó để xem kết quả: Vてみます",
      explain: "Động từ chia sang thể て +「みます」diễn tả việc thực hiện thử một hành động xem cảm giác hoặc kết quả ra sao.",
      notes: [
        "「みます」chia như động từ nhóm II để biểu đạt nhiều sắc thái đa dạng: Vてみたいです (muốn làm thử), Vてみてください (hãy thử làm đi), Vてみてもいいですか (tôi thử có được không?), Vてみたほうがいいです (nên làm thử), Vてみましょう／Vてみよう (cùng làm thử nhé)."
      ],
      examples: [
        { jp: "すみません、このズボンをはいてみてもいいですか。", reading: "すみません、このズボンをはいてみてもいいですか。", romaji: "Sumimasen, kono zubon o haite mite mo ii desu ka.", vi: "Xin lỗi, tôi mặc thử chiếc quần dài này có được không ạ?" },
        { jp: "宇宙から地球を見てみたいです。", reading: "うちゅうからちきゅうをみてみたいです。", romaji: "Uchuu kara chikyuu o mite mitai desu.", vi: "Tôi muốn thử ngắm nhìn Trái đất từ ngoài vũ trụ." },
        { jp: "私が初めて作ったケーキです。おいしいかどうか、食べてみてください。", reading: "わたしがはじめてつくったケーキです。おいしいかどうか、たべてみてください。", romaji: "Watashi ga hajimete tsukutta keeki desu. Oishii ka dou ka, tabete mite kudasai.", vi: "Đây là chiếc bánh đầu tiên tôi tự làm. Bạn hãy ăn thử xem có ngon không nhé." }
      ]
    },
    {
      id: "jp40-g4",
      pattern: "Tính từ đuôi い（bỏ い）＋ さ",
      title: "4. Biến đổi Tính từ thành Danh từ chỉ kích thước & mức độ: ～さ",
      explain: "Bỏ đuôi「い」của tính từ đuôi い (hoặc bỏ「な」của một số tính từ đuôi な như 便利さ、大切さ、きれいさ) rồi thêm hậu tố「さ」để tạo danh từ chỉ độ đo, mức độ khách quan.",
      notes: [
        "Các danh từ đo lường cốt lõi cần thuộc: 高い → 高さ (chiều cao), 長い → 長さ (chiều dài), 重い → 重さ (trọng lượng), 大きい → 大きさ (kích cỡ), 広い → 広さ (diện tích/độ rộng), 深い → 深さ (độ sâu), 厚い → 厚さ (độ dày), 速い → 速さ (tốc độ). Riêng いい → よさ."
      ],
      examples: [
        { jp: "富士山の高さは３７７６メートルです。", reading: "ふじさんのたかさはさんぜんななひゃくななじゅうろくメートルです。", romaji: "Fujisan no takasa wa sanzen-nanahyaku-nanajuuroku-meetoru desu.", vi: "Độ cao của núi Phú Sĩ là 3.776 mét." },
        { jp: "山の高さはどうやって測るか、知っていますか。", reading: "やまのたかさはどうやってはかるか、しっていますか。", romaji: "Yama no takasa wa dou yatte hakaru ka, shitte imasu ka.", vi: "Bạn có biết người ta đo độ cao của ngọn núi bằng cách nào không?" }
      ]
    },
    {
      id: "jp40-g5",
      pattern: "Số lượng ＋ 以上（いじょう）／ 以下（いか）",
      title: "5. Giới hạn số lượng & kích thước: Từ ~ trở lên / Từ ~ trở xuống",
      explain: "Gắn「以上」hoặc「以下」ngay sau danh từ chỉ số lượng, trọng lượng, thời gian, tuổi tác để chỉ phạm vi giới hạn.",
      notes: [
        "Trong tiếng Nhật, cả「以上」và「以下」ĐỀU BAO GỒM mốc số đứng trước nó (ví dụ: ２５グラム以下 = từ 25 gam trở xuống, tức ≤ 25g; ２時間以上 = từ 2 tiếng trở lên, tức ≥ 2 tiếng)."
      ],
      examples: [
        { jp: "手紙の重さが２５グラム以下かどうか、量ってください。", reading: "てがみのおもさがにじゅうごグラムいかかどうか、はかってください。", romaji: "Tegami no omosa ga nijuugo-guramu ika ka dou ka, hakatte kudasai.", vi: "Hãy cân kiểm tra xem trọng lượng bức thư có từ 25 gam trở xuống hay không." },
        { jp: "毎日２時間以上日本語を勉強するようにしています。", reading: "まいにちにじかんいじょうにほんごをべんきょうするようにしています。", romaji: "Mainichi nijikan ijou Nihongo o benkyou suru you ni shite imasu.", vi: "Mỗi ngày tôi luôn cố gắng học tiếng Nhật từ 2 tiếng trở lên." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại Bài 40: Thử đồ mua sắm & Khám phá『Thường thức』(常識)",
    context: "Bạn Ana (du học sinh Brazil homestay tại Nhật) đi mua áo khoác mùa đông cùng Mai và chia sẻ chuyện thú vị về sự khác biệt văn hóa.",
    contextVi: "Bạn Ana (du học sinh Brazil homestay tại Nhật) đi mua áo khoác mùa đông cùng Mai và chia sẻ chuyện thú vị về sự khác biệt văn hóa.",
    lines: [
      {
        speaker: "アナ",
        jp: "マイさん、日本の冬はどのくらい寒くなるか、知っていますか。",
        reading: "マイさん、にほんのふゆはどのくらいさむくなるか、しっていますか。",
        romaji: "Mai-san, Nihon no fuyu wa dono kurai samuku naru ka, shitte imasu ka.",
        vi: "Mai ơi, cậu có biết mùa đông ở Nhật sẽ lạnh đến mức nào không?"
      },
      {
        speaker: "マイ",
        jp: "１月と２月は雪が降ることもあるよ。そのコート、サイズが合うかどうか、ちょっと着てみたら？",
        reading: "いちがつとにがつはゆきがふることもあるよ。そのコート、サイズがあうかどうか、ちょっときてみたら？",
        romaji: "Ichigatsu to nigatsu wa yuki ga furu koto mo aru yo. Sono kooto, saizu ga au ka dou ka, chotto kite mitara?",
        vi: "Tháng 1 và tháng 2 còn có cả tuyết rơi đấy. Chiếc áo khoác đó, cậu mặc thử xem kích cỡ có vừa không nhé?"
      },
      {
        speaker: "アナ",
        jp: "うん、着てみるね。わあ、軽くて暖かい！袖の長さもちょうどいいから、これにするわ。",
        reading: "うん、きてみるね。わあ、かるくてあたたかい！そでのながさもちょうどいいから、これにするわ。",
        romaji: "Un, kite miru ne. Waa, karukute atatakai! Sode no nagasa mo choudo ii kara, kore ni suru wa.",
        vi: "Ừ, để mình mặc thử. Chà, nhẹ và ấm quá! Chiều dài tay áo cũng vừa khít nên mình chọn chiếc này nhé."
      },
      {
        speaker: "マイ",
        jp: "よく似合っているよ！ところで、先週かぜをひいたと聞いたけど、もう治った？",
        reading: "よくにあっているよ！ところで、せんしゅうかぜをひいたときいたけど、もうなおった？",
        romaji: "Yoku niatte iru yo! Tokorode, senshuu kaze o hiita to kiita kedo, mou naotta?",
        vi: "Hợp với cậu lắm đấy! Nhân tiện, nghe nói tuần trước cậu bị cảm, đã khỏi hẳn chưa?"
      },
      {
        speaker: "アナ",
        jp: "ええ、すっかり元気になったよ。かぜのとき、ホストファミリーのお母さんに「おふろに入ったらだめよ」と言われて、どうしていけないか、最初はわからなかったの。",
        reading: "ええ、すっかりげんきになったよ。かぜのとき、ホストファミリーのおかあさんに「おふろにはいったらだめよ」といわれて、どうしていけないか、さいしょはわからなかったの。",
        romaji: "Ee, sukkari genki ni natta yo. Kaze no toki, hosuto famirii no okaasan ni 'ofuro ni haittara dame yo' to iwarete, doushite ikenai ka, saisho wa wakaranakatta no.",
        vi: "Ừ, mình khỏe hẳn rồi. Lúc bị cảm, mẹ nuôi bảo mình 'Không được tắm bồn đâu nhé', ban đầu mình chẳng hiểu tại sao lại không được tắm."
      },
      {
        speaker: "マイ",
        jp: "ああ、昔の日本の家は冬とても寒かったから、そういう常識ができたんだよね。昔の常識が今も正しいかどうか、調べてみるのはおもしろいね。",
        reading: "ああ、むかしのにほんのいえはふゆとてもさむかったから、そういうじょうしきができたんだよね。むかしのじょうしきがいまもただしいかどうか、しらべてみるのはおもしろいね。",
        romaji: "Aa, mukashi no Nihon no ie wa fuyu totemo samukatta kara, sou iu joushiki ga dekita n da yo ne. Mukashi no joushiki ga ima mo tadashii ka dou ka, shirabete miru no wa omoshiroi ne.",
        vi: "À, vì nhà ở Nhật ngày xưa mùa đông rất lạnh nên mới hình thành quan niệm thường thức như vậy đấy. Thử tìm hiểu xem những thường thức xưa nay còn đúng hay không cũng thú vị thật nhỉ."
      }
    ]
  },
  drills: [
    {
      id: "jp40-d1",
      viPrompt: "Tôi muốn biết ông Schmidt thích món ăn như thế nào. (シュミットさん・どんな料理が好き・知りたい)",
      hint: "シュミットさんはどんな料理が + 好きか、+ 知りたいです",
      jpAnswer: "シュミットさんはどんな料理が好きか、知りたいです。",
      readingAnswer: "シュミットさんはどんなりょうりがすきか、しりたいです。",
      romajiAnswer: "Shumitto-san wa donna ryouri ga suki ka, shiritai desu.",
      acceptedAnswers: [
        "シュミットさんはどんな料理が好きか、知りたいです",
        "シュミットさんはどんな料理が好きか知りたいです",
        "シュミットさんはどんなりょうりがすきか、しりたいです",
        "shumitto-san wa donna ryouri ga suki ka, shiritai desu"
      ],
      explain: "Câu hỏi có từ nghi vấn「どんな料理」: tính từ đuôi な「好き（だ）」bỏ「だ」+「か、知りたいです」."
    },
    {
      id: "jp40-d2",
      viPrompt: "Tôi không biết hiện giờ bạn Karina có ở nhà hay không. (カリナさん・今うちにいます・わかりません)",
      hint: "カリナさんは今うちに + いるかどうか、+ わかりません",
      jpAnswer: "カリナさんは今うちにいるかどうか、わかりません。",
      readingAnswer: "カリナさんはいまうちにいるかどうか、わかりません。",
      romajiAnswer: "Karina-san wa ima uchi ni iru ka dou ka, wakarimasen.",
      acceptedAnswers: [
        "カリナさんは今うちにいるかどうか、わかりません",
        "カリナさんは今うちにいるかどうかわかりません",
        "カリナさんは今家にいるかどうか、わかりません",
        "カリナさんはいまうちにいるかどうか、わかりません",
        "karina-san wa ima uchi ni iru ka dou ka, wakarimasen"
      ],
      explain: "Câu hỏi không có từ nghi vấn chuyển「います → いる」+「かどうか、わかりません」."
    },
    {
      id: "jp40-d3",
      viPrompt: "Xin lỗi, tôi mặc thử chiếc áo khoác này một chút có được không ạ? (このコート・ちょっと着てみてもいいですか)",
      hint: "すみません、このコートをちょっと + 着てみてもいいですか",
      jpAnswer: "すみません、このコートをちょっと着てみてもいいですか。",
      readingAnswer: "すみません、このコートをちょっときてみてもいいですか。",
      romajiAnswer: "Sumimasen, kono kooto o chotto kite mite mo ii desu ka.",
      acceptedAnswers: [
        "すみません、このコートをちょっと着てみてもいいですか",
        "このコートをちょっと着てみてもいいですか",
        "すみません、このコート、ちょっと着てみてもいいですか",
        "すみません、このコートをちょっときてみてもいいですか",
        "sumimasen, kono kooto o chotto kite mite mo ii desu ka"
      ],
      explain: "Kết hợp「Vてみます」(thử mặc) với mẫu xin phép lịch sự「～てもいいですか」→「着てみてもいいですか」."
    },
    {
      id: "jp40-d4",
      viPrompt: "Khi mua giày, tôi đi thử xem có vừa kích cỡ hay không. (靴を買うとき・サイズが合うかどうか・はいてみます)",
      hint: "靴を買うとき、サイズが + 合うかどうか、+ はいてみます",
      jpAnswer: "靴を買うとき、サイズが合うかどうか、はいてみます。",
      readingAnswer: "くつをかうとき、サイズがあうかどうか、はいてみます。",
      romajiAnswer: "Kutsu o kau toki, saizu ga au ka dou ka, haite mimasu.",
      acceptedAnswers: [
        "靴を買うとき、サイズが合うかどうか、はいてみます",
        "靴を買うときサイズが合うかどうかはいてみます",
        "靴を買うとき、サイズが合うかどうか、履いてみます",
        "くつをかうとき、サイズがあうかどうか、はいてみます",
        "kutsu o kau toki, saizu ga au ka dou ka, haite mimasu"
      ],
      explain: "Kết hợp cả hai mẫu cốt lõi của Bài 40:「サイズが合うかどうか」(có vừa cỡ hay không) +「はいてみます」(xỏ/đi thử)."
    },
    {
      id: "jp40-d5",
      viPrompt: "Bạn có biết chiều dài của cây cầu mới là bao nhiêu không? (新しい橋の長さ・どのくらい・知っていますか)",
      hint: "新しい橋の長さは + どのくらいか、+ 知っていますか",
      jpAnswer: "新しい橋の長さはどのくらいか、知っていますか。",
      readingAnswer: "あたらしいはしのながさはどのくらいか、しっていますか。",
      romajiAnswer: "Atarashii hashi no nagasa wa dono kurai ka, shitte imasu ka.",
      acceptedAnswers: [
        "新しい橋の長さはどのくらいか、知っていますか",
        "新しい橋の長さはどのくらいか知っていますか",
        "あたらしいはしのながさはどのくらいか、しっていますか",
        "atarashii hashi no nagasa wa dono kurai ka, shitte imasu ka"
      ],
      explain: "Tính từ「長い」đổi thành danh từ「長さ」(chiều dài), kết hợp câu hỏi gián tiếp có từ nghi vấn「どのくらいか」."
    }
  ],
  quiz: [
    {
      id: "jp40-q1",
      q: "Câu 1: あのめがねをかけている人は（ ＿ ）、知っていますか。",
      options: ["A. だれだか", "B. だれか", "C. だれかどうか", "D. だれなのかどうか"],
      correct: 1,
      explain: "Câu hỏi có từ nghi vấn「だれ」thì dùng「か」(không dùng かどうか), và danh từ/nghi vấn từ phải bỏ「だ」trước「か」→「だれか」."
    },
    {
      id: "jp40-q2",
      q: "Câu 2: 電話番号に間違いが（ ＿ ）、もう一度確かめてください。",
      options: ["A. ないか", "B. ないかどうか", "C. ありませんか", "D. ないだかどうか"],
      correct: 1,
      explain: "Câu hỏi không có từ để hỏi dùng「かどうか」; người nói mong không có lỗi sai nên dùng「間違いがないかどうか」."
    },
    {
      id: "jp40-q3",
      q: "Câu 3: 冬、あの山に登るのは（ ＿ ）、調べてみましょう。",
      options: ["A. 危険だかどうか", "B. 危険なだか", "C. 危険かどうか", "D. 危険さかどうか"],
      correct: 2,
      explain: "Tính từ đuôi な「危険（だ）」khi đứng trước「かどうか」phải bỏ「だ」: 危険かどうか."
    },
    {
      id: "jp40-q4",
      q: "Câu 4: 鈴木さんは出かけているかもしれませんから、行く前に電話を（ ＿ ）ほうがいいですよ。",
      options: ["A. かけてみた", "B. かけてみる", "C. かけたみた", "D. かけみた"],
      correct: 0,
      explain: "Kết hợp「電話をかけてみます」(thử gọi điện) với lời khuyên「Vたほうがいいです」→「電話をかけてみたほうがいいですよ」."
    },
    {
      id: "jp40-q5",
      q: "Câu 5: 宇宙の（ ＿ ）はどのくらいか、わかりますか。",
      options: ["A. 大きい", "B. 大きな", "C. 大きいの", "D. 大きさ"],
      correct: 3,
      explain: "Đứng sau「宇宙の」làm chủ ngữ cần danh từ chỉ kích thước/độ lớn được tạo từ tính từ「大きい」→「大きさ」."
    },
    {
      id: "jp40-q6",
      q: "Câu 6: 封筒の（ ＿ ）に自分の住所と名前を書きます。",
      options: ["A. 間（あいだ）", "B. 隣（となり）", "C. 裏（うら）", "D. 横（よこ）"],
      correct: 2,
      explain: "Theo phong tục viết thư Nhật Bản, mặt trước (表) ghi tên người nhận, còn mặt sau phong bì (封筒の裏) ghi địa chỉ và tên người gửi."
    },
    {
      id: "jp40-q7",
      q: "Câu 7: マラソン大会の（ ＿ ）はあさってまでですよ。",
      options: ["A. 出発（しゅっぱつ）", "B. 申し込み（もうしこみ）", "C. 出席（しゅっせき）", "D. 返事（へんじ）"],
      correct: 1,
      explain: "Hạn chót đăng ký tham gia giải chạy marathon: マラソン大会の申し込み (việc đăng ký giải marathon)."
    },
    {
      id: "jp40-q8",
      q: "Câu 8: 台風６（ ＿ ）はたぶん日本へ来ないと思います。",
      options: ["A. 号（ごう）", "B. 便（びん）", "C. 個（こ）", "D. 杯（はい）"],
      correct: 0,
      explain: "Số hiệu cơn bão hoặc đoàn tàu dùng hậu tố「～号」(台風６号 = cơn bão số 6); còn「～便」dùng cho chuyến bay/chuyến chuyển phát."
    },
    {
      id: "jp40-q9",
      q: "Câu 9: 試験の（ ＿ ）が悪かったので、３月に卒業できないかもしれません。",
      options: ["A. 様子（ようす）", "B. 成績（せいせき）", "C. 返事（へんじ）", "D. 常識（じょうしき）"],
      correct: 1,
      explain: "「試験の成績」(kết quả / điểm số kỳ thi) kém nên có nguy cơ không thể tốt nghiệp vào tháng 3."
    },
    {
      id: "jp40-q10",
      q: "Câu 10: スピーチコンテストの申し込みは何日まで（ ＿ ）、覚えていますか。",
      options: ["A. だか", "B. か", "C. かどうか", "D. なか"],
      correct: 1,
      explain: "Trong câu đã có từ để hỏi「何日まで」(đến ngày mấy) nên chỉ dùng「か」(không dùng だか và không dùng かどうか)."
    }
  ]
});
