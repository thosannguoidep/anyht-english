// Chặng 2 (Bài 06 – 10): Hành Động Thường Ngày, Cho – Nhận, Tính Từ い/な, Sở Thích & Tồn Tại
// Giáo trình chuẩn Minna no Nihongo × Dũng Mori JLPT N5

window.registerJpLesson({
  lesson: 6,
  phaseId: "jp_p2",
  title: "Bài 06: Cùng nhau ngắm hoa anh đào",
  summary: "① N を Vます • ② なにも Vません • ③ Địa điểm で N を Vます • ④ いっしょに Vませんか • ⑤ Vましょう",
  videos: [
    "Bản sao của 01. Từ vựng.mp4_2_2.mp4",
    "Bản sao của 02. Ngữ pháp.mp4_2_2.mp4",
    "Bản sao của 04. Nâng cao Mina bài 6.mp4_2.mp4",
    "Bản sao của 05. Hội thoại 6.mp4.mp4",
    "Bản sao của 06. Nghe hiểu.mp4_2.mp4",
    "Bản sao của 07. Đọc hiểu.mp4_2.mp4"
  ],
  vocab: [
    // 1. Động từ thường ngày (Section I)
    { id: "jp6-v1", kana: "たべます", kanji: "食べます", romaji: "tabemasu", hanViet: "THỰC", meaning: "Ăn (Nhóm II)", group: "1. Động từ thường ngày" },
    { id: "jp6-v2", kana: "のみます", kanji: "飲みます", romaji: "nomimasu", hanViet: "ẨM", meaning: "Uống (Nhóm I)", group: "1. Động từ thường ngày" },
    { id: "jp6-v3", kana: "すいます", kanji: "吸います", romaji: "suimasu", hanViet: "HẤP", meaning: "Hút [thuốc lá] (Nhóm I)", group: "1. Động từ thường ngày" },
    { id: "jp6-v4", kana: "みます", kanji: "見ます", romaji: "mimasu", hanViet: "KIẾN", meaning: "Xem, nhìn, trông (Nhóm II)", group: "1. Động từ thường ngày" },
    { id: "jp6-v5", kana: "ききます", kanji: "聞きます", romaji: "kikimasu", hanViet: "VĂN", meaning: "Nghe (Nhóm I)", group: "1. Động từ thường ngày" },
    { id: "jp6-v6", kana: "よみます", kanji: "読みます", romaji: "yomimasu", hanViet: "ĐỘC", meaning: "Đọc (Nhóm I)", group: "1. Động từ thường ngày" },
    { id: "jp6-v7", kana: "かきます", kanji: "書きます", romaji: "kakimasu", hanViet: "THƯ", meaning: "Viết, vẽ (Nhóm I)", group: "1. Động từ thường ngày" },
    { id: "jp6-v8", kana: "かいます", kanji: "買います", romaji: "kaimasu", hanViet: "MÃI", meaning: "Mua (Nhóm I)", group: "1. Động từ thường ngày" },
    { id: "jp6-v9", kana: "とります", kanji: "撮ります", romaji: "torimasu", hanViet: "TOÁT", meaning: "Chụp [ảnh] (Nhóm I)", group: "1. Động từ thường ngày" },
    { id: "jp6-v10", kana: "します", kanji: "", romaji: "shimasu", hanViet: "", meaning: "Làm, chơi (Nhóm III)", group: "1. Động từ thường ngày" },
    { id: "jp6-v11", kana: "しょくじします", kanji: "食事します", romaji: "shokuji shimasu", hanViet: "THỰC SỰ", meaning: "Ăn cơm, dùng bữa (Nhóm III)", group: "1. Động từ thường ngày" },
    { id: "jp6-v12", kana: "あいます", kanji: "会います", romaji: "aimasu", hanViet: "HỘI", meaning: "Gặp [bạn bè: 友だちに会います] (Nhóm I)", group: "1. Động từ thường ngày" },

    // 2. Đồ ăn & Thức uống (Section I)
    { id: "jp6-v13", kana: "ごはん", kanji: "ご飯", romaji: "gohan", hanViet: "PHẠN", meaning: "Cơm, bữa ăn", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v14", kana: "あさごはん", kanji: "朝ご飯", romaji: "asagohan", hanViet: "TRIỀU PHẠN", meaning: "Cơm sáng, bữa sáng", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v15", kana: "ひるごはん", kanji: "昼ご飯", romaji: "hirugohan", hanViet: "TRÚ PHẠN", meaning: "Cơm trưa, bữa trưa", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v16", kana: "ばんごはん", kanji: "晩ご飯", romaji: "bangohan", hanViet: "VÃN PHẠN", meaning: "Cơm tối, bữa tối", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v17", kana: "パン", kanji: "", romaji: "pan", hanViet: "", meaning: "Bánh mì", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v18", kana: "たまご", kanji: "卵", romaji: "tamago", hanViet: "NOÃN", meaning: "Trứng", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v19", kana: "にく", kanji: "肉", romaji: "niku", hanViet: "NHỤC", meaning: "Thịt", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v20", kana: "さかな", kanji: "魚", romaji: "sakana", hanViet: "NGƯ", meaning: "Cá", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v21", kana: "やさい", kanji: "野菜", romaji: "yasai", hanViet: "DÃ THÁI", meaning: "Rau củ", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v22", kana: "くだもの", kanji: "果物", romaji: "kudamono", hanViet: "QUẢ VẬT", meaning: "Trái cây, hoa quả", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v23", kana: "チョコレート", kanji: "", romaji: "chokoreeto", hanViet: "", meaning: "Sô-cô-la", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v24", kana: "みず", kanji: "水", romaji: "mizu", hanViet: "THỦY", meaning: "Nước", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v25", kana: "おちゃ", kanji: "お茶", romaji: "ocha", hanViet: "TRÀ", meaning: "Trà (nói chung, trà xanh)", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v26", kana: "コーヒー", kanji: "", romaji: "koohii", hanViet: "", meaning: "Cà phê", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v27", kana: "ジュース", kanji: "", romaji: "juusu", hanViet: "", meaning: "Nước hoa quả", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v28", kana: "ビール", kanji: "", romaji: "biiru", hanViet: "", meaning: "Bia", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v29", kana: "おさけ", kanji: "お酒", romaji: "osake", hanViet: "TỬU", meaning: "Rượu, rượu sake", group: "2. Đồ ăn & Thức uống" },
    { id: "jp6-v30", kana: "ワイン", kanji: "", romaji: "wain", hanViet: "", meaning: "Rượu vang", group: "2. Đồ ăn & Thức uống" },

    // 3. Đồ vật, Hoạt động & Địa điểm (Section I)
    { id: "jp6-v31", kana: "くすり", kanji: "薬", romaji: "kusuri", hanViet: "DƯỢC", meaning: "Thuốc (uống thuốc: 薬を飲みます)", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v32", kana: "たばこ", kanji: "", romaji: "tabako", hanViet: "", meaning: "Thuốc lá", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v33", kana: "てがみ", kanji: "手紙", romaji: "tegami", hanViet: "THỦ CHỈ", meaning: "Thư, bức thư", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v34", kana: "メール", kanji: "", romaji: "meeru", hanViet: "", meaning: "Thư điện tử (Email), tin nhắn", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v35", kana: "レポート", kanji: "", romaji: "repooto", hanViet: "", meaning: "Báo cáo", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v36", kana: "しゃしん", kanji: "写真", romaji: "shashin", hanViet: "TẢ CHÂN", meaning: "Ảnh, bức ảnh", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v37", kana: "どうが", kanji: "動画", romaji: "douga", hanViet: "ĐỘNG HỌA", meaning: "Video", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v38", kana: "テレビ", kanji: "", romaji: "terebi", hanViet: "", meaning: "Ti vi", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v39", kana: "おんがく", kanji: "音楽", romaji: "ongaku", hanViet: "ÂM NHẠC", meaning: "Âm nhạc", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v40", kana: "えいが", kanji: "映画", romaji: "eiga", hanViet: "ÁNH HỌA", meaning: "Phim, điện ảnh", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v41", kana: "コメント", kanji: "", romaji: "komento", hanViet: "", meaning: "Bình luận", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v42", kana: "しゅくだい", kanji: "宿題", romaji: "shukudai", hanViet: "TÚC ĐỀ", meaning: "Bài tập về nhà", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v43", kana: "テニス", kanji: "", romaji: "tenisu", hanViet: "", meaning: "Quần vợt (Tennis)", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v44", kana: "サッカー", kanji: "", romaji: "sakkaa", hanViet: "", meaning: "Bóng đá", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v45", kana: "おはなみ", kanji: "お花見", romaji: "ohanami", hanViet: "HOA KIẾN", meaning: "Ngắm hoa anh đào", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v46", kana: "おしょうがつ", kanji: "お正月", romaji: "oshougatsu", hanViet: "CHÍNH NGUYỆT", meaning: "Tết, năm mới", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v47", kana: "レストラン", kanji: "", romaji: "resutoran", hanViet: "", meaning: "Nhà hàng", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v48", kana: "にわ", kanji: "庭", romaji: "niwa", hanViet: "ĐÌNH", meaning: "Vườn, sân vườn", group: "3. Đồ vật, Hoạt động & Địa điểm" },
    { id: "jp6-v49", kana: "みせ", kanji: "店", romaji: "mise", hanViet: "ĐIẾM", meaning: "Cửa hàng, tiệm", group: "3. Đồ vật, Hoạt động & Địa điểm" },

    // 4. Phó từ & Từ để hỏi (Section I)
    { id: "jp6-v50", kana: "なに", kanji: "何", romaji: "nani", hanViet: "HÀ", meaning: "Cái gì, gì (đọc là なん trước た・だ・な)", group: "4. Phó từ & Giao tiếp" },
    { id: "jp6-v51", kana: "いっしょに", kanji: "一緒に", romaji: "issho ni", hanViet: "NHẤT TỰ", meaning: "Cùng nhau", group: "4. Phó từ & Giao tiếp" },
    { id: "jp6-v52", kana: "みんなで", kanji: "", romaji: "minna de", hanViet: "", meaning: "Tất cả mọi người cùng nhau", group: "4. Phó từ & Giao tiếp" },
    { id: "jp6-v53", kana: "ちょっと", kanji: "", romaji: "chotto", hanViet: "", meaning: "Một chút (hoặc dùng để từ chối khéo)", group: "4. Phó từ & Giao tiếp" },
    { id: "jp6-v54", kana: "いつも", kanji: "", romaji: "itsumo", hanViet: "", meaning: "Luôn luôn, lúc nào cũng", group: "4. Phó từ & Giao tiếp" },
    { id: "jp6-v55", kana: "ときどき", kanji: "時々", romaji: "tokidoki", hanViet: "THỜI", meaning: "Thỉnh thoảng", group: "4. Phó từ & Giao tiếp" },

    // 5. Văn hóa – Món đặc sản Nhật Bản 名物料理 (Section IV)
    { id: "jp6-v56", kana: "めいぶつりょうり", kanji: "名物料理", romaji: "meibutsu ryouri", hanViet: "DANH VẬT LIỆU LÝ", meaning: "Món ăn đặc sản", group: "5. Văn hóa: Món đặc sản Nhật Bản" },
    { id: "jp6-v57", kana: "すし", kanji: "寿司", romaji: "sushi", hanViet: "THỌ TƯ", meaning: "Món Sushi", group: "5. Văn hóa: Món đặc sản Nhật Bản" },
    { id: "jp6-v58", kana: "ラーメン", kanji: "", romaji: "raamen", hanViet: "", meaning: "Mì Ramen", group: "5. Văn hóa: Món đặc sản Nhật Bản" },
    { id: "jp6-v59", kana: "うどん", kanji: "", romaji: "udon", hanViet: "", meaning: "Mì Udon", group: "5. Văn hóa: Món đặc sản Nhật Bản" },
    { id: "jp6-v60", kana: "てんぷら", kanji: "天ぷら", romaji: "tenpura", hanViet: "THIÊN", meaning: "Món chiên bột Tempura", group: "5. Văn hóa: Món đặc sản Nhật Bản" },
    { id: "jp6-v61", kana: "ぎゅうどん", kanji: "牛丼", romaji: "gyuudon", hanViet: "NGƯU ĐƠN", meaning: "Cơm thịt bò Gyuudon", group: "5. Văn hóa: Món đặc sản Nhật Bản" },
    { id: "jp6-v62", kana: "てんいん", kanji: "店員", romaji: "ten'in", hanViet: "ĐIẾM VIÊN", meaning: "Nhân viên cửa hàng, phục vụ", group: "5. Văn hóa: Món đặc sản Nhật Bản" }
  ],
  grammar: [
    {
      id: "jp6-g1",
      pattern: "N を Vます",
      title: "1. Làm việc gì (Trợ từ を chỉ tân ngữ trực tiếp)",
      explain: "Trợ từ を (viết là を nhưng luôn phát âm là 'o') đặt ngay sau danh từ N để chỉ đối tượng trực tiếp chịu sự tác động của ngoại động từ (tha động từ) như ăn, uống, xem, đọc, mua, làm...",
      notes: [
        "Câu hỏi đối tượng: 何（なに）を Vますか (Bạn làm/ăn/uống/đọc cái gì?).",
        "Động từ します kết hợp với danh từ chỉ hoạt động tạo thành cụm động từ: サッカーをします (chơi bóng đá), 宿題をします (làm bài tập), お花見をします (ngắm hoa anh đào).",
        "Riêng động từ 会います (gặp ai đó) dùng trợ từ に chứ KHÔNG dùng を: 友だちに 会います (Gặp bạn bè)."
      ],
      examples: [
        { jp: "本を 読みます。", reading: "ほんを よみます。", romaji: "Hon o yomimasu.", vi: "Tôi đọc sách." },
        { jp: "今朝、パンと 卵を 食べました。", reading: "けさ、パンと たまごを たべました。", romaji: "Kesa, pan to tamago o tabemashita.", vi: "Sáng nay tôi đã ăn bánh mì và trứng." },
        { jp: "友だちと サッカーを します。", reading: "ともだちと サッカーを します。", romaji: "Tomodachi to sakkaa o shimasu.", vi: "Tôi chơi bóng đá cùng với bạn." }
      ]
    },
    {
      id: "jp6-g2",
      pattern: "なにも Vません",
      title: "2. Không làm gì cả (Phủ định hoàn toàn với も)",
      explain: "Khi trợ từ も đi ngay sau từ để hỏi なに (cái gì) và kết hợp với động từ ở thể phủ định (Vません / Vませんでした), câu mang nghĩa phủ định tuyệt đối: 'không làm/ăn/mua bất cứ thứ gì'.",
      notes: [
        "Trợ từ を bị lược bỏ hoàn toàn khi thay bằng も (KHÔNG nói なにをも).",
        "Tương tự Bài 5: どこへも 行きません (không đi đâu cả), だれも～ (không ai cả)."
      ],
      examples: [
        { jp: "明日、何を しますか。― 何も しません。", reading: "あした、なにを しますか。― なにも しません。", romaji: "Ashita, nani o shimasu ka. - Nanimo shimasen.", vi: "Ngày mai bạn làm gì? ― Tôi không làm gì cả." },
        { jp: "今朝、何も 食べませんでした。", reading: "けさ、なにも たべませんでした。", romaji: "Kesa, nanimo tabemasendeshita.", vi: "Sáng nay tôi đã không ăn gì cả." }
      ]
    },
    {
      id: "jp6-g3",
      pattern: "N1 (Địa điểm) で N2 を Vます",
      title: "3. Làm việc gì ở đâu (Trợ từ で chỉ nơi diễn ra hành động)",
      explain: "Trợ từ で đặt sau danh từ chỉ địa điểm N1 để biểu thị nơi một hành động diễn ra (ăn ở nhà hàng, mua đồ ở siêu thị, chụp ảnh ở Nhật...).",
      notes: [
        "Từ để hỏi nơi diễn ra hành động: どこで N を Vますか (Bạn làm N ở đâu?).",
        "Phân biệt: へ chỉ hướng di chuyển (đi ĐẾN đâu: 学校へ 行きます), còn で chỉ nơi thực hiện hành động (học TẠI đâu: 学校で 勉強します)."
      ],
      examples: [
        { jp: "レストランで 晩ご飯を 食べます。", reading: "レストランで ばんごはんを たべます。", romaji: "Resutoran de bangohan o tabemasu.", vi: "Tôi ăn tối ở nhà hàng." },
        { jp: "どこで この時計を 買いましたか。― フランスで 買いました。", reading: "どこで このとけいを かいましたか。― フランスで かいました。", romaji: "Doko de kono tokei o kaimashita ka. - Furansu de kaimashita.", vi: "Bạn đã mua chiếc đồng hồ này ở đâu vậy? ― Tôi đã mua ở Pháp." },
        { jp: "日本語の森で 友だちに 会いました。", reading: "にほんごのもりで ともだちに あいました。", romaji: "Nihongo no Mori de tomodachi ni aimashita.", vi: "Tôi đã gặp bạn ở trung tâm Dũng Mori." }
      ]
    },
    {
      id: "jp6-g4",
      pattern: "いっしょに Vませんか",
      title: "4. Lời mời lịch sự: Cùng làm ~ với mình chứ?",
      explain: "Mẫu câu phủ định nghi vấn Vませんか dùng để rủ rê, mời mọc người nghe một cách lịch sự và tôn trọng ý muốn của đối phương.",
      notes: [
        "Khi đồng ý: ええ、いいですね (Vâng, hay đấy nhỉ!) hoặc ええ、Vましょう (Vâng, cùng làm thôi!).",
        "Khi từ chối khéo: すみません、ちょっと… (Xin lỗi, tôi hơi kẹt một chút...) — người Nhật hiếm khi từ chối thẳng bằng いいえ."
      ],
      examples: [
        { jp: "一緒に 昼ご飯を 食べませんか。― ええ、いいですね。", reading: "いっしょに ひるごはんを たべませんか。― ええ、いいですね。", romaji: "Issho ni hirugohan o tabemasen ka. - Ee, ii desu ne.", vi: "Cùng ăn trưa với mình nhé? ― Vâng, tuyệt đấy nhỉ." },
        { jp: "一緒に コーヒーを 飲みませんか。― すみません、ちょっと…", reading: "いっしょに コーヒーを のみませんか。― すみません、ちょっと…", romaji: "Issho ni koohii o nomimasen ka. - Sumimasen, chotto...", vi: "Cùng đi uống cà phê nhé? ― Xin lỗi, mình hơi bận một chút..." }
      ]
    },
    {
      id: "jp6-g5",
      pattern: "Vましょう & N をください / お願いします",
      title: "5. Hô hào cùng làm (Vましょう) & Gọi món tại quán Nhật",
      explain: "Vましょう dùng để chủ động hô hào, đề xuất cùng làm một việc gì đó ('Làm ~ thôi nào!') hoặc đáp lại đầy hào hứng trước lời mời Vませんか.",
      notes: [
        "So với Vませんか, Vましょう mang tính chủ động rủ làm ngay khi hai bên gần như đã cùng chung ý định.",
        "Góc Văn hóa Bài 6: Khi gọi món ở quán ăn Nhật, dùng mẫu「Tên món + をください」hoặc lịch sự hơn「Tên món + をお願いします」(Cho tôi một suất ~)."
      ],
      examples: [
        { jp: "疲れましたね。ちょっと 休みましょう。", reading: "つかれましたね。ちょっと やすみましょう。", romaji: "Tsukaremashita ne. Chotto yasumimashou.", vi: "Mệt rồi nhỉ. Nghỉ ngơi một chút thôi!" },
        { jp: "一緒に 東京へ 行きませんか。― ええ、行きましょう。", reading: "いっしょに とうきょうへ いきませんか。― ええ、いきましょう。", romaji: "Issho ni Toukyou e ikimasen ka. - Ee, ikimashou.", vi: "Cùng đi Tokyo không? ― Ừ, đi thôi!" },
        { jp: "すみません、ラーメンを お願いします。", reading: "すみません、ラーメンを おねがいします。", romaji: "Sumimasen, raamen o onegaishimasu.", vi: "Xin lỗi (gọi nhân viên), cho tôi một bát Ramen ạ." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại Bài 06: Rủ bạn đi ngắm hoa anh đào và ăn đặc sản Nhật",
    contextVi: "Cuối tuần mùa xuân, Sato rủ Nam cùng ra công viên Ueno ngắm hoa anh đào (お花見) rồi ghé quán ăn mì Ramen.",
    lines: [
      {
        speaker: "佐藤",
        jp: "ナムさん、明日は 日曜日ですね。何を しますか。",
        reading: "ナムさん、あしたは にちようびですね。なにを しますか。",
        romaji: "Namu-san, ashita wa nichiyoubi desu ne. Nani o shimasu ka.",
        vi: "Nam ơi, ngày mai là Chủ nhật rồi nhỉ. Cậu định làm gì?"
      },
      {
        speaker: "ナム",
        jp: "いいえ、何も しません。佐藤さんは？",
        reading: "いいえ、なにも しません。さとうさんは？",
        romaji: "Iie, nanimo shimasen. Satou-san wa?",
        vi: "Mình chưa có kế hoạch làm gì cả. Còn Sato thì sao?"
      },
      {
        speaker: "佐藤",
        jp: "上野公園で 一緒に お花見を しませんか。",
        reading: "うえのこうえんで いっしょに おはなみを しませんか。",
        romaji: "Ueno-kouen de issho ni ohanami o shimasen ka.",
        vi: "Cậu cùng đi ngắm hoa anh đào với mình ở công viên Ueno nhé?"
      },
      {
        speaker: "ナム",
        jp: "ええ、いいですね！写真を 撮りましょう。",
        reading: "ええ、いいですね！しゃしんを とりましょう。",
        romaji: "Ee, ii desu ne! Shashin o torimashou.",
        vi: "Ồ, hay quá nhỉ! Chúng mình cùng chụp ảnh nhé."
      },
      {
        speaker: "佐藤",
        jp: "それから、駅の 店へ 行きましょう。そこの ラーメンと 天ぷらを 食べませんか。",
        reading: "それから、えきの みせへ いきましょう。そこの ラーメンと てんぷらを たべませんか。",
        romaji: "Sorekara, eki no mise e ikimashou. Soko no raamen to tenpura o tabemasen ka.",
        vi: "Sau đó mình ghé quán ở nhà ga đi. Cùng ăn mì Ramen và Tempura ở đó nhé?"
      },
      {
        speaker: "ナム",
        jp: "はい、食べましょう！十時に 駅で 会いましょう。",
        reading: "はい、たべましょう！じゅうじに えきで あいましょう。",
        romaji: "Hai, tabemashou! Juu-ji ni eki de aimashou.",
        vi: "Ừ, ăn thôi! 10 giờ gặp nhau ở nhà ga nhé."
      }
    ]
  },
  drills: [
    {
      id: "jp6-d1",
      viPrompt: "① Tôi thường xem video trên Youtube. （動画）",
      hint: "Dùng phó từ いつも, sở hữu の (ユーチューブの動画) và trợ từ tân ngữ を + 見ます.",
      jpAnswer: "いつもユーチューブの動画を見ます。",
      readingAnswer: "いつも ユーチューブの どうがを みます。",
      romajiAnswer: "Itsumo Yuuchuubu no douga o mimasu.",
      acceptedAnswers: [
        "いつもユーチューブの動画を見ます。",
        "いつもユーチューブの動画を見ます",
        "いつもユーチューブのどうがをみます。",
        "いつもユーチューブのどうがをみます",
        "私はいつもユーチューブの動画を見ます。",
        "いつもYouTubeの動画を見ます。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「いつもユーチューブの動画を見ます。」— 動画 (どうが - ĐỘNG HỌA) là video; trợ từ を đánh dấu đối tượng của động từ 見ます."
    },
    {
      id: "jp6-d2",
      viPrompt: "② Tối hôm qua tôi đã không ăn gì cả.（何も）",
      hint: "Tối hôm qua = 昨日の晩; không ăn gì cả = 何も + phủ định quá khứ 食べませんでした.",
      jpAnswer: "昨日の晩、何も食べませんでした。",
      readingAnswer: "きのうのばん、なにも たべませんでした。",
      romajiAnswer: "Kinou no ban, nanimo tabemasendeshita.",
      acceptedAnswers: [
        "昨日の晩、何も食べませんでした。",
        "昨日の晩 何も食べませんでした。",
        "昨日の晩何も食べませんでした。",
        "昨日の晩何も食べませんでした",
        "きのうのばん、なにもたべませんでした。",
        "きのうのばんなにもたべませんでした"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「昨日の晩 何も食べませんでした。」— Khi dùng 何も (なにも), bỏ trợ từ を và chia động từ ở quá khứ phủ định 食べませんでした."
    },
    {
      id: "jp6-d3",
      viPrompt: "③ Tháng 3 năm ngoái, tôi đã cùng gia đình ngắm hoa ở Nhật.（お花見）",
      hint: "Tháng 3 năm ngoái = 去年の3月; cùng gia đình = 家族と; ở Nhật = 日本で; ngắm hoa đã qua = 花見をしました.",
      jpAnswer: "去年の３月、家族と日本で花見をしました。",
      readingAnswer: "きょねんのさんがつ、かぞくと にほんで はなみを しました。",
      romajiAnswer: "Kyonen no sangatsu, kazoku to Nihon de hanami o shimashita.",
      acceptedAnswers: [
        "去年の３月、家族と日本で花見をしました。",
        "去年の3月、家族と日本で花見をしました。",
        "去年の3月、家族と日本でお花見をしました。",
        "去年の３月、家族と日本でお花見をしました。",
        "去年の3月家族と日本で花見をしました",
        "きょねんのさんがつ、かぞくとにほんでおはなみをしました。",
        "きょねんのさんがつ、かぞくとにほんではなみをしました。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「去年の３月、家族と日本で花見をしました。」— と chỉ người cùng thực hiện (家族と), で chỉ địa điểm diễn ra hoạt động (日本で)."
    },
    {
      id: "jp6-d4",
      viPrompt: "④ Mọi người cùng ăn tối với tôi chứ?（いっしょに）",
      hint: "Mọi người = みなさん; rủ rê lịch sự = いっしょに + 晩ごはんを + 食べませんか.",
      jpAnswer: "みなさん、いっしょに晩ごはんをたべませんか。",
      readingAnswer: "みなさん、いっしょに ばんごはんを たべませんか。",
      romajiAnswer: "Minasan, issho ni bangohan o tabemasen ka.",
      acceptedAnswers: [
        "みなさん、いっしょに晩ごはんをたべませんか。",
        "みなさん、いっしょに晩ご飯を食べませんか。",
        "みなさん、一緒に晩ご飯を食べませんか。",
        "みなさん、一緒に晩ごはんを食べませんか。",
        "みなさん、いっしょにばんごはんをたべませんか",
        "皆さん、一緒に晩ご飯を食べませんか。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「みなさん、いっしょに晩ごはんをたべませんか。」— Mẫu いっしょに Vませんか dùng để mời/rủ mọi người cùng làm việc gì một cách lịch sự."
    },
    {
      id: "jp6-d5",
      viPrompt: "⑤ Vào dịp Tết cả gia đình mọi người cùng nhau dùng bữa. （みんなで）",
      hint: "Dịp Tết = 正月は (hoặc お正月は); cả gia đình cùng nhau = 家族みんなで; cùng dùng bữa thôi = 食事しましょう.",
      jpAnswer: "正月は家族みんなで食事しましょう。",
      readingAnswer: "しょうがつは かぞくみんなで しょくじしましょう。",
      romajiAnswer: "Shougatsu wa kazoku minna de shokuji shimashou.",
      acceptedAnswers: [
        "正月は家族みんなで食事しましょう。",
        "お正月は家族みんなで食事しましょう。",
        "正月は家族みんなで食事します。",
        "お正月は家族みんなで食事します。",
        "しょうがつはかぞくみんなでしょくじしましょう。",
        "正月は家族みんなで食事をしましょう。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「正月は家族みんなで食事しましょう。」— みんなで nghĩa là 'tất cả mọi người cùng nhau', đi với 食事しましょう (cùng dùng bữa)."
    }
  ],
  quiz: [
    {
      id: "jp6-q1",
      q: "毎朝、パンと 卵（　）食べます。",
      options: ["A. を", "B. で", "C. に", "D. へ"],
      correct: 0,
      explain: "Trợ từ を chỉ đối tượng trực tiếp của ngoại động từ 食べます (ăn bánh mì và trứng)."
    },
    {
      id: "jp6-q2",
      q: "昨日、駅（　）友だち（　）会いました。",
      options: ["A. で ／ を", "B. で ／ に", "C. に ／ を", "D. へ ／ と"],
      correct: 1,
      explain: "Nơi diễn ra hành động 'gặp' dùng で (駅で), và động từ 会います đi với trợ từ に chỉ người mà mình gặp (友だちに会いました)."
    },
    {
      id: "jp6-q3",
      q: "A:「今朝、何を 食べましたか。」 B:「いいえ、何（　）食べませんでした。」",
      options: ["A. を", "B. が", "C. も", "D. で"],
      correct: 2,
      explain: "Mẫu phủ định hoàn toàn「なにも + Vません/Vませんでした」(không ăn gì cả) dùng trợ từ も và bỏ を."
    },
    {
      id: "jp6-q4",
      q: "どこ（　）そのカメラを 買いましたか。",
      options: ["A. に", "B. へ", "C. を", "D. で"],
      correct: 3,
      explain: "Hỏi địa điểm diễn ra hành động mua sắm dùng どこで (Mua ở đâu?)."
    },
    {
      id: "jp6-q5",
      q: "Cụm từ nào dưới đây kết hợp ĐÚNG giữa danh từ và động từ?",
      options: [
        "A. 写真を 書きます",
        "B. 薬を 飲みます",
        "C. たばこを 食べます",
        "D. 音楽を 見ます"
      ],
      correct: 1,
      explain: "Trong tiếng Nhật, 'uống thuốc' nói là 薬を飲みます (kusuri o nomimasu). Ảnh thì 撮ります (chụp), thuốc lá thì 吸います (hút), âm nhạc thì 聞きます (nghe)."
    },
    {
      id: "jp6-q6",
      q: "A:「いっしょに 映画を 見ませんか。」 B:「ええ、（　）。」",
      options: ["A. 見ません", "B. 見ました", "C. 見ましょう", "D. 見ますか"],
      correct: 2,
      explain: "Khi đồng ý lời mời「いっしょに Vませんか」, ta đáp lại bằng「ええ、Vましょう」(Vâng, cùng xem thôi!)."
    },
    {
      id: "jp6-q7",
      q: "A:「土曜日、いっしょに テニスを しませんか。」 B:「すみません、土曜日は（　）…」",
      options: ["A. ちょっと", "B. いつも", "C. なにも", "D. みんなで"],
      correct: 0,
      explain: "「すみません、～は ちょっと…」là cách từ chối khéo léo chuẩn văn hóa Nhật khi không thể nhận lời mời."
    },
    {
      id: "jp6-q8",
      q: "Từ「お花見（おはなみ）」trong Bài 6 có nghĩa là gì?",
      options: [
        "A. Lễ đón năm mới",
        "B. Ngắm hoa anh đào",
        "C. Cửa hàng bán hoa",
        "D. Chụp ảnh phong cảnh"
      ],
      correct: 1,
      explain: "お花見 (HOA KIẾN) là hoạt động truyền thống ngắm hoa anh đào nở vào mùa xuân tại Nhật Bản."
    },
    {
      id: "jp6-q9",
      q: "Khi vào quán ăn Nhật và muốn gọi 1 bát cơm bò (牛丼 - ぎゅうどん), bạn nói câu nào tự nhiên nhất?",
      options: [
        "A. 牛丼を 食べませんか。",
        "B. 牛丼で 食事しましょう。",
        "C. 牛丼を お願いします。",
        "D. 牛丼は どこですか。"
      ],
      correct: 2,
      explain: "Theo phần Văn hóa Bài 6, mẫu gọi món tại quán ăn là「Món ăn + をください」hoặc「Món ăn + をお願いします」."
    },
    {
      id: "jp6-q10",
      q: "Chữ Hán của câu「庭で 新聞を 読みます」được đọc đúng là:",
      options: [
        "A. みせで しんぶんを よみます",
        "B. にわで しんぶんを よみます",
        "C. にわで てがみを かきます",
        "D. みせで ざっしを かいます"
      ],
      correct: 1,
      explain: "庭 đọc là にわ (sân vườn), 新聞 là しんぶん (báo), 読みます là よみます (đọc): 'Tôi đọc báo ở ngoài vườn'."
    }
  ]
});

window.registerJpLesson({
  lesson: 7,
  phaseId: "jp_p2",
  title: "Bài 07: Cách cho và nhận",
  summary: "① Phương tiện/Ngôn ngữ で Vます • ② 「Từ/Câu」は～語で何ですか • ③ Người に N を あげます/貸します… • ④ Người に(から) N を もらいます/借ります… • ⑤ もう Vましたか",
  videos: [
    "Bản sao của 01. Từ vựng.mp4_2.mp4",
    "Bản sao của 02. Ngữ pháp.mp4_2.mp4",
    "Bản sao của 04.Nâng cao Mina bài 7.mp4_2.mp4",
    "Bản sao của 05. Hội thoại 7.mp4_2.mp4",
    "Bản sao của 07. Đọc hiểu.mp4_2_2.mp4"
  ],
  vocab: [
    // 1. Động từ Cho – Nhận & Tác động (Section I & Mở rộng)
    { id: "jp7-v1", kana: "きります", kanji: "切ります", romaji: "kirimasu", hanViet: "THIẾT", meaning: "Cắt (Nhóm I)", group: "1. Động từ Cho – Nhận & Tác động" },
    { id: "jp7-v2", kana: "おくります", kanji: "送ります", romaji: "okurimasu", hanViet: "TỐNG", meaning: "Gửi [thư, quà, đồ] (Nhóm I)", group: "1. Động từ Cho – Nhận & Tác động" },
    { id: "jp7-v3", kana: "あげます", kanji: "", romaji: "agemasu", hanViet: "", meaning: "Cho, tặng (Nhóm II)", group: "1. Động từ Cho – Nhận & Tác động" },
    { id: "jp7-v4", kana: "もらいます", kanji: "", romaji: "moraimasu", hanViet: "", meaning: "Nhận (Nhóm I)", group: "1. Động từ Cho – Nhận & Tác động" },
    { id: "jp7-v5", kana: "くれます", kanji: "", romaji: "kuremasu", hanViet: "", meaning: "Cho, tặng [ai đó tặng cho tôi/người nhà tôi] (Nhóm II)", group: "1. Động từ Cho – Nhận & Tác động" },
    { id: "jp7-v6", kana: "かします", kanji: "貸します", romaji: "kashimasu", hanViet: "THẢI", meaning: "Cho mượn, cho vay (Nhóm I)", group: "1. Động từ Cho – Nhận & Tác động" },
    { id: "jp7-v7", kana: "かります", kanji: "借ります", romaji: "karimasu", hanViet: "TÁ", meaning: "Mượn, vay (Nhóm II)", group: "1. Động từ Cho – Nhận & Tác động" },
    { id: "jp7-v8", kana: "おしえます", kanji: "教えます", romaji: "oshiemasu", hanViet: "GIÁO", meaning: "Dạy, chỉ bảo (Nhóm II)", group: "1. Động từ Cho – Nhận & Tác động" },
    { id: "jp7-v9", kana: "ならいます", kanji: "習います", romaji: "naraimasu", hanViet: "TẬP", meaning: "Học, tập [từ thầy cô/ai đó] (Nhóm I)", group: "1. Động từ Cho – Nhận & Tác động" },
    { id: "jp7-v10", kana: "でんわをかけます", kanji: "電話をかけます", romaji: "denwa o kakemasu", hanViet: "ĐIỆN THOẠI", meaning: "Gọi điện thoại (Nhóm II)", group: "1. Động từ Cho – Nhận & Tác động" },

    // 2. Dụng cụ ăn uống & Đồ dùng (Section I)
    { id: "jp7-v11", kana: "て", kanji: "手", romaji: "te", hanViet: "THỦ", meaning: "Tay, bàn tay", group: "2. Dụng cụ & Đồ dùng" },
    { id: "jp7-v12", kana: "はし", kanji: "箸", romaji: "hashi", hanViet: "TRỨ", meaning: "Đũa", group: "2. Dụng cụ & Đồ dùng" },
    { id: "jp7-v13", kana: "スプーン", kanji: "", romaji: "supuun", hanViet: "", meaning: "Thìa, muỗng", group: "2. Dụng cụ & Đồ dùng" },
    { id: "jp7-v14", kana: "ナイフ", kanji: "", romaji: "naifu", hanViet: "", meaning: "Con dao", group: "2. Dụng cụ & Đồ dùng" },
    { id: "jp7-v15", kana: "フォーク", kanji: "", romaji: "fooku", hanViet: "", meaning: "Cái nĩa, dĩa", group: "2. Dụng cụ & Đồ dùng" },
    { id: "jp7-v16", kana: "はさみ", kanji: "鋏", romaji: "hasami", hanViet: "HIỆP", meaning: "Cái kéo", group: "2. Dụng cụ & Đồ dùng" },
    { id: "jp7-v17", kana: "おちゃわん", kanji: "お茶碗", romaji: "ochawan", hanViet: "TRÀ UYỂN", meaning: "Bát ăn cơm, chén trà", group: "2. Dụng cụ & Đồ dùng" },
    { id: "jp7-v18", kana: "かみ", kanji: "紙", romaji: "kami", hanViet: "CHỈ", meaning: "Giấy", group: "2. Dụng cụ & Đồ dùng" },

    // 3. Quà tặng, Gia đình & Đời sống (Section I)
    { id: "jp7-v19", kana: "はな", kanji: "花", romaji: "hana", hanViet: "HOA", meaning: "Hoa, bông hoa", group: "3. Quà tặng, Gia đình & Đời sống" },
    { id: "jp7-v20", kana: "シャツ", kanji: "", romaji: "shatsu", hanViet: "", meaning: "Áo sơ mi", group: "3. Quà tặng, Gia đình & Đời sống" },
    { id: "jp7-v21", kana: "プレゼント", kanji: "", romaji: "purezento", hanViet: "", meaning: "Quà tặng, món quà", group: "3. Quà tặng, Gia đình & Đời sống" },
    { id: "jp7-v22", kana: "クリスマス", kanji: "", romaji: "kurisumasu", hanViet: "", meaning: "Lễ Giáng Sinh", group: "3. Quà tặng, Gia đình & Đời sống" },
    { id: "jp7-v23", kana: "きっぷ", kanji: "切符", romaji: "kippu", hanViet: "THIẾT PHÙ", meaning: "Vé (tàu, xe)", group: "3. Quà tặng, Gia đình & Đời sống" },
    { id: "jp7-v24", kana: "ニュース", kanji: "", romaji: "nyuusu", hanViet: "", meaning: "Tin tức, bản tin", group: "3. Quà tặng, Gia đình & Đời sống" },
    { id: "jp7-v25", kana: "おかね", kanji: "お金", romaji: "okane", hanViet: "KIM", meaning: "Tiền, tiền bạc", group: "3. Quà tặng, Gia đình & Đời sống" },
    { id: "jp7-v26", kana: "ちち", kanji: "父", romaji: "chichi", hanViet: "PHỤ", meaning: "Bố (khi nói về bố của mình)", group: "3. Quà tặng, Gia đình & Đời sống" },
    { id: "jp7-v27", kana: "はは", kanji: "母", romaji: "haha", hanViet: "MẪU", meaning: "Mẹ (khi nói về mẹ của mình)", group: "3. Quà tặng, Gia đình & Đời sống" },
    { id: "jp7-v28", kana: "おとうさん", kanji: "お父さん", romaji: "otousan", hanViet: "PHỤ", meaning: "Bố (bố người khác hoặc gọi bố trực tiếp)", group: "3. Quà tặng, Gia đình & Đời sống" },
    { id: "jp7-v29", kana: "おかあさん", kanji: "お母さん", romaji: "okaasan", hanViet: "MẪU", meaning: "Mẹ (mẹ người khác hoặc gọi mẹ trực tiếp)", group: "3. Quà tặng, Gia đình & Đời sống" },

    // 4. Phó từ thời gian (Section I)
    { id: "jp7-v30", kana: "もう", kanji: "", romaji: "mou", hanViet: "", meaning: "Đã ~ rồi", group: "4. Phó từ thời gian" },
    { id: "jp7-v31", kana: "まだ", kanji: "", romaji: "mada", hanViet: "", meaning: "Chưa, vẫn còn", group: "4. Phó từ thời gian" },
    { id: "jp7-v32", kana: "これから", kanji: "", romaji: "korekara", hanViet: "", meaning: "Từ bây giờ, sắp sửa", group: "4. Phó từ thời gian" },
    { id: "jp7-v33", kana: "このあいだ", kanji: "この間", romaji: "konoaida", hanViet: "GIAN", meaning: "Vừa rồi, hôm nọ, bữa trước", group: "4. Phó từ thời gian" },

    // 5. Văn hóa – Chức vụ công ty 会社の役職 (Section IV)
    { id: "jp7-v34", kana: "かいしゃ", kanji: "会社", romaji: "kaisha", hanViet: "HỘI XÃ", meaning: "Công ty", group: "5. Văn hóa: Chức vụ trong công ty" },
    { id: "jp7-v35", kana: "やくしょく", kanji: "役職", romaji: "yakushoku", hanViet: "DỊCH CHỨC", meaning: "Chức vụ", group: "5. Văn hóa: Chức vụ trong công ty" },
    { id: "jp7-v36", kana: "かいちょう", kanji: "会長", romaji: "kaichou", hanViet: "HỘI TRƯỞNG", meaning: "Chủ tịch hội đồng quản trị", group: "5. Văn hóa: Chức vụ trong công ty" },
    { id: "jp7-v37", kana: "しゃちょう", kanji: "社長", romaji: "shachou", hanViet: "XÃ TRƯỞNG", meaning: "Giám đốc công ty", group: "5. Văn hóa: Chức vụ trong công ty" },
    { id: "jp7-v38", kana: "ぶちょう", kanji: "部長", romaji: "buchou", hanViet: "BỘ TRƯỞNG", meaning: "Trưởng phòng / Trưởng bộ phận", group: "5. Văn hóa: Chức vụ trong công ty" },
    { id: "jp7-v39", kana: "かちょう", kanji: "課長", romaji: "kachou", hanViet: "KHÓA TRƯỞNG", meaning: "Tổ trưởng, trưởng nhóm / Trưởng ban", group: "5. Văn hóa: Chức vụ trong công ty" },
    { id: "jp7-v40", kana: "しゃいん", kanji: "社員", romaji: "shain", hanViet: "XÃ VIÊN", meaning: "Nhân viên công ty", group: "5. Văn hóa: Chức vụ trong công ty" }
  ],
  grammar: [
    {
      id: "jp7-g1",
      pattern: "N (Công cụ / Phương tiện / Ngôn ngữ) で Vます",
      title: "1. Làm việc gì bằng công cụ, phương tiện hoặc ngôn ngữ nào",
      explain: "Trợ từ で đặt sau danh từ chỉ dụng cụ, công cụ, cách thức hoặc ngôn ngữ để diễn tả 'làm hành động V bằng N'.",
      notes: [
        "Câu hỏi công cụ: 何（なに）で Vますか (Làm bằng cái gì?).",
        "Câu hỏi ngôn ngữ: 何語（なにご）で Vますか (Viết/nói bằng tiếng gì?)."
      ],
      examples: [
        { jp: "はさみで 紙を 切ります。", reading: "はさみで かみを きります。", romaji: "Hasami de kami o kirimasu.", vi: "Tôi cắt giấy bằng kéo." },
        { jp: "日本人は 箸で ご飯を 食べます。", reading: "にほんじんは はしで ごはんを たべます。", romaji: "Nihonjin wa hashi de gohan o tabemasu.", vi: "Người Nhật ăn cơm bằng đũa." },
        { jp: "日本語で レポートを 書きます。", reading: "にほんごで レポートを かきます。", romaji: "Nihongo de repooto o kakimasu.", vi: "Tôi viết báo cáo bằng tiếng Nhật." }
      ]
    },
    {
      id: "jp7-g2",
      pattern: "「Từ / Câu」は ～語で 何ですか",
      title: "2. Hỏi cách nói một từ/câu bằng ngôn ngữ khác",
      explain: "Dùng khi muốn hỏi một từ hoặc một câu dịch sang tiếng Nhật, tiếng Anh, tiếng Việt... sẽ nói như thế nào.",
      notes: [
        "何 đọc là なん (nan) khi đứng ngay trước です.",
        "Trong hội thoại tự nhiên cũng có thể chỉ vào đồ vật và hỏi: これって 日本語で 何ですか (Cái này tiếng Nhật gọi là gì vậy?)."
      ],
      examples: [
        { jp: "「ありがとう」は 英語で 何ですか。―「Thank you」です。", reading: "「ありがとう」は えいごで なんですか。―「Thank you」です。", romaji: "'Arigatou' wa Eigo de nan desu ka. - 'Thank you' desu.", vi: "'Arigatou' trong tiếng Anh là gì? ― Là 'Thank you'." },
        { jp: "「Tết」は 日本語で 何ですか。―「お正月」です。", reading: "「Tết」は にほんごで なんですか。―「おしょうがつ」です。", romaji: "'Tet' wa Nihongo de nan desu ka. - 'Oshougatsu' desu.", vi: "'Tết' trong tiếng Nhật là gì? ― Là 'Oshougatsu'." }
      ]
    },
    {
      id: "jp7-g3",
      pattern: "N1 (Người nhận) に N2 を あげます / 貸します / 教えます…",
      title: "3. Tặng hoặc làm việc gì hướng tới ai (Trợ từ に chỉ người nhận)",
      explain: "Với các động từ hướng ra phía người khác như あげます (tặng), 貸します (cho mượn), 教えます (dạy), 書きます (viết cho), 送ります (gửi cho), 電話をかけます (gọi điện cho), người tiếp nhận N1 đi với trợ từ に.",
      notes: [
        "Câu hỏi người nhận: だれに N2 を あげますか (Tặng N2 cho ai?).",
        "Lưu ý quan trọng: KHÔNG dùng あげます khi người khác tặng cho TÔI (わたし). Trường hợp ai đó tặng cho tôi phải dùng くれます!"
      ],
      examples: [
        { jp: "誕生日に 母に 花と シャツを あげます。", reading: "たんじょうびに ははに はなと シャツを あげます。", romaji: "Tanjoubi ni haha ni hana to shatsu o agemasu.", vi: "Vào ngày sinh nhật, tôi tặng hoa và áo sơ mi cho mẹ." },
        { jp: "友だちに 日本語の 辞書を 貸しました。", reading: "ともだちに にほんごの じしょを かしました。", romaji: "Tomodachi ni Nihongo no jisho o kashimashita.", vi: "Tôi đã cho bạn mượn cuốn từ điển tiếng Nhật." },
        { jp: "毎晩、家族に 電話を かけます。", reading: "まいばん、かぞくに でんわを かけます。", romaji: "Maiban, kazoku ni denwa o kakemasu.", vi: "Mỗi tối tôi đều gọi điện thoại cho gia đình." }
      ]
    },
    {
      id: "jp7-g4",
      pattern: "N1 に (から) N2 を もらいます / 借ります / 習います (+ N1 が くれます)",
      title: "4. Nhận từ ai đó (もらいます) & Mở rộng Ai đó tặng cho tôi (くれます)",
      explain: "Với các động từ tiếp nhận như もらいます (nhận), 借ります (vay/mượn), 習います (học từ), nguồn phát xuất N1 đi với trợ từ に hoặc から.",
      notes: [
        "Khi N1 là một tổ chức (ngân hàng 銀行, trường học 学校, công ty 会社), thường dùng から thay vì に: 銀行から お金を 借りました (Vay tiền từ ngân hàng).",
        "Mở rộng Dũng Mori — Bộ 3 Cho & Nhận: ① (わたしは) 人に あげます (Tôi tặng người khác) • ② (わたしは) 人に/から もらいます (Tôi nhận từ người khác) • ③ 人が (わたしに) くれます (Người khác tặng cho tôi; câu hỏi: だれが くれましたか)."
      ],
      examples: [
        { jp: "私は 彼氏に 時計を もらいました。", reading: "わたしは かれしに とけいを もらいました。", romaji: "Watashi wa kareshi ni tokei o moraimashita.", vi: "Tôi đã nhận được chiếc đồng hồ từ bạn trai." },
        { jp: "パク先生に 日本語を 習いました。", reading: "パクせんせいに にほんごを ならいました。", romaji: "Paku-sensei ni Nihongo o naraimashita.", vi: "Tôi đã học tiếng Nhật từ thầy Park." },
        { jp: "いい靴ですね。だれが くれましたか。― 誕生日に 父が くれました。", reading: "いいくつですね。だれが くれましたか。― たんじょうびに ちちが くれました。", romaji: "Ii kutsu desu ne. Dare ga kuremashita ka. - Tanjoubi ni chichi ga kuremashita.", vi: "Đôi giày đẹp quá nhỉ. Ai tặng bạn vậy? ― Bố tặng cho mình nhân dịp sinh nhật đấy." }
      ]
    },
    {
      id: "jp7-g5",
      pattern: "もう Vましたか",
      title: "5. Bạn đã làm ~ rồi phải không? (もう vs まだです)",
      explain: "Phó từ もう đi với động từ quá khứ Vましたか dùng để hỏi xem một hành động đã hoàn tất tính đến thời điểm hiện tại hay chưa.",
      notes: [
        "Nếu ĐÃ làm rồi: はい、もう Vました。(Vâng, tôi đã làm rồi.)",
        "Nếu CHƯA làm: いいえ、まだです。これから Vます。(Chưa, vẫn chưa ạ. Bây giờ tôi mới chuẩn bị làm.) — TUYỆT ĐỐI không trả lời いいえ、Vませんでした (vì Vませんでした chỉ việc trong quá khứ đã quyết định không xảy ra)."
      ],
      examples: [
        { jp: "もう 朝ごはんを 食べましたか。― はい、もう 食べました。", reading: "もう あさごはんを たべましたか。― はい、もう たべました。", romaji: "Mou asagohan o tabemashita ka. - Hai, mou tabemashita.", vi: "Bạn đã ăn sáng chưa? ― Vâng, tôi ăn rồi." },
        { jp: "もう 家族に 手紙を 送りましたか。― いいえ、まだです。これから 送ります。", reading: "もう かぞくに てがみを おくりましたか。― いいえ、まだです。これから おくります。", romaji: "Mou kazoku ni tegami o okurimashita ka. - Iie, mada desu. Korekara okurimasu.", vi: "Bạn đã gửi thư cho gia đình chưa? ― Chưa, vẫn chưa. Bây giờ tôi sẽ gửi." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại Bài 07: Món quà từ Giám đốc và bữa trưa văn phòng",
    contextVi: "Giờ nghỉ trưa tại công ty Nhật, Yamada hỏi thăm Lan về việc gửi báo cáo và khen chiếc cốc trà đẹp mà Lan đang dùng.",
    lines: [
      {
        speaker: "山田",
        jp: "ランさん、もう 課長に 日本語で レポートを 送りましたか。",
        reading: "ランさん、もう かちょうに にほんごで レポートを おくりましたか。",
        romaji: "Ran-san, mou kachou ni Nihongo de repooto o okurimashita ka.",
        vi: "Lan ơi, bạn đã gửi báo cáo bằng tiếng Nhật cho Tổ trưởng chưa?"
      },
      {
        speaker: "ラン",
        jp: "いいえ、まだです。これから メールで 送ります。",
        reading: "いいえ、まだです。これから メールで おくります。",
        romaji: "Iie, mada desu. Korekara meeru de okurimasu.",
        vi: "Dạ vẫn chưa ạ. Bây giờ mình chuẩn bị gửi qua email đây."
      },
      {
        speaker: "山田",
        jp: "そうですか。ところで、すてきな お茶碗ですね。どこで 買いましたか。",
        reading: "そうですか。ところで、すてきな おちゃわんですね。どこで かいましたか。",
        romaji: "Sou desu ka. Tokorode, suteki na ochawan desu ne. Doko de kaimashita ka.",
        vi: "Vậy à. Nhân tiện, chiếc chén trà đẹp quá nhỉ. Bạn mua ở đâu thế?"
      },
      {
        speaker: "ラン",
        jp: "いいえ、この間、誕生日に 社長に もらいました。",
        reading: "いいえ、このあいだ、たんじょうびに しゃちょうに もらいました。",
        romaji: "Iie, konoaida, tanjoubi ni shachou ni moraimashita.",
        vi: "Không phải mình mua đâu, hôm vừa rồi nhân dịp sinh nhật mình được Giám đốc tặng đấy."
      },
      {
        speaker: "山田",
        jp: "へえ、社長が くれましたか！いいですね。ランさん、もう 昼ご飯を 食べましたか。",
        reading: "へえ、しゃちょうが くれましたか！いいですね。ランさん、もう ひるごはんを たべましたか。",
        romaji: "Hee, shachou ga kuremashita ka! Ii desu ne. Ran-san, mou hirugohan o tabemashita ka.",
        vi: "Ồ, Giám đốc tặng cho bạn à! Tuyệt thật đấy. Lan đã ăn trưa chưa?"
      },
      {
        speaker: "ラン",
        jp: "まだです。レポートが 終わりましたから、一緒に レストランへ 行きましょう！",
        reading: "まだです。レポートが おわりましたから、いっしょに レストランへ いきましょう！",
        romaji: "Mada desu. Repooto ga owarimashita kara, issho ni resutoran e ikimashou!",
        vi: "Mình vẫn chưa. Xong báo cáo rồi nên chúng mình cùng đi nhà hàng nhé!"
      }
    ]
  },
  drills: [
    {
      id: "jp7-d1",
      viPrompt: "① Giáng Sinh năm ngoái, tôi đã tặng cho người yêu áo sơ mi. （シャツ）",
      hint: "Giáng Sinh năm ngoái = 去年のクリスマス; người yêu = 恋人 (こいびと) + に; tặng = シャツをあげました.",
      jpAnswer: "去年のクリスマス、恋人にシャツをあげました。",
      readingAnswer: "きょねんのクリスマス、こいびとに シャツを あげました。",
      romajiAnswer: "Kyonen no Kurisumasu, koibito ni shatsu o agemashita.",
      acceptedAnswers: [
        "去年のクリスマス、恋人にシャツをあげました。",
        "去年のクリスマス、恋人にシャツをあげました",
        "去年のクリスマスに恋人にシャツをあげました。",
        "きょねんのクリスマス、こいびとにシャツをあげました。",
        "去年のクリスマス、彼氏にシャツをあげました。",
        "去年のクリスマス、彼女にシャツをあげました。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「去年のクリスマス、恋人にシャツをあげました。」— Người nhận (恋人) đi với trợ từ に, món quà (シャツ) đi với を + あげました."
    },
    {
      id: "jp7-d2",
      viPrompt: "② Bữa trước tôi có tặng bạn tôi một món quà. （この間）",
      hint: "Bữa trước / vừa rồi = この間 (このあいだ); tặng quà cho bạn = 友達にプレゼントをあげました.",
      jpAnswer: "この間、友達にプレゼントをあげました。",
      readingAnswer: "このあいだ、ともだちに プレゼントを あげました。",
      romajiAnswer: "Konoaida, tomodachi ni purezento o agemashita.",
      acceptedAnswers: [
        "この間、友達にプレゼントをあげました。",
        "この間、友達にプレゼントをあげました",
        "この間、友だちにプレゼントをあげました。",
        "このあいだ、ともだちにプレゼントをあげました。",
        "このあいだ、友達にプレゼントをあげました。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「この間、友達にプレゼントをあげました。」— この間 (このあいだ) chỉ thời điểm vừa mới qua nên động từ chia ở quá khứ あげました."
    },
    {
      id: "jp7-d3",
      viPrompt: "③ Tôi đã viết bức thư bằng tiếng Nhật cho cô giáo.（手紙）",
      hint: "Cho cô giáo = 先生に; bằng tiếng Nhật = 日本語で; đã viết thư = 手紙を書きました.",
      jpAnswer: "先生に日本語で手紙を書きました。",
      readingAnswer: "せんせいに にほんごで てがみを かきました。",
      romajiAnswer: "Sensei ni Nihongo de tegami o kakimashita.",
      acceptedAnswers: [
        "先生に日本語で手紙を書きました。",
        "先生に日本語で手紙を書きました",
        "日本語で先生に手紙を書きました。",
        "せんせいににほんごでてがみをかきました。",
        "私は先生に日本語で手紙を書きました。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「先生に日本語で手紙を書きました。」— Kết hợp cả 3 trợ từ cốt lõi: に (người nhận), で (ngôn ngữ/phương tiện), を (tân ngữ)."
    },
    {
      id: "jp7-d4",
      viPrompt: "④ “Người yêu” trong tiếng Nhật là gì? （日本語で）",
      hint: "Mẫu hỏi nghĩa từ vựng: 「Người yêu」は + 日本語で + 何ですか.",
      jpAnswer: "「Người yêu」は日本語で何ですか。",
      readingAnswer: "「Người yêu」は にほんごで なんですか。",
      romajiAnswer: "'Nguoi yeu' wa Nihongo de nan desu ka.",
      acceptedAnswers: [
        "「Người yêu」は日本語で何ですか。",
        "“Người yêu”は日本語で何ですか。",
        "“Người yêu”は 日本語で何ですか。",
        "\"Người yêu\"は日本語で何ですか。",
        "「Người yêu」は日本語でなんですか。",
        "「Người yêu」は日本語で何ですか"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「“Người yêu”は 日本語で何ですか。」(Câu trả lời là「恋人（こいびと）」です)."
    },
    {
      id: "jp7-d5",
      viPrompt: "⑤ Cậu đã làm bài tập chưa? （もう）",
      hint: "Mẫu hỏi hành động đã hoàn tất chưa: もう + 宿題を + しましたか.",
      jpAnswer: "もう宿題をしましたか。",
      readingAnswer: "もう しゅくだいを しましたか。",
      romajiAnswer: "Mou shukudai o shimashita ka.",
      acceptedAnswers: [
        "もう宿題をしましたか。",
        "もう宿題をしましたか",
        "もう、宿題をしましたか。",
        "もうしゅくだいをしましたか。",
        "もうしゅくだいをしましたか"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「もう宿題をしましたか。」— Nếu chưa làm thì trả lời「いいえ、まだです。これからします。」."
    }
  ],
  quiz: [
    {
      id: "jp7-q1",
      q: "インド人は 手（　）ご飯を 食べます。",
      options: ["A. を", "B. に", "C. で", "D. から"],
      correct: 2,
      explain: "Trợ từ で chỉ công cụ/cách thức thực hiện hành động: 手で 食べます (ăn bằng tay)."
    },
    {
      id: "jp7-q2",
      q: "「ありがとう」は ベトナム語（　）何ですか。",
      options: ["A. に", "B. で", "C. の", "D. は"],
      correct: 1,
      explain: "Mẫu hỏi từ/câu bằng một ngôn ngữ nào đó luôn dùng「～語で 何ですか」."
    },
    {
      id: "jp7-q3",
      q: "私は 田中さん（　）日本語の 本を 貸しました。",
      options: ["A. に", "B. で", "C. を", "D. が"],
      correct: 0,
      explain: "Động từ 貸します (cho mượn) hướng tới người nhận nên người nhận đi với trợ từ に (cho anh Tanaka mượn)."
    },
    {
      id: "jp7-q4",
      q: "私は 銀行（　）お金を 借りました。",
      options: ["A. で", "B. を", "C. へ", "D. から"],
      correct: 3,
      explain: "Khi vay/nhận từ một cơ quan, tổ chức như ngân hàng (銀行), trợ từ から được ưu tiên dùng để chỉ nguồn xuất phát."
    },
    {
      id: "jp7-q5",
      q: "A:「すてきな シャツですね。だれが（　）か。」 B:「母が くれました。」",
      options: ["A. あげました", "B. もらいました", "C. くれました", "D. かしました"],
      correct: 2,
      explain: "Chủ ngữ là だれが (ai tặng cho BẠN vậy?) và câu trả lời là 母が くれました nên động từ phải là くれました (không dùng あげました khi người khác tặng cho mình/người nghe)."
    },
    {
      id: "jp7-q6",
      q: "A:「もう 昼ご飯を 食べましたか。」 B:「いいえ、（　）。これから 食べます。」",
      options: [
        "A. 食べませんでした",
        "B. まだです",
        "C. もうです",
        "D. 食べません"
      ],
      correct: 1,
      explain: "Đối với câu hỏi「もう Vましたか」, khi vẫn chưa làm thì trả lời chuẩn là「いいえ、まだです」(Chưa, vẫn chưa)."
    },
    {
      id: "jp7-q7",
      q: "Nhungさんは パク先生に 韓国語を（　）。",
      options: [
        "A. 習いました",
        "B. 教えました",
        "C. 切りました",
        "D. かけました"
      ],
      correct: 0,
      explain: "Với パク先生 (thầy Park), Nhung là học trò đi học tiếng Hàn từ thầy nên dùng 習いました (đã học từ thầy Park)."
    },
    {
      id: "jp7-q8",
      q: "（　）で 肉を 切ります。",
      options: ["A. スプーン", "B. ナイフ", "C. お茶碗", "D. きっぷ"],
      correct: 1,
      explain: "ナイフ (dao) dùng để cắt thịt (肉を切ります). スプーン = thìa, お茶碗 = bát cơm, きっぷ = vé."
    },
    {
      id: "jp7-q9",
      q: "Khi nói chuyện với người ngoài công ty/gia đình về mẹ ruột của chính mình, bạn dùng từ nào?",
      options: ["A. お母さん", "B. 母（はは）", "C. 父（ちち）", "D. お父さん"],
      correct: 1,
      explain: "Trong tiếng Nhật, khi khiêm nhường nói về mẹ ruột của mình với người khác ta dùng 母 (はは), còn お母さん dùng để gọi mẹ trực tiếp hoặc nói về mẹ người khác."
    },
    {
      id: "jp7-q10",
      q: "Trong văn hóa doanh nghiệp Nhật Bản (Phần IV Bài 7), thứ tự chức vụ từ CAO xuống THẤP nào sau đây là ĐÚNG?",
      options: [
        "A. 社長 → 会長 → 課長 → 部長 → 社員",
        "B. 会長 → 社長 → 部長 → 課長 → 社員",
        "C. 部長 → 課長 → 社長 → 会長 → 社員",
        "D. 会長 → 部長 → 社長 → 社員 → 課長"
      ],
      correct: 1,
      explain: "Thứ tự chuẩn từ cao xuống thấp: 会長 (Chủ tịch) → 社長 (Giám đốc) → 部長 (Trưởng phòng) → 課長 (Tổ trưởng/Trưởng nhóm) → 社員 (Nhân viên)."
    }
  ]
});

window.registerJpLesson({
  lesson: 8,
  phaseId: "jp_p2",
  title: "Bài 08: Cuộc sống thành phố và nông thôn",
  summary: "① Tính từ đuôi い & đuôi な • ② Khẳng định, phủ định & bổ nghĩa danh từ • ③ Liên từ そして & が • ④ Từ để hỏi どう・どんな・どれ",
  videos: [
    "Bản sao của 01.Từ vựng.mp4_2.mp4",
    "Bản sao của 02. Ngữ pháp.mp4_2_2.mp4",
    "Bản sao của 04. Nâng cao Mina bài 7 - Xấu vãi- đẹp dã man- - Cách sử dụng は・が.mp4_2.mp4",
    "Bản sao của 05. Hội thoại 8.mp4_2.mp4",
    "Bản sao của 06. Nghe hiểu.mp4_2.mp4",
    "Bản sao của 07. Đọc hiểu.mp4"
  ],
  vocab: [
    // 1. Tính từ đuôi な (Section I)
    { id: "jp8-v1", kana: "ハンサム [な]", kanji: "", romaji: "hansamu [na]", hanViet: "", meaning: "Đẹp trai", group: "1. Tính từ đuôi な" },
    { id: "jp8-v2", kana: "きれい [な]", kanji: "綺麗", romaji: "kirei [na]", hanViet: "KỲ LỆ", meaning: "Đẹp, xinh đẹp, sạch sẽ (Lưu ý: Tính từ đuôi な!)", group: "1. Tính từ đuôi な" },
    { id: "jp8-v3", kana: "しずか [な]", kanji: "静か", romaji: "shizuka [na]", hanViet: "TĨNH", meaning: "Yên tĩnh", group: "1. Tính từ đuôi な" },
    { id: "jp8-v4", kana: "にぎやか [な]", kanji: "賑やか", romaji: "nigiyaka [na]", hanViet: "CHẤN", meaning: "Náo nhiệt, nhộn nhịp", group: "1. Tính từ đuôi な" },
    { id: "jp8-v5", kana: "ゆうめい [な]", kanji: "有名", romaji: "yuumei [na]", hanViet: "HỮU DANH", meaning: "Nổi tiếng (Lưu ý: Tính từ đuôi な!)", group: "1. Tính từ đuôi な" },
    { id: "jp8-v6", kana: "しんせつ [な]", kanji: "親切", romaji: "shinsetsu [na]", hanViet: "THÂN THIẾT", meaning: "Tốt bụng, tử tế, thân thiện", group: "1. Tính từ đuôi な" },
    { id: "jp8-v7", kana: "げんき [な]", kanji: "元気", romaji: "genki [na]", hanViet: "NGUYÊN KHÍ", meaning: "Khỏe mạnh, tràn đầy năng lượng", group: "1. Tính từ đuôi な" },
    { id: "jp8-v8", kana: "ひま [な]", kanji: "暇", romaji: "hima [na]", hanViet: "NHÀN", meaning: "Rảnh rỗi", group: "1. Tính từ đuôi な" },
    { id: "jp8-v9", kana: "べんり [な]", kanji: "便利", romaji: "benri [na]", hanViet: "TIỆN LỢI", meaning: "Tiện lợi, thuận tiện", group: "1. Tính từ đuôi な" },
    { id: "jp8-v10", kana: "たいせつ [な]", kanji: "大切", romaji: "taisetsu [na]", hanViet: "ĐẠI THIẾT", meaning: "Quan trọng, quý giá", group: "1. Tính từ đuôi な" },
    { id: "jp8-v11", kana: "イケメン [な]", kanji: "", romaji: "ikemen [na]", hanViet: "", meaning: "Đẹp trai, soái ca (khẩu ngữ thông dụng)", group: "1. Tính từ đuôi な" },
    { id: "jp8-v12", kana: "ブサイク [な]", kanji: "", romaji: "busaiku [na]", hanViet: "", meaning: "Xấu xí (khẩu ngữ)", group: "1. Tính từ đuôi な" },

    // 2. Tính từ đuôi い (Section I)
    { id: "jp8-v13", kana: "おおきい", kanji: "大きい", romaji: "ookii", hanViet: "ĐẠI", meaning: "To, lớn", group: "2. Tính từ đuôi い" },
    { id: "jp8-v14", kana: "ちいさい", kanji: "小さい", romaji: "chiisai", hanViet: "TIỂU", meaning: "Nhỏ, bé", group: "2. Tính từ đuôi い" },
    { id: "jp8-v15", kana: "あたらしい", kanji: "新しい", romaji: "atarashii", hanViet: "TÂN", meaning: "Mới", group: "2. Tính từ đuôi い" },
    { id: "jp8-v16", kana: "ふるい", kanji: "古い", romaji: "furui", hanViet: "CỔ", meaning: "Cũ (không dùng cho tuổi người)", group: "2. Tính từ đuôi い" },
    { id: "jp8-v17", kana: "いい（よい）", kanji: "良い", romaji: "ii (yoi)", hanViet: "LƯƠNG", meaning: "Tốt, đẹp (Phủ định bắt buộc đổi thành よくない)", group: "2. Tính từ đuôi い" },
    { id: "jp8-v18", kana: "わるい", kanji: "悪い", romaji: "warui", hanViet: "ÁC", meaning: "Xấu", group: "2. Tính từ đuôi い" },
    { id: "jp8-v19", kana: "あつい", kanji: "暑い・熱い", romaji: "atsui", hanViet: "THỬ / NHIỆT", meaning: "Nóng (暑い: thời tiết; 熱い: đồ ăn uống/cảm giác chạm)", group: "2. Tính từ đuôi い" },
    { id: "jp8-v20", kana: "さむい", kanji: "寒い", romaji: "samui", hanViet: "HÀN", meaning: "Lạnh, rét (chỉ dùng cho thời tiết)", group: "2. Tính từ đuôi い" },
    { id: "jp8-v21", kana: "つめたい", kanji: "冷たい", romaji: "tsumetai", hanViet: "LÃNH", meaning: "Lạnh, mát buốt (dùng cho đồ uống, bàn tay, cảm giác chạm)", group: "2. Tính từ đuôi い" },
    { id: "jp8-v22", kana: "むずかしい", kanji: "難しい", romaji: "muzukashii", hanViet: "NAN", meaning: "Khó", group: "2. Tính từ đuôi い" },
    { id: "jp8-v23", kana: "やさしい", kanji: "易しい・優しい", romaji: "yasashii", hanViet: "DỊ / ƯU", meaning: "Dễ (易しい) / Dịu dàng, hiền lành (優しい)", group: "2. Tính từ đuôi い" },
    { id: "jp8-v24", kana: "たかい", kanji: "高い", romaji: "takai", hanViet: "CAO", meaning: "Cao / Đắt", group: "2. Tính từ đuôi い" },
    { id: "jp8-v25", kana: "やすい", kanji: "安い", romaji: "yasui", hanViet: "AN", meaning: "Rẻ", group: "2. Tính từ đuôi い" },
    { id: "jp8-v26", kana: "ひくい", kanji: "低い", romaji: "hikui", hanViet: "ĐÊ", meaning: "Thấp", group: "2. Tính từ đuôi い" },
    { id: "jp8-v27", kana: "おもしろい", kanji: "面白い", romaji: "omoshiroi", hanViet: "DIỆN BẠCH", meaning: "Thú vị, hay, hài hước", group: "2. Tính từ đuôi い" },
    { id: "jp8-v28", kana: "おいしい", kanji: "美味しい", romaji: "oishii", hanViet: "MỸ VỊ", meaning: "Ngon", group: "2. Tính từ đuôi い" },
    { id: "jp8-v29", kana: "いそがしい", kanji: "忙しい", romaji: "isogashii", hanViet: "MANG", meaning: "Bận rộn", group: "2. Tính từ đuôi い" },
    { id: "jp8-v30", kana: "たのしい", kanji: "楽しい", romaji: "tanoshii", hanViet: "LẠC", meaning: "Vui vẻ", group: "2. Tính từ đuôi い" },
    { id: "jp8-v31", kana: "あかるい", kanji: "明るい", romaji: "akarui", hanViet: "MINH", meaning: "Sáng sủa, tươi sáng", group: "2. Tính từ đuôi い" },
    { id: "jp8-v32", kana: "くらい", kanji: "暗い", romaji: "kurai", hanViet: "ÁM", meaning: "Tối, u ám", group: "2. Tính từ đuôi い" },
    { id: "jp8-v33", kana: "すごい", kanji: "凄い", romaji: "sugoi", hanViet: "THÊ", meaning: "Giỏi, xuất sắc, tuyệt vời", group: "2. Tính từ đuôi い" },
    { id: "jp8-v34", kana: "しろい", kanji: "白い", romaji: "shiroi", hanViet: "BẠCH", meaning: "Màu trắng", group: "2. Tính từ đuôi い" },
    { id: "jp8-v35", kana: "くろい", kanji: "黒い", romaji: "kuroi", hanViet: "HẮC", meaning: "Màu đen", group: "2. Tính từ đuôi い" },
    { id: "jp8-v36", kana: "あかい", kanji: "赤い", romaji: "akai", hanViet: "XÍCH", meaning: "Màu đỏ", group: "2. Tính từ đuôi い" },
    { id: "jp8-v37", kana: "あおい", kanji: "青い", romaji: "aoi", hanViet: "THANH", meaning: "Màu xanh da trời", group: "2. Tính từ đuôi い" },

    // 3. Danh từ, Từ để hỏi, Phó từ & Liên từ (Section I)
    { id: "jp8-v38", kana: "さくら", kanji: "桜", romaji: "sakura", hanViet: "ANH", meaning: "Hoa anh đào", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v39", kana: "やま／ふじさん", kanji: "山／富士山", romaji: "yama / Fujisan", hanViet: "SƠN / PHÚ SĨ SƠN", meaning: "Núi / Núi Phú Sĩ", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v40", kana: "まち", kanji: "町", romaji: "machi", hanViet: "ĐINH", meaning: "Thị trấn, thành phố, phố phường", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v41", kana: "たべもの", kanji: "食べ物", romaji: "tabemono", hanViet: "THỰC VẬT", meaning: "Đồ ăn, thức ăn", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v42", kana: "ところ", kanji: "所", romaji: "tokoro", hanViet: "SỞ", meaning: "Nơi, chỗ", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v43", kana: "りょう", kanji: "寮", romaji: "ryou", hanViet: "LIÊU", meaning: "Ký túc xá", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v44", kana: "せいかつ", kanji: "生活", romaji: "seikatsu", hanViet: "SINH HOẠT", meaning: "Cuộc sống, sinh hoạt, đời sống", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v45", kana: "おしごと", kanji: "お仕事", romaji: "oshigoto", hanViet: "SĨ SỰ", meaning: "Công việc", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v46", kana: "きもの", kanji: "着物", romaji: "kimono", hanViet: "TRƯỚC VẬT", meaning: "Trang phục truyền thống Kimono", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v47", kana: "きかい", kanji: "機械", romaji: "kikai", hanViet: "CƠ GIỚI", meaning: "Máy móc, cỗ máy", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v48", kana: "パスポート", kanji: "", romaji: "pasupooto", hanViet: "", meaning: "Hộ chiếu", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v49", kana: "スピーチ", kanji: "", romaji: "supiichi", hanViet: "", meaning: "Bài phát biểu, bài diễn thuyết", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v50", kana: "どう", kanji: "", romaji: "dou", hanViet: "", meaning: "Thế nào, ra sao", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v51", kana: "どんな～", kanji: "", romaji: "donna~", hanViet: "", meaning: "~ như thế nào (đứng trước danh từ)", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v52", kana: "どれ", kanji: "", romaji: "dore", hanViet: "", meaning: "Cái nào (chọn từ 3 vật trở lên)", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v53", kana: "とても", kanji: "", romaji: "totemo", hanViet: "", meaning: "Rất (đi với khẳng định)", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v54", kana: "あまり", kanji: "", romaji: "amari", hanViet: "", meaning: "Không ~ lắm (đi với phủ định)", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v55", kana: "そして", kanji: "", romaji: "soshite", hanViet: "", meaning: "Và, hơn nữa (nối 2 câu cùng chiều)", group: "3. Danh từ, Phó từ & Liên từ" },
    { id: "jp8-v56", kana: "～が、～", kanji: "", romaji: "~ga, ~", hanViet: "", meaning: "Tuy nhiên ~, nhưng ~ (nối 2 vế trái chiều)", group: "3. Danh từ, Phó từ & Liên từ" },

    // 4. Văn hóa – Cảm xúc 気持ち (Section IV)
    { id: "jp8-v57", kana: "きもちがいい", kanji: "気持ちがいい", romaji: "kimochi ga ii", hanViet: "KHÍ TRÌ", meaning: "Sảng khoái, dễ chịu, tâm trạng tốt", group: "4. Văn hóa: Từ vựng chỉ cảm xúc" },
    { id: "jp8-v58", kana: "しあわせ [な]", kanji: "幸せ", romaji: "shiawase [na]", hanViet: "HẠNH", meaning: "Hạnh phúc", group: "4. Văn hóa: Từ vựng chỉ cảm xúc" },
    { id: "jp8-v59", kana: "かんどう", kanji: "感動", romaji: "kandou", hanViet: "CẢM ĐỘNG", meaning: "Cảm động, xúc động", group: "4. Văn hóa: Từ vựng chỉ cảm xúc" },
    { id: "jp8-v60", kana: "わくわくします", kanji: "", romaji: "wakuwaku shimasu", hanViet: "", meaning: "Háo hức, hồi hộp mong chờ", group: "4. Văn hóa: Từ vựng chỉ cảm xúc" },
    { id: "jp8-v61", kana: "ほっとします", kanji: "", romaji: "hotto shimasu", hanViet: "", meaning: "Thở phào nhẹ nhõm", group: "4. Văn hóa: Từ vựng chỉ cảm xúc" },
    { id: "jp8-v62", kana: "えがお", kanji: "笑顔", romaji: "egao", hanViet: "TIẾU NHAN", meaning: "Nụ cười, gương mặt tươi cười", group: "4. Văn hóa: Từ vựng chỉ cảm xúc" }
  ],
  grammar: [
    {
      id: "jp8-g1",
      pattern: "N は Aい です ／ N は A(な) です",
      title: "1. Hai nhóm Tính từ (Đuôi い & Đuôi な) ở thể Khẳng định + とても",
      explain: "Tiếng Nhật chia tính từ thành 2 nhóm: Tính từ đuôi い (tận cùng bằng い như 大きい, 高い, おいしい) và Tính từ đuôi な (như 静か[な], 親切[な], 便利[な]). Khi đứng cuối câu làm vị ngữ khẳng định, tính từ đuôi い giữ nguyên い + です, còn tính từ đuôi な BỎ な + です.",
      notes: [
        "Bẫy kinh điển JLPT N5: きれい (đẹp/sạch) và ゆうめい (nổi tiếng) tuy kết thúc bằng chữ い nhưng là TÍNH TỪ ĐUÔI な (綺麗・有名)!",
        "Phó từ chỉ mức độ cao: とても + Tính từ (Rất ~). Trong hội thoại thân mật giới trẻ (bài giảng nâng cao Dũng Mori), người Nhật hay nói めっちゃ / ちょう (cực kỳ, dã man): めっちゃ かわいい！"
      ],
      examples: [
        { jp: "富士山は とても 高いです。", reading: "ふじさんは とても たかいです。", romaji: "Fujisan wa totemo takai desu.", vi: "Núi Phú Sĩ rất cao." },
        { jp: "京都は とても きれいです。", reading: "きょうとは とても きれいです。", romaji: "Kyouto wa totemo kirei desu.", vi: "Kyoto rất đẹp. (Bỏ な trước です!)" }
      ]
    },
    {
      id: "jp8-g2",
      pattern: "Aくないです ／ Aじゃありません & あまり + Phủ định",
      title: "2. Phủ định của Tính từ & Cấu trúc あまり～ない (Không ~ lắm)",
      explain: "Cách chia phủ định hiện tại của 2 nhóm tính từ hoàn toàn khác nhau: Tính từ đuôi い bỏ い + くないです; Tính từ đuôi な bỏ な + じゃありません (hoặc ではありません).",
      notes: [
        "Trường hợp đặc biệt bắt buộc thuộc lòng: いい (tốt) → よくないです (KHÔNG nói いくないです!).",
        "Phó từ あまり luôn đi kèm vị ngữ PHỦ ĐỊNH để diễn tả mức độ nhẹ: 'không ~ lắm / không ~ mấy'."
      ],
      examples: [
        { jp: "このスープは あまり 熱くないです。", reading: "このスープは あまり あつくないです。", romaji: "Kono suupu wa amari atsukunai desu.", vi: "Món súp này không nóng lắm." },
        { jp: "この本は いいですか。― いいえ、あまり よくないです。", reading: "このほんは いいですか。― いいえ、あまり よくないです。", romaji: "Kono hon wa ii desu ka. - Iie, amari yokunai desu.", vi: "Cuốn sách này có hay không? ― Không, không hay lắm." },
        { jp: "私の部屋は あまり きれいじゃありません。", reading: "わたしのへやは あまり きれいじゃありません。", romaji: "Watashi no heya wa amari kirei ja arimasen.", vi: "Phòng của tôi không sạch đẹp lắm." }
      ]
    },
    {
      id: "jp8-g3",
      pattern: "Aい + N ／ Aな + N",
      title: "3. Tính từ bổ nghĩa trực tiếp cho Danh từ",
      explain: "Trong tiếng Nhật, tính từ luôn đứng TRƯỚC danh từ mà nó bổ nghĩa. Tính từ đuôi い ghép trực tiếp với danh từ (Aい + N), còn tính từ đuôi な phải GIỮ NGUYÊN な trước danh từ (Aな + N).",
      notes: [
        "Ví dụ: 高い山 (ngọn núi cao — Aい), にぎやかな町 (thành phố náo nhiệt — Aな), きれいな人 (người đẹp — Aな)."
      ],
      examples: [
        { jp: "ハノイは にぎやかな 町です。", reading: "ハノイは にぎやかな まちです。", romaji: "Hanoi wa nigiyaka na machi desu.", vi: "Hà Nội là một thành phố nhộn nhịp." },
        { jp: "パク先生は 親切な 人です。", reading: "パクせんせいは しんせつな ひとです。", romaji: "Paku-sensei wa shinsetsu na hito desu.", vi: "Thầy Park là một người tốt bụng." },
        { jp: "これは おもしろい 本です。", reading: "これは おもしろい ほんです。", romaji: "Kore wa omoshiroi hon desu.", vi: "Đây là một quyển sách thú vị." }
      ]
    },
    {
      id: "jp8-g4",
      pattern: "S1。そして、S2。 ／ S1 が、S2。",
      title: "4. Nối câu đồng hướng với そして và tương phản với が",
      explain: "そして ('Và, hơn nữa') dùng đầu câu thứ 2 để bổ sung ý cùng chiều hướng (tốt + tốt, xấu + xấu). Ngược lại, trợ từ nối が ('nhưng, tuy nhiên') đặt cuối mệnh đề 1 để nối hai vế trái chiều nhau.",
      notes: [
        "Cùng 2 tính từ 'ngon' (おいしい) và 'rẻ' (やすい) → dùng そして; nếu 'ngon' (おいしい) nhưng 'đắt' (たかい) → dùng が."
      ],
      examples: [
        { jp: "ベトナム料理は おいしいです。そして、安いです。", reading: "ベトナムりょうりは おいしいです。そして、やすいです。", romaji: "Betonamu ryouri wa oishii desu. Soshite, yasui desu.", vi: "Món ăn Việt Nam ngon. Và hơn nữa lại rẻ." },
        { jp: "日本料理は おいしいですが、高いです。", reading: "にほんりょうりは おいしいですが、たかいです。", romaji: "Nihon ryouri wa oishii desu ga, takai desu.", vi: "Món ăn Nhật ngon, nhưng mà đắt." }
      ]
    },
    {
      id: "jp8-g5",
      pattern: "どうですか • どんな N ですか • どれですか",
      title: "5. Bộ ba từ để hỏi: どう (Thế nào) • どんな N (N thế nào) • どれ (Cái nào)",
      explain: "① N は どうですか hỏi cảm nhận/trạng thái chung về N; ② N1 は どんな N2 ですか hỏi tính chất cụ thể của N1 với tư cách là một danh từ N2 (bắt buộc trả lời kèm danh từ N2); ③ N は どれですか hỏi xác định 1 vật trong nhóm từ 3 vật trở lên.",
      notes: [
        "Phân biệt: どう đứng độc lập trước ですか, còn どんな BẮT BUỘC phải có danh từ đi ngay sau (どんな人、どんな町、どんなところ)."
      ],
      examples: [
        { jp: "日本の 生活は どうですか。― 忙しいですが、楽しいです。", reading: "にほんの せいかつは どうですか。― いそがしいですが、たのしいです。", romaji: "Nihon no seikatsu wa dou desu ka. - Isogashii desu ga, tanoshii desu.", vi: "Cuộc sống ở Nhật thế nào? ― Tuy bận rộn nhưng vui lắm." },
        { jp: "実家は どんな ところですか。― 静かな ところです。", reading: "じっかは どんな ところですか。― しずかな ところです。", romaji: "Jikka wa donna tokoro desu ka. - Shizuka na tokoro desu.", vi: "Quê nhà bạn là nơi như thế nào? ― Là một nơi yên tĩnh." },
        { jp: "ミンさんの かばんは どれですか。― あの 黒い かばんです。", reading: "ミンさんの かばんは どれですか。― あの くろい かばんです。", romaji: "Min-san no kaban wa dore desu ka. - Ano kuroi kaban desu.", vi: "Cặp của Minh là cái nào? ― Là chiếc cặp màu đen kia kìa." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại Bài 08: Cuộc sống thành phố Tokyo và vùng quê yên bình",
    contextVi: "Thầy Suzuki hỏi thăm Minh sau 3 tháng sang Tokyo du học và trò chuyện về quê nhà của Minh ở Việt Nam.",
    lines: [
      {
        speaker: "鈴木",
        jp: "ミンさん、東京の 生活は どうですか。",
        reading: "ミンさん、とうきょうの せいかつは どうですか。",
        romaji: "Min-san, Toukyou no seikatsu wa dou desu ka.",
        vi: "Minh này, cuộc sống ở Tokyo thế nào rồi?"
      },
      {
        speaker: "ミン",
        jp: "毎日 とても 忙しいですが、楽しいです。地下鉄も 便利です。",
        reading: "まいにち とても いそがしいですが、たのしいです。ちかてつも べんりです。",
        romaji: "Mainichi totemo isogashii desu ga, tanoshii desu. Chikatetsu mo benri desu.",
        vi: "Mỗi ngày đều rất bận rộn nhưng vui lắm thầy ạ. Tàu điện ngầm cũng tiện lợi nữa."
      },
      {
        speaker: "鈴木",
        jp: "学校の 寮は どうですか。新しいですか。",
        reading: "がっこうの りょうは どうですか。あたらしいですか。",
        romaji: "Gakkou no ryou wa dou desu ka. Atarashii desu ka.",
        vi: "Ký túc xá của trường thế nào? Có mới không?"
      },
      {
        speaker: "ミン",
        jp: "いいえ、あまり 新しくないですが、きれいです。そして、寮の 人は とても 親切です。",
        reading: "いいえ、あまり あたらしくないですが、きれいです。そして、りょうの ひとは とても しんせつです。",
        romaji: "Iie, amari atarashikunai desu ga, kirei desu. Soshite, ryou no hito wa totemo shinsetsu desu.",
        vi: "Dạ không mới lắm, nhưng sạch sẽ ạ. Và mọi người ở ký túc xá rất tốt bụng."
      },
      {
        speaker: "鈴木",
        jp: "そうですか、ほっとしましたね。ミンさんの 故郷は どんな 町ですか。",
        reading: "そうですか、ほっとしましたね。ミンさんの ふるさとは どんな まちですか。",
        romaji: "Sou desu ka, hotto shimashita ne. Min-san no furusato wa donna machi desu ka.",
        vi: "Thế à, nhẹ cả người nhỉ. Quê hương của Minh là một thị trấn như thế nào?"
      },
      {
        speaker: "ミン",
        jp: "あまり にぎやかじゃありませんが、静かで 気持ちがいい ところです。食べ物も 安いですよ。",
        reading: "あまり にぎやかじゃありませんが、しずかで きもちがいい ところです。たべものも やすいですよ。",
        romaji: "Amari nigiyaka ja arimasen ga, shizuka de kimochi ga ii tokoro desu. Tabemono mo yasui desu yo.",
        vi: "Không náo nhiệt lắm đâu ạ, nhưng là nơi yên tĩnh và dễ chịu. Đồ ăn cũng rẻ nữa ạ."
      }
    ]
  },
  drills: [
    {
      id: "jp8-d1",
      viPrompt: "① Cuộc sống ở Nhật thì như thế nào? （生活）",
      hint: "Cuộc sống ở Nhật = 日本の生活; hỏi cảm nhận 'như thế nào?' = はどうですか.",
      jpAnswer: "日本の生活はどうですか。",
      readingAnswer: "にほんの せいかつは どうですか。",
      romajiAnswer: "Nihon no seikatsu wa dou desu ka.",
      acceptedAnswers: [
        "日本の生活はどうですか。",
        "日本の生活はどうですか?",
        "日本の生活はどうですか？",
        "日本の生活はどうですか",
        "にほんのせいかつはどうですか。",
        "にほんのせいかつはどうですか"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「日本の生活はどうですか？」— Dùng どうですか để hỏi cảm nghĩ/đánh giá chung về một chủ đề."
    },
    {
      id: "jp8-d2",
      viPrompt: "② Hộ chiếu rất quan trọng. （大切）",
      hint: "Hộ chiếu = パスポート; rất quan trọng = はとても大切です (大切 là tính từ đuôi な nên bỏ な trước です).",
      jpAnswer: "パスポートはとても大切です。",
      readingAnswer: "パスポートは とても たいせつです。",
      romajiAnswer: "Pasupooto wa totemo taisetsu desu.",
      acceptedAnswers: [
        "パスポートはとても大切です。",
        "パスポートはとても大切です",
        "パスポートはとてもたいせつです。",
        "パスポートはとてもたいせつです"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「パスポートはとても大切です。」— 大切 (たいせつ - ĐẠI THIẾT) là tính từ đuôi な, khi đứng cuối câu bỏ な + です."
    },
    {
      id: "jp8-d3",
      viPrompt: "③ Phòng của tôi tối lắm. （暗い）",
      hint: "Phòng này / Phòng của tôi = この部屋 (hoặc 私の部屋); rất tối = はとても暗いです.",
      jpAnswer: "この部屋はとても暗いです。",
      readingAnswer: "このへやは とても くらいです。",
      romajiAnswer: "Kono heya wa totemo kurai desu.",
      acceptedAnswers: [
        "この部屋はとても暗いです。",
        "この部屋はとても暗いです",
        "私の部屋はとても暗いです。",
        "私の部屋はとても暗いです",
        "このへやはとてもくらいです。",
        "わたしのへやはとてもくらいです。"
      ],
      explain: "Đáp án trong sách Dũng Mori:「この部屋はとても暗いです。」(Chấp nhận cả「私の部屋はとても暗いです。」). 暗い (くらい - ÁM) là tính từ đuôi い nghĩa là tối."
    },
    {
      id: "jp8-d4",
      viPrompt: "④ Đây là cái máy mới. （機械）",
      hint: "Tính từ đuôi い bổ nghĩa trực tiếp cho danh từ: 新しい + 機械 (きかい).",
      jpAnswer: "これは新しい機械です。",
      readingAnswer: "これは あたらしい きかいです。",
      romajiAnswer: "Kore wa atarashii kikai desu.",
      acceptedAnswers: [
        "これは新しい機械です。",
        "これは新しい機械です",
        "これはあたらしいきかいです。",
        "これはあたらしいきかいです"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「これは新しい機械です。」— 新しい là tính từ đuôi い nên đứng trực tiếp trước danh từ 機械 (máy móc)."
    },
    {
      id: "jp8-d5",
      viPrompt: "⑤ Bài phát biểu của anh ấy xuất sắc! （すごい）",
      hint: "Bài phát biểu của anh ấy = 彼のスピーチ; xuất sắc = はすごいです.",
      jpAnswer: "彼のスピーチはすごいです。",
      readingAnswer: "かれのスピーチは すごいです。",
      romajiAnswer: "Kare no supiichi wa sugoi desu.",
      acceptedAnswers: [
        "彼のスピーチはすごいです。",
        "彼のスピーチはすごいです",
        "かれのスピーチはすごいです。",
        "彼のスピーチは凄いです。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「彼のスピーチはすごいです。」— すごい là tính từ đuôi い diễn tả sự xuất sắc, tuyệt vời."
    }
  ],
  quiz: [
    {
      id: "jp8-q1",
      q: "Từ nào dưới đây là TÍNH TỪ ĐUÔI な (ナ形容詞)?",
      options: ["A. おもしろい", "B. いそがしい", "C. ゆうめい", "D. やさしい"],
      correct: 2,
      explain: "ゆうめい (有名 - nổi tiếng) và きれい (綺麗 - đẹp/sạch) tuy tận cùng bằng い nhưng là tính từ đuôi な (bổ nghĩa danh từ: 有名な人)."
    },
    {
      id: "jp8-q2",
      q: "A:「今日の 天気は いいですか。」 B:「いいえ、あまり（　）です。」",
      options: ["A. いくない", "B. よくない", "C. いいじゃない", "D. よいじゃない"],
      correct: 1,
      explain: "Tính từ いい (tốt/đẹp) khi chia sang thể phủ định bắt buộc biến đổi từ gốc よい thành よくないです."
    },
    {
      id: "jp8-q3",
      q: "奈良（なら）は（　）町です。",
      options: ["A. 静か", "B. 静かの", "C. 静かい", "D. 静かな"],
      correct: 3,
      explain: "静か (yên tĩnh) là tính từ đuôi な, khi đứng trước bổ nghĩa cho danh từ 町 phải giữ な: 静かな町."
    },
    {
      id: "jp8-q4",
      q: "このカメラは 小さいです。（　）、とても 便利です。",
      options: ["A. そして", "B. が", "C. あまり", "D. どれ"],
      correct: 0,
      explain: "Hai vế cùng mang ý khen tích cực (nhỏ gọn + rất tiện lợi) nên nối câu thứ hai bằng そして (Và, hơn nữa)."
    },
    {
      id: "jp8-q5",
      q: "あのレストランの 料理は おいしいです（　）、ちょっと 高いです。",
      options: ["A. そして", "B. から", "C. が", "D. で"],
      correct: 2,
      explain: "Hai vế mang sắc thái đối lập nhau (đồ ăn ngon NHƯNG hơi đắt) nên nối bằng trợ từ が."
    },
    {
      id: "jp8-q6",
      q: "A:「ズン先生は（　）先生ですか。」 B:「とても おもしろい 先生です。」",
      options: ["A. どう", "B. どんな", "C. どれ", "D. なに"],
      correct: 1,
      explain: "Trước danh từ 先生 phải dùng どんな (どんな先生ですか = Là thầy giáo như thế nào?). どう không đứng trực tiếp trước danh từ."
    },
    {
      id: "jp8-q7",
      q: "A:「リンさんの 傘は（　）ですか。」 B:「あの 赤い 傘です。」",
      options: ["A. どれ", "B. どんな", "C. どう", "D. だれ"],
      correct: 0,
      explain: "Câu trả lời chỉ định 1 chiếc ô cụ thể ('chiếc ô màu đỏ kia') nên câu hỏi là どれですか (Là cái nào?)."
    },
    {
      id: "jp8-q8",
      q: "このジュースは あまり（　）です。",
      options: [
        "A. 冷たい",
        "B. 冷たくない",
        "C. 寒くない",
        "D. 冷たいじゃありません"
      ],
      correct: 1,
      explain: "Phó từ あまり đi với phủ định, và đồ uống lạnh dùng tính từ đuôi い 冷たい → chia phủ định là 冷たくないです (寒い chỉ dùng cho thời tiết)."
    },
    {
      id: "jp8-q9",
      q: "この寮は あまり（　）。",
      options: [
        "A. きれいくないです",
        "B. きれいです",
        "C. きれいじゃありません",
        "D. きれいなじゃありません"
      ],
      correct: 2,
      explain: "きれい là tính từ đuôi な nên phủ định đi với あまり là あまり きれいじゃありません."
    },
    {
      id: "jp8-q10",
      q: "Trong phần Văn hóa Bài 8 (Cảm xúc - 気持ち), cụm từ「ほっとする」diễn tả cảm giác nào?",
      options: [
        "A. Cảm thấy nhẹ nhõm, thở phào",
        "B. Tức giận, bực bội",
        "C. Đau buồn, thất vọng",
        "D. Bận rộn tới mức mệt lả"
      ],
      correct: 0,
      explain: "Theo mục IV Văn hóa Bài 8: ほっとする nghĩa là cảm thấy nhẹ nhõm, thở phào; わくわくする là háo hức hồi hộp; 幸せ là hạnh phúc."
    }
  ]
});

window.registerJpLesson({
  lesson: 9,
  phaseId: "jp_p2",
  title: "Bài 09: Tôi yêu Nhật Bản",
  summary: "① Động từ thể từ điển Vる • ② N が わかります/あります/好き/嫌い/上手/下手 • ③ どんな N が～ • ④ Phó từ chỉ mức độ & số lượng • ⑤ S1 から、S2 & どうして",
  videos: [
    "Bản sao của 01. Từ vựng.mp4_2_2.mp4",
    "Bản sao của 02. Ngữ pháp.mp4_2_2.mp4",
    "Bản sao của 04. Nâng cao Mina 9+10- Cách sử dụng mới của ぜんぜん.mp4_2.mp4",
    "Bản sao của 05. Hội thoại 9.mp4_2.mp4",
    "Bản sao của 06. Nghe hiểu.mp4_2.mp4",
    "Bản sao của 07. Đọc hiểu.mp4_2.mp4"
  ],
  vocab: [
    // 1. Động từ & Tính từ chỉ sở thích, năng lực, cảm giác (Section I)
    { id: "jp9-v1", kana: "わかります", kanji: "分かります", romaji: "wakarimasu", hanViet: "PHÂN", meaning: "Hiểu, nắm được (Nhóm I: わかる)", group: "1. Sở thích, Năng lực & Cảm giác" },
    { id: "jp9-v2", kana: "あります", kanji: "", romaji: "arimasu", hanViet: "", meaning: "Có [sở hữu tiền, thời gian, việc bận, đồ vật] (Nhóm I: ある)", group: "1. Sở thích, Năng lực & Cảm giác" },
    { id: "jp9-v3", kana: "すき [な]", kanji: "好き", romaji: "suki [na]", hanViet: "HẢO", meaning: "Thích", group: "1. Sở thích, Năng lực & Cảm giác" },
    { id: "jp9-v4", kana: "だいすき [な]", kanji: "大好き", romaji: "daisuki [na]", hanViet: "ĐẠI HẢO", meaning: "Rất thích, cực kỳ yêu quý", group: "1. Sở thích, Năng lực & Cảm giác" },
    { id: "jp9-v5", kana: "きらい [な]", kanji: "嫌い", romaji: "kirai [na]", hanViet: "HIỀM", meaning: "Ghét, không thích (Lưu ý: Tính từ đuôi な!)", group: "1. Sở thích, Năng lực & Cảm giác" },
    { id: "jp9-v6", kana: "じょうず [な]", kanji: "上手", romaji: "jouzu [na]", hanViet: "THƯỢNG THỦ", meaning: "Giỏi, khéo léo (không dùng để tự khen bản thân)", group: "1. Sở thích, Năng lực & Cảm giác" },
    { id: "jp9-v7", kana: "へた [な]", kanji: "下手", romaji: "heta [na]", hanViet: "HẠ THỦ", meaning: "Kém, dở", group: "1. Sở thích, Năng lực & Cảm giác" },
    { id: "jp9-v8", kana: "いたい", kanji: "痛い", romaji: "itai", hanViet: "THỐNG", meaning: "Đau (Tính từ đuôi い)", group: "1. Sở thích, Năng lực & Cảm giác" },
    { id: "jp9-v9", kana: "ほしい", kanji: "欲しい", romaji: "hoshii", hanViet: "DỤC", meaning: "Muốn có (N が ほしいです)", group: "1. Sở thích, Năng lực & Cảm giác" },
    { id: "jp9-v10", kana: "ざんねん [な]", kanji: "残念", romaji: "zannen [na]", hanViet: "TÀN NIỆM", meaning: "Đáng tiếc (残念ですね = Tiếc nhỉ!)", group: "1. Sở thích, Năng lực & Cảm giác" },

    // 2. Văn hóa, Nghệ thuật & Giải trí (Section I)
    { id: "jp9-v11", kana: "りょうり", kanji: "料理", romaji: "ryouri", hanViet: "LIỆU LÝ", meaning: "Món ăn, việc nấu ăn", group: "2. Ẩm thực, Nghệ thuật & Giải trí" },
    { id: "jp9-v12", kana: "のみもの", kanji: "飲み物", romaji: "nomimono", hanViet: "ẨM VẬT", meaning: "Đồ uống, thức uống", group: "2. Ẩm thực, Nghệ thuật & Giải trí" },
    { id: "jp9-v13", kana: "スポーツ", kanji: "", romaji: "supootsu", hanViet: "", meaning: "Thể thao", group: "2. Ẩm thực, Nghệ thuật & Giải trí" },
    { id: "jp9-v14", kana: "やきゅう", kanji: "野球", romaji: "yakyuu", hanViet: "DÃ CẦU", meaning: "Bóng chày", group: "2. Ẩm thực, Nghệ thuật & Giải trí" },
    { id: "jp9-v15", kana: "ダンス", kanji: "", romaji: "dansu", hanViet: "", meaning: "Nhảy, khiêu vũ", group: "2. Ẩm thực, Nghệ thuật & Giải trí" },
    { id: "jp9-v16", kana: "おんがく", kanji: "音楽", romaji: "ongaku", hanViet: "ÂM NHẠC", meaning: "Âm nhạc", group: "2. Ẩm thực, Nghệ thuật & Giải trí" },
    { id: "jp9-v17", kana: "うた", kanji: "歌", romaji: "uta", hanViet: "CA", meaning: "Bài hát", group: "2. Ẩm thực, Nghệ thuật & Giải trí" },
    { id: "jp9-v18", kana: "カラオケ", kanji: "", romaji: "karaoke", hanViet: "", meaning: "Karaoke", group: "2. Ẩm thực, Nghệ thuật & Giải trí" },
    { id: "jp9-v19", kana: "かぶき", kanji: "歌舞伎", romaji: "kabuki", hanViet: "CA VŨ KỸ", meaning: "Kịch Kabuki truyền thống Nhật Bản", group: "2. Ẩm thực, Nghệ thuật & Giải trí" },
    { id: "jp9-v20", kana: "え", kanji: "絵", romaji: "e", hanViet: "HỘI", meaning: "Bức tranh, hội họa", group: "2. Ẩm thực, Nghệ thuật & Giải trí" },
    { id: "jp9-v21", kana: "じ", kanji: "字", romaji: "ji", hanViet: "TỰ", meaning: "Chữ, chữ viết", group: "2. Ẩm thực, Nghệ thuật & Giải trí" },
    { id: "jp9-v22", kana: "かんじ", kanji: "漢字", romaji: "kanji", hanViet: "HÁN TỰ", meaning: "Chữ Hán (Kanji)", group: "2. Ẩm thực, Nghệ thuật & Giải trí" },

    // 3. Gia đình, Sức khỏe & Lịch trình (Section I)
    { id: "jp9-v23", kana: "おじいさん／おじいちゃん", kanji: "", romaji: "ojiisan / ojiichan", hanViet: "", meaning: "Ông (chú ý trường âm い)", group: "3. Gia đình, Sức khỏe & Lịch trình" },
    { id: "jp9-v24", kana: "おばあさん／おばあちゃん", kanji: "", romaji: "obaasan / obaachan", hanViet: "", meaning: "Bà (chú ý trường âm あ)", group: "3. Gia đình, Sức khỏe & Lịch trình" },
    { id: "jp9-v25", kana: "かぜ", kanji: "風邪", romaji: "kaze", hanViet: "PHONG TÀ", meaning: "Cảm, cúm (風邪をひきます = bị cảm cúm)", group: "3. Gia đình, Sức khỏe & Lịch trình" },
    { id: "jp9-v26", kana: "ねつ", kanji: "熱", romaji: "netsu", hanViet: "NHIỆT", meaning: "Sốt, cơn sốt (熱が出ます = bị sốt)", group: "3. Gia đình, Sức khỏe & Lịch trình" },
    { id: "jp9-v27", kana: "は", kanji: "歯", romaji: "ha", hanViet: "XỈ", meaning: "Răng", group: "3. Gia đình, Sức khỏe & Lịch trình" },
    { id: "jp9-v28", kana: "はいしゃ", kanji: "歯医者", romaji: "haisha", hanViet: "XỈ Y GIẢ", meaning: "Nha sĩ, phòng khám răng", group: "3. Gia đình, Sức khỏe & Lịch trình" },
    { id: "jp9-v29", kana: "じかん", kanji: "時間", romaji: "jikan", hanViet: "THỜI GIAN", meaning: "Thời gian", group: "3. Gia đình, Sức khỏe & Lịch trình" },
    { id: "jp9-v30", kana: "ようじ", kanji: "用事", romaji: "youji", hanViet: "DỤNG SỰ", meaning: "Việc bận, công chuyện riêng", group: "3. Gia đình, Sức khỏe & Lịch trình" },
    { id: "jp9-v31", kana: "やくそく", kanji: "約束", romaji: "yakusoku", hanViet: "ƯỚC THÚC", meaning: "Cuộc hẹn, lời hứa", group: "3. Gia đình, Sức khỏe & Lịch trình" },

    // 4. Phó từ mức độ, số lượng & Liên từ lý do (Section I)
    { id: "jp9-v32", kana: "よく", kanji: "", romaji: "yoku", hanViet: "", meaning: "Rõ, tốt (mức độ ~90%), thường xuyên", group: "4. Phó từ mức độ, số lượng & Lý do" },
    { id: "jp9-v33", kana: "だいたい", kanji: "大体", romaji: "daitai", hanViet: "ĐẠI THỂ", meaning: "Đại khái, đại thể (~70%)", group: "4. Phó từ mức độ, số lượng & Lý do" },
    { id: "jp9-v34", kana: "たくさん", kanji: "沢山", romaji: "takusan", hanViet: "TRẠCH SƠN", meaning: "Nhiều (số lượng)", group: "4. Phó từ mức độ, số lượng & Lý do" },
    { id: "jp9-v35", kana: "すこし", kanji: "少し", romaji: "sukoshi", hanViet: "THIỂU", meaning: "Ít, một chút (~30%)", group: "4. Phó từ mức độ, số lượng & Lý do" },
    { id: "jp9-v36", kana: "ぜんぜん", kanji: "全然", romaji: "zenzen", hanViet: "TOÀN NHIÊN", meaning: "Hoàn toàn ~ không (0%, đi với phủ định)", group: "4. Phó từ mức độ, số lượng & Lý do" },
    { id: "jp9-v37", kana: "はやく", kanji: "早く・速く", romaji: "hayaku", hanViet: "TẢO / TỐC", meaning: "Sớm (早く), nhanh (速く)", group: "4. Phó từ mức độ, số lượng & Lý do" },
    { id: "jp9-v38", kana: "すぐ", kanji: "", romaji: "sugu", hanViet: "", meaning: "Ngay lập tức", group: "4. Phó từ mức độ, số lượng & Lý do" },
    { id: "jp9-v39", kana: "ほかに", kanji: "他に", romaji: "hoka ni", hanViet: "THA", meaning: "Ngoài ra, bên cạnh đó, khác nữa", group: "4. Phó từ mức độ, số lượng & Lý do" },
    { id: "jp9-v40", kana: "～から", kanji: "", romaji: "~kara", hanViet: "", meaning: "Vì ~ (nêu nguyên nhân, lý do)", group: "4. Phó từ mức độ, số lượng & Lý do" },
    { id: "jp9-v41", kana: "どうして", kanji: "", romaji: "doushite", hanViet: "", meaning: "Tại sao", group: "4. Phó từ mức độ, số lượng & Lý do" },

    // 5. Văn hóa – Thể thao Nhật Bản スポーツ (Section IV)
    { id: "jp9-v42", kana: "すもう", kanji: "相撲", romaji: "sumou", hanViet: "TƯƠNG PHÁC", meaning: "Môn đấu vật truyền thống Sumo", group: "5. Văn hóa: Thể thao truyền thống Nhật" },
    { id: "jp9-v43", kana: "からて", kanji: "空手", romaji: "karate", hanViet: "KHÔNG THỦ", meaning: "Môn võ Karate (Không thủ đạo)", group: "5. Văn hóa: Thể thao truyền thống Nhật" },
    { id: "jp9-v44", kana: "じゅうどう", kanji: "柔道", romaji: "juudou", hanViet: "NHU ĐẠO", meaning: "Môn võ Judo (Nhu đạo)", group: "5. Văn hóa: Thể thao truyền thống Nhật" }
  ],
  grammar: [
    {
      id: "jp9-g1",
      pattern: "Vます → Vる (Động từ thể từ điển / thể gốc)",
      title: "1. Quy tắc chia Động từ thể ます sang Thể từ điển (Vる)",
      explain: "Trong giáo trình Dũng Mori Bài 9, học viên bắt đầu làm quen với Thể từ điển (辞書形 - Vる) — dạng nguyên mẫu trong từ điển và dùng trong giao tiếp thân mật hằng ngày.",
      notes: [
        "Nhóm I (đuôi trước ます thuộc cột い): Đổi âm cột い sang cột う tương ứng (書きます → 書く, 買います → 買う, 飲みます → 飲む, 話します → 話す, 帰ります → 帰る).",
        "Nhóm II (đuôi trước ます thuộc cột え, hoặc một số động từ 1 âm tiết/đặc biệt cột い như 見ます・起きます・借ります・浴びます): Bỏ ます + る (食べます → 食べる, 見ます → 見る, 借ります → 借りる).",
        "Nhóm III (bất quy tắc): します → する (勉強します → 勉強する); 来ます（きます） → 来る（くる - chú ý đổi cách đọc từ き sang く!)."
      ],
      examples: [
        { jp: "あした 来ますか。 → あした 来る？", reading: "あした きますか。 → あした くる？", romaji: "Ashita kimasu ka. -> Ashita kuru?", vi: "Mai bạn có đến không? → Mai đến không?" },
        { jp: "ビールを 飲みますか。 → ビールを 飲む？", reading: "ビールを のみますか。 → ビールを のむ？", romaji: "Biiru o nomimasu ka. -> Biiru o nomu?", vi: "Anh có uống bia không? → Uống bia không?" }
      ]
    },
    {
      id: "jp9-g2",
      pattern: "N が わかります / あります • N が 好き / 嫌い / 上手 / 下手 です",
      title: "2. Trợ từ が chỉ đối tượng của Sở thích, Năng lực & Sở hữu",
      explain: "Khác với ngoại động từ dùng を, các tính từ chỉ cảm xúc/năng lực (好き・嫌い・上手・下手・ほしい) và hai động từ trạng thái (わかります = hiểu, あります = sở hữu) luôn đánh dấu đối tượng N bằng trợ từ が!",
      notes: [
        "好き・嫌い・上手・下手 đều là TÍNH TỪ ĐUÔI な (chú ý 嫌い kết thúc bằng い nhưng là tính từ đuôi な: 嫌いじゃありません).",
        "Quy tắc giao tiếp Nhật: Không dùng 上手です để tự khen mình hoặc người nhà mình (khi nói về bản thân chỉ dùng 好きです hoặc 少しできます)."
      ],
      examples: [
        { jp: "私は 日本語が わかります。", reading: "わたしは にほんごが わかります。", romaji: "Watashi wa Nihongo ga wakarimasu.", vi: "Tôi hiểu tiếng Nhật." },
        { jp: "マリアさんは 歌が とても 上手です。", reading: "マリアさんは うたが とても じょうずです。", romaji: "Maria-san wa uta ga totemo jouzu desu.", vi: "Chị Maria hát rất giỏi." },
        { jp: "私は 野球が 大好きです。", reading: "わたしは やきゅうが だいすきです。", romaji: "Watashi wa yakyuu ga daisuki desu.", vi: "Tôi cực kỳ thích bóng chày." }
      ]
    },
    {
      id: "jp9-g3",
      pattern: "どんな + Danh từ + が 好きですか / 上手ですか",
      title: "3. Hỏi cụ thể sở thích trong một phạm trù (どんな N が～)",
      explain: "Khi muốn hỏi người nghe thích cụ thể món nào, môn thể thao nào, thể loại nhạc nào... ta ghép どんな + Danh từ chỉ nhóm lớn + が 好きですか.",
      notes: [
        "Ví dụ: どんなスポーツ (môn thể thao nào), どんな飲み物 (đồ uống nào), どんな音楽 (thể loại nhạc nào), どんな映画 (bộ phim thế nào)."
      ],
      examples: [
        { jp: "どんな スポーツが 好きですか。― サッカーが 好きです。", reading: "どんな スポーツが すきですか。― サッカーが すきです。", romaji: "Donna supootsu ga suki desu ka. - Sakkaa ga suki desu.", vi: "Bạn thích môn thể thao nào? ― Tôi thích bóng đá." },
        { jp: "どんな 日本料理が 好きですか。― 寿司と 天ぷらが 好きです。", reading: "どんな にほんりょうりが すきですか。― すしと てんぷらが すきです。", romaji: "Donna Nihon ryouri ga suki desu ka. - Sushi to tenpura ga suki desu.", vi: "Bạn thích món Nhật nào? ― Tôi thích Sushi và Tempura." }
      ]
    },
    {
      id: "jp9-g4",
      pattern: "よく • だいたい • たくさん • すこし • あまり • ぜんぜん",
      title: "4. Hệ thống Phó từ chỉ Mức độ & Số lượng",
      explain: "Các phó từ này đặt ngay trước động từ/tính từ để diễn tả thang bậc mức độ (hiểu, giỏi) hoặc lượng (nhiều tiền, ít thời gian, uống nhiều...).",
      notes: [
        "Nhóm MỨC ĐỘ (đi với わかります): よく (rõ ~90%) > だいたい (đại khái ~70%) > すこし (một chút ~30%) | Đi với PHỦ ĐỊNH: あまり～ません (~20%) > ぜんぜん～ません (hoàn toàn không 0%).",
        "Nhóm SỐ LƯỢNG (đi với あります, 飲みます, 買います...): たくさん (nhiều) > すこし (một ít) | Đi với PHỦ ĐỊNH: あまり～ません > ぜんぜん～ません.",
        "Góc nâng cao Dũng Mori: Trong khẩu ngữ hiện đại của giới trẻ Nhật, ぜんぜん đôi khi đi với tính từ khẳng định mang nghĩa 'hoàn toàn ổn / xinh phết đấy chứ' (ぜんぜん大丈夫、ぜんぜん可愛い), nhưng trong đề thi JLPT N5 chuẩn mực ぜんぜん LUÔN đi với phủ định!"
      ],
      examples: [
        { jp: "英語が だいたい わかりますが、漢字は ぜんぜん わかりません。", reading: "えいごが だいたい わかりますが、かんじは ぜんぜん わかりません。", romaji: "Eigo ga daitai wakarimasu ga, kanji wa zenzen wakarimasen.", vi: "Tiếng Anh tôi hiểu đại khái, nhưng chữ Hán thì hoàn toàn không hiểu." },
        { jp: "時間があまり ありませんから、タクシーで 行きます。", reading: "じかんが あまり ありませんから、タクシーで いきます。", romaji: "Jikan ga amari arimasen kara, takushii de ikimasu.", vi: "Vì không có nhiều thời gian nên tôi đi bằng taxi." }
      ]
    },
    {
      id: "jp9-g5",
      pattern: "S1 から、S2 & どうして ～か。― ～から。",
      title: "5. Nêu nguyên nhân, lý do với から và câu hỏi どうして",
      explain: "Trợ từ nối から đặt ở cuối mệnh đề S1 biến S1 thành nguyên nhân/lý do dẫn đến kết quả hoặc hành động ở S2 ('Vì S1 nên S2'). Để hỏi lý do, dùng từ để hỏi どうして ở đầu câu.",
      notes: [
        "Khi trả lời cho câu hỏi どうしてですか (Tại sao vậy?), bắt buộc kết thúc câu trả lời bằng から (～ですから / ～ますから)."
      ],
      examples: [
        { jp: "今日は 子どもの 誕生日ですから、早く 帰ります。", reading: "きょうは こどもの たんじょうびですから、はやく かえります。", romaji: "Kyou wa kodomo no tanjoubi desu kara, hayaku kaerimasu.", vi: "Vì hôm nay là sinh nhật của con nên tôi về sớm." },
        { jp: "どうして 昨日 パーティーに 来ませんでしたか。― 用事が ありましたから。", reading: "どうして きのう パーティーに きませんでしたか。― ようじが ありましたから。", romaji: "Doushite kinou paatii ni kimasendeshita ka. - Youji ga arimashita kara.", vi: "Tại sao hôm qua bạn không đến bữa tiệc? ― Vì tôi có việc bận." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại Bài 09: Rủ đi xem đấu vật Sumo nhưng bạn có hẹn khám răng",
    contextVi: "Takayama có đôi vé xem giải đấu Sumo vào Chủ nhật nên rủ Hoa đi cùng, nhưng Hoa tiếc nuối từ chối vì bị đau răng và đã có hẹn với nha sĩ.",
    lines: [
      {
        speaker: "高山",
        jp: "ホアさんは どんな 日本の スポーツが 好きですか。",
        reading: "ホアさんは どんな にほんの スポーツが すきですか。",
        romaji: "Hoa-san wa donna Nihon no supootsu ga suki desu ka.",
        vi: "Hoa thích môn thể thao nào của Nhật Bản?"
      },
      {
        speaker: "ホア",
        jp: "相撲と 空手が 大好きです。テレビで よく 見ますよ。",
        reading: "すもうと からてが だいすきです。テレビで よく みますよ。",
        romaji: "Sumou to karate ga daisuki desu. Terebi de yoku mimasu yo.",
        vi: "Mình cực kỳ thích Sumo và Karate. Mình hay xem trên tivi lắm đấy."
      },
      {
        speaker: "高山",
        jp: "そうですか！日曜日の 相撲の 切符が ありますから、一緒に 見ませんか。",
        reading: "そうですか！にちようびの すもうの きっぷが ありますから、いっしょに みませんか。",
        romaji: "Sou desu ka! Nichiyoubi no sumou no kippu ga arimasu kara, issho ni mimasen ka.",
        vi: "Thế à! Vì mình đang có vé xem Sumo Chủ nhật này nên chúng mình cùng đi xem nhé?"
      },
      {
        speaker: "ホア",
        jp: "わあ、いいですね。でも、すみません、日曜日は ちょっと…",
        reading: "わあ、いいですね。でも、すみません、にちようびは ちょっと…",
        romaji: "Waa, ii desu ne. Demo, sumimasen, nichiyoubi wa chotto...",
        vi: "Oa, thích thế! Nhưng xin lỗi nhé, Chủ nhật này mình hơi kẹt..."
      },
      {
        speaker: "高山",
        jp: "えっ、どうしてですか。用事が ありますか。",
        reading: "えっ、どうしてですか。ようじが ありますか。",
        romaji: "E', doushite desu ka. Youji ga arimasu ka.",
        vi: "Ơ, tại sao thế? Cậu có việc bận à?"
      },
      {
        speaker: "ホア",
        jp: "はい、きのうから 歯が 痛いですから、歯医者の 約束が あります。",
        reading: "はい、きのうから はが いたいですから、はいしゃの やくそくが あります。",
        romaji: "Hai, kinou kara ha ga itai desu kara, haisha no yakusoku ga arimasu.",
        vi: "Ừ, vì từ hôm qua mình bị đau răng nên đã có lịch hẹn với nha sĩ rồi."
      },
      {
        speaker: "高山",
        jp: "そうですか、残念ですね。じゃあ、また 今度 行きましょう。",
        reading: "そうですか、ざんねんですね。じゃあ、また こんど いきましょう。",
        romaji: "Sou desu ka, zannen desu ne. Jaa, mata kondo ikimashou.",
        vi: "Vậy à, tiếc quá nhỉ. Thế thì hẹn dịp khác chúng mình đi nhé."
      }
    ]
  },
  drills: [
    {
      id: "jp9-d1",
      viPrompt: "① Tôi rất quý ông và bà. （大好き）",
      hint: "Ông và bà = おじいちゃんとおばあちゃん (hoặc おじいさんとおばあさん); rất quý/yêu thích dùng trợ từ が + 大好きです.",
      jpAnswer: "おじいちゃんとおばあちゃんが大好きです。",
      readingAnswer: "おじいちゃんと おばあちゃんが だいすきです。",
      romajiAnswer: "Ojiichan to obaachan ga daisuki desu.",
      acceptedAnswers: [
        "おじいちゃんとおばあちゃんが大好きです。",
        "おじいちゃんとおばあちゃんが大好きです",
        "おじいさんとおばあさんが大好きです。",
        "私はおじいちゃんとおばあちゃんが大好きです。",
        "私はおじいさんとおばあさんが大好きです。",
        "おじいちゃんとおばあちゃんがだいすきです。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「おじいちゃんとおばあちゃんが大好きです。」— Đối tượng của 好き / 大好き đi với trợ từ が."
    },
    {
      id: "jp9-d2",
      viPrompt: "② Thế à, tiếc nhỉ! （残念）",
      hint: "Thế à = そうですか; tiếc nhỉ = 残念（ざんねん）ですね.",
      jpAnswer: "そうですか、残念ですね。",
      readingAnswer: "そうですか、ざんねんですね。",
      romajiAnswer: "Sou desu ka, zannen desu ne.",
      acceptedAnswers: [
        "そうですか、残念ですね。",
        "そうですか。残念ですね。",
        "そうですか、残念ですね",
        "そうですか、ざんねんですね。",
        "そうですか。ざんねんですね。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「そうですか、残念ですね。」— Câu cửa miệng bày tỏ sự tiếc nuối lịch sự khi đối phương không thể tham gia."
    },
    {
      id: "jp9-d3",
      viPrompt: "③ Vì tôi đã bị cảm cúm nên bị sốt. （熱が出ます）",
      hint: "Bị cảm cúm (quá khứ) = 風邪をひきました + から; đã bị sốt = 熱が出ました.",
      jpAnswer: "風邪をひきましたから、熱が出ました。",
      readingAnswer: "かぜを ひきましたから、ねつが でました。",
      romajiAnswer: "Kaze o hikimashita kara, netsu ga demashita.",
      acceptedAnswers: [
        "風邪をひきましたから、熱が出ました。",
        "風邪をひきましたから熱が出ました。",
        "風邪をひきましたから熱が出ました",
        "かぜをひきましたから、ねつがでました。",
        "かぜをひきましたからねつがでました。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「風邪をひきましたから熱が出ました。」— Ghi nhớ hai cụm cố định: 風邪をひきます (bị cảm) và 熱が出ます (lên cơn sốt)."
    },
    {
      id: "jp9-d4",
      viPrompt: "④ Tôi đi đến nha sĩ ngay lập tức vì đau răng. （歯が痛い）",
      hint: "Vì đau răng = 歯が痛いですから; ngay lập tức đi nha sĩ = すぐ歯医者に行きます (chấp nhận cả 行きました).",
      jpAnswer: "歯が痛いですから、すぐ歯医者に行きます。",
      readingAnswer: "はが いたいですから、すぐ はいしゃに いきます。",
      romajiAnswer: "Ha ga itai desu kara, sugu haisha ni ikimasu.",
      acceptedAnswers: [
        "歯が痛いですから、すぐ歯医者に行きます。",
        "歯が痛いですから、すぐ歯医者に行きます",
        "歯が痛いですから、すぐ歯医者へ行きます。",
        "歯が痛いですから、すぐ歯医者に行きました。",
        "歯が痛いですから、すぐ歯医者へ行きました。",
        "はがいたいですから、すぐはいしゃにいきます。",
        "はがいたいですから、すぐはいしゃにいきました。"
      ],
      explain: "Đáp án chuẩn trong sách Dũng Mori:「歯が痛いですから、すぐ歯医者に行きます。」(Hệ thống chấp nhận cả「行きました」nếu dịch theo thì quá khứ)."
    },
    {
      id: "jp9-d5",
      viPrompt: "⑤ Bạn có muốn thứ gì khác nữa không? （他に）",
      hint: "Ngoài ra / khác nữa = 他に（ほかに）; muốn cái gì = 何がほしいですか.",
      jpAnswer: "他に何がほしいですか。",
      readingAnswer: "ほかに なにが ほしいですか。",
      romajiAnswer: "Hoka ni nani ga hoshii desu ka.",
      acceptedAnswers: [
        "他に何がほしいですか。",
        "他に何がほしいですか",
        "他に何が欲しいですか。",
        "ほかに何がほしいですか。",
        "ほかに何が欲しいですか。",
        "ほかになにがほしいですか。",
        "ほかに、なにがほしいですか。",
        "ほかに なにが ほしいですか。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「他に何がほしいですか。」— ほしい (muốn có) là tính từ đuôi い nên đối tượng mong muốn đi với trợ từ が (何がほしいですか)."
    }
  ],
  quiz: [
    {
      id: "jp9-q1",
      q: "私は イタリア料理（　）大好きです。",
      options: ["A. を", "B. が", "C. で", "D. に"],
      correct: 1,
      explain: "Các tính từ chỉ sở thích như 好き / 大好き / 嫌い luôn đánh dấu đối tượng bằng trợ từ が."
    },
    {
      id: "jp9-q2",
      q: "キムさんは フランス語（　）よく わかります。",
      options: ["A. を", "B. に", "C. で", "D. が"],
      correct: 3,
      explain: "Động từ わかります (hiểu/nắm được) luôn đi với trợ từ が (フランス語が わかります)."
    },
    {
      id: "jp9-q3",
      q: "Cách chuyển động từ sang Thể từ điển (Vる) nào dưới đây là SAI?",
      options: [
        "A. 読みます → 読む",
        "B. 食べます → 食べる",
        "C. 来ます（きます） → きる",
        "D. 借ります → 借りる"
      ],
      correct: 2,
      explain: "来ます (きます - đến, Nhóm III bất quy tắc) khi chuyển sang thể từ điển phải đọc là 来る（くる - kuru）, còn きる là 切る (cắt) hoặc 着る (mặc)!"
    },
    {
      id: "jp9-q4",
      q: "漢字が（　）わかりません。",
      options: ["A. ぜんぜん", "B. だいたい", "C. よく", "D. すこし"],
      correct: 0,
      explain: "Vị ngữ ở thể phủ định わかりません chỉ có thể đi với ぜんぜん (hoàn toàn không) hoặc あまり (không ~ lắm). よく, だいたい, すこし đi với khẳng định."
    },
    {
      id: "jp9-q5",
      q: "今日は 約束が あります（　）、早く 帰ります。",
      options: ["A. が", "B. から", "C. そして", "D. で"],
      correct: 1,
      explain: "Mệnh đề trước là lý do ('vì hôm nay có cuộc hẹn') dẫn đến hành động về sớm nên dùng から."
    },
    {
      id: "jp9-q6",
      q: "A:「（　）お酒を 飲みませんか。」 B:「これから 運転しますから。」",
      options: ["A. どんな", "B. どう", "C. どうして", "D. だれ"],
      correct: 2,
      explain: "Câu trả lời kết thúc bằng ～から (nêu lý do) nên câu hỏi phải dùng どうして (Tại sao anh không uống rượu?)."
    },
    {
      id: "jp9-q7",
      q: "リンさんは ダンスが とても（　）です。",
      options: ["A. よく", "B. たくさん", "C. 上手", "D. わかります"],
      correct: 2,
      explain: "Trước です cần một tính từ chỉ năng lực: ダンスが とても 上手です (nhảy rất giỏi)."
    },
    {
      id: "jp9-q8",
      q: "今、細かい お金が（　）ありますか。",
      options: ["A. よく", "B. だいたい", "C. 少し", "D. あまり"],
      correct: 2,
      explain: "Với danh từ chỉ lượng tiền bạc + câu khẳng định/nghi vấn ありますか, ta dùng phó từ chỉ số lượng 少し (một ít) hoặc たくさん. よく/だいたい chỉ mức độ, あまり đi với phủ định."
    },
    {
      id: "jp9-q9",
      q: "A:「（　）音楽が 好きですか。」 B:「日本の ポップスが 好きです。」",
      options: ["A. どう", "B. どんな", "C. どれ", "D. なにの"],
      correct: 1,
      explain: "Hỏi cụ thể thể loại âm nhạc yêu thích dùng「どんな + Danh từ + が 好きですか」."
    },
    {
      id: "jp9-q10",
      q: "Theo phần Văn hóa Bài 9, môn võ truyền thống nào của Nhật Bản có chữ Hán là「空手」(nghĩa là môn võ 'tay không')?",
      options: ["A. すもう (Sumo)", "B. じゅうどう (Judo)", "C. からて (Karate)", "D. やきゅう (Bóng chày)"],
      correct: 2,
      explain: "空手 đọc là からて (KHÔNG THỦ - Karate). 相撲 là すもう (Sumo), 柔道 là じゅうどう (Judo), 野球 là やきゅう (Bóng chày)."
    }
  ]
});

window.registerJpLesson({
  lesson: 10,
  phaseId: "jp_p2",
  title: "Bài 10: Bảo tàng mỹ thuật",
  summary: "① Danh từ chỉ vị trí N1 の N2 (上・下・中・隣・間…) • ② Địa điểm に N が あります/います • ③ N は Địa điểm に あります/います • ④ Liệt kê tiêu biểu N1 や N2 [など]",
  videos: [
    "Bản sao của 01. Từ vựng.mp4_2.mp4",
    "Bản sao của 02. Ngữ pháp.mp4_2.mp4",
    "Bản sao của 04. Nâng cao Mina bài 10.mp4_2.mp4",
    "Bản sao của 05. Hội thoại 10.mp4_2.mp4",
    "Bản sao của 06. Nghe hiểu.mp4_2_2.mp4",
    "Bản sao của 07. Đọc hiểu.mp4_2_2.mp4"
  ],
  vocab: [
    // 1. Động từ chỉ sự tồn tại (Section I)
    { id: "jp10-v1", kana: "あります", kanji: "", romaji: "arimasu", hanViet: "", meaning: "Có, ở [tồn tại — dùng cho đồ vật, cây cối, địa điểm] (Nhóm I)", group: "1. Động từ tồn tại & Tính chất" },
    { id: "jp10-v2", kana: "います", kanji: "", romaji: "imasu", hanViet: "", meaning: "Có, ở [tồn tại — dùng cho người và động vật] (Nhóm II)", group: "1. Động từ tồn tại & Tính chất" },
    { id: "jp10-v3", kana: "いろいろ [な]", kanji: "色々", romaji: "iroiro [na]", hanViet: "SẮC", meaning: "Nhiều, đa dạng, đủ loại", group: "1. Động từ tồn tại & Tính chất" },

    // 2. Danh từ chỉ vị trí không gian (Section I)
    { id: "jp10-v4", kana: "うえ", kanji: "上", romaji: "ue", hanViet: "THƯỢNG", meaning: "Trên, phía trên", group: "2. Danh từ chỉ vị trí" },
    { id: "jp10-v5", kana: "した", kanji: "下", romaji: "shita", hanViet: "HẠ", meaning: "Dưới, phía dưới", group: "2. Danh từ chỉ vị trí" },
    { id: "jp10-v6", kana: "まえ", kanji: "前", romaji: "mae", hanViet: "TIỀN", meaning: "Trước, đằng trước", group: "2. Danh từ chỉ vị trí" },
    { id: "jp10-v7", kana: "うしろ", kanji: "後ろ", romaji: "ushiro", hanViet: "HẬU", meaning: "Sau, đằng sau", group: "2. Danh từ chỉ vị trí" },
    { id: "jp10-v8", kana: "みぎ", kanji: "右", romaji: "migi", hanViet: "HỮU", meaning: "Bên phải (右側 = みぎがわ: phía bên phải)", group: "2. Danh từ chỉ vị trí" },
    { id: "jp10-v9", kana: "ひだり", kanji: "左", romaji: "hidari", hanViet: "TẢ", meaning: "Bên trái (左側 = ひだりがわ: phía bên trái)", group: "2. Danh từ chỉ vị trí" },
    { id: "jp10-v10", kana: "なか", kanji: "中", romaji: "naka", hanViet: "TRUNG", meaning: "Trong, bên trong", group: "2. Danh từ chỉ vị trí" },
    { id: "jp10-v11", kana: "そと", kanji: "外", romaji: "soto", hanViet: "NGOẠI", meaning: "Ngoài, bên ngoài", group: "2. Danh từ chỉ vị trí" },
    { id: "jp10-v12", kana: "となり", kanji: "隣", romaji: "tonari", hanViet: "LÂN", meaning: "Bên cạnh, sát vách (cùng loại)", group: "2. Danh từ chỉ vị trí" },
    { id: "jp10-v13", kana: "ちかく", kanji: "近く", romaji: "chikaku", hanViet: "CẬN", meaning: "Gần, vùng lân cận", group: "2. Danh từ chỉ vị trí" },
    { id: "jp10-v14", kana: "あいだ", kanji: "間", romaji: "aida", hanViet: "GIAN", meaning: "Ở giữa [hai vật/hai người: A と B の間]", group: "2. Danh từ chỉ vị trí" },
    { id: "jp10-v15", kana: "～や～ [など]", kanji: "", romaji: "~ya~ [nado]", hanViet: "", meaning: "Nào là ~, nào là ~ [v.v.]", group: "2. Danh từ chỉ vị trí" },

    // 3. Con người, Đồ vật & Địa điểm (Section I)
    { id: "jp10-v16", kana: "おとこのひと", kanji: "男の人", romaji: "otoko no hito", hanViet: "NAM NHÂN", meaning: "Người đàn ông", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v17", kana: "おんなのひと", kanji: "女の人", romaji: "onna no hito", hanViet: "NỮ NHÂN", meaning: "Người phụ nữ", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v18", kana: "おとこのこ", kanji: "男の子", romaji: "otoko no ko", hanViet: "NAM TỬ", meaning: "Cậu bé, bé trai", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v19", kana: "おんなのこ", kanji: "女の子", romaji: "onna no ko", hanViet: "NỮ TỬ", meaning: "Cô bé, bé gái", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v20", kana: "いぬ", kanji: "犬", romaji: "inu", hanViet: "KHUYỂN", meaning: "Con chó", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v21", kana: "ねこ", kanji: "猫", romaji: "neko", hanViet: "MIÊU", meaning: "Con mèo", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v22", kana: "き", kanji: "木", romaji: "ki", hanViet: "MỘC", meaning: "Cây, gỗ", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v23", kana: "もの", kanji: "物", romaji: "mono", hanViet: "VẬT", meaning: "Vật, đồ vật", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v24", kana: "はこ", kanji: "箱", romaji: "hako", hanViet: "TƯƠNG", meaning: "Cái hộp, thùng", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v25", kana: "れいぞうこ", kanji: "冷蔵庫", romaji: "reizouko", hanViet: "LÃNH TÀNG KHỐ", meaning: "Tủ lạnh", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v26", kana: "テーブル", kanji: "", romaji: "teeburu", hanViet: "", meaning: "Bàn ăn, bàn tiếp khách", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v27", kana: "ベッド", kanji: "", romaji: "beddo", hanViet: "", meaning: "Giường ngủ", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v28", kana: "こうえん", kanji: "公園", romaji: "kouen", hanViet: "CÔNG VIÊN", meaning: "Công viên", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v29", kana: "びじゅつかん", kanji: "美術館", romaji: "bijutsukan", hanViet: "MỸ THUẬT QUÁN", meaning: "Bảo tàng mỹ thuật", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v30", kana: "ほんや", kanji: "本屋", romaji: "hon'ya", hanViet: "BẢN ỐC", meaning: "Hiệu sách", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v31", kana: "～や", kanji: "～屋", romaji: "~ya", hanViet: "ỐC", meaning: "Hiệu ~, tiệm ~ (パン屋: tiệm bánh mì, 花屋: tiệm hoa)", group: "3. Con người, Đồ vật & Địa điểm" },
    { id: "jp10-v32", kana: "いけ", kanji: "池", romaji: "ike", hanViet: "TRÌ", meaning: "Cái ao, hồ nhỏ", group: "3. Con người, Đồ vật & Địa điểm" },

    // 4. Văn hóa – Thế giới động vật 動物 (Section IV)
    { id: "jp10-v33", kana: "どうぶつ", kanji: "動物", romaji: "doubutsu", hanViet: "ĐỘNG VẬT", meaning: "Động vật", group: "4. Văn hóa: Thế giới động vật" },
    { id: "jp10-v34", kana: "リス", kanji: "", romaji: "risu", hanViet: "", meaning: "Con sóc", group: "4. Văn hóa: Thế giới động vật" },
    { id: "jp10-v35", kana: "サル", kanji: "猿", romaji: "saru", hanViet: "VIÊN", meaning: "Con khỉ", group: "4. Văn hóa: Thế giới động vật" },
    { id: "jp10-v36", kana: "ウサギ", kanji: "兎", romaji: "usagi", hanViet: "THỐ", meaning: "Con thỏ", group: "4. Văn hóa: Thế giới động vật" },
    { id: "jp10-v37", kana: "ハト", kanji: "鳩", romaji: "hato", hanViet: "CƯU", meaning: "Chim bồ câu", group: "4. Văn hóa: Thế giới động vật" },
    { id: "jp10-v38", kana: "パンダ", kanji: "", romaji: "panda", hanViet: "", meaning: "Gấu trúc", group: "4. Văn hóa: Thế giới động vật" },
    { id: "jp10-v39", kana: "ライオン", kanji: "", romaji: "raion", hanViet: "", meaning: "Sư tử", group: "4. Văn hóa: Thế giới động vật" },
    { id: "jp10-v40", kana: "カニ", kanji: "蟹", romaji: "kani", hanViet: "GIẢI", meaning: "Con cua", group: "4. Văn hóa: Thế giới động vật" },
    { id: "jp10-v41", kana: "ペンギン", kanji: "", romaji: "pengin", hanViet: "", meaning: "Chim cánh cụt", group: "4. Văn hóa: Thế giới động vật" },
    { id: "jp10-v42", kana: "イルカ", kanji: "海豚", romaji: "iruka", hanViet: "HẢI ĐỒN", meaning: "Cá heo", group: "4. Văn hóa: Thế giới động vật" }
  ],
  grammar: [
    {
      id: "jp10-g1",
      pattern: "N1 (Vật / Người / Địa điểm) の N2 (Vị trí)",
      title: "1. Cụm danh từ xác định vị trí không gian (N1 の N2)",
      explain: "Trong tiếng Nhật, các từ chỉ vị trí như 上 (trên), 下 (dưới), 前 (trước), 後ろ (sau), 中 (trong), 外 (ngoài), 隣 (bên cạnh), 近く (gần), 間 (giữa) đều là DANH TỪ nên được nối với mốc N1 bằng trợ từ の.",
      notes: [
        "Ngược thứ tự tiếng Việt: 'trong cặp' → かばんの中 (cặp + の + trong); 'gần nhà ga' → 駅の近く.",
        "Khi ở giữa hai đối tượng A và B: A と B の間 (giữa A và B)."
      ],
      examples: [
        { jp: "机の 上 ／ 木の 下 ／ 駅の 近く", reading: "つくえの うえ ／ きの した ／ えきの ちかく", romaji: "Tsukue no ue / ki no shita / eki no chikaku", vi: "Trên bàn / Dưới gốc cây / Gần nhà ga" },
        { jp: "ランさんと マイさんの 間", reading: "ランさんと マイさんの あいだ", romaji: "Ran-san to Mai-san no aida", vi: "Ở giữa bạn Lan và bạn Mai" }
      ]
    },
    {
      id: "jp10-g2",
      pattern: "Địa điểm に N が あります ／ います",
      title: "2. Ở đâu có cái gì / có ai (Giới thiệu sự tồn tại)",
      explain: "Dùng trợ từ に sau địa điểm để chỉ vị trí tồn tại, và trợ từ が sau chủ thể N. Đồ vật, thực vật, công trình kiến trúc dùng あります; con người và động vật (có thể tự cử động) dùng います.",
      notes: [
        "Hỏi có cái gì: Địa điểm に 何（なに）が ありますか → Phủ định hoàn toàn: 何も ありません (Không có gì cả).",
        "Hỏi có ai: Địa điểm に だれが いますか → Phủ định hoàn toàn: だれも いません (Không có ai cả).",
        "Mở rộng Dũng Mori: Hỏi đã có người yêu chưa có thể nói「彼女／彼氏が いますか」hoặc「彼女／彼氏が できましたか」(Đã tán được/có người yêu mới chưa?)."
      ],
      examples: [
        { jp: "机の 上に パソコンが あります。", reading: "つくえの うえに パソコンが あります。", romaji: "Tsukue no ue ni pasokon ga arimasu.", vi: "Ở trên bàn có chiếc máy tính cá nhân." },
        { jp: "木の 下に 犬が います。", reading: "きの したに いぬが います。", romaji: "Ki no shita ni inu ga imasu.", vi: "Ở dưới gốc cây có một chú chó." },
        { jp: "教室に だれが いますか。― タイン先生が います。", reading: "きょうしつに だれが いますか。― タインせんせいが います。", romaji: "Kyoushitsu ni dare ga imasu ka. - Tain-sensei ga imasu.", vi: "Trong phòng học có ai vậy? ― Có cô Thanh." }
      ]
    },
    {
      id: "jp10-g3",
      pattern: "N は Địa điểm に あります ／ います",
      title: "3. Cái gì / Ai đang ở đâu (N làm chủ đề xác định)",
      explain: "Khi người nói và người nghe đều đã biết rõ đối tượng N và muốn hỏi hoặc thông báo xem N đang nằm ở vị trí nào, ta đưa N lên đầu câu làm chủ đề với trợ từ は.",
      notes: [
        "Câu hỏi vị trí cho vật/địa điểm: N は どこに ありますか。",
        "Câu hỏi vị trí cho người/con vật: N は どこに いますか。",
        "Trong câu trả lời ngắn gọn, đôi khi có thể dùng です thay cho にあります/にいます: 東京ディズニーランドは 千葉県です。"
      ],
      examples: [
        { jp: "美術館は どこに ありますか。― 駅の 近くに あります。", reading: "びじゅつかんは どこに ありますか。― えきの ちかくに あります。", romaji: "Bijutsukan wa doko ni arimasu ka. - Eki no chikaku ni arimasu.", vi: "Bảo tàng mỹ thuật nằm ở đâu ạ? ― Ở gần nhà ga." },
        { jp: "田中さんは どこに いますか。― 会議室に います。", reading: "たなかさんは どこに いますか。― かいぎしつに います。", romaji: "Tanaka-san wa doko ni imasu ka. - Kaigishitsu ni imasu.", vi: "Anh Tanaka đang ở đâu? ― Anh ấy đang ở trong phòng họp." }
      ]
    },
    {
      id: "jp10-g4",
      pattern: "N1 や N2 [など]",
      title: "4. Liệt kê tiêu biểu: Nào là N1, nào là N2, v.v.",
      explain: "Trợ từ や nối các danh từ để liệt kê một vài ví dụ đại diện trong một tập hợp nhiều thứ hơn thế. Thường đi kèm など ở ngay sau danh từ cuối (trước trợ từ が / を) để nhấn mạnh ý 'vân vân'.",
      notes: [
        "Phân biệt と và や:「本と ペンが あります」= chỉ có ĐÚNG sách và bút (liệt kê hết 100%);「本や ペンなどが あります」= có nào là sách, nào là bút, và còn nhiều món khác nữa."
      ],
      examples: [
        { jp: "かばんの 中に お金や 携帯電話などが あります。", reading: "かばんの なかに おかねや けいたいでんわなどが あります。", romaji: "Kaban no naka ni okane ya keitai-denwa nado ga arimasu.", vi: "Trong cặp có nào là tiền, nào là điện thoại di động, v.v." },
        { jp: "公園に ハトや リスなどが います。", reading: "こうえんに ハトや リスなどが います。", romaji: "Kouen ni hato ya risu nado ga imasu.", vi: "Ở công viên có nào là chim bồ câu, nào là sóc, v.v." }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại Bài 10: Hỏi đường đến Bảo tàng mỹ thuật",
    contextVi: "Hùng muốn ghé tham quan Bảo tàng mỹ thuật thành phố nên hỏi một chị nhân viên thông tin gần nhà ga.",
    lines: [
      {
        speaker: "フン",
        jp: "すみません、近くに 美術館が ありますか。",
        reading: "すみません、ちかくに びじゅつかんが ありますか。",
        romaji: "Sumimasen, chikaku ni bijutsukan ga arimasu ka.",
        vi: "Xin lỗi cho tôi hỏi, ở gần đây có bảo tàng mỹ thuật nào không ạ?"
      },
      {
        speaker: "案内人",
        jp: "はい、ありますよ。あそこに 大きい 公園が ありますね。",
        reading: "はい、ありますよ。あそこに おおきい こうえんが ありますね。",
        romaji: "Hai, arimasu yo. Asoko ni ookii kouen ga arimasu ne.",
        vi: "Vâng, có đấy ạ. Đằng kia có một công viên lớn đúng không nào."
      },
      {
        speaker: "フン",
        jp: "はい。公園の 中に ありますか。",
        reading: "はい。こうえんの なかに ありますか。",
        romaji: "Hai. Kouen no naka ni arimasu ka.",
        vi: "Vâng. Bảo tàng nằm ở bên trong công viên phải không ạ?"
      },
      {
        speaker: "案内人",
        jp: "いいえ、公園の 中じゃありません。郵便局と 本屋の 間に あります。",
        reading: "いいえ、こうえんの なかじゃありません。ゆうびんきょくと ほんやの あいだに あります。",
        romaji: "Iie, kouen no naka ja arimasen. Yuubinkyoku to hon'ya no aida ni arimasu.",
        vi: "Không, không phải trong công viên đâu. Nó nằm ở giữa bưu điện và hiệu sách."
      },
      {
        speaker: "フン",
        jp: "そうですか。公園には 何が ありますか。",
        reading: "そうですか。こうえんには なにが ありますか。",
        romaji: "Sou desu ka. Kouen ni wa nani ga arimasu ka.",
        vi: "Thế ạ. Vậy ở trong công viên có gì thế chị?"
      },
      {
        speaker: "案内人",
        jp: "きれいな 池や 桜の 木などが あります。池の 近くに ハトや ウサギも いますよ。",
        reading: "きれいな いけや さくらの きなどが あります。いけの ちかくに ハトや ウサギも いますよ。",
        romaji: "Kirei na ike ya sakura no ki nado ga arimasu. Ike no chikaku ni hato ya usagi mo imasu yo.",
        vi: "Có nào là hồ nước đẹp, nào là cây hoa anh đào, v.v. Gần hồ còn có cả bồ câu và thỏ nữa đấy."
      },
      {
        speaker: "フン",
        jp: "わあ、いいですね！どうも ありがとうございます。",
        reading: "わあ、いいですね！どうも ありがとうございます。",
        romaji: "Waa, ii desu ne! Doumo arigatou gozaimasu.",
        vi: "Oa, tuyệt quá! Xin cảm ơn chị rất nhiều ạ."
      }
    ]
  },
  drills: [
    {
      id: "jp10-d1",
      viPrompt: "① Vợ tôi lúc nào cũng ở nhà. （いつも）",
      hint: "Vợ tôi = 妻は; lúc nào cũng ở nhà = いつも家にいます (người tồn tại ở đâu dùng にいます).",
      jpAnswer: "妻はいつも家にいます。",
      readingAnswer: "つまは いつも いえに います。",
      romajiAnswer: "Tsuma wa itsumo ie ni imasu.",
      acceptedAnswers: [
        "妻はいつも家にいます。",
        "妻はいつも家にいます",
        "私の妻はいつも家にいます。",
        "つまはいつもいえにいます。",
        "妻はいつもうちにいます。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「妻はいつも家にいます。」— 妻 (vợ mình) là con người nên động từ tồn tại bắt buộc là います, đi với địa điểm 家に."
    },
    {
      id: "jp10-d2",
      viPrompt: "② Ở giữa tôi và em trai có con mèo.（間）",
      hint: "Ở giữa tôi và em trai = 私と弟の間に; có con mèo (động vật) = 猫がいます.",
      jpAnswer: "私と弟の間に猫がいます。",
      readingAnswer: "わたしと おとうとの あいだに ねこが います。",
      romajiAnswer: "Watashi to otouto no aida ni neko ga imasu.",
      acceptedAnswers: [
        "私と弟の間に猫がいます。",
        "私と弟の間に猫がいます",
        "わたしとおとうとのあいだにねこがいます。",
        "私と弟の間にねこがいます。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「私と弟の間に猫がいます。」— Cấu trúc 'giữa A và B' là A と B の間, và mèo là động vật sống nên dùng がいます."
    },
    {
      id: "jp10-d3",
      viPrompt: "③ Trong cặp của tôi có nào là bút chì nào là tẩy.（など）",
      hint: "Trong cặp của tôi = 私のかばんの中に; nào là bút chì nào là tẩy = 鉛筆や消しゴムなどが + あります.",
      jpAnswer: "私のかばんの中に鉛筆や消しゴムなどがあります。",
      readingAnswer: "わたしの かばんの なかに えんぴつや けしゴムなどが あります。",
      romajiAnswer: "Watashi no kaban no naka ni enpitsu ya keshigomu nado ga arimasu.",
      acceptedAnswers: [
        "私のかばんの中に鉛筆や消しゴムなどがあります。",
        "私のかばんの中に鉛筆や消しゴムなどがあります",
        "私の鞄の中に鉛筆や消しゴムなどがあります。",
        "わたしのかばんのなかにえんぴつやけしゴムなどがあります。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「私のかばんの中に鉛筆や消しゴムなどがあります。」— Dùng や…など để liệt kê tiêu biểu đồ vật, kết thúc bằng があります."
    },
    {
      id: "jp10-d4",
      viPrompt: "④ Cậu đã có bạn gái chưa?（できます）",
      hint: "Có bạn gái mới (hình thành mối quan hệ) dùng cụm tự nhiên của người Nhật: 彼女ができましたか.",
      jpAnswer: "彼女ができましたか。",
      readingAnswer: "かのじょが できましたか。",
      romajiAnswer: "Kanojo ga dekimashita ka.",
      acceptedAnswers: [
        "彼女ができましたか。",
        "彼女ができましたか？",
        "彼女ができましたか?",
        "彼女ができましたか",
        "かのじょができましたか。",
        "かのじょができましたか？"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「彼女ができましたか？」— Ngoài 彼女がいますか (đang có bạn gái không), người Nhật rất hay hỏi 彼女ができましたか (đã có/kiếm được bạn gái chưa?)."
    },
    {
      id: "jp10-d5",
      viPrompt: "⑤ Trong tủ lạnh chẳng có cái gì cả. （冷蔵庫）",
      hint: "Trong tủ lạnh = 冷蔵庫の中に (hoặc 冷蔵庫に); chẳng có cái gì cả (đồ vật) = 何もありません.",
      jpAnswer: "冷蔵庫の中に何もありません。",
      readingAnswer: "れいぞうこの なかに なにも ありません。",
      romajiAnswer: "Reizouko no naka ni nanimo arimasen.",
      acceptedAnswers: [
        "冷蔵庫の中に何もありません。",
        "冷蔵庫の中に何もありません",
        "冷蔵庫に何もありません。",
        "冷蔵庫何もありません。",
        "冷蔵庫（の中に）何もありません。",
        "れいぞうこのなかになにもありません。",
        "れいぞうこになにもありません。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「冷蔵庫（の中に）何もありません。」— 何も đi với phủ định ありません để diễn tả 'không có bất cứ thứ gì bên trong'."
    }
  ],
  quiz: [
    {
      id: "jp10-q1",
      q: "庭に きれいな 桜の 木が（　）。",
      options: ["A. います", "B. あります", "C. します", "D. きます"],
      correct: 1,
      explain: "Cây cối / thực vật (桜の木) không tự di chuyển nên trong tiếng Nhật dùng động từ tồn tại あります (KHÔNG dùng います)."
    },
    {
      id: "jp10-q2",
      q: "池の 近くに 犬と 女の子が（　）。",
      options: ["A. あります", "B. います", "C. わかります", "D. あげます"],
      correct: 1,
      explain: "Con người (女の子) và động vật (犬) dùng động từ tồn tại います."
    },
    {
      id: "jp10-q3",
      q: "銀行は スーパーと ホテルの（　）に あります。",
      options: ["A. 隣", "B. 中", "C. 間", "D. 上"],
      correct: 2,
      explain: "Khi nêu hai mốc A と B (siêu thị và khách sạn), danh từ chỉ vị trí phù hợp duy nhất là 間 (あいだ - ở giữa siêu thị và khách sạn)."
    },
    {
      id: "jp10-q4",
      q: "箱の 中に 時計（　）写真などが あります。",
      options: ["A. と", "B. や", "C. に", "D. も"],
      correct: 1,
      explain: "Đi kèm など để liệt kê tiêu biểu ('nào là đồng hồ, nào là ảnh, v.v.') bắt buộc dùng trợ từ や (không dùng と với など)."
    },
    {
      id: "jp10-q5",
      q: "A:「教室に だれが いますか。」 B:「いいえ、だれ（　）いません。」",
      options: ["A. が", "B. を", "C. も", "D. は"],
      correct: 2,
      explain: "Phủ định tuyệt đối 'không có một ai cả': だれも いません."
    },
    {
      id: "jp10-q6",
      q: "ズン先生は 会議室（　）います。",
      options: ["A. で", "B. に", "C. を", "D. へ"],
      correct: 1,
      explain: "Với động từ chỉ sự tồn tại います / あります, địa điểm luôn đi với trợ từ に (KHÔNG dùng で!)."
    },
    {
      id: "jp10-q7",
      q: "A:「すみません、本屋は（　）に ありますか。」 B:「駅の 右側に あります。」",
      options: ["A. なに", "B. どれ", "C. どこ", "D. だれ"],
      correct: 2,
      explain: "Hỏi vị trí của hiệu sách dùng どこに ありますか (Hiệu sách nằm ở đâu?)."
    },
    {
      id: "jp10-q8",
      q: "Cặp từ trái nghĩa về vị trí nào sau đây là SAI?",
      options: [
        "A. 上（うえ） ↔ 下（した）",
        "B. 前（まえ） ↔ 後ろ（うしろ）",
        "C. 右（みぎ） ↔ 左（ひだり）",
        "D. 中（なか） ↔ 隣（となり）"
      ],
      correct: 3,
      explain: "Trái nghĩa với 中（なか - bên trong）là 外（そと - bên ngoài）, còn 隣（となり）là 'bên cạnh'."
    },
    {
      id: "jp10-q9",
      q: "Chữ Hán của câu「冷蔵庫の 左に 花屋が あります」có từ「冷蔵庫」nghĩa là gì?",
      options: ["A. Hiệu sách", "B. Tủ lạnh", "C. Công viên", "D. Thùng giấy"],
      correct: 1,
      explain: "冷蔵庫 (れいぞうこ - LÃNH TÀNG KHỐ) nghĩa là tủ lạnh."
    },
    {
      id: "jp10-q10",
      q: "Trong mục Văn hóa Bài 10 (Thế giới động vật - 動物), từ nào có nghĩa là 'chim cánh cụt' và 'cá heo'?",
      options: [
        "A. ペンギン và イルカ",
        "B. ハト và ウサギ",
        "C. リス và サル",
        "D. パンダ và カニ"
      ],
      correct: 0,
      explain: "ペンギン = chim cánh cụt, イルカ = cá heo. (ハト = bồ câu, ウサギ = thỏ, リス = sóc, サル = khỉ, パンダ = gấu trúc, カニ = cua)."
    }
  ]
});
