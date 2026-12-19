// Dũng Mori × Minna no Nihongo II — JLPT N4 Curriculum — Phase 5 (Lessons 46 – 50)
// Chặng 5: Thời điểm ～ところ / ～たばかり / ～はずです • Truyền đạt ～そうです / ～ようです • Thể Sai khiến (使役形) • Tôn kính ngữ (尊敬語) • Khiêm nhường ngữ (謙譲語)

window.registerJpN4Lesson({
  lesson: 46,
  phaseId: "jp4_p5",
  title: "Bài 46: Vừa về đến nhà — Tiến độ ～ところ, Vừa mới ～たばかり & Chắc chắn ～はずです",
  summary: "① Vる ところです (sắp sửa làm) • ② Vている ところです (đang làm dở) • ③ Vた ところです (vừa mới làm xong tức thì) • ④ Vた ばかりです (vừa mới làm chưa lâu) • ⑤ ～はずです (chắc chắn là)",
  videos: [
    "05. Nghe hiểu - Google Drive.mp4",
    "chữ hán.mp4",
    "doc hiểu.mp4",
    "ngữ pháp.mp4"
  ],
  vocab: [
    { id: "jp46-v1", kana: "やきます", kanji: "焼きます", romaji: "yakimasu", hanViet: "THIÊU", meaning: "Nướng, rán, đốt", group: "1. Động từ & Hành động hàng ngày" },
    { id: "jp46-v2", kana: "わたします", kanji: "渡します", romaji: "watashimasu", hanViet: "ĐỘ", meaning: "Trao, đưa tận tay", group: "1. Động từ & Hành động hàng ngày" },
    { id: "jp46-v3", kana: "かえってきます", kanji: "帰ってきます", romaji: "kaette kimasu", hanViet: "QUY LAI", meaning: "Quay về, trở về", group: "1. Động từ & Hành động hàng ngày" },
    { id: "jp46-v4", kana: "でます", kanji: "出ます", romaji: "demasu", hanViet: "XUẤT", meaning: "Xuất phát, rời trạm (xe buýt); được xuất bản (sách)", group: "1. Động từ & Hành động hàng ngày" },
    { id: "jp46-v5", kana: "むかいます", kanji: "向かいます", romaji: "mukaimasu", hanViet: "HƯỚNG", meaning: "Hướng về, tiến về phía", group: "1. Động từ & Hành động hàng ngày" },
    { id: "jp46-v6", kana: "てにはいります", kanji: "手に入ります", romaji: "te ni hairimasu", hanViet: "THỦ NHẬP", meaning: "Có được, thu thập được (thông tin, vé hiếm)", group: "1. Động từ & Hành động hàng ngày" },
    { id: "jp46-v7", kana: "にゅうりょくします", kanji: "入力します", romaji: "nyuuryoku shimasu", hanViet: "NHẬP LỰC", meaning: "Nhập dữ liệu, gõ vào máy", group: "1. Động từ & Hành động hàng ngày" },

    { id: "jp46-v8", kana: "るす", kanji: "留守", romaji: "rusu", hanViet: "LƯU THỦ", meaning: "Vắng nhà", group: "2. Đời sống, Dịch vụ & Sức khỏe" },
    { id: "jp46-v9", kana: "たくはいびん", kanji: "宅配便", romaji: "takuhaibin", hanViet: "TRẠCH PHỐI TIỆN", meaning: "Dịch vụ giao hàng tận nhà", group: "2. Đời sống, Dịch vụ & Sức khỏe" },
    { id: "jp46-v10", kana: "げんいん", kanji: "原因", romaji: "gen'in", hanViet: "NGUYÊN NHÂN", meaning: "Nguyên nhân", group: "2. Đời sống, Dịch vụ & Sức khỏe" },
    { id: "jp46-v11", kana: "ちゅうしゃ", kanji: "注射", romaji: "chuusha", hanViet: "CHÚ XẠ", meaning: "Tiêm, mũi tiêm", group: "2. Đời sống, Dịch vụ & Sức khỏe" },
    { id: "jp46-v12", kana: "しょくよく", kanji: "食欲", romaji: "shokuyoku", hanViet: "THỰC DỤC", meaning: "Sự thèm ăn, cảm giác ngon miệng", group: "2. Đời sống, Dịch vụ & Sức khỏe" },
    { id: "jp46-v13", kana: "ぐあい", kanji: "具合", romaji: "guai", hanViet: "CỤ HỢP", meaning: "Tình trạng, trạng thái (sức khỏe, máy móc)", group: "2. Đời sống, Dịch vụ & Sức khỏe" },
    { id: "jp46-v14", kana: "パンフレット", kanji: "", romaji: "panfuretto", hanViet: "", meaning: "Tờ rơi, tập sách mỏng quảng cáo / hướng dẫn", group: "2. Đời sống, Dịch vụ & Sức khỏe" },
    { id: "jp46-v15", kana: "ステレオ", kanji: "", romaji: "sutereo", hanViet: "", meaning: "Dàn âm thanh nổi (stereo)", group: "2. Đời sống, Dịch vụ & Sức khỏe" },
    { id: "jp46-v16", kana: "ガスサービスセンター", kanji: "", romaji: "gasu saabisu sentaa", hanViet: "", meaning: "Trung tâm dịch vụ bảo trì gas", group: "2. Đời sống, Dịch vụ & Sức khỏe" },
    { id: "jp46-v17", kana: "ガスコンロ", kanji: "", romaji: "gasu konro", hanViet: "", meaning: "Bếp gas", group: "2. Đời sống, Dịch vụ & Sức khỏe" },
    { id: "jp46-v18", kana: "たいおんけい", kanji: "体温計", romaji: "taionkei", hanViet: "THỂ ÔN KẾ", meaning: "Nhiệt kế đo thân nhiệt", group: "2. Đời sống, Dịch vụ & Sức khỏe" },
    { id: "jp46-v19", kana: "おとしだま", kanji: "お年玉", romaji: "otoshidama", hanViet: "NIÊN NGỌC", meaning: "Tiền mừng tuổi, tiền lì xì đầu năm", group: "2. Đời sống, Dịch vụ & Sức khỏe" },

    { id: "jp46-v20", kana: "ちしき", kanji: "知識", romaji: "chishiki", hanViet: "TRI THỨC", meaning: "Tri thức, kiến thức", group: "3. Thông tin, Hệ thống & Thời gian" },
    { id: "jp46-v21", kana: "ほうこ", kanji: "宝庫", romaji: "houko", hanViet: "BẢO KHỐ", meaning: "Kho tàng, kho báu", group: "3. Thông tin, Hệ thống & Thời gian" },
    { id: "jp46-v22", kana: "なやみ", kanji: "悩み", romaji: "nayami", hanViet: "NÃO", meaning: "Nỗi lo âu, trăn trở, phiền muộn", group: "3. Thông tin, Hệ thống & Thời gian" },
    { id: "jp46-v23", kana: "システム", kanji: "", romaji: "shisutemu", hanViet: "", meaning: "Hệ thống", group: "3. Thông tin, Hệ thống & Thời gian" },
    { id: "jp46-v24", kana: "キーワード", kanji: "", romaji: "kiiwaado", hanViet: "", meaning: "Từ khóa (keyword)", group: "3. Thông tin, Hệ thống & Thời gian" },
    { id: "jp46-v25", kana: "いちぶぶん", kanji: "一部分", romaji: "ichibubun", hanViet: "NHẤT BỘ PHẬN", meaning: "Một bộ phận, một phần", group: "3. Thông tin, Hệ thống & Thời gian" },
    { id: "jp46-v26", kana: "びょう", kanji: "秒", romaji: "byou", hanViet: "MIỂU", meaning: "Giây", group: "3. Thông tin, Hệ thống & Thời gian" },
    { id: "jp46-v27", kana: "ばんぐみ", kanji: "番組", romaji: "bangumi", hanViet: "PHIÊN TỔ", meaning: "Chương trình (truyền hình, phát thanh)", group: "3. Thông tin, Hệ thống & Thời gian" },
    { id: "jp46-v28", kana: "こちら", kanji: "", romaji: "kochira", hanViet: "", meaning: "Phía chúng tôi, bên này", group: "3. Thông tin, Hệ thống & Thời gian" },
    { id: "jp46-v29", kana: "～のところ", kanji: "～の所", romaji: "...no tokoro", hanViet: "SỞ", meaning: "Chỗ ~, quanh khu vực ~", group: "3. Thông tin, Hệ thống & Thời gian" },
    { id: "jp46-v30", kana: "ちょうど", kanji: "", romaji: "choudo", hanViet: "", meaning: "Vừa đúng, vừa khéo", group: "3. Thông tin, Hệ thống & Thời gian" },
    { id: "jp46-v31", kana: "たったいま", kanji: "たった今", romaji: "tatta ima", hanViet: "KIM", meaning: "Vừa mới tức thì, mới hồi nãy", group: "3. Thông tin, Hệ thống & Thời gian" },

    { id: "jp46-v32", kana: "いまいいでしょうか", kanji: "今いいでしょうか", romaji: "ima ii deshou ka", hanViet: "KIM", meaning: "Bây giờ tôi làm phiền anh/chị một chút có được không ạ?", group: "4. Giao tiếp & Từ vựng Đọc hiểu" },
    { id: "jp46-v33", kana: "どちらさまでしょうか", kanji: "どちら様でしょうか", romaji: "dochira-sama deshou ka", hanViet: "DẠNG", meaning: "Xin hỏi vị nào đấy ạ?", group: "4. Giao tiếp & Từ vựng Đọc hiểu" },
    { id: "jp46-v34", kana: "おまたせしました", kanji: "お待たせしました", romaji: "omatase shimashita", hanViet: "ĐÃI", meaning: "Xin lỗi đã để anh/chị phải chờ lâu", group: "4. Giao tiếp & Từ vựng Đọc hiểu" },
    { id: "jp46-v35", kana: "ながぐつ", kanji: "長靴", romaji: "nagagutsu", hanViet: "TRƯỜNG NGOA", meaning: "Ủng cao cổ, giày ống đi mưa/tuyết", group: "4. Giao tiếp & Từ vựng Đọc hiểu" },
    { id: "jp46-v36", kana: "おふる", kanji: "お古", romaji: "ofuru", hanViet: "CỔ", meaning: "Đồ cũ nhường lại (quần áo, giày dép của anh chị)", group: "4. Giao tiếp & Từ vựng Đọc hiểu" },
    { id: "jp46-v37", kana: "こうばん", kanji: "交番", romaji: "kouban", hanViet: "GIAO PHIÊN", meaning: "Đồn cảnh sát khu vực, bốt cảnh sát", group: "4. Giao tiếp & Từ vựng Đọc hiểu" },
    { id: "jp46-v38", kana: "けいさつしょ", kanji: "警察署", romaji: "keisatsusho", hanViet: "CẢNH SÁT THỰ", meaning: "Sở cảnh sát", group: "4. Giao tiếp & Từ vựng Đọc hiểu" },
    { id: "jp46-v39", kana: "けいかん", kanji: "警官", romaji: "keikan", hanViet: "CẢNH QUAN", meaning: "Viên cảnh sát", group: "4. Giao tiếp & Từ vựng Đọc hiểu" },
    { id: "jp46-v40", kana: "じまん", kanji: "自慢", romaji: "jiman", hanViet: "TỰ MẠN", meaning: "Sự tự hào, niềm kiêu hãnh khoe với mọi người", group: "4. Giao tiếp & Từ vựng Đọc hiểu" }
  ],
  grammar: [
    {
      id: "jp46-g1",
      pattern: "Vる ところです",
      title: "1. Sắp sửa làm gì: Vる ところです",
      explain: "Diễn tả một hành động có chủ đích sắp sửa bắt đầu hoặc người nói biết chắc chắn việc đó chuẩn bị diễn ra ngay tại thời điểm nói. Thường đi kèm với các phó từ「これから」、「ちょうど」、「今から」.",
      notes: [
        "Chỉ dùng với những động từ có thời điểm bắt đầu – kết thúc rõ ràng; không dùng với động từ trạng thái như 住む、ある.",
        "Không dùng cho dự đoán hiện tượng tự nhiên/vô ý (ví dụ: không nói 雨が降るところです hay ボタンがとれるところです mà phải dùng ～そうです)."
      ],
      examples: [
        { jp: "昼ごはんは もう 食べましたか。— いいえ、これから 食べる ところです。", reading: "ひるごはんは もう たべましたか。— いいえ、これから たべる ところです。", romaji: "Hirugohan wa mou tabemashita ka. — Iie, kore kara taberu tokoro desu.", vi: "Bạn đã ăn trưa chưa? — Chưa, bây giờ tôi mới sắp ăn đây." },
        { jp: "会議は もう 始まりましたか。— いいえ、ちょうど 今から 始まる ところです。", reading: "かいぎは もう はじまりましたか。— いいえ、ちょうど いまから はじまる ところです。", romaji: "Kaigi wa mou hajimarimashita ka. — Iie, choudo ima kara hajimaru tokoro desu.", vi: "Cuộc họp đã bắt đầu chưa? — Chưa, vừa đúng lúc chuẩn bị bắt đầu ngay bây giờ." },
        { jp: "この辞書、使っても いいですか。— すみません、これから 使う ところなんです。", reading: "このじしょ、つかっても いいですか。— すみません、これから つかう ところなんです。", romaji: "Kono jisho, tsukatte mo ii desu ka. — Sumimasen, kore kara tsukau tokoro nan desu.", vi: "Tôi dùng cuốn từ điển này được không? — Xin lỗi, tôi đang chuẩn bị dùng bây giờ mất rồi." }
      ]
    },
    {
      id: "jp46-g2",
      pattern: "Vている ところです",
      title: "2. Đang trong quá trình thực hiện: Vている ところです",
      explain: "Nhấn mạnh tiến độ một hành động đang được tiến hành ngay lúc này (đang làm dở tay, chưa xong nên chưa thể chuyển sang việc khác). Thường đi kèm phó từ「今」(bây giờ).",
      notes: [
        "Từ「ところ」về mặt ngữ pháp là danh từ nên có thể ghép trực tiếp với「～んです」、「～なので」、「～ですから」để giải thích lý do bận việc."
      ],
      examples: [
        { jp: "故障の 原因が わかりましたか。— いいえ、今 調べている ところです。", reading: "こしょうの げんいんが わかりましたか。— いいえ、いま しらべている ところです。", romaji: "Koshou no gen'in ga wakarimashita ka. — Iie, ima shirabete iru tokoro desu.", vi: "Anh đã biết nguyên nhân hỏng hóc chưa? — Chưa, hiện giờ tôi đang kiểm tra đây." },
        { jp: "会議の 資料は もう できましたか。— すみません、今 コピーしている ところです。", reading: "かいぎの しりょうは もう できましたか。— すみません、いま コピーしている ところです。", romaji: "Kaigi no shiryou wa mou dekimashita ka. — Sumimasen, ima kopii shite iru tokoro desu.", vi: "Tài liệu cuộc họp đã xong chưa? — Xin lỗi, bây giờ tôi đang photo dở." },
        { jp: "今 手紙を 書いている ところなので、後で お茶を 飲みます。", reading: "いま てがみを かいている ところなので、あとで おちゃを のみます。", romaji: "Ima tegami o kaite iru tokoro na node, ato de ocha o nomimasu.", vi: "Vì hiện giờ đang viết dở bức thư nên lát nữa tôi sẽ uống trà sau." }
      ]
    },
    {
      id: "jp46-g3",
      pattern: "Vた ところです",
      title: "3. Vừa mới hoàn tất tức thì: Vた ところです",
      explain: "Diễn tả một hành động vừa mới kết thúc ngay tức khắc (chỉ vài giây hoặc vài phút trước thời điểm nói). Thường đi kèm phó từ「たった今」(vừa mới tức thì).",
      notes: [
        "Khác với Vたばかりです, mẫu Vたところです chỉ dùng cho khoảng thời gian cực ngắn vừa mới diễn ra ngay trước mắt, không đi với 先週 hay 先月."
      ],
      examples: [
        { jp: "ズン校長は いますか。— あ、たった今 出かけた ところです。", reading: "ズンこうちょうは いますか。— あ、たったいま でかけた ところです。", romaji: "Zun-kouchou wa imasu ka. — A, tatta ima dekaketa tokoro desu.", vi: "Thầy hiệu trưởng Dũng có ở đây không? — À, thầy vừa mới ra ngoài tức thì." },
        { jp: "お待たせしました。遅れて、すみません。— いいえ、私も たった今 来た ところです。", reading: "おまたせしました。おくれて、すみません。— いいえ、わたしも たったいま きた ところです。", romaji: "Omatase shimashita. Okurete, sumimasen. — Iie, watashi mo tatta ima kita tokoro desu.", vi: "Xin lỗi đã để anh chờ lâu. — Không sao đâu, tôi cũng vừa mới tới tức thì thôi." },
        { jp: "たった今、バスが 出た ところです。", reading: "たったいま、バスが でた ところです。", romaji: "Tatta ima, basu ga deta tokoro desu.", vi: "Xe buýt vừa mới rời bến ngay tức thì." }
      ]
    },
    {
      id: "jp46-g4",
      pattern: "Vた ばかりです",
      title: "4. Vừa mới làm gì (theo cảm nhận chủ quan): Vた ばかりです",
      explain: "Biểu thị một hành động hoặc sự việc xảy ra cách hiện tại chưa bao lâu theo cảm nhận chủ quan của người nói. Có thể đi kèm cả「さっき」lẫn các mốc thời gian dài như「先週」、「先月」、「去年」nếu người nói cảm thấy thời gian đó vẫn còn rất mới.",
      notes: [
        "「Vたばかり」hoạt động như một danh từ: bổ nghĩa cho danh từ khác bằng「Vたばかりの + N」(ví dụ: 生まれたばかりの犬), hoặc nối với「～なのに / ～なので / ～んです」."
      ],
      examples: [
        { jp: "朝ごはんを 食べた ばかりですから、おなかが まだ いっぱいです。", reading: "あさごはんを たべた ばかりですから、おなかが まだ いっぱいです。", romaji: "Asagohan o tabeta bakari desu kara, onaka ga mada ippai desu.", vi: "Vì vừa mới ăn sáng xong nên bụng tôi vẫn còn no lắm." },
        { jp: "木村さんは 先月 この会社に 入った ばかりです。", reading: "きむらさんは せんげつ このかいしゃに はいった ばかりです。", romaji: "Kimura-san wa sengetsu kono kaisha ni haitta bakari desu.", vi: "Anh Kimura mới vừa vào công ty này hồi tháng trước." },
        { jp: "この時計は 一か月前に 買った ばかりなのに、もう 壊れて しまいました。", reading: "このとけいは いっかげつまえに かった ばかりなのに、もう こわれて しまいました。", romaji: "Kono tokei wa ikkagetsu mae ni katta bakari na noni, mou kowarete shimaimashita.", vi: "Chiếc đồng hồ này mới mua cách đây 1 tháng mà đã bị hỏng mất rồi." }
      ]
    },
    {
      id: "jp46-g5",
      pattern: "V(thể thường) / Aい / Aな / Nの + はずです",
      title: "5. Chắc chắn là, đương nhiên là: ～はずです",
      explain: "Thể hiện sự suy luận logic, nhận định có độ chắc chắn rất cao của người nói dựa trên một căn cứ, lý do khách quan rõ ràng (thường nêu căn cứ bằng ～から / ～ので ở vế trước hoặc câu sau).",
      notes: [
        "Cách chia trước はずです: Động từ & Tính từ đuôi い để ở thể thông thường; Tính từ đuôi な giữ「な」(上手なはずです); Danh từ thêm「の」(12歳のはずです).",
        "Không dùng はずです cho điều bản thân mình tự quyết định theo ý chí."
      ],
      examples: [
        { jp: "リンさんは 日本に 10年も 住んで いましたから、日本語が 上手な はずです。", reading: "リンさんは にほんに じゅうねんも すんで いましたから、にほんごが じょうずな はずです。", romaji: "Rin-san wa Nihon ni juunen mo sunde imashita kara, Nihongo ga jouzu na hazu desu.", vi: "Bạn Linh đã sống ở Nhật tới 10 năm rồi nên chắc chắn tiếng Nhật phải giỏi." },
        { jp: "彼は 昨日 旅行に 行きましたから、今 うちに いない はずです。", reading: "かれは きのう りょこうに いきましたから、いま うちに いない はずです。", romaji: "Kare wa kinou ryokou ni ikimashita kara, ima uchi ni inai hazu desu.", vi: "Hôm qua anh ấy đã đi du lịch rồi nên bây giờ chắc chắn không có ở nhà." },
        { jp: "田中さんの 息子さんは 今年 12歳の はずです。", reading: "たなかさんの むすこさんは ことし じゅうにさいの はずです。", romaji: "Tanaka-san no musuko-san wa kotoshi juunisai no hazu desu.", vi: "Con trai của anh Tanaka năm nay chắc chắn là 12 tuổi." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại & Đọc hiểu Bài 46: Sửa bếp gas & Đôi ủng của anh họ",
    context: "Cuộc gọi giữa khách hàng và Trung tâm dịch vụ Gas để kiểm tra bếp gas mới mua nhưng bị trục trặc (kết hợp mẫu câu ～ところ, ～たばかり và ～はずです).",
    contextVi: "Cuộc gọi giữa khách hàng và Trung tâm dịch vụ Gas để kiểm tra bếp gas mới mua nhưng bị trục trặc (kết hợp mẫu câu ～ところ, ～たばかり và ～はずです).",
    lines: [
      {
        speaker: "センター",
        jp: "はい、ガスサービスセンターです。",
        reading: "はい、ガスサービスセンターです。",
        romaji: "Hai, Gasu Saabisu Sentaa desu.",
        vi: "Vâng, Trung tâm dịch vụ Gas xin nghe ạ."
      },
      {
        speaker: "ミラー",
        jp: "すみません。先週 新しい ガスコンロを 買った ばかりなんですが、具合が 悪いんです。",
        reading: "すみません。せんしゅう あたらしい ガスコンロを かった ばかりなんですが、ぐあいが わるいんです。",
        romaji: "Sumimasen. Senshuu atarashii gasu konro o katta bakari nan desu ga, guai ga warui n desu.",
        vi: "Xin lỗi, tôi vừa mới mua chiếc bếp gas mới tuần trước thế mà tình trạng hoạt động lại bị trục trặc."
      },
      {
        speaker: "センター",
        jp: "ご迷惑を おかけして すみません。今、そちらの 近くに 係の 者が いる はずですから、すぐ 連絡します。",
        reading: "ごめいわくを おかけして すみません。いま、そちらの ちかくに かかりの ものが いる はずですから、すぐ れんらくします。",
        romaji: "Gomeiwaku o okake shite sumimasen. Ima, sochira no chikaku ni kakari no mono ga iru hazu desu kara, sugu renraku shimasu.",
        vi: "Xin lỗi vì đã gây phiền hà cho quý khách. Hiện giờ chắc chắn có nhân viên phụ trách đang ở gần khu vực đó nên tôi sẽ liên lạc ngay."
      },
      {
        speaker: "ミラー",
        jp: "ありがとうございます。実は これから 出かける ところなんですが、何分ぐらい かかりますか。",
        reading: "ありがとうございます。じつは これから でかける ところなんですが、なんぷんぐらい かかりますか。",
        romaji: "Arigatou gozaimasu. Jitsu wa kore kara dekakeru tokoro nan desu ga, nanpun gurai kakarimasu ka.",
        vi: "Cảm ơn anh. Thực ra bây giờ tôi đang chuẩn bị ra ngoài, không biết mất khoảng bao nhiêu phút ạ?"
      },
      {
        speaker: "センター",
        jp: "お待たせしました。たった今 前の 仕事が 終わった ところなので、今 そちらへ 向かって いる ところです。",
        reading: "おまたせしました。たったいま まえの しごとが おわった ところなので、いま そちらへ むかって いる ところです。",
        romaji: "Omatase shimashita. Tatta ima mae no shigoto ga owatta tokoro na node, ima sochira e mukatte iru tokoro desu.",
        vi: "Xin lỗi đã để quý khách chờ. Nhân viên vừa mới xong công việc trước tức thì nên hiện đang trên đường hướng về phía nhà anh rồi ạ."
      },
      {
        speaker: "ミラー",
        jp: "そうですか。15分以内には 着く はずですね。では、うちで 待って います。",
        reading: "そうですか。じゅうごふんいないには つく はずですね。では、うちで まって います。",
        romaji: "Sou desu ka. Juugofun inai ni wa tsuku hazu desu ne. Dewa, uchi de matte imasu.",
        vi: "Vậy à. Thế thì chắc chắn trong vòng 15 phút sẽ tới nơi nhỉ. Vậy tôi sẽ đợi ở nhà."
      }
    ]
  },
  drills: [
    {
      id: "jp46-d1",
      viPrompt: "Chưa, bây giờ tôi mới sắp ăn bữa tối. (これから)",
      hint: "いいえ、これから + ばんごはんを + Vる + ところです",
      jpAnswer: "いいえ、これから晩ごはんを食べるところです。",
      readingAnswer: "いいえ、これからばんごはんをたべるところです。",
      romajiAnswer: "Iie, kore kara bangohan o taberu tokoro desu.",
      acceptedAnswers: [
        "いいえ、これから晩ごはんを食べるところです",
        "いいえ、これから晩御飯を食べるところです",
        "いいえ、これからばんごはんをたべるところです",
        "iie, kore kara bangohan o taberu tokoro desu"
      ],
      explain: "Dùng「これから Vるところです」để diễn tả hành động có chủ đích sắp sửa bắt đầu ngay bây giờ."
    },
    {
      id: "jp46-d2",
      viPrompt: "Hiện giờ tôi đang điều tra nguyên nhân của vụ hỏng hóc. (原因)",
      hint: "いま + こしょうのげんいんを + Vている + ところです",
      jpAnswer: "今、故障の原因を調べているところです。",
      readingAnswer: "いま、こしょうのげんいんをしらべているところです。",
      romajiAnswer: "Ima, koshou no gen'in o shirabete iru tokoro desu.",
      acceptedAnswers: [
        "今、故障の原因を調べているところです",
        "今故障の原因を調べているところです",
        "いま、こしょうのげんいんをしらべているところです",
        "いまこしょうのげんいんをしらべているところです",
        "ima, koshou no gen'in o shirabete iru tokoro desu",
        "ima koshou no genin o shirabete iru tokoro desu"
      ],
      explain: "Dùng「今 Vているところです」nhấn mạnh tiến độ công việc đang được tiến hành ngay tại thời điểm nói."
    },
    {
      id: "jp46-d3",
      viPrompt: "Xe buýt vừa mới xuất phát ngay tức thì. (たった今)",
      hint: "たったいま + バスが + Vた + ところです",
      jpAnswer: "たった今、バスが出たところです。",
      readingAnswer: "たったいま、バスがでたところです。",
      romajiAnswer: "Tatta ima, basu ga deta tokoro desu.",
      acceptedAnswers: [
        "たった今、バスが出たところです",
        "たった今バスが出たところです",
        "たったいま、バスがでたところです",
        "たったいまバスがでたところです",
        "tatta ima, basu ga deta tokoro desu",
        "tatta ima basu ga deta tokoro desu"
      ],
      explain: "Dùng「たった今 Vたところです」diễn tả sự việc vừa mới kết thúc tức thì ngay trước mắt."
    },
    {
      id: "jp46-d4",
      viPrompt: "Anh Kimura mới vừa vào công ty này hồi tháng trước. (入ったばかり)",
      hint: "きむらさんは + せんげつ + このかいしゃに + Vたばかりです",
      jpAnswer: "木村さんは先月この会社に入ったばかりです。",
      readingAnswer: "きむらさんはせんげつこのかいしゃにはいったばかりです。",
      romajiAnswer: "Kimura-san wa sengetsu kono kaisha ni haitta bakari desu.",
      acceptedAnswers: [
        "木村さんは先月この会社に入ったばかりです",
        "きむらさんはせんげつこのかいしゃにはいったばかりです",
        "kimura-san wa sengetsu kono kaisha ni haitta bakari desu",
        "kimura san wa sengetsu kono kaisha ni haitta bakari desu"
      ],
      explain: "Mốc thời gian「先月」(tháng trước) đã qua khá lâu nhưng theo cảm nhận chủ quan vẫn còn rất mới nên dùng「Vたばかりです」(không dùng Vたところです)."
    },
    {
      id: "jp46-d5",
      viPrompt: "Vì bạn Linh đã sống ở Nhật 10 năm nên chắc chắn tiếng Nhật giỏi. (上手なはず)",
      hint: "リンさんはにほんに10ねんすんでいましたから、にほんごが + Aな + はずです",
      jpAnswer: "リンさんは日本に10年住んでいましたから、日本語が上手なはずです。",
      readingAnswer: "リンさんはにほんにじゅうねんすんでいましたから、にほんごがじょうずなはずです。",
      romajiAnswer: "Rin-san wa Nihon ni juunen sunde imashita kara, Nihongo ga jouzu na hazu desu.",
      acceptedAnswers: [
        "リンさんは日本に10年住んでいましたから、日本語が上手なはずです",
        "リンさんは日本に10年も住んでいましたから、日本語が上手なはずです",
        "リンさんはにほんにじゅうねんすんでいましたから、にほんごがじょうずなはずです",
        "リンさんはにほんに10ねんすんでいましたから、にほんごがじょうずなはずです",
        "rin-san wa nihon ni juunen sunde imashita kara, nihongo ga jouzu na hazu desu"
      ],
      explain: "Tính từ đuôi な là「上手」khi đi với「はずです」phải giữ nguyên「な」: 上手なはずです."
    }
  ],
  quiz: [
    {
      id: "jp46-q1",
      q: "Câu 1: A: 課長は もう 帰りましたか。 — B: はい、たった今（ ＿ ）ところです。",
      options: ["A. 帰った", "B. 帰る", "C. 帰っている", "D. 帰って"],
      correct: 0,
      explain: "Đi kèm phó từ「たった今」(vừa mới tức thì) phải dùng「Vた ところです」→「帰ったところです」(vừa mới về xong)."
    },
    {
      id: "jp46-q2",
      q: "Câu 2: A: もう 晩御飯を 食べましたか。 — B: いいえ、これから（ ＿ ）ところです。よかったら、一緒に 食べませんか。",
      options: ["A. 食べた", "B. 食べる", "C. 食べている", "D. 食べない"],
      correct: 1,
      explain: "Trả lời「いいえ」và có phó từ「これから」nên hành động sắp sửa bắt đầu → dùng「食べるところです」."
    },
    {
      id: "jp46-q3",
      q: "Câu 3: ［日本語の森で］ A: ズン校長は いますか。 — B: あ、たった今（ ＿ ）ところです。",
      options: ["A. 出かける", "B. 出かけた", "C. 出かけない", "D. 出かけて"],
      correct: 1,
      explain: "「たった今 出かけたところです」diễn tả thầy hiệu trưởng Dũng vừa mới ra ngoài ngay tức thì."
    },
    {
      id: "jp46-q4",
      q: "Câu 4: A: もう 手紙は 書きましたか。 — B: いいえ、今から（ ＿ ）ところです。",
      options: ["A. 書いている", "B. 書いた", "C. 書かない", "D. 書く"],
      correct: 3,
      explain: "Phó từ「今から」(bây giờ mới bắt đầu) đi với「Vる ところです」→「書くところです」."
    },
    {
      id: "jp46-q5",
      q: "Câu 5: リンさんは 日本に 10年も 住んで いましたから、日本語が 上手な（ ＿ ）です。",
      options: ["A. はず", "B. はずがない", "C. ばかり", "D. ところ"],
      correct: 0,
      explain: "Có căn cứ khách quan 'đã sống ở Nhật tận 10 năm' nên suy luận chắc chắn dùng「上手なはずです」."
    },
    {
      id: "jp46-q6",
      q: "Câu 6: 朝ごはんを（ ＿ ）ばかりですから、おなかが まだ いっぱいです。",
      options: ["A. 食べる", "B. 食べない", "C. 食べた", "D. 食べて"],
      correct: 2,
      explain: "Mẫu「Vた ばかりです」(vừa mới làm xong) yêu cầu động từ chia ở thể quá khứ「食べた」."
    },
    {
      id: "jp46-q7",
      q: "Câu 7: Kyさんは サッカーが（ ＿ ）はずです。",
      options: ["A. 上手な", "B. 上手", "C. 上手の", "D. 上手で"],
      correct: 0,
      explain: "Tính từ đuôi な khi đứng trước「はずです」phải giữ「な」→「上手なはずです」."
    },
    {
      id: "jp46-q8",
      q: "Câu 8: この時計は 一か月まえに、買った（ ＿ ）なのに、もう 壊れて しまいました。",
      options: ["A. ところ", "B. はず", "C. ばかり", "D. そう"],
      correct: 2,
      explain: "Mốc thời gian「一か月まえに」(1 tháng trước) chỉ đi được với「買ったばかりなのに」(mới mua chưa lâu mà đã hỏng), không dùng ところ."
    },
    {
      id: "jp46-q9",
      q: "Câu 9: （ ＿ ）お風呂に 入る ところです。",
      options: ["A. たった今", "B. 多分", "C. もしかしたら", "D. 今から"],
      correct: 3,
      explain: "Phía sau là「入るところです」(Vるところ — sắp sửa vào tắm) nên phó từ phù hợp nhất là「今から」."
    },
    {
      id: "jp46-q10",
      q: "Câu 10: Cách đọc đúng của từ gạch chân trong câu「体温計で 熱を 測ります」là gì?",
      options: ["A. たいおんけい", "B. たいおけい", "C. たおんけ", "D. だいおんけ"],
      correct: 0,
      explain: "「体温計」(THỂ ÔN KẾ — nhiệt kế đo thân nhiệt) đọc là「たいおんけい」."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 47,
  phaseId: "jp4_p5",
  title: "Bài 47: Nghe nói đã có người yêu — Truyền đạt ～そうです, Suy đoán ～ようです & Giác quan ～がします",
  summary: "① Thể thường + そうです (nghe nói) • ② N によると、～そうです (theo nguồn tin) • ③ ～ようです (dường như, hình như) • ④ ～みたいです (văn nói của ようです) • ⑤ 音／声／におい／味 がします (cảm nhận giác quan)",
  videos: [
    "chữ hán.mp4",
    "nghe hiểu.mp4",
    "ngữ pháp.mp4",
    "từ vựng 2.mp4",
    "từ vựng.mp4",
    "đọc hiểu.mp4"
  ],
  vocab: [
    { id: "jp47-v1", kana: "あつまります", kanji: "集まります", romaji: "atsumarimasu", hanViet: "TẬP", meaning: "Tập hợp, tụ tập (người)", group: "1. Động từ & Quan hệ xã hội" },
    { id: "jp47-v2", kana: "わかれます", kanji: "別れます", romaji: "wakaremasu", hanViet: "BIỆT", meaning: "Chia tay, ly biệt (người)", group: "1. Động từ & Quan hệ xã hội" },
    { id: "jp47-v3", kana: "ながいきします", kanji: "長生きします", romaji: "nagaiki shimasu", hanViet: "TRƯỜNG SINH", meaning: "Sống lâu, trường thọ", group: "1. Động từ & Quan hệ xã hội" },
    { id: "jp47-v4", kana: "さします", kanji: "差します", romaji: "sashimasu", hanViet: "SAI", meaning: "Giương, che (ô/dù: 傘をさします)", group: "1. Động từ & Quan hệ xã hội" },
    { id: "jp47-v5", kana: "こんやくします", kanji: "婚約します", romaji: "kon'yaku shimasu", hanViet: "HÔN ƯỚC", meaning: "Đính hôn", group: "1. Động từ & Quan hệ xã hội" },
    { id: "jp47-v6", kana: "しりあいます", kanji: "知り合います", romaji: "shiriaimasu", hanViet: "TRI HỢP", meaning: "Quen biết nhau", group: "1. Động từ & Quan hệ xã hội" },
    { id: "jp47-v7", kana: "くらべます", kanji: "比べます", romaji: "kurabemasu", hanViet: "TỶ", meaning: "So sánh, đối chiếu", group: "1. Động từ & Quan hệ xã hội" },
    { id: "jp47-v8", kana: "けしょうします", kanji: "化粧します", romaji: "keshou shimasu", hanViet: "HÓA TRANG", meaning: "Trang điểm", group: "1. Động từ & Quan hệ xã hội" },
    { id: "jp47-v9", kana: "こいびと", kanji: "恋人", romaji: "koibito", hanViet: "LUYẾN NHÂN", meaning: "Người yêu", group: "1. Động từ & Quan hệ xã hội" },
    { id: "jp47-v10", kana: "あいて", kanji: "相手", romaji: "aite", hanViet: "TƯƠNG THỦ", meaning: "Đối phương, đối tác, bạn đời", group: "1. Động từ & Quan hệ xã hội" },

    { id: "jp47-v11", kana: "おとがします", kanji: "音がします", romaji: "oto ga shimasu", hanViet: "ÂM", meaning: "Có tiếng động, nghe thấy âm thanh", group: "2. Giác quan, Cảm xúc & Tính từ" },
    { id: "jp47-v12", kana: "こえがします", kanji: "声がします", romaji: "koe ga shimasu", hanViet: "THANH", meaning: "Có tiếng người nói, nghe thấy giọng nói", group: "2. Giác quan, Cảm xúc & Tính từ" },
    { id: "jp47-v13", kana: "あじがします", kanji: "味がします", romaji: "aji ga shimasu", hanViet: "VỊ", meaning: "Có vị, nếm thấy vị", group: "2. Giác quan, Cảm xúc & Tính từ" },
    { id: "jp47-v14", kana: "においがします", kanji: "匂いがします", romaji: "nioi ga shimasu", hanViet: "HUYÊN", meaning: "Có mùi, ngửi thấy mùi", group: "2. Giác quan, Cảm xúc & Tính từ" },
    { id: "jp47-v15", kana: "におい", kanji: "匂い", romaji: "nioi", hanViet: "HUYÊN", meaning: "Mùi, hương", group: "2. Giác quan, Cảm xúc & Tính từ" },
    { id: "jp47-v16", kana: "ひどい", kanji: "酷い", romaji: "hidoi", hanViet: "KHỐC", meaning: "Tồi tệ, dữ dội, quá đáng", group: "2. Giác quan, Cảm xúc & Tính từ" },
    { id: "jp47-v17", kana: "こわい", kanji: "怖い", romaji: "kowai", hanViet: "KHỦNG", meaning: "Đáng sợ, khiếp sợ", group: "2. Giác quan, Cảm xúc & Tính từ" },
    { id: "jp47-v18", kana: "どうも", kanji: "", romaji: "doumo", hanViet: "", meaning: "Hình như, dường như (dùng kèm ～ようです khi phán đoán)", group: "2. Giác quan, Cảm xúc & Tính từ" },
    { id: "jp47-v19", kana: "～によると", kanji: "", romaji: "...ni yoru to", hanViet: "", meaning: "Theo ~, căn cứ theo ~ (nguồn thông tin)", group: "2. Giác quan, Cảm xúc & Tính từ" },

    { id: "jp47-v20", kana: "てんきよほう", kanji: "天気予報", romaji: "tenki yohou", hanViet: "THIÊN KHÍ DỰ BÁO", meaning: "Dự báo thời tiết", group: "3. Tin tức, Xã hội & Sự cố" },
    { id: "jp47-v21", kana: "はっぴょう", kanji: "発表", romaji: "happyou", hanViet: "PHÁT BIỂU", meaning: "Sự công bố, phát biểu, thuyết trình", group: "3. Tin tức, Xã hội & Sự cố" },
    { id: "jp47-v22", kana: "じんこう", kanji: "人口", romaji: "jinkou", hanViet: "NHÂN KHẨU", meaning: "Dân số", group: "3. Tin tức, Xã hội & Sự cố" },
    { id: "jp47-v23", kana: "パトカー", kanji: "", romaji: "patokaa", hanViet: "", meaning: "Xe cảnh sát tuần tra", group: "3. Tin tức, Xã hội & Sự cố" },
    { id: "jp47-v24", kana: "きゅうきゅうしゃ", kanji: "救急車", romaji: "kyuukyuusha", hanViet: "CỨU CẤP XA", meaning: "Xe cứu thương, xe cấp cứu", group: "3. Tin tức, Xã hội & Sự cố" },
    { id: "jp47-v25", kana: "さんせい", kanji: "賛成", romaji: "sansei", hanViet: "TÁN THÀNH", meaning: "Sự tán thành, đồng ý", group: "3. Tin tức, Xã hội & Sự cố" },
    { id: "jp47-v26", kana: "はんたい", kanji: "反対", romaji: "hantai", hanViet: "PHẢN ĐỐI", meaning: "Sự phản đối, trái ngược", group: "3. Tin tức, Xã hội & Sự cố" },
    { id: "jp47-v27", kana: "だんせい", kanji: "男性", romaji: "dansei", hanViet: "NAM TÍNH", meaning: "Nam giới, phái nam", group: "3. Tin tức, Xã hội & Sự cố" },
    { id: "jp47-v28", kana: "じょせい", kanji: "女性", romaji: "josei", hanViet: "NỮ TÍNH", meaning: "Nữ giới, phái nữ", group: "3. Tin tức, Xã hội & Sự cố" },
    { id: "jp47-v29", kana: "しらべ", kanji: "調べ", romaji: "shirabe", hanViet: "ĐIỀU", meaning: "Cuộc điều tra, khảo sát", group: "3. Tin tức, Xã hội & Sự cố" },

    { id: "jp47-v30", kana: "じっけん", kanji: "実験", romaji: "jikken", hanViet: "THỰC NGHIỆM", meaning: "Thí nghiệm, thực nghiệm", group: "4. Khoa học, Y học & Công nghệ tương lai" },
    { id: "jp47-v31", kana: "かがく", kanji: "科学", romaji: "kagaku", hanViet: "KHOA HỌC", meaning: "Khoa học", group: "4. Khoa học, Y học & Công nghệ tương lai" },
    { id: "jp47-v32", kana: "いがく", kanji: "医学", romaji: "igaku", hanViet: "Y HỌC", meaning: "Y học, ngành y", group: "4. Khoa học, Y học & Công nghệ tương lai" },
    { id: "jp47-v33", kana: "ぶんがく", kanji: "文学", romaji: "bungaku", hanViet: "VĂN HỌC", meaning: "Văn học", group: "4. Khoa học, Y học & Công nghệ tương lai" },
    { id: "jp47-v34", kana: "へいきんじゅみょう", kanji: "平均寿命", romaji: "heikin jumyou", hanViet: "BÌNH QUÂN THỌ MỆNH", meaning: "Tuổi thọ trung bình", group: "4. Khoa học, Y học & Công nghệ tương lai" },
    { id: "jp47-v35", kana: "はかせ", kanji: "博士", romaji: "hakase", hanViet: "BÁC SĨ", meaning: "Tiến sĩ", group: "4. Khoa học, Y học & Công nghệ tương lai" },
    { id: "jp47-v36", kana: "のう", kanji: "脳", romaji: "nou", hanViet: "NÃO", meaning: "Bộ não", group: "4. Khoa học, Y học & Công nghệ tương lai" },
    { id: "jp47-v37", kana: "ホルモン", kanji: "", romaji: "horumon", hanViet: "", meaning: "Hoóc-môn (hormone)", group: "4. Khoa học, Y học & Công nghệ tương lai" },
    { id: "jp47-v38", kana: "けしょうひん", kanji: "化粧品", romaji: "keshouhin", hanViet: "HÓA TRANG PHẨM", meaning: "Mỹ phẩm", group: "4. Khoa học, Y học & Công nghệ tương lai" },
    { id: "jp47-v39", kana: "かっそうろ", kanji: "滑走路", romaji: "kassouro", hanViet: "HOẠT TẨU LỘ", meaning: "Đường băng cất/hạ cánh", group: "4. Khoa học, Y học & Công nghệ tương lai" },
    { id: "jp47-v40", kana: "すいちょく", kanji: "垂直", romaji: "suichoku", hanViet: "THÙY TRỰC", meaning: "Thẳng đứng, phương thẳng đứng", group: "4. Khoa học, Y học & Công nghệ tương lai" },
    { id: "jp47-v41", kana: "そくど", kanji: "速度", romaji: "sokudo", hanViet: "TỐC ĐỘ", meaning: "Tốc độ, vận tốc", group: "4. Khoa học, Y học & Công nghệ tương lai" },
    { id: "jp47-v42", kana: "ねんりょう", kanji: "燃料", romaji: "nenryou", hanViet: "NHIÊN LIỆU", meaning: "Nhiên liệu", group: "4. Khoa học, Y học & Công nghệ tương lai" }
  ],
  grammar: [
    {
      id: "jp47-g1",
      pattern: "V / Aい / Aなだ / Nだ (Thể thông thường) + そうです",
      title: "1. Truyền đạt thông tin (Nghe nói ~): Thể thường + そうです",
      explain: "Dùng để truyền đạt lại nguyên văn thông tin nghe hoặc đọc được từ một nguồn khác mà không thêm suy đoán cá nhân. Mệnh đề đứng trước「そうです」luôn chia ở thể thông thường (danh từ và tính từ đuôi な phải có「だ」ở hiện tại khẳng định).",
      notes: [
        "Phân biệt kỹ với「～そうです」(Trạng thái - Bài 43): 雨が降りそうです = Nhìn mây đen thấy sắp mưa; 雨が降るそうです = Nghe đài báo ngày mai sẽ mưa.",
        "Với tính từ: おいしそうです = Trông ngon mắt; おいしいそうです = Nghe khen là món này ngon. 便利だそうです = Nghe nói rất tiện lợi."
      ],
      examples: [
        { jp: "ヒェンさんは 恋人が できた そうです。", reading: "ヒェンさんは こいびとが できた そうです。", romaji: "Hien-san wa koibito ga dekita sou desu.", vi: "Nghe nói bạn Hiền đã có người yêu rồi." },
        { jp: "バリ島は とても きれいだ そうです。", reading: "バリとうは とても きれいだ そうです。", romaji: "Bari-tou wa totemo kirei da sou desu.", vi: "Nghe nói đảo Bali đẹp lắm." },
        { jp: "ハイさんは 子供の 時、フランスに 住んで いた そうです。", reading: "ハイさんは こどもの とき、フランスに すんで いた そうです。", romaji: "Hai-san wa kodomo no toki, Furansu ni sunde ita sou desu.", vi: "Nghe nói hồi nhỏ anh Hải từng sống ở Pháp." }
      ]
    },
    {
      id: "jp47-g2",
      pattern: "N によると、～そうです",
      title: "2. Nêu rõ nguồn trích dẫn thông tin: N によると、～そうです",
      explain: "Khi muốn chỉ rõ nguồn gốc của thông tin truyền đạt (theo bản tin, theo báo chí, theo dự báo thời tiết, theo lời thầy giáo...), ta đặt danh từ chỉ nguồn tin ở đầu câu kèm「～によると」và kết câu bằng「～そうです」.",
      notes: [
        "Sau「～によると」không dùng câu khẳng định trực tiếp mà luôn đi kèm hình thức truyền đạt như「～そうです」."
      ],
      examples: [
        { jp: "天気予報に よると、明日は 寒く なる そうです。", reading: "てんきよほうに よると、あしたは さむく なる そうです。", romaji: "Tenki yohou ni yoru to, ashita wa samuku naru sou desu.", vi: "Theo dự báo thời tiết thì nghe nói ngày mai trời sẽ trở lạnh." },
        { jp: "新聞に よると、中国で 大きな 地震が あった そうです。", reading: "しんぶんに よると、ちゅうごくで おおきな じしんが あった そうです。", romaji: "Shinbun ni yoru to, Chuugoku de ookina jishin ga atta sou desu.", vi: "Theo báo chí đưa tin thì ở Trung Quốc đã xảy ra một trận động đất lớn." },
        { jp: "先生の話に よると、この辞書は とても 便利だ そうです。", reading: "せんせいのはなしに よると、このじしょは とても べんりだ そうです。", romaji: "Sensei no hanashi ni yoru to, kono jisho wa totemo benri da sou desu.", vi: "Theo lời thầy giáo thì cuốn từ điển này rất tiện lợi." }
      ]
    },
    {
      id: "jp47-g3",
      pattern: "V / Aい / Aな / Nの + ようです",
      title: "3. Suy đoán chủ quan qua giác quan & tình huống: ～ようです",
      explain: "Biểu thị phán đoán chủ quan của người nói sau khi quan sát, lắng nghe, cảm nhận qua giác quan và vận dụng suy nghĩ để tổng hợp tình huống. Thường đi kèm phó từ「どうも」khi người nói cảm thấy 'hình như / có vẻ như' nhưng chưa chắc chắn 100%.",
      notes: [
        "Cách nối trước ようです: Động từ & Tính từ い ở thể thông thường; Tính từ な giữ「な」(嫌いなようです); Danh từ thêm「の」(事故のようです).",
        "Khác với ～そうです (trực quan tức thời bằng mắt), ～ようです dùng được cả cho sự việc đã hoặc đang xảy ra (雨が降ったようです / だれもいないようです)."
      ],
      examples: [
        { jp: "人が 大勢 集まって いますね。— 事故の ようですね。パトカーと 救急車が 来て いますよ。", reading: "ひとが おおぜい あつまって いますね。— じこの ようですね。パトカーと きゅうきゅうしゃが きて いますよ。", romaji: "Hito ga oozei atsumatte imasu ne. — Jiko no you desu ne. Patokaa to kyuukyuusha ga kite imasu yo.", vi: "Đông người tụ tập quá nhỉ. — Hình như có tai nạn giao thông. Xe tuần tra và xe cứu thương đang tới kìa." },
        { jp: "せきも 出るし、頭も 痛い。どうも かぜを ひいた ようです。", reading: "せきも でるし、あたまも いたい。どうも かぜを ひいた ようです。", romaji: "Seki mo deru shi, atama mo itai. Doumo kaze o hiita you desu.", vi: "Vừa bị ho lại vừa đau đầu. Hình như tôi bị cảm mất rồi." },
        { jp: "事務所の 電気が 消えて います。だれも いない ようです。", reading: "じむしょの でんきが きえて います。だれも いない ようです。", romaji: "Jimusho no denki ga kiete imasu. Dare mo inai you desu.", vi: "Đèn văn phòng đang tắt. Có vẻ như không có ai ở trong đó." }
      ]
    },
    {
      id: "jp47-g4",
      pattern: "V / Aい / Aな / N + みたいです",
      title: "4. Cách nói thân mật của ようです trong hội thoại: ～みたいです",
      explain: "Trong giao tiếp hàng ngày, người Nhật thường dùng「～みたいです」(hoặc rút gọn「～みたい」) thay cho「～ようです」với ý nghĩa hoàn toàn tương đương ('hình như, có vẻ như').",
      notes: [
        "Điểm khác biệt về cách chia: Tính từ な và Danh từ ghép TRỰC TIẾP với「みたいです」(bỏ だ/な/の: 好きみたいです、本当みたいです)."
      ],
      examples: [
        { jp: "佐藤さんは コーヒーが 好きみたいです。毎日 コーヒーを 飲みますから。", reading: "さとうさんは コーヒーが すきみたいです。まいにち コーヒーを のみますから。", romaji: "Satou-san wa koohii ga suki mitai desu. Mainichi koohii o nomimasu kara.", vi: "Anh Sato hình như thích cà phê lắm. Vì ngày nào anh ấy cũng uống cà phê." },
        { jp: "小川さんの 話は 本当みたいです。", reading: "おがわさんの はなしは ほんとうみたいです。", romaji: "Ogawa-san no hanashi wa hontou mitai desu.", vi: "Câu chuyện của anh Ogawa có vẻ là sự thật đấy." }
      ]
    },
    {
      id: "jp47-g5",
      pattern: "音 / 声 / におい / 味 + が します",
      title: "5. Hiện tượng cảm nhận bằng giác quan: ～が します",
      explain: "Khi cơ thể cảm nhận được một hiện tượng qua thính giác, khứu giác hoặc vị giác, tiếng Nhật dùng trợ từ「が」kết hợp động từ「します」để miêu tả.",
      notes: [
        "Phân biệt「音がします」(tiếng động của vật/máy móc/tự nhiên) và「声がします」(tiếng nói/tiếng kêu của người hoặc động vật).",
        "Rất hay đi kèm với「～ようです」ở vế sau để đưa ra suy đoán từ dấu hiệu giác quan đó."
      ],
      examples: [
        { jp: "この牛乳、変な においが しますね。ちょっと 古い ようです。", reading: "このぎゅうにゅう、へんな においが しますね。ちょっと ふるい ようです。", romaji: "Kono gyuunyuu, hen na nioi ga shimasu ne. Chotto furui you desu.", vi: "Sữa này có mùi lạ nhỉ. Hình như hơi cũ rồi." },
        { jp: "外で 大きい 声が しますね。だれか けんかして いる ようです。", reading: "そとで おおきい こえが しますね。だれか けんかして いる ようです。", romaji: "Soto de ookii koe ga shimasu ne. Dareka kenka shite iru you desu.", vi: "Ngoài kia có tiếng to tiếng nhỉ. Hình như có ai đang cãi nhau." },
        { jp: "玄関で 人の 声が しました。だれかが 来た ようです。", reading: "げんかんで ひとの こえが しました。だれかが きた ようです。", romaji: "Genkan de hito no koe ga shimashita. Dareka ga kita you desu.", vi: "Có tiếng người ở sảnh cửa ra vào. Hình như có ai đó đã tới." }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 47: Ô tô bay trên bầu trời (空を飛ぶ自動車)",
    context: "Hai bạn học viên Nam và Mai trò chuyện về bài báo công bố mẫu ô tô bay Skycar (TF-X) của Mỹ và suy đoán từ âm thanh bên ngoài.",
    contextVi: "Hai bạn học viên Nam và Mai trò chuyện về bài báo công bố mẫu ô tô bay Skycar (TF-X) của Mỹ và suy đoán từ âm thanh bên ngoài.",
    lines: [
      {
        speaker: "ナム",
        jp: "マイさん、科学雑誌に よると、アメリカの 会社が 空を 飛べる 自動車を 作って いる そうですよ。",
        reading: "マイさん、かがくざっしに よると、アメリカの かいしゃが そらを とべる じどうしゃを つくって いる そうですよ。",
        romaji: "Mai-san, kagaku zasshi ni yoru to, Amerika no kaisha ga sora o toberu jidousha o tsukutte iru sou desu yo.",
        vi: "Mai ơi, theo tạp chí khoa học thì nghe nói một công ty của Mỹ đang chế tạo ô tô có thể bay trên bầu trời đấy."
      },
      {
        speaker: "マイ",
        jp: "へえ、マンガや 映画の ようですね。値段は 高いんでしょう？",
        reading: "へえ、マンガや えいがの ようですね。ねだんは たかいんでしょう？",
        romaji: "Hee, manga ya eiga no you desu ne. Nedan wa takai n deshou?",
        vi: "Ồ, cứ như trong truyện tranh hay phim ảnh ấy nhỉ. Chắc giá đắt lắm phải không?"
      },
      {
        speaker: "ナム",
        jp: "ええ、2300万円だったそうですが、もう 100人も 予約した そうです。",
        reading: "ええ、にせんさんびゃくまんえんだったそうですが、もう ひゃくにんも よやくした そうです。",
        romaji: "Ee, nisen-sanbyakuman-en datta sou desu ga, mou hyakunin mo yoyaku shita sou desu.",
        vi: "Ừ, nghe nói giá là 23 triệu yên, thế mà đã có tới 100 người đặt trước rồi."
      },
      {
        speaker: "マイ",
        jp: "すごいですね。道が 込んで いたら、すぐ 空へ 上がれるんですか。",
        reading: "すごいですね。みちが こんで いたら、すぐ そらへ あがれるんですか。",
        romaji: "Sugoi desu ne. Michi ga konde itara, sugu sora e agareru n desu ka.",
        vi: "Tuyệt thật đấy. Nếu đường đông thì có thể bay vọt ngay lên trời được không?"
      },
      {
        speaker: "ナム",
        jp: "新しい TF-X は 滑走路が なくても 垂直に 飛べる そうです。ただ、交通の 規則など まだ 問題が ある ようです。",
        reading: "あたらしい ティーエフエックスは かっそうろが なくても すいちょくに とべる そうです。ただ、こうつうの きそくなど まだ もんだいが ある ようです。",
        romaji: "Atarashii Tii-Efu-Ekkusu wa kassouro ga nakute mo suichoku ni toberu sou desu. Tada, koutsuu no kisoku nado mada mondai ga aru you desu.",
        vi: "Nghe nói mẫu TF-X mới không cần đường băng vẫn bay lên thẳng đứng được. Chỉ có điều hình như vẫn còn nhiều vấn đề về luật giao thông."
      },
      {
        speaker: "マイ",
        jp: "あっ、外で パトカーの 音が しますね。どうも 交差点で 事故が あった ようですよ。",
        reading: "あっ、そとで パトカーの おとが しますね。どうも こうさてんで じこが あった ようですよ。",
        romaji: "A', soto de patokaa no oto ga shimasu ne. Doumo kousaten de jiko ga atta you desu yo.",
        vi: "Á, bên ngoài có tiếng xe cảnh sát kìa. Hình như ở ngã tư vừa xảy ra tai nạn giao thông rồi."
      }
    ]
  },
  drills: [
    {
      id: "jp47-d1",
      viPrompt: "Theo dự báo thời tiết thì nghe nói ngày mai trời sẽ mưa. (天気予報によると)",
      hint: "てんきよほうによると、あした + あめが + Vる + そうです",
      jpAnswer: "天気予報によると、明日雨が降るそうです。",
      readingAnswer: "てんきよほうによると、あしたあめがふるそうです。",
      romajiAnswer: "Tenki yohou ni yoru to, ashita ame ga furu sou desu.",
      acceptedAnswers: [
        "天気予報によると、明日雨が降るそうです",
        "天気予報によると、明日は雨が降るそうです",
        "てんきよほうによると、あしたあめがふるそうです",
        "てんきよほうによると、あしたはあめがふるそうです",
        "tenki yohou ni yoru to, ashita ame ga furu sou desu"
      ],
      explain: "Trích dẫn nguồn tin bằng「天気予報によると」kết hợp thể thông thường「降る」+「そうです」(nghe nói)."
    },
    {
      id: "jp47-d2",
      viPrompt: "Theo lời thầy giáo thì nghe nói cuốn từ điển này rất tiện lợi. (便利だ)",
      hint: "せんせいのはなしによると、このじしょはとても + Aなだ + そうです",
      jpAnswer: "先生の話によると、この辞書はとても便利だそうです。",
      readingAnswer: "せんせいのはなしによると、このじしょはとてもべんりだそうです。",
      romajiAnswer: "Sensei no hanashi ni yoru to, kono jisho wa totemo benri da sou desu.",
      acceptedAnswers: [
        "先生の話によると、この辞書はとても便利だそうです",
        "せんせいのはなしによると、このじしょはとてもべんりだそうです",
        "sensei no hanashi ni yoru to, kono jisho wa totemo benri da sou desu"
      ],
      explain: "Tính từ đuôi な khi đi với「そうです」(truyền đạt) bắt buộc phải có「だ」→「便利だそうです」."
    },
    {
      id: "jp47-d3",
      viPrompt: "Đèn văn phòng đang tắt. Hình như không có ai ở đó. (ようです)",
      hint: "でんきがきえています。だれも + Vない + ようです",
      jpAnswer: "電気が消えています。だれもいないようです。",
      readingAnswer: "でんきがきえています。だれもいないようです。",
      romajiAnswer: "Denki ga kiete imasu. Dare mo inai you desu.",
      acceptedAnswers: [
        "電気が消えています。だれもいないようです",
        "電気が消えています。誰もいないようです",
        "でんきがきえています。だれもいないようです",
        "denki ga kiete imasu. dare mo inai you desu"
      ],
      explain: "Quan sát thấy đèn tắt rồi suy đoán tình huống bên trong dùng「だれもいないようです」."
    },
    {
      id: "jp47-d4",
      viPrompt: "Đông người đang tụ tập nhỉ. Hình như là một vụ tai nạn giao thông. (交通事故)",
      hint: "ひとがあつまっていますね。こうつうじこ + の + ようです",
      jpAnswer: "人が集まっていますね。交通事故のようです。",
      readingAnswer: "ひとがあつまっていますね。こうつうじこのようです。",
      romajiAnswer: "Hito ga atsumatte imasu ne. Koutsuu jiko no you desu.",
      acceptedAnswers: [
        "人が集まっていますね。交通事故のようです",
        "ひとがあつまっていますね。こうつうじこのようです",
        "hito ga atsumatte imasu ne. koutsuu jiko no you desu"
      ],
      explain: "Danh từ「交通事故」khi kết hợp với「ようです」phải thêm trợ từ「の」: 交通事故のようです."
    },
    {
      id: "jp47-d5",
      viPrompt: "Hình như có cái gì đang cháy nhỉ. Có mùi lạ quá. (においがします)",
      hint: "なにかもえているようですね。へんな + においがします",
      jpAnswer: "何か燃えているようですね。変なにおいがします。",
      readingAnswer: "なにかもえているようですね。へんなにおいがします。",
      romajiAnswer: "Nanika moete iru you desu ne. Hen na nioi ga shimasu.",
      acceptedAnswers: [
        "何か燃えているようですね。変なにおいがします",
        "なにかもえているようですね。へんなにおいがします",
        "nanika moete iru you desu ne. hen na nioi ga shimasu"
      ],
      explain: "Hiện tượng cảm nhận qua khứu giác dùng mẫu「においがします」(có mùi ~)."
    }
  ],
  quiz: [
    {
      id: "jp47-q1",
      q: "Câu 1: 何か 燃えて いる ようですね。変な（ ＿ ）が します。",
      options: ["A. あじ", "B. おと", "C. におい", "D. こえ"],
      correct: 2,
      explain: "Có vật gì đó đang cháy (燃えている) thì dấu hiệu nhận biết là có mùi khét lạ →「変なにおいがします」."
    },
    {
      id: "jp47-q2",
      q: "Câu 2: きのう 日本（ ＿ ）地震が あった そうです。",
      options: ["A. で", "B. が", "C. に", "D. を"],
      correct: 0,
      explain: "「地震、事故、火事、祭り、パーティー…」là danh từ chỉ sự kiện/biến cố xảy ra nên nơi diễn ra đi với trợ từ「で」(日本で地震があった)."
    },
    {
      id: "jp47-q3",
      q: "Câu 3: フィーさんは ホーチミン（ ＿ ）転勤する そうです。",
      options: ["A. は", "B. が", "C. で", "D. に"],
      correct: 3,
      explain: "Động từ「転勤します」(chuyển công tác đến địa điểm mới) đi với trợ từ chỉ đích đến「に」hoặc「へ」."
    },
    {
      id: "jp47-q4",
      q: "Câu 4: A: あの交差点に 大勢の 人が 集まって いますね。 — B: ええ、交通事故（ ＿ ）ようです。",
      options: ["A. な", "B. は", "C. の", "D. へ"],
      correct: 2,
      explain: "Danh từ「交通事故」đứng trước「ようです」phải nối bằng trợ từ「の」→「交通事故のようです」."
    },
    {
      id: "jp47-q5",
      q: "Câu 5: 先生の話に よると、この辞書は とても 便利（ ＿ ）そうです。",
      options: ["A. だ", "B. に", "C. な", "D. の"],
      correct: 0,
      explain: "Mẫu truyền đạt「～そうです」yêu cầu tính từ đuôi な chia ở thể thông thường có「だ」→「便利だそうです」."
    },
    {
      id: "jp47-q6",
      q: "Câu 6: 小林さんの 話に よると、木村さんは（ ＿ ）。",
      options: ["A. 日本へ 行ってそうです", "B. 日本へ 行けそうです", "C. 日本へ 行きそうです", "D. 日本へ 行くそうです"],
      correct: 3,
      explain: "Có「小林さんの話によると」(theo lời anh Kobayashi) là câu truyền đạt nên động từ chia ở thể từ điển + そうです:「日本へ行くそうです」."
    },
    {
      id: "jp47-q7",
      q: "Câu 7: 電気が 消えて います。だれも いない（ ＿ ）。",
      options: ["A. そうです", "B. ところです", "C. ようです", "D. ばかりです"],
      correct: 2,
      explain: "Nhìn đèn tắt rồi suy đoán chủ quan rằng không có ai bên trong → dùng「だれもいないようです」."
    },
    {
      id: "jp47-q8",
      q: "Câu 8: けさの ニュース（ ＿ ）、大統領が やめる そうです。",
      options: ["A. に", "B. で", "C. よって", "D. によると"],
      correct: 3,
      explain: "Mẫu nêu nguồn trích dẫn thông tin đi cặp với「～そうです」ở cuối câu là「N によると」."
    },
    {
      id: "jp47-q9",
      q: "Câu 9: A: どうしたんですか。 — B: （ ＿ ）道を まちがえた ようです。",
      options: ["A. いまにも", "B. たぶん", "C. どうも", "D. きっと"],
      correct: 2,
      explain: "Phó từ chuyên đi kèm với「～ようです」để diễn tả phán đoán 'hình như / có vẻ như' là「どうも」."
    },
    {
      id: "jp47-q10",
      q: "Câu 10: 外で 大きい 声が しますね。だれか（ ＿ ）。",
      options: ["A. けんかする", "B. けんかしないです", "C. けんかしているようです", "D. けんかしそうです"],
      correct: 2,
      explain: "Nghe thấy tiếng to tiếng bên ngoài (chưa nhìn tận mắt nhưng suy đoán việc đang diễn ra) → dùng「けんかしているようです」."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 48,
  phaseId: "jp4_p5",
  title: "Bài 48: Thể Sai Khiến (使役形) — Bắt buộc, Cho phép & Xin phép ～させていただけませんか",
  summary: "① Cách chia Động từ Thể Sai khiến (Vさせます) • ② N1 は N2 を Vさせます (Tự động từ) • ③ N1 は N2 に N3 を Vさせます (Tha động từ) • ④ Sai khiến cảm xúc (心配させる・安心させる) • ⑤ Vさせていただけませんか / Vさせていただきます (Xin phép lịch sự)",
  videos: [
    "04. Đọc hiểu - Google Drive.mp4",
    "05. Nghe hiểu - Google Drive.mp4",
    "chữ hán.mp4",
    "ngữ pháp.mp4",
    "từ vựng 2.mp4",
    "từ vựng.mp4"
  ],
  vocab: [
    { id: "jp48-v1", kana: "おろします", kanji: "降ろします", romaji: "oroshimasu", hanViet: "GIÁNG", meaning: "Hạ xuống, dỡ xuống (hành lý)", group: "1. Động từ & Sinh hoạt công việc" },
    { id: "jp48-v2", kana: "とどけます", kanji: "届けます", romaji: "todokemasu", hanViet: "GIỚI", meaning: "Giao, chuyển đến, nộp (giấy tờ, đồ vật)", group: "1. Động từ & Sinh hoạt công việc" },
    { id: "jp48-v3", kana: "せわをします", kanji: "世話をします", romaji: "sewa o shimasu", hanViet: "THẾ THOẠI", meaning: "Chăm sóc, trông nom", group: "1. Động từ & Sinh hoạt công việc" },
    { id: "jp48-v4", kana: "いやがります", kanji: "嫌がります", romaji: "iyagarimasu", hanViet: "HIỀM", meaning: "Ghét, tỏ ra khó chịu, không thích làm", group: "1. Động từ & Sinh hoạt công việc" },
    { id: "jp48-v5", kana: "たのしみます", kanji: "楽しみます", romaji: "tanoshimimasu", hanViet: "LẠC", meaning: "Thưởng thức, tận hưởng", group: "1. Động từ & Sinh hoạt công việc" },
    { id: "jp48-v6", kana: "そうたいします", kanji: "早退します", romaji: "soutai shimasu", hanViet: "TẢO THOÁI", meaning: "Xin về sớm (trước giờ tan làm / tan học)", group: "1. Động từ & Sinh hoạt công việc" },
    { id: "jp48-v7", kana: "しゅっちょうします", kanji: "出張します", romaji: "shucchou shimasu", hanViet: "XUẤT TRƯƠNG", meaning: "Đi công tác", group: "1. Động từ & Sinh hoạt công việc" },
    { id: "jp48-v8", kana: "りゅうがくします", kanji: "留学します", romaji: "ryuugaku shimasu", hanViet: "LƯU HỌC", meaning: "Đi du học", group: "1. Động từ & Sinh hoạt công việc" },
    { id: "jp48-v9", kana: "かんしゃします", kanji: "感謝します", romaji: "kansha shimasu", hanViet: "CẢM TẠ", meaning: "Cảm tạ, biết ơn", group: "1. Động từ & Sinh hoạt công việc" },
    { id: "jp48-v10", kana: "あんしんします", kanji: "安心します", romaji: "anshin shimasu", hanViet: "AN TÂM", meaning: "Yên tâm, an tâm", group: "1. Động từ & Sinh hoạt công việc" },
    { id: "jp48-v11", kana: "がっかりします", kanji: "", romaji: "gakkari shimasu", hanViet: "", meaning: "Thất vọng, chán nản", group: "1. Động từ & Sinh hoạt công việc" },

    { id: "jp48-v12", kana: "きびしい", kanji: "厳しい", romaji: "kibishii", hanViet: "NGHIÊM", meaning: "Nghiêm khắc, khắt khe", group: "2. Giáo dục, Công sở & Thủ tục" },
    { id: "jp48-v13", kana: "じゅく", kanji: "塾", romaji: "juku", hanViet: "THỤC", meaning: "Lớp học thêm, trung tâm luyện thi", group: "2. Giáo dục, Công sở & Thủ tục" },
    { id: "jp48-v14", kana: "せいと", kanji: "生徒", romaji: "seito", hanViet: "SINH ĐỒ", meaning: "Học sinh (cấp 2, cấp 3), học viên", group: "2. Giáo dục, Công sở & Thủ tục" },
    { id: "jp48-v15", kana: "ぶか", kanji: "部下", romaji: "buka", hanViet: "BỘ HẠ", meaning: "Cấp dưới, nhân viên dưới quyền", group: "2. Giáo dục, Công sở & Thủ tục" },
    { id: "jp48-v16", kana: "かかりのもの", kanji: "係の者", romaji: "kakari no mono", hanViet: "HỆ GIẢ", meaning: "Người phụ trách, nhân viên phụ trách (cách nói khiêm nhường)", group: "2. Giáo dục, Công sở & Thủ tục" },
    { id: "jp48-v17", kana: "りょうしん", kanji: "両親", romaji: "ryoushin", hanViet: "LƯỠNG THÂN", meaning: "Bố mẹ, song thân", group: "2. Giáo dục, Công sở & Thủ tục" },
    { id: "jp48-v18", kana: "スケジュール", kanji: "", romaji: "sukejuuru", hanViet: "", meaning: "Lịch trình, kế hoạch (schedule)", group: "2. Giáo dục, Công sở & Thủ tục" },
    { id: "jp48-v19", kana: "にゅうかん", kanji: "入管", romaji: "nyuukan", hanViet: "NHẬP QUẢN", meaning: "Cục Quản lý Xuất nhập cảnh", group: "2. Giáo dục, Công sở & Thủ tục" },
    { id: "jp48-v20", kana: "さいにゅうこくビザ", kanji: "再入国ビザ", romaji: "sainyuukoku biza", hanViet: "TÁI NHẬP QUỐC", meaning: "Thị thực (visa) tái nhập cảnh", group: "2. Giáo dục, Công sở & Thủ tục" },
    { id: "jp48-v21", kana: "えいぎょう", kanji: "営業", romaji: "eigyou", hanViet: "DOANH NGHIỆP", meaning: "Kinh doanh, bán hàng", group: "2. Giáo dục, Công sở & Thủ tục" },

    { id: "jp48-v22", kana: "じゆうに", kanji: "自由に", romaji: "jiyuu ni", hanViet: "TỰ DO", meaning: "Một cách tự do, thoải mái", group: "3. Phó từ, Giao tiếp & Chữ Hán Bài 48" },
    { id: "jp48-v23", kana: "～かん", kanji: "～間", romaji: "-kan", hanViet: "GIAN", meaning: "Trong khoảng ~ (thời gian)", group: "3. Phó từ, Giao tiếp & Chữ Hán Bài 48" },
    { id: "jp48-v24", kana: "それまでに", kanji: "", romaji: "sore made ni", hanViet: "", meaning: "Trước thời điểm đó", group: "3. Phó từ, Giao tiếp & Chữ Hán Bài 48" },
    { id: "jp48-v25", kana: "かまいません", kanji: "構いません", romaji: "kamaimasen", hanViet: "CẤU", meaning: "Không sao đâu, không vấn đề gì", group: "3. Phó từ, Giao tiếp & Chữ Hán Bài 48" },
    { id: "jp48-v26", kana: "いいことですね", kanji: "", romaji: "ii koto desu ne", hanViet: "", meaning: "Điều đó tốt quá nhỉ!", group: "3. Phó từ, Giao tiếp & Chữ Hán Bài 48" },
    { id: "jp48-v27", kana: "おおいそがしですか", kanji: "お大忙しですか", romaji: "ooisogashi desu ka", hanViet: "ĐẠI MANG", meaning: "Anh/chị đang rất bận rộn phải không ạ?", group: "3. Phó từ, Giao tiếp & Chữ Hán Bài 48" },
    { id: "jp48-v28", kana: "じどうはんばいき", kanji: "自動販売機", romaji: "jidou hanbaiki", hanViet: "TỰ ĐỘNG PHIẾN MẠI CƠ", meaning: "Máy bán hàng tự động", group: "3. Phó từ, Giao tiếp & Chữ Hán Bài 48" },
    { id: "jp48-v29", kana: "ようふく", kanji: "洋服", romaji: "youfuku", hanViet: "DƯƠNG PHỤC", meaning: "Âu phục, quần áo kiểu Tây", group: "3. Phó từ, Giao tiếp & Chữ Hán Bài 48" },
    { id: "jp48-v30", kana: "けいと", kanji: "毛糸", romaji: "keito", hanViet: "MAO MỊCH", meaning: "Sợi len", group: "3. Phó từ, Giao tiếp & Chữ Hán Bài 48" },
    { id: "jp48-v31", kana: "なります", kanji: "鳴ります", romaji: "narimasu", hanViet: "MINH", meaning: "Reo, kêu, đổ chuông (điện thoại, chuông)", group: "3. Phó từ, Giao tiếp & Chữ Hán Bài 48" },

    { id: "jp48-v32", kana: "たけ", kanji: "竹", romaji: "take", hanViet: "TRÚC", meaning: "Cây tre, cây trúc", group: "4. Từ vựng Đọc hiểu: Truyện Nàng Kaguya (竹取物語)" },
    { id: "jp48-v33", kana: "かぐやひめ", kanji: "かぐや姫", romaji: "Kaguya-hime", hanViet: "CƠ", meaning: "Công chúa Kaguya (Nàng tiên ống tre)", group: "4. Từ vựng Đọc hiểu: Truyện Nàng Kaguya (竹取物語)" },
    { id: "jp48-v34", kana: "そだてます", kanji: "育てます", romaji: "sodatemasu", hanViet: "DỤC", meaning: "Nuôi dưỡng, nuôi nấng", group: "4. Từ vựng Đọc hiểu: Truyện Nàng Kaguya (竹取物語)" },
    { id: "jp48-v35", kana: "ほうせき", kanji: "宝石", romaji: "houseki", hanViet: "BẢO THẠCH", meaning: "Đá quý, châu báu", group: "4. Từ vựng Đọc hiểu: Truyện Nàng Kaguya (竹取物語)" },
    { id: "jp48-v36", kana: "てんのう", kanji: "天皇", romaji: "tennou", hanViet: "THIÊN HOÀNG", meaning: "Thiên hoàng (Nhật hoàng)", group: "4. Từ vựng Đọc hiểu: Truyện Nàng Kaguya (竹取物語)" },
    { id: "jp48-v37", kana: "まんげつ", kanji: "満月", romaji: "mangetsu", hanViet: "MÃN NGUYỆT", meaning: "Trăng tròn, đêm rằm", group: "4. Từ vựng Đọc hiểu: Truyện Nàng Kaguya (竹取物語)" },
    { id: "jp48-v38", kana: "へいたい", kanji: "兵隊", romaji: "heitai", hanViet: "BINH ĐỘI", meaning: "Binh lính, quân lính", group: "4. Từ vựng Đọc hiểu: Truyện Nàng Kaguya (竹取物語)" },
    { id: "jp48-v39", kana: "ふしのくすり", kanji: "不死の薬", romaji: "fushi no kusuri", hanViet: "BẤT TỬ DƯỢC", meaning: "Thuốc trường sinh bất tử", group: "4. Từ vựng Đọc hiểu: Truyện Nàng Kaguya (竹取物語)" },
    { id: "jp48-v40", kana: "ふじさん", kanji: "富士山", romaji: "Fujisan", hanViet: "PHÚ SĨ SƠN", meaning: "Núi Phú Sĩ", group: "4. Từ vựng Đọc hiểu: Truyện Nàng Kaguya (竹取物語)" }
  ],
  grammar: [
    {
      id: "jp48-g1",
      pattern: "Động từ Thể Sai Khiến (使役形 — Vさせます)",
      title: "1. Cách chia Động từ Thể Sai khiến (Vさせます / Vさせる)",
      explain: "Thể sai khiến diễn tả việc người trên (cha mẹ, thầy cô, cấp trên) bắt buộc hoặc cho phép người dưới thực hiện một hành động. Toàn bộ động từ sau khi chia sang thể sai khiến đều trở thành động từ Nhóm II (bỏ ます thêm る / ない / て / た).",
      notes: [
        "Nhóm I: Đổi âm hàng「い」(trước ます) sang hàng「あ」+ せます (riêng chữ「い」đổi thành「わ」: 書きます → 書かせます、買います → 買わせます、待ちます → 待たせます).",
        "Nhóm II: Bỏ ます + させます (食べます → 食べさせます、調べます → 調べさせます).",
        "Nhóm III (Bất quy tắc): します → させます (心配します → 心配させます); 来ます (きます) → 来させます (こさせます)."
      ],
      examples: [
        { jp: "書きます → 書かせます ／ 買います → 買わせます ／ 飲みます → 飲ませます", reading: "かきます → かかせます ／ かいます → かわせます ／ のみます → のませます", romaji: "kakimasu -> kakasemasu / kaimasu -> kawasemasu / nomimasu -> nomasemasu", vi: "Viết → bắt/cho viết / Mua → bắt/cho mua / Uống → bắt/cho uống (Nhóm I)." },
        { jp: "食べます → 食べさせます ／ 覚えます → 覚えさせます", reading: "たべます → たべさせます ／ おぼえます → おぼえさせます", romaji: "tabemasu -> tabesasemasu / oboemasu -> oboesasemasu", vi: "Ăn → bắt/cho ăn / Nhớ → bắt/cho ghi nhớ (Nhóm II)." },
        { jp: "します → させます ／ 来ます → 来させます", reading: "します → させます ／ きます → こさせます", romaji: "shimasu -> sasemasu / kimasu -> kosasemasu", vi: "Làm → bắt/cho làm / Đến → bắt/cho đến (Nhóm III)." }
      ]
    },
    {
      id: "jp48-g2",
      pattern: "N1 は N2 を Vさせます (V là Tự động từ)",
      title: "2. Câu sai khiến với Tự động từ: Người bị sai khiến + を",
      explain: "Khi động từ gốc là Tự động từ (không có tân ngữ を đi kèm như 行く、来る、帰る、出張する、留学する、遊ぶ、休む、立つ...), đối tượng thực hiện hành động (N2) được đánh dấu bằng trợ từ「を」.",
      notes: [
        "Lưu ý chống lặp trợ từ「を」: Nếu trong câu đã có sẵn「Địa điểm + を」chỉ nơi di chuyển qua (ví dụ: 運動場を走る), thì N2 phải đổi sang trợ từ「に」: 先生は子供たちに運動場を走らせました.",
        "Trong giao tiếp dịch vụ với khách ngoài công ty, có thể dùng sai khiến cho nhân viên bên mình mà không phụ thuộc cấp bậc: 係の者を迎えに行かせます."
      ],
      examples: [
        { jp: "部長は 泉さんを 日本へ 出張させました。", reading: "ぶちょうは いずみさんを にほんへ しゅっちょうさせました。", romaji: "Buchou wa Izumi-san o Nihon e shucchou sasemashita.", vi: "Trưởng phòng đã cử (yêu cầu) anh Izumi đi công tác Nhật Bản." },
        { jp: "私は 娘を 自由に 遊ばせました。", reading: "わたしは むすめを じゆうに あそばせました。", romaji: "Watashi wa musume o jiyuu ni asobasemashita.", vi: "Tôi đã cho phép con gái vui chơi một cách tự do." },
        { jp: "お母さんは 子供を 病院へ 行かせました。", reading: "おかあさんは こどもを びょういんへ いかせました。", romaji: "Okaasan wa kodomo o byouin e ikasemashita.", vi: "Người mẹ bắt con đi đến bệnh viện." }
      ]
    },
    {
      id: "jp48-g3",
      pattern: "N1 は N2 に N3 を Vさせます (V là Tha động từ)",
      title: "3. Câu sai khiến với Tha động từ: Người bị sai khiến + に",
      explain: "Khi động từ gốc là Tha động từ đã có tân ngữ「N3 を」, thì người thực hiện hành động (N2) bắt buộc đi với trợ từ「に」(để tránh lặp 2 trợ từ を trong cùng một mệnh đề).",
      notes: [
        "Tùy ngữ cảnh và phó từ (như 自由に、好きな～), câu sai khiến có thể mang nghĩa 'ép buộc/bắt làm' hoặc 'cho phép/để cho làm theo ý thích'."
      ],
      examples: [
        { jp: "私は 毎日 弟に 部屋を 掃除させます。", reading: "わたしは まいにち おとうとに へやを そうじさせます。", romaji: "Watashi wa mainichi otouto ni heya o souji sasemasu.", vi: "Hàng ngày tôi bắt em trai dọn dẹp phòng." },
        { jp: "子供の とき、父は 私に 水泳を 習わせました。", reading: "こどもの とき、ちちは わたしに すいえいを ならわせました。", romaji: "Kodomo no toki, chichi wa watashi ni suiei o narawasemashita.", vi: "Hồi còn nhỏ, bố đã cho tôi đi học bơi." },
        { jp: "先生は 学生に 自由に 日本語を 話させます。", reading: "せんせいは がくせいに じゆうに にほんごを はなさせます。", romaji: "Sensei wa gakusei ni jiyuu ni Nihongo o hanasasemasu.", vi: "Thầy giáo cho học viên nói tiếng Nhật một cách tự do." }
      ]
    },
    {
      id: "jp48-g4",
      pattern: "N(người) を + Động từ cảm xúc させます",
      title: "4. Sai khiến biểu thị tác động cảm xúc (Làm cho ai vui / buồn / lo lắng)",
      explain: "Với các động từ diễn tả tâm trạng, cảm xúc như「安心する、心配する、がっかりする、喜ぶ、悲しむ、泣く、笑う」, thể sai khiến được dùng cho mọi đối tượng (kể cả bố mẹ, người trên) để diễn tả việc hành động của mình làm cho ai đó nảy sinh cảm xúc ấy.",
      notes: [
        "Đối tượng mang cảm xúc luôn đi với trợ từ「を」(ví dụ: 母を心配させる、両親を安心させる、君を泣かせない)."
      ],
      examples: [
        { jp: "子供の 時、体が 弱くて、母を 心配させました。", reading: "こどもの とき、からだが よわくて、ははを しんぱいさせました。", romaji: "Kodomo no toki, karada ga yowakute, haha o shinpai sasemashita.", vi: "Hồi nhỏ vì cơ thể yếu ớt nên tôi đã làm cho mẹ phải lo lắng." },
        { jp: "両親を がっかりさせたくないです。", reading: "りょうしんを がっかりさせたくないです。", romaji: "Ryoushin o gakkari sasetakunai desu.", vi: "Tôi không muốn làm cho bố mẹ phải thất vọng." },
        { jp: "君を 泣かせない。君を 幸せに させたい。", reading: "きみを なかせない。きみを しあわせに させたい。", romaji: "Kimi o nakasenai. Kimi o shiawase ni sasetai.", vi: "Anh sẽ không làm em khóc. Anh muốn làm cho em hạnh phúc." }
      ]
    },
    {
      id: "jp48-g5",
      pattern: "Vさせて いただけませんか ／ Vさせて いただきます",
      title: "5. Xin phép lịch sự & Tuyên bố xin phép làm gì: Vさせて いただけませんか",
      explain: "Kết hợp thể て của động từ sai khiến với「いただけませんか」để xin phép cấp trên/người nghe cho phép CHÍNH MÌNH thực hiện hành động V một cách rất lịch sự. Khi tuyên bố nhún nhường 'Tôi xin phép được ~', dùng「Vさせていただきます」(thân mật dùng「Vさせてください / Vさせて」).",
      notes: [
        "Phân biệt rõ:「教えていただけませんか」= Nhờ anh/chị dạy cho tôi (người nghe làm);「説明させていただけませんか」= Xin phép cho tôi được giải thích (người nói làm)."
      ],
      examples: [
        { jp: "せきが 出て 熱が あるので、早く 帰らせて いただけませんか。", reading: "せきが でて ねつが あるので、はやく かえらせて いただけませんか。", romaji: "Seki ga dete netsu ga aru node, hayaku kaerasete itadakemasen ka.", vi: "Vì bị ho và sốt nên anh/chị cho phép tôi về sớm có được không ạ?" },
        { jp: "友達の 結婚式が あるので、早退させて いただけませんか。", reading: "ともだちの けっこんしきが あるので、そうたいさせて いただけませんか。", romaji: "Tomodachi no kekkonshiki ga aru node, soutai sasete itadakemasen ka.", vi: "Vì có đám cưới của người bạn nên cho phép tôi xin về sớm được không ạ?" },
        { jp: "皆さん、これから 発表させて いただきます。", reading: "みなさん、これから はっぴょうさせて いただきます。", romaji: "Minasan, kore kara happyou sasete itadakimasu.", vi: "Thưa mọi người, bây giờ tôi xin phép được bắt đầu phần thuyết trình." }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 48: Xin phép thuyết trình Truyện Nàng Kaguya (竹取物語)",
    context: "Trong giờ đọc hiểu văn học Nhật Bản, học viên Minh xin phép cô Yuka thuyết trình về cổ tích Nàng tiên ống tre (Kaguya-hime) và thảo luận các câu sai khiến trong truyện.",
    contextVi: "Trong giờ đọc hiểu văn học Nhật Bản, học viên Minh xin phép cô Yuka thuyết trình về cổ tích Nàng tiên ống tre (Kaguya-hime) và thảo luận các câu sai khiến trong truyện.",
    lines: [
      {
        speaker: "ミン",
        jp: "ゆか先生、今日の 授業で『竹取物語』について 日本語で 発表させて いただけませんか。",
        reading: "ゆかせんせい、きょうの じゅぎょうで『たけとりものがたり』について にほんごで はっぴょうさせて いただけませんか。",
        romaji: "Yuka-sensei, kyou no jugyou de 'Taketori Monogatari' ni tsuite Nihongo de happyou sasete itadakemasen ka.",
        vi: "Cô Yuka ơi, trong tiết học hôm nay cô cho phép em thuyết trình bằng tiếng Nhật về truyện 'Ông lão đốn tre' được không ạ?"
      },
      {
        speaker: "ゆか先生",
        jp: "いいことですね。かまいませんよ。どうぞ 自由に 話して ください。",
        reading: "いいことですね。かまいませんよ。どうぞ じゆうに はなして ください。",
        romaji: "Ii koto desu ne. Kamaimasen yo. Douzo jiyuu ni hanashite kudasai.",
        vi: "Hay quá nhỉ! Được chứ, không vấn đề gì đâu. Em cứ thoải mái trình bày nhé."
      },
      {
        speaker: "ミン",
        jp: "ありがとうございます。では、発表させて いただきます。かぐや姫は 結婚を 申し込みに 来た 5人の 男たちを 遠い 国へ 行かせました。",
        reading: "ありがとうございます。では、はっぴょうさせて いただきます。かぐやひめは けっこんを もうしこみに きた ごにんの おとこたちを とおい くにへ いかせました。",
        romaji: "Arigatou gozaimasu. Dewa, happyou sasete itadakimasu. Kaguya-hime wa kekkon o moushikomi ni kita gonin no otokotachi o tooi kuni e ikasemashita.",
        vi: "Em cảm ơn cô. Vậy em xin phép trình bày ạ. Nàng Kaguya đã bắt 5 chàng trai đến cầu hôn phải đi tới những đất nước xa xôi."
      },
      {
        speaker: "ゆか先生",
        jp: "そうですね。珍しい 宝石や 着物を 探させましたが、だれも 持って 来ることが できませんでしたね。",
        reading: "そうですね。めずらしい ほうせきや きものを さがさせましたが、だれも もって くることが できませんでしたね。",
        romaji: "Sou desu ne. Mezurashii houseki ya kimono o sagasasemashita ga, dare mo motte kuru koto ga dekimasen deshita ne.",
        vi: "Đúng vậy. Nàng đã bắt họ đi tìm châu báu và kimono quý hiếm, nhưng không một ai mang về được nhỉ."
      },
      {
        speaker: "ミン",
        jp: "はい。満月の 夜、天皇は たくさんの 兵隊に おじいさんの 家を 守らせましたが、かぐや姫は 月の 世界へ 帰って しまいました。",
        reading: "はい。まんげつの よる、てんのうは たくさんの へいたいに おじいさんの いえを まもらせましたが、かぐやひめは つきの せかいへ かえって しまいました。",
        romaji: "Hai. Mangetsu no yoru, Tennou wa takusan no heitai ni ojiisan no ie o mamorasemashita ga, Kaguya-hime wa tsuki no sekai e kaette shimaimashita.",
        vi: "Vâng. Vào đêm trăng tròn, Thiên hoàng đã cho rất nhiều binh lính canh giữ ngôi nhà của ông lão, nhưng nàng Kaguya vẫn trở về thế giới mặt trăng."
      },
      {
        speaker: "ゆか先生",
        jp: "最後、天皇が 高い 山の 上で「不死の薬」を 焼かせたので、「富士山」という 名前に なったんですね。すばらしい 発表でした！",
        reading: "さいご、てんのうが たかい やまの うえで「ふしのくすり」を やかせたので、「ふじさん」という なまえに なったんですね。すばらしい はっぴょうでした！",
        romaji: "Saigo, Tennou ga takai yama no ue de 'fushi no kusuri' o yakaseta node, 'Fujisan' to iu namae ni natta n desu ne. Subarashii happyou deshita!",
        vi: "Cuối cùng, vì Thiên hoàng sai người đốt 'thuốc bất tử' trên đỉnh núi cao nên ngọn núi mới mang tên 'Núi Phú Sĩ' đấy. Một bài thuyết trình rất tuyệt vời!"
      }
    ]
  },
  drills: [
    {
      id: "jp48-d1",
      viPrompt: "Trưởng phòng đã cử (bắt) anh Izumi đi công tác Nhật Bản. (出張させました)",
      hint: "ぶちょうは + いずみさん + を + にほんへ + しゅっちょうさせました",
      jpAnswer: "部長は泉さんを日本へ出張させました。",
      readingAnswer: "ぶちょうはいずみさんをにほんへしゅっちょうさせました。",
      romajiAnswer: "Buchou wa Izumi-san o Nihon e shucchou sasemashita.",
      acceptedAnswers: [
        "部長は泉さんを日本へ出張させました",
        "ぶちょうはいずみさんをにほんへしゅっちょうさせました",
        "buchou wa izumi-san o nihon e shucchou sasemashita",
        "buchou wa izumi san o nihon e shucchou sasemashita"
      ],
      explain: "「出張します」là tự động từ nên người thực hiện hành động (泉さん) đi với trợ từ「を」."
    },
    {
      id: "jp48-d2",
      viPrompt: "Hàng ngày tôi bắt em trai dọn dẹp phòng. (掃除させます)",
      hint: "わたしはまいにち + おとうと + に + へやを + そうじさせます",
      jpAnswer: "私は毎日弟に部屋を掃除させます。",
      readingAnswer: "わたしはまいにちおとうとにへやをそうじさせます。",
      romajiAnswer: "Watashi wa mainichi otouto ni heya o souji sasemasu.",
      acceptedAnswers: [
        "私は毎日弟に部屋を掃除させます",
        "わたしは毎日弟に部屋を掃除させます",
        "わたしはまいにちおとうとにへやをそうじさせます",
        "watashi wa mainichi otouto ni heya o souji sasemasu"
      ],
      explain: "「部屋を掃除します」là cụm tha động từ có trợ từ「を」, nên đối tượng bị sai khiến (弟) phải dùng trợ từ「に」."
    },
    {
      id: "jp48-d3",
      viPrompt: "Hồi còn nhỏ, bố đã cho tôi học bơi. (習わせました)",
      hint: "こどものとき、ちちは + わたしに + すいえいを + ならわせました",
      jpAnswer: "子供のとき、父は私に水泳を習わせました。",
      readingAnswer: "こどものとき、ちちはわたしにすいえいをならわせました。",
      romajiAnswer: "Kodomo no toki, chichi wa watashi ni suiei o narawasemashita.",
      acceptedAnswers: [
        "子供のとき、父は私に水泳を習わせました",
        "子供の時、父は私に水泳を習わせました",
        "こどものとき、ちちはわたしにすいえいをならわせました",
        "kodomo no toki, chichi wa watashi ni suiei o narawasemashita"
      ],
      explain: "Động từ nhóm I kết thúc bằng「います」(習います) khi chuyển sang sai khiến phải đổi thành「わ」: 習わせました."
    },
    {
      id: "jp48-d4",
      viPrompt: "Tôi không muốn làm cho bố mẹ phải lo lắng. (心配させたくない)",
      hint: "りょうしん + を + しんぱいさせたくないです",
      jpAnswer: "両親を心配させたくないです。",
      readingAnswer: "りょうしんをしんぱいさせたくないです。",
      romajiAnswer: "Ryoushin o shinpai sasetakunai desu.",
      acceptedAnswers: [
        "両親を心配させたくないです",
        "私は両親を心配させたくないです",
        "りょうしんをしんぱいさせたくないです",
        "ryoushin o shinpai sasetakunai desu"
      ],
      explain: "Động từ cảm xúc「心配する」chia sang sai khiến「心配させる」+ たくないです, đối tượng mang cảm xúc (両親) đi với trợ từ「を」."
    },
    {
      id: "jp48-d5",
      viPrompt: "Vì tôi hơi bị sốt nên cho phép tôi về sớm có được không ạ? (帰らせていただけませんか)",
      hint: "すこしねつがあるので、はやく + かえらせていただけませんか",
      jpAnswer: "少し熱があるので、早く帰らせていただけませんか。",
      readingAnswer: "すこしねつがあるので、はやくかえらせていただけませんか。",
      romajiAnswer: "Sukoshi netsu ga aru node, hayaku kaerasete itadakemasen ka.",
      acceptedAnswers: [
        "少し熱があるので、早く帰らせていただけませんか",
        "すこしねつがあるので、はやくかえらせていただけませんか",
        "sukoshi netsu ga aru node, hayaku kaerasete itadakemasen ka"
      ],
      explain: "Xin phép người khác cho bản thân mình về sớm một cách lịch sự dùng「早く帰らせていただけませんか」."
    }
  ],
  quiz: [
    {
      id: "jp48-q1",
      q: "Câu 1: 部長は 泉さん（ ＿ ）日本へ（ ＿ ）。",
      options: [
        "A. を ／ しゅっちょうさせました",
        "B. に ／ しゅっちょうされます",
        "C. を ／ しゅっちょうします",
        "D. が ／ しゅっちょうさせました"
      ],
      correct: 0,
      explain: "「出張します」là tự động từ nên người bị sai khiến (泉さん) đi với trợ từ「を」: 泉さんを日本へ出張させました."
    },
    {
      id: "jp48-q2",
      q: "Câu 2: わたしは 毎日 弟（ ＿ ）部屋（ ＿ ）（ ＿ ）。",
      options: [
        "A. で ／ が ／ そうじさせます",
        "B. に ／ を ／ そうじさせます",
        "C. が ／ を ／ そうじされます",
        "D. を ／ に ／ そうじされます"
      ],
      correct: 1,
      explain: "Tha động từ「部屋を掃除します」đã có「を」nên người thực hiện hành động (弟) đi với「に」: 弟に部屋を掃除させます."
    },
    {
      id: "jp48-q3",
      q: "Câu 3: 子供の とき、父は わたし（ ＿ ）水泳（ ＿ ）（ ＿ ）。",
      options: [
        "A. を ／ に ／ 習われました",
        "B. が ／ を ／ 習わせました",
        "C. も ／ を ／ 習わせました",
        "D. に ／ を ／ 習わせました"
      ],
      correct: 3,
      explain: "Cấu trúc tha động từ sai khiến:「父は わたしに 水泳を 習わせました」(Bố cho tôi học bơi)."
    },
    {
      id: "jp48-q4",
      q: "Câu 4: 先生は 学生に 自由に 日本語を（ ＿ ）。",
      options: ["A. 話しさせます", "B. 話されます", "C. 話させます", "D. 話します"],
      correct: 2,
      explain: "「話します」là động từ nhóm I có âm「し」trước ます → đổi sang hàng あ là「さ」+ せます =「話させます」(không phải 話しさせます)."
    },
    {
      id: "jp48-q5",
      q: "Câu 5: 医者は 父（ ＿ ）お酒（ ＿ ）（ ＿ ）。",
      options: [
        "A. に ／ を ／ やめさせました",
        "B. が ／ で ／ やめさせました",
        "C. に ／ を ／ やめます",
        "D. を ／ に ／ やめられました"
      ],
      correct: 0,
      explain: "Bác sĩ bắt bố bỏ rượu (tha động từ お酒をやめる):「医者は 父に お酒を やめさせました」."
    },
    {
      id: "jp48-q6",
      q: "Câu 6: せきが 出て 熱が あるので、早く（ ＿ ）。",
      options: [
        "A. 帰りませんか",
        "B. 帰りましょうか",
        "C. 帰らせていただけませんか",
        "D. 帰らないでください"
      ],
      correct: 2,
      explain: "Mẫu xin phép lịch sự để mình được về sớm:「帰らせていただけませんか」."
    },
    {
      id: "jp48-q7",
      q: "Câu 7: リンさんに 犬（ ＿ ）世話を させて います。",
      options: ["A. の", "B. が", "C. を", "D. に"],
      correct: 0,
      explain: "Cụm danh từ「犬の世話」(việc chăm sóc chú chó) nối hai danh từ bằng trợ từ「の」: 犬の世話をさせています."
    },
    {
      id: "jp48-q8",
      q: "Câu 8: A: この小説は とても いい小説ですね。 — B: そうですね。ぜひ 子供に（ ＿ ）。",
      options: ["A. 読んでくれましょう", "B. 読みましょう", "C. 読ませましょう", "D. 読んでいます"],
      correct: 2,
      explain: "「ぜひ子供に読ませましょう」= Nhất định hãy cho bọn trẻ đọc cuốn tiểu thuyết này nhé (読みます → 読ませます → 読ませましょう)."
    },
    {
      id: "jp48-q9",
      q: "Câu 9: この仕事は Hieuさん（ ＿ ）させます。",
      options: ["A. を", "B. が", "C. で", "D. に"],
      correct: 3,
      explain: "「仕事をします」là tha động từ (trong câu「この仕事は」đã đưa tân ngữ lên làm chủ đề bằng は), nên người thực hiện Hieuさん vẫn đi với trợ từ「に」."
    },
    {
      id: "jp48-q10",
      q: "Câu 10: Cách đọc đúng của các chữ Hán trong câu「母の声を 聞いて 安心しました」là gì?",
      options: [
        "A. おと ／ やすこころ",
        "B. こえ ／ あんしん",
        "C. かお ／ あんしん",
        "D. かお ／ やすこころ"
      ],
      correct: 1,
      explain: "「声」(THANH — giọng nói của mẹ) đọc là「こえ」, và「安心」(AN TÂM) đọc là「あんしん」."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 49,
  phaseId: "jp4_p5",
  title: "Bài 49: Kính Ngữ (1) — Tôn Kính Ngữ (尊敬語) & Lời mời kính cẩn お/ご～ください",
  summary: "① Khái quát Kính ngữ (ウチ・ソト) & Tôn kính ngữ dạng Bị động V(ら)れます • ② お + V(ます) + になります • ③ Bảng Động từ Tôn kính ngữ đặc biệt (いらっしゃる・召し上がる・おっしゃる・ご覧になる・なさる・くださる・ご存知です) • ④ お/ご～ください • ⑤ お + V(ます) + ですか & ～まして",
  videos: [
    "02. Ngữ pháp - Google Drive.mp4",
    "04. Đọc hiểu - Google Drive.mp4",
    "05. Nghe hiểu - Google Drive.mp4",
    "chữ hán.mp4"
  ],
  vocab: [
    { id: "jp49-v1", kana: "いらっしゃいます", kanji: "", romaji: "irasshaimasu", hanViet: "", meaning: "Đi, đến, ở (tôn kính ngữ của 行きます・来ます・います)", group: "1. Động từ Tôn kính ngữ đặc biệt (尊敬語)" },
    { id: "jp49-v2", kana: "めしあがります", kanji: "召し上がります", romaji: "meshiagarimasu", hanViet: "TRIỆU THƯỢNG", meaning: "Ăn, uống, dùng bữa (tôn kính ngữ của 食べます・飲みます)", group: "1. Động từ Tôn kính ngữ đặc biệt (尊敬語)" },
    { id: "jp49-v3", kana: "おっしゃいます", kanji: "", romaji: "osshaimasu", hanViet: "", meaning: "Nói, bảo (tôn kính ngữ của 言います)", group: "1. Động từ Tôn kính ngữ đặc biệt (尊敬語)" },
    { id: "jp49-v4", kana: "なさいます", kanji: "", romaji: "nasaimasu", hanViet: "", meaning: "Làm (tôn kính ngữ của します)", group: "1. Động từ Tôn kính ngữ đặc biệt (尊敬語)" },
    { id: "jp49-v5", kana: "ごらんになります", kanji: "ご覧になります", romaji: "goran ni narimasu", hanViet: "LÃM", meaning: "Xem, nhìn (tôn kính ngữ của 見ます)", group: "1. Động từ Tôn kính ngữ đặc biệt (尊敬語)" },
    { id: "jp49-v6", kana: "ごぞんじです", kanji: "ご存知です", romaji: "gozonji desu", hanViet: "TỒN TRI", meaning: "Biết (tôn kính ngữ của 知っています)", group: "1. Động từ Tôn kính ngữ đặc biệt (尊敬語)" },
    { id: "jp49-v7", kana: "くださいます", kanji: "下さいます", romaji: "kudasaimasu", hanViet: "HẠ", meaning: "Cho, tặng tôi/người nhà tôi (tôn kính ngữ của くれます)", group: "1. Động từ Tôn kính ngữ đặc biệt (尊敬語)" },
    { id: "jp49-v8", kana: "おやすみになります", kanji: "お休みになります", romaji: "oyasumi ni narimasu", hanViet: "HƯU", meaning: "Đi ngủ, nghỉ ngơi (tôn kính ngữ của 寝ます)", group: "1. Động từ Tôn kính ngữ đặc biệt (尊敬語)" },
    { id: "jp49-v9", kana: "おめしになります", kanji: "お召しになります", romaji: "omeshi ni narimasu", hanViet: "TRIỆU", meaning: "Mặc (tôn kính ngữ của 着ます)", group: "1. Động từ Tôn kính ngữ đặc biệt (尊敬語)" },
    { id: "jp49-v10", kana: "なくなります", kanji: "亡くなります", romaji: "nakunarimasu", hanViet: "VONG", meaning: "Qua đời, mất (cách nói trang trọng của 死にます)", group: "1. Động từ Tôn kính ngữ đặc biệt (尊敬語)" },

    { id: "jp49-v11", kana: "りようします", kanji: "利用します", romaji: "riyou shimasu", hanViet: "LỢI DỤNG", meaning: "Sử dụng, tận dụng", group: "2. Động từ thông dụng & Công việc" },
    { id: "jp49-v12", kana: "つとめます", kanji: "勤めます", romaji: "tsutomemasu", hanViet: "CẦN", meaning: "Làm việc cho, công tác tại [công ty に～]", group: "2. Động từ thông dụng & Công việc" },
    { id: "jp49-v13", kana: "かけます", kanji: "掛けます", romaji: "kakemasu", hanViet: "QUẢI", meaning: "Ngồi xuống [ghế: いすに～]", group: "2. Động từ thông dụng & Công việc" },
    { id: "jp49-v14", kana: "すごします", kanji: "過ごします", romaji: "sugoshimasu", hanViet: "QUÁ", meaning: "Trải qua, sống qua (thời gian, kỳ nghỉ)", group: "2. Động từ thông dụng & Công việc" },
    { id: "jp49-v15", kana: "だします", kanji: "出します", romaji: "dashimasu", hanViet: "XUẤT", meaning: "Bị sốt [熱を～]; gửi (thư); xuất bản (sách)", group: "2. Động từ thông dụng & Công việc" },
    { id: "jp49-v16", kana: "あいさつします", kanji: "挨拶します", romaji: "aisatsu shimasu", hanViet: "AI TRÁP", meaning: "Chào hỏi, phát biểu chào mừng", group: "2. Động từ thông dụng & Công việc" },
    { id: "jp49-v17", kana: "たいしょくします", kanji: "退職します", romaji: "taishoku shimasu", hanViet: "THOÁI CHỨC", meaning: "Nghỉ hưu, thôi việc", group: "2. Động từ thông dụng & Công việc" },
    { id: "jp49-v18", kana: "けんとうします", kanji: "検討します", romaji: "kentou shimasu", hanViet: "KIỂM THẢO", meaning: "Xem xét, cân nhắc kỹ", group: "2. Động từ thông dụng & Công việc" },
    { id: "jp49-v19", kana: "きょうりょくします", kanji: "協力します", romaji: "kyouryoku shimasu", hanViet: "HIỆP LỰC", meaning: "Hợp tác, hỗ trợ", group: "2. Động từ thông dụng & Công việc" },

    { id: "jp49-v20", kana: "けいご", kanji: "敬語", romaji: "keigo", hanViet: "KÍNH NGỮ", meaning: "Kính ngữ tiếng Nhật", group: "3. Danh từ Xã hội, Địa điểm & Hành chính" },
    { id: "jp49-v21", kana: "そんけいご", kanji: "尊敬語", romaji: "sonkeigo", hanViet: "TÔN KÍNH NGỮ", meaning: "Tôn kính ngữ", group: "3. Danh từ Xã hội, Địa điểm & Hành chính" },
    { id: "jp49-v22", kana: "はいざら", kanji: "灰皿", romaji: "haizara", hanViet: "HÔI MÃNH", meaning: "Cái gạt tàn thuốc lá", group: "3. Danh từ Xã hội, Địa điểm & Hành chính" },
    { id: "jp49-v23", kana: "りょかん", kanji: "旅館", romaji: "ryokan", hanViet: "LỮ QUÁN", meaning: "Lữ quán, nhà trọ truyền thống kiểu Nhật", group: "3. Danh từ Xã hội, Địa điểm & Hành chính" },
    { id: "jp49-v24", kana: "かいじょう", kanji: "会場", romaji: "kaijou", hanViet: "HỘI TRƯỜNG", meaning: "Hội trường, địa điểm tổ chức sự kiện", group: "3. Danh từ Xã hội, Địa điểm & Hành chính" },
    { id: "jp49-v25", kana: "バスてい", kanji: "バス停", romaji: "basutei", hanViet: "ĐÌNH", meaning: "Trạm dừng xe buýt", group: "3. Danh từ Xã hội, Địa điểm & Hành chính" },
    { id: "jp49-v26", kana: "ぼうえき", kanji: "貿易", romaji: "boueki", hanViet: "MẬU DỊCH", meaning: "Thương mại quốc tế, ngoại thương", group: "3. Danh từ Xã hội, Địa điểm & Hành chính" },
    { id: "jp49-v27", kana: "おたく", kanji: "お宅", romaji: "otaku", hanViet: "TRẠCH", meaning: "Nhà, gia đình (của người khác — tôn kính)", group: "3. Danh từ Xã hội, Địa điểm & Hành chính" },
    { id: "jp49-v28", kana: "おくさま", kanji: "奥様", romaji: "okusama", hanViet: "ÁO DẠNG", meaning: "Phu nhân, vợ (tôn kính cao của 奥さん)", group: "3. Danh từ Xã hội, Địa điểm & Hành chính" },
    { id: "jp49-v29", kana: "～さま", kanji: "～様", romaji: "-sama", hanViet: "DẠNG", meaning: "Ngài, vị, quý khách ~ (tôn kính của ～さん)", group: "3. Danh từ Xã hội, Địa điểm & Hành chính" },
    { id: "jp49-v30", kana: "しやくしょ", kanji: "市役所", romaji: "shiyakusho", hanViet: "THỊ DỊCH SỞ", meaning: "Ủy ban thành phố, tòa thị chính", group: "3. Danh từ Xã hội, Địa điểm & Hành chính" },
    { id: "jp49-v31", kana: "とかい", kanji: "都会", romaji: "tokai", hanViet: "ĐÔ HỘI", meaning: "Đô thị, thành phố lớn", group: "3. Danh từ Xã hội, Địa điểm & Hành chính" },

    { id: "jp49-v32", kana: "たまに", kanji: "", romaji: "tamani", hanViet: "", meaning: "Thỉnh thoảng, đôi khi", group: "4. Phó từ, Giao tiếp & Đọc hiểu (人生)" },
    { id: "jp49-v33", kana: "ちっとも", kanji: "", romaji: "chittomo", hanViet: "", meaning: "Chút nào cũng không (đi với phủ định)", group: "4. Phó từ, Giao tiếp & Đọc hiểu (人生)" },
    { id: "jp49-v34", kana: "えんりょなく", kanji: "遠慮なく", romaji: "enryo naku", hanViet: "VIỄN LỰ", meaning: "Đừng ngại ngần, cứ tự nhiên không khách sáo", group: "4. Phó từ, Giao tiếp & Đọc hiểu (人生)" },
    { id: "jp49-v35", kana: "かえりに", kanji: "帰りに", romaji: "kaeri ni", hanViet: "QUY", meaning: "Trên đường về, lúc về", group: "4. Phó từ, Giao tiếp & Đọc hiểu (人生)" },
    { id: "jp49-v36", kana: "よろしくおつたえください", kanji: "よろしくお伝えください", romaji: "yoroshiku otsutae kudasai", hanViet: "TRUYỀN", meaning: "Xin gửi lời hỏi thăm của tôi tới ~", group: "4. Phó từ, Giao tiếp & Đọc hiểu (人生)" },
    { id: "jp49-v37", kana: "しつれいいたします", kanji: "失礼いたします", romaji: "shitsurei itashimasu", hanViet: "THẤT LỄ", meaning: "Tôi xin phép (vào phòng / cáo từ — lịch sự hơn 失礼します)", group: "4. Phó từ, Giao tiếp & Đọc hiểu (人生)" },
    { id: "jp49-v38", kana: "しんろうしんぷ", kanji: "新郎新婦", romaji: "shinrou shinpu", hanViet: "TÂN LANG TÂN PHỤ", meaning: "Cô dâu chú rể", group: "4. Phó từ, Giao tiếp & Đọc hiểu (人生)" },
    { id: "jp49-v39", kana: "しゅうねん", kanji: "周年", romaji: "shuunen", hanViet: "CHU NIÊN", meaning: "Kỷ niệm ~ năm (ví dụ: 50周年 = kỷ niệm 50 năm)", group: "4. Phó từ, Giao tiếp & Đọc hiểu (人生)" },
    { id: "jp49-v40", kana: "かんぱい", kanji: "乾杯", romaji: "kanpai", hanViet: "CAN BÔI", meaning: "Cạn ly! Chúc mừng!", group: "4. Phó từ, Giao tiếp & Đọc hiểu (人生)" }
  ],
  grammar: [
    {
      id: "jp49-g1",
      pattern: "尊敬語 (Tôn kính ngữ) & Dạng Bị động V(ら)れます",
      title: "1. Tôn kính ngữ bằng Thể Bị động (Vられます) & Nguyên tắc ウチ・ソト",
      explain: "Tôn kính ngữ (尊敬語) dùng để nâng cao hành động, trạng thái, đồ vật của người trên hoặc người ngoài nhóm (ソト) nhằm bày tỏ lòng kính trọng. Cách đơn giản và phổ biến đầu tiên là chia động từ sang Thể Bị động (受身形 — Bài 37), giữ nguyên toàn bộ trợ từ trong câu gốc.",
      notes: [
        "Tuyệt đối KHÔNG dùng tôn kính ngữ cho bản thân mình hoặc người trong nhóm của mình (ウチ: gia đình mình, cấp trên trong công ty mình khi nói với đối tác ngoài công ty).",
        "Động từ trạng thái「います」và động từ khả năng (見えます、聞こえます、わかります、できます) không dùng dạng bị động làm tôn kính ngữ."
      ],
      examples: [
        { jp: "ズン校長は もう お宅へ 帰られましたか。", reading: "ズンこうちょうは もう おたくへ かえられましたか。", romaji: "Zun-kouchou wa mou otaku e kaeraremashita ka.", vi: "Thầy hiệu trưởng Dũng đã về nhà chưa ạ?" },
        { jp: "中村さんは 7時に 来られます。", reading: "なかむらさんは しちじに こられます。", romaji: "Nakamura-san wa shichiji ni koraremasu.", vi: "Ngài Nakamura sẽ đến lúc 7 giờ." },
        { jp: "部長の 奥様は ご一緒に 行かれます。", reading: "ぶちょうの おくさまは ごいっしょに いかれます。", romaji: "Buchou no okusama wa goissho ni ikaremasu.", vi: "Phu nhân của trưởng phòng cũng sẽ đi cùng." }
      ]
    },
    {
      id: "jp49-g2",
      pattern: "お + V(bỏ ます) + に なります",
      title: "2. Mẫu Tôn kính ngữ chuẩn mực: お + V(ます) + になります",
      explain: "Đặt「お」trước gốc thể ます của động từ và thêm「になります」để thể hiện mức độ tôn kính cao hơn dạng bị động.",
      notes: [
        "Không dùng cho động từ có gốc ます chỉ gồm 1 âm tiết (見ます、寝ます、います、着ます、出ます) và động từ Nhóm III (します、来ます).",
        "Với động từ ghép Hán tự Nhóm III (N + します), dùng「ご + N + になります」hoặc「N + なさいます」(ví dụ: ご出発になります / 出発なさいます, KHÔNG nói お出張しになります).",
        "Nếu động từ đã có Tôn kính ngữ đặc biệt (như 食べる → 召し上がる) thì ưu tiên dùng dạng đặc biệt."
      ],
      examples: [
        { jp: "社長は もう お帰りに なりましたか。", reading: "しゃちょうは もう おかえりに なりましたか。", romaji: "Shachou wa mou okaeri ni narimashita ka.", vi: "Giám đốc đã ra về rồi phải không ạ?" },
        { jp: "もう、あの本を お読みに なりましたか。", reading: "もう、あのほんを およみに なりましたか。", romaji: "Mou, ano hon o oyomi ni narimashita ka.", vi: "Thầy/Ngài đã đọc cuốn sách kia chưa ạ?" },
        { jp: "宝田部長は 世界中の 支店に お勤めに なりました。", reading: "たからだぶちょうは せかいじゅうの してんに おつとめに なりました。", romaji: "Takarada-buchou wa sekaijuu no shiten ni otsutome ni narimashita.", vi: "Trưởng phòng Takarada đã từng công tác tại các chi nhánh trên khắp thế giới." }
      ]
    },
    {
      id: "jp49-g3",
      pattern: "いらっしゃいます・召し上がります・おっしゃいます・ご覧になります・なさいます・くださいます・ご存知です",
      title: "3. Bảng Động từ Tôn kính ngữ Đặc biệt (cần thuộc lòng)",
      explain: "Một nhóm động từ thông dụng nhất có từ tôn kính đặc biệt riêng (mức độ trang trọng ngang với おVになります): 行く／来る／いる → いらっしゃいます (Vていらっしゃいます); 食べる／飲む → 召し上がります; 言う → おっしゃいます; 見る → ご覧になります; する → なさいます; 寝る → お休みになります; くれる → くださいます; 知っている → ご存知です.",
      notes: [
        "5 động từ đuôi ～る đặc biệt (いらっしゃる、おっしゃる、なさる、くださる、ござる) khi chia sang ます bỏ る thêm「います」(いらっしゃいます、なさいます — KHÔNG nói なさります), nhưng chia thể て/た/ない vẫn theo nhóm I (なさって、なさった、なさらない).",
        "Khi hỏi người trên, tránh hỏi trực tiếp mong muốn「～たいですか」hay năng lực「～できますか」(ví dụ: đổi 運転できますか → 運転なさいますか)."
      ],
      examples: [
        { jp: "社長は 毎朝、何時に 会社に いらっしゃいますか。", reading: "しゃちょうは まいあさ、なんじに かいしゃに いらっしゃいますか。", romaji: "Shachou wa maiasa, nanji ni kaisha ni irasshaimasu ka.", vi: "Mỗi sáng Giám đốc đến công ty lúc mấy giờ ạ?" },
        { jp: "お子さんの お名前は 何と おっしゃいますか。", reading: "おこさんの おなまえは なんと おっしゃいますか。", romaji: "Okosan no onamae wa nan to osshaimasu ka.", vi: "Cháu nhà anh/chị tên là gì thế ạ?" },
        { jp: "あの留学生の 名前を ご存知ですか。— いいえ、知りません。", reading: "あのりゅうがくせいの なまえを ごぞんじですか。— いいえ、しりません。", romaji: "Ano ryuugakusei no namae o gozonji desu ka. — Iie, shirimasen.", vi: "Thầy có biết tên bạn du học sinh kia không ạ? — Không, tôi không biết." }
      ]
    },
    {
      id: "jp49-g4",
      pattern: "お + V(bỏ ます) + ください ／ ご + N(サ変) + ください",
      title: "4. Lời mời & Đề nghị kính cẩn: お / ご ～ください",
      explain: "Cách nói trang trọng, lịch sự hơn「Vてください」khi mời hoặc hướng dẫn khách hàng, cấp trên thực hiện một việc gì đó.",
      notes: [
        "Động từ Nhóm I & II dùng tiền tố「お + V(ます) + ください」(お掛けください、お入りください、お待ちください).",
        "Động từ Hán tự Nhóm III dùng tiền tố「ご + N + ください」(ご連絡ください、ご検討ください、ご協力ください、ご注意ください)."
      ],
      examples: [
        { jp: "どうぞ、こちらの いすに お掛け ください。", reading: "どうぞ、こちらの いすに おかけ ください。", romaji: "Douzo, kochira no isu ni okake kudasai.", vi: "Xin mời ngài ngồi vào chiếc ghế phía bên này ạ." },
        { jp: "申し訳 ありませんが、少々 お待ち ください。", reading: "もうしわけ ありませんが、しょうしょう おまち ください。", romaji: "Moushiwake arimasen ga, shoushou omachi kudasai.", vi: "Thành thật xin lỗi, xin quý khách vui lòng chờ trong giây lát." },
        { jp: "また 何か ご質問が ありましたら、ご連絡 ください。", reading: "また なにか ごしつもんが ありましたら、ごれんらく ください。", romaji: "Mata nanika goshitsumon ga arimashitara, gorenraku kudasai.", vi: "Nếu có bất kỳ câu hỏi nào thêm, xin quý vị vui lòng liên lạc." }
      ]
    },
    {
      id: "jp49-g5",
      pattern: "お + V(bỏ ます) + ですか ／ ご + N + を / の + ...",
      title: "5. Hỏi trạng thái tôn kính「お + V(ます) + ですか」& Đồng bộ tiền tố お・ご",
      explain: "Một số động từ trạng thái như 持っている、考えている có thể rút gọn trang trọng thành「お持ちですか」(Ngài có mang theo không?)、「お考えですか」(Ngài đang dự tính sao?). Đồng thời, các danh từ/tính từ liên quan đến đối phương cũng cần thêm「お」(từ thuần Nhật) hoặc「ご」(từ Hán Nhật) để đồng bộ mức độ kính ngữ trong cả câu.",
      notes: [
        "Ví dụ tiền tố「お」: お名前、お宅、お元気、お忙しい、お仕事、お国.",
        "Ví dụ tiền tố「ご」: ご家族、ご住所、ご都合、ご趣味、ご意見、ご一緒、ご結婚."
      ],
      examples: [
        { jp: "ご家族の みなさんは お元気ですか。", reading: "ごかぞくの みなさんは おげんきですか。", romaji: "Gokazoku no minasan wa ogenki desu ka.", vi: "Mọi người trong gia đình ngài đều mạnh khỏe chứ ạ?" },
        { jp: "ポイントカードは お持ちですか。", reading: "ポイントカードは おもちですか。", romaji: "Pointo kaado wa omochi desu ka.", vi: "Quý khách có mang theo thẻ tích điểm không ạ?" }
      ]
    },
    {
      id: "jp49-g6",
      pattern: "V(ます) → Vまして",
      title: "6. Cách nối mệnh đề trang trọng: ～まして",
      explain: "Trong các đoạn hội thoại hoặc bài phát biểu dùng kính ngữ, người Nhật thường đổi hình thức nối câu「Vて」sang「V(bỏ ます) + まして」(hoặc「～でございまして」) để giữ giọng điệu trang trọng, thống nhất từ đầu đến cuối câu.",
      notes: [
        "Thường dùng khi giải thích lý do hoặc kể lại chuỗi sự việc với thầy cô, cấp trên, khách hàng."
      ],
      examples: [
        { jp: "ハイは ゆうべ 熱を 出しまして、今朝も まだ 下がらないんです。", reading: "ハイは ゆうべ ねつを だしまして、けさも まだ さがらないんです。", romaji: "Hai wa yuube netsu o dashimashite, kesa mo mada sagaranai n desu.", vi: "Cháu Hải bị sốt từ tối hôm qua, đến sáng nay vẫn chưa hạ sốt thưa thầy." },
        { jp: "きのうから 都合が 悪くなりまして、今日の 会議に 出席できません。", reading: "きのうから つごうが わるくなりまして、きょうの かいぎに しゅっせきできません。", romaji: "Kinou kara tsugou ga waruku narimashite, kyou no kaigi ni shusseki dekimasen.", vi: "Từ hôm qua tôi có việc bất tiện đột xuất nên không thể tham dự cuộc họp hôm nay ạ." }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 49: Bài phát biểu cuộc đời — Tiệc chia tay Trưởng phòng Takarada (人生)",
    context: "Trích đoạn phát biểu trang trọng dùng Tôn kính ngữ chúc mừng Trưởng phòng Takarada nghỉ hưu sau 25 năm cống hiến để theo đuổi đam mê viết sách.",
    contextVi: "Trích đoạn phát biểu trang trọng dùng Tôn kính ngữ chúc mừng Trưởng phòng Takarada nghỉ hưu sau 25 năm cống hiến để theo đuổi đam mê viết sách.",
    lines: [
      {
        speaker: "司会者",
        jp: "皆様、どうぞ お席に お掛け ください。ただ今から、宝田部長の 送別会を 始めます。",
        reading: "みなさま、どうぞ おせきに おかけ ください。ただいまから、たからだぶちょうの そうべつかいを はじめます。",
        romaji: "Minasama, douzo oseki ni okake kudasai. Tadaima kara, Takarada-buchou no soubetsukai o hajimemasu.",
        vi: "Xin mời quý vị vui lòng ngồi vào chỗ ạ. Ngay bây giờ, chúng ta sẽ bắt đầu buổi tiệc chia tay Trưởng phòng Takarada."
      },
      {
        speaker: "社長",
        jp: "宝田部長は 今日 退職なさいます。アップル銀行に 入られてから 25年、世界中の 支店に お勤めに なりました。",
        reading: "たからだぶちょうは きょう たいしょくなさいます。アップルぎんこうに はいられてから にじゅうごねん、せかいじゅうの してんに おつとめに なりました。",
        romaji: "Takarada-buchou wa kyou taishoku nasaimasu. Appuru Ginkou ni hairarete kara nijuugonen, sekaijuu no shiten ni otsutome ni narimashita.",
        vi: "Trưởng phòng Takarada hôm nay sẽ chính thức nghỉ việc. Kể từ khi vào Ngân hàng Apple suốt 25 năm qua, ông đã công tác tại các chi nhánh trên khắp thế giới."
      },
      {
        speaker: "社長",
        jp: "働きながら お考えに なったことを お書きに なり、すばらしい ご本も 出されましたね。",
        reading: "はたらきながら おかんがえに なったことを おかきに なり、すばらしい ごほんも だされましたね。",
        romaji: "Hatarakinagara okangae ni natta koto o okaki ni nari, subarashii gohon mo dasaremashita ne.",
        vi: "Vừa làm việc ông vừa viết lại những suy ngẫm của mình và đã xuất bản một cuốn sách tuyệt vời."
      },
      {
        speaker: "司会者",
        jp: "デザイナーで いらっしゃる 奥様の 花子様も、部長の ご決心に 賛成なさって いる そうです。",
        reading: "デザイナーで いらっしゃる おくさまの はなこさまも、ぶちょうの ごけっしんに さんせいなさって いる そうです。",
        romaji: "Dezainaa de irassharu okusama no Hanako-sama mo, buchou no gokesshin ni sansei nasatte iru sou desu.",
        vi: "Nghe nói phu nhân Hanako — vốn là một nhà thiết kế — cũng hoàn toàn tán thành với quyết định của Trưởng phòng."
      },
      {
        speaker: "社長",
        jp: "これからも ご健康に 気を 付けて、お二人で 楽しい 人生を お過ごし ください。乾杯！",
        reading: "これからも ごけんこうに きを つけて、おふたりで たのしい じんせいを おすごし ください。かんぱい！",
        romaji: "Kore kara mo gokenkou ni ki o tsukete, ofutari de tanoshii jinsei o osugoshi kudasai. Kanpai!",
        vi: "Từ nay về sau xin ông tiếp tục giữ gìn sức khỏe và cùng phu nhân tận hưởng cuộc sống thật vui vẻ. Cạn ly!"
      },
      {
        speaker: "宝田部長",
        jp: "温かい お言葉を くださり、本当に ありがとう ございます。皆様も どうぞ お元気で！",
        reading: "あたたかい おことばを くださり、ほんとうに ありがとう ございます。みなさまも どうぞ おげんきで！",
        romaji: "Atatakai okotoba o kudasari, hontou ni arigatou gozaimasu. Minasama mo douzo ogenki de!",
        vi: "Cảm ơn ngài đã dành tặng những lời chúc ấm áp. Kính chúc tất cả mọi người luôn dồi dào sức khỏe!"
      }
    ]
  },
  drills: [
    {
      id: "jp49-d1",
      viPrompt: "Mỗi sáng Giám đốc đến công ty lúc mấy giờ ạ? (いらっしゃいますか)",
      hint: "しゃちょうはまいあさ、なんじにかいしゃに + いらっしゃいますか",
      jpAnswer: "社長は毎朝、何時に会社にいらっしゃいますか。",
      readingAnswer: "しゃちょうはまいあさ、なんじにかいしゃにいらっしゃいますか。",
      romajiAnswer: "Shachou wa maiasa, nanji ni kaisha ni irasshaimasu ka.",
      acceptedAnswers: [
        "社長は毎朝、何時に会社にいらっしゃいますか",
        "社長は毎朝何時に会社にいらっしゃいますか",
        "社長は毎朝、何時に会社へいらっしゃいますか",
        "しゃちょうはまいあさ、なんじにかいしゃにいらっしゃいますか",
        "shachou wa maiasa, nanji ni kaisha ni irasshaimasu ka"
      ],
      explain: "Tôn kính ngữ đặc biệt của「来ます / 行きます / います」là「いらっしゃいます」."
    },
    {
      id: "jp49-d2",
      viPrompt: "Thầy/Ngài đã đọc cuốn sách kia chưa ạ? (お読みになりましたか)",
      hint: "もうあのほんを + お + V(ます) + になりましたか",
      jpAnswer: "もうあの本をお読みになりましたか。",
      readingAnswer: "もうあのほんをおよみになりましたか。",
      romajiAnswer: "Mou ano hon o oyomi ni narimashita ka.",
      acceptedAnswers: [
        "もうあの本をお読みになりましたか",
        "もう、あの本をお読みになりましたか",
        "もうあのほんをおよみになりましたか",
        "mou ano hon o oyomi ni narimashita ka"
      ],
      explain: "Áp dụng công thức tôn kính ngữ「お + V(bỏ ます) + になります」với động từ 読みます → お読みになりましたか."
    },
    {
      id: "jp49-d3",
      viPrompt: "Tổ trưởng ơi, mỗi tối anh đi ngủ lúc khoảng mấy giờ ạ? (お休みになりますか)",
      hint: "かちょう、まいばん、なんじごろ + おやすみになりますか",
      jpAnswer: "課長、毎晩、何時ごろお休みになりますか。",
      readingAnswer: "かちょう、まいばん、なんじごろおやすみになりますか。",
      romajiAnswer: "Kachou, maiban, nanji goro oyasumi ni narimasu ka.",
      acceptedAnswers: [
        "課長、毎晩、何時ごろお休みになりますか",
        "課長、毎晩何時ごろお休みになりますか",
        "かちょう、まいばん、なんじごろおやすみになりますか",
        "kachou, maiban, nanji goro oyasumi ni narimasu ka"
      ],
      explain: "「寝ます」chỉ có 1 âm tiết trước ます nên không nói お寝になります mà dùng tôn kính ngữ đặc biệt「お休みになります」."
    },
    {
      id: "jp49-d4",
      viPrompt: "Xin mời ngồi vào chiếc ghế đó ạ. (お掛けください)",
      hint: "どうぞそのいすに + お + かけ + ください",
      jpAnswer: "どうぞそのいすにお掛けください。",
      readingAnswer: "どうぞそのいすにおかけください。",
      romajiAnswer: "Douzo sono isu ni okake kudasai.",
      acceptedAnswers: [
        "どうぞそのいすにお掛けください",
        "どうぞ、そのいすにお掛けください",
        "どうぞそのいすにおかけください",
        "どうぞ、そのいすにおかけください",
        "douzo sono isu ni okake kudasai"
      ],
      explain: "Mẫu mời khách kính cẩn「お + V(bỏ ます) + ください」với「いすに掛けます」→「お掛けください」."
    },
    {
      id: "jp49-d5",
      viPrompt: "Anh/Chị có biết tên của bạn du học sinh kia không ạ? (ご存知ですか)",
      hint: "あのりゅうがくせいのなまえを + ごぞんじですか",
      jpAnswer: "あの留学生の名前をご存知ですか。",
      readingAnswer: "あのりゅうがくせいのなまえをごぞんじですか。",
      romajiAnswer: "Ano ryuugakusei no namae o gozonji desu ka.",
      acceptedAnswers: [
        "あの留学生の名前をご存知ですか",
        "あのりゅうがくせいのなまえをごぞんじですか",
        "ano ryuugakusei no namae o gozonji desu ka"
      ],
      explain: "Tôn kính ngữ đặc biệt của「知っていますか」khi hỏi người khác là「ご存知ですか」."
    }
  ],
  quiz: [
    {
      id: "jp49-q1",
      q: "Câu 1: 社長は 毎朝、何時に 会社に（ ＿ ）。",
      options: [
        "A. めしあがりますか",
        "B. おっしゃいますか",
        "C. いらっしゃいますか",
        "D. 帰られますか"
      ],
      correct: 2,
      explain: "Hỏi giám đốc mỗi sáng đến công ty lúc mấy giờ → dùng tôn kính ngữ của 来ます/行きます là「いらっしゃいますか」."
    },
    {
      id: "jp49-q2",
      q: "Câu 2: もう、あの本を（ ＿ ）。",
      options: [
        "A. おっしゃいますか",
        "B. おいでになりましたか",
        "C. いらっしゃいますか",
        "D. お読みになりましたか"
      ],
      correct: 3,
      explain: "Tôn kính ngữ của「読みましたか」theo mẫu おVになります là「お読みになりましたか」."
    },
    {
      id: "jp49-q3",
      q: "Câu 3: 課長、毎晩、何時ごろ（ ＿ ）。",
      options: [
        "A. お寝になりますか",
        "B. 休みますか",
        "C. お休みになりますか",
        "D. 寝ますか"
      ],
      correct: 2,
      explain: "Tôn kính ngữ đặc biệt của「寝ます」(đi ngủ) là「お休みになります」(không tồn tại お寝になります)."
    },
    {
      id: "jp49-q4",
      q: "Câu 4: ズン校長は もう、お宅へ（ ＿ ）。",
      options: [
        "A. 帰れましたか",
        "B. 帰られましたか",
        "C. 帰りませんか",
        "D. 帰らせましたか"
      ],
      correct: 1,
      explain: "「帰ります」(nhóm I) chia sang dạng bị động làm tôn kính ngữ là「帰られましたか」(帰れました là thể khả năng)."
    },
    {
      id: "jp49-q5",
      q: "Câu 5: A: 社長、もう 昼ごはんは（ ＿ ）か。 — B: ええ、もう 食べました。",
      options: [
        "A. 召し下がりました",
        "B. 食べました",
        "C. 召し上がりました",
        "D. 食べさせました"
      ],
      correct: 2,
      explain: "Tôn kính ngữ đặc biệt của「食べます / 飲みます」là「召し上がります」→ quá khứ「召し上がりました」."
    },
    {
      id: "jp49-q6",
      q: "Câu 6: A: だれが この時計を くれたんですか。 — B: Minh先生の お母様が（ ＿ ）んです。",
      options: ["A. いただいた", "B. くださった", "C. くださって", "D. いただく"],
      correct: 1,
      explain: "Chủ ngữ là「Minh先生のお母様が」(mẹ của thầy Minh cho tôi) → dùng tôn kính ngữ của くれた là「くださった」(thể thông thường trước んです)."
    },
    {
      id: "jp49-q7",
      q: "Câu 7: A: 社長、テニスを なさいますか。 — B: ええ、毎週（ ＿ ）よ。",
      options: ["A. なさいます", "B. されます", "C. します", "D. させます"],
      correct: 2,
      explain: "Giám đốc (B) đang nói về hành động của CHÍNH MÌNH nên tuyệt đối không dùng tôn kính ngữ cho bản thân → trả lời bằng「します」."
    },
    {
      id: "jp49-q8",
      q: "Câu 8: わたしは ITの 会社（ ＿ ）勤めて います。",
      options: ["A. に", "B. で", "C. が", "D. を"],
      correct: 0,
      explain: "Động từ「勤めます」(làm việc, đầu quân cho tổ chức/công ty nào) đi với trợ từ「に」: 会社に勤めています."
    },
    {
      id: "jp49-q9",
      q: "Câu 9: A: あの留学生の 名前を（ ＿ ）。 — B: いいえ、知りません。",
      options: [
        "A. ご存知ですか",
        "B. 存じませんか",
        "C. 存じますか",
        "D. 存じましたか"
      ],
      correct: 0,
      explain: "Khi hỏi người nghe 'Anh/Chị có biết ~ không?' phải dùng Tôn kính ngữ「ご存知ですか」(存じます là khiêm nhường ngữ chỉ dùng cho mình)."
    },
    {
      id: "jp49-q10",
      q: "Câu 10: Cách đọc đúng của từ gạch chân trong câu「都合の いい日を 教えて いただけませんか」là gì?",
      options: ["A. つごう", "B. つうご", "C. つご", "D. つうごう"],
      correct: 0,
      explain: "「都合」(ĐÔ HỢP — sự thuận tiện, sắp xếp thời gian) đọc là「つごう」."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 50,
  phaseId: "jp4_p5",
  title: "Bài 50: Kính Ngữ (2) — Khiêm Nhường Ngữ (謙譲語) & Thể Lịch Sự Trang Trọng (丁寧語)",
  summary: "① お + V(ます) + します / いたします • ② ご + N(サ変) + します / いたします • ③ Bảng Động từ Khiêm nhường đặc biệt (参ります・伺います・おります・申します・いたします・拝見します・いただきます・存じております・お目にかかります) • ④ Điều kiện dùng Khiêm nhường ngữ • ⑤ Thể lịch sự ございます・でございます・よろしいでしょうか",
  videos: [
    "02. Ngữ pháp - Google Drive.mp4",
    "04. Đọc hiểu - Google Drive.mp4",
    "05. Nghe hiểu - Google Drive.mp4",
    "chữ hán.mp4"
  ],
  vocab: [
    { id: "jp50-v1", kana: "まいります", kanji: "参ります", romaji: "mairimasu", hanViet: "THAM", meaning: "Đi, đến (khiêm nhường ngữ / lịch sự trang trọng của 行きます・来ます)", group: "1. Động từ Khiêm nhường ngữ & Lịch sự đặc biệt" },
    { id: "jp50-v2", kana: "おります", kanji: "", romaji: "orimasu", hanViet: "", meaning: "Ở, đang ~ (khiêm nhường / lịch sự trang trọng của います・Vています)", group: "1. Động từ Khiêm nhường ngữ & Lịch sự đặc biệt" },
    { id: "jp50-v3", kana: "いただきます", kanji: "頂きます", romaji: "itadakimasu", hanViet: "ĐỈNH", meaning: "Ăn, uống, nhận (khiêm nhường ngữ của 食べます・飲みます・もらいます)", group: "1. Động từ Khiêm nhường ngữ & Lịch sự đặc biệt" },
    { id: "jp50-v4", kana: "もうします", kanji: "申します", romaji: "moushimasu", hanViet: "THÂN", meaning: "Nói, xưng tên là (khiêm nhường ngữ của 言います)", group: "1. Động từ Khiêm nhường ngữ & Lịch sự đặc biệt" },
    { id: "jp50-v5", kana: "いたします", kanji: "致します", romaji: "itashimasu", hanViet: "TRÍ", meaning: "Làm (khiêm nhường ngữ của します)", group: "1. Động từ Khiêm nhường ngữ & Lịch sự đặc biệt" },
    { id: "jp50-v6", kana: "はいけんします", kanji: "拝見します", romaji: "haiken shimasu", hanViet: "BÁI KIẾN", meaning: "Xem, đọc (khiêm nhường ngữ của 見ます)", group: "1. Động từ Khiêm nhường ngữ & Lịch sự đặc biệt" },
    { id: "jp50-v7", kana: "ぞんじます", kanji: "存じます", romaji: "zonjimasu", hanViet: "TỒN", meaning: "Biết (khiêm nhường của 知ります: 存じております / 存じません)", group: "1. Động từ Khiêm nhường ngữ & Lịch sự đặc biệt" },
    { id: "jp50-v8", kana: "うかがいます", kanji: "伺います", romaji: "ukagaimasu", hanViet: "TỰ", meaning: "Hỏi, nghe, đến thăm (khiêm nhường của 聞きます・行きます・来ます)", group: "1. Động từ Khiêm nhường ngữ & Lịch sự đặc biệt" },
    { id: "jp50-v9", kana: "おめにかかります", kanji: "お目にかかります", romaji: "ome ni kakarimasu", hanViet: "MỤC", meaning: "Gặp gỡ, diện kiến (khiêm nhường ngữ của 会います)", group: "1. Động từ Khiêm nhường ngữ & Lịch sự đặc biệt" },
    { id: "jp50-v10", kana: "ございます", kanji: "", romaji: "gozaimasu", hanViet: "", meaning: "Có (từ lịch sự trang trọng của あります)", group: "1. Động từ Khiêm nhường ngữ & Lịch sự đặc biệt" },
    { id: "jp50-v11", kana: "～でございます", kanji: "", romaji: "...de gozaimasu", hanViet: "", meaning: "Là ~ (từ lịch sự trang trọng của ～です)", group: "1. Động từ Khiêm nhường ngữ & Lịch sự đặc biệt" },
    { id: "jp50-v12", kana: "わたくし", kanji: "私", romaji: "watakushi", hanViet: "TƯ", meaning: "Tôi (cách xưng hô khiêm nhường, trang trọng hơn わたし)", group: "1. Động từ Khiêm nhường ngữ & Lịch sự đặc biệt" },

    { id: "jp50-v13", kana: "けんじょうご", kanji: "謙譲語", romaji: "kenjougo", hanViet: "KHIÊM NHƯỜNG NGỮ", meaning: "Khiêm nhường ngữ (khiêm tốn ngữ)", group: "2. Động từ Giao tiếp, Truyền thông & Sự kiện" },
    { id: "jp50-v14", kana: "ていねいご", kanji: "丁寧語", romaji: "teineigo", hanViet: "ĐINH NINH NGỮ", meaning: "Thể lịch sự, từ ngữ lịch sự trang trọng", group: "2. Động từ Giao tiếp, Truyền thông & Sự kiện" },
    { id: "jp50-v15", kana: "きんちょうします", kanji: "緊張します", romaji: "kinchou shimasu", hanViet: "KHẨN TRƯƠNG", meaning: "Hồi hộp, căng thẳng", group: "2. Động từ Giao tiếp, Truyền thông & Sự kiện" },
    { id: "jp50-v16", kana: "ほうそうします", kanji: "放送します", romaji: "housou shimasu", hanViet: "PHÓNG TỐNG", meaning: "Phát sóng, phát thanh", group: "2. Động từ Giao tiếp, Truyền thông & Sự kiện" },
    { id: "jp50-v17", kana: "とります", kanji: "撮ります", romaji: "torimasu", hanViet: "NHIẾP", meaning: "Quay, thu hình [vào video: ビデオに～]", group: "2. Động từ Giao tiếp, Truyền thông & Sự kiện" },
    { id: "jp50-v18", kana: "かないます", kanji: "叶います", romaji: "kanaimasu", hanViet: "DIỆP", meaning: "Thành hiện thực, đạt được [ước mơ: 夢が～]", group: "2. Động từ Giao tiếp, Truyền thông & Sự kiện" },
    { id: "jp50-v19", kana: "おうえんします", kanji: "応援します", romaji: "ouen shimasu", hanViet: "ỨNG VIỆN", meaning: "Cổ vũ, ủng hộ", group: "2. Động từ Giao tiếp, Truyền thông & Sự kiện" },
    { id: "jp50-v20", kana: "いかします", kanji: "生かします", romaji: "ikashimasu", hanViet: "SINH", meaning: "Phát huy, vận dụng (kinh nghiệm, năng lực)", group: "2. Động từ Giao tiếp, Truyền thông & Sự kiện" },
    { id: "jp50-v21", kana: "めいわくをかけます", kanji: "迷惑をかけます", romaji: "meiwaku o kakemasu", hanViet: "MÊ HOẶC", meaning: "Làm phiền, gây rắc rối", group: "2. Động từ Giao tiếp, Truyền thông & Sự kiện" },

    { id: "jp50-v22", kana: "ガイド", kanji: "", romaji: "gaido", hanViet: "", meaning: "Hướng dẫn viên du lịch, sách hướng dẫn", group: "3. Danh từ, Thời gian & Chữ Hán Bài 50" },
    { id: "jp50-v23", kana: "こうがい", kanji: "郊外", romaji: "kougai", hanViet: "GIAO NGOẠI", meaning: "Ngoại ô", group: "3. Danh từ, Thời gian & Chữ Hán Bài 50" },
    { id: "jp50-v24", kana: "アルバム", kanji: "", romaji: "arubamu", hanViet: "", meaning: "Quyển album ảnh", group: "3. Danh từ, Thời gian & Chữ Hán Bài 50" },
    { id: "jp50-v25", kana: "しょうきん", kanji: "賞金", romaji: "shoukin", hanViet: "THƯỞNG KIM", meaning: "Tiền thưởng", group: "3. Danh từ, Thời gian & Chữ Hán Bài 50" },
    { id: "jp50-v26", kana: "しぜん", kanji: "自然", romaji: "shizen", hanViet: "TỰ NHIÊN", meaning: "Thiên nhiên, tự nhiên", group: "3. Danh từ, Thời gian & Chữ Hán Bài 50" },
    { id: "jp50-v27", kana: "いふく", kanji: "衣服", romaji: "ifuku", hanViet: "Y PHỤC", meaning: "Y phục, quần áo", group: "3. Danh từ, Thời gian & Chữ Hán Bài 50" },
    { id: "jp50-v28", kana: "かんこうち", kanji: "観光地", romaji: "kankouchi", hanViet: "QUAN QUANG ĐỊA", meaning: "Địa điểm tham quan du lịch", group: "3. Danh từ, Thời gian & Chữ Hán Bài 50" },
    { id: "jp50-v29", kana: "みずうみ", kanji: "湖", romaji: "mizuumi", hanViet: "HỒ", meaning: "Hồ nước", group: "3. Danh từ, Thời gian & Chữ Hán Bài 50" },
    { id: "jp50-v30", kana: "さらいしゅう", kanji: "再来週", romaji: "saraishuu", hanViet: "TÁI LAI CHU", meaning: "Tuần sau nữa (2 tuần tới)", group: "3. Danh từ, Thời gian & Chữ Hán Bài 50" },
    { id: "jp50-v31", kana: "さらいげつ", kanji: "再来月", romaji: "saraigetsu", hanViet: "TÁI LAI NGUYỆT", meaning: "Tháng sau nữa", group: "3. Danh từ, Thời gian & Chữ Hán Bài 50" },
    { id: "jp50-v32", kana: "はんとし", kanji: "半年", romaji: "hantoshi", hanViet: "BÁN NIÊN", meaning: "Nửa năm (6 tháng)", group: "3. Danh từ, Thời gian & Chữ Hán Bài 50" },
    { id: "jp50-v33", kana: "ころ", kanji: "頃", romaji: "koro", hanViet: "KHOẢNH", meaning: "Thuở, dạo, vào khoảng thời gian ~", group: "3. Danh từ, Thời gian & Chữ Hán Bài 50" },

    { id: "jp50-v34", kana: "さいしょに", kanji: "最初に", romaji: "saisho ni", hanViet: "TỐI SƠ", meaning: "Đầu tiên, trước hết", group: "4. Biểu thức Trang trọng & Đọc hiểu: Nàng Murasaki (紫式部)" },
    { id: "jp50-v35", kana: "さいごに", kanji: "最後に", romaji: "saigo ni", hanViet: "TỐI HẬU", meaning: "Cuối cùng", group: "4. Biểu thức Trang trọng & Đọc hiểu: Nàng Murasaki (紫式部)" },
    { id: "jp50-v36", kana: "ただいま", kanji: "ただ今", romaji: "tadaima", hanViet: "KIM", meaning: "Ngay bây giờ, hiện tại (cách nói trang trọng của 今)", group: "4. Biểu thức Trang trọng & Đọc hiểu: Nàng Murasaki (紫式部)" },
    { id: "jp50-v37", kana: "こころから", kanji: "心から", romaji: "kokoro kara", hanViet: "TÂM", meaning: "Từ tận đáy lòng, chân thành", group: "4. Biểu thức Trang trọng & Đọc hiểu: Nàng Murasaki (紫式部)" },
    { id: "jp50-v38", kana: "おれい", kanji: "お礼", romaji: "orei", hanViet: "LỄ", meaning: "Lời cảm ơn, quà cảm tạ", group: "4. Biểu thức Trang trọng & Đọc hiểu: Nàng Murasaki (紫式部)" },
    { id: "jp50-v39", kana: "おげんきで", kanji: "お元気で", romaji: "ogenki de", hanViet: "NGUYÊN KHÍ", meaning: "Anh/chị giữ gìn sức khỏe nhé! (lời chúc khi chia tay)", group: "4. Biểu thức Trang trọng & Đọc hiểu: Nàng Murasaki (紫式部)" },
    { id: "jp50-v40", kana: "むらさきしきぶ", kanji: "紫式部", romaji: "Murasaki Shikibu", hanViet: "TỬ THỨC BỘ", meaning: "Nữ văn hào Murasaki Shikibu (thời Heian)", group: "4. Biểu thức Trang trọng & Đọc hiểu: Nàng Murasaki (紫式部)" },
    { id: "jp50-v41", kana: "げんじものがたり", kanji: "源氏物語", romaji: "Genji Monogatari", hanViet: "NGUYÊN THỊ VẬT NGỮ", meaning: "Truyện Genji (tiểu thuyết trường thiên đầu tiên trên thế giới)", group: "4. Biểu thức Trang trọng & Đọc hiểu: Nàng Murasaki (紫式部)" },
    { id: "jp50-v42", kana: "たいだん", kanji: "対談", romaji: "taidan", hanViet: "ĐỐI ĐÀM", meaning: "Cuộc đối thoại, đàm thoại trực tiếp", group: "4. Biểu thức Trang trọng & Đọc hiểu: Nàng Murasaki (紫式部)" }
  ],
  grammar: [
    {
      id: "jp50-g1",
      pattern: "お + V(bỏ ます) + します ／ いたします",
      title: "1. Khiêm nhường ngữ nhóm I & II: お + V(ます) + します（いたします）",
      explain: "Khiêm nhường ngữ (謙譲語) là cách nói nhún nhường, hạ thấp hành động của BẢN THÂN MÌNH (hoặc người trong nhóm ウチ) khi hành động đó hướng tới hoặc phục vụ người trên / người ngoài nhóm (ソト), qua đó tôn kính đối phương. Thay「します」bằng「いたします」sẽ càng trang trọng hơn.",
      notes: [
        "Không áp dụng cho các động từ có gốc ます chỉ có 1 âm tiết (見ます、います、寝ます...) hoặc động từ đã có Khiêm nhường ngữ đặc biệt (ngoại trừ 会います → お会いします và 聞きます → お聞きします vẫn được dùng phổ biến).",
        "Rất hay kết hợp ở dạng đề nghị giúp đỡ:「お持ちしましょうか」(Để em xách giúp thầy nhé ạ?)."
      ],
      examples: [
        { jp: "重そうですね。私が お手伝い いたします。", reading: "おもそうですね。わたしが おてつだい いたします。", romaji: "Omosou desu ne. Watashi ga otetsudai itashimasu.", vi: "Trông nặng quá nhỉ. Để tôi phụ giúp ngài ạ." },
        { jp: "私が 社長に スケジュールを お知らせ します。", reading: "わたしが しゃちょうに スケジュールを おしらせ します。", romaji: "Watashi ga shachou ni sukejuuru o oshirase shimasu.", vi: "Tôi xin phép thông báo lịch trình tới Giám đốc." },
        { jp: "山田が 車で 駅まで お送り します。", reading: "やまだが くるまで えきまで おおくり します。", romaji: "Yamada ga kuruma de eki made ookuri shimasu.", vi: "Nhân viên Yamada bên tôi sẽ đưa ngài ra ga bằng xe hơi ạ." }
      ]
    },
    {
      id: "jp50-g2",
      pattern: "ご + N(サ変) + します ／ いたします",
      title: "2. Khiêm nhường ngữ động từ Nhóm III: ご + N + します（いたします）",
      explain: "Với các động từ ghép Hán tự Nhóm III (案内します、説明します、連絡します、紹介します、招待します、相談します...), ta thêm tiền tố「ご」trước danh từ và kết thúc bằng「します」hoặc「いたします」.",
      notes: [
        "Một số ít động từ Nhóm III quen thuộc dùng「お」như: お電話します、お約束します、お邪魔します."
      ],
      examples: [
        { jp: "わたくしが 会議に ついて ご説明 いたします。", reading: "わたくしが かいぎに ついて ごせつめい いたします。", romaji: "Watakushi ga kaigi ni tsuite gosetsumei itashimasu.", vi: "Tôi xin phép được thuyết minh về cuộc họp ạ." },
        { jp: "会場まで わたくしが ご案内 します。", reading: "かいじょうまで わたくしが ごあんない します。", romaji: "Kaijou made watakushi ga goannai shimasu.", vi: "Để tôi dẫn đường hướng dẫn quý khách tới hội trường ạ." },
        { jp: "伊藤先生を パーティーに ご招待したいと 思います。", reading: "いとうせんせいを パーティーに ごしょうたいしたいと おもいます。", romaji: "Itou-sensei o paatii ni goshoutai shitai to omoimasu.", vi: "Em muốn trân trọng mời thầy Ito đến dự buổi tiệc." }
      ]
    },
    {
      id: "jp50-g3",
      pattern: "参ります・伺います・おります・申します・いたします・拝見します・いただきます・存じております・お目にかかります",
      title: "3. Bảng Động từ Khiêm nhường ngữ Đặc biệt",
      explain: "Các động từ cơ bản nhất chuyển sang dạng Khiêm nhường đặc biệt khi chủ ngữ là Tôi / Người nhóm mình (ウチ): 行く／来る → 参ります・伺います; いる → おります (Vています → Vております); 食べる／飲む／もらう → いただきます; 言う → 申します; する → いたします; 見る → 拝見します; 聞く → 伺います; 知っている → 存じております (知らない → 存じません); 会う → お目にかかります.",
      notes: [
        "Chú ý phủ định của 存じております là「存じません」hoặc「存じておりません」(tuyệt đối KHÔNG gắn ご thành ご存じません!).",
        "Khi giới thiệu bản thân trong phỏng vấn/công sở:「わたくしは［Tên］と申します。ベトナムから参りました。」."
      ],
      examples: [
        { jp: "初めまして。わたくしは 泉と 申します。ベトナムから 参りました。", reading: "はじめまして。わたくしは いずみと もうします。ベトナムから まいりました。", romaji: "Hajimemashite. Watakushi wa Izumi to moushimasu. Betonamu kara mairimashita.", vi: "Rất hân hạnh được làm quen. Tôi tên là Izumi. Tôi đến từ Việt Nam ạ." },
        { jp: "先日、先生の ご本を 拝見しました。", reading: "せんじつ、せんせいの ごほんを はいけんしました。", romaji: "Senjitsu, sensei no gohon o haiken shimashita.", vi: "Hôm trước em đã được đọc cuốn sách của thầy rồi ạ." },
        { jp: "この間、部長の 奥様に お目に かかりました。", reading: "このあいだ、ぶちょうの おくさまに おめに かかりました。", romaji: "Kono aida, buchou no okusama ni ome ni kakarimashita.", vi: "Dạo vừa rồi tôi đã có dịp diện kiến phu nhân của Trưởng phòng." }
      ]
    },
    {
      id: "jp50-g4",
      pattern: "Phân biệt Khiêm nhường có đối tượng (伺う・拝見する) & Lịch sự trọng thể (参る・おる)",
      title: "4. Điều kiện sử dụng Khiêm nhường ngữ (Có đối tượng tiếp nhận)",
      explain: "Các động từ khiêm nhường như「お/ご～します、伺います、拝見します、お目にかかります」CHỈ dùng khi hành động của người nói liên quan trực tiếp tới đối tượng mà người nói muốn tôn kính. Nếu hành động không hướng tới ai (ví dụ: đi thư viện, xem tivi, ở nhà Chủ nhật), ta không dùng khiêm nhường ngữ hướng đối tượng mà dùng động từ lịch sự trang trọng「参ります、おります、いたします、申します」.",
      notes: [
        "ĐÚNG: 先生の研究室に伺います (Đến phòng thầy) / 先生のレポートを拝見しました (Xem báo cáo của thầy).",
        "SAI: 図書館に伺います (→ phải nói 図書館へ参ります) / テレビを拝見しました (→ phải nói テレビを見ました)."
      ],
      examples: [
        { jp: "来週、先生の お宅へ 伺います。", reading: "らいしゅう、せんせいの おたくへ うかがいます。", romaji: "Raishuu, sensei no otaku e ukagaimasu.", vi: "Tuần sau chúng em xin phép đến thăm nhà thầy ạ." },
        { jp: "わたしは 毎晩 1時間 日本語を 勉強して おります。", reading: "わたしは まいばん いちじかん にほんごを べんきょうして おります。", romaji: "Watashi wa maiban ichijikan Nihongo o benkyou shite orimasu.", vi: "Mỗi tối tôi đều học tiếng Nhật 1 tiếng đồng hồ ạ." },
        { jp: "父は 再来週 日本へ 参ります。", reading: "ちちは さらいしゅう にほんへ まいります。", romaji: "Chichi wa saraishuu Nihon e mairimasu.", vi: "Bố tôi (người nhà - ウチ) tuần sau nữa sẽ sang Nhật ạ." }
      ]
    },
    {
      id: "jp50-g5",
      pattern: "ございます ／ ～で ございます ／ よろしいでしょうか",
      title: "5. Thể Lịch sự trang trọng (丁寧語): ございます・でございます・よろしいでしょうか",
      explain: "Từ ngữ lịch sự (丁寧語) thể hiện phong thái trang nhã, tôn trọng trực tiếp người nghe (dùng cho mọi chủ ngữ hoặc đồ vật, đặc biệt phổ biến trong ngành dịch vụ, lễ tân, điện thoại công sở): あります → ございます; です → でございます (với người trên có thể dùng tôn kính でいらっしゃいます); いいですか → よろしいでしょうか.",
      notes: [
        "Cấu trúc trả lời điện thoại công ty chuẩn Nhật:「はい、［Tên công ty］でございます。」."
      ],
      examples: [
        { jp: "もしもし、こちらは パワー電気で ございます。", reading: "もしもし、こちらは パワーでんきで ございます。", romaji: "Moshi moshi, kochira wa Pawaa Denki de gozaimasu.", vi: "Alo, đây là Công ty Điện lực Power xin nghe ạ." },
        { jp: "お電話は 2階に ございます。", reading: "おでんわは にかいに ございます。", romaji: "Odenwa wa nikai ni gozaimasu.", vi: "Điện thoại nằm ở trên tầng 2 thưa quý khách." },
        { jp: "このパンフレットを いただいても よろしいでしょうか。", reading: "このパンフレットを いただいても よろしいでしょうか。", romaji: "Kono panfuretto o itadaite mo yoroshii deshou ka.", vi: "Tôi xin phép lấy tờ hướng dẫn này có được không ạ?" }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 50: Phỏng vấn Nữ văn hào Murasaki Shikibu (紫式部に聞く)",
    context: "Trong chương trình truyền hình 'Cỗ máy thời gian', MC dùng Kính ngữ chuẩn mực phỏng vấn nữ sĩ Murasaki Shikibu — tác giả kiệt tác Truyện Genji (源氏物語).",
    contextVi: "Trong chương trình truyền hình 'Cỗ máy thời gian', MC dùng Kính ngữ chuẩn mực phỏng vấn nữ sĩ Murasaki Shikibu — tác giả kiệt tác Truyện Genji (源氏物語).",
    lines: [
      {
        speaker: "司会者",
        jp: "皆さん、こんにちは。「タイム・マシン」の 時間で ございます。きょうは『源氏物語』を お書きに なった 紫式部さんを お迎え いたしました。",
        reading: "みなさん、こんにちは。「タイム・マシン」の じかんで ございます。きょうは『げんじものがたり』を おかきに なった むらさきしきぶさんを おむかえ いたしました。",
        romaji: "Minasan, konnichiwa. 'Taimu Mashin' no jikan de gozaimasu. Kyou wa 'Genji Monogatari' o okaki ni natta Murasaki Shikibu-san o omukae itashimashita.",
        vi: "Xin chào quý vị khán giả. Đã đến giờ của chương trình 'Cỗ máy thời gian'. Hôm nay chúng tôi trân trọng chào đón bà Murasaki Shikibu — người đã viết nên tác phẩm 'Truyện Genji'."
      },
      {
        speaker: "司会者",
        jp: "では、伺います。『源氏物語』を お書きに なったとき、1000年後も 読まれると 思われましたか。",
        reading: "では、うかがいます。『げんじものがたり』を おかきに なったとき、せんねんごも よまれると おもわれましたか。",
        romaji: "Dewa, ukagaimasu. 'Genji Monogatari' o okaki ni natta toki, sennengo mo yomareru to omowaremashita ka.",
        vi: "Vậy tôi xin phép được hỏi bà. Khi viết 'Truyện Genji', bà có nghĩ rằng 1000 năm sau tác phẩm vẫn được đón đọc không ạ?"
      },
      {
        speaker: "紫式部",
        jp: "いいえ、今の 人気に びっくりして おります。マンガや ミュージカルにも なって いる そうですね。",
        reading: "いいえ、いまの にんきに びっくりして おります。マンガや ミュージカルにも なって いる そうですね。",
        romaji: "Iie, ima no ninki ni bikkuri shite orimasu. Manga ya myuujikaru ni mo natte iru sou desu ne.",
        vi: "Không hề ạ, tôi đang vô cùng ngạc nhiên trước sự yêu thích hiện nay. Nghe nói tác phẩm còn được chuyển thể thành truyện tranh và nhạc kịch nữa nhỉ."
      },
      {
        speaker: "紫式部",
        jp: "わたくしは 20代の 終わりごろ 結婚いたしまして、夫が 亡くなってからは、天皇の 奥様に 和歌を お教えする 仕事を いたしました。",
        reading: "わたくしは にじゅうだいの おわりごろ けっこんいたしまして、おっとが なくなってからは、てんのうの おくさまに わかを おおしえする しごとを いたしました。",
        romaji: "Watakushi wa nijuudai no owari goro kekkon itashimashite, otto ga nakunatte kara wa, Tennou no okusama ni waka o ooshie suru shigoto o itashimashita.",
        vi: "Tôi kết hôn vào khoảng cuối tuổi đôi mươi, và sau khi chồng tôi qua đời, tôi đã làm công việc dạy thơ Waka cho Hoàng hậu của Thiên hoàng."
      },
      {
        speaker: "司会者",
        jp: "お仕事を なさりながら、小説を 書き続けられたのですね。今の 時代の 人で、どなたか お会いに なりたい 方が いらっしゃいますか。",
        reading: "おしごとを なさりながら、しょうせつを かきつづけられたのですね。いまの じだいの ひとで、どなたか おあいに なりたい かたが いらっしゃいますか。",
        romaji: "Oshigoto o nasarinagara, shousetsu o kakitsuzukerareta no desu ne. Ima no jidai no hito de, donataka oai ni naritai kata ga irasshaimasu ka.",
        vi: "Bà vừa làm việc vừa kiên trì viết tiểu thuyết nhỉ. Trong số những người ở thời đại ngày nay, có vị nào mà bà muốn gặp gỡ không ạ?"
      },
      {
        speaker: "紫式部",
        jp: "はい。わたくしは 小説家に 興味が ございますので、今 人気が ある 村上春樹さんに ぜひ お目に かかりたいです。",
        reading: "はい。わたくしは しょうせつかに きょうみが ございますので、いま にんきが ある むらかみはるきさんに ぜひ おめに かかりたいです。",
        romaji: "Hai. Watakushi wa shousetsuka ni kyoumi ga gozaimasu node, ima ninki ga aru Murakami Haruki-san ni zehi ome ni kakaritai desu.",
        vi: "Vâng. Vì rất quan tâm đến các tiểu thuyết gia nên tôi nhất định muốn được diện kiến nhà văn đang rất nổi tiếng hiện nay là ông Murakami Haruki."
      },
      {
        speaker: "司会者",
        jp: "機会が ございましたら、お二人の 対談を この番組で お願い いたしたいです。きょうは 心から 感謝いたして おります。",
        reading: "きかいが ございましたら、おふたりの たいだんを このばんぐみで おねがい いたしたいです。きょうは こころから かんしゃいたして おります。",
        romaji: "Kikai ga gozaimashitara, ofutari no taidan o kono bangumi de onegai itashitai desu. Kyou wa kokoro kara kansha itashite orimasu.",
        vi: "Nếu có cơ hội, chúng tôi rất mong được mời hai vị cùng đối đàm trên chương trình này. Hôm nay chúng tôi xin chân thành cảm tạ bà từ tận đáy lòng."
      }
    ]
  },
  drills: [
    {
      id: "jp50-d1",
      viPrompt: "Rất vui được làm quen. Tôi tên là Izumi. Tôi đến từ Việt Nam ạ. (申します・参りました)",
      hint: "はじめまして。わたくしはいずみと + もうします。ベトナムから + まいりました",
      jpAnswer: "初めまして。わたくしは泉と申します。ベトナムから参りました。",
      readingAnswer: "はじめまして。わたくしはいずみともうします。ベトナムからまいりました。",
      romajiAnswer: "Hajimemashite. Watakushi wa Izumi to moushimasu. Betonamu kara mairimashita.",
      acceptedAnswers: [
        "初めまして。わたくしは泉と申します。ベトナムから参りました",
        "はじめまして。わたくしは泉と申します。ベトナムから参りました",
        "はじめまして。わたくしはいずみともうします。ベトナムからまいりました",
        "初めまして。私は泉と申します。ベトナムから参りました",
        "hajimemashite. watakushi wa izumi to moushimasu. betonamu kara mairimashita"
      ],
      explain: "Câu tự giới thiệu chuẩn trang trọng: xưng「わたくし」, tên +「と申します」, đến từ đâu +「から参りました」."
    },
    {
      id: "jp50-d2",
      viPrompt: "Hôm trước em đã được xem (đọc) cuốn sách của thầy rồi ạ. (拝見しました)",
      hint: "せんじつ、せんせいのごほんを + はいけんしました",
      jpAnswer: "先日、先生のご本を拝見しました。",
      readingAnswer: "せんじつ、せんせいのごほんをはいけんしました。",
      romajiAnswer: "Senjitsu, sensei no gohon o haiken shimashita.",
      acceptedAnswers: [
        "先日、先生のご本を拝見しました",
        "先日先生のご本を拝見しました",
        "せんじつ、せんせいのごほんをはいけんしました",
        "senjitsu, sensei no gohon o haiken shimashita"
      ],
      explain: "Xem sách/báo cáo của người trên dùng khiêm nhường ngữ đặc biệt của 見ます là「拝見します」(không dùng お拝見します)."
    },
    {
      id: "jp50-d3",
      viPrompt: "Trông có vẻ nặng nhỉ. Để tôi phụ giúp anh/ngài ạ. (お手伝いいたします)",
      hint: "おもそうですね。わたしが + おてつだいいたします",
      jpAnswer: "重そうですね。私がお手伝いいたします。",
      readingAnswer: "おもそうですね。わたしがおてつだいいたします。",
      romajiAnswer: "Omosou desu ne. Watashi ga otetsudai itashimasu.",
      acceptedAnswers: [
        "重そうですね。私がお手伝いいたします",
        "重そうですね。わたくしがお手伝いいたします",
        "重そうですね。私がお手伝いします",
        "おもそうですね。わたしがおてつだいいたします",
        "omosou desu ne. watashi ga otetsudai itashimasu"
      ],
      explain: "Mẫu khiêm nhường ngữ nhóm I:「お + 手伝い + いたします」(hoặc お手伝いします) khi chủ động giúp đỡ người trên/khách."
    },
    {
      id: "jp50-d4",
      viPrompt: "Tôi xin phép được giải thích về cuộc họp ạ. (ご説明いたします)",
      hint: "わたくしがかいぎについて + ご + せつめい + いたします",
      jpAnswer: "わたくしが会議についてご説明いたします。",
      readingAnswer: "わたくしがかいぎについてごせつめいいたします。",
      romajiAnswer: "Watakushi ga kaigi ni tsuite gosetsumei itashimasu.",
      acceptedAnswers: [
        "わたくしが会議についてご説明いたします",
        "私が会議についてご説明いたします",
        "わたくしが会議についてご説明します",
        "わたくしがかいぎについてごせつめいいたします",
        "watakushi ga kaigi ni tsuite gosetsumei itashimasu"
      ],
      explain: "Động từ Hán tự Nhóm III「説明します」chuyển sang khiêm nhường ngữ bằng「ご説明いたします」(hoặc ご説明します)."
    },
    {
      id: "jp50-d5",
      viPrompt: "Tuần sau chúng em xin phép đến thăm nhà thầy ạ. (伺います)",
      hint: "わたしたちはらいしゅうせんせいのおたくへ + うかがいます",
      jpAnswer: "私たちは来週先生のお宅へ伺います。",
      readingAnswer: "わたしたちはらいしゅうせんせいのおたくへうかがいます。",
      romajiAnswer: "Watashitachi wa raishuu sensei no otaku e ukagaimasu.",
      acceptedAnswers: [
        "私たちは来週先生のお宅へ伺います",
        "わたしたちは来週先生のお宅へ伺います",
        "私たちは来週先生のお宅に伺います",
        "わたしたちはらいしゅうせんせいのおたくへうかがいます",
        "watashitachi wa raishuu sensei no otaku e ukagaimasu"
      ],
      explain: "Đi đến nhà/phòng làm việc của người mình tôn kính (có đối tượng tiếp nhận) dùng khiêm nhường ngữ「伺います」."
    }
  ],
  quiz: [
    {
      id: "jp50-q1",
      q: "Câu 1: 初めまして。（ ＿ ）は 泉と 申します。ベトナムから まいりました。",
      options: ["A. わたくし", "B. 僕", "C. 俺", "D. 君"],
      correct: 0,
      explain: "Trong ngữ cảnh trang trọng đi kèm「と申します」và「まいりました」, đại từ nhân xưng lịch sự nhất là「わたくし」."
    },
    {
      id: "jp50-q2",
      q: "Câu 2: この間、部長に（ ＿ ）。",
      options: [
        "A. おいでになりました",
        "B. お目にかかりました",
        "C. ご覧になりました",
        "D. お目にかけました"
      ],
      correct: 1,
      explain: "Người nói kể việc MÌNH đã gặp Trưởng phòng → dùng khiêm nhường ngữ của 会いました là「お目にかかりました」."
    },
    {
      id: "jp50-q3",
      q: "Câu 3: 先日、先生の ご本を（ ＿ ）。",
      options: [
        "A. 伺いました",
        "B. まいりました",
        "C. ごらんになりました",
        "D. はいけんしました"
      ],
      correct: 3,
      explain: "Em đã đọc/xem cuốn sách của thầy → khiêm nhường ngữ đặc biệt của 見ました là「拝見しました（はいけんしました）」."
    },
    {
      id: "jp50-q4",
      q: "Câu 4: わたしは 毎晩 1時間 日本語を（ ＿ ）。",
      options: [
        "A. 見ています",
        "B. ごらんになっています",
        "C. 勉強しております",
        "D. 勉強していらっしゃいます"
      ],
      correct: 2,
      explain: "Chủ ngữ là「わたしは」nói lịch sự trọng thể về thói quen học tập của bản thân → đổi Vています thành「勉強しております」."
    },
    {
      id: "jp50-q5",
      q: "Câu 5: 中村: 高橋さんは 会議の 予定に ついて ご存知ですか。 — 高橋: いいえ、（ ＿ ）。",
      options: [
        "A. ぞんじます",
        "B. ぞんじておりません",
        "C. ぞんじない",
        "D. ごぞんじじゃありません"
      ],
      correct: 1,
      explain: "Khi trả lời phủ định về bản thân cho câu hỏi ご存知ですか, dùng khiêm nhường ngữ「存じません」hoặc「存じておりません」(không gắn ご)."
    },
    {
      id: "jp50-q6",
      q: "Câu 6: 重そうですね。私が（ ＿ ）。",
      options: [
        "A. お手伝いいたします",
        "B. 手伝われます",
        "C. お手伝いになります",
        "D. 手伝わせます"
      ],
      correct: 0,
      explain: "Hành động của「私が」giúp đối phương → dùng mẫu khiêm nhường ngữ「お + 手伝い + いたします」(お手伝いになります là tôn kính ngữ)."
    },
    {
      id: "jp50-q7",
      q: "Câu 7: A: お名前は 何（ ＿ ）おっしゃいますか。 — B: 泉と 申します。",
      options: ["A. で", "B. に", "C. を", "D. と"],
      correct: 3,
      explain: "Cả「何とおっしゃいますか」(Tên ngài gọi là gì?) lẫn「～と申します」(Tôi tên là ~) đều đi với trợ từ trích dẫn「と」."
    },
    {
      id: "jp50-q8",
      q: "Câu 8: A: どんな 仕事を なさって いますか。 — B: 日本語の 森で 日本語を 教えて（ ＿ ）。",
      options: [
        "A. おります",
        "B. おっしゃいます",
        "C. いらっしゃいます",
        "D. もうします"
      ],
      correct: 0,
      explain: "Trả lời về công việc hiện tại của bản thân (教えています) ở thể lịch sự trang trọng →「教えております」."
    },
    {
      id: "jp50-q9",
      q: "Câu 9: もしもし、こちらは パワー電気（ ＿ ）ございます。",
      options: ["A. に", "B. が", "C. で", "D. も"],
      correct: 2,
      explain: "Dạng lịch sự trang trọng của「パワー電気です」là「パワー電気でございます」."
    },
    {
      id: "jp50-q10",
      q: "Câu 10: わたくしが 会議に ついて（ ＿ ）。",
      options: [
        "A. せつめいされます",
        "B. せつめいさせます",
        "C. ごせつめいいたします",
        "D. せつめいしていらっしゃいます"
      ],
      correct: 2,
      explain: "Chủ ngữ「わたくしが」thuyết minh cho người nghe → dùng khiêm nhường ngữ nhóm III「ご説明いたします（ごせつめいいたします）」."
    }
  ]
});
