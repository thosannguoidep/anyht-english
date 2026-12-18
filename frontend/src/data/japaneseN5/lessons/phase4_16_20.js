// Chặng 4 (Bài 16 – 20): Nối câu Thể て, Thể phủ định ない, Khả năng Vることができます, Thể た & Thể thông thường (普通形)
// Giáo trình chuẩn Dũng Mori N5 (100% từ vựng Mục I + Văn hóa Mục IV, ngữ pháp Mục II & bài tập dịch câu chuẩn đáp án Mục III)

window.registerJpLesson({
  lesson: 16,
  phaseId: "jp_p4",
  title: "Bài 16: Động vật trong tưởng tượng (Nối câu Thể て)",
  summary: "Làm chủ cách nối chuỗi hành động theo trình tự thời gian (V1て、V2て、～), nối tính từ/danh từ (～くて / ～で), mẫu câu 'Sau khi' (V1てから、V2), miêu tả đặc điểm bộ phận (N1は N2が Adj), hỏi cách làm (どうやって) và xác định đối tượng (どのN).",
  videos: [
    "Bản sao của 1 Kanji.mp4_2.mp4",
    "Bản sao của 2 Từ vựng.mp4_2_2.mp4",
    "Bản sao của 3 Ngữ pháp.mp4_2.mp4",
    "Bản sao của 4 Nâng cao Mina bài 16.MP4_2.mp4",
    "Bản sao của 5  Hội thoại.mp4_2.mp4",
    "Bản sao của 6 Nghe hiểu.mp4_2.mp4",
    "Bản sao của 7 Đọc hiểu.mp4_2.mp4"
  ],
  vocab: [
    { id: "jp16-v1", kana: "のります", kanji: "乗ります", romaji: "norimasu", hanViet: "THỪA", meaning: "Lên, đi (tàu, xe) [電車に乗ります]", group: "Động từ nhóm I" },
    { id: "jp16-v2", kana: "おります", kanji: "降ります", romaji: "orimasu", hanViet: "GIÁNG", meaning: "Xuống (tàu, xe) [電車を降ります]", group: "Động từ nhóm II" },
    { id: "jp16-v3", kana: "のりかえます", kanji: "乗り換えます", romaji: "norikaemasu", hanViet: "THỪA HOÁN", meaning: "Chuyển, đổi (tàu, xe)", group: "Động từ nhóm II" },
    { id: "jp16-v4", kana: "あびます", kanji: "浴びます", romaji: "abimasu", hanViet: "DỤC", meaning: "Tắm [シャワーを浴びます: tắm vòi hoa sen]", group: "Động từ nhóm II" },
    { id: "jp16-v5", kana: "いれます", kanji: "入れます", romaji: "iremasu", hanViet: "NHẬP", meaning: "Cho vào, bỏ vào", group: "Động từ nhóm II" },
    { id: "jp16-v6", kana: "だします", kanji: "出します", romaji: "dashimasu", hanViet: "XUẤT", meaning: "Lấy ra, rút (tiền), gửi/nộp", group: "Động từ nhóm I" },
    { id: "jp16-v7", kana: "おします", kanji: "押します", romaji: "oshimasu", hanViet: "ÁP", meaning: "Bấm, ấn (nút)", group: "Động từ nhóm I" },
    { id: "jp16-v8", kana: "はいります", kanji: "入ります", romaji: "hairimasu", hanViet: "NHẬP", meaning: "Vào, nhập học [大学に入ります]", group: "Động từ nhóm I" },
    { id: "jp16-v9", kana: "でます", kanji: "出ます", romaji: "demasu", hanViet: "XUẤT", meaning: "Ra, tốt nghiệp [大学を出ます]", group: "Động từ nhóm II" },
    { id: "jp16-v10", kana: "かくにんします", kanji: "確認します", romaji: "kakunin shimasu", hanViet: "XÁC NHẬN", meaning: "Xác nhận, kiểm tra", group: "Động từ nhóm III" },
    { id: "jp16-v11", kana: "ジョギングします", kanji: "—", romaji: "jogingu shimasu", hanViet: "—", meaning: "Chạy bộ (jogging)", group: "Động từ nhóm III" },
    { id: "jp16-v12", kana: "わかい", kanji: "若い", romaji: "wakai", hanViet: "NHƯỢC", meaning: "Trẻ", group: "Tính từ -い" },
    { id: "jp16-v13", kana: "ながい", kanji: "長い", romaji: "nagai", hanViet: "TRƯỜNG", meaning: "Dài", group: "Tính từ -い" },
    { id: "jp16-v14", kana: "みじかい", kanji: "短い", romaji: "mijikai", hanViet: "ĐOẢN", meaning: "Ngắn", group: "Tính từ -い" },
    { id: "jp16-v15", kana: "あかるい", kanji: "明るい", romaji: "akarui", hanViet: "MINH", meaning: "Sáng, tươi sáng, vui vẻ", group: "Tính từ -い" },
    { id: "jp16-v16", kana: "つよい", kanji: "強い", romaji: "tsuyoi", hanViet: "CƯỜNG", meaning: "Mạnh, khỏe", group: "Tính từ -い" },
    { id: "jp16-v17", kana: "よわい", kanji: "弱い", romaji: "yowai", hanViet: "NHƯỢC", meaning: "Yếu", group: "Tính từ -い" },
    { id: "jp16-v18", kana: "あたまがいい", kanji: "頭がいい", romaji: "atama ga ii", hanViet: "ĐẦU", meaning: "Thông minh (chia thể て: 頭がよくて)", group: "Cụm tính từ" },
    { id: "jp16-v19", kana: "せがたかい", kanji: "背が高い", romaji: "se ga takai", hanViet: "BỐI CAO", meaning: "Cao (dáng người)", group: "Cụm tính từ" },
    { id: "jp16-v20", kana: "からだ", kanji: "体", romaji: "karada", hanViet: "THỂ", meaning: "Cơ thể, sức khỏe", group: "Cơ thể" },
    { id: "jp16-v21", kana: "かみ", kanji: "髪", romaji: "kami", hanViet: "PHÁT", meaning: "Tóc", group: "Cơ thể" },
    { id: "jp16-v22", kana: "かお", kanji: "顔", romaji: "kao", hanViet: "NHAN", meaning: "Khuôn mặt", group: "Cơ thể" },
    { id: "jp16-v23", kana: "め", kanji: "目", romaji: "me", hanViet: "MỤC", meaning: "Mắt", group: "Cơ thể" },
    { id: "jp16-v24", kana: "あし", kanji: "足", romaji: "ashi", hanViet: "TÚC", meaning: "Chân", group: "Cơ thể" },
    { id: "jp16-v25", kana: "シャワー", kanji: "—", romaji: "shawaa", hanViet: "—", meaning: "Vòi hoa sen", group: "Danh từ" },
    { id: "jp16-v26", kana: "ボタン", kanji: "—", romaji: "botan", hanViet: "—", meaning: "Nút bấm, cúc áo", group: "Danh từ" },
    { id: "jp16-v27", kana: "キャッシュカード", kanji: "—", romaji: "kyasshukaado", hanViet: "—", meaning: "Thẻ ATM, thẻ rút tiền", group: "Danh từ" },
    { id: "jp16-v28", kana: "みずうみ", kanji: "湖", romaji: "mizuumi", hanViet: "HỒ", meaning: "Hồ nước", group: "Danh từ" },
    { id: "jp16-v29", kana: "どうやって", kanji: "—", romaji: "douyatte", hanViet: "—", meaning: "Làm thế nào, bằng cách nào", group: "Từ hỏi" },
    { id: "jp16-v30", kana: "どの～", kanji: "—", romaji: "dono~", hanViet: "—", meaning: "Cái nào, người nào ~ (từ 3 đối tượng trở lên)", group: "Từ hỏi" },
    { id: "jp16-v31", kana: "まず / はじめに", kanji: "始めに", romaji: "mazu / hajime ni", hanViet: "THỦY", meaning: "Trước hết, đầu tiên / Ban đầu", group: "Liên từ / Phó từ" },
    { id: "jp16-v32", kana: "つぎに / それから", kanji: "次に", romaji: "tsugi ni / sorekara", hanViet: "THỨ", meaning: "Tiếp theo / Sau đó", group: "Liên từ" },
    { id: "jp16-v33", kana: "ホラーえいが", kanji: "ホラー映画", romaji: "horaa eiga", hanViet: "ĐIỆN ẢNH", meaning: "Phim kinh dị", group: "Văn hóa - Phim ảnh" },
    { id: "jp16-v34", kana: "れんあいえいが", kanji: "恋愛映画", romaji: "ren'ai eiga", hanViet: "LUYẾN ÁI ĐIỆN ẢNH", meaning: "Phim tình cảm", group: "Văn hóa - Phim ảnh" },
    { id: "jp16-v35", kana: "アクションえいが", kanji: "アクション映画", romaji: "akushon eiga", hanViet: "ĐIỆN ẢNH", meaning: "Phim hành động", group: "Văn hóa - Phim ảnh" },
    { id: "jp16-v36", kana: "コメディえいが", kanji: "コメディ映画", romaji: "komedi eiga", hanViet: "ĐIỆN ẢNH", meaning: "Phim hài", group: "Văn hóa - Phim ảnh" },
    { id: "jp16-v37", kana: "スリラーえいが", kanji: "スリラー映画", romaji: "suriraa eiga", hanViet: "ĐIỆN ẢNH", meaning: "Phim trinh thám, giật gân", group: "Văn hóa - Phim ảnh" },
    { id: "jp16-v38", kana: "アニメ", kanji: "—", romaji: "anime", hanViet: "—", meaning: "Phim hoạt hình Nhật Bản", group: "Văn hóa - Phim ảnh" }
  ],
  grammar: [
    {
      id: "jp16-g1",
      pattern: "V1て、V2て、～ Vnます / ました",
      title: "1. Liệt kê nhiều hành động theo trình tự thời gian",
      explain: "Dùng Thể て để nối 2 hay nhiều hành động diễn ra nối tiếp nhau theo đúng trình tự thời gian. Thời và thể (hiện tại, tương lai hay quá khứ) của cả câu được quyết định bởi động từ cuối cùng (Vn).",
      notes: [
        "Có thể thêm「それから」(sau đó) trước hành động cuối cùng để câu tự nhiên và rõ trình tự hơn.",
        "Chú ý trợ từ đi kèm động từ giao thông: 電車に乗ります (lên tàu dùng に), nhưng 電車を降ります (xuống tàu dùng を), 大学に入ります (vào đại học dùng に), 大学を出ます (tốt nghiệp đại học dùng を)."
      ],
      examples: [
        {
          jp: "今朝ジョギングをして、シャワーを浴びて、学校へ行きました。",
          reading: "けさジョギングをして、シャワーをあびて、がっこうへいきました。",
          romaji: "Kesa jogingu o shite, shawaa o abite, gakkou e ikimashita.",
          vi: "Sáng nay tôi chạy bộ, tắm vòi hoa sen rồi đi đến trường."
        },
        {
          jp: "昨日の晩、友達と食事して、映画を見て、それから家に帰りました。",
          reading: "きのうのばん、ともだちとしょくじして、えいがをみて、それからいえにかえりました。",
          romaji: "Kinou no ban, tomodachi to shokuji shite, eiga o mite, sorekara ie ni kaerimashita.",
          vi: "Tối hôm qua tôi dùng bữa với bạn, xem phim, rồi sau đó về nhà."
        }
      ]
    },
    {
      id: "jp16-g2",
      pattern: "Aい (bỏ い + くて)、～ / Aな・N + で、～",
      title: "2. Liệt kê nhiều tính từ và danh từ trong cùng một câu",
      explain: "Dùng để nối các tính từ hoặc danh từ cùng chiều hướng nghĩa (cùng khen hoặc cùng chê) khi miêu tả một chủ thể.",
      notes: [
        "Tính từ đuôi い: bỏ「い」thêm「くて」(ví dụ: 広い → 広くて, 安い → 安くて). Ngoại lệ đặc biệt: いい → よくて (頭がいい → 頭がよくて).",
        "Tính từ đuôi な (bỏ な) và Danh từ: thêm「で」(ví dụ: 元気な → 元気で, ２０歳 → ２０歳で).",
        "Nếu hai vế trái ngược chiều nghĩa (ví dụ: đắt nhưng ngon), không nối bằng て mà phải dùng「が」."
      ],
      examples: [
        {
          jp: "私の部屋は広くて、きれいです。",
          reading: "わたしのへやはひろくて、きれいです。",
          romaji: "Watashi no heya wa hirokute, kirei desu.",
          vi: "Phòng của tôi rộng và sạch đẹp."
        },
        {
          jp: "ナムさんは元気で、親切な人です。",
          reading: "ナムさんはげんきで、しんせつなひとです。",
          romaji: "Namu-san wa genki de, shinsetsu na hito desu.",
          vi: "Bạn Nam là người khỏe mạnh và tốt bụng."
        },
        {
          jp: "ホアさんは２０歳で、独身です。",
          reading: "ホアさんはにじゅっさいで、どくしんです。",
          romaji: "Hoa-san wa nijussai de, dokushin desu.",
          vi: "Bạn Hoa 20 tuổi và còn độc thân."
        }
      ]
    },
    {
      id: "jp16-g3",
      pattern: "V1てから、V2ます",
      title: "3. Sau khi làm V1 xong thì làm V2",
      explain: "Nhấn mạnh hành động V1 phải hoàn tất rồi mới thực hiện hành động V2. Thời của cả câu vẫn do động từ V2 ở cuối câu quyết định.",
      notes: [
        "Trong một câu chỉ dùng「～てから」một lần duy nhất (không lặp lại V1てから、V2てから...).",
        "Rất hay kết hợp với các mẫu ở cuối câu như V2てください, V2てもいいですか, V2てはいけません."
      ],
      examples: [
        {
          jp: "レポートを書いてから、私に送ってください。",
          reading: "レポートをかいてから、わたしにおくってください。",
          romaji: "Repooto o kaite kara, watashi ni okutte kudasai.",
          vi: "Sau khi viết báo cáo xong, hãy gửi cho tôi."
        },
        {
          jp: "大学を卒業してから、日本の会社で働きたいです。",
          reading: "だいがくをそつぎょうしてから、にほんのかいしゃではたらきたいです。",
          romaji: "Daigaku o sotsugyou shite kara, Nihon no kaisha de hatarakitai desu.",
          vi: "Sau khi tốt nghiệp đại học, tôi muốn làm việc tại công ty của Nhật."
        }
      ]
    },
    {
      id: "jp16-g4",
      pattern: "N1 は N2 が Tính từ です",
      title: "4. Miêu tả đặc điểm bộ phận hoặc tính chất nổi bật của chủ thể",
      explain: "N1 là chủ đề lớn của câu (đi với trợ từ は), còn N2 là một bộ phận, khía cạnh thuộc về N1 được đem ra nhận xét bằng tính từ (đi với trợ từ が).",
      notes: [
        "Tuyệt đối không dùng「の」thay cho「は」(khi muốn nhấn mạnh N1 là chủ đề và N2 là chủ ngữ phụ của tính từ).",
        "Thường dùng để tả ngoại hình con người/động vật (tóc dài, mắt to, thông minh) hoặc đặc sản địa phương."
      ],
      examples: [
        {
          jp: "フオンさんは髪が長いです。",
          reading: "フオンさんはかみがながいです。",
          romaji: "Fuon-san wa kami ga nagai desu.",
          vi: "Bạn Hương có mái tóc dài."
        },
        {
          jp: "ハノイは食べ物が美味しくて、安いです。",
          reading: "ハノイはたべものがおいしくて、やすいです。",
          romaji: "Hanoi wa tabemono ga oishikute, yasui desu.",
          vi: "Hà Nội thì đồ ăn ngon và rẻ."
        }
      ]
    },
    {
      id: "jp16-g5",
      pattern: "どうやって ～ Vますか",
      title: "5. Hỏi đường đi hoặc cách thức thực hiện (Làm như thế nào?)",
      explain: "Dùng để hỏi quy trình, các bước thực hiện một việc (rút tiền, ăn món lạ, sử dụng máy móc) hoặc lộ trình di chuyển đến một địa điểm.",
      notes: [
        "Khi trả lời quy trình nhiều bước, ta vận dụng luôn cấu trúc nối câu「まず V1て、つぎに V2て、それから V3ます」."
      ],
      examples: [
        {
          jp: "どうやってお金を出しますか。― ここにカードを入れて、赤いボタンを押します。",
          reading: "どうやっておかねをだしますか。― ここにカードをいれて、あかいボタンをおします。",
          romaji: "Douyatte okane o dashimasu ka. - Koko ni kaado o irete, akai botan o oshimasu.",
          vi: "Làm thế nào để rút tiền ạ? — Cho thẻ vào đây rồi bấm nút màu đỏ."
        }
      ]
    },
    {
      id: "jp16-g6",
      pattern: "どの N",
      title: "6. Xác định đối tượng cụ thể trong nhóm từ 3 trở lên (N nào?)",
      explain: "「どの」luôn phải đứng ngay trước một Danh từ (どの人: người nào, どの車: chiếc xe nào) để yêu cầu người nghe chỉ rõ đặc điểm nhận diện của đối tượng trong tập hợp từ 3 cái/người trở lên.",
      notes: [
        "Không dùng「どの」đứng độc lập một mình (đứng một mình dùng「どれ」cho vật, không dùng どれ cho người)."
      ],
      examples: [
        {
          jp: "ホアさんはどの人ですか。― 髪が長くて、背が高い人です。",
          reading: "ホアさんはどのひとですか。― かみがながくて、せがたかいひとです。",
          romaji: "Hoa-san wa dono hito desu ka. - Kami ga nagakute, se ga takai hito desu.",
          vi: "Bạn Hoa là người nào vậy? — Là người có tóc dài và dáng cao kia kìa."
        }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại thực tế Bài 16: Hướng dẫn rút tiền ATM và đi tàu đến Bảo tàng",
    contextVi: "Minh lần đầu sử dụng cây ATM tại Nhật và hỏi nhân viên nhà ga cách bắt xe buýt – tàu điện đến Bảo tàng Mỹ thuật.",
    lines: [
      {
        speaker: "ミン",
        jp: "すみません、どうやってお金を出しますか。",
        reading: "すみません、どうやっておかねをだしますか。",
        romaji: "Sumimasen, douyatte okane o dashimasu ka.",
        vi: "Xin lỗi, làm thế nào để rút tiền vậy ạ?"
      },
      {
        speaker: "駅員",
        jp: "まずここにキャッシュカードを入れて、暗証番号を押して、それから確認ボタンを押してください。",
        reading: "まずここにキャッシュカードをいれて、あんしょうばんごうをおして、それからかくにんボタンをおしてください。",
        romaji: "Mazu koko ni kyasshukaado o irete, anshou bangou o oshite, sorekara kakunin botan o oshite kudasai.",
        vi: "Trước hết bạn cho thẻ ATM vào đây, bấm mã PIN, rồi sau đó hãy ấn nút xác nhận nhé."
      },
      {
        speaker: "ミン",
        jp: "ありがとうございます。あのう、美術館へ行きたいですが、どうやって行きますか。",
        reading: "ありがとうございます。あのう、びじゅつかんへいきたいですが、どうやっていきますか。",
        romaji: "Arigatou gozaimasu. Anou, bijutsukan e ikitai desu ga, douyatte ikimasu ka.",
        vi: "Cảm ơn anh. À, tôi muốn đi đến Bảo tàng Mỹ thuật thì đi bằng cách nào ạ?"
      },
      {
        speaker: "駅員",
        jp: "ここから電車に乗って、東京駅で地下鉄に乗り換えて、銀行の前で降ります。",
        reading: "ここからでんしゃにのって、とうきょうえきでちかてつにのりかえて、ぎんこうのまえでおります。",
        romaji: "Koko kara densha ni notte, Toukyou-eki de chikatetsu ni norikaete, ginkou no mae de orimasu.",
        vi: "Từ đây bạn lên tàu điện, chuyển sang tàu điện ngầm ở ga Tokyo rồi xuống ở trước ngân hàng."
      },
      {
        speaker: "ミン",
        jp: "案内してくれるスタッフはどの人ですか。",
        reading: "あんないしてくれるスタッフはどのひとですか。",
        romaji: "Annai shite kureru sutaffu wa dono hito desu ka.",
        vi: "Nhân viên hướng dẫn ở đó là người nào vậy ạ?"
      },
      {
        speaker: "駅員",
        jp: "あの若くて、髪が短くて、明るい人ですよ。",
        reading: "あのわかくて、かみがみじかくて、あかるいひとですよ。",
        romaji: "Ano wakakute, kami ga mijikakute, akarui hito desu yo.",
        vi: "Là người trẻ tuổi, tóc ngắn và tươi tắn đằng kia kìa."
      }
    ]
  },
  drills: [
    {
      id: "jp16-d1",
      viPrompt: "Con của tôi thì cơ thể yếu. (弱い)",
      hint: "Dùng cấu trúc N1は N2が Adj です với 体 (からだ: cơ thể) và 弱い (よわい: yếu).",
      jpAnswer: "私の子供は体が弱いです。",
      readingAnswer: "わたしのこどもはからだがよわいです。",
      romajiAnswer: "Watashi no kodomo wa karada ga yowai desu.",
      acceptedAnswers: [
        "私の子供は体が弱いです。",
        "私の子供は体が弱いです",
        "私の子どもは体が弱いです。",
        "わたしのこどもはからだがよわいです。",
        "わたしのこどもはからだがよわいです"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「私の子供は体が弱いです。」— Chủ đề lớn là「私の子供」(は), bộ phận được miêu tả là「体」(が)."
    },
    {
      id: "jp16-d2",
      viPrompt: "Tối hôm qua tôi ăn cơm, tắm vòi hoa sen, xem phim, rồi ngủ. (それから)",
      hint: "Chia các động từ 食べます, 浴びます, 見ます sang Thể て và kết câu ở quá khứ 寝ました.",
      jpAnswer: "昨日の晩、ご飯を食べて、シャワーを浴びて、映画を見て、それから寝ました。",
      readingAnswer: "きのうのばん、ごはんをたべて、シャワーをあびて、えいがをみて、それからねました。",
      romajiAnswer: "Kinou no ban, gohan o tabete, shawaa o abite, eiga o mite, sorekara nemashita.",
      acceptedAnswers: [
        "昨日の晩、ご飯を食べて、シャワーを浴びて、映画を見て、それから寝ました。",
        "昨日の晩、ご飯を食べて、シャワーを浴びて、映画を見て、それから寝ました",
        "きのうのばん、ごはんをたべて、シャワーをあびて、えいがをみて、それからねました。",
        "きのうのばん、ごはんをたべて、シャワーをあびて、えいがをみて、それからねました"
      ],
      explain: "Đáp án chuẩn Dũng Mori: Chuỗi 4 hành động quá khứ nối bằng Thể て, thời quá khứ「ました」chỉ chia ở động từ cuối cùng「寝ました」."
    },
    {
      id: "jp16-d3",
      viPrompt: "Người yêu tôi tóc ngắn và mắt xanh. (目の色)",
      hint: "Dùng N1は N2が Adjくて + N3が Adjです. (Lưu ý: hệ thống chấp nhận cả 短くて theo đề tiếng Việt và 長くて theo bản in đáp án sách).",
      jpAnswer: "私の恋人は髪が長くて目の色が青いです。",
      readingAnswer: "わたしのこいびとはかみがながくてめのいろがあおいです。",
      romajiAnswer: "Watashi no koibito wa kami ga nagakute me no iro ga aoi desu.",
      acceptedAnswers: [
        "私の恋人は髪が長くて目の色が青いです。",
        "私の恋人は髪が長くて目の色が青いです",
        "私の恋人は髪が短くて目の色が青いです。",
        "私の恋人は髪が短くて目の色が青いです",
        "わたしのこいびとはかみがながくてめのいろがあおいです。",
        "わたしのこいびとはかみがみじかくてめのいろがあおいです。"
      ],
      explain: "Trong sách đáp án Dũng Mori in là「私の恋人は髪が長くて目の色が青いです。」, còn dịch sát nghĩa 'tóc ngắn' trong đề là「私の恋人は髪が短くて目の色が青いです。」— cả hai phương án đều chính xác về ngữ pháp và đều được tính điểm tối đa."
    },
    {
      id: "jp16-d4",
      viPrompt: "Sau khi uống rượu xong thì không được lái xe. (運転)",
      hint: "Kết hợp mẫu V1てから (sau khi uống rượu) với mẫu cấm đoán V2てはいけません (Bài 15).",
      jpAnswer: "お酒を飲んでから運転してはいけません。",
      readingAnswer: "おさけをのんでからうんてんしてはいけません。",
      romajiAnswer: "Osake o nonde kara unten shite wa ikemasen.",
      acceptedAnswers: [
        "お酒を飲んでから運転してはいけません。",
        "お酒を飲んでから運転してはいけません",
        "お酒を飲んでから、運転してはいけません。",
        "おさけをのんでからうんてんしてはいけません。",
        "おさけをのんでからうんてんしてはいけません"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「お酒を飲んでから運転してはいけません。」— 飲みます (nhóm I đuôi み) chia sang thể て là 飲んで + から."
    },
    {
      id: "jp16-d5",
      viPrompt: "Xin lỗi cho tôi hỏi, cái này ăn thế nào vậy ạ? (どうやって)",
      hint: "Mở đầu lịch sự bằng すみませんが、～ và hỏi cách thức bằng どうやって食べますか。",
      jpAnswer: "すみませんが、これはどうやって食べますか。",
      readingAnswer: "すみませんが、これはどうやってたべますか。",
      romajiAnswer: "Sumimasen ga, kore wa douyatte tabemasu ka.",
      acceptedAnswers: [
        "すみませんが、これはどうやって食べますか。",
        "すみませんが、これはどうやって食べますか",
        "すみません、これはどうやって食べますか。",
        "すみませんが、これはどうやってたべますか。",
        "すみませんが、これはどうやってたべますか"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「すみませんが、これはどうやって食べますか。」—「どうやって」hỏi phương pháp/cách thưởng thức món ăn."
    }
  ],
  quiz: [
    {
      id: "jp16-q1",
      q: "Chọn trợ từ đúng điền vào chỗ trống:「ここから電車（　）乗って、東京駅で電車（　）降ります。」",
      options: ["A. を / に", "B. に / を", "C. で / を", "D. に / から"],
      correct: 1,
      explain: "Quy tắc cố định trong Bài 16: Lên tàu/xe dùng trợ từ「に」(電車に乗ります), còn xuống tàu/xe dùng trợ từ「を」(電車を降ります)."
    },
    {
      id: "jp16-q2",
      q: "Cách nối hai tính từ nào sau đây là CHÍNH XÁC?",
      options: [
        "A. ナムさんは頭がいいて、親切です。",
        "B. ナムさんは頭がよくて、親切です。",
        "C. ナムさんは頭が良くてで、親切です。",
        "D. ナムさんは頭がいいで、親切です。"
      ],
      correct: 1,
      explain: "Tính từ đặc biệt「いい」(tốt) khi chia sang thể て bắt buộc đổi thành「よくて」. Do đó「頭がいい」→「頭がよくて」."
    },
    {
      id: "jp16-q3",
      q: "Câu nào dưới đây đúng ngữ pháp khi nối Tính từ đuôi な và Danh từ?",
      options: [
        "A. ホアさんはきれいくて、２０歳です。",
        "B. ホアさんはきれいで、２０歳です。",
        "C. ホアさんはきれいなで、２０歳です。",
        "D. ホアさんはきれいと、２０歳です。"
      ],
      correct: 1,
      explain: "「きれい」là tính từ đuôi な (dù tận cùng bằng い), nên khi nối câu phải bỏ な thêm「で」→「きれいで、２０歳です」."
    },
    {
      id: "jp16-q4",
      q: "Chọn câu diễn đạt đúng nghĩa: 'Tối qua tôi làm bài tập xong rồi mới đi ngủ.'",
      options: [
        "A. 昨日の晩、宿題をしたから、寝ました。",
        "B. 昨日の晩、宿題をしてから、寝ます。",
        "C. 昨日の晩、宿題をしてから、寝ました。",
        "D. 昨日の晩、寝てから、宿題をしました。"
      ],
      correct: 2,
      explain: "「V1てから、V2」diễn tả 'Sau khi làm V1 thì làm V2'. Vì có「昨日の晩」(tối qua) nên động từ cuối phải chia quá khứ「寝ました」(câu A「したから」lại mang nghĩa 'vì đã làm bài tập')."
    },
    {
      id: "jp16-q5",
      q: "Điền trợ từ thích hợp:「神戸（　）牛肉（　）有名です。」(Kobe nổi tiếng về thịt bò.)",
      options: ["A. は / が", "B. の / は", "C. が / は", "D. は / を"],
      correct: 0,
      explain: "Mẫu câu「N1は N2が Tính từ です」dùng để nêu đặc điểm/đặc sản N2 thuộc về chủ đề N1: 神戸は牛肉が有名です。"
    },
    {
      id: "jp16-q6",
      q: "Chọn từ hỏi phù hợp:「先生は（　）人ですか。― あの背が高くて、若い人です。」",
      options: ["A. どれ", "B. どの", "C. どうやって", "D. どんな"],
      correct: 1,
      explain: "Khi muốn xác định đích danh đối tượng nào trong một nhóm từ 3 người trở lên và đứng ngay trước danh từ「人」, ta dùng「どの人」."
    },
    {
      id: "jp16-q7",
      q: "Động từ nào đi với「大学を～」để mang nghĩa 'tốt nghiệp đại học'?",
      options: ["A. 入ります", "B. 降ります", "C. 出ます", "D. 出します"],
      correct: 2,
      explain: "「大学に入ります」là nhập học đại học, còn「大学を出ます」(daigaku o demasu) là tốt nghiệp/ra trường đại học."
    },
    {
      id: "jp16-q8",
      q: "Khi rút tiền ở cây ATM, hành động「赤いボタンを押します」có nghĩa là gì?",
      options: [
        "A. Đưa thẻ màu đỏ vào",
        "B. Bấm nút màu đỏ",
        "C. Rút tờ tiền màu đỏ",
        "D. Xác nhận mật khẩu"
      ],
      correct: 1,
      explain: "「ボタン」(nút) +「押します」(bấm, ấn) →「赤いボタンを押します」là 'bấm nút màu đỏ'."
    },
    {
      id: "jp16-q9",
      q: "Chọn câu hỏi phù hợp cho câu trả lời:「３２番のバスに乗って、銀行の前で降ります。」",
      options: [
        "A. 美術館までどのぐらいかかりますか。",
        "B. 美術館までどうやって行きますか。",
        "C. 美術館はどんな所ですか。",
        "D. どのバスが一番速いですか。"
      ],
      correct: 1,
      explain: "Câu trả lời chỉ dẫn lộ trình/cách đi xe buýt nên câu hỏi phải dùng「どうやって行きますか」(đi bằng cách nào / đi như thế nào)."
    },
    {
      id: "jp16-q10",
      q: "Trong mục Văn hóa Bài 16 (Phim ảnh - 映画), từ「恋愛映画 (れんあいえいが)」có nghĩa là thể loại phim nào?",
      options: [
        "A. Phim kinh dị",
        "B. Phim hài",
        "C. Phim tình cảm",
        "D. Phim trinh thám"
      ],
      correct: 2,
      explain: "恋愛 (LUYẾN ÁI = tình yêu) + 映画 (ĐIỆN ẢNH = phim) →「恋愛映画」là phim tình cảm (ホラー映画: kinh dị, コメディ映画: hài, スリラー映画: trinh thám)."
    }
  ]
});

window.registerJpLesson({
  lesson: 17,
  phaseId: "jp_p4",
  title: "Bài 17: Những quy tắc thời Edo (Động từ Thể ない)",
  summary: "Nắm vững quy tắc chia Động từ sang Thể phủ định ngắn (Vない) cho cả 3 nhóm động từ; ứng dụng vào 3 mẫu câu cốt lõi: khuyên can lịch sự (Vないでください), nghĩa vụ bắt buộc (Vなければなりません), không cần thiết (Vなくてもいいです), nhấn mạnh tân ngữ bằng は và giới hạn thời hạn (～までに).",
  videos: [
    "Bản sao của 1 Kanji.mp4",
    "Bản sao của 2 Từ vựng.mp4_2.mp4",
    "Bản sao của 3 Ngữ Pháp.mp4_2_2.mp4",
    "Bản sao của 4 Nâng cao Mina bài 17.MP4_2.mp4",
    "Bản sao của 5 Hội thoại.mp4_2.mp4",
    "Bản sao của 6  Nghe hiểu.mp4_2.mp4",
    "Bản sao của 7 Đọc hiểu.mp4_2_2.mp4"
  ],
  vocab: [
    { id: "jp17-v1", kana: "おぼえます", kanji: "覚えます", romaji: "oboemasu", hanViet: "GIÁC", meaning: "Nhớ, ghi nhớ", group: "Động từ nhóm II" },
    { id: "jp17-v2", kana: "わすれます", kanji: "忘れます", romaji: "wasuremasu", hanViet: "VONG", meaning: "Quên", group: "Động từ nhóm II" },
    { id: "jp17-v3", kana: "なくします", kanji: "無くします", romaji: "nakushimasu", hanViet: "VÔ", meaning: "Làm mất, đánh mất", group: "Động từ nhóm I" },
    { id: "jp17-v4", kana: "だします", kanji: "出します", romaji: "dashimasu", hanViet: "XUẤT", meaning: "Nộp (báo cáo, bài tập)", group: "Động từ nhóm I" },
    { id: "jp17-v5", kana: "はらいます", kanji: "払います", romaji: "haraimasu", hanViet: "PHẤT", meaning: "Trả tiền, thanh toán", group: "Động từ nhóm I" },
    { id: "jp17-v6", kana: "かえします", kanji: "返します", romaji: "kaeshimasu", hanViet: "PHẢN", meaning: "Trả lại (đồ mượn)", group: "Động từ nhóm I" },
    { id: "jp17-v7", kana: "でかけます", kanji: "出かけます", romaji: "dekakemasu", hanViet: "XUẤT", meaning: "Ra ngoài", group: "Động từ nhóm II" },
    { id: "jp17-v8", kana: "ぬぎます", kanji: "脱ぎます", romaji: "nugimasu", hanViet: "THOÁT", meaning: "Cởi (quần áo, giày dép)", group: "Động từ nhóm I" },
    { id: "jp17-v9", kana: "もっていきます", kanji: "持って行きます", romaji: "motte ikimasu", hanViet: "TRÌ HÀNH", meaning: "Mang đi, mang theo", group: "Động từ nhóm I" },
    { id: "jp17-v10", kana: "もってきます", kanji: "持って来ます", romaji: "motte kimasu", hanViet: "TRÌ LAI", meaning: "Mang đến", group: "Động từ nhóm III" },
    { id: "jp17-v11", kana: "しんぱいします", kanji: "心配します", romaji: "shinpai shimasu", hanViet: "TÂM PHỐI", meaning: "Lo lắng", group: "Động từ nhóm III" },
    { id: "jp17-v12", kana: "ざんぎょうします", kanji: "残業します", romaji: "zangyou shimasu", hanViet: "TÀN NGHIỆP", meaning: "Làm thêm giờ (tăng ca)", group: "Động từ nhóm III" },
    { id: "jp17-v13", kana: "しゅっちょうします", kanji: "出張します", romaji: "shucchou shimasu", hanViet: "XUẤT TRƯƠNG", meaning: "Đi công tác", group: "Động từ nhóm III" },
    { id: "jp17-v14", kana: "ひっこしします", kanji: "引っ越しします", romaji: "hikkoshi shimasu", hanViet: "DẪN VIỆT", meaning: "Chuyển nhà", group: "Động từ nhóm III" },
    { id: "jp17-v15", kana: "じゅんびします", kanji: "準備します", romaji: "junbi shimasu", hanViet: "CHUẨN BỊ", meaning: "Chuẩn bị", group: "Động từ nhóm III" },
    { id: "jp17-v16", kana: "おふろにはいります", kanji: "お風呂に入ります", romaji: "ofuro ni hairimasu", hanViet: "PHONG LỘ NHẬP", meaning: "Tắm bồn", group: "Động từ nhóm I" },
    { id: "jp17-v17", kana: "ひろい", kanji: "広い", romaji: "hiroi", hanViet: "QUẢNG", meaning: "Rộng", group: "Tính từ -い" },
    { id: "jp17-v18", kana: "せまい", kanji: "狭い", romaji: "semai", hanViet: "HIỆP", meaning: "Hẹp, chật", group: "Tính từ -い" },
    { id: "jp17-v19", kana: "あぶない", kanji: "危ない", romaji: "abunai", hanViet: "NGUY", meaning: "Nguy hiểm", group: "Tính từ -い" },
    { id: "jp17-v20", kana: "たいせつ", kanji: "大切", romaji: "taisetsu", hanViet: "ĐẠI THIẾT", meaning: "Quan trọng, quý giá", group: "Tính từ -な" },
    { id: "jp17-v21", kana: "のどがいたい", kanji: "喉が痛い", romaji: "nodo ga itai", hanViet: "HẦU THỐNG", meaning: "Đau họng, đau cổ", group: "Cụm tính từ" },
    { id: "jp17-v22", kana: "おふろ", kanji: "お風呂", romaji: "ofuro", hanViet: "PHONG LỘ", meaning: "Bồn tắm", group: "Danh từ" },
    { id: "jp17-v23", kana: "にもつ", kanji: "荷物", romaji: "nimotsu", hanViet: "HÀ VẬT", meaning: "Hành lý, đồ đạc", group: "Danh từ" },
    { id: "jp17-v24", kana: "きんえん", kanji: "禁煙", romaji: "kin'en", hanViet: "CẤM YÊN", meaning: "Cấm hút thuốc", group: "Danh từ" },
    { id: "jp17-v25", kana: "かいぎ", kanji: "会議", romaji: "kaigi", hanViet: "HỘI NGHỊ", meaning: "Cuộc họp", group: "Danh từ" },
    { id: "jp17-v26", kana: "びょうき", kanji: "病気", romaji: "byouki", hanViet: "BỆNH KHÍ", meaning: "Ốm, bệnh", group: "Danh từ" },
    { id: "jp17-v27", kana: "くすり", kanji: "薬", romaji: "kusuri", hanViet: "DƯỢC", meaning: "Thuốc", group: "Danh từ" },
    { id: "jp17-v28", kana: "うわぎ", kanji: "上着", romaji: "uwagi", hanViet: "THƯỢNG TRƯỚC", meaning: "Áo khoác", group: "Danh từ" },
    { id: "jp17-v29", kana: "もんだい", kanji: "問題", romaji: "mondai", hanViet: "VẤN ĐỀ", meaning: "Vấn đề, câu hỏi", group: "Danh từ" },
    { id: "jp17-v30", kana: "こたえ", kanji: "答え", romaji: "kotae", hanViet: "ĐÁP", meaning: "Câu trả lời, đáp án", group: "Danh từ" },
    { id: "jp17-v31", kana: "レポート", kanji: "—", romaji: "repooto", hanViet: "—", meaning: "Báo cáo", group: "Danh từ" },
    { id: "jp17-v32", kana: "じぶんで", kanji: "自分で", romaji: "jibun de", hanViet: "TỰ PHÂN", meaning: "Tự mình", group: "Phó từ" },
    { id: "jp17-v33", kana: "～までに", kanji: "—", romaji: "~made ni", hanViet: "—", meaning: "Trước ~ (chỉ thời hạn hoàn thành)", group: "Trợ từ" },
    { id: "jp17-v34", kana: "ですから", kanji: "—", romaji: "desukara", hanViet: "—", meaning: "Vì thế, vì vậy, do đó", group: "Liên từ" },
    { id: "jp17-v35", kana: "かくてい", kanji: "各停", romaji: "kakutei", hanViet: "CÁC ĐÌNH", meaning: "Tàu thường (dừng tại tất cả các ga)", group: "Văn hóa - Tàu điện" },
    { id: "jp17-v36", kana: "とっきゅう", kanji: "特急", romaji: "tokkyuu", hanViet: "ĐẶC CẤP", meaning: "Tàu tốc hành đặc biệt", group: "Văn hóa - Tàu điện" },
    { id: "jp17-v37", kana: "ちかてつ", kanji: "地下鉄", romaji: "chikatetsu", hanViet: "ĐỊA HẠ THIẾT", meaning: "Tàu điện ngầm", group: "Văn hóa - Tàu điện" },
    { id: "jp17-v38", kana: "しんかんせん", kanji: "新幹線", romaji: "shinkansen", hanViet: "TÂN CÁN TUYẾN", meaning: "Tàu siêu tốc Shinkansen", group: "Văn hóa - Tàu điện" }
  ],
  grammar: [
    {
      id: "jp17-g1",
      pattern: "Động từ Thể ない (ナイ形)",
      title: "1. Quy tắc chia Động từ sang Thể phủ định ない",
      explain: "Thể ない là dạng phủ định ngắn tương đương với「Vません」. Đây là gốc bắt buộc để ghép với hàng loạt cấu trúc quan trọng trong tiếng Nhật.",
      notes: [
        "Nhóm I: Đổi âm cuối trước ます từ cột「い」sang cột「あ」rồi + ない (書きます → 書かない, 飲みます → 飲まない, 取ります → 取らない, 話します → 話さない). ĐẶC BIỆT: âm「い」đổi thành「わ」chứ KHÔNG đổi thành あ (買います → 買わない, 払います → 払わない). Ngoại lệ riêng: あります → ない.",
        "Nhóm II: Chỉ cần bỏ「ます」+ ない (食べます → 食べない, 見ます → 見ない, 忘れます → 忘れない, 浴びます → 浴びない).",
        "Nhóm III: します → しない (心配します → 心配しない); 来ます (きます) → 来ない (こない — chú ý đổi cách đọc từ き thành こ!)."
      ],
      examples: [
        {
          jp: "買います → 買わない ／ 待ちます → 待たない ／ 脱ぎます → 脱がない",
          reading: "かいます → かわない ／ まちます → またない ／ ぬぎます → ぬがない",
          romaji: "kaimasu -> kawanai / machimasu -> matanai / nugimasu -> nuganai",
          vi: "Minh họa biến âm cột い → あ của Nhóm I (riêng い → わ, ち → た)."
        },
        {
          jp: "持って来ます → 持って来ない（もってこない）",
          reading: "もってきます → もってこない",
          romaji: "motte kimasu -> motte konai",
          vi: "Động từ Nhóm III 来ます khi sang thể ない phải đọc là こない."
        }
      ]
    },
    {
      id: "jp17-g2",
      pattern: "Vないで ください",
      title: "2. Xin đừng / Hãy đừng làm gì",
      explain: "Dùng để yêu cầu, nhắc nhở hoặc khuyên ai đó không làm một hành động nào đó (ví dụ: bác sĩ dặn bệnh nhân, biển báo nơi công cộng, hoặc trấn an người khác đừng lo lắng).",
      notes: [
        "Mềm mỏng, mang tính nhắc nhở/khuyên bảo hơn so với mẫu cấm đoán luật lệ「Vてはいけません」ở Bài 15."
      ],
      examples: [
        {
          jp: "今元気ですから、心配しないでください。",
          reading: "いまげんきですから、しんぱいしないでください。",
          romaji: "Ima genki desu kara, shinpai shinaide kudasai.",
          vi: "Bây giờ tôi khỏe nên xin đừng lo lắng nhé."
        },
        {
          jp: "美術館で写真を撮らないでください。",
          reading: "びじゅつかんでしゃしんをとらないでください。",
          romaji: "Bijutsukan de shashin o toranaide kudasai.",
          vi: "Xin đừng chụp ảnh trong bảo tàng mỹ thuật."
        }
      ]
    },
    {
      id: "jp17-g3",
      pattern: "Vなければ なりません (hoặc Vないと いけません)",
      title: "3. Phải làm gì (Nghĩa vụ, bổn phận bắt buộc)",
      explain: "Bỏ đuôi「い」của Vない rồi thêm「ければなりません」(hoặc trong văn nói thêm「いけません」vào sau Vないと) để diễn tả việc bắt buộc phải làm.",
      notes: [
        "Mặc dù có hình thức phủ định kép (không làm thì không được), mẫu này mang nghĩa khẳng định bắt buộc: PHẢI làm V.",
        "Chú ý đây KHÔNG phải câu phủ định nên không đi kèm các phó từ đòi hỏi phủ định."
      ],
      examples: [
        {
          jp: "病気ですから、薬を飲まなければなりません。",
          reading: "びょうきですから、くすりをのまなければなりません。",
          romaji: "Byouki desu kara, kusuri o nomanakereba narimasen.",
          vi: "Vì bị ốm nên tôi phải uống thuốc."
        },
        {
          jp: "まだ仕事が終わりませんから、残業しなければなりません。",
          reading: "まだしごとがおわりませんから、ざんぎょうしなければなりません。",
          romaji: "Mada shigoto ga owarimasen kara, zangyou shinakereba narimasen.",
          vi: "Vì công việc vẫn chưa xong nên tôi phải làm thêm giờ."
        }
      ]
    },
    {
      id: "jp17-g4",
      pattern: "Vなくても いいです",
      title: "4. Không cần làm gì cũng được",
      explain: "Bỏ đuôi「い」của Vない rồi thêm「くてもいいです」để diễn tả sự không cần thiết thực hiện hành động.",
      notes: [
        "Đây cũng chính là cách trả lời phủ định chuẩn cho câu hỏi「Vなければなりませんか」(Có phải làm V không? → いいえ、Vなくてもいいです: Không, không cần làm cũng được)."
      ],
      examples: [
        {
          jp: "明日残業しなければなりませんか。― いいえ、しなくてもいいです。",
          reading: "あしたざんぎょうしなければなりませんか。― いいえ、しなくてもいいです。",
          romaji: "Ashita zangyou shinakereba narimasen ka. - Iie, shinakutemo ii desu.",
          vi: "Ngày mai có phải tăng ca không ạ? — Không, không cần làm thêm đâu."
        },
        {
          jp: "靴を脱がなくてもいいです。",
          reading: "くつをぬがなくてもいいです。",
          romaji: "Kutsu o nuganakutemo ii desu.",
          vi: "Bạn không cần cởi giày cũng được."
        }
      ]
    },
    {
      id: "jp17-g5",
      pattern: "N (Tân ngữ) は ～",
      title: "5. Đưa tân ngữ lên đầu câu làm chủ đề nhấn mạnh",
      explain: "Khi muốn nhấn mạnh tân ngữ trực tiếp (vốn đi với trợ từ を), ta đưa danh từ đó lên đầu câu và thay「を」bằng trợ từ chủ đề「は」.",
      notes: [
        "Ví dụ: ここに荷物を置かないでください → 荷物はここに置かないでください (Hành lý thì xin đừng để ở đây)."
      ],
      examples: [
        {
          jp: "薬はご飯を食べてから、飲まなければなりません。",
          reading: "くすりはごはんをたべてから、のまなければなりません。",
          romaji: "Kusuri wa gohan o tabete kara, nomanakereba narimasen.",
          vi: "Thuốc thì sau khi ăn cơm xong mới phải uống."
        }
      ]
    },
    {
      id: "jp17-g6",
      pattern: "N (Thời điểm) までに V",
      title: "6. Hoàn thành hành động trước một thời hạn (～までに)",
      explain: "「までに」đặt sau mốc thời gian cụ thể để chỉ hạn chót (deadline): hành động một lần phải được hoàn tất chậm nhất là vào thời điểm N.",
      notes: [
        "Phân biệt kỹ với「まで」(đến tận ~):「5時まで働きます」(làm việc liên tục suốt đến 5 giờ), còn「5時までにレポートを出します」(nộp báo cáo trước 5 giờ — nộp lúc 3h hay 4h đều được, miễn không quá 5h)."
      ],
      examples: [
        {
          jp: "レポートは５時までに送らなければなりません。",
          reading: "レポートはごじまでにおくらなければなりません。",
          romaji: "Repooto wa go-ji made ni okuranakereba narimasen.",
          vi: "Báo cáo thì phải gửi trước 5 giờ."
        }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại thực tế Bài 17: Khám bệnh tại phòng khám Nhật Bản",
    contextVi: "Lan bị đau họng và sốt nên đi khám bệnh. Bác sĩ dặn dò kỹ những việc cần làm và không được làm trong vài ngày tới.",
    lines: [
      {
        speaker: "医者",
        jp: "どうしましたか。",
        reading: "どうしましたか。",
        romaji: "Dou shimashita ka.",
        vi: "Bạn bị sao vậy?"
      },
      {
        speaker: "ラン",
        jp: "昨日からのどが痛くて、熱も少しあります。",
        reading: "きのうからのどがいたくて、ねつもすこしあります。",
        romaji: "Kinou kara nodo ga itakute, netsu mo sukoshi arimasu.",
        vi: "Từ hôm qua tôi bị đau họng, và cũng hơi sốt một chút ạ."
      },
      {
        speaker: "医者",
        jp: "風邪ですね。今日と明日はお風呂に入らないでください。",
        reading: "かぜですね。きょうとあしたはおふろにはいらないでください。",
        romaji: "Kaze desu ne. Kyou to ashita wa ofuro ni hairanaide kudasai.",
        vi: "Bạn bị cảm rồi. Hôm nay và ngày mai xin đừng tắm bồn nhé."
      },
      {
        speaker: "ラン",
        jp: "はい、わかりました。明日会社へ出張しなければなりませんか。",
        reading: "はい、わかりました。あしたかいしゃへしゅっちょうしなければなりませんか。",
        romaji: "Hai, wakarimashita. Ashita kaisha e shucchou shinakereba narimasen ka.",
        vi: "Vâng, tôi hiểu rồi ạ. Ngày mai tôi có việc đi công tác cho công ty, tôi có cần lưu ý gì không ạ?"
      },
      {
        speaker: "医者",
        jp: "大事な出張ですか。じゃあ、暖かい上着を持って行かなければなりませんよ。",
        reading: "だいじなしゅっちょうですか。じゃあ、あたたかいうわぎをもっていかなければなりませんよ。",
        romaji: "Daiji na shucchou desu ka. Jaa, atatakai uwagi o motte ikanakereba narimasen yo.",
        vi: "Chuyến công tác quan trọng à? Vậy thì bạn bắt buộc phải mang theo áo khoác ấm đấy."
      },
      {
        speaker: "医者",
        jp: "この薬は寝る前に飲んでください。元気になったら、来週は病院へ来なくてもいいです。",
        reading: "このくすりはねるまえにのんでください。げんきになったら、らいしゅうはびょういんへこなくてもいいです。",
        romaji: "Kono kusuri wa neru mae ni nonde kudasai. Genki ni nattara, raishuu wa byouin e konakutemo ii desu.",
        vi: "Thuốc này thì hãy uống trước khi ngủ nhé. Nếu khỏe lại rồi thì tuần sau không cần đến bệnh viện cũng được."
      }
    ]
  },
  drills: [
    {
      id: "jp17-d1",
      viPrompt: "Xin đừng quên ô trên xe bus nhé! (バスの中)",
      hint: "Dùng Vないでください với động từ 忘れます (nhóm II → 忘れない).",
      jpAnswer: "バスの中にかさを忘れないでください。",
      readingAnswer: "バスのなかにかさをわすれないでください。",
      romajiAnswer: "Basu no naka ni kasa o wasurenaide kudasai.",
      acceptedAnswers: [
        "バスの中にかさを忘れないでください。",
        "バスの中にかさを忘れないでください",
        "バスの中に傘を忘れないでください。",
        "バスの中でかさを忘れないでください。",
        "バスのなかにかさをわすれないでください。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「バスの中にかさを忘れないでください。」— 忘れます (nhóm II) bỏ ます thêm ないでください; bỏ quên đồ ở đâu dùng trợ từ に."
    },
    {
      id: "jp17-d2",
      viPrompt: "Vì trời đang mưa nên đừng đi ra ngoài. (外に)",
      hint: "Nối lý do bằng ～ていますから và khuyên đừng ra ngoài bằng 外に出かけないでください.",
      jpAnswer: "雨が降っていますから、外に出かけないでください。",
      readingAnswer: "あめがふっていますから、そとにでかけないでください。",
      romajiAnswer: "Ame ga futte imasu kara, soto ni dekakenaide kudasai.",
      acceptedAnswers: [
        "雨が降っていますから、外に出かけないでください。",
        "雨が降っていますから、外に出かけないでください",
        "雨が降っていますから外に出かけないでください。",
        "あめがふっていますから、そとにでかけないでください。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「雨が降っていますから、外に出かけないでください。」— Trời đang mưa là trạng thái tiếp diễn「雨が降っています」; 出かけます (nhóm II) → 出かけないでください."
    },
    {
      id: "jp17-d3",
      viPrompt: "Ngày mai không cần phải mang đồ ăn theo cũng được. (食べ物)",
      hint: "Dùng mẫu Vなくてもいいです với 持って行きます (nhóm I → 持って行かない → 持って行かなくてもいいです).",
      jpAnswer: "明日、食べ物を持って行かなくてもいいです。",
      readingAnswer: "あした、たべものをもっていかなくてもいいです。",
      romajiAnswer: "Ashita, tabemono o motte ikanakutemo ii desu.",
      acceptedAnswers: [
        "明日、食べ物を持って行かなくてもいいです。",
        "明日、食べ物を持って行かなくてもいいです",
        "明日食べ物を持って行かなくてもいいです。",
        "あした、たべものをもっていかなくてもいいです。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「明日、食べ物を持って行かなくてもいいです。」— 持って行きます chuyển sang thể ない là 持って行かない, bỏ い + くてもいいです."
    },
    {
      id: "jp17-d4",
      viPrompt: "Phải mang theo nước. (持つ)",
      hint: "Dùng Vなければなりません với 持って行きます (mang theo đi) hoặc 持ちます.",
      jpAnswer: "水を持って行かなければなりません。",
      readingAnswer: "みずをもっていかなければなりません。",
      romajiAnswer: "Mizu o motte ikanakereba narimasen.",
      acceptedAnswers: [
        "水を持って行かなければなりません。",
        "水を持って行かなければなりません",
        "水を持たなければなりません。",
        "みずをもっていかなければなりません。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「水を持って行かなければなりません。」— 'Mang theo (khi đi đâu)' dùng cụm「持って行きます」chia sang 持って行かなければなりません."
    },
    {
      id: "jp17-d5",
      viPrompt: "Báo cáo thì phải nộp trước 5 giờ chiều. (までに)",
      hint: "Thời hạn cuối dùng 午後5時までに + レポートを出さなければなりません (hoặc đưa レポートは lên đầu câu).",
      jpAnswer: "午後、5時までにレポートを出さなければなりません。",
      readingAnswer: "ごごごじまでにレポートをださなければなりません。",
      romajiAnswer: "Gogo go-ji made ni repooto o dasanakereba narimasen.",
      acceptedAnswers: [
        "午後、5時までにレポートを出さなければなりません。",
        "午後5時までにレポートを出さなければなりません。",
        "午後５時までにレポートを出さなければなりません。",
        "レポートは午後5時までにださなければなりません。",
        "レポートは午後5時までに出さなければなりません。",
        "レポートは午後５時までに出さなければなりません。",
        "ごごごじまでにレポートをださなければなりません。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「午後5時までにレポートを出さなければなりません。」—「までに」biểu thị thời hạn chót; 出します (nhóm I) → 出さない → 出さなければなりません."
    }
  ],
  quiz: [
    {
      id: "jp17-q1",
      q: "Động từ nào dưới đây chia sang Thể ない bị SAI?",
      options: [
        "A. 払います → 払わない",
        "B. 来ます → きない",
        "C. 脱ぎます → 脱がない",
        "D. なくします → なくさない"
      ],
      correct: 1,
      explain: "「来ます (きます)」là động từ bất quy tắc Nhóm III, khi chuyển sang thể ない bắt buộc đổi thành「来ない (こない)」chứ không phải きない."
    },
    {
      id: "jp17-q2",
      q: "Chọn dạng Thể ない đúng của động từ「かえします (返します - trả lại)」:",
      options: ["A. かえしない", "B. かえらない", "C. かえさない", "D. かえわらない"],
      correct: 2,
      explain: "「返します」là động từ Nhóm I có đuôi「し」trước ます; chuyển cột い → あ thì「し」đổi thành「さ」→「返さない (かえさない)」."
    },
    {
      id: "jp17-q3",
      q: "Điền vào chỗ trống:「ここは禁煙ですから、たばこを（　）ください。」",
      options: ["A. 吸わないで", "B. 吸いないで", "C. 吸わなくて", "D. 吸わなければ"],
      correct: 0,
      explain: "「吸います」chia sang thể ない là「吸わない」(い → わ). Mẫu câu nhắc nhở 'Xin đừng hút thuốc' là「たばこを吸わないでください」."
    },
    {
      id: "jp17-q4",
      q: "Chọn câu trả lời tự nhiên nhất cho câu hỏi:「明日も来なければなりませんか。」",
      options: [
        "A. いいえ、来ないでください。",
        "B. いいえ、来なくてもいいです。",
        "C. いいえ、来なければなりません。",
        "D. いいえ、来てはいけません。"
      ],
      correct: 1,
      explain: "Câu hỏi 'Ngày mai cũng phải đến sao?' khi trả lời phủ định ('Không, không cần đến cũng được') phải dùng「いいえ、来なくてもいいです」."
    },
    {
      id: "jp17-q5",
      q: "Chọn trợ từ đúng:「来週の火曜日（　）図書館に本を返さなければなりません。」(Phải trả sách trước thứ Ba tuần sau.)",
      options: ["A. まで", "B. までに", "C. から", "D. ごろ"],
      correct: 1,
      explain: "Hành động trả sách diễn ra 1 lần và có hạn chót là thứ Ba tuần sau nên bắt buộc dùng「までに」(trước thời hạn), không dùng「まで」."
    },
    {
      id: "jp17-q6",
      q: "Khi muốn nhấn mạnh tân ngữ「資料 (tài liệu)」trong câu「資料を送らなくてもいいです」, ta viết lại như thế nào?",
      options: [
        "A. 資料が送らなくてもいいです。",
        "B. 資料を送らなくてもはいいです。",
        "C. 資料は送らなくてもいいです。",
        "D. 資料に送らなくてもいいです。"
      ],
      correct: 2,
      explain: "Theo mục ngữ pháp 5 Bài 17, khi đưa tân ngữ lên làm chủ đề nhấn mạnh, trợ từ「を」được thay thế bằng「は」→「資料は送らなくてもいいです」."
    },
    {
      id: "jp17-q7",
      q: "Từ vựng nào mang nghĩa 'làm thêm giờ / tăng ca'?",
      options: ["A. 出張します", "B. 残業します", "C. 準備します", "D. 心配します"],
      correct: 1,
      explain: "残業します (TÀN NGHIỆP) = làm thêm giờ; 出張します = đi công tác; 準備します = chuẩn bị; 心配します = lo lắng."
    },
    {
      id: "jp17-q8",
      q: "Chọn câu đúng ngữ pháp mang nghĩa: 'Vì ngày mai có bài kiểm tra nên bây giờ tôi phải học bài.'",
      options: [
        "A. 明日テストがありますから、今勉強しなければなりません。",
        "B. 明日テストがありますから、今勉強しなくてもいいです。",
        "C. 明日テストがありますから、今勉強しないでください。",
        "D. 明日テストがありますから、今勉強ないなければなりません。"
      ],
      correct: 0,
      explain: "勉強します → 勉強しない → bỏ い thêm ければなりません = 勉強しなければなりません (phải học bài)."
    },
    {
      id: "jp17-q9",
      q: "Cụm từ「のどが痛い (のどがいたい)」dùng để miêu tả triệu chứng nào?",
      options: ["A. Đau đầu", "B. Đau bụng", "C. Đau họng / đau cổ", "D. Đau răng"],
      correct: 2,
      explain: "「のど (喉)」là cổ họng,「痛い (いたい)」là đau →「のどが痛い」là bị đau họng."
    },
    {
      id: "jp17-q10",
      q: "Trong mục Văn hóa Bài 17 (Tàu điện Nhật Bản - 電車), loại tàu nào dừng tại TẤT CẢ các nhà ga trên tuyến?",
      options: [
        "A. 新幹線 (しんかんせん)",
        "B. 特急 (とっきゅう)",
        "C. 各停 (かくてい)",
        "D. 地下鉄 (ちかてつ)"
      ],
      correct: 2,
      explain: "各停 (CÁC ĐÌNH - viết tắt của 各駅停車) là tàu thường dừng ở tất cả các ga; 特急 là tàu tốc hành đặc biệt; 新幹線 là tàu siêu tốc."
    }
  ]
});

window.registerJpLesson({
  lesson: 18,
  phaseId: "jp_p4",
  title: "Bài 18: Du lịch theo nhóm và cá nhân (Thể từ điển & Khả năng)",
  summary: "Thành thạo cách chia Động từ sang Thể nguyên dạng/Thể từ điển (Vる); diễn tả năng lực và khả năng bằng N/Vることができます, nói về sở thích (趣味は Vることです), mệnh đề thời gian 'Trước khi' (～まえに) cùng hai phó từ cực hay gặp なかなか và ぜひ.",
  videos: [
    "Bản sao của 1 Kanji.mp4_2.mp4",
    "Bản sao của 2 Từ vựng.mp4_2_2.mp4",
    "Bản sao của 3 Ngữ pháp.mp4_2.mp4",
    "Bản sao của 4  Nâng cao Mina bài 18.MP4_2.mp4",
    "Bản sao của 5 Hội thoại.mp4_2_2.mp4",
    "Bản sao của 6  Nghe hiểu.mp4"
  ],
  vocab: [
    { id: "jp18-v1", kana: "できます", kanji: "出来ます", romaji: "dekimasu", hanViet: "XUẤT LAI", meaning: "Có thể, làm được", group: "Động từ nhóm II" },
    { id: "jp18-v2", kana: "あらいます", kanji: "洗います", romaji: "araimasu", hanViet: "TẨY", meaning: "Rửa (tay, xe, bát...)", group: "Động từ nhóm I" },
    { id: "jp18-v3", kana: "ひきます", kanji: "弾きます", romaji: "hikimasu", hanViet: "ĐÀN", meaning: "Chơi nhạc cụ dây/phím (piano, guitar)", group: "Động từ nhóm I" },
    { id: "jp18-v4", kana: "うたいます", kanji: "歌います", romaji: "utaimasu", hanViet: "CA", meaning: "Hát", group: "Động từ nhóm I" },
    { id: "jp18-v5", kana: "あつめます", kanji: "集めます", romaji: "atsumemasu", hanViet: "TẬP", meaning: "Sưu tầm, tập hợp", group: "Động từ nhóm II" },
    { id: "jp18-v6", kana: "すてます", kanji: "捨てます", romaji: "sutemasu", hanViet: "XẢ", meaning: "Vứt, bỏ đi", group: "Động từ nhóm II" },
    { id: "jp18-v7", kana: "かえます", kanji: "換えます", romaji: "kaemasu", hanViet: "HOÁN", meaning: "Đổi (tiền, vật tương đương)", group: "Động từ nhóm II" },
    { id: "jp18-v8", kana: "とります", kanji: "取ります", romaji: "torimasu", hanViet: "THỦ", meaning: "Lấy, xin (visa), thêm (tuổi)", group: "Động từ nhóm I" },
    { id: "jp18-v9", kana: "しらべます", kanji: "調べます", romaji: "shirabemasu", hanViet: "ĐIỀU", meaning: "Tìm hiểu, tra cứu, điều tra", group: "Động từ nhóm II" },
    { id: "jp18-v10", kana: "うんてんします", kanji: "運転します", romaji: "unten shimasu", hanViet: "VẬN CHUYỂN", meaning: "Lái xe", group: "Động từ nhóm III" },
    { id: "jp18-v11", kana: "よやくします", kanji: "予約します", romaji: "yoyaku shimasu", hanViet: "DỰ ƯỚC", meaning: "Đặt chỗ, đặt trước", group: "Động từ nhóm III" },
    { id: "jp18-v12", kana: "けんがくします", kanji: "見学します", romaji: "kengaku shimasu", hanViet: "KIẾN HỌC", meaning: "Tham quan với mục đích học tập", group: "Động từ nhóm III" },
    { id: "jp18-v13", kana: "ピアノ", kanji: "—", romaji: "piano", hanViet: "—", meaning: "Đàn Piano", group: "Danh từ" },
    { id: "jp18-v14", kana: "げんきん", kanji: "現金", romaji: "genkin", hanViet: "HIỆN KIM", meaning: "Tiền mặt", group: "Danh từ" },
    { id: "jp18-v15", kana: "しゅみ", kanji: "趣味", romaji: "shumi", hanViet: "THÚ VỊ", meaning: "Sở thích, thú vui", group: "Danh từ" },
    { id: "jp18-v16", kana: "にっき", kanji: "日記", romaji: "nikki", hanViet: "NHẬT KÝ", meaning: "Nhật ký", group: "Danh từ" },
    { id: "jp18-v17", kana: "しゃちょう", kanji: "社長", romaji: "shachou", hanViet: "XÃ TRƯỞNG", meaning: "Giám đốc công ty", group: "Danh từ" },
    { id: "jp18-v18", kana: "たいしかん", kanji: "大使館", romaji: "taishikan", hanViet: "ĐẠI SỨ QUÁN", meaning: "Đại sứ quán", group: "Danh từ" },
    { id: "jp18-v19", kana: "ぶっか", kanji: "物価", romaji: "bukka", hanViet: "VẬT GIÁ", meaning: "Giá cả, mức giá sinh hoạt", group: "Danh từ" },
    { id: "jp18-v20", kana: "ぞう", kanji: "像 / 象", romaji: "zou", hanViet: "TƯỢNG", meaning: "Bức tượng / Con voi", group: "Danh từ" },
    { id: "jp18-v21", kana: "とり", kanji: "鳥", romaji: "tori", hanViet: "ĐIỂU", meaning: "Con chim", group: "Danh từ" },
    { id: "jp18-v22", kana: "うた", kanji: "歌", romaji: "uta", hanViet: "CA", meaning: "Bài hát", group: "Danh từ" },
    { id: "jp18-v23", kana: "こくさい～", kanji: "国際～", romaji: "kokusai~", hanViet: "QUỐC TẾ", meaning: "~ Quốc tế", group: "Tiền tố" },
    { id: "jp18-v24", kana: "なかなか", kanji: "—", romaji: "nakanaka", hanViet: "—", meaning: "Mãi mà không ~ (đi với phủ định) / Khá là, rất (đi với khẳng định)", group: "Phó từ" },
    { id: "jp18-v25", kana: "ぜひ", kanji: "是非", romaji: "zehi", hanViet: "THỊ PHI", meaning: "Nhất định, rất (nhấn mạnh mong muốn/lời mời)", group: "Phó từ" },
    { id: "jp18-v26", kana: "へえ", kanji: "—", romaji: "hee", hanViet: "—", meaning: "Thế à! (biểu thị sự ngạc nhiên, quan tâm)", group: "Thán từ" },
    { id: "jp18-v27", kana: "それはおもしろいですね", kanji: "それは面白いですね", romaji: "sore wa omoshiroi desu ne", hanViet: "DIỆN BẠCH", meaning: "Hay thật nhỉ! / Thú vị thật đấy!", group: "Giao tiếp" },
    { id: "jp18-v28", kana: "とうきょうタワー", kanji: "東京タワー", romaji: "Toukyou Tawaa", hanViet: "ĐÔNG KINH", meaning: "Tháp Tokyo (cao 332,9m)", group: "Văn hóa - Du lịch" },
    { id: "jp18-v29", kana: "しぶや", kanji: "渋谷", romaji: "Shibuya", hanViet: "SÁP CỐC", meaning: "Khu mua sắm Shibuya (Tokyo)", group: "Văn hóa - Du lịch" },
    { id: "jp18-v30", kana: "しんじゅく", kanji: "新宿", romaji: "Shinjuku", hanViet: "TÂN TÚC", meaning: "Khu thương mại & giải trí Shinjuku (Tokyo)", group: "Văn hóa - Du lịch" },
    { id: "jp18-v31", kana: "おおさかじょう", kanji: "大阪城", romaji: "Oosaka-jou", hanViet: "ĐẠI BẢN THÀNH", meaning: "Lâu đài Osaka", group: "Văn hóa - Du lịch" },
    { id: "jp18-v32", kana: "きょうと", kanji: "京都", romaji: "Kyouto", hanViet: "KINH ĐÔ", meaning: "Cố đô Kyoto", group: "Văn hóa - Du lịch" },
    { id: "jp18-v33", kana: "きんかくじ", kanji: "金閣寺", romaji: "Kinkaku-ji", hanViet: "KIM CÁC TỰ", meaning: "Chùa Vàng Kinkaku-ji (Kyoto)", group: "Văn hóa - Du lịch" },
    { id: "jp18-v34", kana: "ちくりん", kanji: "竹林", romaji: "chikurin", hanViet: "TRÚC LÂM", meaning: "Rừng trúc (Arashiyama, Kyoto)", group: "Văn hóa - Du lịch" }
  ],
  grammar: [
    {
      id: "jp18-g1",
      pattern: "Thể nguyên dạng / Thể từ điển (辞書形 — Vる)",
      title: "1. Quy tắc chia Động từ sang Thể nguyên dạng (Vる)",
      explain: "Thể từ điển là dạng gốc của động từ dùng để tra từ điển, giao tiếp thân mật ở thì hiện tại/tương lai và làm định ngữ trước「こと」「まえに」.",
      notes: [
        "Nhóm I: Đổi âm cuối trước ます từ cột「い」sang cột「う」(買います → 買う, 書きます → 書く, 弾きます → 弾く, 読みます → 読む, 話します → 話す, 立ちます → 立つ).",
        "Nhóm II: Bỏ「ます」thêm「る」(食べます → 食べる, 調べます → 調べる, 捨てます → 捨てる, 見ます → 見る).",
        "Nhóm III: します → する (運転します → 運転する); 来ます (きます) → 来る (くる)."
      ],
      examples: [
        {
          jp: "歌います → 歌う ／ 借ります → 借りる ／ 予約します → 予約する",
          reading: "うたいます → うたう ／ かります → かりる ／ よやくします → よやくする",
          romaji: "utaimasu -> utau / karimasu -> kariru / yoyaku shimasu -> yoyaku suru",
          vi: "Ví dụ chia Thể nguyên dạng cho cả 3 nhóm động từ."
        }
      ]
    },
    {
      id: "jp18-g2",
      pattern: "N / Vること が できます",
      title: "2. Diễn tả khả năng hoặc điều kiện cho phép (Có thể làm gì)",
      explain: "Thêm「こと」sau Vる để danh từ hóa cụm động từ, rồi đi với「ができます」để diễn tả: (1) Năng lực cá nhân (biết bơi, biết đàn, đọc được Kanji) hoặc (2) Khả năng theo quy định/điều kiện tại một nơi (có thể thanh toán thẻ, có thể xin visa ở Đại sứ quán).",
      notes: [
        "Nếu là Danh từ chỉ kỹ năng/hành động (日本語, 漢字, 運転, ダンス, スキー, 料理...) thì nối trực tiếp「N ができます」.",
        "Có thể thêm các phó từ chỉ mức độ như よく, だいたい, 少し, ちょっと, あまり～できません, 全然～できません."
      ],
      examples: [
        {
          jp: "ナムさんはピアノを弾くことができます。",
          reading: "ナムさんはピアノをひくことができます。",
          romaji: "Namu-san wa piano o hiku koto ga dekimasu.",
          vi: "Bạn Nam có thể chơi đàn piano."
        },
        {
          jp: "カードでお金を払うことができますか。― はい、できます。",
          reading: "カードでおかねをはらうことができますか。― はい、できます。",
          romaji: "Kaado de okane o harau koto ga dekimasu ka. - Hai, dekimasu.",
          vi: "Có thể thanh toán tiền bằng thẻ được không ạ? — Vâng, được ạ."
        },
        {
          jp: "私は車の運転ができますが、ダンスはできません。",
          reading: "わたしはくるまのうんてんができますが、ダンスはできません。",
          romaji: "Watashi wa kuruma no unten ga dekimasu ga, dansu wa dekimasen.",
          vi: "Tôi biết lái xe ô tô nhưng không biết khiêu vũ."
        }
      ]
    },
    {
      id: "jp18-g3",
      pattern: "（私の）趣味は N / Vること です",
      title: "3. Giới thiệu sở thích (Sở thích của tôi là...)",
      explain: "Khi sở thích là một danh từ ngắn (音楽, スポーツ) thì đặt trực tiếp trước です. Khi sở thích là một hành động cụ thể (nghe nhạc, đọc sách, nấu ăn...) thì bắt buộc phải danh từ hóa động từ bằng「Vること」.",
      notes: [
        "Tuyệt đối KHÔNG nói「趣味は本を読みますです」mà phải dùng「趣味は本を読むことです」."
      ],
      examples: [
        {
          jp: "趣味は何ですか。― 私の趣味は本を読むことです。",
          reading: "しゅみはなんですか。― わたしのしゅみはほんをよむことです。",
          romaji: "Shumi wa nan desu ka. - Watashi no shumi wa hon o yomu koto desu.",
          vi: "Sở thích của bạn là gì? — Sở thích của tôi là đọc sách."
        },
        {
          jp: "母の趣味は料理を作ることです。",
          reading: "ははのしゅみはりょうりをつくることです。",
          romaji: "Haha no shumi wa ryouri o tsukuru koto desu.",
          vi: "Sở thích của mẹ tôi là nấu ăn."
        }
      ]
    },
    {
      id: "jp18-g4",
      pattern: "V1る / Nの / Khoảng thời gian + まえに、V2",
      title: "4. Trước khi làm V1, thì làm V2 / Cách đây bao lâu",
      explain: "Biểu thị hành động V2 diễn ra trước hành động V1 hoặc trước sự kiện N; khi đi sau lượng từ chỉ khoảng thời gian (30分, 2時間, 3年) thì mang nghĩa 'cách đây ~'.",
      notes: [
        "Động từ đứng trước「まえに」LUÔN LUÔN ở dạng Vる bất kể cả câu ở quá khứ hay tương lai (ví dụ: 昨日寝るまえに、本を読みました — tối qua trước khi ngủ tôi đã đọc sách).",
        "Danh từ phải có「の」: 食事のまえに (trước bữa ăn). Lượng từ thời gian KHÔNG có「の」: ２時間まえに (cách đây 2 tiếng)."
      ],
      examples: [
        {
          jp: "毎晩、寝る前に、音楽を聴いています。",
          reading: "まいばん、ねるまえに、おんがくをきいています。",
          romaji: "Maiban, neru mae ni, ongaku o kiite imasu.",
          vi: "Mỗi tối trước khi đi ngủ, tôi đều nghe nhạc."
        },
        {
          jp: "食事の前に、手を洗ってください。",
          reading: "しょくじのまえに、てをあらってください。",
          romaji: "Shokuji no mae ni, te o aratte kudasai.",
          vi: "Trước bữa ăn, hãy rửa tay nhé."
        },
        {
          jp: "先生は３０分前に出かけました。",
          reading: "せんせいはさんじゅっぷんまえにでかけました。",
          romaji: "Sensei wa sanjuppun mae ni dekakemashita.",
          vi: "Thầy giáo đã ra ngoài cách đây 30 phút."
        }
      ]
    },
    {
      id: "jp18-g5",
      pattern: "なかなか + Thể phủ định (／ Khẳng định)",
      title: "5. Phó từ なかなか (Mãi mà không ~ / Khá là ~)",
      explain: "Trong chương trình N5,「なかなか」chủ yếu đi kèm vị ngữ phủ định để diễn tả việc gì đó khó đạt được như kỳ vọng ('mãi mà không...', 'khó mà...'). Ngoài ra trong giao tiếp khẳng định, なかなか + Tính từ mang nghĩa 'khá là / rất'.",
      notes: [
        "Ví dụ đi với phủ định: バスがなかなか来ません (Xe buýt mãi chẳng thấy đến). Đi với khẳng định: なかなか美味しい (Khá là ngon đấy)."
      ],
      examples: [
        {
          jp: "忙しいですから、なかなか休むことができません。",
          reading: "いそがしいですから、なかなかやすむことができません。",
          romaji: "Isogashii desu kara, nakanaka yasumu koto ga dekimasen.",
          vi: "Vì bận rộn nên tôi khó mà nghỉ ngơi được."
        }
      ]
    },
    {
      id: "jp18-g6",
      pattern: "ぜひ + Vたいです / Vてください",
      title: "6. Phó từ ぜひ (Nhất định hãy ~ / Rất muốn ~)",
      explain: "Đi kèm các mẫu câu chỉ nguyện vọng (～たいです) hoặc lời mời, lời khuyên nhiệt thành (～てください) để nhấn mạnh mong muốn của người nói.",
      notes: [
        "Không dùng「ぜひ」cho các câu trần thuật thông thường không chứa mong muốn hay lời mời gọi."
      ],
      examples: [
        {
          jp: "ぜひ日本へ旅行したいです。",
          reading: "ぜひにほんへりょこうしたいです。",
          romaji: "Zehi Nihon e ryokou shitai desu.",
          vi: "Tôi nhất định rất muốn đi du lịch Nhật Bản."
        },
        {
          jp: "ぜひ私のうちに来てください。",
          reading: "ぜひわたしのうちにきてください。",
          romaji: "Zehi watashi no uchi ni kite kudasai.",
          vi: "Nhất định hãy ghé chơi nhà tôi nhé!"
        }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại thực tế Bài 18: Lên kế hoạch du lịch tự túc Kyoto & Osaka",
    contextVi: "Hùng chia sẻ sở thích chụp ảnh và kế hoạch tự đặt khách sạn đi du lịch cá nhân tại Nhật Bản cùng người bạn Nhật Tanaka.",
    lines: [
      {
        speaker: "田中",
        jp: "フンさんの趣味は何ですか。",
        reading: "フンさんのしゅみはなんですか。",
        romaji: "Fun-san no shumi wa nan desu ka.",
        vi: "Sở thích của Hùng là gì vậy?"
      },
      {
        speaker: "フン",
        jp: "私の趣味は一人で旅行して、古いお寺の写真を撮ることです。",
        reading: "わたしのしゅみはひとりでりょこうして、ふるいおてらのしゃしんをとることです。",
        romaji: "Watashi no shumi wa hitori de ryokou shite, furui otera no shashin o toru koto desu.",
        vi: "Sở thích của mình là đi du lịch một mình và chụp ảnh những ngôi chùa cổ."
      },
      {
        speaker: "田中",
        jp: "へえ、それは面白いですね。日本語でホテルを予約することができますか。",
        reading: "へえ、それはおもしろいですね。にほんごでホテルをよやくすることができますか。",
        romaji: "Hee, sore wa omoshiroi desu ne. Nihongo de hoteru o yoyaku suru koto ga dekimasu ka.",
        vi: "Ồ, thú vị thật đấy! Bạn có thể tự đặt khách sạn bằng tiếng Nhật được không?"
      },
      {
        speaker: "フン",
        jp: "はい、インターネットで予約することができます。でも、難しい漢字はなかなか読むことができません。",
        reading: "はい、インターネットでよやくすることができます。でも、むずかしいかんじはなかなかよむことができません。",
        romaji: "Hai, intaanetto de yoyaku suru koto ga dekimasu. Demo, muzukashii kanji wa nakanaka yomu koto ga dekimasen.",
        vi: "Vâng, mình có thể đặt qua Internet được. Nhưng chữ Hán khó thì mãi mình vẫn chưa đọc tốt được."
      },
      {
        speaker: "田中",
        jp: "旅行の前に、携帯で物価や電車の時間を調べたほうがいいですよ。京都へ行ったら、ぜひ金閣寺と竹林を見てください。",
        reading: "りょこうのまえに、けいたいでぶっかやでんしゃのじかんをしらべたほうがいいですよ。きょうとへいったら、ぜひきんかくじとちくりんをみてください。",
        romaji: "Ryokou no mae ni, keitai de bukka ya densha no jikan o shirabeta hou ga ii desu yo. Kyouto e ittara, zehi Kinkaku-ji to chikurin o mite kudasai.",
        vi: "Trước chuyến đi bạn nên tra giá cả và giờ tàu trên điện thoại nhé. Đến Kyoto thì nhất định hãy ngắm Chùa Vàng và Rừng trúc đấy!"
      },
      {
        speaker: "フン",
        jp: "はい、ぜひ行きたいです！ありがとうございます。",
        reading: "はい、ぜひいきたいです！ありがとうございます。",
        romaji: "Hai, zehi ikitai desu! Arigatou gozaimasu.",
        vi: "Vâng, nhất định mình rất muốn đi! Cảm ơn bạn nhiều."
      }
    ]
  },
  drills: [
    {
      id: "jp18-d1",
      viPrompt: "Hãy tra giá cả trên điện thoại. (物価)",
      hint: "Phương tiện 携帯で + tân ngữ 物価を + động từ 調べます chia sang Vてください.",
      jpAnswer: "携帯で物価を調べてください。",
      readingAnswer: "けいたいでぶっかをしらべてください。",
      romajiAnswer: "Keitai de bukka o shirabete kudasai.",
      acceptedAnswers: [
        "携帯で物価を調べてください。",
        "携帯で物価を調べてください",
        "けいたいでぶっかをしらべてください。",
        "けいたいでぶっかをしらべてください"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「携帯で物価を調べてください。」— Tra cứu bằng điện thoại dùng trợ từ phương tiện「で」."
    },
    {
      id: "jp18-d2",
      viPrompt: "Có thể lấy được visa ở Đại sứ quán. (大使館)",
      hint: "Địa điểm xảy ra hành động 大使館で + ビザを取ることができます.",
      jpAnswer: "大使館でビザを取ることができます。",
      readingAnswer: "たいしかんでビザをとることができます。",
      romajiAnswer: "Taishikan de biza o toru koto ga dekimasu.",
      acceptedAnswers: [
        "大使館でビザを取ることができます。",
        "大使館でビザを取ることができます",
        "たいしかんでビザをとることができます。",
        "たいしかんでビザをとることができます"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「大使館でビザを取ることができます。」— 取ります (nhóm I) chuyển sang thể từ điển là 取る + ことができます."
    },
    {
      id: "jp18-d3",
      viPrompt: "Mãi mà xe bus không đến. (なかなか)",
      hint: "Dùng phó từ なかなか kết hợp với thể phủ định 来ません.",
      jpAnswer: "バスはなかなか来ません。",
      readingAnswer: "バスはなかなかきません。",
      romajiAnswer: "Basu wa nakanaka kimasen.",
      acceptedAnswers: [
        "バスはなかなか来ません。",
        "バスはなかなか来ません",
        "バスがなかなか来ません。",
        "バスがなかなか来ません",
        "バスはなかなかきません。",
        "バスがなかなかきません。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「バスはなかなか来ません。」—「なかなか + Phủ định」diễn tả sự sốt ruột khi việc gì mãi không xảy ra."
    },
    {
      id: "jp18-d4",
      viPrompt: "Sau khi đến Nhật, nhất định phải leo núi Phú Sĩ nhé! (ぜひ)",
      hint: "Kết hợp mẫu V1てから (Bài 16) với ぜひ + 富士山に登ってください.",
      jpAnswer: "日本へ行ってから、ぜひ富士山に登ってください。",
      readingAnswer: "にほんへいってから、ぜひふじさんにのぼってください。",
      romajiAnswer: "Nihon e itte kara, zehi Fujisan ni nobotte kudasai.",
      acceptedAnswers: [
        "日本へ行ってから、ぜひ富士山に登ってください。",
        "日本へ行ってから、ぜひ富士山に登ってください",
        "日本に行ってから、ぜひ富士山に登ってください。",
        "日本へ来てから、ぜひ富士山に登ってください。",
        "にほんへいってから、ぜひふじさんにのぼってください。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「日本へ行ってから、ぜひ富士山に登ってください。」— Leo núi dùng trợ từ đích「に」(富士山に登ります)."
    },
    {
      id: "jp18-d5",
      viPrompt: "2 tiếng trước cô ấy đã gặp người yêu ở công viên. (２時間前に)",
      hint: "Lượng từ thời gian + 前に (không có の), gặp ai ở đâu: 公園で恋人に会いました.",
      jpAnswer: "２時間前に彼女は公園で恋人に会いました。",
      readingAnswer: "にじかんまえにかのじょはこうえんでこいびとにあいました。",
      romajiAnswer: "Ni-jikan mae ni kanojo wa kouen de koibito ni aimashita.",
      acceptedAnswers: [
        "２時間前に彼女は公園で恋人に会いました。",
        "2時間前に彼女は公園で恋人に会いました。",
        "２時間前に彼女は公園で恋人に会いました",
        "彼女は２時間前に公園で恋人に会いました。",
        "彼女は2時間前に公園で恋人に会いました。",
        "にじかんまえにかのじょはこうえんでこいびとにあいました。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「２時間前に彼女は公園で恋人に会いました。」— Khoảng thời gian「２時間」gắn trực tiếp với「前に」không cần の."
    }
  ],
  quiz: [
    {
      id: "jp18-q1",
      q: "Động từ nào dưới đây chia sang Thể nguyên dạng (辞書形) ĐÚNG?",
      options: [
        "A. 弾きます → 弾く (ひく)",
        "B. 調べます → 調べる (しらびる)",
        "C. 来ます → 来る (きる)",
        "D. 歌います → 歌る (うたる)"
      ],
      correct: 0,
      explain: "弾きます (nhóm I) đổi き → く thành 弾く (ひく). Các câu khác sai: 調べます → 調べる (しらべる), 来ます → 来る (くる), 歌います → 歌う (うたう)."
    },
    {
      id: "jp18-q2",
      q: "Chọn câu đúng ngữ pháp để nói: 'Tôi có thể bơi 100 mét.'",
      options: [
        "A. 私は１００メートル泳ぎますことができます。",
        "B. 私は１００メートル泳ぐことができます。",
        "C. 私は１００メートル泳いでことができます。",
        "D. 私は１００メートル泳ぐができます。"
      ],
      correct: 1,
      explain: "Mẫu câu khả năng với động từ bắt buộc dùng「Vること ができます」: 泳ぎます → 泳ぐことができます."
    },
    {
      id: "jp18-q3",
      q: "Điền vào chỗ trống:「昨日の晩、（　）まえに、日記を書きました。」",
      options: ["A. 寝た", "B. 寝て", "C. 寝る", "D. 寝ます"],
      correct: 2,
      explain: "Dù vế chính「日記を書きました」ở quá khứ, động từ đứng trước「まえに」vẫn LUÔN LUÔN giữ nguyên ở Thể từ điển「寝るまえに」."
    },
    {
      id: "jp18-q4",
      q: "Trong các cụm dùng với「まえに」dưới đây, cụm nào bị SAI ngữ pháp?",
      options: [
        "A. 食事のまえに",
        "B. ３０分のまえに",
        "C. 学校へ行くまえに",
        "D. 会議のまえに"
      ],
      correct: 1,
      explain: "Lượng từ chỉ khoảng thời gian (３０分, ２時間, ３年...) gắn trực tiếp với「まえに」→「３０分まえに」(cách đây 30 phút), không dùng trợ từ の."
    },
    {
      id: "jp18-q5",
      q: "Chọn câu trả lời ĐÚNG cho câu hỏi:「あなたの趣味は何ですか。」",
      options: [
        "A. 古い切手を集めるです。",
        "B. 古い切手を集めますことです。",
        "C. 古い切手を集めることです。",
        "D. 古い切手を集めてことです。"
      ],
      correct: 2,
      explain: "Khi giới thiệu sở thích là một hành động, phải danh từ hóa động từ ở thể từ điển bằng「こと」: 趣味は Vること です."
    },
    {
      id: "jp18-q6",
      q: "Chọn vế kết thúc phù hợp với phó từ「なかなか」:「３０分前からバスを待っていますが、なかなか（　）。」",
      options: ["A. 来ますね", "B. 来ましたね", "C. 来ませんね", "D. 来てください"],
      correct: 2,
      explain: "「なかなか + Phủ định」diễn tả việc gì đó chờ mãi mà không xảy ra: なかなか来ませんね (mãi mà chẳng đến nhỉ)."
    },
    {
      id: "jp18-q7",
      q: "Phó từ「ぜひ」phù hợp nhất để điền vào câu nào dưới đây?",
      options: [
        "A. 毎日（　）７時に起きます。",
        "B. ハノイへ来たら、（　）私のうちへ遊びに来てください。",
        "C. 昨日の映画は（　）つまらなかったです。",
        "D. 日本語が（　）わかりません。"
      ],
      correct: 1,
      explain: "「ぜひ」đi với lời mời tha thiết (～てください) hoặc mong muốn (～たいです) để nhấn mạnh: 'Nhất định hãy ghé nhà tôi chơi nhé!'."
    },
    {
      id: "jp18-q8",
      q: "Động từ nào được dùng cho hành động 'chơi đàn piano / guitar'?",
      options: ["A. 歌います", "B. 洗います", "C. 弾きます", "D. 捨てます"],
      correct: 2,
      explain: "「ピアノ／ギターを弾きます (ひきます)」là chơi nhạc cụ dây hoặc phím."
    },
    {
      id: "jp18-q9",
      q: "Danh từ「見学します (けんがくします)」có nghĩa chính xác là gì?",
      options: [
        "A. Đi nghỉ dưỡng ở biển",
        "B. Tham quan thực tế với mục đích học tập (nhà máy, bảo tàng...)",
        "C. Đặt chỗ khách sạn trước",
        "D. Điều tra giá cả thị trường"
      ],
      correct: 1,
      explain: "見学 (KIẾN HỌC = nhìn để học hỏi) là đi tham quan kiến tập tại nhà máy, trường học, viện bảo tàng..."
    },
    {
      id: "jp18-q10",
      q: "Theo mục Văn hóa Bài 18 (Du lịch Nhật Bản), hai địa danh nổi tiếng「金閣寺 (Chùa Vàng)」và「竹林 (Rừng trúc)」nằm ở thành phố nào?",
      options: [
        "A. 東京 (Tokyo)",
        "B. 大阪 (Osaka)",
        "C. 京都 (Kyoto)",
        "D. 神戸 (Kobe)"
      ],
      correct: 2,
      explain: "Cố đô 京都 (Kyoto) nổi tiếng với biểu tượng cổ kính như 金閣寺 (Chùa Vàng Kinkaku-ji) và 竹林 (Rừng trúc)."
    }
  ]
});

window.registerJpLesson({
  lesson: 19,
  phaseId: "jp_p4",
  title: "Bài 19: Môn đấu vật Sumo (Động từ Thể た & Kinh nghiệm)",
  summary: "Làm chủ cách chia Động từ Thể た (タ形) từ quy tắc Thể て; diễn tả trải nghiệm trong đời (Vたことがあります), liệt kê hành động đại diện không theo thứ tự (V1たり、V2たりします) và diễn tả sự thay đổi trạng thái (～くなります / ～になります).",
  videos: [
    "Bản sao của 2 Từ vựng.mp4_2.mp4",
    "Bản sao của 3 Ngữ pháp.mp4_2_2.mp4",
    "Bản sao của 4 Nâng cao Mina bài 19.MP4_2.mp4",
    "Bản sao của 5 Hội thoại.mp4_2.mp4",
    "Bản sao của 6 Nghe hiểu.mp4_2.mp4",
    "Bản sao của 7 Đọc hiểu.mp4_2.mp4"
  ],
  vocab: [
    { id: "jp19-v1", kana: "のぼります", kanji: "登ります", romaji: "noborimasu", hanViet: "ĐĂNG", meaning: "Leo, trèo (núi) [山に登ります]", group: "Động từ nhóm I" },
    { id: "jp19-v2", kana: "とまります", kanji: "泊まります", romaji: "tomarimasu", hanViet: "BẠC", meaning: "Trọ, nghỉ lại [ホテルに泊まります]", group: "Động từ nhóm I" },
    { id: "jp19-v3", kana: "そうじします", kanji: "掃除します", romaji: "souji shimasu", hanViet: "TẢO TRỪ", meaning: "Dọn vệ sinh, quét dọn", group: "Động từ nhóm III" },
    { id: "jp19-v4", kana: "せんたくします", kanji: "洗濯します", romaji: "sentaku shimasu", hanViet: "TẨY TRẠC", meaning: "Giặt giũ quần áo", group: "Động từ nhóm III" },
    { id: "jp19-v5", kana: "れんしゅうします", kanji: "練習します", romaji: "renshuu shimasu", hanViet: "LUYỆN TẬP", meaning: "Luyện tập, thực hành", group: "Động từ nhóm III" },
    { id: "jp19-v6", kana: "なります", kanji: "成ります", romaji: "narimasu", hanViet: "THÀNH", meaning: "Trở thành, trở nên", group: "Động từ nhóm I" },
    { id: "jp19-v7", kana: "ねむい", kanji: "眠い", romaji: "nemui", hanViet: "MIÊN", meaning: "Buồn ngủ", group: "Tính từ -い" },
    { id: "jp19-v8", kana: "むり", kanji: "無理", romaji: "muri", hanViet: "VÔ LÝ", meaning: "Quá sức, không thể, vô lý", group: "Tính từ -な" },
    { id: "jp19-v9", kana: "ちょうし", kanji: "調子", romaji: "choushi", hanViet: "ĐIỀU TỬ", meaning: "Tình trạng, trạng thái (sức khỏe, máy móc)", group: "Danh từ" },
    { id: "jp19-v10", kana: "おちゃ", kanji: "お茶", romaji: "ocha", hanViet: "TRÀ", meaning: "Trà, trà đạo", group: "Danh từ" },
    { id: "jp19-v11", kana: "すもう", kanji: "相撲", romaji: "sumou", hanViet: "TƯƠNG PHỐC", meaning: "Môn đấu vật Sumo Nhật Bản", group: "Danh từ" },
    { id: "jp19-v12", kana: "ゴルフ", kanji: "—", romaji: "gorufu", hanViet: "—", meaning: "Môn đánh gôn (Golf)", group: "Danh từ" },
    { id: "jp19-v13", kana: "きもの", kanji: "着物", romaji: "kimono", hanViet: "TRƯỚC VẬT", meaning: "Trang phục truyền thống Kimono", group: "Danh từ" },
    { id: "jp19-v14", kana: "うま", kanji: "馬", romaji: "uma", hanViet: "MÃ", meaning: "Con ngựa [馬に乗ります: cưỡi ngựa]", group: "Danh từ" },
    { id: "jp19-v15", kana: "ふじさん", kanji: "富士山", romaji: "Fujisan", hanViet: "PHÚ SĨ SƠN", meaning: "Núi Phú Sĩ", group: "Danh từ" },
    { id: "jp19-v16", kana: "はたち", kanji: "二十歳", romaji: "hatachi", hanViet: "NHỊ THẬP TUẾ", meaning: "20 tuổi", group: "Danh từ" },
    { id: "jp19-v17", kana: "かれし", kanji: "彼氏", romaji: "kareshi", hanViet: "BỈ THỊ", meaning: "Bạn trai", group: "Danh từ" },
    { id: "jp19-v18", kana: "デート", kanji: "—", romaji: "deeto", hanViet: "—", meaning: "Cuộc hẹn hò, hẹn hò", group: "Danh từ" },
    { id: "jp19-v19", kana: "キス", kanji: "—", romaji: "kisu", hanViet: "—", meaning: "Nụ hôn, hôn", group: "Danh từ" },
    { id: "jp19-v20", kana: "ダイエット", kanji: "—", romaji: "daietto", hanViet: "—", meaning: "Việc ăn kiêng, giảm cân", group: "Danh từ" },
    { id: "jp19-v21", kana: "いちど", kanji: "一度", romaji: "ichido", hanViet: "NHẤT ĐỘ", meaning: "Một lần", group: "Phó từ" },
    { id: "jp19-v22", kana: "いちども", kanji: "一度も", romaji: "ichidomo", hanViet: "NHẤT ĐỘ", meaning: "Chưa một lần nào (luôn đi với phủ định)", group: "Phó từ" },
    { id: "jp19-v23", kana: "だんだん", kanji: "段々", romaji: "dandan", hanViet: "ĐOẠN ĐOẠN", meaning: "Dần dần (biến đổi theo thời gian)", group: "Phó từ" },
    { id: "jp19-v24", kana: "もうすぐ", kanji: "—", romaji: "mousugu", hanViet: "—", meaning: "Sắp, chẳng bao lâu nữa", group: "Phó từ" },
    { id: "jp19-v25", kana: "そろそろ", kanji: "—", romaji: "sorosoro", hanViet: "—", meaning: "Sắp sửa, đã đến lúc ~", group: "Phó từ" },
    { id: "jp19-v26", kana: "おかげさまで", kanji: "お陰様で", romaji: "okagesama de", hanViet: "ÂM DẠNG", meaning: "Nhờ trời, nhờ phúc của bạn", group: "Giao tiếp" },
    { id: "jp19-v27", kana: "かんぱい", kanji: "乾杯", romaji: "kanpai", hanViet: "CAN BÔI", meaning: "Cạn ly!", group: "Giao tiếp" },
    { id: "jp19-v28", kana: "ちょうみりょう", kanji: "調味料", romaji: "choumiryou", hanViet: "ĐIỀU VỊ LIỆU", meaning: "Gia vị nấu ăn", group: "Văn hóa - Gia vị" },
    { id: "jp19-v29", kana: "さとう", kanji: "砂糖", romaji: "satou", hanViet: "SA ĐƯỜNG", meaning: "Đường", group: "Văn hóa - Gia vị" },
    { id: "jp19-v30", kana: "しお", kanji: "塩", romaji: "shio", hanViet: "DIÊM", meaning: "Muối", group: "Văn hóa - Gia vị" },
    { id: "jp19-v31", kana: "しょうゆ", kanji: "醤油", romaji: "shouyu", hanViet: "TƯƠNG DU", meaning: "Nước tương (xì dầu Nhật)", group: "Văn hóa - Gia vị" },
    { id: "jp19-v32", kana: "わさび", kanji: "山葵", romaji: "wasabi", hanViet: "SƠN QUỲ", meaning: "Mù tạt xanh Nhật Bản (Wasabi)", group: "Văn hóa - Gia vị" },
    { id: "jp19-v33", kana: "しょうが", kanji: "生姜", romaji: "shouga", hanViet: "SINH KHƯƠNG", meaning: "Gừng", group: "Văn hóa - Gia vị" }
  ],
  grammar: [
    {
      id: "jp19-g1",
      pattern: "Động từ Thể た (タ形)",
      title: "1. Quy tắc chia Động từ sang Thể た (= ました)",
      explain: "Thể た là dạng quá khứ ngắn của động từ (tương đương với Vました). Cách chia cực kỳ đơn giản: chia giống hệt Thể て (Bài 14), chỉ cần đổi「て → た」và「で → だ」!",
      notes: [
        "Nhóm I: い・ち・り → った (登ります → 登った); み・び・に → んだ (飲みます → 飲んだ); き → いた (書きます → 書いた, ngoại lệ 行きます → 行った); ぎ → いだ (泳ぎます → 泳いだ); し → した (話します → 話した).",
        "Nhóm II: Bỏ ます + た (食べます → 食べた, 見ます → 見た).",
        "Nhóm III: します → した (掃除します → 掃除した); 来ます (きます) → 来た (きた)."
      ],
      examples: [
        {
          jp: "書いて → 書いた ／ 飲んで → 飲んだ ／ 行って → 行った ／ 来て → 来た",
          reading: "かいて → かいた ／ のんで → のんだ ／ いって → いった ／ きて → きた",
          romaji: "kaite -> kaita / nonde -> nonda / itte -> itta / kite -> kita",
          vi: "Chỉ cần thay âm cuối て → た và で → だ là có ngay Thể た."
        }
      ]
    },
    {
      id: "jp19-g2",
      pattern: "Vたことが あります / ありません",
      title: "2. Diễn tả kinh nghiệm trong quá khứ (Đã từng / Chưa từng làm gì)",
      explain: "Dùng để nói về một trải nghiệm đã từng xảy ra ít nhất một lần trong đời tính đến thời điểm hiện tại.",
      notes: [
        "Khác hẳn với câu quá khứ đơn「Vました」(chỉ kể lại sự việc đã làm vào một mốc thời gian gần đây như hôm qua, tuần trước). Vì vậy KHÔNG dùng「きのう、すしを食べたことがあります」.",
        "Rất hay đi kèm số lần (一度: 1 lần, ３回: 3 lần) hoặc nhấn mạnh phủ định tuyệt đối「一度も Vたことがありません」(Chưa từng một lần nào)."
      ],
      examples: [
        {
          jp: "私はすしを食べたことがあります。",
          reading: "わたしはすしをたべたことがあります。",
          romaji: "Watashi wa sushi o tabeta koto ga arimasu.",
          vi: "Tôi đã từng ăn sushi."
        },
        {
          jp: "馬に乗ったことがありますか。― いいえ、一度もありません。",
          reading: "うまにのったことがありますか。― いいえ、いちどもありません。",
          romaji: "Uma ni notta koto ga arimasu ka. - Iie, ichidomo arimasen.",
          vi: "Bạn đã từng cưỡi ngựa bao giờ chưa? — Chưa, chưa một lần nào cả."
        }
      ]
    },
    {
      id: "jp19-g3",
      pattern: "V1たり、V2たり します / しました",
      title: "3. Liệt kê hành động tiêu biểu (Lúc thì..., lúc thì...)",
      explain: "Lấy Thể た của động từ cộng thêm「り」(Vたり), dùng để nêu ra 2–3 hành động đại diện trong nhiều việc mình làm (không quan tâm thứ tự trước sau, và hàm ý ngoài ra còn những hoạt động khác nữa).",
      notes: [
        "Bắt buộc phải có động từ「します」(hoặc しました / したいです / しています...) chốt ở cuối câu để quyết định thời của cả câu!",
        "So sánh với Bài 16:「V1て、V2て、V3ます」liệt kê ĐẦY ĐỦ theo đúng THỨ TỰ thời gian; còn「V1たり、V2たりします」chỉ rút ra vài hành động TIÊU BIỂU không cần thứ tự."
      ],
      examples: [
        {
          jp: "土曜日、日本語を勉強したり、映画を見たりしました。",
          reading: "どようび、にほんごをべんきょうしたり、えいがをみたりしました。",
          romaji: "Doyoubi, Nihongo o benkyou shitari, eiga o mitari shimashita.",
          vi: "Thứ Bảy tôi lúc thì học tiếng Nhật, lúc thì xem phim."
        },
        {
          jp: "毎晩私は本を読んだり、テレビを見たりしています。",
          reading: "まいばんわたしはほんをよんだり、テレビをみたりしています。",
          romaji: "Maiban watashi wa hon o yondari, terebi o mitari shite imasu.",
          vi: "Mỗi tối tôi thường đọc sách, xem tivi..."
        }
      ]
    },
    {
      id: "jp19-g4",
      pattern: "Aい (bỏ い + く) / Aな (bỏ な + に) / N + に なります",
      title: "4. Diễn tả sự biến đổi trạng thái (Trở nên, trở thành ~)",
      explain: "Diễn tả sự chuyển biến từ trạng thái này sang trạng thái khác của thời tiết, sức khỏe, năng lực, tuổi tác hay nghề nghiệp.",
      notes: [
        "Tính từ đuôi い: bỏ「い」+ くなります (寒い → 寒くなります, いい → よくなります).",
        "Tính từ đuôi な: bỏ「な」+ になります (元気な → 元気になります, 上手な → 上手になります, きれいな → きれいになります).",
        "Danh từ: + になります (社長になります: trở thành giám đốc, 二十歳になります: bước sang tuổi 20).",
        "Thường đi kèm phó từ「だんだん」(dần dần),「もうすぐ」(sắp),「もう」(đã ~ rồi)."
      ],
      examples: [
        {
          jp: "昨日は暑かったですが、今日は涼しくなりましたね。",
          reading: "きのうはあつかったですが、きょうはすずしくなりましたね。",
          romaji: "Kinou wa atsukatta desu ga, kyou wa suzushiku narimashita ne.",
          vi: "Hôm qua thì nóng nhưng hôm nay trời đã trở nên mát mẻ rồi nhỉ."
        },
        {
          jp: "マイさんはもう日本語が上手になりましたね。",
          reading: "マイさんはもうにほんごがじょうずになりましたね。",
          romaji: "Mai-san wa mou Nihongo ga jouzu ni narimashita ne.",
          vi: "Bạn Mai đã trở nên giỏi tiếng Nhật rồi nhỉ."
        }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại thực tế Bài 19: Trải nghiệm xem đấu vật Sumo và ẩm thực Nhật",
    contextVi: "Nam trò chuyện với cô giáo Yamada về những trải nghiệm văn hóa thú vị đầu tiên của mình tại Nhật Bản khi mùa thu đang dần chuyển lạnh.",
    lines: [
      {
        speaker: "山田先生",
        jp: "ナムさん、１０月になって、だんだん涼しくなりましたね。体の調子はどうですか。",
        reading: "ナムさん、じゅうがつになって、だんだんすずしくなりましたね。からだのちょうしはどうですか。",
        romaji: "Namu-san, juu-gatsu ni natte, dandan suzushiku narimashita ne. Karada no choushi wa dou desu ka.",
        vi: "Nam ơi, sang tháng 10 trời dần mát mẻ hơn rồi nhỉ. Tình trạng sức khỏe của em thế nào?"
      },
      {
        speaker: "ナム",
        jp: "おかげさまで、とても元気になりました。先週の日曜日、初めて相撲を見ました。",
        reading: "おかげさまで、とてもげんきになりました。せんしゅうのにちようび、はじめてすもうをみました。",
        romaji: "Okagesama de, totemo genki ni narimashita. Senshuu no nichiyoubi, hajimete sumou o mimashita.",
        vi: "Nhờ phúc của cô, em đã khỏe hẳn rồi ạ. Chủ nhật tuần trước lần đầu tiên em được xem đấu vật Sumo."
      },
      {
        speaker: "山田先生",
        jp: "へえ、いいですね！富士山にも登ったことがありますか。",
        reading: "へえ、いいですね！ふじさんにものぼったことがありますか。",
        romaji: "Hee, ii desu ne! Fujisan ni mo nobotta koto ga arimasu ka.",
        vi: "Ồ, tuyệt quá nhỉ! Em đã từng leo núi Phú Sĩ bao giờ chưa?"
      },
      {
        speaker: "ナム",
        jp: "いいえ、まだ一度も登ったことがありません。来年ぜひ登りたいです。",
        reading: "いいえ、まだいちどものぼったことがありません。らいねんぜひのぼりたいです。",
        romaji: "Iie, mada ichidomo nobotta koto ga arimasen. Rainen zehi noboritai desu.",
        vi: "Dạ chưa, em chưa từng leo lần nào cả. Sang năm nhất định em rất muốn leo ạ."
      },
      {
        speaker: "山田先生",
        jp: "休みの日はいつも何をしていますか。",
        reading: "やすみのひはいつもなにをしていますか。",
        romaji: "Yasumi no hi wa itsumo nani o shite imasu ka.",
        vi: "Ngày nghỉ em thường làm gì?"
      },
      {
        speaker: "ナム",
        jp: "部屋を掃除したり、洗濯したり、わさびや醤油を使って日本料理を作ったりしています。",
        reading: "へやをそうじしたり、せんたくしたり、わさびやしょうゆをつかってにほんりょうりをつくったりしています。",
        romaji: "Heya o souji shitari, sentaku shitari, wasabi ya shouyu o tsukatte Nihon ryouri o tsukuttari shite imasu.",
        vi: "Lúc thì em dọn phòng, giặt đồ, lúc thì dùng mù tạt wasabi và nước tương để tập nấu món Nhật ạ."
      }
    ]
  },
  drills: [
    {
      id: "jp19-d1",
      viPrompt: "Các bạn đã từng làm gì tại Nhật Bản? (日本で)",
      hint: "Chủ ngữ みなさんは + địa điểm 日本で + 何をしたことがありますか。",
      jpAnswer: "みなさんは日本で何をしたことがありますか。",
      readingAnswer: "みなさんはにほんでなにをしたことがありますか。",
      romajiAnswer: "Minasan wa Nihon de nani o shita koto ga arimasu ka.",
      acceptedAnswers: [
        "みなさんは日本で何をしたことがありますか。",
        "みなさんは日本で何をしたことがありますか",
        "皆さんは日本で何をしたことがありますか。",
        "みなさんはにほんでなにをしたことがありますか。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「みなさんは日本で何をしたことがありますか。」— します chia sang thể た là した + ことがありますか."
    },
    {
      id: "jp19-d2",
      viPrompt: "Tôi đã từng leo núi Phú Sĩ. (富士山)",
      hint: "Leo núi dùng trợ từ に: 富士山に登ったことがあります。",
      jpAnswer: "私は富士山に登ったことがあります。",
      readingAnswer: "わたしはふじさんにのぼったことがあります。",
      romajiAnswer: "Watashi wa Fujisan ni nobotta koto ga arimasu.",
      acceptedAnswers: [
        "私は富士山に登ったことがあります。",
        "私は富士山に登ったことがあります",
        "富士山に登ったことがあります。",
        "わたしはふじさんにのぼったことがあります。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「私は富士山に登ったことがあります。」— 登ります (nhóm I đuôi り) chia sang thể た là 登った."
    },
    {
      id: "jp19-d3",
      viPrompt: "Chủ nhật lúc thì tôi chơi gôn lúc thì tôi xem Sumo. (ゴルフ)",
      hint: "Dùng mẫu V1たり、V2たりしました với ゴルフをします và 相撲を見ます.",
      jpAnswer: "日曜日にはゴルフをしたり、相撲を見たりしました。",
      readingAnswer: "にちようびにはゴルフをしたり、すもうをみたりしました。",
      romajiAnswer: "Nichiyoubi ni wa gorufu o shitari, sumou o mitari shimashita.",
      acceptedAnswers: [
        "日曜日にはゴルフをしたり、相撲を見たりしました。",
        "日曜日にはゴルフをしたり、相撲を見たりしました",
        "日曜日はゴルフをしたり、相撲を見たりしました。",
        "日曜日にゴルフをしたり、相撲を見たりしました。",
        "日曜日にはゴルフをしたり、相撲を見たりします。",
        "にちようびにはゴルフをしたり、すもうをみたりしました。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「日曜日にはゴルフをしたり、相撲を見たりしました。」— Kết thúc chuỗi liệt kê たり～たり phải có động từ します/しました."
    },
    {
      id: "jp19-d4",
      viPrompt: "Nhật Bản thì từ tháng 10 dần dần thời tiết trở nên lạnh. (だんだん)",
      hint: "Tính từ đuôi い 寒い bỏ い + くなります kết hợp với phó từ だんだん.",
      jpAnswer: "日本は10月からだんだん寒くなります。",
      readingAnswer: "にほんはじゅうがつからだんだんさむくなります。",
      romajiAnswer: "Nihon wa juu-gatsu kara dandan samuku narimasu.",
      acceptedAnswers: [
        "日本は10月からだんだん寒くなります。",
        "日本は１０月からだんだん寒くなります。",
        "日本は10月からだんだん寒くなります",
        "日本は十月からだんだん寒くなります。",
        "にほんはじゅうがつからだんだんさむくなります。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「日本は10月からだんだん寒くなります。」— 寒い (tính từ -い) bỏ い thêm くなります."
    },
    {
      id: "jp19-d5",
      viPrompt: "Sắp tới tôi sẽ sang tuổi 20 tại Nhật Bản, vì vậy tôi muốn mượn một bộ Kimono. (なる)",
      hint: "Danh từ 二十歳 (はたち) + になりますから、着物を借りたいです。",
      jpAnswer: "私は日本で二十歳になりますから、着物を借りたいです。",
      readingAnswer: "わたしはにほんではたちになりますから、きものをかりたいです。",
      romajiAnswer: "Watashi wa Nihon de hatachi ni narimasu kara, kimono o karitai desu.",
      acceptedAnswers: [
        "私は日本で二十歳になりますから、着物を借りたいです。",
        "私は日本で二十歳になりますから、着物を借りたいです",
        "もうすぐ私は日本で二十歳になりますから、着物を借りたいです。",
        "私は日本で20歳になりますから、着物を借りたいです。",
        "わたしはにほんではたちになりますから、きものをかりたいです。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「私は日本で二十歳になりますから、着物を借りたいです。」— Danh từ chỉ tuổi tác 二十歳 (はたち) đi với になります."
    }
  ],
  quiz: [
    {
      id: "jp19-q1",
      q: "Động từ nào dưới đây chia sang Thể た bị SAI?",
      options: [
        "A. 泊まります → 泊まった",
        "B. 行きます → 行いた",
        "C. 飲みます → 飲んだ",
        "D. 練習します → 練習した"
      ],
      correct: 1,
      explain: "「行きます」là ngoại lệ đặc biệt của Nhóm I (giống thể て là 行って), nên thể た bắt buộc là「行った」chứ không phải 行いた."
    },
    {
      id: "jp19-q2",
      q: "Chọn câu ĐÚNG ngữ pháp để nói về kinh nghiệm:",
      options: [
        "A. 私は北海道へ行くことがあります。",
        "B. 私は北海道へ行ったことがあります。",
        "C. 私は昨日の晩、すしを食べたことがあります。",
        "D. 私は一度も馬に乗ったことがあります。"
      ],
      correct: 1,
      explain: "Mẫu kinh nghiệm trong quá khứ phải dùng Thể た:「Vたことがあります」. Câu C sai vì gắn mốc gần cụ thể 'tối qua'; câu D sai vì「一度も」phải đi với phủ định「ありません」."
    },
    {
      id: "jp19-q3",
      q: "Điền vào chỗ trống:「休みの日は部屋を（　）、映画を（　）します。」",
      options: [
        "A. 掃除して / 見て",
        "B. 掃除したり / 見たり",
        "C. 掃除たり / 見たり",
        "D. 掃除した / 見た"
      ],
      correct: 1,
      explain: "Có「します」ở cuối câu nên phải dùng mẫu liệt kê hành động tiêu biểu「V1たり、V2たりします」: 掃除します → 掃除したり, 見ます → 見たり."
    },
    {
      id: "jp19-q4",
      q: "Chọn dạng kết hợp ĐÚNG với「なります」:",
      options: [
        "A. 部屋がきれいくなりました。",
        "B. もう病気が元気くなりました。",
        "C. だんだん眠くなりました。",
        "D. 来年、社長くなりたいです。"
      ],
      correct: 2,
      explain: "「眠い」(buồn ngủ) là tính từ đuôi い nên bỏ い + くなりました. Các câu khác sai vì きれい, 元気 (tính từ な) và 社長 (danh từ) phải đi với「になります」."
    },
    {
      id: "jp19-q5",
      q: "Chọn câu trả lời phù hợp nhất:「お酒を飲んだことがありますか。」",
      options: [
        "A. いいえ、一度もありません。",
        "B. いいえ、なかなかありません。",
        "C. いいえ、ぜひありません。",
        "D. いいえ、だんだんありません。"
      ],
      correct: 0,
      explain: "「一度も（～ありません）」(Chưa một lần nào) là phó từ chuyên dùng để nhấn mạnh phủ định kinh nghiệm."
    },
    {
      id: "jp19-q6",
      q: "Trợ từ nào đi với động từ「泊まります (nghỉ trọ)」trong câu:「京都で古いホテル（　）泊まりました。」?",
      options: ["A. を", "B. に", "C. で", "D. へ"],
      correct: 1,
      explain: "Nghỉ trọ tại khách sạn/nhà trọ nào luôn dùng trợ từ「に」: ホテルに泊まります."
    },
    {
      id: "jp19-q7",
      q: "Cách biến đổi nào của tính từ「いい (tốt)」khi đi với「なります」là CHÍNH XÁC?",
      options: ["A. いくなります", "B. いになります", "C. よくなります", "D. よいになります"],
      correct: 2,
      explain: "Tính từ「いい」luôn biến đổi từ gốc「よい」→ bỏ い thêm くなります =「よくなります」(trở nên tốt hơn)."
    },
    {
      id: "jp19-q8",
      q: "Khi ai đó hỏi thăm「お体の調子はどうですか。」, câu đáp lịch sự tự nhiên nhất là gì?",
      options: [
        "A. 乾杯！",
        "B. おかげさまで、よくなりました。",
        "C. ぜひ来てください。",
        "D. それは面白いですね。"
      ],
      correct: 1,
      explain: "「おかげさまで、よくなりました。」(Nhờ trời / Nhờ phúc của bạn, tôi đã đỡ hơn nhiều rồi) là câu đáp chuẩn mực khi được hỏi thăm sức khỏe."
    },
    {
      id: "jp19-q9",
      q: "Phó từ nào diễn tả sự biến đổi từ từ theo thời gian ('dần dần')?",
      options: ["A. もうすぐ", "B. だんだん", "C. 一度", "D. まず"],
      correct: 1,
      explain: "「だんだん」= dần dần (ví dụ: だんだん暖かくなります); còn「もうすぐ」= sắp sửa."
    },
    {
      id: "jp19-q10",
      q: "Trong mục Văn hóa Bài 19 (Gia vị Nhật Bản - 調味料), cặp từ nào có nghĩa là 'Nước tương — Mù tạt xanh'?",
      options: [
        "A. 砂糖 (さとう) — 塩 (しお)",
        "B. 醤油 (しょうゆ) — わさび",
        "C. 生姜 (しょうが) — 砂糖 (さとう)",
        "D. 塩 (しお) — 生姜 (しょうが)"
      ],
      correct: 1,
      explain: "醤油 (しょうゆ) là nước tương (xì dầu), わさび là mù tạt xanh; 砂糖 là đường, 塩 là muối, 生姜 là gừng."
    }
  ]
});

window.registerJpLesson({
  lesson: 20,
  phaseId: "jp_p4",
  title: "Bài 20: Cuộc đời của nhà tiểu thuyết (Giao tiếp Thể thông thường)",
  summary: "Tổng hợp toàn bộ bảng quy đổi từ Thể lịch sự (丁寧形) sang Thể thông thường/Thể ngắn (普通形) của Động từ, Tính từ -い, Tính từ -な và Danh từ; nắm vững quy tắc đặt câu hỏi thân mật, lược bỏ trợ từ, từ vựng thân mật (うん/ううん/こっち/どっち) và liên từ nối câu けど.",
  videos: [
    "Bản sao của 1 Kanji.mp4_2.mp4",
    "Bản sao của 2 Từ vựng.mp4_2_2.mp4",
    "Bản sao của 3 Ngữ pháp.mp4_2.mp4",
    "Bản sao của 4 Nâng cao Mina bài 20.MP4_2.mp4",
    "Bản sao của 5 Hội Thoại.mp4_2_2.mp4",
    "Bản sao của 6  Nghe hiểu.mp4_2.mp4",
    "Bản sao của 7 Đọc hiểu.mp4"
  ],
  vocab: [
    { id: "jp20-v1", kana: "いります", kanji: "要ります", romaji: "irimasu", hanViet: "YẾU", meaning: "Cần [ビザが要ります: cần thị thực]", group: "Động từ nhóm I" },
    { id: "jp20-v2", kana: "しらべます", kanji: "調べます", romaji: "shirabemasu", hanViet: "ĐIỀU", meaning: "Tìm hiểu, tra cứu, kiểm tra", group: "Động từ nhóm II" },
    { id: "jp20-v3", kana: "なおします", kanji: "直します", romaji: "naoshimasu", hanViet: "TRỰC", meaning: "Sửa, chữa (lỗi sai, đồ vật)", group: "Động từ nhóm I" },
    { id: "jp20-v4", kana: "しゅうりします", kanji: "修理します", romaji: "shuuri shimasu", hanViet: "TU LÝ", meaning: "Sửa chữa, tu sửa (xe cộ, thiết bị)", group: "Động từ nhóm III" },
    { id: "jp20-v5", kana: "でんわします", kanji: "電話します", romaji: "denwa shimasu", hanViet: "ĐIỆN THOẠI", meaning: "Gọi điện thoại", group: "Động từ nhóm III" },
    { id: "jp20-v6", kana: "はじまります", kanji: "始まります", romaji: "hajimarimasu", hanViet: "THỦY", meaning: "Bắt đầu", group: "Động từ nhóm I" },
    { id: "jp20-v7", kana: "おわります", kanji: "終わります", romaji: "owarimasu", hanViet: "CHUNG", meaning: "Kết thúc", group: "Động từ nhóm I" },
    { id: "jp20-v8", kana: "ぼく", kanji: "僕", romaji: "boku", hanViet: "BỘC", meaning: "Tôi, mình (nam giới dùng thân mật)", group: "Đại từ thân mật" },
    { id: "jp20-v9", kana: "きみ", kanji: "君", romaji: "kimi", hanViet: "QUÂN", meaning: "Bạn, cậu, em (gọi người ngang/dưới thân mật)", group: "Đại từ thân mật" },
    { id: "jp20-v10", kana: "～くん", kanji: "～君", romaji: "~kun", hanViet: "QUÂN", meaning: "Bạn ~ (hậu tố thân mật sau tên nam giới/cấp dưới)", group: "Hậu tố" },
    { id: "jp20-v11", kana: "うん", kanji: "—", romaji: "un", hanViet: "—", meaning: "Ừ, vâng (cách nói thân mật của はい)", group: "Thể thân mật" },
    { id: "jp20-v12", kana: "ううん", kanji: "—", romaji: "uun", hanViet: "—", meaning: "Không (cách nói thân mật của いいえ)", group: "Thể thân mật" },
    { id: "jp20-v13", kana: "こっち", kanji: "—", romaji: "kocchi", hanViet: "—", meaning: "Phía này, đằng này (thân mật của こちら)", group: "Đại từ thân mật" },
    { id: "jp20-v14", kana: "そっち", kanji: "—", romaji: "socchi", hanViet: "—", meaning: "Phía đó, đằng đó (thân mật của そちら)", group: "Đại từ thân mật" },
    { id: "jp20-v15", kana: "あっち", kanji: "—", romaji: "acchi", hanViet: "—", meaning: "Phía kia, đằng kia (thân mật của あちら)", group: "Đại từ thân mật" },
    { id: "jp20-v16", kana: "どっち", kanji: "—", romaji: "docchi", hanViet: "—", meaning: "Cái nào, phía nào (thân mật của どちら)", group: "Đại từ thân mật" },
    { id: "jp20-v17", kana: "こいびと", kanji: "恋人", romaji: "koibito", hanViet: "LUYẾN NHÂN", meaning: "Người yêu", group: "Danh từ" },
    { id: "jp20-v18", kana: "ビザ", kanji: "—", romaji: "biza", hanViet: "—", meaning: "Thị thực (Visa)", group: "Danh từ" },
    { id: "jp20-v19", kana: "ことば", kanji: "言葉", romaji: "kotoba", hanViet: "NGÔN DIỆP", meaning: "Từ ngữ, ngôn từ, tiếng nói", group: "Danh từ" },
    { id: "jp20-v20", kana: "おはなみ", kanji: "お花見", romaji: "ohanami", hanViet: "HOA KIẾN", meaning: "Lễ ngắm hoa anh đào", group: "Danh từ" },
    { id: "jp20-v21", kana: "ちず", kanji: "地図", romaji: "chizu", hanViet: "ĐỊA ĐỒ", meaning: "Bản đồ", group: "Danh từ" },
    { id: "jp20-v22", kana: "ひま", kanji: "暇", romaji: "hima", hanViet: "NHÀN", meaning: "Rảnh rỗi", group: "Tính từ -な" },
    { id: "jp20-v23", kana: "だいじょうぶ", kanji: "大丈夫", romaji: "daijoubu", hanViet: "ĐẠI TRƯỢNG PHU", meaning: "Không sao, ổn mà", group: "Tính từ -な" },
    { id: "jp20-v24", kana: "このあいだ", kanji: "この間", romaji: "kono aida", hanViet: "GIAN", meaning: "Vừa rồi, hôm nọ", group: "Phó từ thời gian" },
    { id: "jp20-v25", kana: "みんなで", kanji: "皆で", romaji: "minna de", hanViet: "GIAI", meaning: "Tất cả mọi người cùng nhau", group: "Phó từ" },
    { id: "jp20-v26", kana: "～けど", kanji: "—", romaji: "~kedo", hanViet: "—", meaning: "~ nhưng (cách nói thân mật của が)", group: "Liên từ" },
    { id: "jp20-v27", kana: "ちょっとまって", kanji: "ちょっと待って", romaji: "chotto matte", hanViet: "ĐÃI", meaning: "Chờ một chút nhé!", group: "Văn hóa - Giao tiếp" },
    { id: "jp20-v28", kana: "そうですね", kanji: "—", romaji: "sou desu ne", hanViet: "—", meaning: "Đúng rồi / Đúng thế nhỉ", group: "Văn hóa - Giao tiếp" },
    { id: "jp20-v29", kana: "おげんきですか", kanji: "お元気ですか", romaji: "ogenki desu ka", hanViet: "NGUYÊN KHÍ", meaning: "Bạn có khỏe không?", group: "Văn hóa - Giao tiếp" },
    { id: "jp20-v30", kana: "そろそろしつれいします", kanji: "そろそろ失礼します", romaji: "sorosoro shitsurei shimasu", hanViet: "THẤT LỄ", meaning: "Tôi xin phép phải về rồi", group: "Văn hóa - Giao tiếp" }
  ],
  grammar: [
    {
      id: "jp20-g1",
      pattern: "丁寧形 (Thể lịch sự) ⇄ 普通形 (Thể thông thường)",
      title: "1. Phân biệt Thể lịch sự và Thể thông thường (Thể ngắn)",
      explain: "Thể lịch sự (đuôi です / ます) dùng với người mới gặp, cấp trên, thầy cô, khách hàng. Thể thông thường (普通形) dùng với bạn bè thân thiết, người trong gia đình, đồng nghiệp ngang hàng thân quen, và đặc biệt là NỀN TẢNG BẮT BUỘC để ghép vào các cấu trúc ngữ pháp từ Bài 21 trở đi (～と思います, ～と言いました, mệnh đề bổ nghĩa danh từ...).",
      notes: [
        "Không dùng Thể thông thường với giáo viên, sếp hoặc người lớn tuổi mới quen vì sẽ bị coi là thiếu lễ phép.",
        "Chú ý động từ「要ります (いります - cần)」là Nhóm I (đuôi り → 要る / 要らない / 要った), không nhầm với います (ở/có - Nhóm II)."
      ],
      examples: [
        {
          jp: "たばこを吸いますか。― いいえ、吸いません。 ⇄ たばこを吸う？ ― ううん、吸わない。",
          reading: "たばこをすいますか。― いいえ、すいません。 ⇄ たばこをすう？ ― ううん、すわない。",
          romaji: "Tabako o suimasu ka. - Iie, suimasen. <-> Tabako o suu? - Uun, suwanai.",
          vi: "Đối chiếu trực tiếp hội thoại Thể lịch sự và Thể thông thường."
        }
      ]
    },
    {
      id: "jp20-g2",
      pattern: "Động từ (る/ない/た/なかった) • Aい (い/くない/かった/くなかった) • Aな・N (だ/じゃない/だった/じゃなかった)",
      title: "2. Bảng quy đổi toàn diện sang Thể thông thường (4 thời)",
      explain: "Mọi loại vị ngữ (Động từ, Tính từ -い, Tính từ -な, Danh từ) đều rút gọn sang Thể thông thường theo bảng quy tắc thống nhất:",
      notes: [
        "① Động từ: ～ます → Vる | ～ません → Vない | ～ました → Vた | ～ませんでした → Vなかった (ví dụ: 買いませんでした → 買わなかった).",
        "② Tính từ đuôi い: chỉ cần BỎ「です」ở cả 4 dạng! (寒いです → 寒い | 寒くないです → 寒くない | 寒かったです → 寒かった | 寒くなかったです → 寒くなかった).",
        "③ Tính từ đuôi な & Danh từ: ～です → ～だ | ～じゃありません → ～じゃない | ～でした → ～だった | ～じゃありませんでした → ～じゃなかった.",
        "Các mẫu ghép cũng đổi đuôi tương ứng: Vています → Vている (trong văn nói hay lược い thành Vてる), Vたいです → Vたい, Vたことがあります → Vたことがある."
      ],
      examples: [
        {
          jp: "昨日は寒くなかったです。 → 昨日は寒くなかった。",
          reading: "きのうはさむくなかったです。 → きのうはさむくなかった。",
          romaji: "Kinou wa samukunakatta desu. -> Kinou wa samukunakatta.",
          vi: "Tính từ đuôi い chỉ cần bỏ です là thành thể thông thường."
        },
        {
          jp: "日曜日は暇でした。 → 日曜日は暇だった。",
          reading: "にちようびはひまでした。 → にちようびはひまだった。",
          romaji: "Nichiyoubi wa hima deshita. -> Nichiyoubi wa hima datta.",
          vi: "Tính từ đuôi な và Danh từ đổi でした thành だった."
        }
      ]
    },
    {
      id: "jp20-g3",
      pattern: "Câu hỏi Thể thông thường (Lên giọng / ～の？) & Lược trợ từ",
      title: "3. Đặt câu hỏi và lược bỏ trợ từ trong hội thoại thân mật",
      explain: "Trong câu hỏi thể thông thường, ta bỏ trợ từ nghi vấn「か」và lên giọng ở cuối câu (viết dấu ？). Ngoài ra có thể thêm「～の？」(với Aな/N ở hiện tại khẳng định là「～なの？」) để hỏi rõ lý do/tình huống với sắc thái thân mật.",
      notes: [
        "QUY TẮC VÀNG: Với Danh từ và Tính từ đuôi な ở hiện tại khẳng định, khi đặt câu hỏi phải BỎ「だ」(ví dụ: 明日、暇？ chứ KHÔNG nói 明日、暇だ？). Khi trả lời có thể nói「うん、暇。」hoặc「うん、暇だよ。」.",
        "Trong văn nói thân mật, các trợ từ「は、を、が、へ」thường được lược bỏ khi nghĩa đã rõ (ごはん食べる？ / 京都行ったことない), cũng như chữ「い」trong ている (今何してる？). Tuy nhiên KHÔNG lược bỏ các trợ từ làm thay đổi nghĩa như「で、に、から、まで、と」."
      ],
      examples: [
        {
          jp: "これ要る？ ― ううん、要らない。",
          reading: "これいる？ ― ううん、いらない。",
          romaji: "Kore iru? - Uun, iranai.",
          vi: "Cậu có cần cái này không? — Không, mình không cần."
        },
        {
          jp: "今何してるの？ ― 日本語勉強してるよ。",
          reading: "いまなんしてるの？ ― にほんごべんきょうしてるよ。",
          romaji: "Ima nani shiteru no? - Nihongo benkyou shiteru yo.",
          vi: "Giờ cậu đang làm gì thế? — Mình đang học tiếng Nhật đây."
        }
      ]
    },
    {
      id: "jp20-g4",
      pattern: "S1 けど、S2",
      title: "4. Liên từ けど (Nhưng / Mở lời thân mật)",
      explain: "「けど」có chức năng giống hệt liên từ「が」nhưng dùng phổ biến trong giao tiếp thân mật: nối 2 mệnh đề tương phản ('nhưng') hoặc dùng để mở đầu câu chuyện trước khi đưa ra lời rủ rê, nhờ vả.",
      notes: [
        "Ví dụ rủ bạn: コンサートのチケットが２枚あるけど、一緒に行かない？ (Mình có 2 vé hòa nhạc này, đi cùng mình không?)."
      ],
      examples: [
        {
          jp: "この料理、辛いけど、おいしいね。",
          reading: "このりょうり、からいけど、おいしいね。",
          romaji: "Kono ryouri, karai kedo, oishii ne.",
          vi: "Món này cay nhưng mà ngon nhỉ."
        },
        {
          jp: "来週京都へ行くけど、一緒に行かない？",
          reading: "らいしゅうきょうとへいくけど、いっしょにいかない？",
          romaji: "Raishuu Kyouto e iku kedo, issho ni ikanai?",
          vi: "Tuần sau mình đi Kyoto đấy, cậu đi cùng không?"
        }
      ]
    }
  ],
  dialogue: {
    title: "Hội thoại thực tế Bài 20: Rủ bạn thân đi ngắm hoa anh đào ở Kyoto",
    contextVi: "Ken gọi điện rủ người bạn thân Taro cuối tuần sau cùng đi Kyoto ngắm hoa anh đào bằng lối nói Thể thông thường tự nhiên.",
    lines: [
      {
        speaker: "ケン",
        jp: "もしもし、タロウ君？来週の週末、暇？",
        reading: "もしもし、タロウくん？らいしゅうのしゅうまつ、ひま？",
        romaji: "Moshimoshi, Tarou-kun? Raishuu no shuumatsu, hima?",
        vi: "Alo, Taro đấy à? Cuối tuần sau cậu có rảnh không?"
      },
      {
        speaker: "タロウ",
        jp: "うん、暇だよ。どうして？",
        reading: "うん、ひまだよ。どうして？",
        romaji: "Un, hima da yo. Doushite?",
        vi: "Ừ, mình rảnh đấy. Sao thế?"
      },
      {
        speaker: "ケン",
        jp: "京都の桜がもうすぐきれいになるけど、一緒にお花見しに行かない？",
        reading: "きょうとのさくらがもうすぐきれいになるけど、いっしょにおはなみしにいかない？",
        romaji: "Kyouto no sakura ga mousugu kirei ni naru kedo, issho ni ohanami shi ni ikanai?",
        vi: "Hoa anh đào ở Kyoto sắp nở đẹp rồi đấy, đi ngắm hoa cùng mình không?"
      },
      {
        speaker: "タロウ",
        jp: "いいね！僕、一度も京都行ったことない。新幹線とバス、どっちで行く？",
        reading: "いいね！ぼく、いちどもきょうといったことない。しんかんせんとバス、どっちでいく？",
        romaji: "Ii ne! Boku, ichidomo Kyouto itta koto nai. Shinkansen to basu, docchi de iku?",
        vi: "Tuyệt đấy! Mình chưa từng đi Kyoto lần nào cả. Tàu Shinkansen với xe buýt thì đi bằng cái nào?"
      },
      {
        speaker: "ケン",
        jp: "新幹線は高いけど、速いよ。僕はホテルを調べるから、君は地図と物価を調べてね。",
        reading: "しんかんせんはたかいけど、はやいよ。ぼくはホテルをしらべるから、きみはちずとぶっかをしらべてね。",
        romaji: "Shinkansen wa takai kedo, hayai yo. Boku wa hoteru o shiraberu kara, kimi wa chizu to bukka o shirabete ne.",
        vi: "Shinkansen đắt nhưng nhanh lắm. Mình sẽ tìm khách sạn nên cậu tra bản đồ và giá cả nhé!"
      },
      {
        speaker: "タロウ",
        jp: "うん、わかった！じゃあ、また明日電話するね。",
        reading: "うん、わかった！じゃあ、またあしたでんわするね。",
        romaji: "Un, wakatta! Jaa, mata ashita denwa suru ne.",
        vi: "Ừ, rõ rồi! Vậy mai mình gọi điện lại nhé."
      }
    ]
  },
  drills: [
    {
      id: "jp20-d1",
      viPrompt: "A: Cuối tuần sau có rảnh không? (暇 — sử dụng thể thông thường)",
      hint: "Tính từ đuôi な「暇」khi đặt câu hỏi thể thông thường phải bỏ「だ」và lên giọng cuối câu.",
      jpAnswer: "来週の週末、暇？",
      readingAnswer: "らいしゅうのしゅうまつ、ひま？",
      romajiAnswer: "Raishuu no shuumatsu, hima?",
      acceptedAnswers: [
        "来週の週末、暇？",
        "来週の週末は暇？",
        "来週の週末、暇なの？",
        "らいしゅうのしゅうまつ、ひま？"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「来週の週末、暇？」— Lược trợ từ は và bỏ だ sau tính từ đuôi な trong câu hỏi thân mật."
    },
    {
      id: "jp20-d2",
      viPrompt: "B: Có, mình rảnh. (うん — sử dụng thể thông thường)",
      hint: "Thay はい bằng うん và trả lời ngắn gọn bằng 暇 (hoặc 暇だよ).",
      jpAnswer: "うん、暇。",
      readingAnswer: "うん、ひま。",
      romajiAnswer: "Un, hima.",
      acceptedAnswers: [
        "うん、暇。",
        "うん、暇",
        "うん、暇だよ。",
        "うん、暇だ。",
        "うん、ひま。",
        "うん、ひまだよ。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「うん、暇。」—「うん」là cách đáp thân mật của「はい」."
    },
    {
      id: "jp20-d3",
      viPrompt: "A: Đi ngắm hoa anh đào cùng mình chứ? (一緒に — sử dụng thể thông thường)",
      hint: "Chuyển mẫu rủ rê 一緒にお花見しに行きませんか sang thể ngắn ～行かない？",
      jpAnswer: "一緒にお花見しに行かない？",
      readingAnswer: "いっしょにおはなみしにいかない？",
      romajiAnswer: "Issho ni ohanami shi ni ikanai?",
      acceptedAnswers: [
        "一緒にお花見しに行かない？",
        "一緒にお花見に行かない？",
        "一緒に花見しに行かない？",
        "一緒に花見に行かない？",
        "いっしょにおはなみしにいかない？"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「一緒にお花見しに行かない？」— 行きませんか rút về thể thông thường thành 行かない？ để rủ bạn bè."
    },
    {
      id: "jp20-d4",
      viPrompt: "B: Được đấy nhỉ. Kyoto thì mình chưa đi tới lần nào cả. (一度も — sử dụng thể thông thường)",
      hint: "「いいね！」+ 一度も京都（へ）行ったこと（が）ない。",
      jpAnswer: "いいね！一度も京都行ったことない。",
      readingAnswer: "いいね！いちどもきょうといったことない。",
      romajiAnswer: "Ii ne! Ichidomo Kyouto itta koto nai.",
      acceptedAnswers: [
        "いいね！一度も京都行ったことない。",
        "いいね。一度も京都行ったことない。",
        "いいね！京都は一度も行ったことがない。",
        "いいね！京都は一度も行ったことない。",
        "いいね！一度も京都へ行ったことがない。",
        "いいね！いちどもきょうといったことない。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「いいね！一度も京都行ったことない。」— Rút gọn「行ったことがありません」thành「行ったことない」và lược trợ từ へ, が."
    },
    {
      id: "jp20-d5",
      viPrompt: "Mình sẽ tìm khách sạn nên bạn tìm bản đồ và giá cả nhé! (物価 — sử dụng thể thông thường)",
      hint: "Dùng 僕はホテルを調べるから、君は地図と物価を調べてね。",
      jpAnswer: "僕はホテルを調べるから、君は地図と物価を調べてね。",
      readingAnswer: "ぼくはホテルをしらべるから、きみはちずとぶっかをしらべてね。",
      romajiAnswer: "Boku wa hoteru o shiraberu kara, kimi wa chizu to bukka o shirabete ne.",
      acceptedAnswers: [
        "僕はホテルを調べるから、君は地図と物価を調べてね。",
        "僕はホテルを調べるから、君は地図と物価を調べてね",
        "ぼくはホテルをしらべるから、きみはちずとぶっかをしらべてね。"
      ],
      explain: "Đáp án chuẩn Dũng Mori:「僕はホテルを調べるから、君は地図と物価を調べてね。」— 調べますから → 調べるから; 調べてください → 調べてね."
    }
  ],
  quiz: [
    {
      id: "jp20-q1",
      q: "Dạng Thể thông thường của「買いませんでした (đã không mua)」là gì?",
      options: [
        "A. 買わなかった",
        "B. 買いなかった",
        "C. 買わないだった",
        "D. 買わなかったです"
      ],
      correct: 0,
      explain: "Quá khứ phủ định của động từ (～ませんでした) đổi từ Vない sang「Vなかった」: 買います → 買わない → 買わなかった."
    },
    {
      id: "jp20-q2",
      q: "Chọn câu hỏi Thể thông thường TỰ NHIÊN và ĐÚNG ngữ pháp nhất:",
      options: [
        "A. 明日、暇だ？",
        "B. 明日、暇か？",
        "C. 明日、暇？",
        "D. 明日、暇です？"
      ],
      correct: 2,
      explain: "Với tính từ đuôi な và danh từ ở hiện tại khẳng định, khi đặt câu hỏi thể thông thường phải lược bỏ「だ」và lên giọng:「明日、暇？」."
    },
    {
      id: "jp20-q3",
      q: "Quy đổi nào từ Thể lịch sự sang Thể thông thường dưới đây bị SAI?",
      options: [
        "A. 寒くなかったです → 寒くなかった",
        "B. 雨でした → 雨だった",
        "C. きれいじゃありません → きれいじゃない",
        "D. 優しいでした → 優しいだった"
      ],
      correct: 3,
      explain: "「優しい」là tính từ đuôi い nên quá khứ lịch sự là「優しかったです」và thể thông thường là「優しかった」(tính từ い không bao giờ đi với だった)."
    },
    {
      id: "jp20-q4",
      q: "Cặp từ thân mật tương ứng với「はい — いいえ — どちら」là:",
      options: [
        "A. ううん — うん — どっち",
        "B. うん — ううん — どっち",
        "C. うん — ううん — こっち",
        "D. ええ — うん — あっち"
      ],
      correct: 1,
      explain: "はい → うん (ừ); いいえ → ううん (không); どちら → どっち (cái nào / phía nào)."
    },
    {
      id: "jp20-q5",
      q: "Chuyển câu「日本へ行くとき、ビザが要りますか。」sang Thể thông thường:",
      options: [
        "A. 日本へ行くとき、ビザが要る？",
        "B. 日本へ行くとき、ビザが要りる？",
        "C. 日本へ行くとき、ビザが要るだ？",
        "D. 日本へ行くとき、ビザが要て？"
      ],
      correct: 0,
      explain: "「要ります (いります - cần)」là động từ Nhóm I nên thể nguyên dạng là「要る (いる)」→「ビザが要る？」(hoặc lược が thành ビザ要る？)."
    },
    {
      id: "jp20-q6",
      q: "Trong hội thoại thân mật, trợ từ trong câu nào dưới đây KHÔNG ĐƯỢC PHÉP lược bỏ vì sẽ làm sai/mất nghĩa?",
      options: [
        "A. ごはん（を）食べる？",
        "B. 毎日バス（で）行く。",
        "C. 明日デパート（へ）行く？",
        "D. これ、辞書（が）あるよ。"
      ],
      correct: 1,
      explain: "Theo lưu ý ngữ pháp Bài 20, các trợ từ chỉ phương tiện「で」hoặc thời điểm/đối tượng「に」không thể lược bỏ (nếu nói 毎日バス行く câu sẽ mất quan hệ ngữ pháp)."
    },
    {
      id: "jp20-q7",
      q: "Điền từ nối phù hợp vào hội thoại thân mật:「このパソコン、便利だ（　）、ちょっと重いね。」",
      options: ["A. から", "B. けど", "C. たり", "D. まえに"],
      correct: 1,
      explain: "Hai vế tương phản ('tiện lợi' >< 'hơi nặng') trong hội thoại thân mật dùng liên từ「けど」(tương đương が). Lưu ý tính từ な có「だ」trước けど: 便利だけど."
    },
    {
      id: "jp20-q8",
      q: "Với đối tượng nào sau đây bạn KHÔNG NÊN dùng Thể thông thường (普通形)?",
      options: [
        "A. Bạn thân học cùng lớp",
        "B. Em trai trong gia đình",
        "C. Giám đốc hoặc thầy giáo mới gặp",
        "D. Đồng nghiệp bằng tuổi đã chơi thân lâu năm"
      ],
      correct: 2,
      explain: "Với giám đốc, thầy cô hoặc người mới gặp, bắt buộc phải dùng Thể lịch sự (丁寧形: です/ます) để thể hiện sự tôn trọng."
    },
    {
      id: "jp20-q9",
      q: "Sự khác biệt chính giữa「直します (なおします)」và「修理します (しゅうりします)」là gì?",
      options: [
        "A. 直します dùng cho cả sửa lỗi văn bản/thói quen lẫn đồ vật; 修理します chuyên dùng sửa chữa máy móc, xe cộ hỏng hóc",
        "B. 直します chỉ dùng cho xe hơi; 修理します chỉ dùng cho bài tập tiếng Nhật",
        "C. 直します là động từ Nhóm III; 修理します là động từ Nhóm I",
        "D. Hai từ trái nghĩa nhau hoàn toàn"
      ],
      correct: 0,
      explain: "直します (Nhóm I) phạm vi rộng: sửa lỗi tiếng Nhật, sửa thói quen, chữa đồ; còn 修理します (Nhóm III - TU LÝ) chuyên dùng cho sửa chữa kỹ thuật, máy móc, xe cộ."
    },
    {
      id: "jp20-q10",
      q: "Trong mục Văn hóa Bài 20 (Giao tiếp hàng ngày 2), khi muốn xin phép ra về trước một cách lịch sự, người Nhật thường nói câu nào?",
      options: [
        "A. ちょっと待って。",
        "B. そろそろ失礼します。",
        "C. お元気ですか。",
        "D. そうですね。"
      ],
      correct: 1,
      explain: "「そろそろ」(đã đến lúc / sắp sửa) +「失礼します」(xin thất lễ) →「そろそろ失礼します」là câu chào chuẩn mực khi xin phép ra về."
    }
  ]
});
