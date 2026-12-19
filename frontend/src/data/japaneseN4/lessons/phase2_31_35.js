// Dũng Mori × Minna no Nihongo II — JLPT N4 Curriculum — Phase 2 (Lessons 31 – 35)
// Chặng 2: Thể Ý Chí Vよう, Lời Khuyên ～たほうがいい, Phỏng Đoán ～でしょう/～かもしれません,
//          Thể Mệnh Lệnh – Cấm Chỉ, Làm Theo ～とおりに/～あとで & Thể Điều Kiện ～ば

window.registerJpN4Lesson({
  lesson: 31,
  phaseId: "jp4_p2",
  title: "Bài 31: Thể Ý Chí (Vよう) & Dự Định Tương Lai (つもり・予定)",
  summary: "① Thể ý chí (意向形 Vよう) • ② Vようと思っています (Dự định làm gì) • ③ Vる／Vないつもりです (Có ý định/không định) • ④ Vる／Nの予定です (Kế hoạch, lịch trình) • ⑤ まだ Vていません (Vẫn chưa làm)",
  videos: [
    "02. Ngữ pháp - Google Drive.mp4",
    "04. Đọc hiểu - Google Drive.mp4",
    "05. Nghe hiểu - Google Drive.mp4",
    "chữ hán.mp4",
    "từ vựng 2.mp4",
    "từ vựng.mp4"
  ],
  vocab: [
    { id: "jp31-v1", kana: "はじまります", kanji: "始まります", romaji: "hajimarimasu", hanViet: "THỦY", meaning: "Bắt đầu (buổi lễ bắt đầu: 式が始まります)", group: "1. Động từ học tập & dự định" },
    { id: "jp31-v2", kana: "つづけます", kanji: "続けます", romaji: "tsuzukemasu", hanViet: "TỤC", meaning: "Tiếp tục, duy trì", group: "1. Động từ học tập & dự định" },
    { id: "jp31-v3", kana: "みつけます", kanji: "見つけます", romaji: "mitsukemasu", hanViet: "KIẾN", meaning: "Tìm thấy, kiếm được (việc làm, đồ vật)", group: "1. Động từ học tập & dự định" },
    { id: "jp31-v4", kana: "うけます", kanji: "受けます", romaji: "ukemasu", hanViet: "THỤ", meaning: "Thi, tham dự kỳ thi (試験を受けます)", group: "1. Động từ học tập & dự định" },
    { id: "jp31-v5", kana: "にゅうがくします", kanji: "入学します", romaji: "nyuugaku shimasu", hanViet: "NHẬP HỌC", meaning: "Nhập học (vào đại học: 大学に入学します)", group: "1. Động từ học tập & dự định" },
    { id: "jp31-v6", kana: "そつぎょうします", kanji: "卒業します", romaji: "sotsugyou shimasu", hanViet: "TỐT NGHIỆP", meaning: "Tốt nghiệp (tốt nghiệp đại học: 大学を卒業します)", group: "1. Động từ học tập & dự định" },
    { id: "jp31-v7", kana: "しゅっせきします", kanji: "出席します", romaji: "shusseki shimasu", hanViet: "XUẤT TỊCH", meaning: "Tham dự, có mặt (cuộc họp, lễ cưới: ～に出席します)", group: "1. Động từ học tập & dự định" },
    { id: "jp31-v8", kana: "きゅうけいします", kanji: "休憩します", romaji: "kyuukei shimasu", hanViet: "HƯU KHẾ", meaning: "Nghỉ giải lao, nghỉ ngơi một lát", group: "1. Động từ học tập & dự định" },
    { id: "jp31-v9", kana: "のこります", kanji: "残ります", romaji: "nokorimasu", hanViet: "TÀN", meaning: "Ở lại, còn sót lại", group: "1. Động từ học tập & dự định" },
    { id: "jp31-v10", kana: "とじます", kanji: "閉じます", romaji: "tojimasu", hanViet: "BẾ", meaning: "Nhắm (mắt), đóng, gấp (sách)", group: "1. Động từ học tập & dự định" },
    { id: "jp31-v11", kana: "あつまります", kanji: "集まります", romaji: "atsumarimasu", hanViet: "TẬP", meaning: "Tập hợp, tụ họp lại", group: "1. Động từ học tập & dự định" },
    { id: "jp31-v12", kana: "きがつきます", kanji: "気が付きます", romaji: "ki ga tsukimasu", hanViet: "KHÍ PHỤ", meaning: "Để ý, nhận ra, phát hiện ra", group: "1. Động từ học tập & dự định" },

    { id: "jp31-v13", kana: "れんきゅう", kanji: "連休", romaji: "renkyuu", hanViet: "LIÊN HƯU", meaning: "Kỳ nghỉ dài ngày, chuỗi ngày nghỉ liên tiếp", group: "2. Sự kiện, buổi lễ & học thuật" },
    { id: "jp31-v14", kana: "さくぶん", kanji: "作文", romaji: "sakubun", hanViet: "TÁC VĂN", meaning: "Bài văn, bài tiểu luận", group: "2. Sự kiện, buổi lễ & học thuật" },
    { id: "jp31-v15", kana: "てんらんかい", kanji: "展覧会", romaji: "tenrankai", hanViet: "TRIỂN LÃM HỘI", meaning: "Cuộc triển lãm", group: "2. Sự kiện, buổi lễ & học thuật" },
    { id: "jp31-v16", kana: "けっこんしき", kanji: "結婚式", romaji: "kekkonshiki", hanViet: "KẾT HÔN THỨC", meaning: "Lễ cưới, đám cưới", group: "2. Sự kiện, buổi lễ & học thuật" },
    { id: "jp31-v17", kana: "おそうしき", kanji: "お葬式", romaji: "osoushiki", hanViet: "TÁNG THỨC", meaning: "Lễ tang, đám tang", group: "2. Sự kiện, buổi lễ & học thuật" },
    { id: "jp31-v18", kana: "しき", kanji: "式", romaji: "shiki", hanViet: "THỨC", meaning: "Buổi lễ, nghi thức", group: "2. Sự kiện, buổi lễ & học thuật" },
    { id: "jp31-v19", kana: "だいがくいん", kanji: "大学院", romaji: "daigakuin", hanViet: "ĐẠI HỌC VIỆN", meaning: "Cao học, sau đại học", group: "2. Sự kiện, buổi lễ & học thuật" },
    { id: "jp31-v20", kana: "よてい", kanji: "予定", romaji: "yotei", hanViet: "DỰ ĐỊNH", meaning: "Dự định, kế hoạch, lịch trình", group: "2. Sự kiện, buổi lễ & học thuật" },

    { id: "jp31-v21", kana: "ほんしゃ", kanji: "本社", romaji: "honsha", hanViet: "BẢN XÃ", meaning: "Trụ sở chính (của công ty)", group: "3. Địa điểm, đô thị & thiên nhiên" },
    { id: "jp31-v22", kana: "してん", kanji: "支店", romaji: "shiten", hanViet: "CHI ĐIẾM", meaning: "Chi nhánh (của công ty, ngân hàng)", group: "3. Địa điểm, đô thị & thiên nhiên" },
    { id: "jp31-v23", kana: "きょうかい", kanji: "教会", romaji: "kyoukai", hanViet: "GIÁO HỘI", meaning: "Nhà thờ", group: "3. Địa điểm, đô thị & thiên nhiên" },
    { id: "jp31-v24", kana: "どうぶつえん", kanji: "動物園", romaji: "doubutsuen", hanViet: "ĐỘNG VẬT VIÊN", meaning: "Sở thú, vườn bách thú", group: "3. Địa điểm, đô thị & thiên nhiên" },
    { id: "jp31-v25", kana: "おんせん", kanji: "温泉", romaji: "onsen", hanViet: "ÔN TUYỀN", meaning: "Suối nước nóng", group: "3. Địa điểm, đô thị & thiên nhiên" },
    { id: "jp31-v26", kana: "えいがかん", kanji: "映画館", romaji: "eigakan", hanViet: "ÁNH HỌA QUÁN", meaning: "Rạp chiếu phim", group: "3. Địa điểm, đô thị & thiên nhiên" },
    { id: "jp31-v27", kana: "むら", kanji: "村", romaji: "mura", hanViet: "THÔN", meaning: "Ngôi làng, thôn xóm", group: "3. Địa điểm, đô thị & thiên nhiên" },
    { id: "jp31-v28", kana: "とかい", kanji: "都会", romaji: "tokai", hanViet: "ĐÔ HỘI", meaning: "Đô thị, thành phố lớn", group: "3. Địa điểm, đô thị & thiên nhiên" },
    { id: "jp31-v29", kana: "そら", kanji: "空", romaji: "sora", hanViet: "KHÔNG", meaning: "Bầu trời", group: "3. Địa điểm, đô thị & thiên nhiên" },
    { id: "jp31-v30", kana: "しぜん", kanji: "自然", romaji: "shizen", hanViet: "TỰ NHIÊN", meaning: "Thiên nhiên, tự nhiên", group: "3. Địa điểm, đô thị & thiên nhiên" },
    { id: "jp31-v31", kana: "せかいじゅう", kanji: "世界中", romaji: "sekaijuu", hanViet: "THẾ GIỚI TRUNG", meaning: "Khắp thế giới, toàn thế giới", group: "3. Địa điểm, đô thị & thiên nhiên" },

    { id: "jp31-v32", kana: "おきゃくさん", kanji: "お客さん", romaji: "okyakusan", hanViet: "KHÁCH", meaning: "Khách, khách hàng", group: "4. Phó từ, tính từ & biểu hiện" },
    { id: "jp31-v33", kana: "こどもたち", kanji: "子供たち", romaji: "kodomotachi", hanViet: "TỬ CUNG", meaning: "Bọn trẻ, các em nhỏ", group: "4. Phó từ, tính từ & biểu hiện" },
    { id: "jp31-v34", kana: "だれか", kanji: "誰か", romaji: "dareka", hanViet: "THÙY", meaning: "Ai đó", group: "4. Phó từ, tính từ & biểu hiện" },
    { id: "jp31-v35", kana: "～のほう", kanji: "～の方", romaji: "~no hou", hanViet: "PHƯƠNG", meaning: "Phía ~, hướng ~", group: "4. Phó từ, tính từ & biểu hiện" },
    { id: "jp31-v36", kana: "ずっと", kanji: "", romaji: "zutto", hanViet: "", meaning: "Suốt, liền một mạch; hơn hẳn", group: "4. Phó từ, tính từ & biểu hiện" },
    { id: "jp31-v37", kana: "つきに", kanji: "月に", romaji: "tsuki ni", hanViet: "NGUYỆT", meaning: "Mỗi tháng ~ (ví dụ: 月に一回 = mỗi tháng 1 lần)", group: "4. Phó từ, tính từ & biểu hiện" },
    { id: "jp31-v38", kana: "ふつうの", kanji: "普通の", romaji: "futsuu no", hanViet: "PHỔ THÔNG", meaning: "Bình thường, thông thường (tàu thường)", group: "4. Phó từ, tính từ & biểu hiện" },
    { id: "jp31-v39", kana: "インターネット", kanji: "", romaji: "intaanetto", hanViet: "", meaning: "Mạng Internet", group: "4. Phó từ, tính từ & biểu hiện" },
    { id: "jp31-v40", kana: "いや（な）", kanji: "嫌（な）", romaji: "iya (na)", hanViet: "HIỀM", meaning: "Chán ghét, khó chịu, không ưa", group: "4. Phó từ, tính từ & biểu hiện" },
    { id: "jp31-v41", kana: "うつくしい", kanji: "美しい", romaji: "utsukushii", hanViet: "MỸ", meaning: "Tươi đẹp, mỹ lệ", group: "4. Phó từ, tính từ & biểu hiện" },
    { id: "jp31-v42", kana: "じゆうに", kanji: "自由に", romaji: "jiyuu ni", hanViet: "TỰ DO", meaning: "Một cách tự do, thoải mái", group: "4. Phó từ, tính từ & biểu hiện" },
    { id: "jp31-v43", kana: "すばらしさ", kanji: "素晴らしさ", romaji: "subarashisa", hanViet: "TỐ TÌNH", meaning: "Sự tuyệt vời, vẻ tuyệt diệu", group: "4. Phó từ, tính từ & biểu hiện" }
  ],
  grammar: [
    {
      id: "jp31-g1",
      pattern: "Thể ý chí (意向形 — Vよう)",
      title: "1. Cách chia & sử dụng Thể ý chí (Vよう = thể thông thường của Vましょう)",
      explain: "Thể ý chí là dạng thông thường của「Vましょう」, dùng để rủ rê thân mật ('Cùng làm ~ nào!') hoặc đề nghị giúp đỡ khi thêm「か」('手伝おうか' = Để mình giúp nhé?). Cách chia: Nhóm I đổi âm hàng い trước ます sang hàng お + う (書く → 書こう, 急ぐ → 急ごう, 休む → 休もう, 買う → 買おう). Nhóm II bỏ ます + よう (見る → 見よう, 覚える → 覚えよう). Nhóm III: します → しよう, 来ます(きます) → 来よう(こよう).",
      notes: [
        "Trong câu hỏi thể ý chí thân mật như「少し休もうか」(Nghỉ một chút nhé?), trợ từ「か」ở cuối câu KHÔNG bị lược bỏ.",
        "Chú ý động từ nhóm III「来ます (きます)」khi chia sang thể ý chí phải đọc là「こよう」(来よう), không đọc là きよう."
      ],
      examples: [
        { jp: "疲れたから、ちょっと休憩しよう。", reading: "つかれたから、ちょっときゅうけいしよう。", romaji: "Tsukareta kara, chotto kyuukei shiyou.", vi: "Mệt rồi nên chúng mình nghỉ giải lao một chút đi." },
        { jp: "時間がないから、急ごう！", reading: "じかんがないから、いそごう！", romaji: "Jikan ga nai kara, isogou!", vi: "Không còn thời gian nữa đâu, nhanh chân lên nào!" },
        { jp: "今暇だから、手伝おうか。", reading: "いまひまだから、てつだおうか。", romaji: "Ima hima dakara, tetsudaou ka.", vi: "Bây giờ tớ đang rảnh nên để tớ giúp cậu nhé?" }
      ]
    },
    {
      id: "jp31-g2",
      pattern: "Vようと 思っています ／ Vようと 思います",
      title: "2. Bày tỏ ý định của người nói: Định sẽ làm ~",
      explain: "Cả hai mẫu đều diễn tả ý định của người nói: ①「Vようと思います」diễn tả quyết định hoặc ý định nảy ra tức thời ngay tại thời điểm nói (chỉ dùng cho ngôi thứ nhất). ②「Vようと思っています」diễn tả dự định đã ấp ủ, quyết định từ trước và hiện tại vẫn đang giữ ý định đó (có thể dùng cho cả ngôi thứ ba).",
      notes: [
        "Khi nảy ra ý định bất chợt (ví dụ thấy chiếc mũ đẹp muốn mua ngay), phải dùng「買おうと思います」, KHÔNG dùng「買おうと思っています」.",
        "Dạng phủ định nhấn mạnh không hề có ý định làm gì là「Vようとは思いません」."
      ],
      examples: [
        { jp: "会社をやめて、1年ぐらい留学しようと思っています。", reading: "かいしゃをやめて、いちねんぐらいりゅうがくしようとおもっています。", romaji: "Kaisha o yamete, ichinen gurai ryuugaku shiyou to omotte imasu.", vi: "Tôi đang dự định nghỉ việc ở công ty và đi du học khoảng 1 năm." },
        { jp: "連休は家族と近くの温泉に行こうと思っています。", reading: "れんきゅうはかぞくとちかくのおんせんにいこうとおもっています。", romaji: "Renkyuu wa kazoku to chikaku no onsen ni ikou to omotte imasu.", vi: "Kỳ nghỉ dài ngày tới tôi định cùng gia đình đi suối nước nóng gần nhà." },
        { jp: "今日はまっすぐうちへ帰ろうと思います。", reading: "きょうはまっすぐうちへかえろうとおもいます。", romaji: "Kyou wa massugu uchi e kaerou to omoimasu.", vi: "Hôm nay tôi định sẽ về thẳng nhà." }
      ]
    },
    {
      id: "jp31-g3",
      pattern: "（Vる ／ Vない）つもりです",
      title: "3. Quyết tâm & dự định chắc chắn: Định làm / Định không làm ~",
      explain: "「Vるつもりです」diễn tả dự định chắc chắn, đã có kế hoạch cụ thể và khả năng thực hiện cao hơn「Vようと思っています」. Ngược lại,「Vないつもりです」diễn tả ý định/quyết tâm sẽ không làm một việc gì đó.",
      notes: [
        "「Vるつもりはありません」(Hoàn toàn không có ý định làm V) mang sắc thái phủ định mạnh mẽ hơn「Vないつもりです」(Định không làm V).",
        "Không dùng「～つもりですか」để hỏi trực tiếp cấp trên hay thầy cô (thay vào đó nên hỏi bằng「～予定ですか」)."
      ],
      examples: [
        { jp: "国へ帰っても、ずっと日本語の勉強を続けるつもりです。", reading: "くにへかえっても、ずっとにほんごのべんきょうをつづけるつもりです。", romaji: "Kuni e kaette mo, zutto Nihongo no benkyou o tsuzukeru tsumori desu.", vi: "Dù có về nước, tôi vẫn định sẽ tiếp tục học tiếng Nhật suốt." },
        { jp: "明日からはたばこを吸わないつもりです。", reading: "あしたからはたばこをすわないつもりです。", romaji: "Ashita kara wa tabako o suwanai tsumori desu.", vi: "Từ ngày mai tôi quyết định sẽ không hút thuốc lá nữa." },
        { jp: "夏休みにアルバイトはしないつもりです。", reading: "なつやすみにアルバイトはしないつもりです。", romaji: "Natsuyasumi ni arubaito wa shinai tsumori desu.", vi: "Kỳ nghỉ hè này tôi định sẽ không đi làm thêm." }
      ]
    },
    {
      id: "jp31-g4",
      pattern: "（Vる ／ Nの）予定です",
      title: "4. Lịch trình, kế hoạch đã ấn định: Theo kế hoạch / Dự kiến là ~",
      explain: "「予定 (よてい)」nghĩa là kế hoạch, lịch trình đã được sắp xếp trước (thường là lịch công tác, sự kiện của công ty, trường học, chuyến đi...). Động từ đứng trước「予定」luôn chia ở thể từ điển「Vる」, còn danh từ nối với「予定」bằng trợ từ「の」.",
      notes: [
        "Khác với「つもりです」chỉ nói về ý chí cá nhân, chủ ngữ của「～予定です」có thể là bản thân, người thứ ba (Trưởng phòng, thầy giáo) hoặc sự vật/sự kiện (Chuyến du lịch, buổi lễ).",
        "Lịch sự khi hỏi kế hoạch của người trên:「先生、週末は何かご予定がありますか。」"
      ],
      examples: [
        { jp: "来年の3月に大学を卒業する予定です。", reading: "らいねんのさんがつにだいがくをそつぎょうするよていです。", romaji: "Rainen no sangatsu ni daigaku o sotsugyou suru yotei desu.", vi: "Theo kế hoạch tôi sẽ tốt nghiệp đại học vào tháng 3 năm sau." },
        { jp: "部長は来週の月曜日に大阪へ出張する予定です。", reading: "ぶちょうはらいしゅうのげつようびにおおさかへしゅっちょうするよていです。", romaji: "Buchou wa raishuu no getsuyoubi ni Oosaka e shucchou suru yotei desu.", vi: "Trưởng phòng dự kiến sẽ đi công tác Osaka vào thứ Hai tuần tới." },
        { jp: "旅行は一週間ぐらいの予定です。", reading: "りょこうはいっしゅうかんぐらいのよていです。", romaji: "Ryokou wa isshuukan gurai no yotei desu.", vi: "Chuyến du lịch dự kiến kéo dài khoảng một tuần." }
      ]
    },
    {
      id: "jp31-g5",
      pattern: "まだ Vていません",
      title: "5. Trạng thái chưa hoàn thành: Vẫn chưa ~",
      explain: "Dùng để diễn tả một hành động vẫn chưa được thực hiện hoặc một sự việc vẫn chưa xảy ra tính đến thời điểm hiện tại. Đây là cách trả lời phủ định chuẩn xác cho câu hỏi「もう Vましたか」(Đã làm V chưa?).",
      notes: [
        "Tuyệt đối KHÔNG trả lời「いいえ、まだ Vませんでした」, mà phải dùng「いいえ、まだ Vていません」(hoặc ngắn gọn「いいえ、まだです」).",
        "So sánh:「まだ Vています」= vẫn còn đang diễn ra (ví dụ: 雨はまだ降っています = Trời vẫn còn đang mưa)."
      ],
      examples: [
        { jp: "銀行はまだ開いていません。", reading: "ぎんこうはまだあいていません。", romaji: "Ginkou wa mada aite imasen.", vi: "Ngân hàng vẫn chưa mở cửa." },
        { jp: "レポートはもう書きましたか。— いいえ、まだ書いていません。", reading: "レポートはもうかきましたか。— いいえ、まだかいていません。", romaji: "Repooto wa mou kakimashita ka. — Iie, mada kaite imasen.", vi: "Bạn đã viết báo cáo xong chưa? — Chưa, tôi vẫn chưa viết." }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 31: Quyết tâm ngày đầu năm mới (1月1日・新年の決意)",
    context: "Ngày mồng 1 Tết (1月1日), cả gia đình bạn Megumi quây quần công bố quyết tâm và dự định trong năm mới của từng thành viên.",
    contextVi: "Ngày mồng 1 Tết (1月1日), cả gia đình bạn Megumi quây quần công bố quyết tâm và dự định trong năm mới của từng thành viên.",
    lines: [
      {
        speaker: "めぐみ",
        jp: "今日は1月1日です。今年もみんなで新年の決意を発表しよう！お父さんからどうぞ。",
        reading: "きょうはいちがつついたちです。ことしもみんなでしんねんのけついをはっぴょうしよう！おとうさんからどうぞ。",
        romaji: "Kyou wa ichigatsu tsuitachi desu. Kotoshi mo minna de shinnen no ketsui o happyou shiyou! Otousan kara douzo.",
        vi: "Hôm nay là mồng 1 tháng 1. Năm nay cả nhà mình lại cùng công bố quyết tâm năm mới nào! Xin mời bố trước ạ."
      },
      {
        speaker: "父（虎男）",
        jp: "今年は50歳になるし、会社で部長になったし、体に気をつけようと思っています。お酒もできるだけ飲まないつもりです。",
        reading: "ことしはごじゅっさいになるし、かいしゃでぶちょうになったし、からだにきをつけようとおもっています。おさけもできるだけのまないつもりです。",
        romaji: "Kotoshi wa gojussai ni naru shi, kaisha de buchou ni natta shi, karada ni ki o tsukeyou to omotte imasu. Osake mo dekiru dake nomanai tsumori desu.",
        vi: "Năm nay bố tròn 50 tuổi, ở công ty lại vừa lên chức Trưởng phòng nên bố định sẽ chú ý giữ gìn sức khỏe. Rượu bia bố cũng định hạn chế uống hết mức có thể."
      },
      {
        speaker: "母（伸子）",
        jp: "私は今年、介護のボランティアを始めようと思っています。勉強をして、来年は資格も取るつもりです。",
        reading: "わたしはことし、かいごのボランティアをはじめようとおもっています。べんきょうをして、らいねんはしかくもとるつもりです。",
        romaji: "Watashi wa kotoshi, kaigo no borantia o hajimeyou to omotte imasu. Benkyou o shite, rainen wa shikaku mo toru tsumori desu.",
        vi: "Năm nay mẹ định bắt đầu tham gia tình nguyện chăm sóc người cao tuổi. Mẹ sẽ vừa học vừa định năm sau thi lấy cả chứng chỉ nữa."
      },
      {
        speaker: "めぐみ",
        jp: "素敵だね！私は将来バリでアジアの踊りを研究したいから、今年からインドネシア語の勉強を始めようと思っています。",
        reading: "すてきだね！わたしはしょうらいバリでアジアのおどりをけんきゅうしたいから、ことしからインドネシアごのべんきょうをはじめようとおもっています。",
        romaji: "Suteki da ne! Watashi wa shourai Bari de Ajia no odori o kenkyuu shitai kara, kotoshi kara Indoneshia-go no benkyou o hajimeyou to omotte imasu.",
        vi: "Tuyệt quá! Tương lai con muốn nghiên cứu điệu múa châu Á ở Bali nên từ năm nay con định bắt đầu học tiếng Indonesia."
      },
      {
        speaker: "弟（龍男）",
        jp: "僕は今年5年生になるから、学校の野球クラブに入ろうと思っています。今年は宿題を忘れないつもりです！",
        reading: "ぼくはことしごねんせいになるから、がっこうのやきゅうクラブにはいろうとおもっています。ことしはしゅくだいをわすれないつもりです！",
        romaji: "Boku wa kotoshi gonensei ni naru kara, gakkou no yakyuu kurabu ni hairou to omotte imasu. Kotoshi wa shukudai o wasurenai tsumori desu!",
        vi: "Năm nay em lên lớp 5 nên em định sẽ gia nhập câu lạc bộ bóng chày của trường. Năm nay em quyết không quên bài tập về nhà nữa đâu!"
      },
      {
        speaker: "父（虎男）",
        jp: "よし、いい予定だね。ところで龍男、冬休みの作文はもう書いたか。— あっ、まだ書いていません！",
        reading: "よし、いいよていだね。ところでたつお、ふゆやすみのさくぶんはもうかいたか。— あっ、まだかいていません！",
        romaji: "Yoshi, ii yotei da ne. Tokorode Tatsuo, fuyuyasumi no sakubun wa mou kaita ka. — A', mada kaite imasen!",
        vi: "Tốt lắm, kế hoạch hay đấy. Nhân tiện Tatsuo này, bài văn kỳ nghỉ đông con đã viết xong chưa? — Á, con vẫn chưa viết ạ!"
      }
    ]
  },
  drills: [
    {
      id: "jp31-d1",
      viPrompt: "Mệt rồi nên chúng mình nghỉ giải lao một chút đi. (休憩しよう)",
      hint: "つかれたから、ちょっと + きゅうけいしよう",
      jpAnswer: "疲れたから、ちょっと休憩しよう。",
      readingAnswer: "つかれたから、ちょっときゅうけいしよう。",
      romajiAnswer: "Tsukareta kara, chotto kyuukei shiyou.",
      acceptedAnswers: [
        "疲れたから、ちょっと休憩しよう",
        "つかれたから、ちょっときゅうけいしよう",
        "tsukareta kara, chotto kyuukei shiyou",
        "tsukareta kara chotto kyuukei shiyou"
      ],
      explain: "Động từ nhóm III「休憩します」chia sang thể ý chí là「休憩しよう」— dùng rủ rê thân mật thay cho「休憩しましょう」."
    },
    {
      id: "jp31-d2",
      viPrompt: "Cuối tuần này tôi định dẫn con đi sở thú. (連れて行こうと思っています)",
      hint: "この週末は子どもを動物園へ + つれていこうとおもっています",
      jpAnswer: "この週末は子どもを動物園へ連れて行こうと思っています。",
      readingAnswer: "このしゅうまつはこどもをどうぶつえんへつれていこうとおもっています。",
      romajiAnswer: "Kono shuumatsu wa kodomo o doubutsuen e tsurete ikou to omotte imasu.",
      acceptedAnswers: [
        "この週末は子どもを動物園へ連れて行こうと思っています",
        "この週末は子供を動物園へ連れて行こうと思っています",
        "このしゅうまつはこどもをどうぶつえんへつれていこうとおもっています",
        "kono shuumatsu wa kodomo o doubutsuen e tsurete ikou to omotte imasu"
      ],
      explain: "「連れて行きます」chia sang thể ý chí là「連れて行こう」+「と思っています」để diễn tả dự định đã ấp ủ cho dịp cuối tuần."
    },
    {
      id: "jp31-d3",
      viPrompt: "Dù về nước tôi vẫn định sẽ tiếp tục học tiếng Nhật. (続けるつもりです)",
      hint: "国へ帰っても、日本語の勉強を + つづけるつもりです",
      jpAnswer: "国へ帰っても、日本語の勉強を続けるつもりです。",
      readingAnswer: "くにへかえっても、にほんごのべんきょうをつづけるつもりです。",
      romajiAnswer: "Kuni e kaette mo, Nihongo no benkyou o tsuzukeru tsumori desu.",
      acceptedAnswers: [
        "国へ帰っても、日本語の勉強を続けるつもりです",
        "くにへかえっても、にほんごのべんきょうをつづけるつもりです",
        "kuni e kaette mo, nihongo no benkyou o tsuzukeru tsumori desu",
        "kuni e kaette mo nihongo no benkyou o tsuzukeru tsumori desu"
      ],
      explain: "Động từ thể từ điển「続ける」+「つもりです」thể hiện quyết tâm và kế hoạch rõ ràng sẽ duy trì việc học."
    },
    {
      id: "jp31-d4",
      viPrompt: "Tháng 3 năm sau tôi dự kiến sẽ tốt nghiệp đại học. (卒業する予定です)",
      hint: "来年の3月に大学を + そつぎょうするよていです",
      jpAnswer: "来年の3月に大学を卒業する予定です。",
      readingAnswer: "らいねんのさんがつにだいがくをそつぎょうするよていです。",
      romajiAnswer: "Rainen no sangatsu ni daigaku o sotsugyou suru yotei desu.",
      acceptedAnswers: [
        "来年の3月に大学を卒業する予定です",
        "来年の３月に大学を卒業する予定です",
        "らいねんのさんがつにだいがくをそつぎょうするよていです",
        "rainen no sangatsu ni daigaku o sotsugyou suru yotei desu"
      ],
      explain: "Tốt nghiệp trường nào dùng trợ từ「を」:「大学を卒業する」, kết hợp với「予定です」chỉ lịch trình học tập đã định sẵn."
    },
    {
      id: "jp31-d5",
      viPrompt: "Ngân hàng vẫn chưa mở cửa. (まだ開いていません)",
      hint: "銀行は + まだあいていません",
      jpAnswer: "銀行はまだ開いていません。",
      readingAnswer: "ぎんこうはまだあいていません。",
      romajiAnswer: "Ginkou wa mada aite imasen.",
      acceptedAnswers: [
        "銀行はまだ開いていません",
        "ぎんこうはまだあいていません",
        "ginkou wa mada aite imasen"
      ],
      explain: "Dùng「まだ Vていません」(開いていません) để diễn tả trạng thái sự việc vẫn chưa diễn ra tại thời điểm nói."
    }
  ],
  quiz: [
    {
      id: "jp31-q1",
      q: "Câu 1: よし！ 映画館へ 行こう！ — Cách đọc đúng của「映画館」là gì?",
      options: ["A. えいかかん", "B. えいがかん", "C. えがかん", "D. えかかん"],
      correct: 1,
      explain: "「映画館」(ÁNH HỌA QUÁN — rạp chiếu phim) đọc là「えいがかん」."
    },
    {
      id: "jp31-q2",
      q: "Câu 2: 母に 手紙を 書こうと 思っています。 — Cách đọc đúng của「手紙」là gì?",
      options: ["A. てかみ", "B. しゅがみ", "C. てがみ", "D. しゅかみ"],
      correct: 2,
      explain: "「手紙」(THỦ CHỈ — bức thư) biến âm đọc là「てがみ」."
    },
    {
      id: "jp31-q3",
      q: "Câu 3: 疲れたから、ちょっと（ ＿ ）。",
      options: ["A. 休憩しない", "B. 休憩する", "C. 休憩しよう", "D. 休憩したい"],
      correct: 2,
      explain: "Rủ rê người nghe cùng nghỉ giải lao bằng thể ý chí thông thường:「休憩しよう」(bằng với 休憩しましょう)."
    },
    {
      id: "jp31-q4",
      q: "Câu 4: 来年、家族を 日本に（ ＿ ）と 思っています。",
      options: ["A. 連れて", "B. 連れる", "C. 連れてこよう", "D. 連れよう"],
      correct: 2,
      explain: "「連れて来ます」(dẫn tới) có phần「来ます (きます)」thuộc nhóm III, chia sang thể ý chí là「連れてこよう」+「と思っています」."
    },
    {
      id: "jp31-q5",
      q: "Câu 5: お正月は 何を しますか。 — 家族と 温泉に（ ＿ ）と 思っています。",
      options: ["A. 行く", "B. 行こう", "C. 行って", "D. 行った"],
      correct: 1,
      explain: "Mẫu diễn tả dự định đã ấp ủ: Động từ thể ý chí「行こう」+「と思っています」."
    },
    {
      id: "jp31-q6",
      q: "Câu 6: 国へ 帰っても、柔道を（ ＿ ）つもりです。",
      options: ["A. 続けよう", "B. 続けている", "C. 続けたい", "D. 続ける"],
      correct: 3,
      explain: "Trước「つもりです」động từ phải ở thể từ điển「Vる」(続ける) hoặc thể phủ định「Vない」(続けない), không dùng thể ý chí."
    },
    {
      id: "jp31-q7",
      q: "Câu 7: レポートは もう できましたか。 — いいえ、まだ（ ＿ ）。",
      options: ["A. 書きました", "B. できませんでした", "C. 書いていませんでした", "D. できていません"],
      correct: 3,
      explain: "Câu hỏi「もう Vましたか」khi trả lời 'vẫn chưa' phải dùng「いいえ、まだ Vていません」(まだできていません)."
    },
    {
      id: "jp31-q8",
      q: "Câu 8: 今日は 朝から（ ＿ ）本を 読んでいました。",
      options: ["A. いつも", "B. まだ", "C. もっと", "D. ずっと"],
      correct: 3,
      explain: "Phó từ「ずっと」đi với mốc thời gian「朝から」mang nghĩa 'suốt, liền một mạch từ sáng'."
    },
    {
      id: "jp31-q9",
      q: "Câu 9: 日本の 大学（ ＿ ）入学します。",
      options: ["A. に", "B. が", "C. を", "D. で"],
      correct: 0,
      explain: "Nhập học vào trường nào dùng trợ từ「に」:「大学に入学します」."
    },
    {
      id: "jp31-q10",
      q: "Câu 10: 来年の 3月に 大学（ ＿ ）卒業する 予定です。",
      options: ["A. に", "B. が", "C. を", "D. で"],
      correct: 2,
      explain: "Tốt nghiệp rời khỏi trường nào dùng trợ từ「を」:「大学を卒業します」."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 32,
  phaseId: "jp4_p2",
  title: "Bài 32: Lời Khuyên (～たほうがいい) & Phỏng Đoán (でしょう・かもしれません)",
  summary: "① Vた／Vないほうがいいです (Lời khuyên nên/không nên) • ② Thể thường + でしょう (Có lẽ, chắc là ~80%) • ③ Thể thường + かもしれません (Biết đâu, có thể ~50%) • ④ きっと／たぶん／もしかしたら • ⑤ Lượng từ + で (Giới hạn thời gian/chi phí)",
  videos: [
    "01. Chữ hán - Google Drive.mp4",
    "05. Nghe hiểu - Google Drive.mp4",
    "chữ hán 32.mp4",
    "từ vựng 2.mp4",
    "từ vựng.mp4",
    "đọc hiểu.mp4"
  ],
  vocab: [
    { id: "jp32-v1", kana: "うんどうします", kanji: "運動します", romaji: "undou shimasu", hanViet: "VẬN ĐỘNG", meaning: "Vận động, tập thể dục thể thao", group: "1. Sức khỏe, bệnh tật & vận động" },
    { id: "jp32-v2", kana: "なおります", kanji: "治ります", romaji: "naorimasu", hanViet: "TRỊ", meaning: "Khỏi (bệnh, vết thương: 病気が治ります)", group: "1. Sức khỏe, bệnh tật & vận động" },
    { id: "jp32-v3", kana: "ひやします", kanji: "冷やします", romaji: "hiyashimasu", hanViet: "LÃNH", meaning: "Làm lạnh, chườm mát", group: "1. Sức khỏe, bệnh tật & vận động" },
    { id: "jp32-v4", kana: "むりをします", kanji: "無理をします", romaji: "muri o shimasu", hanViet: "VÔ LÝ", meaning: "Làm quá sức, gắng sức quá mức", group: "1. Sức khỏe, bệnh tật & vận động" },
    { id: "jp32-v5", kana: "ゆっくりします", kanji: "", romaji: "yukkuri shimasu", hanViet: "", meaning: "Nghỉ ngơi thư thái, dưỡng sức", group: "1. Sức khỏe, bệnh tật & vận động" },
    { id: "jp32-v6", kana: "やけど", kanji: "火傷", romaji: "yakedo", hanViet: "HỎA THƯƠNG", meaning: "Vết bỏng (やけどをします: bị bỏng)", group: "1. Sức khỏe, bệnh tật & vận động" },
    { id: "jp32-v7", kana: "けが", kanji: "怪我", romaji: "kega", hanViet: "QUÁI NGÃ", meaning: "Vết thương (けがをします: bị thương)", group: "1. Sức khỏe, bệnh tật & vận động" },
    { id: "jp32-v8", kana: "せき", kanji: "咳", romaji: "seki", hanViet: "KHÁI", meaning: "Cơn ho (せきが出ます: bị ho)", group: "1. Sức khỏe, bệnh tật & vận động" },
    { id: "jp32-v9", kana: "インフルエンザ", kanji: "", romaji: "infuruenza", hanViet: "", meaning: "Bệnh cúm dịch (Influenza)", group: "1. Sức khỏe, bệnh tật & vận động" },
    { id: "jp32-v10", kana: "い", kanji: "胃", romaji: "i", hanViet: "VỊ", meaning: "Dạ dày", group: "1. Sức khỏe, bệnh tật & vận động" },
    { id: "jp32-v11", kana: "けんこう", kanji: "健康", romaji: "kenkou", hanViet: "KIỆN KHANG", meaning: "Sức khỏe", group: "1. Sức khỏe, bệnh tật & vận động" },
    { id: "jp32-v12", kana: "ストレス", kanji: "", romaji: "sutoresu", hanViet: "", meaning: "Stress, căng thẳng tâm lý", group: "1. Sức khỏe, bệnh tật & vận động" },
    { id: "jp32-v13", kana: "はたらきすぎ", kanji: "働きすぎ", romaji: "hatarakisugi", hanViet: "ĐỘNG", meaning: "Sự làm việc quá sức", group: "1. Sức khỏe, bệnh tật & vận động" },

    { id: "jp32-v14", kana: "やみます", kanji: "止みます", romaji: "yamimasu", hanViet: "CHỈ", meaning: "Tạnh, ngừng (mưa tạnh: 雨が止みます)", group: "2. Thời tiết, thiên nhiên & phương hướng" },
    { id: "jp32-v15", kana: "はれます", kanji: "晴れます", romaji: "haremasu", hanViet: "TÌNH", meaning: "Nắng, quang đãng", group: "2. Thời tiết, thiên nhiên & phương hướng" },
    { id: "jp32-v16", kana: "くもります", kanji: "曇ります", romaji: "kumorimasu", hanViet: "ĐÀM", meaning: "Nhiều mây, âm u", group: "2. Thời tiết, thiên nhiên & phương hướng" },
    { id: "jp32-v17", kana: "ふきます", kanji: "吹きます", romaji: "fukimasu", hanViet: "XUY", meaning: "Thổi (gió thổi: 風が吹きます)", group: "2. Thời tiết, thiên nhiên & phương hướng" },
    { id: "jp32-v18", kana: "つづきます", kanji: "続きます", romaji: "tsuzukimasu", hanViet: "TỤC", meaning: "Tiếp diễn, kéo dài (sốt/nắng nóng kéo dài)", group: "2. Thời tiết, thiên nhiên & phương hướng" },
    { id: "jp32-v19", kana: "たいよう", kanji: "太陽", romaji: "taiyou", hanViet: "THÁI DƯƠNG", meaning: "Mặt trời", group: "2. Thời tiết, thiên nhiên & phương hướng" },
    { id: "jp32-v20", kana: "ほし", kanji: "星", romaji: "hoshi", hanViet: "TINH", meaning: "Ngôi sao", group: "2. Thời tiết, thiên nhiên & phương hướng" },
    { id: "jp32-v21", kana: "つき", kanji: "月", romaji: "tsuki", hanViet: "NGUYỆT", meaning: "Mặt trăng", group: "2. Thời tiết, thiên nhiên & phương hướng" },
    { id: "jp32-v22", kana: "かぜ", kanji: "風", romaji: "kaze", hanViet: "PHONG", meaning: "Cơn gió", group: "2. Thời tiết, thiên nhiên & phương hướng" },
    { id: "jp32-v23", kana: "きた／みなみ", kanji: "北／南", romaji: "kita / minami", hanViet: "BẮC / NAM", meaning: "Phía Bắc / Phía Nam", group: "2. Thời tiết, thiên nhiên & phương hướng" },
    { id: "jp32-v24", kana: "にし／ひがし", kanji: "西／東", romaji: "nishi / higashi", hanViet: "TÂY / ĐÔNG", meaning: "Phía Tây / Phía Đông", group: "2. Thời tiết, thiên nhiên & phương hướng" },
    { id: "jp32-v25", kana: "こんや", kanji: "今夜", romaji: "kon'ya", hanViet: "KIM DẠ", meaning: "Tối nay, đêm nay", group: "2. Thời tiết, thiên nhiên & phương hướng" },
    { id: "jp32-v26", kana: "ゆうがた", kanji: "夕方", romaji: "yuugata", hanViet: "TỊCH PHƯƠNG", meaning: "Chiều tối, chạng vạng", group: "2. Thời tiết, thiên nhiên & phương hướng" },

    { id: "jp32-v27", kana: "せいこうします", kanji: "成功します", romaji: "seikou shimasu", hanViet: "THÀNH CÔNG", meaning: "Thành công", group: "3. Thi cử, vận may & đời sống" },
    { id: "jp32-v28", kana: "しっぱいします", kanji: "失敗します", romaji: "shippai shimasu", hanViet: "THẤT BẠI", meaning: "Thất bại, thi trượt (試験に失敗します)", group: "3. Thi cử, vận may & đời sống" },
    { id: "jp32-v29", kana: "ごうかくします", kanji: "合格します", romaji: "goukaku shimasu", hanViet: "HỢP CÁCH", meaning: "Thi đỗ (試験に合格します)", group: "3. Thi cử, vận may & đời sống" },
    { id: "jp32-v30", kana: "もどります", kanji: "戻ります", romaji: "modorimasu", hanViet: "LỆ", meaning: "Quay lại, trở về chỗ cũ", group: "3. Thi cử, vận may & đời sống" },
    { id: "jp32-v31", kana: "あたります", kanji: "当たります", romaji: "atarimasu", hanViet: "ĐƯƠNG", meaning: "Trúng (trúng xổ số: 宝くじが当たります)", group: "3. Thi cử, vận may & đời sống" },
    { id: "jp32-v32", kana: "すいどう", kanji: "水道", romaji: "suidou", hanViet: "THỦY ĐẠO", meaning: "Nước máy", group: "3. Thi cử, vận may & đời sống" },
    { id: "jp32-v33", kana: "エンジン", kanji: "", romaji: "enjin", hanViet: "", meaning: "Động cơ, máy móc", group: "3. Thi cử, vận may & đời sống" },
    { id: "jp32-v34", kana: "ほしうらない", kanji: "星占い", romaji: "hoshiuranai", hanViet: "TINH CHIÊM", meaning: "Bói chòm sao, tử vi cung hoàng đạo", group: "3. Thi cử, vận may & đời sống" },
    { id: "jp32-v35", kana: "たからくじ", kanji: "宝くじ", romaji: "takarakuji", hanViet: "BẢO", meaning: "Vé số, xổ số", group: "3. Thi cử, vận may & đời sống" },
    { id: "jp32-v36", kana: "れんあい／こいびと", kanji: "恋愛／恋人", romaji: "ren'ai / koibito", hanViet: "LUYẾN ÁI / LUYẾN NHÂN", meaning: "Tình yêu / Người yêu", group: "3. Thi cử, vận may & đời sống" },
    { id: "jp32-v37", kana: "おかねもち", kanji: "お金持ち", romaji: "okanemochi", hanViet: "KIM TRÌ", meaning: "Người giàu có", group: "3. Thi cử, vận may & đời sống" },

    { id: "jp32-v38", kana: "しんぱい（な）", kanji: "心配（な）", romaji: "shinpai (na)", hanViet: "TÂM PHỐI", meaning: "Lo lắng, bận tâm", group: "4. Tính từ, phó từ & giao tiếp" },
    { id: "jp32-v39", kana: "じゅうぶん（な）", kanji: "十分（な）", romaji: "juubun (na)", hanViet: "THẬP PHÂN", meaning: "Đầy đủ", group: "4. Tính từ, phó từ & giao tiếp" },
    { id: "jp32-v40", kana: "おかしい", kanji: "", romaji: "okashii", hanViet: "", meaning: "Lạ, bất thường, có vấn đề; buồn cười", group: "4. Tính từ, phó từ & giao tiếp" },
    { id: "jp32-v41", kana: "うるさい", kanji: "", romaji: "urusai", hanViet: "", meaning: "Ồn ào, ầm ĩ", group: "4. Tính từ, phó từ & giao tiếp" },
    { id: "jp32-v42", kana: "おそく", kanji: "遅く", romaji: "osoku", hanViet: "TRÌ", meaning: "Muộn, khuya (夜遅く = đêm khuya)", group: "4. Tính từ, phó từ & giao tiếp" },
    { id: "jp32-v43", kana: "こんなに／そんなに／あんなに", kanji: "", romaji: "konna ni / sonna ni / anna ni", hanViet: "", meaning: "Đến mức thế này / thế đó / thế kia", group: "4. Tính từ, phó từ & giao tiếp" },
    { id: "jp32-v44", kana: "もしかしたら", kanji: "", romaji: "moshikashitara", hanViet: "", meaning: "Biết đâu chừng, không khéo là (đi với かもしれません)", group: "4. Tính từ, phó từ & giao tiếp" },
    { id: "jp32-v45", kana: "それはいけませんね", kanji: "", romaji: "sore wa ikemasen ne", hanViet: "", meaning: "Thế thì gay quá / Thế thì không ổn rồi (chia sẻ khi nghe tin xấu)", group: "4. Tính từ, phó từ & giao tiếp" }
  ],
  grammar: [
    {
      id: "jp32-g1",
      pattern: "（Vた ／ Vない）ほうが いいです",
      title: "1. Đưa ra lời khuyên: Nên làm / Không nên làm ~",
      explain: "Dùng để khuyên nhủ người nghe nên làm gì (chú ý khẳng định bắt buộc chia ở quá khứ「Vたほうがいいです」) hoặc không nên làm gì (phủ định dùng「Vないほうがいいです」). Mẫu này hàm ý nếu làm ngược lại sẽ dẫn đến kết quả không tốt.",
      notes: [
        "Vì mang sắc thái khuyên bảo khá mạnh, tránh lạm dụng với cấp trên; thường thêm「よ」ở cuối câu để lời khuyên ấm áp, thân thiện hơn.",
        "So sánh với「Vたらいいですよ」: khi chỉ gợi ý nhẹ nhàng một lựa chọn (ví dụ gợi ý đi ngắm chùa ở Kyoto), dùng「京都へ行ったらいいですよ」sẽ tự nhiên hơn「行ったほうがいい」."
      ],
      examples: [
        { jp: "毎日運動したほうがいいです。", reading: "まいにちうんどうしたほうがいいです。", romaji: "Mainichi undou shita hou ga ii desu.", vi: "Bạn nên tập thể dục hằng ngày." },
        { jp: "熱があるんです。— じゃ、お風呂に入らないほうがいいですよ。", reading: "ねつがあるんです。— じゃ、おふろにはいらないほうがいいですよ。", romaji: "Netsu ga aru n desu. — Ja, ofuro ni hairanai hou ga ii desu yo.", vi: "Tôi đang bị sốt. — Thế thì bạn không nên tắm bồn đâu nhé." },
        { jp: "やけどをしたら、すぐ水道の水で冷やしたほうがいいです。", reading: "やけどをしたら、すぐすいどうのみずでひやしたほうがいいです。", romaji: "Yakedo o shitara, sugu suidou no mizu de hiyashita hou ga ii desu.", vi: "Nếu bị bỏng thì nên làm mát ngay bằng nước máy." }
      ]
    },
    {
      id: "jp32-g2",
      pattern: "（V / Aい / Aな / N Thể thông thường）＋ でしょう",
      title: "2. Phỏng đoán có cơ sở chắc chắn (~80%): Có lẽ, chắc là ~",
      explain: "Diễn tả sự suy đoán của người nói dựa trên thông tin, căn cứ đã biết (như dự báo thời tiết, thói quen). Khi chia sang thể thông thường, tính từ đuôi な và danh từ BỎ「だ」trước「でしょう」. Thường đi kèm phó từ「きっと」(chắc chắn) hoặc「たぶん」(có lẽ).",
      notes: [
        "Hạ giọng ở cuối「でしょう⤵」mang nghĩa phỏng đoán ('Chắc là sẽ...'). Nếu lên giọng「でしょう⤴」(Bài 21) sẽ biến thành câu hỏi xác nhận sự đồng tình ('...đúng không?').",
        "Dạng câu hỏi phỏng đoán「合格するでしょうか」(Liệu anh ấy có đỗ không nhỉ?) dùng để hỏi ý kiến dự đoán của người nghe."
      ],
      examples: [
        { jp: "明日は雨が降るでしょう。", reading: "あしたはあめがふるでしょう。", romaji: "Ashita wa ame ga furu deshou.", vi: "Ngày mai có lẽ trời sẽ mưa." },
        { jp: "よく晴れていますから、今夜はきっと星がきれいでしょう。", reading: "よくはれていますから、こんやはきっとほしがきれいでしょう。", romaji: "Yoku harete imasu kara, kon'ya wa kitto hoshi ga kirei deshou.", vi: "Vì trời rất quang đãng nên tối nay chắc hẳn sao sẽ đẹp lắm." },
        { jp: "ハイさんは毎日6時間も勉強したから、きっと合格するでしょう。", reading: "ハイさんはまいにちろくじかんもべんきょうしたから、きっとごうかくするでしょう。", romaji: "Hai-san wa mainichi rokujikan mo benkyou shita kara, kitto goukaku suru deshou.", vi: "Anh Hải học mỗi ngày tới 6 tiếng nên chắc chắn sẽ thi đỗ." }
      ]
    },
    {
      id: "jp32-g3",
      pattern: "（V / Aい / Aな / N Thể thông thường）＋ かもしれません",
      title: "3. Phỏng đoán khả năng thấp (~50%): Biết đâu, không khéo là, có thể ~",
      explain: "Diễn tả khả năng một sự việc có thể xảy ra (xác suất khoảng 30–50%, thấp hơn nhiều so với「でしょう」). Tính từ đuôi な và danh từ cũng BỎ「だ」trước「かもしれません」. Rất hay đi kèm phó từ「もしかしたら」ở đầu câu.",
      notes: [
        "「Vないかもしれません」dùng khi mặc định sự việc sẽ xảy ra nhưng lo ngại có khả năng không xảy ra (ví dụ: 約束の時間に間に合わないかもしれません = Không khéo lại không kịp giờ hẹn)."
      ],
      examples: [
        { jp: "道が込んでいますから、約束の時間に間に合わないかもしれません。", reading: "みちがこんでいますから、やくそくのじかんにまにあわないかもしれません。", romaji: "Michi ga konde imasu kara, yakusoku no jikan ni maniawanai kamoshiremasen.", vi: "Vì đường đang đông nên có thể chúng ta sẽ không kịp giờ hẹn." },
        { jp: "エンジンの音がおかしいです。もしかしたら故障かもしれません。", reading: "エンジンのあとがおかしいです。もしかしたらこしょうかもしれません。", romaji: "Enjin no oto ga okashii desu. Moshikashitara koshou kamoshiremasen.", vi: "Tiếng động cơ nghe lạ lắm. Biết đâu là bị hỏng rồi cũng nên." },
        { jp: "夜は寒くなるかもしれませんから、コートを持って行ったほうがいいですよ。", reading: "よるはさむくなるかもしれませんから、コートをもっていったほうがいいですよ。", romaji: "Yoru wa samuku naru kamoshiremasen kara, kooto o motte itta hou ga ii desu yo.", vi: "Ban đêm có thể trời sẽ trở lạnh nên bạn nên mang theo áo khoác nhé." }
      ]
    },
    {
      id: "jp32-g4",
      pattern: "きっと ／ たぶん ／ もしかしたら",
      title: "4. Ba bậc phó từ phỏng đoán: Chắc chắn / Có lẽ / Biết đâu chừng",
      explain: "Ba phó từ chỉ mức độ tin chắc giảm dần của người nói: ①「きっと」(~80–90%, gần như chắc chắn) → thường đi với「～でしょう / ～ます」; ②「たぶん」(~60–70%, có lẽ) → thường đi với「～でしょう / ～と思います」; ③「もしかしたら」(~30–50%, biết đâu, có khi) → thường đi với「～かもしれません」.",
      notes: [
        "Nắm vững cặp đôi vàng trong đề thi JLPT N4:「きっと／たぶん ～ でしょう」và「もしかしたら ～ かもしれません」."
      ],
      examples: [
        { jp: "明日はきっといい天気でしょう。", reading: "あしたはきっといい天気でしょう。", romaji: "Ashita wa kitto ii tenki deshou.", vi: "Ngày mai chắc chắn thời tiết sẽ đẹp." },
        { jp: "山田さんはこのニュースをたぶん知らないと思います。", reading: "やまださんはこのニュースをたぶんしらないとおもいます。", romaji: "Yamada-san wa kono nyuusu o tabun shiranai to omoimasu.", vi: "Tôi nghĩ có lẽ anh Yamada không biết tin tức này." },
        { jp: "もしかしたら3月に卒業できないかもしれません。", reading: "もしかしたらさんがつにそつぎょうできないかもしれません。", romaji: "Moshikashitara sangatsu ni sotsugyou dekinai kamoshiremasen.", vi: "Không khéo tôi không tốt nghiệp được vào tháng 3 mất." }
      ]
    },
    {
      id: "jp32-g5",
      pattern: "Từ để hỏi ＋ か ＋ Tính từ ＋ N  &  Lượng từ ＋ で",
      title: "5. Cụm bất định「何か心配なこと」& Giới hạn「30分で」",
      explain: "① Khi bổ nghĩa tính từ cho đại từ bất định (なにか, どこか, だれか), tính từ + danh từ phải đứng SAU「～か」:「何か心配なこと」(chuyện gì đó lo lắng),「どこかいい所」(nơi nào đó hay). ② Trợ từ「で」đứng sau lượng từ chỉ giới hạn thời gian, tiền bạc, số lượng cần thiết để thực hiện xong việc gì (trong vòng / với mức ~).",
      notes: [
        "Tuyệt đối không nói「心配な何か」mà phải nói「何か心配なこと」.",
        "Ví dụ giới hạn bằng で:「駅から歩いて5分で行けます」(Từ ga đi bộ trong vòng 5 phút là tới được)."
      ],
      examples: [
        { jp: "何か心配なことがあるんですか。", reading: "なにかしんぱいなことがあるんですか。", romaji: "Nanika shinpai na koto ga aru n desu ka.", vi: "Bạn đang có chuyện gì lo lắng sao?" },
        { jp: "ここから駅まで30分で行けますか。", reading: "ここからえきまでさんじゅっぷんでいけますか。", romaji: "Koko kara eki made sanjuppun de ikemasu ka.", vi: "Từ đây có thể đi tới nhà ga trong vòng 30 phút không?" }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 32: Hoa anh đào và lễ hội ngắm hoa (桜とお花見)",
    context: "Minh và Yamada trò chuyện về bản tin dự báo hoa anh đào nở tại công viên Ueno cùng những lưu ý giữ sức khỏe khi đi ngắm hoa ban đêm.",
    contextVi: "Minh và Yamada trò chuyện về bản tin dự báo hoa anh đào nở tại công viên Ueno cùng những lưu ý giữ sức khỏe khi đi ngắm hoa ban đêm.",
    lines: [
      {
        speaker: "ミン",
        jp: "山田さん、春になると日本人はみんなお花見に行くんですね。桜はいつごろ咲くでしょうか。",
        reading: "やまださん、はるになるとにほんじんはみんなおはなみにいくんですね。さくらはいつごろさくでしょうか。",
        romaji: "Yamada-san, haru ni naru to Nihonjin wa minna ohanami ni iku n desu ne. Sakura wa itsu goro saku deshou ka.",
        vi: "Anh Yamada này, cứ sang xuân là người Nhật ai cũng đi ngắm hoa nhỉ. Không biết khoảng bao giờ hoa anh đào sẽ nở ạ?"
      },
      {
        speaker: "山田",
        jp: "桜が咲く時期は南から北へ移ります。沖縄は1月ごろ、北海道は5月ごろですが、東京の上野公園は来週の金曜日ごろ満開になるでしょう。",
        reading: "さくらがさくじきはみなみからきたへうつります。おきなわはいちがつごろ、ほっかいどうはごがつごろですが、とうきょうのうえのこうえんはらいしゅうのきんようびごろまんかいになるでしょう。",
        romaji: "Sakura ga saku jiki wa minami kara kita e utsurimasu. Okinawa wa ichigatsu goro, Hokkaidou wa gogatsu goro desu ga, Toukyou no Ueno Kouen wa raishuu no kin'youbi goro mankai ni naru deshou.",
        vi: "Thời điểm anh đào nở dịch chuyển dần từ Nam lên Bắc. Okinawa nở tầm tháng 1, Hokkaido tầm tháng 5, còn công viên Ueno ở Tokyo có lẽ thứ Sáu tuần sau sẽ nở rộ."
      },
      {
        speaker: "ミン",
        jp: "わあ、楽しみですね！昼と夜と、どちらの桜がきれいですか。",
        reading: "わあ、たのしみですね！ひるとよると、どちらのさくらがきれいですか。",
        romaji: "Waa, tanoshimi desu ne! Hiru to yoru to, dochira no sakura ga kirei desu ka.",
        vi: "Chà, háo hức quá! Hoa anh đào ban ngày và ban đêm thì lúc nào đẹp hơn ạ?"
      },
      {
        speaker: "山田",
        jp: "夜の桜もとてもきれいですよ。でも、お花見のころの夜は風が吹いて寒いかもしれませんから、暖かいセーターを持って行ったほうがいいですよ。",
        reading: "よるのさくらもとてもきれいですよ。でも、おはなみのころのよるはかぜがふいてさむいかもしれませんから、あたたかいセーターをもっていったほうがいいですよ。",
        romaji: "Yoru no sakura mo totemo kirei desu yo. Demo, ohanami no koro no yoru wa kaze ga fuite samui kamoshiremasen kara, atatakai seetaa o motte itta hou ga ii desu yo.",
        vi: "Hoa anh đào ban đêm cũng đẹp lắm đấy. Nhưng đêm mùa ngắm hoa có thể gió thổi lạnh nên bạn nên mang theo áo len ấm nhé."
      },
      {
        speaker: "ミン",
        jp: "実はきのうから少しせきが出て、のどが痛いんです…",
        reading: "じつはきのうからすこしせきがでて、のどがいたいんです…",
        romaji: "Jitsu wa kinou kara sukoshi seki ga dete, nodo ga itai n desu...",
        vi: "Thật ra từ hôm qua em hơi bị ho và đau họng..."
      },
      {
        speaker: "山田",
        jp: "それはいけませんね。もしかしたら風邪かもしれませんから、無理をしないで、今夜は早く寝たほうがいいですよ。",
        reading: "それはいけませんね。もしかしたらかぜかもしれませんから、むりをしないで、こんやははやくねたほうがいいですよ。",
        romaji: "Sore wa ikemasen ne. Moshikashitara kaze kamoshiremasen kara, muri o shinaide, kon'ya wa hayaku neta hou ga ii desu yo.",
        vi: "Thế thì không ổn rồi. Biết đâu là bị cảm rồi nên bạn đừng làm quá sức, tối nay nên đi ngủ sớm đi nhé."
      }
    ]
  },
  drills: [
    {
      id: "jp32-d1",
      viPrompt: "Bạn nên tập thể dục hằng ngày. (運動したほうがいいです)",
      hint: "毎日 + うんどうしたほうがいいです",
      jpAnswer: "毎日運動したほうがいいです。",
      readingAnswer: "まいにちうんどうしたほうがいいです。",
      romajiAnswer: "Mainichi undou shita hou ga ii desu.",
      acceptedAnswers: [
        "毎日運動したほうがいいです",
        "まいにちうんどうしたほうがいいです",
        "mainichi undou shita hou ga ii desu"
      ],
      explain: "Khuyên ai nên làm việc gì phải chia động từ sang thể た:「運動したほうがいいです」."
    },
    {
      id: "jp32-d2",
      viPrompt: "Khi bị sốt thì không nên vận động đâu nhé. (運動しないほうがいいですよ)",
      hint: "熱があるときは、+ うんどうしないほうがいいですよ",
      jpAnswer: "熱があるときは、運動しないほうがいいですよ。",
      readingAnswer: "ねつがあるときは、うんどうしないほうがいいですよ。",
      romajiAnswer: "Netsu ga aru toki wa, undou shinai hou ga ii desu yo.",
      acceptedAnswers: [
        "熱があるときは、運動しないほうがいいですよ",
        "熱があるときは運動しないほうがいいですよ",
        "ねつがあるときは、うんどうしないほうがいいですよ",
        "ねつがあるときはうんどうしないほうがいいですよ",
        "netsu ga aru toki wa, undou shinai hou ga ii desu yo",
        "netsu ga aru toki wa undou shinai hou ga ii desu yo"
      ],
      explain: "Khuyên không nên làm việc gì dùng thể ない:「Vないほうがいいですよ」."
    },
    {
      id: "jp32-d3",
      viPrompt: "Ngày mai có lẽ trời sẽ mưa. (雨が降るでしょう)",
      hint: "明日は + あめがふるでしょう",
      jpAnswer: "明日は雨が降るでしょう。",
      readingAnswer: "あしたはあめがふるでしょう。",
      romajiAnswer: "Ashita wa ame ga furu deshou.",
      acceptedAnswers: [
        "明日は雨が降るでしょう",
        "あしたはあめがふるでしょう",
        "ashita wa ame ga furu deshou"
      ],
      explain: "Động từ thể thông thường「降る」+「でしょう」diễn tả dự đoán thời tiết có cơ sở."
    },
    {
      id: "jp32-d4",
      viPrompt: "Tiếng động cơ nghe lạ lắm. Biết đâu là hỏng rồi cũng nên. (故障かもしれません)",
      hint: "エンジンの音がおかしいです。もしかしたら + こしょうかもしれません",
      jpAnswer: "エンジンの音がおかしいです。もしかしたら故障かもしれません。",
      readingAnswer: "エンジンのおとがおかしいです。もしかしたらこしょうかもしれません。",
      romajiAnswer: "Enjin no oto ga okashii desu. Moshikashitara koshou kamoshiremasen.",
      acceptedAnswers: [
        "エンジンの音がおかしいです。もしかしたら故障かもしれません",
        "エンジンのおとがおかしいです。もしかしたらこしょうかもしれません",
        "enjin no oto ga okashii desu. moshikashitara koshou kamoshiremasen"
      ],
      explain: "Danh từ「故障」đi trực tiếp với「かもしれません」(bỏ だ), kết hợp phó từ「もしかしたら」chỉ khả năng ~50%."
    },
    {
      id: "jp32-d5",
      viPrompt: "Từ đây có thể đi đến nhà ga trong vòng 30 phút. (30分で行けます)",
      hint: "ここから駅まで + 30ぷんでいけます",
      jpAnswer: "ここから駅まで30分で行けます。",
      readingAnswer: "ここからえきまでさんじゅっぷんでいけます。",
      romajiAnswer: "Koko kara eki made sanjuppun de ikemasu.",
      acceptedAnswers: [
        "ここから駅まで30分で行けます",
        "ここから駅まで３０分で行けます",
        "ここからえきまでさんじゅっぷんでいけます",
        "ここからえきまで30ぷんでいけます",
        "koko kara eki made sanjuppun de ikemasu",
        "koko kara eki made 30-pun de ikemasu"
      ],
      explain: "Trợ từ「で」sau lượng từ thời gian「30分」biểu thị giới hạn thời gian cần thiết để đi tới nhà ga."
    }
  ],
  quiz: [
    {
      id: "jp32-q1",
      q: "Câu 1: 写真を撮るとき、目を 閉じて しまいます。 — Cách đọc đúng của「閉じて」là gì?",
      options: ["A. まじて", "B. とじて", "C. あじて", "D. とうじて"],
      correct: 1,
      explain: "「閉じます」(BẾ — nhắm mắt, đóng sách) chia thể て là「閉じて (とじて)」."
    },
    {
      id: "jp32-q2",
      q: "Câu 2: どこに 住んでいますか。住所を 教えてください。 — Cách đọc đúng của「住んで／住所」là gì?",
      options: ["A. はこんで／じゅしょ", "B. やすんで／じゅうしょ", "C. すんで／じゅうしょ", "D. やんで／じゅしょ"],
      correct: 2,
      explain: "「住んで」đọc là「すんで」và「住所」(TRÚ SỞ — địa chỉ) có trường âm đọc là「じゅうしょ」."
    },
    {
      id: "jp32-q3",
      q: "Câu 3: 毎日（ ＿ ）ほうが いいです。",
      options: ["A. うんどうして", "B. うんどうした", "C. うんどうの", "D. うんどうする"],
      correct: 1,
      explain: "Mẫu câu đưa ra lời khuyên khẳng định bắt buộc chia động từ ở thể た:「Vたほうがいいです」."
    },
    {
      id: "jp32-q4",
      q: "Câu 4: 体の 調子が おかしいですね。 — （ ＿ ）かも しれませんね。",
      options: ["A. 病気", "B. 病気の", "C. 病気だ", "D. 病気に"],
      correct: 0,
      explain: "Danh từ đứng trước「かもしれません」phải bỏ「だ」:「病気かもしれません」."
    },
    {
      id: "jp32-q5",
      q: "Câu 5: あしたは きっと（ ＿ ）でしょう。",
      options: ["A. いい天気なん", "B. いい天気の", "C. いい天気だ", "D. いい天気"],
      correct: 3,
      explain: "Danh từ「いい天気」đứng trước「でしょう」phải bỏ「だ」:「いい天気でしょう」."
    },
    {
      id: "jp32-q6",
      q: "Câu 6: ここから 駅まで 30分（ ＿ ）行けます。",
      options: ["A. に", "B. が", "C. で", "D. へ"],
      correct: 2,
      explain: "Lượng từ thời gian + trợ từ「で」biểu thị giới hạn thời gian cần thiết ('đi tới được trong vòng 30 phút')."
    },
    {
      id: "jp32-q7",
      q: "Câu 7: エンジンの 音が おかしいです。（ ＿ ）故障かも しれません。",
      options: ["A. もし", "B. ぜひ", "C. もしかしたら", "D. きっと"],
      correct: 2,
      explain: "Phó từ「もしかしたら」(biết đâu chừng) chuyên đi cặp với「～かもしれません」."
    },
    {
      id: "jp32-q8",
      q: "Câu 8: A: 最近 時々 頭が 痛くなるんです。 — B: （ ＿ ）いけませんね。",
      options: ["A. あれは", "B. それは", "C. これは", "D. それも"],
      correct: 1,
      explain: "Câu cửa miệng bày tỏ sự cảm thông khi nghe người đối diện kể tình trạng xấu là「それはいけませんね」(Thế thì không ổn rồi)."
    },
    {
      id: "jp32-q9",
      q: "Câu 9: やけどを したとき、水（ ＿ ）冷やした ほうが いいです。",
      options: ["A. が", "B. を", "C. に", "D. で"],
      correct: 3,
      explain: "Làm mát BẰNG nước dùng trợ từ chỉ phương tiện/cách thức「で」:「水で冷やす」."
    },
    {
      id: "jp32-q10",
      q: "Câu 10: 勉強しませんでしたから、試験（ ＿ ）失敗するかも しれません。",
      options: ["A. に", "B. で", "C. を", "D. が"],
      correct: 0,
      explain: "Cả hai động từ「試験に合格します」(thi đỗ) và「試験に失敗します」(thi trượt) đều đi với trợ từ「に」."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 33,
  phaseId: "jp4_p2",
  title: "Bài 33: Thể Mệnh Lệnh – Cấm Chỉ, Giải Thích Biển Báo & Nhắn Tin",
  summary: "① Thể mệnh lệnh (命令形) & Vます＋なさい • ② Thể cấm đoán (禁止形 Vる＋な) • ③ ～と読みます／～と書いてあります • ④ X は Y という意味です • ⑤ ～と言っていました (Truyền đạt lời nói) • ⑥ ～と伝えていただけませんか (Nhờ nhắn lại)",
  videos: [
    "05. Nghe hiểu - Google Drive.mp4",
    "chữ hán.mp4",
    "ngữ pháp.mp4",
    "từ vựng 2.mp4",
    "từ vựng.mp4",
    "đọc hiểu.mp4"
  ],
  vocab: [
    { id: "jp33-v1", kana: "にげます", kanji: "逃げます", romaji: "nigemasu", hanViet: "ĐÀO", meaning: "Chạy trốn, bỏ chạy", group: "1. Động từ mệnh lệnh, quy tắc & giao tiếp" },
    { id: "jp33-v2", kana: "さわぎます", kanji: "騒ぎます", romaji: "sawagimasu", hanViet: "TAO", meaning: "Làm ồn, làm rùm beng", group: "1. Động từ mệnh lệnh, quy tắc & giao tiếp" },
    { id: "jp33-v3", kana: "あきらめます", kanji: "諦めます", romaji: "akiramemasu", hanViet: "ĐẾ", meaning: "Từ bỏ, bỏ cuộc", group: "1. Động từ mệnh lệnh, quy tắc & giao tiếp" },
    { id: "jp33-v4", kana: "なげます", kanji: "投げます", romaji: "nagemasu", hanViet: "ĐẦU", meaning: "Ném, quăng", group: "1. Động từ mệnh lệnh, quy tắc & giao tiếp" },
    { id: "jp33-v5", kana: "まもります", kanji: "守ります", romaji: "mamorimasu", hanViet: "THỦ", meaning: "Tuân thủ (quy tắc), bảo vệ", group: "1. Động từ mệnh lệnh, quy tắc & giao tiếp" },
    { id: "jp33-v6", kana: "あげます", kanji: "上げます", romaji: "agemasu", hanViet: "THƯỢNG", meaning: "Nâng lên, giơ lên, tăng lên", group: "1. Động từ mệnh lệnh, quy tắc & giao tiếp" },
    { id: "jp33-v7", kana: "さげます", kanji: "下げます", romaji: "sagemasu", hanViet: "HẠ", meaning: "Hạ xuống, cúi xuống, giảm xuống", group: "1. Động từ mệnh lệnh, quy tắc & giao tiếp" },
    { id: "jp33-v8", kana: "つたえます", kanji: "伝えます", romaji: "tsutaemasu", hanViet: "TRUYỀN", meaning: "Truyền đạt, nhắn lại", group: "1. Động từ mệnh lệnh, quy tắc & giao tiếp" },
    { id: "jp33-v9", kana: "ちゅういします", kanji: "注意します", romaji: "chuui shimasu", hanViet: "CHÚ Ý", meaning: "Chú ý, cẩn thận (với xe cộ: 車に注意します)", group: "1. Động từ mệnh lệnh, quy tắc & giao tiếp" },
    { id: "jp33-v10", kana: "はずします", kanji: "外します", romaji: "hazushimasu", hanViet: "NGOẠI", meaning: "Rời khỏi chỗ ngồi (席を外します), tháo ra", group: "1. Động từ mệnh lệnh, quy tắc & giao tiếp" },
    { id: "jp33-v11", kana: "りようします", kanji: "利用します", romaji: "riyou shimasu", hanViet: "LỢI DỤNG", meaning: "Sử dụng, tận dụng (dịch vụ, phương tiện)", group: "1. Động từ mệnh lệnh, quy tắc & giao tiếp" },

    { id: "jp33-v12", kana: "きそく", kanji: "規則", romaji: "kisoku", hanViet: "QUY TẮC", meaning: "Quy tắc, nội quy, kỷ luật", group: "2. Biển báo, ký hiệu & giao thông" },
    { id: "jp33-v13", kana: "しようきんし", kanji: "使用禁止", romaji: "shiyou kinshi", hanViet: "SỬ DỤNG CẤM CHỈ", meaning: "Cấm sử dụng", group: "2. Biển báo, ký hiệu & giao thông" },
    { id: "jp33-v14", kana: "たちいりきんし", kanji: "立入禁止", romaji: "tachiiri kinshi", hanViet: "LẬP NHẬP CẤM CHỈ", meaning: "Cấm vào (khu vực cấm phận sự miễn vào)", group: "2. Biển báo, ký hiệu & giao thông" },
    { id: "jp33-v15", kana: "いりぐち／でぐち", kanji: "入口／出口", romaji: "iriguchi / deguchi", hanViet: "NHẬP KHẨU / XUẤT KHẨU", meaning: "Cửa vào / Cửa ra", group: "2. Biển báo, ký hiệu & giao thông" },
    { id: "jp33-v16", kana: "ひじょうぐち", kanji: "非常口", romaji: "hijouguchi", hanViet: "PHI THƯỜNG KHẨU", meaning: "Cửa thoát hiểm khẩn cấp", group: "2. Biển báo, ký hiệu & giao thông" },
    { id: "jp33-v17", kana: "むりょう", kanji: "無料", romaji: "muryou", hanViet: "VÔ LIỆU", meaning: "Miễn phí", group: "2. Biển báo, ký hiệu & giao thông" },
    { id: "jp33-v18", kana: "ほんじつきゅうぎょう", kanji: "本日休業", romaji: "honjitsu kyuugyou", hanViet: "BẢN NHẬT HƯU NGHIỆP", meaning: "Hôm nay nghỉ / Hôm nay đóng cửa", group: "2. Biển báo, ký hiệu & giao thông" },
    { id: "jp33-v19", kana: "えいぎょうちゅう", kanji: "営業中", romaji: "eigyouchuu", hanViet: "DOANH NGHIỆP TRUNG", meaning: "Đang mở cửa kinh doanh", group: "2. Biển báo, ký hiệu & giao thông" },
    { id: "jp33-v20", kana: "しようちゅう", kanji: "使用中", romaji: "shiyouchuu", hanViet: "SỬ DỤNG TRUNG", meaning: "Đang sử dụng", group: "2. Biển báo, ký hiệu & giao thông" },
    { id: "jp33-v21", kana: "ちゅうしゃいはん", kanji: "駐車違反", romaji: "chuusha ihan", hanViet: "TRÚ XA VI PHẠN", meaning: "Vi phạm đỗ xe trái phép", group: "2. Biển báo, ký hiệu & giao thông" },
    { id: "jp33-v22", kana: "けいさつ", kanji: "警察", romaji: "keisatsu", hanViet: "CẢNH SÁT", meaning: "Cảnh sát", group: "2. Biển báo, ký hiệu & giao thông" },
    { id: "jp33-v23", kana: "ばっきん", kanji: "罰金", romaji: "bakkin", hanViet: "PHẠT KIM", meaning: "Tiền phạt", group: "2. Biển báo, ký hiệu & giao thông" },
    { id: "jp33-v24", kana: "マーク", kanji: "", romaji: "maaku", hanViet: "", meaning: "Ký hiệu, biểu tượng", group: "2. Biển báo, ký hiệu & giao thông" },

    { id: "jp33-v25", kana: "せき", kanji: "席", romaji: "seki", hanViet: "TỊCH", meaning: "Chỗ ngồi, ghế ngồi", group: "3. Đời sống, khẩn cấp & liên lạc" },
    { id: "jp33-v26", kana: "せんたくき", kanji: "洗濯機", romaji: "sentakuki", hanViet: "TẨY ĐẠC CƠ", meaning: "Máy giặt", group: "3. Đời sống, khẩn cấp & liên lạc" },
    { id: "jp33-v27", kana: "ボール", kanji: "", romaji: "booru", hanViet: "", meaning: "Quả bóng", group: "3. Đời sống, khẩn cấp & liên lạc" },
    { id: "jp33-v28", kana: "きゅうよう", kanji: "急用", romaji: "kyuuyou", hanViet: "CẤP DỤNG", meaning: "Việc gấp, chuyện khẩn cấp", group: "3. Đời sống, khẩn cấp & liên lạc" },
    { id: "jp33-v29", kana: "でんぽう", kanji: "電報", romaji: "denpou", hanViet: "ĐIỆN BÁO", meaning: "Bức điện báo (電報を打ちます: gửi điện báo)", group: "3. Đời sống, khẩn cấp & liên lạc" },
    { id: "jp33-v30", kana: "きとく", kanji: "危篤", romaji: "kitoku", hanViet: "NGUY ĐỐC", meaning: "Tình trạng nguy kịch, hiểm nghèo", group: "3. Đời sống, khẩn cấp & liên lạc" },
    { id: "jp33-v31", kana: "おもいびょうき", kanji: "重い病気", romaji: "omoi byouki", hanViet: "TRỌNG BỆNH KHÍ", meaning: "Bệnh nặng", group: "3. Đời sống, khẩn cấp & liên lạc" },
    { id: "jp33-v32", kana: "るす／るすばん", kanji: "留守／留守番", romaji: "rusu / rusuban", hanViet: "LƯU THỦ / LƯU THỦ PHIÊN", meaning: "Sự vắng nhà / Việc trông nhà", group: "3. Đời sống, khẩn cấp & liên lạc" },
    { id: "jp33-v33", kana: "おいわい", kanji: "お祝い", romaji: "oiwai", hanViet: "CHÚC", meaning: "Việc mừng, quà mừng", group: "3. Đời sống, khẩn cấp & liên lạc" },
    { id: "jp33-v34", kana: "なくなります", kanji: "亡くなります", romaji: "nakunarimasu", hanViet: "VONG", meaning: "Qua đời, mất", group: "3. Đời sống, khẩn cấp & liên lạc" },

    { id: "jp33-v35", kana: "だめ（な）", kanji: "", romaji: "dame (na)", hanViet: "", meaning: "Không được, không ổn, hỏng", group: "4. Từ nối, phó từ & khẩu ngữ" },
    { id: "jp33-v36", kana: "かなしい", kanji: "悲しい", romaji: "kanashii", hanViet: "BI", meaning: "Buồn bã, đau buồn", group: "4. Từ nối, phó từ & khẩu ngữ" },
    { id: "jp33-v37", kana: "ファイト", kanji: "", romaji: "faito", hanViet: "", meaning: "Cố lên! Quyết chiến! (khẩu hiệu cổ vũ)", group: "4. Từ nối, phó từ & khẩu ngữ" },
    { id: "jp33-v38", kana: "どういう～", kanji: "", romaji: "dou iu ~", hanViet: "", meaning: "~ nghĩa là gì, ~ như thế nào (どういう意味ですか)", group: "4. Từ nối, phó từ & khẩu ngữ" },
    { id: "jp33-v39", kana: "もう", kanji: "", romaji: "mou", hanViet: "", meaning: "Đã ~ rồi / Không còn ~ nữa (もう時間がない)", group: "4. Từ nối, phó từ & khẩu ngữ" },
    { id: "jp33-v40", kana: "あと～", kanji: "", romaji: "ato ~", hanViet: "", meaning: "Chỉ còn ~ nữa thôi (あと100メートル)", group: "4. Từ nối, phó từ & khẩu ngữ" },
    { id: "jp33-v41", kana: "～いない", kanji: "～以内", romaji: "~inai", hanViet: "DĨ NỘI", meaning: "Trong vòng ~ (1週間以内に = trong vòng 1 tuần)", group: "4. Từ nối, phó từ & khẩu ngữ" },
    { id: "jp33-v42", kana: "できるだけ", kanji: "", romaji: "dekiru dake", hanViet: "", meaning: "Cố gắng hết sức, trong khả năng có thể", group: "4. Từ nối, phó từ & khẩu ngữ" },
    { id: "jp33-v43", kana: "みじかく", kanji: "短く", romaji: "mijikaku", hanViet: "ĐOẢN", meaning: "Một cách ngắn gọn", group: "4. Từ nối, phó từ & khẩu ngữ" },
    { id: "jp33-v44", kana: "たとえば", kanji: "例えば", romaji: "tatoeba", hanViet: "LỆ", meaning: "Ví dụ như", group: "4. Từ nối, phó từ & khẩu ngữ" }
  ],
  grammar: [
    {
      id: "jp33-g1",
      pattern: "Thể mệnh lệnh (命令形) & Vます ＋ なさい",
      title: "1. Thể mệnh lệnh (Hãy làm ~!) & Mẫu nhắc nhở nhẹ Vます＋なさい",
      explain: "Cách chia Thể mệnh lệnh: Nhóm I đổi âm hàng い trước ます sang hàng え (書く → 書け, 急ぐ → 急げ, 飲む → 飲め, 頑張る → 頑張れ). Nhóm II bỏ ます + ろ (見る → 見ろ, 逃げる → 逃げろ). Nhóm III: します → しろ, 来ます(きます) → 来い(こい). Dùng khi khẩn cấp, khẩu lệnh, cổ vũ thể thao, biển báo hoặc nam giới lớn tuổi nói với người dưới.",
      notes: [
        "Động từ phi ý chí (わかる, できる, ある, 見える, 聞こえる) KHÔNG có thể mệnh lệnh.",
        "「Vます + なさい」(ví dụ: 早く寝なさい、勉強しなさい) mềm mỏng hơn, thường được bố mẹ/thầy cô (đặc biệt là nữ giới) dùng nhắc nhở con cái/học sinh; tuyệt đối không dùng với người trên."
      ],
      examples: [
        { jp: "火事だ！早く逃げろ！", reading: "かじだ！はやくにげろ！", romaji: "Kaji da! Hayaku nigero!", vi: "Cháy rồi! Mau chạy thoát thân đi!" },
        { jp: "頑張れ！あと100メートルだ！", reading: "がんばれ！あとひゃくメートルだ！", romaji: "Ganbare! Ato hyaku meetoru da!", vi: "Cố lên! Chỉ còn 100 mét nữa thôi!" },
        { jp: "もう遅いから、早く寝なさい。", reading: "もうおそいから、はやくねなさい。", romaji: "Mou osoi kara, hayaku nenasai.", vi: "Đã khuya rồi, con mau đi ngủ đi." }
      ]
    },
    {
      id: "jp33-g2",
      pattern: "Thể cấm đoán (禁止形 — Vる ＋ な)",
      title: "2. Thể cấm đoán: Đừng làm / Cấm làm ~!",
      explain: "Tất cả động từ thuộc cả 3 nhóm chỉ cần giữ nguyên Thể từ điển「Vる」rồi cộng trực tiếp「な」ở sau (入る → 入るな, 騒ぐ → 騒ぐな, 見る → 見るな, する → するな, 来る(くる) → 来るな(くるな)). Dùng trong biển cấm, tình huống nguy hiểm khẩn cấp, cổ vũ ('負けるな！' = Đừng chịu thua!) hoặc nam giới thân mật (thêm よ để làm mềm).",
      notes: [
        "Cẩn thận phân biệt:「Vる + な」= CẤM làm! (ví dụ: 食べるな = Đừng ăn!), còn「Vます + な(さい)」trong khẩu ngữ thân mật lại là HÃY làm! (食べな = 食べなさい = Ăn đi!)."
      ],
      examples: [
        { jp: "危ない！エレベーターを使うな！", reading: "あぶない！エレベーターをつかうな！", romaji: "Abunai! Erebeetaa o tsukau na!", vi: "Nguy hiểm! Đừng dùng thang máy!" },
        { jp: "電車の中で騒ぐな。", reading: "でんしゃのなかでさわぐな。", romaji: "Densha no naka de sawagu na.", vi: "Không được làm ồn trên tàu điện." },
        { jp: "すぐあきらめるな！最後まで頑張れ！", reading: "すぐあきらめるな！さいごまでがんばれ！", romaji: "Sugu akirameru na! Saigo made ganbare!", vi: "Đừng vội bỏ cuộc! Hãy cố gắng đến giây phút cuối cùng!" }
      ]
    },
    {
      id: "jp33-g3",
      pattern: "～と 読みます ／ ～と 書いてあります",
      title: "3. Cách đọc chữ Hán & Nội dung ghi trên biển báo",
      explain: "Trợ từ「と」dùng để trích dẫn âm đọc hoặc dòng chữ được viết sẵn: ①「あの漢字は何と読みますか — ～と読みます」(Chữ Hán kia đọc là gì? — Đọc là ~). ②「あそこに『～』と書いてあります」(Ở đằng kia có viết dòng chữ '~').",
      notes: [
        "Hỏi cách đọc luôn dùng「何と (なんと) 読みますか」, không dùng 何を."
      ],
      examples: [
        { jp: "あの漢字は何と読むんですか。— 「たちいりきんし」と読みます。", reading: "あのかんじはなんとよむんですか。— 「たちいりきんし」とよみます。", romaji: "Ano kanji wa nan to yomu n desu ka. — 'Tachiiri kinshi' to yomimasu.", vi: "Chữ Hán kia đọc là gì thế? — Đọc là 'Tachiiri kinshi'." },
        { jp: "あそこに「止まれ」と書いてあります。", reading: "あそこに「とまれ」とかいてあります。", romaji: "Asoko ni 'Tomare' to kaite arimasu.", vi: "Ở đằng kia có ghi biển 'Dừng lại'." }
      ]
    },
    {
      id: "jp33-g4",
      pattern: "X は Y という 意味です",
      title: "4. Giải thích ý nghĩa của từ ngữ, ký hiệu: X có nghĩa là Y",
      explain: "Dùng để định nghĩa hoặc giải thích ý nghĩa của từ vựng, biển báo, ký hiệu X. Trước「という意味です」thường là động từ/câu ở thể thông thường (hoặc thể mệnh lệnh/cấm đoán như 入るな, 使える). Khi hỏi ý nghĩa, dùng mẫu「X はどういう意味ですか」.",
      notes: [
        "Chú ý cặp câu hỏi – trả lời: Hỏi bằng「どういう意味ですか」→ Trả lời bằng「～という意味です」."
      ],
      examples: [
        { jp: "「立入禁止」はここに入るなという意味です。", reading: "「たちいりきんし」はここにはいるなといういみです。", romaji: "'Tachiiri kinshi' wa koko ni hairu na to iu imi desu.", vi: "'Lập nhập cấm chỉ' có nghĩa là cấm vào đây." },
        { jp: "このマークはどういう意味ですか。— 洗濯機で洗えるという意味です。", reading: "このマークはどういういみですか。— せんたくきであらえるといういみです。", romaji: "Kono maaku wa dou iu imi desu ka. — Sentakuki de araeru to iu imi desu.", vi: "Ký hiệu này có nghĩa là gì? — Nó có nghĩa là có thể giặt bằng máy giặt." },
        { jp: "「無料」はお金を払わなくてもいいという意味です。", reading: "「むりょう」はおかねをはらわなくてもいいといういみです。", romaji: "'Muryou' wa okane o harawanakute mo ii to iu imi desu.", vi: "'Miễn phí' có nghĩa là không cần trả tiền." }
      ]
    },
    {
      id: "jp33-g5",
      pattern: "～と 言っていました ／ ～と 伝えていただけませんか",
      title: "5. Truyền đạt lại lời nói của người thứ 3 & Nhờ chuyển lời nhắn lịch sự",
      explain: "①「（Thể thường）＋と言っていました」dùng để thuật lại lời nhắn/lời nói của người thứ ba cho người nghe. ②「Người nhận に（Thể thường）＋と伝えていただけませんか」dùng khi nhờ người nghe chuyển lời nhắn giúp mình một cách rất lịch sự.",
      notes: [
        "Khi trích dẫn gián tiếp (không có ngoặc「 」), mệnh đề trước「と」đổi sang thể thông thường (danh từ/tính từ な thêm だ, câu yêu cầu ～てください đổi thành ～てくれ hoặc thể mệnh lệnh)."
      ],
      examples: [
        { jp: "田中さんは明日休むと言っていました。", reading: "たなかさんはあしたやすむといっていました。", romaji: "Tanaka-san wa ashita yasumu to itte imashita.", vi: "Anh Tanaka có nhắn là ngày mai anh ấy nghỉ." },
        { jp: "すみませんが、渡辺さんに明日のパーティーは6時からだと伝えていただけませんか。", reading: "すみませんが、わたなべさんにあしたのパーティーはろくじからだとつたえていただけませんか。", romaji: "Sumimasen ga, Watanabe-san ni ashita no paatii wa rokuji kara da to tsutaete itadakemasen ka.", vi: "Xin lỗi, anh/chị có thể nhắn giúp với anh Watanabe rằng bữa tiệc ngày mai bắt đầu từ 6 giờ được không ạ?" }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 33: Hội thi Hét Lớn xả stress cuối năm (大声大会)",
    context: "Tháng 12 hằng năm tại thị trấn Nhật Bản có tổ chức 'Đại hội Hét Lớn' (大声大会) để mọi người hét thật to những điều muốn nói và xả hết stress trong năm.",
    contextVi: "Tháng 12 hằng năm tại thị trấn Nhật Bản có tổ chức 'Đại hội Hét Lớn' (大声大会) để mọi người hét thật to những điều muốn nói và xả hết stress trong năm.",
    lines: [
      {
        speaker: "リン",
        jp: "佐藤さん、あそこのポスターに「大声大会」と書いてありますね。あれはどういう意味ですか。",
        reading: "さとうさん、あそこのポスターに「おおごえたいかい」とかいてありますね。あれはどういういみですか。",
        romaji: "Satou-san, asoko no posutaa ni 'Oogoe Taikai' to kaite arimasu ne. Are wa dou iu imi desu ka.",
        vi: "Anh Sato ơi, trên tấm áp phích đằng kia có ghi 'Đại hội Hét Lớn'. Cái đó có nghĩa là gì thế ạ?"
      },
      {
        speaker: "佐藤",
        jp: "毎年12月に大きい声で何か叫んで、1年の嫌なことやストレスを忘れるイベントだよ。去年のテーマは「あの人に言いたい」だったんだ。",
        reading: "まいとしじゅうにがつにおおきいこえでなにかさけんで、いちねんのいやなことやストレスをわすれるイベントだよ。きょねんのテーマは「あのひとにいいたい」だったんだ。",
        romaji: "Maitoshi juunigatsu ni ookii koe de nanika sakende, ichinen no iya na koto ya sutoresu o wasureru ibento da yo. Kyonen no teema wa 'Ano hito ni iitai' datta n da.",
        vi: "Đó là sự kiện diễn ra mỗi tháng 12, mọi người hét thật to một điều gì đó để quên đi chuyện buồn và stress cả năm. Chủ đề năm ngoái là 'Điều muốn nói với người ấy'."
      },
      {
        speaker: "リン",
        jp: "へえ、おもしろいですね！参加した人たちは何と言っていましたか。",
        reading: "へえ、おもしろいですね！さんかしたひとたちはなんといっていましたか。",
        romaji: "Hee, omoshiroi desu ne! Sanka shita hitotachi wa nan to itte imashita ka.",
        vi: "Ồ, thú vị thật đấy! Những người tham gia đã nói gì vậy anh?"
      },
      {
        speaker: "佐藤",
        jp: "サラリーマンは「税金を下げろ！」「給料を上げろ！」「社長、下手な英語を使うな！」と叫んでいたよ。",
        reading: "サラリーマンは「ぜいきんをさげろ！」「きゅうりょうをあげろ！」「しゃちょう、へたなえいごをつかうな！」とさけんでいたよ。",
        romaji: "Sarariiman wa 'Zeikin o sagero!' 'Kyuuryou o agero!' 'Shachou, heta na Eigo o tsukau na!' to sakende ita yo.",
        vi: "Giới nhân viên văn phòng thì hét là: 'Hãy giảm thuế đi!', 'Tăng lương lên!', 'Giám đốc ơi, đừng xài tiếng Anh dở tệ nữa!'."
      },
      {
        speaker: "リン",
        jp: "あはは！いちばん大きい声はだれでしたか。",
        reading: "あはは！いちばんおおきいこえはだれでしたか。",
        romaji: "Ahaha! Ichiban ookii koe wa dare deshita ka.",
        vi: "Hahaha! Thế giọng hét to nhất thuộc về ai ạ?"
      },
      {
        speaker: "佐藤",
        jp: "外国から来た女の人が「東北、頑張れ！負けるな！」と叫んだ声が一番だったよ。よし、リンさんも今年は参加しろよ！",
        reading: "がいこくからきたおんなのひとが「とうほく、がんばれ！まけるな！」とさけんだこえがいちばんだったよ。よし、リンさんもことしはさんかしろよ！",
        romaji: "Gaikoku kara kita onna no hito ga 'Touhoku, ganbare! Makeru na!' to sakenda koe ga ichiban datta yo. Yoshi, Rin-san mo kotoshi wa sanka shiro yo!",
        vi: "Giọng một cô gái nước ngoài hét 'Vùng Tohoku cố lên! Đừng chịu thua!' đã đạt giải nhất đấy. Nào, năm nay Linh cũng tham gia đi nhé!"
      }
    ]
  },
  drills: [
    {
      id: "jp33-d1",
      viPrompt: "Không còn thời gian nữa. Nhanh chân lên nào! — Cố lên, chỉ còn 100 mét nữa thôi! (頑張れ)",
      hint: "もう時間がない。急ごう。— がんばれ！あと100メートルだ。",
      jpAnswer: "頑張れ！あと100メートルだ。",
      readingAnswer: "がんばれ！あとひゃくメートルだ。",
      romajiAnswer: "Ganbare! Ato hyaku meetoru da.",
      acceptedAnswers: [
        "頑張れ！あと100メートルだ",
        "頑張れ！あと１００メートルだ",
        "がんばれ！あと100メートルだ",
        "がんばれ！あとひゃくメートルだ",
        "ganbare! ato hyaku meetoru da",
        "ganbare! ato 100 meetoru da"
      ],
      explain: "「頑張ります」chia sang thể mệnh lệnh cổ vũ là「頑張れ！」, kết hợp「あと + lượng từ」nghĩa là 'chỉ còn ~ nữa'."
    },
    {
      id: "jp33-d2",
      viPrompt: "'Lập nhập cấm chỉ' (立入禁止) có nghĩa là cấm vào đây. (入るなという意味です)",
      hint: "「立入禁止」はここに + はいるなといういみです",
      jpAnswer: "「立入禁止」はここに入るなという意味です。",
      readingAnswer: "「たちいりきんし」はここにはいるなといういみです。",
      romajiAnswer: "'Tachiiri kinshi' wa koko ni hairu na to iu imi desu.",
      acceptedAnswers: [
        "「立入禁止」はここに入るなという意味です",
        "立入禁止はここに入るなという意味です",
        "たちいりきんしはここにはいるなといういみです",
        "「たちいりきんし」はここにはいるなといういみです",
        "tachiiri kinshi wa koko ni hairu na to iu imi desu"
      ],
      explain: "Thể cấm đoán「入るな」(Cấm vào) đặt trước「という意味です」để giải thích ý nghĩa của biển báo「立入禁止」."
    },
    {
      id: "jp33-d3",
      viPrompt: "Ở đằng kia có ghi là 'Dừng lại'. (「止まれ」と書いてあります)",
      hint: "あそこに + 「とまれ」とかいてあります",
      jpAnswer: "あそこに「止まれ」と書いてあります。",
      readingAnswer: "あそこに「とまれ」とかいてあります。",
      romajiAnswer: "Asoko ni 'Tomare' to kaite arimasu.",
      acceptedAnswers: [
        "あそこに「止まれ」と書いてあります",
        "あそこに止まれと書いてあります",
        "あそこに「とまれ」とかいてあります",
        "asoko ni tomare to kaite arimasu",
        "asoko ni 'tomare' to kaite arimasu"
      ],
      explain: "Biển báo giao thông dùng thể mệnh lệnh ngắn gọn「止まれ」(Dừng lại), trích dẫn nội dung được viết sẵn bằng「～と書いてあります」."
    },
    {
      id: "jp33-d4",
      viPrompt: "Anh Tanaka có nhắn là ngày mai anh ấy nghỉ. (明日休むと言っていました)",
      hint: "田中さんは + あしたやすむといっていました",
      jpAnswer: "田中さんは明日休むと言っていました。",
      readingAnswer: "たなかさんはあしたやすむといっていました。",
      romajiAnswer: "Tanaka-san wa ashita yasumu to itte imashita.",
      acceptedAnswers: [
        "田中さんは明日休むと言っていました",
        "たなかさんはあしたやすむといっていました",
        "tanaka-san wa ashita yasumu to itte imashita",
        "tanaka san wa ashita yasumu to itte imashita"
      ],
      explain: "Truyền đạt gián tiếp lời nói của người thứ 3: đổi「休みます」sang thể thường「休む」+「と言っていました」."
    },
    {
      id: "jp33-d5",
      viPrompt: "Anh/chị có thể nhắn giúp với anh Lâm là tôi sẽ trễ khoảng 15 phút được không ạ? (伝えていただけませんか)",
      hint: "林さんに15分ぐらい遅れると + つたえていただけませんか",
      jpAnswer: "林さんに15分ぐらい遅れると伝えていただけませんか。",
      readingAnswer: "はやしさんにじゅうごふんぐらいおくれるとつたえていただけませんか。",
      romajiAnswer: "Hayashi-san ni juugofun gurai okureru to tsutaete itadakemasen ka.",
      acceptedAnswers: [
        "林さんに15分ぐらい遅れると伝えていただけませんか",
        "林さんに１５分ぐらい遅れると伝えていただけませんか",
        "はやしさんにじゅうごふんぐらいおくれるとつたえていただけませんか",
        "はやしさんに15ふんぐらいおくれるとつたえていただけませんか",
        "hayashi-san ni juugofun gurai okureru to tsutaete itadakemasen ka"
      ],
      explain: "Nhờ chuyển lời lịch sự:「Người nhận に + [Mệnh đề thể thường] + と伝えていただけませんか」."
    }
  ],
  quiz: [
    {
      id: "jp33-q1",
      q: "Câu 1: あの映画の 主人公が 好きです。 — Cách đọc đúng của「主人公」là gì?",
      options: ["A. しゅうじんこ", "B. しゅじんこう", "C. しゅひとこう", "D. しゅじんこ"],
      correct: 1,
      explain: "「主人公」(CHỦ NHÂN CÔNG — nhân vật chính) đọc là「しゅじんこう」(chữ 公 có trường âm こう)."
    },
    {
      id: "jp33-q2",
      q: "Câu 2: （ ＿ ）時間が ない。急ごう！",
      options: ["A. あと", "B. もう", "C. あとで", "D. まだ"],
      correct: 1,
      explain: "「もう時間がない」nghĩa là 'Không còn thời gian nữa rồi!'."
    },
    {
      id: "jp33-q3",
      q: "Câu 3: あの 漢字は（ ＿ ）読むんですか。",
      options: ["A. なん", "B. なにを", "C. なんに", "D. なんと"],
      correct: 3,
      explain: "Khi hỏi chữ Hán đọc như thế nào, bắt buộc dùng trợ từ trích dẫn「と」:「何と（なんと）読みますか」."
    },
    {
      id: "jp33-q4",
      q: "Câu 4: 「使用中」は 今（ ＿ ）という 意味です。",
      options: ["A. 使え", "B. 使おう", "C. 使っている", "D. 使うな"],
      correct: 2,
      explain: "Hậu tố「～中 (ちゅう)」gắn sau danh từ hành động chỉ hành động đang diễn ra:「使用中」=「今使っている」(đang sử dụng)."
    },
    {
      id: "jp33-q5",
      q: "Câu 5: A:「立入禁止」は（ ＿ ）意味ですか。 — B: ここに「入るな」という 意味です。",
      options: ["A. 何と", "B. どういう", "C. 何を", "D. どう"],
      correct: 1,
      explain: "Mẫu hỏi ý nghĩa của một từ/biển báo là「どういう意味ですか」."
    },
    {
      id: "jp33-q6",
      q: "Câu 6: 道を 渡るとき、車（ ＿ ）注意しましょう。",
      options: ["A. に", "B. が", "C. を", "D. の"],
      correct: 0,
      explain: "Chú ý / cẩn thận với đối tượng nào dùng trợ từ「に」:「車に注意します」,「けがに注意します」."
    },
    {
      id: "jp33-q7",
      q: "Câu 7: 時間がないから、早く（ ＿ ）！",
      options: ["A. 食べろう", "B. 食べろ", "C. 食べよ", "D. 食べない"],
      correct: 1,
      explain: "「食べます」là động từ nhóm II nên thể mệnh lệnh bỏ「ます」thêm「ろ」→「食べろ！」."
    },
    {
      id: "jp33-q8",
      q: "Câu 8: テスト中だから、ここで（ ＿ ）！",
      options: ["A. 話するな", "B. 話しな", "C. 話さな", "D. 話すな"],
      correct: 3,
      explain: "Thể cấm đoán = Động từ thể từ điển「話す」+「な」→「話すな！」(Không được nói chuyện!)."
    },
    {
      id: "jp33-q9",
      q: "Câu 9: この マークは 洗濯機で 洗える（ ＿ ）意味です。",
      options: ["A. どいう", "B. という", "C. どう", "D. どうだ"],
      correct: 1,
      explain: "Mẫu giải thích ý nghĩa:「X は Y という意味です」."
    },
    {
      id: "jp33-q10",
      q: "Câu 10: 田中さんは「あした 休みます」（ ＿ ）言っていました。",
      options: ["A. は", "B. に", "C. と", "D. を"],
      correct: 2,
      explain: "Trích dẫn lời nói trực tiếp hoặc gián tiếp trước「言っていました」luôn dùng trợ từ「と」."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 34,
  phaseId: "jp4_p2",
  title: "Bài 34: Làm Theo Hướng Dẫn (～とおりに), Sau Khi (～あとで) & Trạng Thái Đi Kèm (Vないで)",
  summary: "① Vる／Vた／Nの とおりに、V2 (Làm theo đúng như ~) • ② Vた／Nの あとで、V2 (Sau khi ~) • ③ V1て／V1ないで V2 (Làm V2 kèm trạng thái có/không có V1) • ④ V1ないで、V2 (Không làm V1 mà làm V2)",
  videos: [
    "05. Nghe hiểu - Google Drive.mp4",
    "chữ hán.mp4",
    "ngữ pháp.mp4",
    "từ vựng 2.mp4",
    "từ vựng.mp4",
    "đọc hiểu.mp4"
  ],
  vocab: [
    { id: "jp34-v1", kana: "みがきます", kanji: "磨きます", romaji: "migakimasu", hanViet: "MA", meaning: "Đánh (răng, giày), mài, đánh bóng (歯を磨きます)", group: "1. Động từ thao tác & sinh hoạt" },
    { id: "jp34-v2", kana: "くみたてます", kanji: "組み立てます", romaji: "kumitatemasu", hanViet: "TỔ LẬP", meaning: "Lắp ráp, lắp đặt", group: "1. Động từ thao tác & sinh hoạt" },
    { id: "jp34-v3", kana: "おります", kanji: "折ります", romaji: "orimasu", hanViet: "CHIẾT", meaning: "Gấp (giấy), bẻ gãy", group: "1. Động từ thao tác & sinh hoạt" },
    { id: "jp34-v4", kana: "きがつきます", kanji: "気が付きます", romaji: "ki ga tsukimasu", hanViet: "KHÍ PHỤ", meaning: "Nhận ra, phát hiện thấy (đồ bỏ quên: 忘れ物に気が付きます)", group: "1. Động từ thao tác & sinh hoạt" },
    { id: "jp34-v5", kana: "つけます", kanji: "付けます", romaji: "tsukemasu", hanViet: "PHỤ", meaning: "Chấm (xì dầu, nước sốt: しょうゆを付けます), gắn vào", group: "1. Động từ thao tác & sinh hoạt" },
    { id: "jp34-v6", kana: "みつかります", kanji: "見つかります", romaji: "mitsukarimasu", hanViet: "KIẾN", meaning: "Được tìm thấy (Tự động từ: かぎが見つかります)", group: "1. Động từ thao tác & sinh hoạt" },
    { id: "jp34-v7", kana: "します", kanji: "", romaji: "shimasu", hanViet: "", meaning: "Đeo, thắt, cài (cà vạt, dây an toàn: ネクタイ／シートベルトをします)", group: "1. Động từ thao tác & sinh hoạt" },
    { id: "jp34-v8", kana: "しつもんします", kanji: "質問します", romaji: "shitsumon shimasu", hanViet: "CHẤT VẤN", meaning: "Đặt câu hỏi, hỏi (先生に質問します)", group: "1. Động từ thao tác & sinh hoạt" },
    { id: "jp34-v9", kana: "のせます", kanji: "載せます", romaji: "nosemasu", hanViet: "TẢI", meaning: "Đặt lên, chất lên", group: "1. Động từ thao tác & sinh hoạt" },
    { id: "jp34-v10", kana: "ひにかけます", kanji: "火にかけます", romaji: "hi ni kakemasu", hanViet: "HỎA", meaning: "Bắc lên bếp lửa, đun trên lửa", group: "1. Động từ thao tác & sinh hoạt" },
    { id: "jp34-v11", kana: "にます", kanji: "煮ます", romaji: "nimasu", hanViet: "CHỬ", meaning: "Nấu, ninh, kho (Tha động từ)", group: "1. Động từ thao tác & sinh hoạt" },
    { id: "jp34-v12", kana: "にえます", kanji: "煮えます", romaji: "niemasu", hanViet: "CHỬ", meaning: "Chín, được nấu chín (Tự động từ)", group: "1. Động từ thao tác & sinh hoạt" },

    { id: "jp34-v13", kana: "せつめいしょ", kanji: "説明書", romaji: "setsumeisho", hanViet: "THUYẾT MINH THƯ", meaning: "Sách hướng dẫn sử dụng", group: "2. Hướng dẫn, hình vẽ & màu sắc" },
    { id: "jp34-v14", kana: "ず", kanji: "図", romaji: "zu", hanViet: "ĐỒ", meaning: "Sơ đồ, hình vẽ minh họa", group: "2. Hướng dẫn, hình vẽ & màu sắc" },
    { id: "jp34-v15", kana: "せん", kanji: "線", romaji: "sen", hanViet: "TUYẾN", meaning: "Đường kẻ, vạch, tuyến tàu", group: "2. Hướng dẫn, hình vẽ & màu sắc" },
    { id: "jp34-v16", kana: "やじるし", kanji: "矢印", romaji: "yajirushi", hanViet: "THỈ ẤN", meaning: "Dấu mũi tên", group: "2. Hướng dẫn, hình vẽ & màu sắc" },
    { id: "jp34-v17", kana: "ほそい／ふとい", kanji: "細い／太い", romaji: "hosoi / futoi", hanViet: "TẾ / THÁI", meaning: "Mảnh, thon, nhỏ / To, dày, đậm (nét kẻ)", group: "2. Hướng dẫn, hình vẽ & màu sắc" },
    { id: "jp34-v18", kana: "くろ／しろ", kanji: "黒／白", romaji: "kuro / shiro", hanViet: "HẮC / BẠCH", meaning: "Màu đen / Màu trắng (danh từ chỉ màu)", group: "2. Hướng dẫn, hình vẽ & màu sắc" },
    { id: "jp34-v19", kana: "あか／あお", kanji: "赤／青", romaji: "aka / ao", hanViet: "XÍCH / THANH", meaning: "Màu đỏ / Màu xanh da trời (danh từ)", group: "2. Hướng dẫn, hình vẽ & màu sắc" },
    { id: "jp34-v20", kana: "こん", kanji: "紺", romaji: "kon", hanViet: "CÁM", meaning: "Màu xanh tím than, xanh lam đậm", group: "2. Hướng dẫn, hình vẽ & màu sắc" },
    { id: "jp34-v21", kana: "きいろ／ちゃいろ", kanji: "黄色／茶色", romaji: "kiiro / chairo", hanViet: "HOÀNG SẮC / TRÀ SẮC", meaning: "Màu vàng / Màu nâu", group: "2. Hướng dẫn, hình vẽ & màu sắc" },

    { id: "jp34-v22", kana: "しょうゆ", kanji: "醤油", romaji: "shouyu", hanViet: "TƯƠNG DU", meaning: "Nước tương, xì dầu Nhật", group: "3. Ẩm thực, nấu ăn & trà đạo" },
    { id: "jp34-v23", kana: "ソース", kanji: "", romaji: "soosu", hanViet: "", meaning: "Nước sốt, nước chấm Âu", group: "3. Ẩm thực, nấu ăn & trà đạo" },
    { id: "jp34-v24", kana: "さどう", kanji: "茶道", romaji: "sadou", hanViet: "TRÀ ĐẠO", meaning: "Nghệ thuật Trà đạo Nhật Bản", group: "3. Ẩm thực, nấu ăn & trà đạo" },
    { id: "jp34-v25", kana: "おちゃをたてます", kanji: "お茶を点てます", romaji: "ocha o tatemasu", hanViet: "TRÀ ĐIỂM", meaning: "Pha trà, khuấy trà Matcha (trong Trà đạo)", group: "3. Ẩm thực, nấu ăn & trà đạo" },
    { id: "jp34-v26", kana: "にがい", kanji: "苦い", romaji: "nigai", hanViet: "KHỔ", meaning: "Đắng", group: "3. Ẩm thực, nấu ăn & trà đạo" },
    { id: "jp34-v27", kana: "おやこどんぶり", kanji: "親子丼", romaji: "oyakodonburi", hanViet: "THÂN TỬ ĐỞM", meaning: "Món cơm thịt gà trứng Oyakodon", group: "3. Ẩm thực, nấu ăn & trà đạo" },
    { id: "jp34-v28", kana: "ざいりょう", kanji: "材料", romaji: "zairyou", hanViet: "TÀI LIỆU", meaning: "Nguyên liệu (nấu ăn, sản xuất)", group: "3. Ẩm thực, nấu ăn & trà đạo" },
    { id: "jp34-v29", kana: "ちょうみりょう", kanji: "調味料", romaji: "choumiryou", hanViet: "ĐIỀU VỊ LIỆU", meaning: "Gia vị", group: "3. Ẩm thực, nấu ăn & trà đạo" },
    { id: "jp34-v30", kana: "とりにく", kanji: "鶏肉", romaji: "toriniku", hanViet: "KÊ NHỤC", meaning: "Thịt gà", group: "3. Ẩm thực, nấu ăn & trà đạo" },
    { id: "jp34-v31", kana: "たまねぎ", kanji: "玉ねぎ", romaji: "tamanegi", hanViet: "NGỌC", meaning: "Hành tây", group: "3. Ẩm thực, nấu ăn & trà đạo" },
    { id: "jp34-v32", kana: "なべ／どんぶり", kanji: "鍋／丼", romaji: "nabe / donburi", hanViet: "OA / ĐỞM", meaning: "Cái nồi / Tô lớn (bát tô)", group: "3. Ẩm thực, nấu ăn & trà đạo" },
    { id: "jp34-v33", kana: "ひ", kanji: "火", romaji: "hi", hanViet: "HỎA", meaning: "Ngọn lửa", group: "3. Ẩm thực, nấu ăn & trà đạo" },
    { id: "jp34-v34", kana: "～ぶん／～グラム", kanji: "～分／～", romaji: "~bun / ~guramu", hanViet: "PHẦN", meaning: "Khẩu phần ~ (4人分 = phần 4 người) / ~ gam", group: "3. Ẩm thực, nấu ăn & trà đạo" },
    { id: "jp34-v35", kana: "よんぶんのいち", kanji: "四分の一", romaji: "yonbun no ichi", hanViet: "TỨ PHẦN CHI NHẤT", meaning: "Một phần tư (1/4)", group: "3. Ẩm thực, nấu ăn & trà đạo" },

    { id: "jp34-v36", kana: "ぼんおどり", kanji: "盆踊り", romaji: "bon'odori", hanViet: "BỒN VŨ", meaning: "Điệu múa lễ hội Vu Lan (Bon-odori)", group: "4. Đồ vật, văn hóa & thời gian" },
    { id: "jp34-v37", kana: "スポーツクラブ", kanji: "", romaji: "supootsu kurabu", hanViet: "", meaning: "Câu lạc bộ thể thao", group: "4. Đồ vật, văn hóa & thời gian" },
    { id: "jp34-v38", kana: "かぐ", kanji: "家具", romaji: "kagu", hanViet: "GIA CỤ", meaning: "Đồ nội thất, bàn ghế tủ", group: "4. Đồ vật, văn hóa & thời gian" },
    { id: "jp34-v39", kana: "キー", kanji: "", romaji: "kii", hanViet: "", meaning: "Chìa khóa", group: "4. Đồ vật, văn hóa & thời gian" },
    { id: "jp34-v40", kana: "シートベルト", kanji: "", romaji: "shiito beruto", hanViet: "", meaning: "Dây đai an toàn (trên ô tô, máy bay)", group: "4. Đồ vật, văn hóa & thời gian" },
    { id: "jp34-v41", kana: "ゆうべ", kanji: "夕べ", romaji: "yuube", hanViet: "TỊCH", meaning: "Tối hôm qua, đêm qua", group: "4. Đồ vật, văn hóa & thời gian" },
    { id: "jp34-v42", kana: "さっき", kanji: "", romaji: "sakki", hanViet: "", meaning: "Vừa lúc nãy, ban nãy", group: "4. Đồ vật, văn hóa & thời gian" },
    { id: "jp34-v43", kana: "さきに", kanji: "先に", romaji: "saki ni", hanViet: "TIÊN", meaning: "Trước (làm trước, đi trước)", group: "4. Đồ vật, văn hóa & thời gian" },
    { id: "jp34-v44", kana: "これでいいですか", kanji: "", romaji: "kore de ii desu ka", hanViet: "", meaning: "Làm như thế này đã được chưa ạ?", group: "4. Đồ vật, văn hóa & thời gian" }
  ],
  grammar: [
    {
      id: "jp34-g1",
      pattern: "（Vる ／ Vた ／ Nの）とおりに、V2",
      title: "1. Làm theo nguyên mẫu, hướng dẫn: Đúng theo như ~",
      explain: "Biểu thị việc thực hiện hành động V2 giống hệt như những gì mình thấy, nghe, làm hoặc theo đúng tài liệu/đường kẻ/hướng dẫn. ① Đi với「Vる」(hành động chuẩn bị diễn ra ngay sau đây: 私が今から言うとおりに...). ② Đi với「Vた」(hành động đã nhìn/nghe/trải qua: 見たとおりに...). ③ Đi với danh từ phải có「の」:「Nのとおりに」(説明書のとおりに、線のとおりに).",
      notes: [
        "Ngoài「Nのとおりに」, với một số danh từ Hán Nhật có thể dùng hậu tố「Nどおりに」(ví dụ: 予定どおりに = theo đúng kế hoạch).",
        "Không quên trợ từ「に」ngay sau「とおり」!"
      ],
      examples: [
        { jp: "私が今から言うとおりに、書いてください。", reading: "わたしが今からいうとおりに、かいてください。", romaji: "Watashi ga ima kara iu toori ni, kaite kudasai.", vi: "Hãy viết theo đúng những gì bây giờ tôi sắp đọc." },
        { jp: "さっき先生が説明したとおりに、やってください。", reading: "さっきせんせいがせつめいしたとおりに、やってください。", romaji: "Sakki sensei ga setsumei shita toori ni, yatte kudasai.", vi: "Hãy làm theo đúng như thầy giáo vừa giải thích lúc nãy." },
        { jp: "説明書のとおりに、家具を組み立てます。", reading: "せつめいしょのとおりに、かぐをくみたてます。", romaji: "Setsumeisho no toori ni, kagu o kumitatemasu.", vi: "Tôi lắp ráp đồ nội thất theo đúng sách hướng dẫn." }
      ]
    },
    {
      id: "jp34-g2",
      pattern: "（V1た ／ Nの）あとで、V2",
      title: "2. Trình tự thời gian rõ ràng: Sau khi V1 / N xong thì làm V2",
      explain: "Diễn tả hành động V2 xảy ra SAU KHI hành động V1 hoặc sự kiện N đã hoàn toàn kết thúc. Động từ luôn chia ở thể quá khứ「Vた」, còn danh từ hành động nối bằng「の」:「仕事のあとで」(sau giờ làm),「食事のあとで」(sau bữa ăn).",
      notes: [
        "So sánh với「V1てから、V2」(Bài 16): trong「V1たあとで、V2」hành động V1 phải kết thúc trọn vẹn rồi mới tới V2, và dùng được với cả danh từ「Nのあとで」. Tuy nhiên khi nói 'Kể từ khi ~ đã trôi qua bao lâu' (日本へ来てから3年になります) thì BẮT BUỘC dùng「てから」, không dùng「たあとで」."
      ],
      examples: [
        { jp: "新しいのを買ったあとで、なくした時計が見つかりました。", reading: "あたらしいのをかったあとで、なくしたとけいがみつかりました。", romaji: "Atarashii no o katta ato de, nakushita tokei ga mitsukarimashita.", vi: "Sau khi mua chiếc mới xong thì chiếc đồng hồ bị mất lại được tìm thấy." },
        { jp: "仕事のあとで、会社の仲間と飲みに行きませんか。", reading: "しごとのあとで、かいしゃのなかまとのみにいきませんか。", romaji: "Shigoto no ato de, kaisha no nakama to nomi ni ikimasen ka.", vi: "Sau giờ làm việc, chúng ta cùng đồng nghiệp đi uống nước nhé?" },
        { jp: "電車を降りたあとで、忘れ物に気が付きました。", reading: "でんしゃをおりたあとで、わすれものにきがつきました。", romaji: "Densha o orita ato de, wasuremono ni ki ga tsukimashita.", vi: "Sau khi xuống tàu điện tôi mới phát hiện ra mình để quên đồ." }
      ]
    },
    {
      id: "jp34-g3",
      pattern: "（V1て ／ V1ないで）V2",
      title: "3. Trạng thái, phương thức đi kèm: Làm V2 trong trạng thái có V1 / không V1",
      explain: "Chủ ngữ của V1 và V2 là một người. Mệnh đề phụ「V1て」(có kèm V1) hoặc「V1ないで」(không kèm V1) miêu tả cách thức hoặc trạng thái kèm theo khi thực hiện hành động chính V2.",
      notes: [
        "Tuyệt đối dùng「V1ないで V2」, KHÔNG dùng「V1なくて V2」(vì ～なくて mang nghĩa nguyên nhân 'vì không...')."
      ],
      examples: [
        { jp: "さしみはしょうゆを付けて食べます。", reading: "さしみはしょうゆをつけてたべます。", romaji: "Sashimi wa shouyu o tsukete tabemasu.", vi: "Món Sashimi thì chấm xì dầu rồi ăn (ăn kèm xì dầu)." },
        { jp: "コーヒーは砂糖を入れないで飲みます。", reading: "コーヒーはさとうをいれないでのみます。", romaji: "Koohii wa satou o irenaide nomimasu.", vi: "Cà phê thì tôi uống không bỏ đường." },
        { jp: "傘を持たないで出かけました。", reading: "かさをもたないででかけました。", romaji: "Kasa o motanaide dekakemashita.", vi: "Tôi đã đi ra ngoài mà không mang theo ô." }
      ]
    },
    {
      id: "jp34-g4",
      pattern: "V1ないで、V2",
      title: "4. Hành động thay thế: Không làm V1 mà (thay vào đó) làm V2",
      explain: "Diễn tả việc người nói chọn không thực hiện hành động V1 như thông thường, mà thay thế bằng hành động V2 đối lập hoặc khác đi. Thời (hiện tại/quá khứ) của cả câu nằm ở động từ V2 cuối câu.",
      notes: [
        "Thường có dấu phẩy「、」ngăn cách giữa「V1ないで、」và hành động thay thế「V2」."
      ],
      examples: [
        { jp: "日曜日はどこへも行かないで、うちでゆっくり休みます。", reading: "にちようびはどこへもいかないで、うちでゆっくりやすみます。", romaji: "Nichiyoubi wa doko e mo ikanaide, uchi de yukkuri yasumimasu.", vi: "Chủ nhật tôi không đi đâu cả mà ở nhà nghỉ ngơi thư thái." },
        { jp: "最近バスやタクシーに乗らないで、よく歩いています。", reading: "さいきんバスやタクシーにのらないで、よくあるいています。", romaji: "Saikin basu ya takushii ni noranaide, yoku aruite imasu.", vi: "Dạo gần đây tôi không đi xe buýt hay taxi mà thường đi bộ." },
        { jp: "きのうはうちへ帰らないで、友達のうちに泊まりました。", reading: "きのうはうちへかえらないで、ともだちのうちにとまりました。", romaji: "Kinou wa uchi e kaeranaide, tomodachi no uchi ni tomarimashita.", vi: "Hôm qua tôi không về nhà mà ngủ lại ở nhà bạn." }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 34: Văn hóa cử chỉ & Trà đạo Nhật Bản (あなたの国では？)",
    context: "Cô giáo Kimura hướng dẫn bạn Mai nghi thức thưởng trà trong lớp Trà đạo (茶道) và giải thích sự thú vị của ngôn ngữ cử chỉ Nhật Bản.",
    contextVi: "Cô giáo Kimura hướng dẫn bạn Mai nghi thức thưởng trà trong lớp Trà đạo (茶道) và giải thích sự thú vị của ngôn ngữ cử chỉ Nhật Bản.",
    lines: [
      {
        speaker: "木村先生",
        jp: "マイさん、今日は茶道の体験ですね。まずお茶を点てますから、私がするとおりにしてください。",
        reading: "マイさん、きょうはさどうのたいけんですね。まずおちゃをたてますから、わたしがするとおりにしてください。",
        romaji: "Mai-san, kyou wa sadou no taiken desu ne. Mazu ocha o tatemasu kara, watashi ga suru toori ni shite kudasai.",
        vi: "Bạn Mai ơi, hôm nay là buổi trải nghiệm Trà đạo nhỉ. Trước tiên cô sẽ pha trà, em hãy làm theo đúng như cô làm nhé."
      },
      {
        speaker: "マイ",
        jp: "はい！先生、お茶を飲むまえに、この甘いお菓子を食べるんですか。",
        reading: "はい！せんせい、おちゃをのむまえに、このあまいおかしをたべるんですか。",
        romaji: "Hai! Sensei, ocha o nomu mae ni, kono amai okashi o taberu n desu ka.",
        vi: "Vâng ạ! Thưa cô, mình ăn chiếc bánh ngọt này trước khi uống trà phải không ạ?"
      },
      {
        speaker: "木村先生",
        jp: "ええ、そうです。先に甘いお菓子を食べたあとで、苦いお茶を飲むと、もっとおいしくなりますよ。",
        reading: "ええ、そうです。さきにあまいおかしをたべたあとで、にがいおちゃをのむと、もっとおいしくなりますよ。",
        romaji: "Ee, sou desu. Saki ni amai okashi o tabeta ato de, nigai ocha o nomu to, motto oishiku narimasu yo.",
        vi: "Ừ, đúng rồi. Sau khi ăn bánh ngọt trước rồi mới uống trà đắng thì vị trà sẽ càng ngon hơn đấy."
      },
      {
        speaker: "マイ",
        jp: "ほんとうですね！お茶碗はこうやって回しますか。これでいいですか。",
        reading: "ほんとうですね！おちゃわんはこうやってまわしますか。これでいいですか。",
        romaji: "Hontou desu ne! Ochawan wa kou yatte mawashimasu ka. Kore de ii desu ka.",
        vi: "Đúng thật ạ! Mình xoay chén trà như thế này phải không cô? Em làm thế này đã được chưa ạ?"
      },
      {
        speaker: "木村先生",
        jp: "とても上手ですよ。ところでマイさん、日本ではあいさつするとき、握手しないで頭を下げますね。ベトナムではどうですか。",
        reading: "とてもじょうずですよ。ところでマイさん、にほんではあいさつするとき、あくしゅしないであたまをさげますね。ベトナムではどうですか。",
        romaji: "Totemo jouzu desu yo. Tokorode Mai-san, Nihon dewa aisatsu suru toki, akushu shinaide atama o sagemasu ne. Betonamu dewa dou desu ka.",
        vi: "Em làm khéo lắm. Nhân tiện Mai này, ở Nhật khi chào hỏi người ta không bắt tay mà cúi đầu. Còn ở Việt Nam thì sao?"
      },
      {
        speaker: "マイ",
        jp: "ベトナムでも目上の人には頭を下げてあいさつします。また、みんなの前で話すときは、ポケットに手を入れないで話します。",
        reading: "ベトナムでもめうえのひとにはあたまをさげてあいさつします。また、みんなのまえではなすときは、ポケットにてをいれないではなします。",
        romaji: "Betonamu demo meue no hito niwa atama o sagete aisatsu shimasu. Mata, minna no mae de hanasu toki wa, poketto ni te o irenaide hanashimasu.",
        vi: "Ở Việt Nam khi gặp người bề trên chúng em cũng cúi đầu chào ạ. Ngoài ra, khi nói chuyện trước mọi người, chúng em không cho tay vào túi quần mà nói chuyện lịch sự."
      }
    ]
  },
  drills: [
    {
      id: "jp34-d1",
      viPrompt: "Hãy cắt giấy theo đúng đường kẻ đậm. (太い線のとおりに)",
      hint: "ふといせんのとおりに、+ 紙を切ってください",
      jpAnswer: "太い線のとおりに、紙を切ってください。",
      readingAnswer: "ふといせんのとおりに、かみをきってください。",
      romajiAnswer: "Futoi sen no toori ni, kami o kitte kudasai.",
      acceptedAnswers: [
        "太い線のとおりに、紙を切ってください",
        "太い線のとおりに紙を切ってください",
        "ふといせんのとおりに、かみをきってください",
        "ふといせんのとおりにかみをきってください",
        "futoi sen no toori ni, kami o kitte kudasai",
        "futoi sen no toori ni kami o kitte kudasai"
      ],
      explain: "Danh từ「太い線」nối với「とおりに」bằng trợ từ「の」:「太い線のとおりに」(theo đúng đường kẻ đậm)."
    },
    {
      id: "jp34-d2",
      viPrompt: "Hãy làm theo đúng như những gì lúc nãy tôi đã giải thích. (説明したとおりに)",
      hint: "さっき私が + せつめいしたとおりに、やってください",
      jpAnswer: "さっき私が説明したとおりに、やってください。",
      readingAnswer: "さっきわたしがせつめいしたとおりに、やってください。",
      romajiAnswer: "Sakki watashi ga setsumei shita toori ni, yatte kudasai.",
      acceptedAnswers: [
        "さっき私が説明したとおりに、やってください",
        "さっき私が説明したとおりにやってください",
        "さっきわたしがせつめいしたとおりに、やってください",
        "さっきわたしがせつめいしたとおりにやってください",
        "sakki watashi ga setsumei shita toori ni, yatte kudasai",
        "sakki watashi ga setsumei shita toori ni yatte kudasai"
      ],
      explain: "Vì có「さっき」(vừa lúc nãy — hành động đã diễn ra) nên động từ trước「とおりに」chia ở quá khứ「説明したとおりに」."
    },
    {
      id: "jp34-d3",
      viPrompt: "Sau khi xuống tàu điện, tôi mới nhận ra mình để quên đồ. (降りたあとで)",
      hint: "電車を + おりたあとで、忘れ物に気が付きました",
      jpAnswer: "電車を降りたあとで、忘れ物に気が付きました。",
      readingAnswer: "でんしゃをおりたあとで、わすれものにきがつきました。",
      romajiAnswer: "Densha o orita ato de, wasuremono ni ki ga tsukimashita.",
      acceptedAnswers: [
        "電車を降りたあとで、忘れ物に気が付きました",
        "電車を降りたあとで、忘れ物に気がつきました",
        "でんしゃをおりたあとで、わすれものにきがつきました",
        "densha o orita ato de, wasuremono ni ki ga tsukimashita"
      ],
      explain: "Xuống tàu「電車を降ります」chia thể た →「降りたあとで」(sau khi xuống tàu xong)."
    },
    {
      id: "jp34-d4",
      viPrompt: "Cà phê thì tôi uống mà không bỏ đường. (砂糖を入れないで飲みます)",
      hint: "コーヒーは + さとうをいれないでのみます",
      jpAnswer: "コーヒーは砂糖を入れないで飲みます。",
      readingAnswer: "コーヒーはさとうをいれないでのみます。",
      romajiAnswer: "Koohii wa satou o irenaide nomimasu.",
      acceptedAnswers: [
        "コーヒーは砂糖を入れないで飲みます",
        "コーヒーはさとうをいれないでのみます",
        "koohii wa satou o irenaide nomimasu"
      ],
      explain: "Dùng「V1ないで V2」(入れないで飲みます) để chỉ trạng thái đi kèm: uống cà phê mà không cho đường."
    },
    {
      id: "jp34-d5",
      viPrompt: "Kỳ nghỉ dài ngày tôi muốn ở nhà nghỉ ngơi thư thái mà không đi đâu cả. (どこへも行かないで)",
      hint: "連休は + どこへもいかないで、うちでゆっくり休みたいです",
      jpAnswer: "連休はどこへも行かないで、うちでゆっくり休みたいです。",
      readingAnswer: "れんきゅうはどこへもいかないで、うちでゆっくりやすみたいです。",
      romajiAnswer: "Renkyuu wa doko e mo ikanaide, uchi de yukkuri yasumitai desu.",
      acceptedAnswers: [
        "連休はどこへも行かないで、うちでゆっくり休みたいです",
        "連休はどこにも行かないで、うちでゆっくり休みたいです",
        "れんきゅうはどこへもいかないで、うちでゆっくりやすみたいです",
        "renkyuu wa doko e mo ikanaide, uchi de yukkuri yasumitai desu"
      ],
      explain: "Mẫu「V1ないで、V2」chỉ hành động thay thế: không đi đâu cả, thay vào đó ở nhà nghỉ ngơi."
    }
  ],
  quiz: [
    {
      id: "jp34-q1",
      q: "Câu 1: 地図の とおりに 行けば、空港に 着きます。 — Cách đọc đúng của「空港」là gì?",
      options: ["A. こうくう", "B. こくう", "C. くうこう", "D. くうこ"],
      correct: 2,
      explain: "「空港」(KHÔNG CẢNG — sân bay) đọc là「くうこう」. Phân biệt với「航空便 (こうくうびん)」(bưu kiện hàng không)."
    },
    {
      id: "jp34-q2",
      q: "Câu 2: 今日は 空が きれいですね。 — Cách đọc đúng của「空」trong câu này là gì?",
      options: ["A. あき", "B. くう", "C. そち", "D. そら"],
      correct: 3,
      explain: "Chữ「空」khi đứng độc lập chỉ 'bầu trời' đọc theo âm Kun là「そら」."
    },
    {
      id: "jp34-q3",
      q: "Câu 3: 彼は いつも（ ＿ ）、遊んでいます。",
      options: ["A. 勉強しないで", "B. 勉強しない", "C. 勉強しなくて", "D. 勉強しません"],
      correct: 0,
      explain: "Không học bài mà suốt ngày đi chơi — hành động thay thế dùng「V1ないで、V2」(勉強しないで)."
    },
    {
      id: "jp34-q4",
      q: "Câu 4: 電車を（ ＿ ）あとで、忘れ物に 気が付きました。",
      options: ["A. 降りて", "B. 降って", "C. 降りた", "D. 降った"],
      correct: 2,
      explain: "Trước「あとで」động từ phải ở thể quá khứ「Vた」. Xuống tàu là「降ります (おります)」(nhóm II) →「降りた」."
    },
    {
      id: "jp34-q5",
      q: "Câu 5: 赤い（ ＿ ）とおりに 紙を 切ってください。",
      options: ["A. 線", "B. 線の", "C. 線な", "D. 線だ"],
      correct: 1,
      explain: "Danh từ đứng trước「とおりに」bắt buộc nối bằng trợ từ「の」:「赤い線のとおりに」."
    },
    {
      id: "jp34-q6",
      q: "Câu 6: 今から わたしが（ ＿ ）とおりに 書いてください。",
      options: ["A. 見た", "B. 見る", "C. 言った", "D. 言う"],
      correct: 3,
      explain: "Có cụm「今から」(bây giờ sắp nói) nên hành động chưa diễn ra → dùng thể từ điển「言うとおりに」."
    },
    {
      id: "jp34-q7",
      q: "Câu 7: 日曜日は どこにも（ ＿ ）、うちに います。",
      options: ["A. 行って", "B. いかない", "C. 行かないで", "D. 行かなくて"],
      correct: 2,
      explain: "Không đi đâu cả mà ở nhà: dùng「行かないで、うちにいます」."
    },
    {
      id: "jp34-q8",
      q: "Câu 8: 今日は パーティーですから、ネクタイを（ ＿ ）でかけます。",
      options: ["A. して", "B. かぶって", "C. きて", "D. はいて"],
      correct: 0,
      explain: "Phụ kiện đeo/thắt như cà vạt, dây chuyền, đồng hồ, dây an toàn đi với động từ「します」→「ネクタイをして」."
    },
    {
      id: "jp34-q9",
      q: "Câu 9: さっき 私が（ ＿ ）とおりに やってください。",
      options: ["A. せつめいする", "B. せつめいして", "C. せつめいした", "D. せつめい"],
      correct: 2,
      explain: "Có trạng từ quá khứ「さっき」(vừa lúc nãy) nên động từ trước「とおりに」phải chia thể た:「せつめいしたとおりに」."
    },
    {
      id: "jp34-q10",
      q: "Câu 10: わたしが やる（ ＿ ）、やってください。",
      options: ["A. とおり", "B. とおりに", "C. とおし", "D. とおしに"],
      correct: 1,
      explain: "Mẫu chuẩn nối mệnh đề với động từ phía sau là「～とおりに、V2」."
    }
  ]
});

window.registerJpN4Lesson({
  lesson: 35,
  phaseId: "jp4_p2",
  title: "Bài 35: Thể Điều Kiện (～ば・～なら) & Cấu Trúc Càng… Càng… (～ば～ほど)",
  summary: "① Cách chia Thể điều kiện (仮定形 ～ば／～ければ／～なら) • ② Mệnh đề điều kiện A ば、B (Nếu A thì B) • ③ N なら、～ (Đưa lời khuyên theo chủ đề N) • ④ Từ để hỏi + Vば いいですか (Xin lời khuyên) • ⑤ Vば Vるほど／Aければ Aいほど (Càng ~ càng ~)",
  videos: [
    "04. Đọc hiểu - Google Drive.mp4",
    "05. Nghe hiểu - Google Drive.mp4",
    "chữ hán.mp4",
    "ngữ pháp.mp4",
    "từ vựng 1.mp4",
    "từ vựng 2.mp4"
  ],
  vocab: [
    { id: "jp35-v1", kana: "さきます", kanji: "咲きます", romaji: "sakimasu", hanViet: "TIẾU", meaning: "Nở (hoa nở: 花が咲きます)", group: "1. Động từ biến đổi & giao tiếp" },
    { id: "jp35-v2", kana: "かわります", kanji: "変わります", romaji: "kawarimasu", hanViet: "BIẾN", meaning: "Thay đổi, đổi (màu sắc, kế hoạch thay đổi)", group: "1. Động từ biến đổi & giao tiếp" },
    { id: "jp35-v3", kana: "こまります", kanji: "困ります", romaji: "komarimasu", hanViet: "KHỐN", meaning: "Khó xử, gặp rắc rối, khốn đốn", group: "1. Động từ biến đổi & giao tiếp" },
    { id: "jp35-v4", kana: "つけます", kanji: "付けます", romaji: "tsukemasu", hanViet: "PHỤ", meaning: "Đánh dấu, khoanh tròn (丸を付けます)", group: "1. Động từ biến đổi & giao tiếp" },
    { id: "jp35-v5", kana: "ひろいます", kanji: "拾います", romaji: "hiroimasu", hanViet: "THẬP", meaning: "Nhặt lên, lượm được (ví tiền, rác)", group: "1. Động từ biến đổi & giao tiếp" },
    { id: "jp35-v6", kana: "かかります", kanji: "", romaji: "kakarimasu", hanViet: "", meaning: "Có điện thoại gọi tới / kết nối được (電話がかかります)", group: "1. Động từ biến đổi & giao tiếp" },
    { id: "jp35-v7", kana: "まじわります", kanji: "交わります", romaji: "majiwarimasu", hanViet: "GIAO", meaning: "Giao du, kết giao, hòa nhập với", group: "1. Động từ biến đổi & giao tiếp" },
    { id: "jp35-v8", kana: "なかよくします", kanji: "仲よくします", romaji: "nakayoku shimasu", hanViet: "TRỌNG", meaning: "Chơi thân, hòa thuận với nhau", group: "1. Động từ biến đổi & giao tiếp" },

    { id: "jp35-v9", kana: "らく（な）", kanji: "楽（な）", romaji: "raku (na)", hanViet: "LẠC", meaning: "Thoải mái, nhàn hạ, dễ chịu", group: "2. Tính từ, thiết bị & thao tác" },
    { id: "jp35-v10", kana: "ただしい", kanji: "正しい", romaji: "tadashii", hanViet: "CHÍNH", meaning: "Đúng, chính xác", group: "2. Tính từ, thiết bị & thao tác" },
    { id: "jp35-v11", kana: "めずらしい", kanji: "珍しい", romaji: "mezurashii", hanViet: "TRÂN", meaning: "Hiếm có, quý hiếm, lạ", group: "2. Tính từ, thiết bị & thao tác" },
    { id: "jp35-v12", kana: "くわしい", kanji: "詳しい", romaji: "kuwashii", hanViet: "TƯỜNG", meaning: "Tường tận, chi tiết, am hiểu kỹ", group: "2. Tính từ, thiết bị & thao tác" },
    { id: "jp35-v13", kana: "ひつよう（な）", kanji: "必要（な）", romaji: "hitsuyou (na)", hanViet: "TẤT YẾU", meaning: "Cần thiết, thiết yếu", group: "2. Tính từ, thiết bị & thao tác" },
    { id: "jp35-v14", kana: "きかい", kanji: "機会", romaji: "kikai", hanViet: "CƠ HỘI", meaning: "Cơ hội, dịp", group: "2. Tính từ, thiết bị & thao tác" },
    { id: "jp35-v15", kana: "きょか", kanji: "許可", romaji: "kyoka", hanViet: "HỨA KHẢ", meaning: "Sự cho phép, giấy phép", group: "2. Tính từ, thiết bị & thao tác" },
    { id: "jp35-v16", kana: "まる", kanji: "丸", romaji: "maru", hanViet: "HOÀN", meaning: "Hình tròn, dấu tròn (〇)", group: "2. Tính từ, thiết bị & thao tác" },
    { id: "jp35-v17", kana: "そうさ", kanji: "操作", romaji: "sousa", hanViet: "THAO TÁC", meaning: "Thao tác, vận hành máy móc", group: "2. Tính từ, thiết bị & thao tác" },
    { id: "jp35-v18", kana: "ほうほう", kanji: "方法", romaji: "houhou", hanViet: "PHƯƠNG PHÁP", meaning: "Phương pháp, cách thức", group: "2. Tính từ, thiết bị & thao tác" },
    { id: "jp35-v19", kana: "せつび", kanji: "設備", romaji: "setsubi", hanViet: "THIẾT BỊ", meaning: "Trang thiết bị, cơ sở vật chất", group: "2. Tính từ, thiết bị & thao tác" },

    { id: "jp35-v20", kana: "むこう", kanji: "向こう", romaji: "mukou", hanViet: "HƯỚNG", meaning: "Phía bên kia, đằng kia", group: "3. Địa điểm, du lịch & thiên nhiên" },
    { id: "jp35-v21", kana: "しま", kanji: "島", romaji: "shima", hanViet: "ĐẢO", meaning: "Hòn đảo", group: "3. Địa điểm, du lịch & thiên nhiên" },
    { id: "jp35-v22", kana: "みなと", kanji: "港", romaji: "minato", hanViet: "CẢNG", meaning: "Bến cảng, hải cảng", group: "3. Địa điểm, du lịch & thiên nhiên" },
    { id: "jp35-v23", kana: "きんじょ", kanji: "近所", romaji: "kinjo", hanViet: "CẬN SỞ", meaning: "Hàng xóm, khu lân cận", group: "3. Địa điểm, du lịch & thiên nhiên" },
    { id: "jp35-v24", kana: "おくじょう", kanji: "屋上", romaji: "okujou", hanViet: "ỐC THƯỢNG", meaning: "Sân thượng, tầng mái", group: "3. Địa điểm, du lịch & thiên nhiên" },
    { id: "jp35-v25", kana: "かいがい", kanji: "海外", romaji: "kaigai", hanViet: "HẢI NGOẠI", meaning: "Nước ngoài, hải ngoại", group: "3. Địa điểm, du lịch & thiên nhiên" },
    { id: "jp35-v26", kana: "やまのぼり", kanji: "山登り", romaji: "yamanobori", hanViet: "SƠN ĐĂNG", meaning: "Việc leo núi", group: "3. Địa điểm, du lịch & thiên nhiên" },
    { id: "jp35-v27", kana: "ハイキング", kanji: "", romaji: "haikingu", hanViet: "", meaning: "Đi bộ dã ngoại (hiking)", group: "3. Địa điểm, du lịch & thiên nhiên" },
    { id: "jp35-v28", kana: "やこうバス", kanji: "夜行バス", romaji: "yakou basu", hanViet: "DẠ HÀNH", meaning: "Xe buýt đường dài chạy xuyên đêm", group: "3. Địa điểm, du lịch & thiên nhiên" },
    { id: "jp35-v29", kana: "りょこうしゃ", kanji: "旅行社", romaji: "ryokousha", hanViet: "LỮ HÀNH XÃ", meaning: "Công ty du lịch", group: "3. Địa điểm, du lịch & thiên nhiên" },
    { id: "jp35-v30", kana: "スキーじょう", kanji: "スキー場", romaji: "sukii-jou", hanViet: "TRƯỜNG", meaning: "Khu trượt tuyết, bãi trượt tuyết", group: "3. Địa điểm, du lịch & thiên nhiên" },
    { id: "jp35-v31", kana: "は", kanji: "葉", romaji: "ha", hanViet: "DIỆP", meaning: "Chiếc lá cây", group: "3. Địa điểm, du lịch & thiên nhiên" },

    { id: "jp35-v32", kana: "かた", kanji: "方", romaji: "kata", hanViet: "PHƯƠNG", meaning: "Vị, người (cách gọi kính trọng của ひと)", group: "4. Đồ vật, văn hóa & biểu hiện nối" },
    { id: "jp35-v33", kana: "カーテン", kanji: "", romaji: "kaaten", hanViet: "", meaning: "Rèm cửa", group: "4. Đồ vật, văn hóa & biểu hiện nối" },
    { id: "jp35-v34", kana: "ひも", kanji: "紐", romaji: "himo", hanViet: "NỮU", meaning: "Sợi dây", group: "4. Đồ vật, văn hóa & biểu hiện nối" },
    { id: "jp35-v35", kana: "ふた", kanji: "蓋", romaji: "futa", hanViet: "CÁI", meaning: "Cái nắp, cái vung", group: "4. Đồ vật, văn hóa & biểu hiện nối" },
    { id: "jp35-v36", kana: "きょく", kanji: "曲", romaji: "kyoku", hanViet: "KHÚC", meaning: "Bản nhạc, ca khúc", group: "4. Đồ vật, văn hóa & biểu hiện nối" },
    { id: "jp35-v37", kana: "たのしみ", kanji: "楽しみ", romaji: "tanoshimi", hanViet: "LẠC", meaning: "Niềm vui, sự háo hức mong chờ", group: "4. Đồ vật, văn hóa & biểu hiện nối" },
    { id: "jp35-v38", kana: "ことわざ", kanji: "諺", romaji: "kotowaza", hanViet: "NGẠN", meaning: "Tục ngữ, thành ngữ dân gian", group: "4. Đồ vật, văn hóa & biểu hiện nối" },
    { id: "jp35-v39", kana: "しゅ", kanji: "朱", romaji: "shu", hanViet: "CHU", meaning: "Màu đỏ son (朱に交われば赤くなる = Gần mực thì đen, gần đèn thì rạng)", group: "4. Đồ vật, văn hóa & biểu hiện nối" },
    { id: "jp35-v40", kana: "もっと", kanji: "", romaji: "motto", hanViet: "", meaning: "Hơn nữa", group: "4. Đồ vật, văn hóa & biểu hiện nối" },
    { id: "jp35-v41", kana: "はじめに", kanji: "初めに", romaji: "hajime ni", hanViet: "SƠ", meaning: "Đầu tiên, trước hết", group: "4. Đồ vật, văn hóa & biểu hiện nối" },
    { id: "jp35-v42", kana: "それなら", kanji: "", romaji: "sorenara", hanViet: "", meaning: "Nếu thế thì, vậy thì", group: "4. Đồ vật, văn hóa & biểu hiện nối" },
    { id: "jp35-v43", kana: "これでおわります", kanji: "これで終わります", romaji: "kore de owarimasu", hanViet: "CHUNG", meaning: "Đến đây là kết thúc, chúng ta dừng tại đây", group: "4. Đồ vật, văn hóa & biểu hiện nối" }
  ],
  grammar: [
    {
      id: "jp35-g1",
      pattern: "Thể điều kiện (仮定形 — Vば ／ Aければ ／ N・Aな なら)",
      title: "1. Quy tắc chia Thể điều kiện (仮定形) cho Động từ, Tính từ & Danh từ",
      explain: "① Động từ Nhóm I: đổi âm hàng う sang hàng え + ば (書く → 書けば, 押す → 押せば, 飲む → 飲めば, 買う → 買えば). Nhóm II: bỏ る + れば (食べる → 食べれば, 見る → 見れば). Nhóm III: する → すれば, 来る(くる) → 来れば(くれば). ② Tính từ đuôi い & phủ định ～ない: bỏ い + ければ (安い → 安ければ, いい → よければ, ない → なければ). ③ Tính từ đuôi な (bỏ な) & Danh từ: + なら (暇 → 暇なら, 雨 → 雨なら).",
      notes: [
        "Đặc biệt nhớ:「いい」chia sang thể điều kiện luôn biến thành「よければ」(phủ định: よくなければ).",
        "Động từ phủ định「Vない」và mong muốn「Vたい」chia giống hệt tính từ đuôi い:「行かない → 行かなければ」,「聞きたい → 聞きたければ」."
      ],
      examples: [
        { jp: "この説明書を読めば、使い方がわかります。", reading: "このせつめいしょをよめば、つかいかたがわかります。", romaji: "Kono setsumeisho o yomeba, tsukaikata ga wakarimasu.", vi: "Nếu đọc quyển hướng dẫn này thì sẽ hiểu cách sử dụng." },
        { jp: "天気がよければ、向こうに島が見えます。", reading: "てんきがよければ、むこうにしまがみえます。", romaji: "Tenki ga yokereba, mukou ni shima ga miemasu.", vi: "Nếu thời tiết đẹp thì sẽ nhìn thấy hòn đảo ở phía đằng kia." },
        { jp: "日曜日、暇なら、いっしょにハイキングに行きませんか。", reading: "にちようび、ひまなら、いっしょにハイキングにいきませんか。", romaji: "Nichiyoubi, hima nara, issho ni haikingu ni ikimasen ka.", vi: "Chủ nhật này nếu rảnh thì cùng đi bộ dã ngoại không?" }
      ]
    },
    {
      id: "jp35-g2",
      pattern: "A ば、B （Điều kiện cần để B xảy ra）",
      title: "2. Câu điều kiện「A ば、B」& Giới hạn ý chí ở vế sau",
      explain: "Mệnh đề A (thể điều kiện) nêu điều kiện cần thiết để kết quả B xảy ra (quy luật, tục ngữ, điều kiện giả định). Lưu ý quan trọng của JLPT N4: Vế B phía sau「～ば」KHÔNG dùng câu mệnh lệnh/nhờ vả/ý chí (～てください, ～ましょう) KHI chủ ngữ hai vế giống nhau và V1 là động từ hành động!",
      notes: [
        "Ngoại lệ ĐƯỢC dùng ý chí/yêu cầu ở vế B: ① Khi vế A chỉ trạng thái/tính từ/ある/いる (部屋が暑ければ、窓を開けてください = O); hoặc ② Khi hai vế khác chủ ngữ (他に意見がなければ、これで終わりましょう = O).",
        "Nếu cùng chủ ngữ với động từ hành động (ví dụ: 'Nếu gặp anh Hải hãy đưa sách'), không dùng 会えば mà phải dùng「ハイさんに会ったら、この本を渡してください」."
      ],
      examples: [
        { jp: "春になれば、桜が咲きます。", reading: "はるになれば、さくらがさきます。", romaji: "Haru ni nareba, sakura ga sakimasu.", vi: "Hễ mùa xuân đến thì hoa anh đào nở." },
        { jp: "許可をもらわなければ、ここには入れません。", reading: "きょかをもらわなければ、ここにははいれません。", romaji: "Kyoka o morawanakereba, koko niwa hairemasen.", vi: "Nếu không xin được giấy phép thì không thể vào đây." },
        { jp: "他に意見がなければ、これで終わりましょう。", reading: "ほかにいけんがなければ、これでおわりましょう。", romaji: "Hoka ni iken ga nakereba, kore de owarimashou.", vi: "Nếu không còn ý kiến nào khác thì chúng ta kết thúc tại đây nhé." }
      ]
    },
    {
      id: "jp35-g3",
      pattern: "N なら、～",
      title: "3. Tiếp nhận chủ đề người kia vừa nêu để tư vấn: Nếu là N thì ~",
      explain: "Khi người đối thoại vừa nhắc đến một chủ đề N (muốn đi suối nước nóng, muốn mua máy tính, muốn ăn sushi...), người nói dùng「N なら、～」để bắt lấy chủ đề đó và đưa ra lời khuyên, gợi ý hoặc thông tin hữu ích nhất.",
      notes: [
        "Ngoài danh từ「N なら」, có thể dùng cả「Vる / Vた + なら」(ví dụ: 日本へ行くなら、4月がいいですよ = Nếu đi Nhật thì đi tháng 4 là tuyệt nhất)."
      ],
      examples: [
        { jp: "温泉に行きたいんですが… — 温泉なら、白馬がいいですよ。", reading: "おんせんにいきたいんですが… — おんせんなら、はくばがいいですよ。", romaji: "Onsen ni ikitai n desu ga... — Onsen nara, Hakuba ga ii desu yo.", vi: "Tôi muốn đi tắm suối nước nóng... — Nếu là suối nước nóng thì vùng Hakuba tuyệt lắm đấy." },
        { jp: "京都のホテルなら、さくらホテルがいいと思いますよ。", reading: "きょうとのホテルなら、さくらホテルがいいとおもいますよ。", romaji: "Kyouto no hoteru nara, Sakura Hoteru ga ii to omoimasu yo.", vi: "Nếu tìm khách sạn ở Kyoto thì tôi nghĩ khách sạn Sakura tốt đấy." }
      ]
    },
    {
      id: "jp35-g4",
      pattern: "Từ để hỏi ＋ Vば いいですか",
      title: "4. Xin lời khuyên hoặc hướng dẫn cách làm: Nên làm thế nào thì được?",
      explain: "Ghép các từ nghi vấn (どう, どこで, だれに, いつまでに, 何を...) với「Động từ thể điều kiện Vば + いいですか」để hỏi xin chỉ dẫn hoặc lời khuyên của người nghe. Ý nghĩa tương đương với mẫu「～たらいいですか」(Bài 26).",
      notes: [
        "Câu cửa miệng cực kỳ thông dụng khi gặp rắc rối:「～んですが、どうすればいいですか」(Tôi bị ~ mất rồi, tôi nên làm thế nào bây giờ?)."
      ],
      examples: [
        { jp: "パスポートをなくしたんですが、どうすればいいですか。", reading: "パスポートをなくしたんですが、どうすればいいですか。", romaji: "Pasupooto o nakushita n desu ga, dou sureba ii desu ka.", vi: "Tôi làm mất hộ chiếu rồi, tôi phải làm thế nào bây giờ ạ?" },
        { jp: "本を借りたいんですが、どこで申し込めばいいですか。", reading: "ほんをかりたいんですが、どこでもうしこめばいいですか。", romaji: "Hon o karitai n desu ga, doko de moushikomeba ii desu ka.", vi: "Tôi muốn mượn sách thì nên đăng ký ở đâu ạ?" },
        { jp: "お葬式に行くんですが、どんな服を着て行けばいいですか。", reading: "おそうしきにいくんですが、どんなふくをきていけばいいですか。", romaji: "Osoushiki ni iku n desu ga, donna fuku o kite ikeba ii desu ka.", vi: "Tôi sắp đi dự đám tang thì nên mặc trang phục thế nào ạ?" }
      ]
    },
    {
      id: "jp35-g5",
      pattern: "（Vば Vる ／ Aければ Aい ／ Aな なら Aな）＋ ほど ～",
      title: "5. Cấu trúc tỉ lệ thuận: Càng ~ thì càng ~",
      explain: "Lặp lại CÙNG MỘT động từ hoặc tính từ hai lần (lần đầu chia ở Thể điều kiện, lần thứ hai ở Thể nguyên dạng bổ nghĩa cho「ほど」) để diễn tả sự tăng tiến tỉ lệ thuận: mức độ vế trước càng tăng thì kết quả vế sau càng rõ rệt.",
      notes: [
        "Chú ý tính từ đuôi な phải giữ lại「な」trước「ほど」:「簡単なら簡単なほどいいです」(Càng đơn giản càng tốt)!",
        "Chú ý tính từ「いい」: vế đầu chia「よければ」, vế sau quay về「いいほど」→「よければいいほど」."
      ],
      examples: [
        { jp: "ビートルズの音楽は聞けば聞くほど好きになります。", reading: "ビートルズのおんがくはきけばきくほどすきになります。", romaji: "Biitoruzu no ongaku wa kikeba kiku hodo suki ni narimasu.", vi: "Nhạc của nhóm Beatles càng nghe càng thấy thích." },
        { jp: "結婚式のスピーチは短ければ短いほどいいです。", reading: "けっこんしきのスピーチはみじかければみじかいほどいいです。", romaji: "Kekkonshiki no supiichi wa mijikakereba mijikai hodo ii desu.", vi: "Bài phát biểu trong đám cưới thì càng ngắn gọn càng tốt." },
        { jp: "パソコンは操作が簡単なら簡単なほどいいです。", reading: "パソコンはそうさがかんたんならかんたんなほどいいです。", romaji: "Pasokon wa sousa ga kantan nara kantan na hodo ii desu.", vi: "Máy tính thì thao tác càng đơn giản càng tốt." }
      ]
    }
  ],
  dialogue: {
    title: "Đọc hiểu & Hội thoại Bài 35: Vương quốc máy bán hàng tự động (日本の自動販売機)",
    context: "Nam lần đầu dùng máy bán hàng tự động ở Nhật Bản và được anh Takahashi giải thích sự tiện lợi, quy định thẻ Taspo cũng như xu hướng tiết kiệm điện.",
    contextVi: "Nam lần đầu dùng máy bán hàng tự động ở Nhật Bản và được anh Takahashi giải thích sự tiện lợi, quy định thẻ Taspo cũng như xu hướng tiết kiệm điện.",
    lines: [
      {
        speaker: "ナム",
        jp: "高橋さん、日本は本当に自動販売機が多い国ですね！この機械で温かいお茶を買いたいんですが、どうすればいいですか。",
        reading: "たかはしさん、にほんはほんとうにじどうはんばいきがおおいくにですね！このきかいであたたかいおちゃをかいたいんですが、どうすればいいですか。",
        romaji: "Takahashi-san, Nihon wa hontou ni jidouhanbaiki ga ooi kuni desu ne! Kono kikai de atatakai ocha o kaitai n desu ga, dou sureba ii desu ka.",
        vi: "Anh Takahashi ơi, Nhật Bản đúng là đất nước có nhiều máy bán hàng tự động thật! Em muốn mua trà nóng ở máy này thì phải làm thế nào ạ?"
      },
      {
        speaker: "高橋",
        jp: "温かい飲み物なら、赤いランプが付いているボタンを押せば買えますよ。青いランプは冷たい飲み物です。",
        reading: "あたたかいのみものなら、あかいランプがついているボタンをおせばかえますよ。あおいランプはつめたいのみものです。",
        romaji: "Atatakai nomimono nara, akai ranpu ga tsuite iru botan o oseba kaemasu yo. Aoi ranpu wa tsumetai nomimono desu.",
        vi: "Nếu là đồ uống nóng thì chỉ cần bấm nút có đèn màu đỏ là mua được ngay. Còn đèn màu xanh dương là đồ uống lạnh đấy."
      },
      {
        speaker: "ナム",
        jp: "操作が簡単なら簡単なほど便利ですね！日本では全部で何台ぐらいあるんですか。",
        reading: "そうさがかんたんならかんたんなほどべんりですね！にほんではぜんぶでなんだいぐらいあるんですか。",
        romaji: "Sousa ga kantan nara kantan na hodo benri desu ne! Nihon dewa zenbu de nandai gurai aru n desu ka.",
        vi: "Thao tác càng đơn giản càng tiện lợi anh nhỉ! Ở Nhật tổng cộng có khoảng bao nhiêu máy vậy ạ?"
      },
      {
        speaker: "高橋",
        jp: "飲み物や切符や生活用品の販売機を合わせると、全国で377万台以上あるそうです。いつでも使えるから楽ですが、問題もあります。",
        reading: "のみものやきっぷやせいかつようひんのはんばいきをあわせると、ぜんこくでさんびゃくななじゅうななまんだいいじょうあるそうです。いつでもつかえるかららくですが、もんだいもあります。",
        romaji: "Nomimono ya kippu ya seikatsu youhin no hanbaiki o awaseru to, zenkoku de sanbyaku nanajuunana-man dai ijou aru sou desu. Itsu demo tsukaeru kara raku desu ga, mondai mo arimasu.",
        vi: "Nếu gộp cả máy bán đồ uống, vé tàu và đồ sinh hoạt thì nghe nói toàn quốc có hơn 3,77 triệu máy. Dùng lúc nào cũng được nên rất nhàn, nhưng cũng có vấn đề đấy."
      },
      {
        speaker: "ナム",
        jp: "どんな問題ですか。たとえば、子どもでも夜にお酒やたばこが買えることですか。",
        reading: "どんなもんだいですか。たとえば、こどもでもよるにおさけやたばこがかえることですか。",
        romaji: "Donna mondai desu ka. Tatoeba, kodomo demo yoru ni osake ya tabako ga kaeru koto desu ka.",
        vi: "Vấn đề gì thế anh? Ví dụ như trẻ em cũng có thể mua rượu bia hay thuốc lá vào ban đêm phải không ạ?"
      },
      {
        speaker: "高橋",
        jp: "ええ。日本では20歳にならなければお酒やたばこは買えません。だから今、たばこの販売機は大人しか持てない「タスポ」というカードにタッチしなければ買えないんですよ。",
        reading: "ええ。にほんでははたちにならなければおさけやたばこはかえません。だからいま、たばこのはんばいきはおとなしかもてない「タスポ」というカードにタッチしなければかえないんですよ。",
        romaji: "Ee. Nihon dewa hatachi ni naranakereba osake ya tabako wa kaemasen. Dakara ima, tabako no hanbaiki wa otona shika motenai 'Tasupo' to iu kaado ni tacchi shinakereba kaenai n desu yo.",
        vi: "Đúng rồi. Ở Nhật nếu chưa đủ 20 tuổi thì không được mua rượu và thuốc lá. Vì vậy hiện nay ở máy bán thuốc lá, nếu không chạm thẻ 'Taspo' chỉ người lớn mới có thì sẽ không mua được đâu."
      }
    ]
  },
  drills: [
    {
      id: "jp35-d1",
      viPrompt: "Nếu gửi bằng chuyển phát nhanh thì tôi nghĩ ngày mai sẽ tới nơi. (速達で出せば)",
      hint: "そくたつでだせば、+ 明日着くと思います",
      jpAnswer: "速達で出せば、明日着くと思います。",
      readingAnswer: "そくたつでだせば、あしたつくとおもいます。",
      romajiAnswer: "Sokutatsu de daseba, ashita tsuku to omoimasu.",
      acceptedAnswers: [
        "速達で出せば、明日着くと思います",
        "速達で出せば明日着くと思います",
        "そくたつでだせば、あしたつくとおもいます",
        "そくたつでだせばあしたつくとおもいます",
        "sokutatsu de daseba, ashita tsuku to omoimasu",
        "sokutatsu de daseba ashita tsuku to omoimasu"
      ],
      explain: "Động từ nhóm I「出します」đổi âm し → せ + ば thành「出せば」(nếu gửi đi)."
    },
    {
      id: "jp35-d2",
      viPrompt: "Nếu không xin được giấy phép thì không thể vào chỗ này. (許可をもらわなければ)",
      hint: "きょかをもらわなければ、+ ここには入れません",
      jpAnswer: "許可をもらわなければ、ここには入れません。",
      readingAnswer: "きょかをもらわなければ、ここにははいれません。",
      romajiAnswer: "Kyoka o morawanakereba, koko niwa hairemasen.",
      acceptedAnswers: [
        "許可をもらわなければ、ここには入れません",
        "許可をもらわなければここには入れません",
        "きょかをもらわなければ、ここにははいれません",
        "きょかをもらわなければここにははいれません",
        "kyoka o morawanakereba, koko niwa hairemasen",
        "kyoka o morawanakereba koko niwa hairemasen"
      ],
      explain: "Phủ định「もらわない」bỏ い + ければ thành「もらわなければ」(nếu không nhận được)."
    },
    {
      id: "jp35-d3",
      viPrompt: "Tôi đã làm mất hộ chiếu rồi, tôi nên làm thế nào bây giờ ạ? (どうすればいいですか)",
      hint: "パスポートをなくしたんですが、+ どうすればいいですか",
      jpAnswer: "パスポートをなくしたんですが、どうすればいいですか。",
      readingAnswer: "パスポートをなくしたんですが、どうすればいいですか。",
      romajiAnswer: "Pasupooto o nakushita n desu ga, dou sureba ii desu ka.",
      acceptedAnswers: [
        "パスポートをなくしたんですが、どうすればいいですか",
        "パスポートをなくしたんですがどうすればいいですか",
        "pasupooto o nakushita n desu ga, dou sureba ii desu ka",
        "pasupooto o nakushita n desu ga dou sureba ii desu ka"
      ],
      explain: "Dùng「～んですが」nêu tình huống khó khăn +「どうすればいいですか」để xin lời khuyên cách xử lý."
    },
    {
      id: "jp35-d4",
      viPrompt: "Nếu là suối nước nóng thì vùng Hakuba tuyệt lắm đấy. (温泉なら)",
      hint: "おんせんなら、+ 白馬がいいですよ",
      jpAnswer: "温泉なら、白馬がいいですよ。",
      readingAnswer: "おんせんなら、はくばがいいですよ。",
      romajiAnswer: "Onsen nara, Hakuba ga ii desu yo.",
      acceptedAnswers: [
        "温泉なら、白馬がいいですよ",
        "温泉なら白馬がいいですよ",
        "おんせんなら、はくばがいいですよ",
        "おんせんならはくばがいいですよ",
        "onsen nara, hakuba ga ii desu yo",
        "onsen nara hakuba ga ii desu yo"
      ],
      explain: "Mẫu「N なら、～」dùng để bắt lấy chủ đề người đối thoại vừa nêu và đưa ra gợi ý phù hợp."
    },
    {
      id: "jp35-d5",
      viPrompt: "Tiếng Nhật càng học càng trở nên thú vị. (勉強すればするほど)",
      hint: "日本語は + べんきょうすればするほど + おもしろくなります",
      jpAnswer: "日本語は勉強すればするほどおもしろくなります。",
      readingAnswer: "にほんごはべんきょうすればするほどおもしろくなります。",
      romajiAnswer: "Nihongo wa benkyou sureba suru hodo omoshiroku narimasu.",
      acceptedAnswers: [
        "日本語は勉強すればするほどおもしろくなります",
        "日本語は勉強すればするほど面白くなります",
        "にほんごはべんきょうすればするほどおもしろくなります",
        "nihongo wa benkyou sureba suru hodo omoshiroku narimasu"
      ],
      explain: "Động từ nhóm III「勉強する」chia cấu trúc 'càng ~ càng ~' thành「勉強すれば（勉強）するほど」."
    }
  ],
  quiz: [
    {
      id: "jp35-q1",
      q: "Câu 1: 日本語が わからないとき、先生に 質問します。 — Cách đọc đúng của「質問」là gì?",
      options: ["A. しつもん", "B. じつもん", "C. しづもん", "D. じすもん"],
      correct: 0,
      explain: "「質問」(CHẤT VẤN — câu hỏi, đặt câu hỏi) đọc là「しつもん」."
    },
    {
      id: "jp35-q2",
      q: "Câu 2: 不思議な 世界へ ようこそ！ — Cách đọc đúng của「不思議」là gì?",
      options: ["A. ふじぎ", "B. ぶうしぎ", "C. ふうじき", "D. ふしぎ"],
      correct: 3,
      explain: "「不思議」(BẤT TƯ NGHỊ — kỳ diệu, bí ẩn) đọc là「ふしぎ」."
    },
    {
      id: "jp35-q3",
      q: "Câu 3: 日本に 来てから、毎日 家族のことを 思い出します。 — Cách đọc đúng của「思い出します」là gì?",
      options: ["A. おいだし", "B. おもいでし", "C. おもいだし", "D. おもいしゅっし"],
      correct: 2,
      explain: "「思い出します」(nhớ lại, hồi tưởng) đọc là「おもいだします」(danh từ kỷ niệm mới đọc là おもいで)."
    },
    {
      id: "jp35-q4",
      q: "Câu 4: この ボタンを（ ＿ ）、窓が 開きます。",
      options: ["A. 押せば", "B. 押さば", "C. 押すなら", "D. 押ければ"],
      correct: 0,
      explain: "「押します」(nhóm I) đổi âm し → せ + ば thành「押せば」(Nếu bấm nút này thì cửa sổ mở)."
    },
    {
      id: "jp35-q5",
      q: "Câu 5: 明日 天気が（ ＿ ）、向こうに 島が 見えますよ。",
      options: ["A. いければ", "B. いいなら", "C. よければ", "D. よくれば"],
      correct: 2,
      explain: "Tính từ「いい」khi chia sang thể điều kiện bắt buộc chuyển thành「よければ」."
    },
    {
      id: "jp35-q6",
      q: "Câu 6: 電話が かからないんですが、どう（ ＿ ）いいですか。",
      options: ["A. すれば", "B. しれば", "C. するば", "D. したば"],
      correct: 0,
      explain: "Động từ nhóm III「します」chia sang thể điều kiện là「すれば」→「どうすればいいですか」(Nên làm thế nào ạ?)."
    },
    {
      id: "jp35-q7",
      q: "Câu 7: A: ワインを 買いたいんですが… — B: ワイン（ ＿ ）、駅前の ストアが いいですよ。",
      options: ["A. れば", "B. なら", "C. ければ", "D. と"],
      correct: 1,
      explain: "Tiếp nhận danh từ chủ đề người đối diện vừa nêu để đưa ra lời khuyên dùng「N なら、～」."
    },
    {
      id: "jp35-q8",
      q: "Câu 8: ビートルズの 音楽は 聞けば（ ＿ ）ほど 好きに なります。",
      options: ["A. 聞いた", "B. 聞いて", "C. 聞く", "D. 聞け"],
      correct: 2,
      explain: "Mẫu 'càng ~ càng ~' với động từ:「Vば + Vる + ほど」(聞けば聞くほど)."
    },
    {
      id: "jp35-q9",
      q: "Câu 9: パソコンは 操作が 簡単なら（ ＿ ）ほど いいです。",
      options: ["A. 簡単", "B. 簡単な", "C. 簡単だ", "D. 簡単の"],
      correct: 1,
      explain: "Với tính từ đuôi な trong cấu trúc「～なら～ほど」, phải giữ「な」trước「ほど」:「簡単なら簡単なほど」."
    },
    {
      id: "jp35-q10",
      q: "Câu 10: Trong các câu sau, câu nào sử dụng「～ば」SAI ngữ pháp?",
      options: [
        "A. 部屋が 暑ければ、エアコンを つけてください。",
        "B. 他に 意見が なければ、これで 終わりましょう。",
        "C. 春に なれば、桜が 咲きます。",
        "D. ハイさんに 会えば、この 本を 渡してください。"
      ],
      correct: 3,
      explain: "Câu D sai vì hai vế cùng chủ ngữ (người nghe) và「会う」là động từ hành động nên vế sau「～ば」không được dùng câu mệnh lệnh/yêu cầu「～てください」(phải dùng 会ったら)."
    }
  ]
});
