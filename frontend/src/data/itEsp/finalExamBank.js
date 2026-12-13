// Học liệu Nghe (Listening), Đọc hiểu (Reading Comprehension) & Ngữ pháp Giáo trình gốc
// Trích xuất nguyên văn từ giáo trình "English for Information Technology 2" (David Hill — Pearson) & Đề cương TACN 1

window.Tacn1ExamBank = {
  // ==========================================================================
  // I. CÁC BÀI NGHE GIÁO TRÌNH GỐC PEARSON (AUDIO TRACKS + BÀI TẬP THEO SÁCH)
  // ==========================================================================
  textbookListeningTracks: [
    {
      id: "pearson-u1-track02",
      trackCode: "Track 02",
      unitBadge: "Unit 1 • Trang 4–5 & 72",
      title: "IT Jobs, Duties & Collocations (6 nhân vật tự giới thiệu nghề nghiệp)",
      audioScript:
        "1. Maria: Hi there. I'm Maria. I have a great job. I write software for the company's computers.\n" +
        "2. Ahmed: Hi. I'm Ahmed. I supervise a team of technical support people. When our customers have a problem, we help them to get things working again.\n" +
        "3. Freddy: Hello. Freddy here. I work for XBM Technology. I'm responsible for our IT projects. I have to plan projects and make sure they're finished on time, and also that they don't cost too much money! It's a very stressful job!\n" +
        "4. Hana: My name's Hana. Hi! I look after all the computers in the company's offices. I set up new computers, install software and generally keep everything working. And if someone has trouble with their computer, it's me who has to diagnose the problem and fix it. Oh, my job title: I'm a support technician.\n" +
        "5. Tim: Hiya! My name's Timothy but most people just call me Tim. In my job, I design databases, then develop them and later maintain them.\n" +
        "6. Sophie: Hello. I'm Sophie. I have a very interesting job. When a company wants us to write software for them, I visit them and find out exactly what they need. Then I write specifications for the software. Our software developers then write the software to match the specifications. My job title is systems analyst.",
      viTranscript:
        "1. Maria: Xin chào. Tôi là Maria. Tôi có một công việc tuyệt vời. Tôi viết phần mềm cho máy tính của công ty.\n" +
        "2. Ahmed: Chào bạn. Tôi là Ahmed. Tôi giám sát một nhóm nhân viên hỗ trợ kỹ thuật. Khi khách hàng gặp sự cố, chúng tôi giúp họ khôi phục hoạt động trở lại.\n" +
        "3. Freddy: Xin chào, Freddy đây. Tôi làm việc cho XBM Technology. Tôi chịu trách nhiệm về các dự án CNTT. Tôi phải lập kế hoạch dự án, đảm bảo hoàn thành đúng hạn và không tốn quá nhiều chi phí! Đó là công việc rất áp lực!\n" +
        "4. Hana: Tên tôi là Hana. Tôi trông coi toàn bộ máy tính trong văn phòng công ty. Tôi lắp đặt máy mới, cài phần mềm và giữ mọi thứ vận hành tốt. Nếu ai gặp trục trặc máy tính, chính tôi sẽ chẩn đoán sự cố và sửa chữa. Chức danh của tôi là kỹ thuật viên hỗ trợ (support technician).\n" +
        "5. Tim: Chào! Tên tôi là Timothy nhưng mọi người thường gọi là Tim. Trong công việc, tôi thiết kế cơ sở dữ liệu, phát triển chúng và sau đó bảo trì chúng.\n" +
        "6. Sophie: Xin chào, tôi là Sophie. Khi một công ty muốn chúng tôi viết phần mềm, tôi đến gặp họ để tìm hiểu chính xác nhu cầu, sau đó viết bản đặc tả yêu cầu phần mềm để lập trình viên viết theo đúng đặc tả đó. Tôi là chuyên viên phân tích hệ thống (systems analyst).",
      questions: [
        {
          id: "u1-t02-q1",
          q: "[Track 02 - Trang 4] Maria writes software for the company's computers. Maria is a ________.",
          options: ["A. software developer", "B. helpdesk supervisor", "C. project manager", "D. database administrator"],
          correct: 0,
          explanation: "Maria nói: 'I write software for the company's computers' → Maria là software developer."
        },
        {
          id: "u1-t02-q2",
          q: "[Track 02 - Trang 4] Ahmed supervises a team of technical support people. Ahmed is a ________.",
          options: ["A. systems analyst", "B. helpdesk supervisor", "C. support technician", "D. software developer"],
          correct: 1,
          explanation: "Ahmed nói: 'I supervise a team of technical support people' → Ahmed là helpdesk supervisor."
        },
        {
          id: "u1-t02-q3",
          q: "[Track 02 - Trang 4] Freddy plans IT projects and makes sure they finish on time and within budget. Freddy is a ________.",
          options: ["A. database administrator", "B. support technician", "C. project manager", "D. systems analyst"],
          correct: 2,
          explanation: "Freddy nói: 'I'm responsible for our IT projects. I have to plan projects and make sure they're finished on time...' → project manager."
        },
        {
          id: "u1-t02-q4",
          q: "[Track 02 - Trang 4] Hana sets up new computers, installs software, diagnoses problems and fixes them. Hana is a ________.",
          options: ["A. support technician", "B. project manager", "C. helpdesk supervisor", "D. systems analyst"],
          correct: 0,
          explanation: "Cuối lời thoại Hana nói rõ: 'Oh, my job title: I'm a support technician.'"
        },
        {
          id: "u1-t02-q5",
          q: "[Track 02 - Trang 4] Tim designs databases, develops them and maintains them. Tim is a ________.",
          options: ["A. software developer", "B. database administrator", "C. support technician", "D. helpdesk supervisor"],
          correct: 1,
          explanation: "Tim thiết kế, phát triển và bảo trì CSDL ('design databases, then develop them and later maintain them') → database administrator."
        },
        {
          id: "u1-t02-q6",
          q: "[Track 02 - Trang 4] Sophie visits clients to find out what they need and writes specifications for software. Sophie is a ________.",
          options: ["A. systems analyst", "B. project manager", "C. support technician", "D. database administrator"],
          correct: 0,
          explanation: "Cuối lời thoại Sophie nói rõ: 'My job title is systems analyst.'"
        },
        {
          id: "u1-t02-q7",
          q: "[Track 02 - Collocations Trang 5] Complete the collocation from Freddy & Hana's audio: \"be responsible ________ IT projects\" and \"look ________ computers\".",
          options: ["A. for / after", "B. of / at", "C. to / into", "D. with / for"],
          correct: 0,
          explanation: "Cụm từ cố định trong bài nghe: 'be responsible for IT projects' (chịu trách nhiệm về dự án CNTT) và 'look after computers' (trông coi/chăm sóc hệ thống máy tính)."
        },
        {
          id: "u1-t02-q8",
          q: "[Track 02 - Collocations Trang 5] Complete Sophie's collocation: \"write ________ for software\".",
          options: ["A. specifications", "B. hardware", "C. cables", "D. furniture"],
          correct: 0,
          explanation: "Sophie nói: 'Then I write specifications for the software' (viết tài liệu đặc tả kỹ thuật cho phần mềm)."
        }
      ]
    },
    {
      id: "pearson-u1-track03",
      trackCode: "Track 03",
      unitBadge: "Unit 1 • Trang 5 & 72",
      title: "Robert's Daily Routine (Thói quen công việc hàng ngày của kỹ thuật viên IT)",
      audioScript:
        "Interviewer: Hi, Robert. Just to help me understand what you do, could you tell me about your daily routine?\n" +
        "Robert: Well, every day is different. But generally, I arrive at work at about 8.30, go straight to my desk and check my emails. I usually have a few of them. I reply to as many as I can but by nine, when most of the office staff arrive, my phone generally starts ringing.\n" +
        "Interviewer: So how do you actually help people?\n" +
        "Robert: Hmm ... it depends. I normally try to visit people at their desk but occasionally, problems come in from sales people while they are out visiting customers – problems with their laptop, for instance. Then I have to solve the problem on the phone or by remote access. This isn't very common though.\n" +
        "Interviewer: And what else do you do?\n" +
        "Robert: Well, from time to time, I have to attend meetings with managers and talk about our IT systems. And a few times every year, I speak to visitors who are selling equipment we might want to buy. I hardly ever go out to visit them though – just once when I went to the local computer shop for a cable because we couldn't wait for delivery.",
      viTranscript:
        "Người hỏi: Chào Robert. Để giúp tôi hiểu công việc của anh, anh có thể kể về lịch trình hàng ngày được không?\n" +
        "Robert: Mỗi ngày mỗi khác. Nhưng nhìn chung (generally), tôi đến chỗ làm khoảng 8h30, đi thẳng tới bàn và kiểm tra email. Tôi thường (usually) có vài email chờ sẵn. Tôi trả lời nhiều nhất có thể nhưng tới 9 giờ, khi đa số nhân viên văn phòng đến, điện thoại của tôi thường bắt đầu đổ chuông.\n" +
        "Người hỏi: Vậy anh hỗ trợ mọi người bằng cách nào?\n" +
        "Robert: Còn tùy. Thông thường (normally) tôi cố gắng đến tận bàn làm việc của họ, nhưng thỉnh thoảng (occasionally) có sự cố từ nhân viên kinh doanh khi họ đang đi gặp khách hàng bên ngoài — ví dụ lỗi laptop. Khi đó tôi phải xử lý qua điện thoại hoặc truy cập từ xa (remote access).\n" +
        "Người hỏi: Anh còn làm gì khác nữa?\n" +
        "Robert: Thỉnh thoảng (from time to time), tôi phải dự họp với các quản lý để bàn về hệ thống CNTT. Và vài lần mỗi năm, tôi trao đổi với khách đến chào bán thiết bị. Tuy nhiên tôi hầu như không bao giờ (hardly ever) ra ngoài đến chỗ họ — chỉ duy nhất một lần chạy ra cửa hàng máy tính gần đó mua dây cáp vì không kịp chờ giao hàng.",
      questions: [
        {
          id: "u1-t03-q1",
          q: "[Track 03 - Trang 5] Based on Robert's daily duties, what is his job?",
          options: ["A. An IT support technician", "B. A video game designer", "C. A chief accountant", "D. A hardware factory worker"],
          correct: 0,
          explanation: "Robert hỗ trợ nhân viên tại bàn, sửa lỗi laptop qua điện thoại/remote access → IT support technician."
        },
        {
          id: "u1-t03-q2",
          q: "[Track 03 - Trang 5] What does Robert generally do first when he arrives at work at about 8.30?",
          options: ["A. Goes straight to his desk and checks his emails", "B. Visits local computer shops to buy cables", "C. Holds a teleconference with sales clients", "D. Installs new servers in six countries"],
          correct: 0,
          explanation: "Robert nói: 'generally, I arrive at work at about 8.30, go straight to my desk and check my emails.'"
        },
        {
          id: "u1-t03-q3",
          q: "[Track 03 - Trang 5] How does Robert solve laptop problems for sales people when they are out visiting customers?",
          options: ["A. On the phone or by remote access", "B. By driving to the customer's city", "C. By mailing them a new desktop computer", "D. He asks them to wait until next month"],
          correct: 0,
          explanation: "Robert nói: 'Then I have to solve the problem on the phone or by remote access.'"
        },
        {
          id: "u1-t03-q4",
          q: "[Track 03 - Trang 5 Ex 10] How often does Robert go out to visit equipment suppliers or other companies?",
          options: ["A. Hardly ever", "B. Every morning at nine", "C. Twice a day", "D. Always"],
          correct: 0,
          explanation: "Robert nói: 'I hardly ever go out to visit them though – just once when I went to the local computer shop for a cable...'"
        }
      ]
    },
    {
      id: "pearson-u1-track04",
      trackCode: "Track 04",
      unitBadge: "Unit 1 • Trang 7 & 72",
      title: "Two People from Different IT Companies (Hội thoại giới thiệu công ty phần mềm)",
      audioScript:
        "Speaker A: So what does your company do?\n" +
        "Speaker B: Well, we mostly develop apps for Apple and Android devices – iPhones, that kind of thing.\n" +
        "Speaker A: And who are your customers?\n" +
        "Speaker B: Mm ... they could be anyone, really. For example, many are companies, wanting an app to show their products. We also do a lot of work for educational organisations. They often want apps to help people learn something.\n" +
        "Speaker A: Does your company produce any hardware?\n" +
        "Speaker B: No, that's a very different field. All our products are software. But we do work closely with hardware manufacturers to make sure our software works well.\n" +
        "Speaker A: And what are your future plans?\n" +
        "Speaker B: Good question! We have a product launch tomorrow night. Do you want to come?",
      viTranscript:
        "Người A: Công ty bạn làm về lĩnh vực gì?\n" +
        "Người B: Chúng tôi chủ yếu phát triển ứng dụng cho thiết bị Apple và Android – như iPhone chẳng hạn.\n" +
        "Người A: Khách hàng của các bạn là ai?\n" +
        "Người B: Có thể là bất kỳ ai. Ví dụ nhiều khách hàng là các công ty muốn có ứng dụng giới thiệu sản phẩm. Chúng tôi cũng làm nhiều cho các tổ chức giáo dục muốn có ứng dụng hỗ trợ học tập.\n" +
        "Người A: Công ty bạn có sản xuất phần cứng không?\n" +
        "Người B: Không, đó là lĩnh vực rất khác. Tất cả sản phẩm của chúng tôi là phần mềm, nhưng chúng tôi hợp tác chặt chẽ với các nhà sản xuất phần cứng để đảm bảo phần mềm chạy tốt.\n" +
        "Người A: Còn kế hoạch tương lai của các bạn là gì?\n" +
        "Người B: Câu hỏi hay đấy! Tối mai chúng tôi có buổi ra mắt sản phẩm mới (product launch). Bạn có muốn đến dự không?",
      questions: [
        {
          id: "u1-t04-q1",
          q: "[Track 04 - Trang 7] What does Speaker B's company mostly develop?",
          options: ["A. Apps for Apple and Android mobile devices", "B. Laptop motherboards and servers", "C. Office furniture for call centres", "D. Antivirus hardware cables"],
          correct: 0,
          explanation: "Speaker B nói: 'we mostly develop apps for Apple and Android devices – iPhones, that kind of thing.'"
        },
        {
          id: "u1-t04-q2",
          q: "[Track 04 - Trang 7] Why does Speaker B's company work closely with hardware manufacturers?",
          options: [
            "A. To make sure their software works well on the hardware",
            "B. Because they build laptop factories in six countries",
            "C. To sell second-hand monitors",
            "D. To repair office air conditioners"
          ],
          correct: 0,
          explanation: "Speaker B nói: 'All our products are software. But we do work closely with hardware manufacturers to make sure our software works well.'"
        },
        {
          id: "u1-t04-q3",
          q: "[Track 04 - Trang 7] What special event is Speaker B's company holding tomorrow night?",
          options: ["A. A product launch", "B. A cybersecurity exam", "C. An annual staff holiday", "D. A factory closing sale"],
          correct: 0,
          explanation: "Speaker B nói: 'We have a product launch tomorrow night. Do you want to come?'"
        }
      ]
    },
    {
      id: "pearson-u1-track05",
      trackCode: "Track 05",
      unitBadge: "Unit 1 • Trang 9 & 72",
      title: "Lateefa & Ivan Discussing IT Workplace Rules (Nội quy nơi làm việc)",
      audioScript:
        "Ivan: Hi, Lateefa. How's your new job?\n" +
        "Lateefa: Good, mostly, Ivan. I enjoy programming. But I had a small problem today and I wanted to call my mother. My manager heard me and told me not to! I can't even make personal phone calls!\n" +
        "Ivan: Oh dear! That's a pity. But it's the same in my office. It's OK if we use email though. No problem then.\n" +
        "Lateefa: And that's not all. When my manager came over to me, she saw I was trying to update the software to a new version. She wasn't very happy at all! She said I mustn't install anything myself, for security reasons – I have to ask the support technician to do it. That's a bit of a pain when you're busy!\n" +
        "Ivan: I guess I'm lucky! I can install apps as often as I want.\n" +
        "Lateefa: One thing's good though.\n" +
        "Ivan: What's that?\n" +
        "Lateefa: Occasionally, I can work from home. That means I don't see my manager! Great!",
      viTranscript:
        "Ivan: Chào Lateefa. Công việc mới thế nào?\n" +
        "Lateefa: Nhìn chung là tốt, Ivan ạ. Mình thích lập trình. Nhưng hôm nay có chút việc nên mình định gọi cho mẹ. Quản lý nghe thấy và bảo không được phép! Mình thậm chí không được gọi điện thoại cá nhân!\n" +
        "Ivan: Ôi tiếc thật. Nhưng văn phòng mình cũng thế. Tuy nhiên dùng email thì được, không vấn đề gì.\n" +
        "Lateefa: Chưa hết đâu. Khi quản lý đi qua thấy mình đang cố cập nhật phần mềm lên bản mới, bà ấy rất không hài lòng! Bà ấy nói mình không được tự cài bất cứ thứ gì vì lý do bảo mật — phải nhờ kỹ thuật viên hỗ trợ cài giúp. Bận rộn mà thế thì hơi phiền!\n" +
        "Ivan: Vậy mình may đấy! Mình có thể cài ứng dụng bao nhiêu tùy thích.\n" +
        "Lateefa: Dù sao cũng có một điểm tốt.\n" +
        "Ivan: Là gì vậy?\n" +
        "Lateefa: Thỉnh thoảng mình được làm việc tại nhà. Nghĩa là không phải giáp mặt quản lý! Tuyệt vời!",
      questions: [
        {
          id: "u1-t05-q1",
          q: "[Track 05 - Trang 9] Why is Lateefa NOT allowed to update or install software herself?",
          options: [
            "A. For security reasons — she must ask the support technician to do it",
            "B. Because her computer has no internet connection",
            "C. Because she does not know how to use a keyboard",
            "D. Because software updates cost ten dollars each"
          ],
          correct: 0,
          explanation: "Lateefa nói: 'She said I mustn't install anything myself, for security reasons – I have to ask the support technician to do it.'"
        },
        {
          id: "u1-t05-q2",
          q: "[Track 05 - Trang 9] What rule is the SAME in both Lateefa's and Ivan's offices?",
          options: [
            "A. Employees cannot make personal phone calls",
            "B. Employees can install any apps they want",
            "C. Nobody is allowed to send emails",
            "D. Everyone works from home every day"
          ],
          correct: 0,
          explanation: "Khi Lateefa nói 'I can't even make personal phone calls!', Ivan đáp: 'But it's the same in my office. It's OK if we use email though.'"
        },
        {
          id: "u1-t05-q3",
          q: "[Track 05 - Trang 9] What is Ivan allowed to do that Lateefa cannot do?",
          options: [
            "A. Install apps as often as he wants",
            "B. Make long personal phone calls all morning",
            "C. Shut down the company server at noon",
            "D. Take company laptops home permanently"
          ],
          correct: 0,
          explanation: "Ivan nói: 'I guess I'm lucky! I can install apps as often as I want.'"
        },
        {
          id: "u1-t05-q4",
          q: "[Track 05 - Trang 9 Ex 7] Why does Lateefa like working from home occasionally?",
          options: [
            "A. Because it means she doesn't have to see her manager",
            "B. Because she gets paid double salary",
            "C. Because she dislikes programming",
            "D. Because her home internet is faster"
          ],
          correct: 0,
          explanation: "Lateefa nói: 'Occasionally, I can work from home. That means I don't see my manager! Great!'"
        }
      ]
    },
    {
      id: "pearson-u1-track06",
      trackCode: "Track 06",
      unitBadge: "Unit 1 • Trang 10 & 72–73",
      title: "Teleconference Meeting: Replacing Slow Computers (Họp từ xa giữa Juliette, Fred và Ulrik)",
      audioScript:
        "Juliette: Hi. Juliette here, Chief Accountant. Is everyone there?\n" +
        "Fred: Yep, Fred here, Office Manager in the Manchester office.\n" +
        "Ulrik: Ulrik here, also in the Manchester office. I'm the IT Support Officer.\n" +
        "Juliette: OK. Let's start the meeting. I understand that your Design Department's computers are very slow and we need to find a solution. We don't have much money for IT equipment at the moment, I'm afraid. Any suggestions? Fred?\n" +
        "Fred: What about upgrading to a new version of Windows? A new operating system is much cheaper than buying new computers and should be faster.\n" +
        "Juliette: Good idea. How does that sound, Ulrik?\n" +
        "Ulrik: Um ... well ... I'm afraid there might be a problem. Unfortunately, the computers just won't run the new Windows well. They're just too old.\n" +
        "Fred: OK. Could we buy more memory then?\n" +
        "Ulrik: That wouldn't work either, unfortunately. We can't put any more memory in. They're already full. I really don't think that upgrading will work.\n" +
        "Juliette: That's a pity. We just don't have enough money to replace all the computers. Do you have any more ideas, Ulrik?\n" +
        "Ulrik: How about just replacing four computers for now, and the other four later? I think I can find some good deals. How does that sound, Fred?\n" +
        "Fred: Yes, um ... I think that will work. I think the designers will be happy.\n" +
        "Juliette: OK, good, that's decided then. Ulrik, send me an email when you've found a good price. Now, let's move on to the next item on the agenda, which is the cost of the new furniture.",
      viTranscript:
        "Juliette: Chào mọi người. Juliette đây, Kế toán trưởng. Mọi người có mặt đủ chưa?\n" +
        "Fred: Có mặt, Fred đây, Quản lý văn phòng chi nhánh Manchester.\n" +
        "Ulrik: Ulrik đây, cũng ở văn phòng Manchester. Tôi là Chuyên viên hỗ trợ CNTT.\n" +
        "Juliette: Bắt đầu họp nhé. Tôi được biết máy tính của Phòng Thiết kế đang rất chậm và ta cần tìm giải pháp. Tôi e là hiện tại công ty không có nhiều ngân sách cho thiết bị CNTT. Có đề xuất nào không Fred?\n" +
        "Fred: Hay là nâng cấp lên phiên bản Windows mới? Hệ điều hành mới rẻ hơn nhiều so với mua máy mới và hẳn sẽ nhanh hơn.\n" +
        "Juliette: Ý hay đấy. Anh thấy sao Ulrik?\n" +
        "Ulrik: Tôi e là có vấn đề. Tiếc là dàn máy đó quá cũ rồi nên sẽ không chạy tốt Windows mới được.\n" +
        "Fred: Vậy ta mua thêm bộ nhớ (RAM) lắp vào được không?\n" +
        "Ulrik: Rất tiếc cũng không khả thi. Không thể cắm thêm bộ nhớ được nữa vì các khe đã đầy hết rồi. Tôi thực sự nghĩ nâng cấp không hiệu quả.\n" +
        "Juliette: Tiếc thật. Chúng ta không đủ tiền thay toàn bộ máy. Anh còn ý tưởng nào không Ulrik?\n" +
        "Ulrik: Hay là trước mắt ta thay 4 máy tính trước, còn 4 máy kia thay sau? Tôi nghĩ mình có thể tìm được mức giá ưu đãi tốt. Anh thấy sao Fred?\n" +
        "Fred: Ừm, tôi nghĩ cách đó ổn đấy. Nhóm thiết kế sẽ hài lòng.\n" +
        "Juliette: Tốt, vậy chốt thế nhé. Ulrik, hãy gửi email cho tôi khi tìm được giá tốt. Giờ ta chuyển sang mục tiếp theo trong chương trình họp là chi phí nội thất mới...",
      questions: [
        {
          id: "u1-t06-q1",
          q: "[Track 06 - Trang 10 Câu 1] What was Fred's FIRST suggestion to fix the slow Design Department computers?",
          options: [
            "A. Upgrading to a new version of Windows",
            "B. Hiring four new graphic designers",
            "C. Moving the Manchester office to London",
            "D. Switching to mobile tablets immediately"
          ],
          correct: 0,
          explanation: "Fred đề xuất đầu tiên: 'What about upgrading to a new version of Windows?'"
        },
        {
          id: "u1-t06-q2",
          q: "[Track 06 - Trang 10 Câu 2] Why wouldn't upgrading to a new version of Windows work?",
          options: [
            "A. The computers are too old to run the new Windows well",
            "B. Windows does not support graphic design software",
            "C. Ulrik lost the installation disc",
            "D. The internet connection in Manchester is down"
          ],
          correct: 0,
          explanation: "Ulrik giải thích: 'Unfortunately, the computers just won't run the new Windows well. They're just too old.'"
        },
        {
          id: "u1-t06-q3",
          q: "[Track 06 - Trang 10 Câu 3 & 4] Why couldn't they follow Fred's second suggestion of buying more memory?",
          options: [
            "A. They can't put any more memory in because the computers are already full",
            "B. Memory modules are illegal to install in the UK",
            "C. Juliette wants to spend all money on new printers",
            "D. The computers don't have motherboards"
          ],
          correct: 0,
          explanation: "Ulrik giải thích: 'We can't put any more memory in. They're already full.'"
        },
        {
          id: "u1-t06-q4",
          q: "[Track 06 - Trang 10 Câu 5 & 6] Whose suggestion was finally chosen, and what was it?",
          options: [
            "A. Ulrik's suggestion: replace four computers now and the other four later",
            "B. Fred's suggestion: upgrade all eight computers to Linux",
            "C. Juliette's suggestion: buy second-hand keyboards only",
            "D. Nobody's suggestion: cancel all design projects"
          ],
          correct: 0,
          explanation: "Đề xuất của Ulrik được chọn: 'How about just replacing four computers for now, and the other four later?'"
        }
      ]
    },
    {
      id: "pearson-u2-track07",
      trackCode: "Track 07",
      unitBadge: "Unit 2 • Trang 12 & 73",
      title: "Describing the Motherboard to a New Trainee (Cấu tạo các khe cắm & cổng trên bo mạch chủ)",
      audioScript:
        "Technician: OK, see the large thing with silver-coloured edges, near the middle – well, just above the middle? That's the CPU socket, where the CPU, the central processor unit, goes. " +
        "Now, can you see the long orange and white slots to the right of the CPU? There's a white one, an orange one, then another white one and another orange one. They're for the memory – for the DIMM memory modules. " +
        "Now look at the bottom of the board. See the green and orange slots of different lengths? These are where the graphics card and things like that go. " +
        "Now, looking at the left-hand side: this is where the connectors are. The lower ones, nearer the bottom, are the audio sockets, for the sound. And above them is the Ethernet connector, where you plug the network cable in. And higher up are some USB ports, for connecting your peripherals – you know, things like your keyboard and printer. " +
        "And the hard drives and Blu-ray drive? They plug into the SATA sockets – they're the orange things in the bottom right-hand corner. See the five of them?",
      viTranscript:
        "Kỹ thuật viên: Này, em có thấy chi tiết lớn viền màu bạc ở gần giữa — hơi dịch lên phía trên một chút không? Đó là đế cắm CPU (CPU socket), nơi lắp bộ vi xử lý trung tâm.\n" +
        "Giờ nhìn sang các khe dài màu cam và trắng ở bên phải CPU nhé? Có 1 khe trắng, 1 khe cam, rồi lại 1 khe trắng và 1 khe cam. Chúng dùng để cắm bộ nhớ — các thanh nhớ DIMM.\n" +
        "Giờ nhìn xuống phía dưới bo mạch. Thấy các khe màu xanh lá và cam có độ dài khác nhau không? Đó là nơi cắm card đồ họa (graphics card) và các thẻ mở rộng tương tự.\n" +
        "Tiếp theo nhìn sang cạnh bên trái: đây là cụm cổng kết nối. Các cổng thấp hơn ở gần đáy là cổng âm thanh (audio sockets). Ngay phía trên chúng là cổng mạng Ethernet nơi cắm dây cáp mạng. Và cao hơn nữa là các cổng USB dùng kết nối thiết bị ngoại vi như bàn phím và máy in.\n" +
        "Còn ổ cứng và ổ đĩa Blu-ray thì sao? Chúng cắm vào các cổng SATA — là 5 cổng màu cam ở góc dưới cùng bên phải đấy.",
      questions: [
        {
          id: "u2-t07-q1",
          q: "[Track 07 - Trang 12] Where is the CPU socket located on the motherboard, and what does it look like?",
          options: [
            "A. A large component with silver-coloured edges just above the middle",
            "B. Five small orange connectors in the bottom right-hand corner",
            "C. Lower ports on the left-hand side for sound",
            "D. Green and orange slots at the very bottom"
          ],
          correct: 0,
          explanation: "Kỹ thuật viên mô tả: 'see the large thing with silver-coloured edges, near the middle – well, just above the middle? That's the CPU socket'."
        },
        {
          id: "u2-t07-q2",
          q: "[Track 07 - Trang 12] What goes into the long alternating white and orange slots to the right of the CPU?",
          options: [
            "A. DIMM memory modules",
            "B. Network Ethernet cables",
            "C. External printers and keyboards",
            "D. Power supply fans"
          ],
          correct: 0,
          explanation: "'can you see the long orange and white slots to the right of the CPU?... They're for the memory – for the DIMM memory modules.'"
        },
        {
          id: "u2-t07-q3",
          q: "[Track 07 - Trang 12] Which connector is located directly ABOVE the audio sockets on the left-hand side for plugging in the network cable?",
          options: [
            "A. The Ethernet connector",
            "B. The SATA socket",
            "C. The CPU socket",
            "D. The DIMM slot"
          ],
          correct: 0,
          explanation: "'The lower ones, nearer the bottom, are the audio sockets, for the sound. And above them is the Ethernet connector, where you plug the network cable in.'"
        },
        {
          id: "u2-t07-q4",
          q: "[Track 07 - Trang 12] Where do the hard drives and Blu-ray optical drive plug in?",
          options: [
            "A. Into the five orange SATA sockets in the bottom right-hand corner",
            "B. Into the USB ports higher up on the left-hand side",
            "C. Into the green graphics card slots at the bottom",
            "D. Into the audio sockets"
          ],
          correct: 0,
          explanation: "'And the hard drives and Blu-ray drive? They plug into the SATA sockets – they're the orange things in the bottom right-hand corner. See the five of them?'"
        }
      ]
    },
    {
      id: "pearson-u2-track09",
      trackCode: "Track 09",
      unitBadge: "Unit 2 • Trang 13 & 73",
      title: "Checking a Delivery Slip for Wood Publishing (Đối chiếu cấu hình lô máy tính giao sai)",
      audioScript:
        "Assistant: The shipment just arrived!\n" +
        "Manager: Great! Let's check everything's here. OK. I've got the order form here.\n" +
        "Assistant: And here's the delivery slip from the shipment.\n" +
        "Manager: Right. Let's see if they match. What's first on yours?\n" +
        "Assistant: Five laptops, each with a 2.73-gigahertz dual-core processor.\n" +
        "Manager: OK, that's fine.\n" +
        "Assistant: And 390-gigabyte drives.\n" +
        "Manager: Ah! We ordered 500-gigabyte drives. Oh dear! How much memory do they have?\n" +
        "Assistant: Eight gigabytes.\n" +
        "Manager: That's no good. We ordered 16. How about the video card?\n" +
        "Assistant: Ladeon 3850. One gigabyte.\n" +
        "Manager: Well, at least they got that one right. And the screen resolution?\n" +
        "Assistant: 15.6-inch, 1920 by 1080.\n" +
        "Manager: Hmm ... Should be 1366 by 768. I won't complain about that though.\n" +
        "Assistant: And four USB ports, no OS, one year warranty.\n" +
        "Manager: Yep, that bit's fine. How about the desktops? There should be ten of those?\n" +
        "Assistant: Yep, ten boxes.\n" +
        "Manager: And they should be 3.4 gigahertz and with eight cores.\n" +
        "Assistant: Well, they're 3.4 gigahertz all right but they seem to be quad-cores.\n" +
        "Manager: Ouch!\n" +
        "Assistant: All with two-terabyte hard drives.\n" +
        "Manager: You mean each has two drives, one terabyte each?\n" +
        "Assistant: Nope, they each have one drive, two terabytes.\n" +
        "Manager: Oh dear! Still not what we ordered. We really need the two separate internal drives. How about the graphics card?\n" +
        "Assistant: Two gigabytes. And the optical drive is a 6x Blu-ray drive. And there are four USB ports and a wi-fi card.\n" +
        "Manager: Well, they got the optical drive and the wi-fi card right, but we asked for eight USB ports! Oh dear! I'll call Dingle straight away.",
      viTranscript:
        "Trợ lý: Lô hàng vừa tới rồi!\n" +
        "Quản lý: Tuyệt! Kiểm tra đối chiếu đơn đặt hàng và phiếu giao hàng nhé.\n" +
        "Trợ lý: 5 chiếc laptop vi xử lý lõi kép 2.73 GHz, ổ cứng 390 GB, RAM 8 GB, card màn hình Ladeon 3850 1 GB, màn hình 15.6-inch độ phân giải 1920×1080.\n" +
        "Quản lý: Ổ cứng sai rồi — ta đặt ổ 500 GB! RAM cũng không ổn — ta đặt 16 GB! Độ phân giải lẽ ra là 1366×768 nhưng giao 1920×1080 nét hơn thì tôi sẽ không phàn nàn điểm đó. Còn 10 máy bàn (desktops) thì sao? Lẽ ra phải là 3.4 GHz 8 nhân (eight cores).\n" +
        "Trợ lý: Đúng 3.4 GHz nhưng lại là 4 nhân (quad-cores). Mỗi máy có 1 ổ cứng 2 TB (thay vì 2 ổ rời 1 TB), ổ đĩa quang 6× Blu-ray, Wi-Fi card và 4 cổng USB.\n" +
        "Quản lý: Không ổn rồi! Ta cần 2 ổ cứng gắn trong tách rời (mỗi ổ 1 TB) và 8 cổng USB chứ không phải 4 cổng! Tôi phải gọi cho nhà cung cấp Dingle ngay lập tức.",
      questions: [
        {
          id: "u2-t09-q1",
          q: "[Track 09 - Trang 13] What drive capacity and RAM size did Wood Publishing ACTUALLY order for the five laptops?",
          options: [
            "A. 500 GB drives and 16 GB of RAM (instead of 390 GB drives and 8 GB RAM)",
            "B. 390 GB drives and 4 GB of RAM",
            "C. 2 TB drives and 32 GB of RAM",
            "D. 120 GB drives and 8 GB of RAM"
          ],
          correct: 0,
          explanation: "Manager nói: 'We ordered 500-gigabyte drives... How much memory do they have? — Eight gigabytes. — That's no good. We ordered 16.'"
        },
        {
          id: "u2-t09-q2",
          q: "[Track 09 - Trang 13] Why won't the IT manager complain about the laptop screen resolution error?",
          options: [
            "A. Because they received higher 1920 × 1080 screens instead of the 1366 × 768 screens ordered",
            "B. Because laptops do not need screens",
            "C. Because the screens are broken anyway",
            "D. Because Dingle Digital gave them twenty free monitors"
          ],
          correct: 0,
          explanation: "Assistant đọc '15.6-inch, 1920 × 1080'; Manager đáp: 'Hmm ... Should be 1366 × 768. I won't complain about that though' (được giao màn hình Full HD cao hơn cấu hình đặt)."
        },
        {
          id: "u2-t09-q3",
          q: "[Track 09 - Trang 13] Which THREE specifications were wrong on the 10 Domination 8720 desktop computers?",
          options: [
            "A. Quad-core instead of 8-core CPU; one 2 TB drive instead of two 1 TB drives; 4 USB ports instead of 8",
            "B. Wrong graphics card, missing Wi-Fi card, and wrong Blu-ray drive",
            "C. Only 5 boxes delivered, wrong operating system, and no warranty",
            "D. Dual-core 2.73 GHz CPU, 8 GB RAM, and no power cable"
          ],
          correct: 0,
          explanation: "Ba lỗi trên lô máy bàn: (1) giao quad-core thay vì eight cores, (2) giao 1 ổ 2TB thay vì 2 ổ rời 1TB, (3) giao 4 cổng USB thay vì 8 cổng USB."
        }
      ]
    },
    {
      id: "pearson-u2-track10",
      trackCode: "Track 10",
      unitBadge: "Unit 2 • Trang 15 & 73",
      title: "GUI Instructions: Finding Disk 0 Install Date (Hướng dẫn thao tác giao diện kiểm tra ngày cài đặt ổ đĩa)",
      audioScript:
        "Technician: OK, so first, can you see 'Computer' in the left-hand pane?\n" +
        "User: Er ... mm ... no, I don't think so.\n" +
        "Technician: OK, can you scroll up to the top?\n" +
        "User: Ah, yes. I can see it now.\n" +
        "Technician: Now, right-click on that and a menu will appear. Just select 'Manage'. There may be a short wait but a box should appear. Can you see where it says 'Storage', in the left-hand pane?\n" +
        "User: Yep.\n" +
        "Technician: Just to the left of that is a little box with a plus sign. Click on that. And a new icon will appear, labelled 'Disk management'. Click on that and a list of your drives will appear in the centre pane. How many are there?\n" +
        "User: There are two: 'Disk 0' and 'Disk 1'.\n" +
        "Technician: I see. Now, just right-click where it says 'Disk 0' and choose 'Properties' from the menu. Then, from the box that appears, choose the 'Details' tab. Then you'll see a drop-down menu. In that drop-down menu, select 'Install date'. It's about half way down. You'll probably have to scroll down a bit. What date does it say?\n" +
        "User: 7 December 2011.\n" +
        "Technician: OK. Thanks very much.",
      viTranscript:
        "Kỹ thuật viên: Đầu tiên, bạn có thấy mục 'Computer' ở khung bên trái không? Hãy cuộn lên trên cùng nhé. Giờ nhấp chuột phải vào đó và chọn 'Manage'. Trong hộp thoại hiện ra, nhìn mục 'Storage' ở khung bên trái, bấm vào ô dấu cộng nhỏ bên cạnh rồi bấm vào biểu tượng 'Disk management'. Danh sách ổ đĩa sẽ hiện ở khung giữa — có mấy ổ vậy?\n" +
        "Người dùng: Có hai ổ: 'Disk 0' và 'Disk 1'.\n" +
        "Kỹ thuật viên: Giờ nhấp chuột phải vào chữ 'Disk 0' và chọn 'Properties'. Trong cửa sổ hiện ra, chọn thẻ 'Details', mở menu thả xuống và cuộn xuống khoảng giữa danh sách để chọn 'Install date'. Nó ghi ngày bao nhiêu?\n" +
        "Người dùng: Ngày 7 tháng 12 năm 2011.",
      questions: [
        {
          id: "u2-t10-q1",
          q: "[Track 10 - Trang 15 Ex 4] What specific piece of information is the help desk technician looking for?",
          options: [
            "A. The install date of Disk 0 (7 December 2011)",
            "B. The user's email password",
            "C. The price of a new Blu-ray drive",
            "D. The screen resolution of the projector"
          ],
          correct: 0,
          explanation: "Kỹ thuật viên hướng dẫn mở Properties -> Details -> Install date của Disk 0 và hỏi 'What date does it say?' -> '7 December 2011'."
        },
        {
          id: "u2-t10-q2",
          q: "[Track 10 - Trang 15 Ex 5] What is the CORRECT chronological order of the GUI instructions heard in Track 10?",
          options: [
            "A. Scroll up to the top → Select 'Manage' → Right-click 'Disk 0' → Choose 'Properties' → Choose 'Details' tab → Select 'Install date'",
            "B. Select 'Install date' → Choose 'Details' tab → Scroll up to the top → Select 'Manage'",
            "C. Right-click 'Disk 0' → Select 'Manage' → Scroll up to the top → Choose 'Properties'",
            "D. Choose 'Properties' → Select 'Install date' → Right-click 'Disk 0' → Choose 'Details' tab"
          ],
          correct: 0,
          explanation: "Thứ tự 6 bước đúng trong Bài tập 5 Trang 15: (1) Can you scroll up to the top? → (2) Just select 'Manage' → (3) Just right-click where it says 'Disk 0' → (4) Choose 'Properties' → (5) Choose the 'Details' tab → (6) Select 'Install date'."
        }
      ]
    },
    {
      id: "pearson-u2-track11",
      trackCode: "Track 11",
      unitBadge: "Unit 2 • Trang 19 & 73–74",
      title: "Spokesperson Speech: 'Why Open Source Is a Bad Idea' (Lập luận bảo vệ phần mềm độc quyền)",
      audioScript:
        "Spokesperson: We've come across a few organisations recently who have been using open source software. We think this is a big mistake. Why? Well, there are several reasons.\n" +
        "First, there's the issue of cost. Many people think that open source software is cheaper than proprietary software. However, this is not true. Yes, it costs less to buy to begin with, but that's not the only cost. There's also the cost of training and the cost of support. A lot of proprietary software is very common, so there are many people who already know how to use it. But open source is often unfamiliar, so additional training is required. Also, open source operating system providers often make their money by charging for support; but if you buy proprietary software, support is free.\n" +
        "Secondly, companies that produce proprietary software can pay salaries to their software developers. This means that proprietary software is usually better, with more features, a better-looking user interface and fewer bugs.\n" +
        "Finally, with operating systems, there is one major disadvantage of open source systems. Most commercial software doesn't run on open source operating systems. Open source applications for word processing do exist but for others, such as design and video editing, they are not very good. For those purposes, the industry standard is to use proprietary software.",
      viTranscript:
        "Người phát ngôn: Gần đây chúng tôi gặp một số tổ chức sử dụng phần mềm mã nguồn mở và cho rằng đó là sai lầm lớn vì 3 lý do:\n" +
        "Thứ nhất là vấn đề chi phí: Nhiều người tưởng mã nguồn mở rẻ hơn phần mềm độc quyền (proprietary software), nhưng không đúng. Chi phí mua ban đầu thấp hơn nhưng còn chi phí đào tạo và hỗ trợ. Phần mềm độc quyền rất phổ biến nên nhiều người đã biết dùng và được hỗ trợ miễn phí; còn mã nguồn mở ít quen thuộc nên tốn chi phí đào tạo thêm và các nhà cung cấp hệ điều hành mở thường thu phí hỗ trợ kỹ thuật.\n" +
        "Thứ hai: Các công ty phần mềm độc quyền trả lương cho lập trình viên, nghĩa là sản phẩm thường tốt hơn, nhiều tính năng hơn, giao diện đẹp hơn và ít lỗi (fewer bugs) hơn.\n" +
        "Cuối cùng: Hầu hết phần mềm thương mại không chạy trên hệ điều hành mã nguồn mở. Các ứng dụng mở cho thiết kế đồ họa và dựng video chưa tốt, nên tiêu chuẩn ngành (industry standard) cho các mục đích đó vẫn là phần mềm độc quyền.",
      questions: [
        {
          id: "u2-t11-q1",
          q: "[Track 11 - Trang 19] According to the spokesperson, why isn't open source software truly cheaper than proprietary software?",
          options: [
            "A. Because organisations must pay extra for staff training and technical support",
            "B. Because open source CDs cost thousands of dollars to buy initially",
            "C. Because open source requires eight USB ports on every PC",
            "D. Because proprietary software developers work without salaries"
          ],
          correct: 0,
          explanation: "Diễn giả giải thích: 'Yes, it costs less to buy to begin with, but that's not the only cost. There's also the cost of training and the cost of support... open source operating system providers often make their money by charging for support; but if you buy proprietary software, support is free.'"
        },
        {
          id: "u2-t11-q2",
          q: "[Track 11 - Trang 19] What quality advantages does the speaker claim proprietary software has because developers are paid salaries?",
          options: [
            "A. More features, a better-looking user interface, and fewer bugs",
            "B. No need for an operating system or hard drive",
            "C. Smaller monitor sizes and slower processors",
            "D. Automatic hardware manufacturing"
          ],
          correct: 0,
          explanation: "'companies that produce proprietary software can pay salaries to their software developers. This means that proprietary software is usually better, with more features, a better-looking user interface and fewer bugs.'"
        },
        {
          id: "u2-t11-q3",
          q: "[Track 11 - Trang 19] For which specialized areas does the speaker state that proprietary software is the industry standard?",
          options: [
            "A. Graphics design and video editing",
            "B. Simple plain-text typing only",
            "C. Plugging in power cables",
            "D. Cleaning dust from keyboards"
          ],
          correct: 0,
          explanation: "'Open source applications for word processing do exist but for others, such as design and video editing, they are not very good. For those purposes, the industry standard is to use proprietary software.'"
        }
      ]
    }
  ],

  // ==========================================================================
  // II. NGÂN HÀNG CÂU HỎI LISTENING MCQ CHO ĐỀ KIỂM TRA THỬ 70 CÂU (PART 1A: CÂU 1–10)
  // ==========================================================================
  get listeningMcqs() {
    const fromTextbook = [];
    (this.textbookListeningTracks || []).forEach(tr => {
      // Tách từng đoạn lời thoại hoặc toàn đoạn của Track để phát âm sát thực tế trong phòng thi
      (tr.questions || []).forEach(qObj => {
        fromTextbook.push({
          id: qObj.id,
          unitBadge: tr.trackCode + " • " + tr.unitBadge.split("•")[0].trim(),
          audioScript: tr.audioScript.replace(/\n+/g, " "),
          viTranscript: tr.viTranscript,
          q: qObj.q.replace(/^\[[^\]]+\]\s*/, ""),
          options: qObj.options,
          correct: qObj.correct,
          explanation: qObj.explanation
        });
      });
    });

    return [...fromTextbook, ...(this._extraUnitsListeningMcqs || [])];
  },

  _extraUnitsListeningMcqs: [
    {
      id: "lis-u3-1",
      unitBadge: "Unit 3",
      audioScript: "In a star network topology, all workstations are connected to a central hub or switch. If one cable fails, the rest of the network continues operating normally.",
      viTranscript: "Trong mạng hình sao, tất cả máy trạm kết nối vào bộ chuyển mạch trung tâm. Nếu một dây cáp hỏng, phần còn lại của mạng vẫn hoạt động bình thường.",
      q: "What happens in a star network if a single workstation cable fails?",
      options: ["A. All servers shut down immediately", "B. The rest of the network keeps working normally", "C. Every user loses their password", "D. The WAN turns into Bluetooth"],
      correct: 1,
      explanation: "Nếu 1 dây cáp lẻ bị hỏng trong mạng hình sao thì các máy còn lại vẫn hoạt động bình thường."
    },
    {
      id: "lis-u4-1",
      unitBadge: "Unit 4",
      audioScript: "In our employee database table, the Employee ID column serves as the primary key so that every staff record can be uniquely identified.",
      viTranscript: "Trong bảng CSDL nhân viên, cột Mã nhân viên đóng vai trò là khóa chính để mỗi bản ghi nhân sự được định danh duy nhất.",
      q: "Which column is used as the primary key in the employee table?",
      options: ["A. First Name", "B. Office Floor", "C. Employee ID", "D. Lunch Menu"],
      correct: 2,
      explanation: "'the Employee ID column serves as the primary key'."
    },
    {
      id: "lis-u5-1",
      unitBadge: "Unit 5",
      audioScript: "When evaluating enterprise software, don't look only at the initial purchase price. Calculate the total cost of ownership, including maintenance, training, and annual upgrades.",
      viTranscript: "Khi đánh giá phần mềm doanh nghiệp, đừng chỉ nhìn giá mua ban đầu. Hãy tính tổng chi phí sở hữu (TCO), bao gồm bảo trì, đào tạo và nâng cấp hàng năm.",
      q: "What does Total Cost of Ownership (TCO) include besides the initial price?",
      options: ["A. Maintenance, training, and annual upgrades", "B. Free movie tickets", "C. Only the first day of electricity", "D. Office furniture rental"],
      correct: 0,
      explanation: "TCO bao gồm chi phí ban đầu cộng với bảo trì, đào tạo và nâng cấp hàng năm."
    },
    {
      id: "lis-u6-1",
      unitBadge: "Unit 6",
      audioScript: "To connect four regional offices in one high-definition video conference, our dedicated room uses a Multipoint Control Unit to bridge all video streams.",
      viTranscript: "Để kết nối 4 văn phòng khu vực trong cùng một cuộc họp hội nghị truyền hình HD, phòng chuyên dụng dùng bộ điều khiển đa điểm (MCU).",
      q: "What device bridges multiple locations in the video conference?",
      options: ["A. A Multipoint Control Unit (MCU)", "B. A flatbed scanner", "C. A spare laptop battery", "D. A barcode label"],
      correct: 0,
      explanation: "'uses a Multipoint Control Unit to bridge all video streams'."
    },
    {
      id: "lis-u7-1",
      unitBadge: "Unit 7",
      audioScript: "According to our Gantt chart, alpha testing finishes on Friday, and the release candidate version will be deployed on Monday for final user approval.",
      viTranscript: "Theo biểu đồ Gantt, kiểm thử alpha kết thúc vào thứ Sáu và bản ứng viên phát hành (RC) sẽ triển khai vào thứ Hai để người dùng phê duyệt.",
      q: "When will the release candidate version be deployed?",
      options: ["A. Last Tuesday", "B. On Friday morning", "C. On Monday", "D. Next month"],
      correct: 2,
      explanation: "'the release candidate version will be deployed on Monday'."
    },
    {
      id: "lis-u8-1",
      unitBadge: "Unit 8",
      audioScript: "If Tier 1 help desk staff cannot resolve a network fault within twenty minutes, they must log all symptoms in the support ticket and escalate it to Tier 2 specialists.",
      viTranscript: "Nếu nhân viên hỗ trợ Tier 1 không xử lý được lỗi mạng trong 20 phút, họ phải ghi triệu chứng vào phiếu hỗ trợ và chuyển cấp lên chuyên gia Tier 2.",
      q: "What must Tier 1 staff do if an issue isn't solved within 20 minutes?",
      options: ["A. Delete the support ticket", "B. Escalate the ticket to Tier 2 specialists", "C. Tell the customer to buy a new building", "D. Unplug the call center phones"],
      correct: 1,
      explanation: "'log all symptoms in the support ticket and escalate it to Tier 2 specialists'."
    }
  ],

  // ==========================================================================
  // III. PART 1B — NGHE ĐIỀN TỪ GIÁO TRÌNH PEARSON (CÂU 11 – 20 TRONG ĐỀ THI 70 CÂU)
  // ==========================================================================
  listeningGapTalks: [
    {
      id: "pearson-gap-track02",
      title: "Unit 1 Track 02 — Six IT Professionals Introducing Their Jobs (Trang 4–5 & 72)",
      unitBadge: "Pearson Audio • Track 02",
      wordBank: [
        "software", "supervise", "projects", "money", "install",
        "diagnose", "databases", "maintain", "specifications", "analyst"
      ],
      fullAudioText:
        "1. Hi there. I'm Maria. I have a great job. I write software for the company's computers. " +
        "2. Hi. I'm Ahmed. I supervise a team of technical support people. When our customers have a problem, we help them to get things working again. " +
        "3. Hello. Freddy here. I work for XBM Technology. I'm responsible for our IT projects. I have to plan projects and make sure they're finished on time, and also that they don't cost too much money! It's a very stressful job! " +
        "4. My name's Hana. Hi! I look after all the computers in the company's offices. I set up new computers, install software and generally keep everything working. And if someone has trouble with their computer, it's me who has to diagnose the problem and fix it. Oh, my job title: I'm a support technician. " +
        "5. Hiya! My name's Timothy but most people just call me Tim. In my job, I design databases, then develop them and later maintain them. " +
        "6. Hello. I'm Sophie. I have a very interesting job. When a company wants us to write software for them, I visit them and find out exactly what they need. Then I write specifications for the software. Our software developers then write the software to match the specifications. My job title is systems analyst.",
      paragraphs: [
        "1. Maria: Hi there. I'm Maria. I have a great job. I write {{11}} for the company's computers. 2. Ahmed: Hi. I'm Ahmed. I {{12}} a team of technical support people. When our customers have a problem, we help them to get things working again.",
        "3. Freddy: Hello. Freddy here. I work for XBM Technology. I'm responsible for our IT {{13}}. I have to plan projects and make sure they're finished on time, and also that they don't cost too much {{14}}! 4. Hana: I look after all the computers in the company's offices. I set up new computers, {{15}} software and generally keep everything working. And if someone has trouble with their computer, it's me who has to {{16}} the problem and fix it.",
        "5. Tim: In my job, I design {{17}}, then develop them and later {{18}} them. 6. Sophie: When a company wants us to write software for them, I visit them and find out exactly what they need. Then I write {{19}} for the software. My job title is systems {{20}}."
      ],
      vnTranscript:
        "Nguyên văn Track 02 (Trang 72): Maria viết phần mềm (software); Ahmed giám sát (supervise) nhóm hỗ trợ kỹ thuật; Freddy chịu trách nhiệm dự án CNTT (projects) đúng hạn và không tốn quá nhiều tiền (money); Hana cài đặt (install) phần mềm và chẩn đoán (diagnose) sự cố; Tim thiết kế cơ sở dữ liệu (databases) và bảo trì (maintain) chúng; Sophie viết đặc tả kỹ thuật (specifications) với chức danh chuyên viên phân tích hệ thống (systems analyst).",
      blanks: [
        { num: 11, answer: "software", vnMeaning: "phần mềm" },
        { num: 12, answer: "supervise", vnMeaning: "giám sát" },
        { num: 13, answer: "projects", vnMeaning: "các dự án" },
        { num: 14, answer: "money", vnMeaning: "tiền / chi phí" },
        { num: 15, answer: "install", vnMeaning: "cài đặt" },
        { num: 16, answer: "diagnose", vnMeaning: "chẩn đoán lỗi" },
        { num: 17, answer: "databases", vnMeaning: "cơ sở dữ liệu" },
        { num: 18, answer: "maintain", vnMeaning: "bảo trì" },
        { num: 19, answer: "specifications", vnMeaning: "đặc tả yêu cầu" },
        { num: 20, answer: "analyst", vnMeaning: "chuyên viên phân tích" }
      ]
    },
    {
      id: "pearson-gap-track06",
      title: "Unit 1 Track 06 — Teleconference Meeting on Slow Design Computers (Trang 10 & 72–73)",
      unitBadge: "Pearson Audio • Track 06",
      wordBank: [
        "slow", "solution", "upgrading", "operating", "old",
        "memory", "full", "replacing", "deals", "agenda"
      ],
      fullAudioText:
        "Juliette: OK. Let's start the meeting. I understand that your Design Department's computers are very slow and we need to find a solution. We don't have much money for IT equipment at the moment, I'm afraid. Any suggestions? Fred? " +
        "Fred: What about upgrading to a new version of Windows? A new operating system is much cheaper than buying new computers and should be faster. " +
        "Ulrik: Um, well, I'm afraid there might be a problem. Unfortunately, the computers just won't run the new Windows well. They're just too old. " +
        "Fred: OK. Could we buy more memory then? " +
        "Ulrik: That wouldn't work either, unfortunately. We can't put any more memory in. They're already full. I really don't think that upgrading will work. " +
        "Juliette: That's a pity. We just don't have enough money to replace all the computers. Do you have any more ideas, Ulrik? " +
        "Ulrik: How about just replacing four computers for now, and the other four later? I think I can find some good deals. " +
        "Juliette: OK, good, that's decided then. Ulrik, send me an email when you've found a good price. Now, let's move on to the next item on the agenda, which is the cost of the new furniture.",
      paragraphs: [
        "Juliette: OK. Let's start the meeting. I understand that your Design Department's computers are very {{11}} and we need to find a {{12}}. We don't have much money for IT equipment at the moment, I'm afraid. Fred: What about {{13}} to a new version of Windows? A new {{14}} system is much cheaper than buying new computers.",
        "Ulrik: Unfortunately, the computers just won't run the new Windows well. They're just too {{15}}. Fred: OK. Could we buy more {{16}} then? Ulrik: That wouldn't work either. We can't put any more memory in. They're already {{17}}.",
        "Ulrik: How about just {{18}} four computers for now, and the other four later? I think I can find some good {{19}}. Juliette: OK, good, that's decided then. Now, let's move on to the next item on the {{20}}, which is the cost of the new furniture."
      ],
      vnTranscript:
        "Nguyên văn Track 06 (Trang 72–73): Cuộc họp từ xa giữa Juliette (Kế toán trưởng), Fred (Quản lý văn phòng Manchester) và Ulrik (Chuyên viên hỗ trợ IT) bàn giải pháp cho dàn máy tính quá chậm của Phòng Thiết kế khi ngân sách hạn hẹp.",
      blanks: [
        { num: 11, answer: "slow", vnMeaning: "chậm" },
        { num: 12, answer: "solution", vnMeaning: "giải pháp" },
        { num: 13, answer: "upgrading", vnMeaning: "nâng cấp" },
        { num: 14, answer: "operating", vnMeaning: "hệ điều hành (operating system)" },
        { num: 15, answer: "old", vnMeaning: "cũ" },
        { num: 16, answer: "memory", vnMeaning: "bộ nhớ (RAM)" },
        { num: 17, answer: "full", vnMeaning: "đầy" },
        { num: 18, answer: "replacing", vnMeaning: "thay thế" },
        { num: 19, answer: "deals", vnMeaning: "mức giá ưu đãi tốt" },
        { num: 20, answer: "agenda", vnMeaning: "chương trình nghị sự cuộc họp" }
      ]
    },
    {
      id: "pearson-gap-track03",
      title: "Unit 1 Track 03 — Robert's Daily Routine as an IT Support Technician (Trang 5 & 72)",
      unitBadge: "Pearson Audio • Track 03",
      wordBank: [
        "desk", "emails", "ringing", "visit", "sales",
        "laptop", "remote", "meetings", "equipment", "cable"
      ],
      fullAudioText:
        "Well, every day is different. But generally, I arrive at work at about 8.30, go straight to my desk and check my emails. I usually have a few of them. I reply to as many as I can but by nine, when most of the office staff arrive, my phone generally starts ringing. " +
        "I normally try to visit people at their desk but occasionally, problems come in from sales people while they are out visiting customers – problems with their laptop, for instance. Then I have to solve the problem on the phone or by remote access. " +
        "Well, from time to time, I have to attend meetings with managers and talk about our IT systems. And a few times every year, I speak to visitors who are selling equipment we might want to buy. I hardly ever go out to visit them though – just once when I went to the local computer shop for a cable because we couldn't wait for delivery.",
      paragraphs: [
        "Generally, I arrive at work at about 8.30, go straight to my {{11}} and check my {{12}}. I reply to as many as I can but by nine, when most of the office staff arrive, my phone generally starts {{13}}.",
        "I normally try to {{14}} people at their desk but occasionally, problems come in from {{15}} people while they are out visiting customers – problems with their {{16}}, for instance. Then I have to solve the problem on the phone or by {{17}} access.",
        "From time to time, I have to attend {{18}} with managers and talk about our IT systems. And a few times every year, I speak to visitors who are selling {{19}} we might want to buy. I hardly ever go out to visit them though – just once when I went to the local computer shop for a {{20}} because we couldn't wait for delivery."
      ],
      vnTranscript:
        "Nguyên văn Track 03 (Trang 72): Lịch trình làm việc hàng ngày của Robert — kiểm tra email lúc 8h30, điện thoại đổ chuông lúc 9h, hỗ trợ tại bàn hoặc qua remote access cho nhân viên kinh doanh, thỉnh thoảng họp với quản lý về hệ thống CNTT.",
      blanks: [
        { num: 11, answer: "desk", vnMeaning: "bàn làm việc" },
        { num: 12, answer: "emails", vnMeaning: "thư điện tử" },
        { num: 13, answer: "ringing", vnMeaning: "đổ chuông" },
        { num: 14, answer: "visit", vnMeaning: "đến gặp / ghé chỗ" },
        { num: 15, answer: "sales", vnMeaning: "nhân viên kinh doanh (sales people)" },
        { num: 16, answer: "laptop", vnMeaning: "máy tính xách tay" },
        { num: 17, answer: "remote", vnMeaning: "truy cập từ xa (remote access)" },
        { num: 18, answer: "meetings", vnMeaning: "các cuộc họp" },
        { num: 19, answer: "equipment", vnMeaning: "thiết bị" },
        { num: 20, answer: "cable", vnMeaning: "dây cáp" }
      ]
    },
    {
      id: "pearson-gap-track07",
      title: "Unit 2 Track 07 — Describing the Motherboard to a New Trainee (Trang 12 & 73)",
      unitBadge: "Pearson Audio • Track 07",
      wordBank: [
        "socket", "processor", "memory", "graphics", "audio",
        "Ethernet", "network", "peripherals", "printer", "SATA"
      ],
      fullAudioText:
        "OK, see the large thing with silver-coloured edges, near the middle – well, just above the middle? That's the CPU socket, where the CPU, the central processor unit, goes. Now, can you see the long orange and white slots to the right of the CPU? They're for the memory – for the DIMM memory modules. Now look at the bottom of the board. See the green and orange slots of different lengths? These are where the graphics card and things like that go. Now, looking at the left-hand side: this is where the connectors are. The lower ones, nearer the bottom, are the audio sockets, for the sound. And above them is the Ethernet connector, where you plug the network cable in. And higher up are some USB ports, for connecting your peripherals – you know, things like your keyboard and printer. And the hard drives and Blu-ray drive? They plug into the SATA sockets – they're the orange things in the bottom right-hand corner.",
      paragraphs: [
        "OK, see the large thing with silver-coloured edges, just above the middle? That's the CPU {{11}}, where the central {{12}} unit goes. Now, can you see the long orange and white slots to the right of the CPU? They're for the {{13}} – for the DIMM memory modules.",
        "Now look at the bottom of the board. See the green and orange slots of different lengths? These are where the {{14}} card and things like that go. Looking at the left-hand side: the lower ones, nearer the bottom, are the {{15}} sockets, for the sound. And above them is the {{16}} connector, where you plug the {{17}} cable in.",
        "And higher up are some USB ports, for connecting your {{18}} – you know, things like your keyboard and {{19}}. And the hard drives and Blu-ray drive? They plug into the {{20}} sockets in the bottom right-hand corner."
      ],
      vnTranscript:
        "Nguyên văn Track 07 (Trang 73): Kỹ thuật viên hướng dẫn thực tập sinh nhận diện đế cắm CPU (CPU socket), khe RAM DIMM, khe cắm card đồ họa (graphics card), cổng âm thanh (audio sockets), cổng mạng Ethernet, cổng USB cho thiết bị ngoại vi (peripherals) và 5 cổng SATA màu cam cho ổ cứng/Blu-ray.",
      blanks: [
        { num: 11, answer: "socket", vnMeaning: "đế cắm (CPU socket)" },
        { num: 12, answer: "processor", vnMeaning: "bộ vi xử lý (central processor unit)" },
        { num: 13, answer: "memory", vnMeaning: "bộ nhớ" },
        { num: 14, answer: "graphics", vnMeaning: "đồ họa (graphics card)" },
        { num: 15, answer: "audio", vnMeaning: "âm thanh (audio sockets)" },
        { num: 16, answer: "Ethernet", vnMeaning: "cổng mạng Ethernet" },
        { num: 17, answer: "network", vnMeaning: "cáp mạng (network cable)" },
        { num: 18, answer: "peripherals", vnMeaning: "thiết bị ngoại vi" },
        { num: 19, answer: "printer", vnMeaning: "máy in" },
        { num: 20, answer: "SATA", vnMeaning: "chuẩn cắm ổ cứng SATA" }
      ]
    },
    {
      id: "pearson-gap-track11",
      title: "Unit 2 Track 11 — Why Open Source Is a Bad Idea (Trang 19 & 73–74)",
      unitBadge: "Pearson Audio • Track 11",
      wordBank: [
        "cheaper", "training", "support", "salaries", "features",
        "interface", "bugs", "commercial", "editing", "proprietary"
      ],
      fullAudioText:
        "First, there's the issue of cost. Many people think that open source software is cheaper than proprietary software. However, this is not true. Yes, it costs less to buy to begin with, but that's not the only cost. There's also the cost of training and the cost of support. Also, open source operating system providers often make their money by charging for support; but if you buy proprietary software, support is free. " +
        "Secondly, companies that produce proprietary software can pay salaries to their software developers. This means that proprietary software is usually better, with more features, a better-looking user interface and fewer bugs. " +
        "Finally, most commercial software doesn't run on open source operating systems. Open source applications for word processing do exist but for others, such as design and video editing, they are not very good. For those purposes, the industry standard is to use proprietary software.",
      paragraphs: [
        "First, there's the issue of cost. Many people think that open source software is {{11}} than proprietary software. However, this is not true. There's also the cost of {{12}} and the cost of {{13}}.",
        "Secondly, companies that produce proprietary software can pay {{14}} to their software developers. This means that proprietary software is usually better, with more {{15}}, a better-looking user {{16}} and fewer {{17}}.",
        "Finally, most {{18}} software doesn't run on open source operating systems. Open source applications for word processing do exist but for others, such as design and video {{19}}, they are not very good. For those purposes, the industry standard is to use {{20}} software."
      ],
      vnTranscript:
        "Nguyên văn Track 11 (Trang 73–74): Bài phát biểu phản biện phần mềm mã nguồn mở về chi phí đào tạo & hỗ trợ, lương lập trình viên giúp phần mềm độc quyền có nhiều tính năng/giao diện đẹp/ít lỗi hơn, và tính tương thích với phần mềm thiết kế & dựng video thương mại.",
      blanks: [
        { num: 11, answer: "cheaper", vnMeaning: "rẻ hơn" },
        { num: 12, answer: "training", vnMeaning: "đào tạo" },
        { num: 13, answer: "support", vnMeaning: "hỗ trợ kỹ thuật" },
        { num: 14, answer: "salaries", vnMeaning: "tiền lương" },
        { num: 15, answer: "features", vnMeaning: "các tính năng" },
        { num: 16, answer: "interface", vnMeaning: "giao diện (user interface)" },
        { num: 17, answer: "bugs", vnMeaning: "lỗi phần mềm" },
        { num: 18, answer: "commercial", vnMeaning: "thương mại" },
        { num: 19, answer: "editing", vnMeaning: "chỉnh sửa / dựng (video editing)" },
        { num: 20, answer: "proprietary", vnMeaning: "độc quyền / thương mại có bản quyền" }
      ]
    }
  ],

  // ==========================================================================
  // IV. BÀI ĐỌC HIỂU GIÁO TRÌNH GỐC PEARSON & CÁC CHƯƠNG (PART 3B: READING COMPREHENSION)
  // ==========================================================================
  readingComprehensionSets: [
    {
      id: "pearson-rc-u1-p6",
      title: "IT Organisations: Company Profiles — Futachiba, IBGroup & Digital World (Trang 6)",
      unitBadge: "Pearson Reading • Unit 1 Trang 6",
      isPearsonOriginal: true,
      paragraphs: [
        "Futachiba: Futachiba is a leading international provider of computer hardware. The company is among the top five suppliers internationally of servers and among the top ten manufacturers of laptop computers. We have production facilities in six countries and we sell our products to almost every country in the world. With service centres in all our major markets, we provide a very high level of customer service.",
        "IBGroup: We are a fast-growing private company that supplies cloud computing services internationally. Our products include online office applications such as word processing, spreadsheet, presentation and database programs, which people can use on the internet anywhere and at any time. Our clients include major corporations, as well as many small and medium-sized companies.",
        "Digital World: At Digital World we proudly design the most popular games in the world! We are excited every day by the great feedback we get from our favourite people: our game-playing customers. You can play our award-winning games on all the major computer operating systems, including Windows and Mac OS. Many of them are also available for Apple iOS and Android. Our wonderful staff started developing games in 2005 and continue to work on new, highly entertaining products. We expect to launch the next version of our biggest game, War of the Suns, next month."
      ],
      viTranslation:
        "Futachiba: Futachiba là nhà cung cấp phần cứng máy tính quốc tế hàng đầu. Công ty nằm trong top 5 nhà cung cấp máy chủ quốc tế và top 10 nhà sản xuất máy tính xách tay. Chúng tôi có các cơ sở sản xuất (nhà máy) tại 6 quốc gia và bán sản phẩm tới hầu hết mọi quốc gia trên thế giới. Với các trung tâm dịch vụ tại tất cả thị trường lớn, chúng tôi cung cấp dịch vụ khách hàng chất lượng rất cao.\n\n" +
        "IBGroup: Chúng tôi là công ty tư nhân đang phát triển nhanh, chuyên cung cấp dịch vụ điện toán đám mây quốc tế. Sản phẩm của chúng tôi gồm các ứng dụng văn phòng trực tuyến như soạn thảo văn bản, bảng tính, thuyết trình và cơ sở dữ liệu mà mọi người có thể sử dụng trên Internet ở bất cứ đâu, bất cứ lúc nào. Khách hàng của chúng tôi gồm các tập đoàn lớn cũng như nhiều doanh nghiệp vừa và nhỏ.\n\n" +
        "Digital World: Tại Digital World, chúng tôi tự hào thiết kế những trò chơi phổ biến nhất thế giới! Bạn có thể chơi các tựa game đạt giải thưởng của chúng tôi trên mọi hệ điều hành máy tính lớn gồm Windows và Mac OS, cùng nhiều game trên Apple iOS và Android. Đội ngũ nhân viên bắt đầu phát triển game từ năm 2005 và dự kiến sẽ ra mắt (launch) phiên bản tiếp theo của tựa game lớn nhất — War of the Suns — vào tháng tới.",
      questions: [
        {
          q: "[Trang 6 - Reading 3.1] Which company is getting bigger (fast-growing)?",
          options: ["A. IBGroup", "B. Futachiba", "C. Digital World", "D. XBM Digital"],
          correct: 0,
          explanation: "Trong đoạn IBGroup có câu đầu tiên: 'We are a fast-growing private company...' (công ty tư nhân đang phát triển nhanh / mở rộng)."
        },
        {
          q: "[Trang 6 - Reading 3.2] Which company or companies develop software?",
          options: [
            "A. IBGroup and Digital World",
            "B. Futachiba only",
            "C. Futachiba and IBGroup",
            "D. None of the three companies"
          ],
          correct: 0,
          explanation: "IBGroup cung cấp ứng dụng văn phòng trực tuyến (word processing, spreadsheet, presentation, database programs) và Digital World phát triển phần mềm trò chơi (games); còn Futachiba chuyên về phần cứng (computer hardware)."
        },
        {
          q: "[Trang 6 - Reading 3.3] Which company makes things (has production facilities) in more than one country?",
          options: ["A. Futachiba", "B. IBGroup", "C. Digital World", "D. Apple iOS"],
          correct: 0,
          explanation: "Trong đoạn Futachiba nêu rõ: 'We have production facilities in six countries' (có nhà máy sản xuất tại 6 quốc gia)."
        },
        {
          q: "[Trang 6 - Reading 3.4] Which company has a new product to launch next month?",
          options: ["A. Digital World", "B. Futachiba", "C. IBGroup", "D. PDS Limited"],
          correct: 0,
          explanation: "Câu cuối đoạn Digital World: 'We expect to launch the next version of our biggest game, War of the Suns, next month.'"
        },
        {
          q: "[Trang 6 - Reading 3.5] Which company sells software for use on the internet (cloud computing services)?",
          options: ["A. IBGroup", "B. Futachiba", "C. Digital World", "D. Manchester Office"],
          correct: 0,
          explanation: "IBGroup cung cấp 'cloud computing services... online office applications... which people can use on the internet anywhere and at any time.'"
        }
      ]
    },
    {
      id: "pearson-rc-u1-p8",
      title: "IT Workplace Rules: XBM Digital IT Security Memo (Trang 8)",
      unitBadge: "Pearson Reading • Unit 1 Trang 8",
      isPearsonOriginal: true,
      paragraphs: [
        "FROM: Chief Information Officer | TO: All staff | DATE: 16 June | SUBJECT: IT security",
        "As you know, many new staff have joined us at XBM Digital recently, so now is a good time for a reminder about some of our rules. Security is important, and these rules will help us to keep our IT systems and data secure.",
        "Firstly, passwords are important for keeping the network secure. Don't use common words or numbers as passwords, such as birthdays or names of your children. Passwords must be alphanumeric and be at least eight characters long. You need to change your password every month or more frequently. Also, you should not share it with anyone, including your colleagues."
      ],
      viTranslation:
        "TỪ: Giám đốc Thông tin (CIO) | GỬI: Toàn thể nhân viên | NGÀY: 16 tháng 6 | CHỦ ĐỀ: Bảo mật CNTT\n\n" +
        "Như các bạn đã biết, gần đây có nhiều nhân viên mới gia nhập XBM Digital, vì vậy đây là thời điểm thích hợp để nhắc lại một số nội quy của chúng ta. Bảo mật rất quan trọng và các quy tắc này sẽ giúp giữ an toàn cho hệ thống CNTT cùng dữ liệu của công ty.\n\n" +
        "Thứ nhất, mật khẩu đóng vai trò quan trọng để bảo vệ mạng lưới an toàn. Không dùng các từ hoặc con số phổ biến làm mật khẩu, chẳng hạn như ngày sinh hay tên con cái của bạn. Mật khẩu bắt buộc phải bao gồm cả chữ và số (alphanumeric) và dài ít nhất 8 ký tự. Bạn cần đổi mật khẩu mỗi tháng hoặc thường xuyên hơn. Ngoài ra, bạn không nên chia sẻ mật khẩu với bất kỳ ai, kể cả đồng nghiệp.",
      questions: [
        {
          q: "[Trang 8 - Memo] Why did the Chief Information Officer send this memo on 16 June?",
          options: [
            "A. Because many new staff have joined XBM Digital recently and need a reminder about security rules",
            "B. Because the company is launching a new video game next month",
            "C. Because all office computers broke down yesterday",
            "D. Because XBM Digital is closing its service centres"
          ],
          correct: 0,
          explanation: "Câu đầu thông báo nêu rõ: 'many new staff have joined us at XBM Digital recently, so now is a good time for a reminder about some of our rules.'"
        },
        {
          q: "[Trang 8 - Vocab 3.1] In the memo, which job title refers to the \"person in charge of IT\"?",
          options: [
            "A. Chief Information Officer",
            "B. Sales Representative",
            "C. Chief Accountant",
            "D. Game Tester"
          ],
          correct: 0,
          explanation: "Bài tập 3 câu 1 trang 8: 'person in charge of IT' = 'Chief Information Officer' (Giám đốc Thông tin - người gửi bản ghi nhớ)."
        },
        {
          q: "[Trang 8 - Memo] Which of the following should employees NOT use as a password?",
          options: [
            "A. Common words or numbers such as birthdays or children's names",
            "B. Alphanumeric combinations",
            "C. Passwords with eight or more characters",
            "D. Unique secret strings changed monthly"
          ],
          correct: 0,
          explanation: "Đoạn 2 nêu rõ: 'Don't use common words or numbers as passwords, such as birthdays or names of your children.'"
        },
        {
          q: "[Trang 8 - Vocab 3.6] What does the word \"alphanumeric\" in the memo mean?",
          options: [
            "A. Having both letters and numbers",
            "B. Having only capital letters",
            "C. Shorter than four characters",
            "D. Shared with all office colleagues"
          ],
          correct: 0,
          explanation: "Bài tập 3 câu 6 trang 8: 'alphanumeric' = bao gồm cả chữ cái và chữ số (having letters and numbers)."
        },
        {
          q: "[Trang 8 - Memo] Who are employees allowed to share their password with?",
          options: [
            "A. No one — not even their colleagues",
            "B. Any colleague in the same department",
            "C. New staff who joined recently",
            "D. Visiting equipment suppliers"
          ],
          correct: 0,
          explanation: "Câu cuối bản ghi nhớ: 'Also, you should not share it with anyone, including your colleagues.'"
        }
      ]
    },
    {
      id: "pearson-rc-u2-p16",
      title: "Multimedia Hardware: Connecting a Laptop to a Projector — Email to Kamal (Trang 16)",
      unitBadge: "Pearson Reading • Unit 2 Trang 16",
      isPearsonOriginal: true,
      paragraphs: [
        "Subject: Connecting a projector | From: Natasha | To: Kamal",
        "Hi Kamal, It should be quite easy to connect your laptop to a projector. First, check that both the laptop and the projector are off. Then connect the projector cable to the laptop: just plug it into the video socket. Most laptops have one, usually at the back or side. After that, insert the projector's power cable into a power socket and turn on the computer and the projector.",
        "Next, the computer has to find out the projector's resolution: press the 'Function' key ('Fn') on the laptop and, at the same time, press the key with a picture of a screen on it. The 'Fn' key is usually on the bottom left, near the 'Shift' key, and the key with the screen picture on it is usually on the top row of keys, on the left. Don't forget to switch off the equipment and unplug the projector from the computer when you've finished. Best wishes, Natasha"
      ],
      viTranslation:
        "Chủ đề: Kết nối máy chiếu\nChào Kamal, Việc kết nối laptop của bạn với máy chiếu khá dễ dàng. Đầu tiên, hãy kiểm tra chắc chắn cả laptop lẫn máy chiếu đều đang tắt. Sau đó nối dây cáp máy chiếu vào laptop: chỉ cần cắm nó vào cổng video (thường nằm ở mặt sau hoặc cạnh bên laptop). Tiếp theo, cắm dây nguồn của máy chiếu vào ổ điện và bật cả máy tính lẫn máy chiếu lên.\n\nKế tiếp, máy tính cần nhận diện độ phân giải của máy chiếu: hãy nhấn phím 'Function' ('Fn' — thường nằm ở góc dưới bên trái gần phím 'Shift') đồng thời nhấn phím có biểu tượng màn hình (thường nằm ở hàng phím trên cùng bên trái). Đừng quên tắt thiết bị và rút cáp máy chiếu khỏi máy tính khi bạn đã sử dụng xong. Thân mến, Natasha.",
      questions: [
        {
          q: "[Trang 16 - Reading 4] What must Kamal check FIRST before plugging the projector cable into his laptop?",
          options: [
            "A. That both the laptop and the projector are switched off",
            "B. That both devices are already connected to Wi-Fi",
            "C. That the 'Fn' key is held down for ten minutes",
            "D. That the operating system DVD is in the drive"
          ],
          correct: 0,
          explanation: "Câu hướng dẫn đầu tiên trong email: 'First, check that both the laptop and the projector are off.'"
        },
        {
          q: "[Trang 16 - Reading 4] Where should Kamal plug the projector cable on his laptop?",
          options: [
            "A. Into the video socket (usually at the back or side)",
            "B. Into the microphone audio jack",
            "C. Into the internal DIMM memory slot",
            "D. Into the wall electricity socket"
          ],
          correct: 0,
          explanation: "'Then connect the projector cable to the laptop: just plug it into the video socket. Most laptops have one, usually at the back or side.'"
        },
        {
          q: "[Trang 16 - Reading 4] Why does Kamal need to press the 'Fn' key and the screen-picture key at the same time?",
          options: [
            "A. So that the computer can find out the projector's resolution",
            "B. To partition the hard drive into two parts",
            "C. To shut down the projector immediately",
            "D. To uninstall proprietary software"
          ],
          correct: 0,
          explanation: "'Next, the computer has to find out the projector's resolution: press the Function key (Fn) on the laptop and, at the same time, press the key with a picture of a screen on it.'"
        },
        {
          q: "[Trang 17 - Vocab 5 & 6] In Natasha's email, which prepositional phrases are grammatically correct?",
          options: [
            "A. connect to / plug into / unplug from / disconnect from",
            "B. connect from / plug out / unplug into / disconnect to",
            "C. connect at / plug with / unplug for / disconnect of",
            "D. connect in / plug from / unplug to / disconnect into"
          ],
          correct: 0,
          explanation: "Bài tập 6 Trang 17: 1. connect to, 2. plug into, 3. unplug from, 4. disconnect from."
        },
        {
          q: "[Trang 16 - Reading 4] What should Kamal remember to do when he has finished using the projector?",
          options: [
            "A. Switch off the equipment and unplug the projector from the computer",
            "B. Leave the projector running overnight",
            "C. Press 'F2' to open the BIOS settings",
            "D. Format the laptop's boot drive"
          ],
          correct: 0,
          explanation: "Câu cuối email: 'Don't forget to switch off the equipment and unplug the projector from the computer when you've finished.'"
        }
      ]
    },
    {
      id: "pearson-rc-u2-p18",
      title: "Operating Systems: Steps in Reinstalling an Operating System (Trang 18)",
      unitBadge: "Pearson Reading • Unit 2 Trang 18",
      isPearsonOriginal: true,
      paragraphs: [
        "Step 1: Before you start, back up everything. Step 2: First, put the installation DVD into the optical drive. Then reboot the computer while you press the 'F2' key. The BIOS will now start. Step 3: In the BIOS, set the first boot drive to DVD. Then reboot again.",
        "Step 4: This time, the computer will boot from the DVD and installation will begin. Step 5: Near the start of the process, it will ask you to agree to the licence terms. Step 6: During the process, the computer will restart by itself several times.",
        "Step 7: Near the end of the process, you can partition the hard drives. Step 8: At the end of the process, the operating system will ask for the product key, time, date, network type and details for user accounts."
      ],
      viTranslation:
        "Quy trình chuẩn 8 bước cài đặt lại hệ điều hành (Trang 18):\n" +
        "1. Trước khi bắt đầu, hãy sao lưu (back up) toàn bộ dữ liệu.\n" +
        "2. Đặt đĩa DVD cài đặt vào ổ quang, sau đó khởi động lại máy trong khi nhấn phím 'F2' để vào BIOS.\n" +
        "3. Trong BIOS, thiết lập ổ khởi động đầu tiên (first boot drive) là ổ DVD rồi khởi động lại lần nữa.\n" +
        "4. Lần này máy tính sẽ khởi động từ đĩa DVD và quá trình cài đặt bắt đầu.\n" +
        "5. Gần đầu quá trình, hệ thống yêu cầu bạn đồng ý với các điều khoản bản quyền (licence terms).\n" +
        "6. Trong quá trình cài, máy tính sẽ tự khởi động lại vài lần.\n" +
        "7. Gần cuối quá trình, bạn có thể phân vùng ổ cứng (partition the hard drives).\n" +
        "8. Ở bước cuối cùng, hệ điều hành sẽ yêu cầu nhập mã bản quyền sản phẩm (product key), giờ, ngày, loại mạng và thông tin tài khoản người dùng (user accounts).",
      questions: [
        {
          q: "[Trang 18 - Reading 1] What is the VERY FIRST thing you must do before reinstalling an operating system?",
          options: [
            "A. Back up everything so that you don't lose data",
            "B. Enter the product key and user account details",
            "C. Partition the hard drive immediately",
            "D. Unplug the monitor cable"
          ],
          correct: 0,
          explanation: "Bước số 1 Trang 18: 'Before you start, back up everything' (copy data to another place so that you don't lose it)."
        },
        {
          q: "[Trang 18 - Reading 1 & Vocab 2.3] Why do you press the 'F2' key while rebooting the computer?",
          options: [
            "A. To enter the BIOS (the built-in software that controls how the computer starts up)",
            "B. To find out a projector's screen resolution",
            "C. To eject the power supply unit",
            "D. To delete the licence terms"
          ],
          correct: 0,
          explanation: "'reboot the computer while you press the F2 key. The BIOS will now start' (Language Ex 3: Press F2 while rebooting the computer to enter the BIOS)."
        },
        {
          q: "[Trang 18 - Vocab 2.2] Which verb means \"split a hard drive into parts that act like separate drives\"?",
          options: ["A. partition", "B. reboot", "C. back up", "D. launch"],
          correct: 0,
          explanation: "Bài Vocabulary 2 câu 2 Trang 18: 'split a hard drive into parts that act like separate drives' = 'partition'."
        },
        {
          q: "[Trang 18 - Vocab 2.5] What comes with software to prove that you are the legal owner?",
          options: ["A. A product key", "B. A SATA socket", "C. A scroll bar", "D. A radio button"],
          correct: 0,
          explanation: "Bài Vocabulary 2 câu 5 Trang 18: 'software comes with this to show you are the owner' = 'product key'."
        },
        {
          q: "[Trang 18 - Reading 1] When does the operating system ask for the product key, time, date, network type and user account details?",
          options: [
            "A. At the end of the installation process",
            "B. Before putting the installation DVD into the optical drive",
            "C. Inside the BIOS boot menu before installation starts",
            "D. Only when uninstalling the operating system"
          ],
          correct: 0,
          explanation: "Bước số 8 (cuối cùng): 'At the end of the process, the operating system will ask for the product key, time, date, network type and details for user accounts.'"
        }
      ]
    },
    {
      id: "pearson-rc-u2-p19",
      title: "Business Matters: \"Open source: the way forward?\" & Yuriko's OS Recommendation (Trang 19)",
      unitBadge: "Pearson Reading • Unit 2 Trang 19",
      isPearsonOriginal: true,
      paragraphs: [
        "With open source software, what do people think about first? Money, usually, because open source software is free. But this isn't the only important thing. First, there is freedom from the software vendors. Organisations say that freedom is the number one reason to choose open source software. With open source software, an organisation doesn't have to follow the software vendor's decisions. With proprietary software the vendor controls software updates. For example, users can't add features to proprietary software themselves but they can add features to open source software.",
        "Also, with open source software companies have more control of their data. Proprietary software often stores data in special ways that only the vendor understands. So, when a company wants to change to another vendor's software, moving the data to the new software can be very difficult. Open source software is different; open source software vendors explain their data clearly and openly so that they are not a secret. Because of this, moving data isn't a problem.",
        "Sometimes people worry about open source operating systems. They think that their favourite software won't run on open source operating systems. However, this isn't true because there is a lot of office software, such as word processors and spreadsheets, for open source operating systems. In fact, there are many kinds of this software and they work well. It is only special areas, such as graphics design, where proprietary software is clearly better."
      ],
      viTranslation:
        "Khi nhắc đến phần mềm mã nguồn mở, người ta thường nghĩ tới điều gì đầu tiên? Thường là tiền bạc, vì mã nguồn mở miễn phí. Nhưng đó không phải yếu tố quan trọng duy nhất. Trước hết là sự tự do khỏi các nhà cung cấp phần mềm. Các tổ chức cho biết sự tự do mới là lý do số một để chọn mã nguồn mở: tổ chức không bị phụ thuộc vào quyết định của hãng, và người dùng có thể tự thêm tính năng vào phần mềm mở (điều không thể làm với phần mềm độc quyền).\n\n" +
        "Ngoài ra, doanh nghiệp kiểm soát dữ liệu của mình tốt hơn. Phần mềm độc quyền thường lưu dữ liệu theo định dạng riêng mà chỉ hãng đó hiểu, khiến việc chuyển dữ liệu sang phần mềm hãng khác rất khó khăn. Ngược lại, phần mềm mã nguồn mở giải thích cấu trúc dữ liệu công khai và rõ ràng nên việc di chuyển dữ liệu không thành vấn đề.\n\n" +
        "Đôi khi người ta lo rằng phần mềm quen thuộc không chạy trên hệ điều hành mở. Thực tế có rất nhiều phần mềm văn phòng (soạn thảo văn bản, bảng tính) hoạt động rất tốt trên hệ điều hành mã nguồn mở. Chỉ ở những lĩnh vực chuyên biệt như thiết kế đồ họa (graphics design) thì phần mềm độc quyền mới vượt trội rõ rệt.",
      questions: [
        {
          q: "[Trang 19 - Reading 2] According to organisations in the article, what is the NUMBER ONE reason to choose open source software?",
          options: [
            "A. Freedom from software vendors' decisions (and the ability to add features themselves)",
            "B. Receiving free computer hardware from vendors",
            "C. Superior graphics design tools like Photoshop",
            "D. Secret proprietary data formats"
          ],
          correct: 0,
          explanation: "Đoạn 1 nêu rõ: 'Organisations say that freedom is the number one reason to choose open source software.'"
        },
        {
          q: "[Trang 19 - Reading 2] Why can moving data to another vendor's software be very difficult when using proprietary software?",
          options: [
            "A. Because proprietary software often stores data in special ways that only the vendor understands",
            "B. Because proprietary software deletes all files every month",
            "C. Because hard drives cannot store proprietary files",
            "D. Because open source vendors keep data formats secret"
          ],
          correct: 0,
          explanation: "Đoạn 2 giải thích: 'Proprietary software often stores data in special ways that only the vendor understands. So... moving the data to the new software can be very difficult.'"
        },
        {
          q: "[Trang 19 - Reading 2] What kinds of applications work well on open source operating systems according to paragraph 3?",
          options: [
            "A. Office software such as word processors and spreadsheets",
            "B. None at all — no office software exists for open source OS",
            "C. Only specialized commercial graphics software like Photoshop",
            "D. Only BIOS firmware installers"
          ],
          correct: 0,
          explanation: "Đoạn 3 nêu rõ: 'there is a lot of office software, such as word processors and spreadsheets, for open source operating systems... and they work well.'"
        },
        {
          q: "[Trang 19 - Reading 2] In which special area does the article admit that proprietary software is clearly better?",
          options: [
            "A. Graphics design",
            "B. Basic word processing",
            "C. Simple spreadsheets",
            "D. Moving open data between vendors"
          ],
          correct: 0,
          explanation: "Câu cuối bài viết: 'It is only special areas, such as graphics design, where proprietary software is clearly better.'"
        },
        {
          q: "[Trang 19 - Ex 5 Yuriko's Email] An advertising company is replacing computers for its administration staff (office work) and design staff (who must keep using Photoshop). Based on the article, what is the most logical OS recommendation?",
          options: [
            "A. Use an open source OS for the administration office (to save cost/gain freedom) and a proprietary OS for the design office (to run Photoshop)",
            "B. Install an open source OS on the design computers only and proprietary OS for nobody",
            "C. Remove operating systems from both offices",
            "D. Stop using Photoshop in the design department"
          ],
          correct: 0,
          explanation: "Kết hợp bài đọc & Email của Yuriko (Trang 19 Ex 5): nhân viên hành chính dùng tốt ứng dụng văn phòng trên Open Source OS, còn nhân viên thiết kế cần giữ Photoshop (graphics design) nên cần Proprietary OS → dùng kết hợp cả hai ('some of each')."
        }
      ]
    },
    {
      id: "rc-set-1",
      title: "Enterprise Network Architectures and Security Protocols",
      unitBadge: "Reading • Unit 3",
      paragraphs: [
        "Modern organizations rely on well-structured computer networks to share digital resources and maintain seamless communication. Inside an office building, a Local Area Network (LAN) typically connects workstations, printers, and Network Attached Storage (NAS) devices through high-speed Ethernet cables or encrypted Wi-Fi access points. Most corporate LANs adopt a star topology, in which every device links directly to a central switch. This layout isolates cable faults effectively: if a single workstation cable fails, other employees continue working without interruption, although a failure in the central switch itself will halt communication across that segment.",
        "When an enterprise expands across multiple cities or countries, individual LANs are interconnected over a Wide Area Network (WAN), often utilizing Virtual Private Networks (VPNs) to encrypt sensitive traffic traveling over the public internet. Network administrators enforce strict access control policies to defend against unauthorized entry and malware."
      ],
      viTranslation:
        "Các tổ chức hiện đại dựa vào mạng máy tính có cấu trúc chặt chẽ để chia sẻ tài nguyên số và duy trì liên lạc thông suốt. Bên trong tòa nhà văn phòng, mạng cục bộ (LAN) kết nối máy trạm, máy in và thiết bị NAS. Hầu hết mạng LAN doanh nghiệp dùng mô hình hình sao nối vào switch trung tâm: nếu một cáp máy lẻ hỏng thì các máy khác vẫn làm việc bình thường, nhưng nếu switch trung tâm hỏng thì phân đoạn mạng đó sẽ dừng giao tiếp.\n\nKhi doanh nghiệp mở rộng ra nhiều thành phố hoặc quốc gia, các mạng LAN được nối qua mạng diện rộng (WAN), thường dùng VPN để mã hóa dữ liệu nhạy cảm đi qua Internet công cộng.",
      questions: [
        {
          q: "What is the main advantage of using a star topology in a corporate LAN?",
          options: [
            "A. A single workstation cable fault does not disrupt the rest of the network",
            "B. It eliminates the need for any central switch or hub",
            "C. It allows computers to operate without electrical power",
            "D. It replaces all Wide Area Networks worldwide"
          ],
          correct: 0,
          explanation: "'if a single workstation cable fails, other employees continue working without interruption'."
        },
        {
          q: "When would communication across a star-network segment stop completely?",
          options: [
            "A. When one office printer runs out of paper",
            "B. When the central switch itself fails",
            "C. When an employee logs out in the evening",
            "D. When a laptop connects to Wi-Fi"
          ],
          correct: 1,
          explanation: "'a failure in the central switch itself will halt communication across that segment'."
        },
        {
          q: "How do companies protect sensitive data traveling between offices in different cities?",
          options: [
            "A. By sending all files as public social media posts",
            "B. By using VPNs to encrypt traffic over a WAN",
            "C. By turning off password authentication",
            "D. By removing all routers from headquarters"
          ],
          correct: 1,
          explanation: "'utilizing Virtual Private Networks (VPNs) to encrypt sensitive traffic'."
        },
        {
          q: "The word \"halt\" in paragraph 1 is closest in meaning to ________.",
          options: ["A. stop", "B. accelerate", "C. purchase", "D. compress"],
          correct: 0,
          explanation: "'halt' = làm ngừng lại ('stop')."
        },
        {
          q: "Which device is connected to the LAN for shared network storage?",
          options: [
            "A. A Network Attached Storage (NAS) device",
            "B. A barcode price tag",
            "C. An analog wristwatch",
            "D. A paper shredder"
          ],
          correct: 0,
          explanation: "Đoạn 1 nêu rõ: 'connects workstations, printers, and Network Attached Storage (NAS) devices'."
        }
      ]
    },
    {
      id: "rc-set-3",
      title: "Software Development Lifecycle and Tiered IT Support",
      unitBadge: "Reading • Unit 7 & Unit 8",
      paragraphs: [
        "Delivering reliable business software requires both a disciplined Software Development Lifecycle (SDLC) and a responsive post-launch support structure. During the planning and analysis stages, project managers and consultants gather user requirements and schedule milestones on a Gantt chart. Developers then build the system architecture, write modular code, and conduct iterative debugging. Before official deployment, an alpha version is tested internally, followed by a beta or release candidate (RC) version evaluated by selected end users.",
        "To handle enquiries efficiently after launch, enterprises organize their IT help desk into multiple tiers. Tier 1 technicians record every incident in an issue tracking system, assign a support ticket number, and resolve routine problems like password resets. Complex bugs or hardware failures requiring on-site motherboard replacement are escalated to Tier 2 and Tier 3 specialists."
      ],
      viTranslation:
        "Phát triển phần mềm doanh nghiệp đòi hỏi quy trình SDLC chặt chẽ và hệ thống hỗ trợ phân tầng sau triển khai. Quản lý dự án lập mốc tiến độ trên biểu đồ Gantt, lập trình viên gỡ lỗi, kiểm thử bản alpha nội bộ rồi đến bản beta / release candidate (RC). Sau khi ra mắt, bộ phận Help Desk chia nhiều Tier: Tier 1 tạo phiếu hỗ trợ trên hệ thống theo dõi sự cố và xử lý lỗi cơ bản; các lỗi phức tạp hoặc thay bo mạch chủ tại chỗ được chuyển cấp (escalate) lên Tier 2 và Tier 3.",
      questions: [
        {
          q: "What tool do project managers use to schedule milestones during the planning stage?",
          options: ["A. A Gantt chart", "B. A barcode scanner", "C. An NFC terminal", "D. A power supply unit"],
          correct: 0,
          explanation: "'schedule milestones on a Gantt chart'."
        },
        {
          q: "What happens after internal alpha testing is completed?",
          options: [
            "A. All source code is permanently deleted",
            "B. A beta or release candidate (RC) version is evaluated by selected users",
            "C. The company shuts down its help desk",
            "D. Tier 1 technicians rewrite the database engine"
          ],
          correct: 1,
          explanation: "'followed by a beta or release candidate (RC) version evaluated by selected end users'."
        },
        {
          q: "Which task is typically handled directly by Tier 1 help desk technicians?",
          options: [
            "A. Routine password resets and recording support tickets",
            "B. Manufacturing silicon microchips",
            "C. Replacing server motherboards on-site",
            "D. Negotiating corporate real estate leases"
          ],
          correct: 0,
          explanation: "Tier 1 ghi nhận sự cố, cấp support ticket và xử lý các lỗi thường gặp như password resets."
        },
        {
          q: "When is a support ticket escalated to Tier 2 or Tier 3 specialists?",
          options: [
            "A. Whenever a user forgets their username",
            "B. When an issue involves complex bugs or serious hardware failures",
            "C. Before any support ticket number is created",
            "D. Only when the system is running smoothly"
          ],
          correct: 1,
          explanation: "'Complex bugs or hardware failures requiring on-site motherboard replacement are escalated to Tier 2 and Tier 3 specialists'."
        },
        {
          q: "The word \"enquiries\" in paragraph 2 refers to ________.",
          options: [
            "A. user requests for help or information",
            "B. wireless network cables",
            "C. spreadsheet multiplication formulas",
            "D. spare laptop batteries"
          ],
          correct: 0,
          explanation: "'enquiries' là các yêu cầu hỗ trợ / câu hỏi từ người dùng."
        }
      ]
    }
  ],

  // ==========================================================================
  // V. CÂU HỎI NGỮ PHÁP & TỪ VỰNG LỌC BỔ SUNG TỪ GIÁO TRÌNH PEARSON UNIT 1 (TRANG 5, 6, 7, 8, 10)
  // ==========================================================================
  textbookGrammarMcqs: [
    {
      id: "pearson-u1-gr-1",
      unitBadge: "Pearson U1 • Trang 5",
      q: "Choose the sentence with the CORRECT position of the adverb of frequency (Language: Expressing frequency, p.5):",
      options: [
        "A. Zafia almost always checks her email first thing in the morning.",
        "B. Zafia checks almost always her email first thing in the morning.",
        "C. Zafia checks her email almost always in the first thing morning.",
        "D. Almost always Zafia check her email first thing in the morning."
      ],
      correct: 0,
      explanation: "Theo khung Language Trang 5: Trạng từ chỉ tần suất (almost always, usually, hardly ever...) đứng TRƯỚC động từ thường ('Zafia almost always checks her email first thing in the morning')."
    },
    {
      id: "pearson-u1-gr-2",
      unitBadge: "Pearson U1 • Trang 5",
      q: "Pawel takes IT training courses ________. (Time expressions go at the beginning or end of a sentence, p.5)",
      options: [
        "A. two or three times a year",
        "B. hardly ever",
        "C. almost always",
        "D. never"
      ],
      correct: 0,
      explanation: "Theo khung Language Trang 5: Cụm từ chỉ thời gian (once a week, from time to time, two or three times a year) đứng ở đầu hoặc cuối câu: 'Pawel takes training courses two or three times a year.'"
    },
    {
      id: "pearson-u1-gr-3",
      unitBadge: "Pearson U1 • Trang 6",
      q: "In the Futachiba company profile (p.6), which phrase means \"factories where hardware is made\"?",
      options: [
        "A. production facilities",
        "B. service centres",
        "C. online office applications",
        "D. support tickets"
      ],
      correct: 0,
      explanation: "Bài Vocabulary 2.3 Trang 6: 'factories (Futachiba)' = 'production facilities' ('We have production facilities in six countries')."
    },
    {
      id: "pearson-u1-gr-4",
      unitBadge: "Pearson U1 • Trang 6",
      q: "In the Digital World profile (p.6), which verb means \"start selling a new product for the first time\"?",
      options: ["A. launch", "B. diagnose", "C. supervise", "D. reboot"],
      correct: 0,
      explanation: "Bài Vocabulary 2.7 Trang 6: 'start selling a new product (Digital World)' = 'launch' ('We expect to launch the next version of our biggest game...')."
    },
    {
      id: "pearson-u1-gr-5",
      unitBadge: "Pearson U1 • Trang 6",
      q: "In the IBGroup profile (p.6), using software that runs and stores information on the internet is called ________.",
      options: ["A. cloud computing", "B. motherboard servicing", "C. cable crimping", "D. local partitioning"],
      correct: 0,
      explanation: "Bài Vocabulary 2.5 Trang 6: 'using software that runs and stores information on the internet (IBGroup)' = 'cloud computing'."
    },
    {
      id: "pearson-u1-gr-6",
      unitBadge: "Pearson U1 • Trang 7",
      q: "Complete the Present Simple question from Track 04 (p.7): \"So ________ (your company / do)?\"",
      options: [
        "A. what does your company do",
        "B. what do your company does",
        "C. what is your company do",
        "D. how your company does"
      ],
      correct: 0,
      explanation: "Theo khung Present simple questions Trang 7: từ để hỏi + do/does + chủ ngữ + động từ nguyên mẫu → 'So what does your company do?'"
    },
    {
      id: "pearson-u1-gr-7",
      unitBadge: "Pearson U1 • Trang 7",
      q: "Complete the Yes/No question from Track 04 (p.7): \"________ any hardware?\"",
      options: [
        "A. Does your company produce",
        "B. Do your company produces",
        "C. Is your company produce",
        "D. Does your company produces"
      ],
      correct: 0,
      explanation: "Chủ ngữ số ít 'your company' dùng trợ động từ 'Does' + động từ nguyên mẫu 'produce': 'Does your company produce any hardware?'"
    },
    {
      id: "pearson-u1-gr-8",
      unitBadge: "Pearson U1 • Trang 7",
      q: "According to the Pronunciation & Language box on page 7, which intonation is used for Yes/No questions such as \"Do you work with small companies?\"?",
      options: [
        "A. Rising intonation (↗)",
        "B. Falling intonation (↘)",
        "C. Flat silent tone",
        "D. Whispered tone"
      ],
      correct: 0,
      explanation: "Khung Language Trang 7 nêu rõ: 'For Yes/No questions (questions we can answer with yes or no), we use rising (↗) intonation. For questions that begin with a question word, we use falling (↘) intonation.'"
    },
    {
      id: "pearson-u1-gr-9",
      unitBadge: "Pearson U1 • Trang 8",
      q: "Passwords ________ be at least eight characters long, and you ________ share your password with other people. (Language: Rules, p.8)",
      options: [
        "A. must / mustn't",
        "B. can / have to",
        "C. shouldn't / must",
        "D. may / need to"
      ],
      correct: 0,
      explanation: "Theo khung Rules Trang 8: dùng 'must' để diễn tả nghĩa vụ bắt buộc và 'mustn't / Don't' để diễn tả điều cấm trong quy định bảo mật."
    },
    {
      id: "pearson-u1-gr-10",
      unitBadge: "Pearson U1 • Trang 10",
      q: "Complete the meeting suggestion (Language: Making suggestions, p.10): \"How about ________ a new technician?\"",
      options: ["A. hiring", "B. hire", "C. to hire", "D. hired"],
      correct: 0,
      explanation: "Theo khung Making suggestions Trang 10: sau 'How about / What about' bắt buộc dùng V-ing ('How about hiring a new technician?')."
    },
    {
      id: "pearson-u1-gr-11",
      unitBadge: "Pearson U1 • Trang 10",
      q: "Which expression is used in a meeting to politely disagree with an idea? (Language, p.10)",
      options: [
        "A. There's a problem with that idea, I'm afraid. We're cutting costs at the moment.",
        "B. Your suggestion is terrible and wrong!",
        "C. Don't speak in this meeting!",
        "D. I order you to stop talking."
      ],
      correct: 0,
      explanation: "Theo khung Language Trang 10: dùng 'I'm afraid...' kèm lý do để từ chối/không đồng tình một cách lịch sự trong cuộc họp."
    },
    {
      id: "pearson-u1-gr-12",
      unitBadge: "Pearson U1 • Trang 10",
      q: "In a formal business meeting, what are \"minutes\" and an \"agenda\"? (Meetings Vocabulary, p.10)",
      options: [
        "A. An agenda is the list of topics to discuss; minutes are the official written record of the meeting",
        "B. Both refer to the cost of office furniture",
        "C. They are types of antivirus software",
        "D. They are computer motherboard cables"
      ],
      correct: 0,
      explanation: "Thuật ngữ họp doanh nghiệp Trang 10: 'agenda' là chương trình nghị sự (các mục sẽ bàn), 'minutes' là biên bản cuộc họp, còn 'chairperson' là chủ tọa."
    },
    // --- UNIT 2 PEARSON GRAMMAR & VOCABULARY (TRANG 12 -> TRANG 18) ---
    {
      id: "pearson-u2-gr-1",
      unitBadge: "Pearson U2 • Trang 12",
      q: "How is the decimal measurement \"0.54 millimetres\" pronounced correctly in technical English? (Language: Large and small numbers, p.12)",
      options: [
        "A. 'nought point five four millimetres' (or 'point five four millimetres')",
        "B. 'nought point fifty-four millimetres'",
        "C. 'zero comma fifty-four millimetres'",
        "D. 'fifty-four kilobytes'"
      ],
      correct: 0,
      explanation: "Theo khung Language Trang 12: Với số thập phân, đọc 'point' và đọc rời từng chữ số phía sau ('nought point five four' hoặc 'point five four', KHÔNG đọc 'nought point fifty-four')."
    },
    {
      id: "pearson-u2-gr-2",
      unitBadge: "Pearson U2 • Trang 12",
      q: "Classify these hardware items: Which one is ONLY an internal component (I) and NOT a peripheral (P) or storage device (S)? (Vocabulary 2, p.12)",
      options: [
        "A. Power supply unit (PSU)",
        "B. External drive",
        "C. Keyboard",
        "D. Monitor"
      ],
      correct: 0,
      explanation: "Bài Vocabulary 2 Trang 12: 'power supply unit' là linh kiện bên trong thùng máy (Internal component - I); keyboard/monitor là thiết bị ngoại vi (P); external drive là ngoại vi + lưu trữ (P, S)."
    },
    {
      id: "pearson-u2-gr-3",
      unitBadge: "Pearson U2 • Trang 13",
      q: "Match the metric prefixes to the numbers: 1,000,000,000,000 (10¹²) is ________ and 0.000000001 (10⁻⁹) is ________. (Ex 4, p.13)",
      options: [
        "A. tera- / nano-",
        "B. giga- / micro-",
        "C. mega- / milli-",
        "D. quad- / dual-"
      ],
      correct: 0,
      explanation: "Bài tập 4 Trang 13: 1,000,000,000,000 = tera-; 1,000,000,000 = giga-; 1,000,000 = mega-; 1,000 = kilo-; 0.001 = milli-; 0.000001 = micro-; 0.000000001 = nano-."
    },
    {
      id: "pearson-u2-gr-4",
      unitBadge: "Pearson U2 • Trang 13",
      q: "In processor specifications, what do the prefixes \"dual-\" and \"quad-\" mean? (Ex 4–5, p.13)",
      options: [
        "A. dual- means 2 and quad- means 4",
        "B. dual- means 4 and quad- means 8",
        "C. dual- means 1,000 and quad- means 1,000,000",
        "D. dual- means 0.01 and quad- means 0.001"
      ],
      correct: 0,
      explanation: "Bài tập 4 Trang 13: dual- = 2 (ví dụ dual-core processor = vi xử lý lõi kép), quad- = 4 (ví dụ quad-core CPU / quad-speed Blu-ray drive)."
    },
    {
      id: "pearson-u2-gr-5",
      unitBadge: "Pearson U2 • Trang 14",
      q: "In a Graphical User Interface (GUI), what happens when you DOUBLE-CLICK on the title bar of a window? (Ex 3, p.14)",
      options: [
        "A. The window fills the screen (maximises)",
        "B. The window is permanently deleted",
        "C. The computer enters the BIOS",
        "D. The hard drive is partitioned"
      ],
      correct: 0,
      explanation: "Bài tập 3 câu 1 Trang 14: '1. Double click on the title bar → b) and the window fills the screen.'"
    },
    {
      id: "pearson-u2-gr-6",
      unitBadge: "Pearson U2 • Trang 14",
      q: "In a GUI, which action do you perform \"if you want to move the window\" and \"to hide the window\"? (Ex 3, p.14)",
      options: [
        "A. Drag the title bar (to move it) / Click the 'Minimise' button (to hide it)",
        "B. Right-click an icon (to move it) / Slide the scrollbar (to hide it)",
        "C. Select a check box (to move it) / Click a radio button (to hide it)",
        "D. Press F2 (to move it) / Unplug the mouse (to hide it)"
      ],
      correct: 0,
      explanation: "Bài tập 3 Trang 14: '5. Click the Minimise button → d) to hide the window' và '6. Drag the title bar → c) if you want to move the window.'"
    },
    {
      id: "pearson-u2-gr-7",
      unitBadge: "Pearson U2 • Trang 14",
      q: "In a GUI settings dialog, what is the difference between a \"check box\" and a \"radio button\"? (Vocabulary 2, p.14)",
      options: [
        "A. Check boxes are square ticks for enabling options; radio buttons are round dots where you pick one mutually exclusive option",
        "B. Radio buttons play FM music stations while check boxes print cheques",
        "C. Both refer to the motherboard SATA connectors",
        "D. They are external multimedia speakers"
      ],
      correct: 0,
      explanation: "Trên hình chụp System Properties Trang 14: mục D là check box (ô vuông tích chọn) và mục H là radio button (nút tròn chọn 1 trong các tùy chọn)."
    },
    {
      id: "pearson-u2-gr-8",
      unitBadge: "Pearson U2 • Trang 15",
      q: "Which words are used as \"softeners\" to make imperative IT instructions sound more polite? (Language: Giving instructions, p.15)",
      options: [
        "A. could you, can you, and just (e.g., \"Could you just double click on the bottom icon?\")",
        "B. must, mustn't, and never",
        "C. tera-, giga-, and nano-",
        "D. hardware, software, and firmware"
      ],
      correct: 0,
      explanation: "Theo khung Giving instructions Trang 15: 'We use softeners such as could you, can you and just to make the instructions sound more polite.'"
    },
    {
      id: "pearson-u2-gr-9",
      unitBadge: "Pearson U2 • Trang 16",
      q: "Which multimedia device consists of head-mounted eyewear used to view 3D simulated environments? (Vocabulary 2, p.16)",
      options: [
        "A. virtual reality goggles",
        "B. flatbed scanner",
        "C. optical disc drive",
        "D. power socket"
      ],
      correct: 0,
      explanation: "Bài Vocabulary 2 hình 4 Trang 16: 'virtual reality goggles' (kính thực tế ảo)."
    },
    {
      id: "pearson-u2-gr-10",
      unitBadge: "Pearson U2 • Trang 17",
      q: "Choose the sentence that correctly uses TWO OBJECTS with a preposition (Language: Sentences with two objects, p.17):",
      options: [
        "A. Insert the plug into the socket, and unplug the cable from the computer.",
        "B. Insert into the socket the plug from, and unplug to the computer the cable.",
        "C. Plug from the socket the cable, and disconnect into the computer.",
        "D. Connect from the laptop into the power off."
      ],
      correct: 0,
      explanation: "Khung Language Trang 17 (verb + object 1 + preposition + object 2): 'I unplugged the cable from the computer. Insert the plug into the socket.'"
    },
    {
      id: "pearson-u2-gr-11",
      unitBadge: "Pearson U2 • Trang 18",
      q: "Complete the sentences expressing reason and purpose (Language Ex 3, p.18): \"Back up everything ________ safety\" and \"Put the DVD in the drive ________ that the process can start.\"",
      options: [
        "A. for / so",
        "B. so / for",
        "C. to / because",
        "D. because / to"
      ],
      correct: 0,
      explanation: "Khung Expressing reason and purpose Trang 18: 'for + noun phrase' → 'for safety'; 'so that + clause' → 'so that the process can start'."
    },
    {
      id: "pearson-u2-gr-12",
      unitBadge: "Pearson U2 • Trang 18",
      q: "Complete the OS installation sentences (Ex 3, p.18): \"Press 'F2' while rebooting ________ enter the BIOS\" and \"The computer will ask you questions ________ it needs to know some information.\"",
      options: [
        "A. to / because",
        "B. for / so",
        "C. because / for",
        "D. so / to"
      ],
      correct: 0,
      explanation: "Bài tập 3 Trang 18: 'to + infinitive' chỉ mục đích ('to enter the BIOS') và 'because + clause' chỉ nguyên nhân ('because it needs to know some information')."
    }
  ]
};
