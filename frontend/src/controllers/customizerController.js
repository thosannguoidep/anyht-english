(function () {
  "use strict";

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // =========================================================================
  // 8 BỘ NHÂN VẬT VECTOR CHIBI ĐỘC QUYỀN + CHẾ ĐỘ TỰ TẢI NHÂN VẬT YÊU THÍCH
  // =========================================================================
  var CHARACTER_PRESETS = {
    none: {
      id: "none",
      name: "Mặc định (Tối giản)",
      subtitle: "Giao diện gốc không trang trí",
      badge: "Tắt",
      accent: "#4F46E5",
      softBg: "#EEF2FF",
      bgGradient: "none",
      particleSymbol: "",
      quotes: [],
      svg: ""
    },

    capybara: {
      id: "capybara",
      name: "Chill Capybara",
      subtitle: "Đội quýt bình tĩnh vượt mọi kỳ thi",
      badge: "Cực chill 🍊",
      accent: "#D97706",
      softBg: "#FEF3C7",
      bgGradient: "radial-gradient(circle at 4% 18%, rgba(251, 191, 36, 0.12), transparent 34%), radial-gradient(circle at 96% 82%, rgba(245, 158, 11, 0.12), transparent 36%)",
      particleSymbol: "🍊",
      quotes: [
        { en: "Stay calm and master one word at a time!", vi: "Cứ bình tĩnh, mỗi ngày thuộc thêm vài từ là đỗ cao!" },
        { en: "No stress! Let's review IT English together.", vi: "Đừng áp lực nha, ngồi ôn Tiếng Anh CNTT cùng Capy nào!" },
        { en: "Consistency beats intensity. Keep going!", vi: "Chăm chỉ đều đặn thắng mọi nước rút. Cố lên nhé!" }
      ],
      svg:
        '<svg viewBox="0 0 200 200" class="w-full h-full">' +
          '<ellipse cx="100" cy="176" rx="54" ry="11" fill="#F59E0B" fill-opacity="0.18"/>' +
          '<!-- Tangerine on head -->' +
          '<circle cx="100" cy="40" r="16" fill="#FB923C"/>' +
          '<ellipse cx="95" cy="35" rx="4" ry="2.5" fill="#FED7AA" opacity="0.7"/>' +
          '<path d="M100 24 C104 17 114 18 112 25 C108 27 103 26 100 24 Z" fill="#16A34A"/>' +
          '<!-- Ears -->' +
          '<ellipse cx="62" cy="64" rx="11" ry="13" transform="rotate(-18 62 64)" fill="#92400E"/>' +
          '<ellipse cx="138" cy="64" rx="11" ry="13" transform="rotate(18 138 64)" fill="#92400E"/>' +
          '<!-- Body -->' +
          '<rect x="52" y="108" width="96" height="64" rx="36" fill="#B45309"/>' +
          '<ellipse cx="100" cy="145" rx="30" ry="22" fill="#D97706" opacity="0.55"/>' +
          '<!-- Head -->' +
          '<rect x="46" y="52" width="108" height="78" rx="38" fill="#B45309"/>' +
          '<!-- Snout area -->' +
          '<rect x="70" y="76" width="60" height="42" rx="20" fill="#92400E"/>' +
          '<!-- Nose & Calm mouth -->' +
          '<ellipse cx="91" cy="88" rx="3.5" ry="2.5" fill="#451A03"/>' +
          '<ellipse cx="109" cy="88" rx="3.5" ry="2.5" fill="#451A03"/>' +
          '<path d="M100 92 V103 M91 105 Q100 111 109 105" stroke="#451A03" stroke-width="3" stroke-linecap="round" fill="none"/>' +
          '<!-- Chill Eyes -->' +
          '<path d="M58 78 Q65 74 71 78" stroke="#292524" stroke-width="3.5" stroke-linecap="round" fill="none"/>' +
          '<path d="M129 78 Q135 74 142 78" stroke="#292524" stroke-width="3.5" stroke-linecap="round" fill="none"/>' +
          '<!-- Blush -->' +
          '<ellipse cx="59" cy="90" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.7"/>' +
          '<ellipse cx="141" cy="90" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.7"/>' +
          '<!-- Little Book in paws -->' +
          '<rect x="74" y="132" width="52" height="32" rx="6" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3"/>' +
          '<line x1="100" y1="133" x2="100" y2="163" stroke="#F59E0B" stroke-width="2.5"/>' +
          '<circle cx="72" cy="148" r="8" fill="#92400E"/>' +
          '<circle cx="128" cy="148" r="8" fill="#92400E"/>' +
        '</svg>'
    },

    astro_cat: {
      id: "astro_cat",
      name: "Mèo Phi Hành Gia",
      subtitle: "Du hành vũ trụ Tiếng Anh & CNTT",
      badge: "Vũ trụ 🚀",
      accent: "#2563EB",
      softBg: "#DBEAFE",
      bgGradient: "radial-gradient(circle at 5% 22%, rgba(59, 130, 246, 0.13), transparent 35%), radial-gradient(circle at 95% 78%, rgba(14, 165, 233, 0.13), transparent 35%)",
      particleSymbol: "✨",
      quotes: [
        { en: "3... 2... 1... Blast off to fluency!", vi: "3... 2... 1... Phóng tàu chinh phục Tiếng Anh thôi!" },
        { en: "Every new IT term upgrades your brain!", vi: "Mỗi thuật ngữ CNTT mới là một lần nâng cấp trí tuệ!" },
        { en: "You're shining brighter than a supernova!", vi: "Hôm nay bạn tỏa sáng hơn cả siêu tân tinh luôn!" }
      ],
      svg:
        '<svg viewBox="0 0 200 200" class="w-full h-full">' +
          '<ellipse cx="100" cy="178" rx="50" ry="10" fill="#3B82F6" fill-opacity="0.18"/>' +
          '<!-- Space Suit Body -->' +
          '<rect x="58" y="118" width="84" height="54" rx="26" fill="#F8FAFC" stroke="#93C5FD" stroke-width="4"/>' +
          '<rect x="82" y="132" width="36" height="22" rx="6" fill="#3B82F6"/>' +
          '<circle cx="92" cy="143" r="3.5" fill="#38BDF8"/>' +
          '<circle cx="106" cy="143" r="3.5" fill="#FBBF24"/>' +
          '<!-- Cat Ears inside helmet -->' +
          '<polygon points="58,76 68,42 90,64" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3" stroke-linejoin="round"/>' +
          '<polygon points="64,72 70,50 84,65" fill="#FDA4AF"/>' +
          '<polygon points="142,76 132,42 110,64" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3" stroke-linejoin="round"/>' +
          '<polygon points="136,72 130,50 116,65" fill="#FDA4AF"/>' +
          '<!-- Cat Head -->' +
          '<ellipse cx="100" cy="88" rx="44" ry="38" fill="#FFFFFF"/>' +
          '<!-- Big Sparkle Eyes -->' +
          '<circle cx="82" cy="86" r="7.5" fill="#1E293B"/>' +
          '<circle cx="80" cy="83" r="2.8" fill="#FFFFFF"/>' +
          '<circle cx="118" cy="86" r="7.5" fill="#1E293B"/>' +
          '<circle cx="116" cy="83" r="2.8" fill="#FFFFFF"/>' +
          '<!-- Cute Cat Mouth & Blush -->' +
          '<polygon points="100,93 96,98 104,98" fill="#FB7185"/>' +
          '<path d="M92 101 Q96 106 100 101 Q104 106 108 101" stroke="#334155" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
          '<ellipse cx="69" cy="96" rx="6" ry="3.2" fill="#FDA4AF" opacity="0.75"/>' +
          '<ellipse cx="131" cy="96" rx="6" ry="3.2" fill="#FDA4AF" opacity="0.75"/>' +
          '<!-- Glass Space Helmet Bubble -->' +
          '<circle cx="100" cy="84" r="56" fill="#38BDF8" fill-opacity="0.14" stroke="#60A5FA" stroke-width="5"/>' +
          '<path d="M62 54 A46 46 0 0 1 112 38" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.85"/>' +
          '<!-- Floating Star -->' +
          '<path d="M162 46 L166 56 L176 60 L166 64 L162 74 L158 64 L148 60 L158 56 Z" fill="#FBBF24"/>' +
        '</svg>'
    },

    shiba_prof: {
      id: "shiba_prof",
      name: "Shiba Học Bá",
      subtitle: "Giáo sư cún vàng săn điểm A+ cuối kỳ",
      badge: "Học bá 👓",
      accent: "#EA580C",
      softBg: "#FFEDD5",
      bgGradient: "radial-gradient(circle at 6% 24%, rgba(251, 146, 60, 0.12), transparent 34%), radial-gradient(circle at 94% 76%, rgba(234, 88, 12, 0.11), transparent 34%)",
      particleSymbol: "⭐",
      quotes: [
        { en: "Aim for 10/10 on your final IT exam!", vi: "Mục tiêu 10/10 bài thi cuối kỳ TACN 1 nhé!" },
        { en: "Did you review your Flashcards today?", vi: "Hôm nay bạn đã lật bộ Flashcard Nhớ Lâu chưa?" },
        { en: "Smart practice makes every test easy!", vi: "Ôn đúng trọng tâm thì đề nào cũng nhẹ tênh!" }
      ],
      svg:
        '<svg viewBox="0 0 200 200" class="w-full h-full">' +
          '<ellipse cx="100" cy="176" rx="50" ry="10" fill="#EA580C" fill-opacity="0.16"/>' +
          '<!-- Ears -->' +
          '<polygon points="54,78 48,34 84,56" fill="#F59E0B" stroke="#D97706" stroke-width="3" stroke-linejoin="round"/>' +
          '<polygon points="58,72 54,44 77,58" fill="#FEF3C7"/>' +
          '<polygon points="146,78 152,34 116,56" fill="#F59E0B" stroke="#D97706" stroke-width="3" stroke-linejoin="round"/>' +
          '<polygon points="142,72 146,44 123,58" fill="#FEF3C7"/>' +
          '<!-- Body & Red Scarf -->' +
          '<rect x="58" y="118" width="84" height="54" rx="28" fill="#F59E0B"/>' +
          '<ellipse cx="100" cy="148" rx="28" ry="22" fill="#FFFBEB"/>' +
          '<!-- Head -->' +
          '<ellipse cx="100" cy="88" rx="48" ry="40" fill="#F59E0B"/>' +
          '<!-- White Shiba Cheeks -->' +
          '<path d="M54 92 C58 118 82 126 100 126 C118 126 142 118 146 92 C132 82 116 94 100 94 C84 94 68 82 54 92 Z" fill="#FFFBEB"/>' +
          '<circle cx="84" cy="70" r="4.5" fill="#FFFBEB"/>' +
          '<circle cx="116" cy="70" r="4.5" fill="#FFFBEB"/>' +
          '<!-- Eyes & Round Glasses -->' +
          '<circle cx="80" cy="84" r="5.5" fill="#1E293B"/>' +
          '<circle cx="120" cy="84" r="5.5" fill="#1E293B"/>' +
          '<circle cx="80" cy="84" r="14" fill="none" stroke="#1E293B" stroke-width="3.5"/>' +
          '<circle cx="120" cy="84" r="14" fill="none" stroke="#1E293B" stroke-width="3.5"/>' +
          '<line x1="94" y1="84" x2="106" y2="84" stroke="#1E293B" stroke-width="3.5"/>' +
          '<!-- Nose & Happy Smile -->' +
          '<ellipse cx="100" cy="96" rx="5.5" ry="4" fill="#1E293B"/>' +
          '<path d="M90 104 Q100 114 110 104" stroke="#1E293B" stroke-width="3" stroke-linecap="round" fill="none"/>' +
          '<!-- Academic Red Scarf -->' +
          '<rect x="64" y="118" width="72" height="14" rx="7" fill="#DC2626"/>' +
          '<rect x="108" y="124" width="14" height="26" rx="5" fill="#EF4444"/>' +
        '</svg>'
    },

    cyber_fox: {
      id: "cyber_fox",
      name: "Kitsune Coder",
      subtitle: "Hồ ly tai nghe RGB chuyên gia CNTT",
      badge: "IT Gamer 🎧",
      accent: "#7C3AED",
      softBg: "#EDE9FE",
      bgGradient: "radial-gradient(circle at 5% 20%, rgba(139, 92, 246, 0.14), transparent 36%), radial-gradient(circle at 95% 80%, rgba(217, 70, 239, 0.12), transparent 36%)",
      particleSymbol: "⚡",
      quotes: [
        { en: "Code clean, speak English cleaner!", vi: "Code mượt mà, bắn Tiếng Anh chuyên ngành càng mượt!" },
        { en: " Debugging grammar bugs... 100% Ready!", vi: "Đang quét lỗi ngữ pháp... Sẵn sàng 100%!" },
        { en: "Level up your IT career with English!", vi: "Giỏi Tiếng Anh CNTT là x2 cơ hội nghề nghiệp!" }
      ],
      svg:
        '<svg viewBox="0 0 200 200" class="w-full h-full">' +
          '<ellipse cx="100" cy="178" rx="52" ry="10" fill="#7C3AED" fill-opacity="0.18"/>' +
          '<!-- Fluffy Tail -->' +
          '<path d="M138 158 C176 154 184 114 156 106 C144 103 134 122 132 142 Z" fill="#8B5CF6"/>' +
          '<path d="M164 108 C176 114 176 130 162 134 C156 125 156 114 164 108 Z" fill="#F5F3FF"/>' +
          '<!-- Headphone Arc -->' +
          '<path d="M44 86 A56 56 0 0 1 156 86" fill="none" stroke="#1E1B4B" stroke-width="8" stroke-linecap="round"/>' +
          '<!-- Fox Ears -->' +
          '<polygon points="56,76 46,28 86,56" fill="#7C3AED"/>' +
          '<polygon points="60,70 53,39 80,58" fill="#DDD6FE"/>' +
          '<polygon points="144,76 154,28 114,56" fill="#7C3AED"/>' +
          '<polygon points="140,70 147,39 120,58" fill="#DDD6FE"/>' +
          '<!-- Body & Hoodie -->' +
          '<rect x="60" y="120" width="80" height="52" rx="24" fill="#312E81"/>' +
          '<text x="100" y="152" text-anchor="middle" font-family="monospace" font-size="16" font-weight="bold" fill="#38BDF8">&lt;/&gt;</text>' +
          '<!-- Fox Head -->' +
          '<path d="M50 86 C50 56 150 56 150 86 C150 112 124 126 100 128 C76 126 50 112 50 86 Z" fill="#8B5CF6"/>' +
          '<path d="M54 94 C68 92 84 102 100 126 C116 102 132 92 146 94 C138 116 118 128 100 128 C82 128 62 116 54 94 Z" fill="#F5F3FF"/>' +
          '<!-- RGB Earcups -->' +
          '<rect x="36" y="74" width="16" height="30" rx="8" fill="#1E1B4B" stroke="#22D3EE" stroke-width="3"/>' +
          '<rect x="148" y="74" width="16" height="30" rx="8" fill="#1E1B4B" stroke="#F472B6" stroke-width="3"/>' +
          '<!-- Winking Cyber Eyes -->' +
          '<circle cx="78" cy="88" r="6" fill="#0F172A"/>' +
          '<circle cx="76" cy="86" r="2.2" fill="#22D3EE"/>' +
          '<path d="M115 88 L127 84 M115 88 L127 92" stroke="#0F172A" stroke-width="3.5" stroke-linecap="round"/>' +
          '<polygon points="100,99 96,104 104,104" fill="#1E1B4B"/>' +
        '</svg>'
    },

    sakura_bunny: {
      id: "sakura_bunny",
      name: "Thỏ Phù Thủy Sakura",
      subtitle: "Phép màu ghi nhớ từ vựng siêu tốc",
      badge: "Sakura 🌸",
      accent: "#EC4899",
      softBg: "#FCE7F3",
      bgGradient: "radial-gradient(circle at 6% 20%, rgba(244, 114, 182, 0.14), transparent 36%), radial-gradient(circle at 95% 80%, rgba(251, 113, 133, 0.13), transparent 36%)",
      particleSymbol: "🌸",
      quotes: [
        { en: "Abracadabra! Memory boost activated!", vi: "Úm ba la! Phép thuật nhớ từ vựng lâu đã bật!" },
        { en: "You're doing magical work today!", vi: "Hôm nay bạn học chăm chỉ tuyệt vời lắm luôn!" },
        { en: "Every little step blooms like sakura!", vi: "Mỗi nỗ lực nhỏ đều nở hoa rực rỡ như anh đào!" }
      ],
      svg:
        '<svg viewBox="0 0 200 200" class="w-full h-full">' +
          '<ellipse cx="100" cy="178" rx="48" ry="10" fill="#EC4899" fill-opacity="0.16"/>' +
          '<!-- Long Bunny Ears -->' +
          '<ellipse cx="78" cy="48" rx="12" ry="30" transform="rotate(-10 78 48)" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="3"/>' +
          '<ellipse cx="78" cy="48" rx="6" ry="20" transform="rotate(-10 78 48)" fill="#F9A8D4"/>' +
          '<ellipse cx="122" cy="48" rx="12" ry="30" transform="rotate(10 122 48)" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="3"/>' +
          '<ellipse cx="122" cy="48" rx="6" ry="20" transform="rotate(10 122 48)" fill="#F9A8D4"/>' +
          '<!-- Cute Mini Wizard Hat -->' +
          '<ellipse cx="100" cy="60" rx="34" ry="8" fill="#6D28D9"/>' +
          '<polygon points="78,58 102,22 122,58" fill="#7C3AED"/>' +
          '<rect x="82" y="52" width="36" height="6" rx="3" fill="#F472B6"/>' +
          '<!-- Body -->' +
          '<rect x="62" y="120" width="76" height="50" rx="26" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="3"/>' +
          '<polygon points="100,130 90,124 90,136" fill="#EC4899"/>' +
          '<polygon points="100,130 110,124 110,136" fill="#EC4899"/>' +
          '<circle cx="100" cy="130" r="3.5" fill="#F472B6"/>' +
          '<!-- Head -->' +
          '<ellipse cx="100" cy="94" rx="44" ry="36" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="3"/>' +
          '<!-- Eyes & Blush -->' +
          '<circle cx="82" cy="92" r="6.5" fill="#831843"/>' +
          '<circle cx="80" cy="89.5" r="2.5" fill="#FFFFFF"/>' +
          '<circle cx="118" cy="92" r="6.5" fill="#831843"/>' +
          '<circle cx="116" cy="89.5" r="2.5" fill="#FFFFFF"/>' +
          '<ellipse cx="68" cy="101" rx="7" ry="4" fill="#F9A8D4" opacity="0.8"/>' +
          '<ellipse cx="132" cy="101" rx="7" ry="4" fill="#F9A8D4" opacity="0.8"/>' +
          '<path d="M95 103 Q100 108 105 103" stroke="#9D174D" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
          '<!-- Star Wand -->' +
          '<line x1="142" y1="146" x2="164" y2="116" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>' +
          '<polygon points="166,104 170,112 178,113 172,119 173,127 166,123 159,127 160,119 154,113 162,112" fill="#FBBF24"/>' +
        '</svg>'
    },

    boba_panda: {
      id: "boba_panda",
      name: "Gấu Trúc Trà Sữa",
      subtitle: "Nạp năng lượng ngọt ngào cho buổi học",
      badge: "Boba 🧋",
      accent: "#059669",
      softBg: "#D1FAE5",
      bgGradient: "radial-gradient(circle at 6% 20%, rgba(16, 185, 129, 0.12), transparent 35%), radial-gradient(circle at 95% 78%, rgba(52, 211, 153, 0.12), transparent 35%)",
      particleSymbol: "🍃",
      quotes: [
        { en: "Sip some boba and ace this unit!", vi: "Làm ngụm trà sữa tinh thần rồi xử gọn bài này nào!" },
        { en: "You've got Panda Power today!", vi: "Năng lượng Gấu Trúc đang tràn đầy cùng bạn!" },
        { en: "Take a deep breath — you know this!", vi: "Hít sâu một hơi nào, câu này bạn làm được chắc chắn!" }
      ],
      svg:
        '<svg viewBox="0 0 200 200" class="w-full h-full">' +
          '<ellipse cx="100" cy="178" rx="52" ry="10" fill="#10B981" fill-opacity="0.18"/>' +
          '<!-- Panda Round Ears -->' +
          '<circle cx="62" cy="54" r="16" fill="#1E293B"/>' +
          '<circle cx="138" cy="54" r="16" fill="#1E293B"/>' +
          '<!-- Panda Body -->' +
          '<rect x="56" y="114" width="88" height="58" rx="30" fill="#1E293B"/>' +
          '<ellipse cx="100" cy="146" rx="32" ry="24" fill="#FFFFFF"/>' +
          '<!-- Panda Head -->' +
          '<ellipse cx="100" cy="86" rx="46" ry="38" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="3"/>' +
          '<!-- Eye Patches -->' +
          '<ellipse cx="79" cy="86" rx="12" ry="14" transform="rotate(-14 79 86)" fill="#1E293B"/>' +
          '<ellipse cx="121" cy="86" rx="12" ry="14" transform="rotate(14 121 86)" fill="#1E293B"/>' +
          '<circle cx="80" cy="84" r="4.2" fill="#FFFFFF"/>' +
          '<circle cx="120" cy="84" r="4.2" fill="#FFFFFF"/>' +
          '<!-- Nose & Mouth -->' +
          '<ellipse cx="100" cy="96" rx="5" ry="3.5" fill="#1E293B"/>' +
          '<path d="M93 103 Q100 109 107 103" stroke="#1E293B" stroke-width="2.8" stroke-linecap="round" fill="none"/>' +
          '<ellipse cx="64" cy="98" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.8"/>' +
          '<ellipse cx="136" cy="98" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.8"/>' +
          '<!-- Boba Milk Tea Cup -->' +
          '<rect x="86" y="128" width="28" height="36" rx="6" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/>' +
          '<rect x="83" y="125" width="34" height="6" rx="3" fill="#10B981"/>' +
          '<line x1="100" y1="114" x2="104" y2="128" stroke="#EC4899" stroke-width="4" stroke-linecap="round"/>' +
          '<circle cx="93" cy="157" r="2.6" fill="#451A03"/>' +
          '<circle cx="100" cy="158" r="2.6" fill="#451A03"/>' +
          '<circle cx="107" cy="157" r="2.6" fill="#451A03"/>' +
        '</svg>'
    },

    flame_dragon: {
      id: "flame_dragon",
      name: "Rồng Lửa Giữ Chuỗi",
      subtitle: "Vệ thần bảo vệ chuỗi ngày Streak",
      badge: "Giữ Streak 🔥",
      accent: "#E11D48",
      softBg: "#FFE4E6",
      bgGradient: "radial-gradient(circle at 6% 22%, rgba(244, 63, 94, 0.12), transparent 35%), radial-gradient(circle at 95% 78%, rgba(249, 115, 22, 0.13), transparent 35%)",
      particleSymbol: "🔥",
      quotes: [
        { en: "Keep your daily study flame burning!", vi: "Giữ ngọn lửa điểm danh cháy rực mỗi ngày nhé!" },
        { en: "Roar! +XP power incoming!", vi: "Gào ô! Điểm kinh nghiệm XP đang tăng vùn vụt!" },
        { en: "Unstoppable streak! Let's conquer today!", vi: "Chuỗi ngày học bất bại! Hôm nay chiến tiếp thôi!" }
      ],
      svg:
        '<svg viewBox="0 0 200 200" class="w-full h-full">' +
          '<ellipse cx="100" cy="178" rx="50" ry="10" fill="#F43F5E" fill-opacity="0.18"/>' +
          '<!-- Little Wings -->' +
          '<path d="M56 126 C30 110 28 142 54 148 Z" fill="#FB7185"/>' +
          '<path d="M144 126 C170 110 172 142 146 148 Z" fill="#FB7185"/>' +
          '<!-- Flame Tail -->' +
          '<path d="M138 158 Q166 156 168 134" stroke="#F43F5E" stroke-width="10" stroke-linecap="round" fill="none"/>' +
          '<path d="M168 116 C178 126 176 138 168 140 C160 138 158 126 168 116 Z" fill="#FBBF24"/>' +
          '<!-- Horns -->' +
          '<polygon points="68,58 58,30 82,48" fill="#FBBF24"/>' +
          '<polygon points="132,58 142,30 118,48" fill="#FBBF24"/>' +
          '<!-- Body -->' +
          '<rect x="58" y="114" width="84" height="58" rx="28" fill="#F43F5E"/>' +
          '<ellipse cx="100" cy="144" rx="26" ry="22" fill="#FEF08A"/>' +
          '<!-- Head -->' +
          '<rect x="52" y="50" width="96" height="76" rx="36" fill="#F43F5E"/>' +
          '<!-- Determined Cute Eyes -->' +
          '<circle cx="80" cy="84" r="7" fill="#1E293B"/>' +
          '<circle cx="78" cy="81.5" r="2.6" fill="#FFFFFF"/>' +
          '<circle cx="120" cy="84" r="7" fill="#1E293B"/>' +
          '<circle cx="118" cy="81.5" r="2.6" fill="#FFFFFF"/>' +
          '<!-- Little Fang Smile -->' +
          '<path d="M88 102 Q100 110 112 102" stroke="#881337" stroke-width="3" stroke-linecap="round" fill="none"/>' +
          '<polygon points="91,104 94,110 97,105" fill="#FFFFFF"/>' +
          '<polygon points="109,104 106,110 103,105" fill="#FFFFFF"/>' +
          '<ellipse cx="66" cy="95" rx="6" ry="3.5" fill="#FDE047" opacity="0.65"/>' +
          '<ellipse cx="134" cy="95" rx="6" ry="3.5" fill="#FDE047" opacity="0.65"/>' +
        '</svg>'
    },

    custom: {
      id: "custom",
      name: "Nhân Vật Yêu Thích Của Bạn",
      subtitle: "Tự tải ảnh PNG/GIF hoặc dán link ảnh riêng",
      badge: "Tự chọn ⭐",
      accent: "#4F46E5",
      softBg: "#EEF2FF",
      bgGradient: "radial-gradient(circle at 5% 20%, rgba(99, 102, 241, 0.13), transparent 36%), radial-gradient(circle at 95% 80%, rgba(236, 72, 153, 0.11), transparent 36%)",
      particleSymbol: "✨",
      quotes: [
        { en: "You can do it! Let's conquer today's goal!", vi: "Cố lên nhé! Chinh phục mục tiêu học tập hôm nay nào!" },
        { en: "I'm cheering for you every step of the way!", vi: "Mình luôn ở đây cổ vũ bạn qua từng câu hỏi!" },
        { en: "Awesome focus! Keep collecting that XP!", vi: "Tập trung đỉnh quá! Tích lũy thêm thật nhiều XP nha!" }
      ],
      svg: ""
    }
  };

  var CUSTOM_COLOR_THEMES = [
    { id: "indigo", label: "Xanh Indigo", accent: "#4F46E5", softBg: "#EEF2FF", particle: "✨", bg: "radial-gradient(circle at 5% 20%, rgba(99, 102, 241, 0.14), transparent 36%), radial-gradient(circle at 95% 80%, rgba(56, 189, 248, 0.12), transparent 36%)" },
    { id: "sakura", label: "Hồng Sakura", accent: "#EC4899", softBg: "#FCE7F3", particle: "🌸", bg: "radial-gradient(circle at 5% 20%, rgba(244, 114, 182, 0.15), transparent 36%), radial-gradient(circle at 95% 80%, rgba(251, 113, 133, 0.13), transparent 36%)" },
    { id: "amber", label: "Vàng Cam Chill", accent: "#D97706", softBg: "#FEF3C7", particle: "⭐", bg: "radial-gradient(circle at 5% 20%, rgba(251, 191, 36, 0.14), transparent 36%), radial-gradient(circle at 95% 80%, rgba(249, 115, 22, 0.12), transparent 36%)" },
    { id: "emerald", label: "Xanh Matcha", accent: "#059669", softBg: "#D1FAE5", particle: "🍃", bg: "radial-gradient(circle at 5% 20%, rgba(16, 185, 129, 0.13), transparent 36%), radial-gradient(circle at 95% 80%, rgba(52, 211, 153, 0.12), transparent 36%)" },
    { id: "violet", label: "Tím Anime", accent: "#7C3AED", softBg: "#EDE9FE", particle: "💜", bg: "radial-gradient(circle at 5% 20%, rgba(139, 92, 246, 0.15), transparent 36%), radial-gradient(circle at 95% 80%, rgba(217, 70, 239, 0.12), transparent 36%)" },
    { id: "crimson", label: "Đỏ Lửa", accent: "#E11D48", softBg: "#FFE4E6", particle: "🔥", bg: "radial-gradient(circle at 5% 20%, rgba(244, 63, 94, 0.14), transparent 36%), radial-gradient(circle at 95% 80%, rgba(251, 146, 60, 0.12), transparent 36%)" }
  ];

  var STORAGE_KEY = "anyht_character_customizer_v1";

  var DEFAULT_CONFIG = {
    characterId: "none",
    showMargins: true,       // Trang trí nhân vật ở lề trống 2 bên màn hình lớn
    showCompanion: true,     // Góc nhân vật đồng hành cổ vũ (có thể thu gọn)
    showSidebarCard: true,   // Thẻ nhân vật ở khoảng trống cột Sidebar trái
    enableThemeTint: true,   // Nền màu nhẹ & hiệu ứng hạt rơi ở phần trống
    enableParticles: true,
    sizeScale: "md",         // "sm" | "md" | "lg"
    marginOpacity: 85,       // 35 -> 100
    companionMinimized: false,
    customName: "Nhân vật của tôi",
    customQuote: "Học tập thật vui, vượt vũ môn 10 điểm nhé!",
    customThemeId: "sakura",
    customMainImg: "",       // DataURL hoặc URL ảnh nhân vật chính
    customSideImg: ""        // DataURL hoặc URL ảnh sticker phụ ở lề đối diện (tùy chọn)
  };

  var CharacterCustomizer = {
    config: Object.assign({}, DEFAULT_CONFIG),
    quoteIdx: 0,
    bubbleVisible: false,
    bubbleTimer: null,
    customBubbleHtml: "",
    modalOpen: false,

    init: function () {
      this.loadConfig();
      this.ensureMountContainers();
      this.applyAll();
      this.hookXpCheerEvents();
    },

    loadConfig: function () {
      try {
        var saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          var parsed = JSON.parse(saved);
          if (parsed && typeof parsed === "object") {
            this.config = Object.assign({}, DEFAULT_CONFIG, parsed);
          }
        }
      } catch (e) {}
    },

    saveConfig: function () {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.config));
      } catch (e) {
        if (window.App && window.App.toast) {
          window.App.toast("Ảnh tải lên hơi nặng, hệ thống đã tối ưu kích thước để lưu mượt hơn.", "info");
        }
      }
    },

    getActiveCharacter: function () {
      var id = this.config.characterId || "none";
      var base = CHARACTER_PRESETS[id] || CHARACTER_PRESETS.none;
      if (id !== "custom") return base;

      var theme = CUSTOM_COLOR_THEMES.find(function (t) { return t.id === CharacterCustomizer.config.customThemeId; }) || CUSTOM_COLOR_THEMES[0];
      var customQuoteText = String(this.config.customQuote || "").trim() || "Cố lên nhé! Hôm nay chinh phục bài mới nào!";
      return {
        id: "custom",
        name: String(this.config.customName || "").trim() || "Nhân vật yêu thích",
        subtitle: "Đồng hành học tập cá nhân hóa",
        badge: "Custom ⭐",
        accent: theme.accent,
        softBg: theme.softBg,
        bgGradient: theme.bg,
        particleSymbol: theme.particle,
        isCustomImage: true,
        mainImg: this.config.customMainImg || "",
        sideImg: this.config.customSideImg || this.config.customMainImg || "",
        quotes: [
          { en: "Keep going! You're doing amazing!", vi: customQuoteText },
          { en: "One more lesson, one step closer to mastery!", vi: customQuoteText }
        ]
      };
    },

    renderCharacterVisualHtml: function (charObj, variant, extraClass) {
      var cls = extraClass || "w-full h-full";
      if (!charObj || charObj.id === "none") return "";

      if (charObj.isCustomImage) {
        var src = variant === "side" ? (charObj.sideImg || charObj.mainImg) : charObj.mainImg;
        if (!src) {
          return (
            '<div class="' + cls + ' rounded-2xl bg-gradient-to-br from-indigo-100 to-pink-100 border-2 border-dashed border-indigo-300 flex flex-col items-center justify-center text-center p-2">' +
              '<i class="fa-solid fa-image text-indigo-500 text-xl mb-1"></i>' +
              '<span class="text-[10px] font-bold text-indigo-700 leading-tight">Chưa chọn ảnh</span>' +
            '</div>'
          );
        }
        return '<img src="' + esc(src) + '" alt="' + esc(charObj.name) + '" class="' + cls + ' object-contain mascot-sticker-shadow select-none" draggable="false" />';
      }

      return '<div class="' + cls + ' mascot-sticker-shadow select-none">' + charObj.svg + "</div>";
    },

    ensureMountContainers: function () {
      if (!document.getElementById("customizerAmbientLayer")) {
        var amb = document.createElement("div");
        amb.id = "customizerAmbientLayer";
        amb.className = "fixed inset-0 pointer-events-none z-0 overflow-hidden";
        document.body.insertBefore(amb, document.body.firstChild);
      }

      if (!document.getElementById("customizerMarginLayer")) {
        var mar = document.createElement("div");
        mar.id = "customizerMarginLayer";
        mar.className = "fixed inset-0 pointer-events-none z-10 overflow-hidden";
        document.body.appendChild(mar);
      }

      if (!document.getElementById("customizerCornerCompanion")) {
        var comp = document.createElement("div");
        comp.id = "customizerCornerCompanion";
        comp.className = "fixed bottom-16 lg:bottom-5 right-3 sm:right-5 z-30";
        document.body.appendChild(comp);
      }
    },

    hookXpCheerEvents: function () {
      var self = this;
      if (window.App && !window.App._customizerHooked) {
        window.App._customizerHooked = true;
        var origAddXp = window.App.addXp;
        if (typeof origAddXp === "function") {
          window.App.addXp = function (amount) {
            var res = origAddXp.apply(this, arguments);
            if (Number(amount) > 0) {
              self.triggerCheer("+" + amount + " XP! Tuyệt đỉnh quá luôn! 🎉");
            }
            return res;
          };
        }
      }
    },

    triggerCheer: function (customMessageVi) {
      var ch = this.getActiveCharacter();
      if (!ch || ch.id === "none" || !this.config.showCompanion) return;

      if (customMessageVi) {
        this.customBubbleHtml =
          '<p class="text-[11px] font-extrabold text-slate-900 leading-snug">' + esc(customMessageVi) + "</p>";
      } else {
        var list = ch.quotes && ch.quotes.length ? ch.quotes : [{ en: "Keep it up!", vi: "Cố lên nhé!" }];
        var q = list[this.quoteIdx % list.length];
        this.quoteIdx += 1;
        this.customBubbleHtml =
          '<p class="text-[11px] font-extrabold text-indigo-700 leading-snug">"' + esc(q.en) + '"</p>' +
          '<p class="text-[11px] text-slate-600 mt-0.5 leading-snug">' + esc(q.vi) + "</p>";
      }

      this.bubbleVisible = true;
      this.renderCompanionCorner(true);

      if (this.bubbleTimer) clearTimeout(this.bubbleTimer);
      var self = this;
      this.bubbleTimer = setTimeout(function () {
        self.bubbleVisible = false;
        self.renderCompanionCorner(false);
      }, 4500);
    },

    applyAll: function () {
      this.ensureMountContainers();
      this.syncHeaderBadge();
      this.renderAmbientAndTint();
      this.renderEmptyMargins();
      this.renderSidebarCard();
      this.renderCompanionCorner(false);
      this.onViewRendered();
    },

    onViewRendered: function () {
      var heroSlot = document.getElementById("dashboardHeroCharacterPeek");
      if (!heroSlot) return;
      var ch = this.getActiveCharacter();
      if (!ch || ch.id === "none" || (ch.isCustomImage && !ch.mainImg)) {
        heroSlot.innerHTML = "";
        return;
      }
      heroSlot.innerHTML =
        '<div onclick="window.CharacterCustomizer.openModal()" title="Đang trang trí: ' + esc(ch.name) + ' (Nhấp để tùy chỉnh)" class="cursor-pointer w-16 h-16 sm:w-20 sm:h-20 mascot-float opacity-95 hover:scale-105 transition">' +
          this.renderCharacterVisualHtml(ch, "side", "w-full h-full") +
        "</div>";
    },

    syncHeaderBadge: function () {
      var ch = this.getActiveCharacter();
      var dot = document.getElementById("headerCustomizerActiveDot");
      var label = document.getElementById("headerCustomizerLabel");
      if (dot) {
        dot.classList.toggle("hidden", !ch || ch.id === "none");
        if (ch && ch.id !== "none") dot.style.backgroundColor = ch.accent;
      }
      if (label) {
        label.textContent = ch && ch.id !== "none" ? ch.name : "Nhân vật";
      }
    },

    renderAmbientAndTint: function () {
      var amb = document.getElementById("customizerAmbientLayer");
      if (!amb) return;
      var ch = this.getActiveCharacter();

      if (!ch || ch.id === "none" || !this.config.enableThemeTint) {
        document.body.classList.remove("has-character-tint");
        document.body.style.removeProperty("--custom-bg-gradient");
        amb.innerHTML = "";
        return;
      }

      document.body.classList.add("has-character-tint");
      document.body.style.setProperty("--custom-bg-gradient", ch.bgGradient || "none");

      if (!this.config.enableParticles || !ch.particleSymbol) {
        amb.innerHTML = "";
        return;
      }

      var positions = [4, 11, 18, 82, 89, 95];
      var particlesHtml = positions.map(function (leftPct, idx) {
        var dur = 13 + (idx % 3) * 4;
        var delay = (idx * 2.3).toFixed(1);
        var drift = idx % 2 === 0 ? "32px" : "-28px";
        var size = idx % 2 === 0 ? "15px" : "12px";
        return (
          '<span class="customizer-ambient-particle" style="left:' +
          leftPct +
          "%; font-size:" +
          size +
          "; animation-duration:" +
          dur +
          "s; animation-delay:-" +
          delay +
          "s; --drift-x:" +
          drift +
          '; --particle-opacity:0.42;">' +
          ch.particleSymbol +
          "</span>"
        );
      }).join("");

      amb.innerHTML = particlesHtml;
    },

    renderEmptyMargins: function () {
      var mar = document.getElementById("customizerMarginLayer");
      if (!mar) return;
      var ch = this.getActiveCharacter();

      if (!ch || ch.id === "none" || !this.config.showMargins) {
        mar.innerHTML = "";
        return;
      }
      if (ch.isCustomImage && !ch.mainImg) {
        mar.innerHTML = "";
        return;
      }

      var sizeMap = {
        sm: { sideW: "w-24 h-24 xl:w-28 xl:h-28", topW: "w-20 h-20" },
        md: { sideW: "w-28 h-28 xl:w-36 xl:h-36 2xl:w-44 2xl:h-44", topW: "w-24 h-24 xl:w-28 xl:h-28" },
        lg: { sideW: "w-36 h-36 xl:w-44 xl:h-44 2xl:w-56 2xl:h-56", topW: "w-28 h-28 xl:w-36 xl:h-36" }
      };
      var sz = sizeMap[this.config.sizeScale] || sizeMap.md;
      var op = Math.max(0.25, Math.min(1, (Number(this.config.marginOpacity) || 85) / 100));

      // Trang trí ở các lề trống bên phải màn hình, khoảng trống cạnh Sidebar trái và góc trống dưới nền (pointer-events-none để không bao giờ cản chuột)
      mar.innerHTML =
        // 1. Sticker nhân vật ở lề trống góc trên bên phải (hiện từ màn hình lg >= 1024px trở lên)
        '<div class="hidden lg:flex flex-col items-center fixed right-2.5 xl:right-6 top-20 select-none pointer-events-none" style="opacity:' + op + '">' +
          '<div class="' + sz.topW + ' mascot-float-slow">' +
            this.renderCharacterVisualHtml(ch, "side", "w-full h-full") +
          "</div>" +
          '<span class="mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold shadow-sm border border-white/80 backdrop-blur-sm" style="background:' + esc(ch.softBg) + "; color:" + esc(ch.accent) + '">' +
            esc(ch.name) +
          "</span>" +
        "</div>" +

        // 2. Sticker ở lề trống bên trái (khoảng trống giữa Sidebar trái và khung bài học trên màn hình xl/2xl)
        '<div class="hidden xl:flex flex-col items-center fixed left-[292px] 2xl:left-6 bottom-6 select-none pointer-events-none" style="opacity:' + (op * 0.92).toFixed(2) + '">' +
          '<div class="' + sz.sideW + ' mascot-float">' +
            this.renderCharacterVisualHtml(ch, "main", "w-full h-full") +
          "</div>" +
        "</div>" +

        // 3. Hình mờ trang trí góc trống dưới nền khi người dùng tắt góc đồng hành tương tác
        (!this.config.showCompanion
          ? '<div class="fixed right-3 bottom-20 lg:bottom-6 select-none pointer-events-none" style="opacity:' + (op * 0.75).toFixed(2) + '">' +
              '<div class="w-20 h-20 sm:w-28 sm:h-28 mascot-float-slow">' +
                this.renderCharacterVisualHtml(ch, "main", "w-full h-full") +
              "</div>" +
            "</div>"
          : "");
    },

    renderSidebarCard: function () {
      var slot = document.getElementById("sidebarCharacterSlot");
      if (!slot) return;
      var ch = this.getActiveCharacter();

      if (!ch || ch.id === "none" || !this.config.showSidebarCard) {
        slot.innerHTML =
          '<button type="button" onclick="window.CharacterCustomizer.openModal()" class="w-full p-3 rounded-2xl border border-dashed border-slate-200 hover:border-indigo-300 bg-slate-50/50 hover:bg-indigo-50/40 text-left flex items-center gap-2.5 transition group">' +
            '<span class="w-8 h-8 rounded-xl bg-white border border-slate-200 text-indigo-600 flex items-center justify-center text-xs shadow-sm group-hover:scale-105 transition-transform">' +
              '<i class="fa-solid fa-wand-magic-sparkles"></i>' +
            "</span>" +
            '<div class="min-w-0 flex-1">' +
              '<span class="text-xs font-bold text-slate-700 group-hover:text-indigo-700 block truncate">Trang trí nhân vật</span>' +
              '<span class="text-[10px] text-slate-400 block truncate">Thêm nhân vật yêu thích vào chỗ trống</span>' +
            "</div>" +
          "</button>";
        return;
      }

      var quoteObj = (ch.quotes && ch.quotes[this.quoteIdx % ch.quotes.length]) || {
        en: "Let's study together!",
        vi: "Cùng học thật tốt hôm nay nhé!"
      };

      slot.innerHTML =
        '<div class="p-3.5 rounded-2xl border relative overflow-hidden transition-all" style="background: linear-gradient(145deg, #FFFFFF 0%, ' + esc(ch.softBg) + ' 100%); border-color: rgba(148,163,184,0.28);">' +
          '<div class="flex items-center justify-between gap-2 mb-1.5">' +
            '<span class="px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-extrabold shadow-sm" style="color:' + esc(ch.accent) + '">' +
              esc(ch.badge || "Đồng hành") +
            "</span>" +
            '<button type="button" onclick="window.CharacterCustomizer.openModal()" class="text-[10px] font-bold text-slate-500 hover:text-indigo-600 inline-flex items-center gap-1" title="Đổi nhân vật khác">' +
              '<i class="fa-solid fa-sliders"></i><span>Đổi</span>' +
            "</button>" +
          "</div>" +
          '<div class="flex items-center gap-3 cursor-pointer" onclick="window.CharacterCustomizer.cycleSidebarQuote()">' +
            '<div class="w-16 h-16 shrink-0 mascot-float">' +
              this.renderCharacterVisualHtml(ch, "main", "w-full h-full") +
            "</div>" +
            '<div class="min-w-0 flex-1 space-y-0.5">' +
              '<p class="text-xs font-display font-extrabold text-slate-900 truncate">' + esc(ch.name) + "</p>" +
              '<p class="text-[11px] text-slate-600 leading-snug line-clamp-3">"' + esc(quoteObj.vi) + '"</p>' +
            "</div>" +
          "</div>" +
        "</div>";
    },

    cycleSidebarQuote: function () {
      var ch = this.getActiveCharacter();
      if (!ch || ch.id === "none") return;
      var list = ch.quotes || [];
      if (list.length) {
        var q = list[this.quoteIdx % list.length];
        if (window.AudioEngine && q.en && !ch.isCustomImage) {
          window.AudioEngine.speak(q.en, 1.0);
        }
      }
      this.quoteIdx += 1;
      this.renderSidebarCard();
      this.triggerCheer();
    },

    toggleMinimizeCompanion: function () {
      this.config.companionMinimized = !this.config.companionMinimized;
      this.saveConfig();
      this.renderCompanionCorner(false);
    },

    renderCompanionCorner: function (animateJump) {
      var comp = document.getElementById("customizerCornerCompanion");
      if (!comp) return;
      var ch = this.getActiveCharacter();

      if (!ch || ch.id === "none" || !this.config.showCompanion || (ch.isCustomImage && !ch.mainImg)) {
        comp.innerHTML = "";
        return;
      }

      if (this.config.companionMinimized) {
        comp.innerHTML =
          '<button type="button" onclick="window.CharacterCustomizer.toggleMinimizeCompanion()" title="Mở rộng ' + esc(ch.name) + '" class="w-11 h-11 rounded-full bg-white border-2 shadow-lg flex items-center justify-center p-1 hover:scale-105 transition" style="border-color:' + esc(ch.accent) + '">' +
            this.renderCharacterVisualHtml(ch, "main", "w-full h-full") +
          "</button>";
        return;
      }

      var sizeCls =
        this.config.sizeScale === "sm"
          ? "w-16 h-16 sm:w-20 sm:h-20"
          : this.config.sizeScale === "lg"
          ? "w-24 h-24 sm:w-32 sm:h-32"
          : "w-20 h-20 sm:w-24 sm:h-24";

      comp.innerHTML =
        '<div class="relative flex flex-col items-end select-none">' +
          (this.bubbleVisible && this.customBubbleHtml
            ? '<div class="mb-2 max-w-[215px] sm:max-w-[240px] p-3 rounded-2xl rounded-br-sm bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl view-animate text-left">' +
                this.customBubbleHtml +
              "</div>"
            : "") +
          '<div class="relative group">' +
            '<button type="button" onclick="window.CharacterCustomizer.toggleMinimizeCompanion()" title="Thu gọn nhân vật" class="absolute -top-1.5 -right-1.5 z-10 w-6 h-6 rounded-full bg-white border border-slate-200 shadow text-slate-500 hover:text-rose-600 text-[10px] flex items-center justify-center opacity-85 hover:opacity-100 transition">' +
              '<i class="fa-solid fa-minus"></i>' +
            "</button>" +
            '<button type="button" onclick="window.CharacterCustomizer.openModal()" title="Tùy chỉnh nhân vật" class="absolute -top-1.5 -left-1.5 z-10 w-6 h-6 rounded-full bg-white border border-slate-200 shadow text-indigo-600 text-[10px] hidden group-hover:flex items-center justify-center transition">' +
              '<i class="fa-solid fa-gear"></i>' +
            "</button>" +
            '<div onclick="window.CharacterCustomizer.triggerCheer()" role="button" title="Nhấp để ' + esc(ch.name) + ' cổ vũ bạn!" class="' + sizeCls + " cursor-pointer " + (animateJump ? "mascot-cheer-jump" : "mascot-float") + '">' +
              this.renderCharacterVisualHtml(ch, "main", "w-full h-full") +
            "</div>" +
          "</div>" +
        "</div>";
    },

    // =========================================================================
    // XỬ LÝ TẢI ẢNH PNG / GIF / WEBP TRONG SUỐT TỪ MÁY NGƯỜI DÙNG
    // =========================================================================
    handleImageUpload: function (file, slotType) {
      if (!file) return;
      if (!file.type || file.type.indexOf("image/") !== 0) {
        if (window.App && window.App.toast) {
          window.App.toast("Vui lòng chọn tệp hình ảnh (PNG trong suốt, GIF động, WEBP hoặc JPG).", "error");
        }
        return;
      }

      var self = this;
      var reader = new FileReader();
      reader.onload = function (ev) {
        var rawDataUrl = ev.target.result;

        // Nếu là ảnh GIF động nhỏ (< 700KB), giữ nguyên GIF để nhân vật cử động sống động!
        if (file.type === "image/gif" && file.size <= 720 * 1024) {
          self.assignUploadedImage(rawDataUrl, slotType);
          return;
        }

        // Thu phóng thông minh qua Canvas nhưng GIỮ NGUYÊN KÊNH ALPHA TRONG SUỐT (image/png / image/webp)
        var img = new Image();
        img.onload = function () {
          var maxDim = 420;
          var w = img.width;
          var h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          var canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext("2d");
          ctx.clearRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);

          var outUrl = canvas.toDataURL("image/webp", 0.88);
          if (outUrl.indexOf("data:image/webp") !== 0) {
            outUrl = canvas.toDataURL("image/png");
          }
          self.assignUploadedImage(outUrl, slotType);
        };
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    },

    assignUploadedImage: function (dataUrl, slotType) {
      this.config.characterId = "custom";
      if (slotType === "side") {
        this.config.customSideImg = dataUrl;
      } else {
        this.config.customMainImg = dataUrl;
      }
      this.saveConfig();
      this.applyAll();
      this.renderModal();
      if (window.App && window.App.toast) {
        window.App.toast("Đã cập nhật ảnh nhân vật yêu thích của bạn lên trang web!", "success");
      }
    },

    selectPreset: function (charId) {
      this.config.characterId = charId;
      this.config.companionMinimized = false;
      this.saveConfig();
      this.applyAll();
      this.renderModal();
      if (charId !== "none") {
        this.triggerCheer();
      }
    },

    toggleSetting: function (key) {
      this.config[key] = !this.config[key];
      if (key === "enableParticles") {
        this.config.enableThemeTint = this.config.enableParticles;
      }
      this.saveConfig();
      this.applyAll();
      this.renderModal();
    },

    setSizeScale: function (scale) {
      this.config.sizeScale = scale;
      this.saveConfig();
      this.applyAll();
      this.renderModal();
    },

    setMarginOpacity: function (val) {
      this.config.marginOpacity = Math.max(30, Math.min(100, Number(val) || 85));
      this.saveConfig();
      this.renderEmptyMargins();
      var lbl = document.getElementById("custOpacityVal");
      if (lbl) lbl.textContent = this.config.marginOpacity + "%";
    },

    setCustomTheme: function (themeId) {
      this.config.customThemeId = themeId;
      this.saveConfig();
      this.applyAll();
      this.renderModal();
    },

    saveCustomTextAndUrl: function () {
      var nameInp = document.getElementById("cust-char-name");
      var quoteInp = document.getElementById("cust-char-quote");
      var urlInp = document.getElementById("cust-char-url");

      if (nameInp) this.config.customName = nameInp.value.trim() || "Nhân vật của tôi";
      if (quoteInp) this.config.customQuote = quoteInp.value.trim() || "Cố lên nhé! Hôm nay chinh phục bài mới nào!";
      if (urlInp && urlInp.value.trim()) {
        this.config.customMainImg = urlInp.value.trim();
        this.config.characterId = "custom";
      }

      this.saveConfig();
      this.applyAll();
      this.renderModal();
      if (window.App && window.App.toast) {
        window.App.toast("Đã lưu thiết lập nhân vật đồng hành!", "success");
      }
    },

    clearCustomImages: function () {
      this.config.customMainImg = "";
      this.config.customSideImg = "";
      this.saveConfig();
      this.applyAll();
      this.renderModal();
    },

    // =========================================================================
    // CỬA SỔ STUDIO TÙY CHỈNH GIAO DIỆN & NHÂN VẬT YÊU THÍCH
    // =========================================================================
    openModal: function () {
      if (window.App && typeof window.App.closeMobileSidebar === "function") {
        window.App.closeMobileSidebar();
      }
      this.modalOpen = true;
      this.renderModal();
    },

    closeModal: function () {
      this.modalOpen = false;
      var ov = document.getElementById("anyhtCustomizerOverlay");
      if (ov) ov.remove();
    },

    renderModal: function () {
      if (!this.modalOpen) return;
      var ov = document.getElementById("anyhtCustomizerOverlay");
      if (!ov) {
        ov = document.createElement("div");
        ov.id = "anyhtCustomizerOverlay";
        ov.className = "fixed inset-0 z-[10009] bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4 overflow-y-auto";
        var self = this;
        ov.addEventListener("click", function (e) {
          if (e.target === ov) self.closeModal();
        });
        document.body.appendChild(ov);
      }

      var cfg = this.config;
      var presetKeys = ["none", "capybara", "astro_cat", "shiba_prof", "cyber_fox", "sakura_bunny", "boba_panda", "flame_dragon", "custom"];

      var cardsHtml = presetKeys.map(function (k) {
        var item = k === "custom" ? CharacterCustomizer.getActiveCharacter() : CHARACTER_PRESETS[k];
        if (k === "custom") {
          item = Object.assign({}, CHARACTER_PRESETS.custom, {
            isCustomImage: true,
            mainImg: cfg.customMainImg,
            name: cfg.customName || "Tự tải nhân vật"
          });
        }
        var active = cfg.characterId === k;

        var previewInner = "";
        if (k === "none") {
          previewInner =
            '<div class="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center text-xl mx-auto">' +
              '<i class="fa-solid fa-ban"></i>' +
            "</div>";
        } else if (k === "custom" && !cfg.customMainImg) {
          previewInner =
            '<div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 text-white flex items-center justify-center text-xl mx-auto shadow-sm">' +
              '<i class="fa-solid fa-cloud-arrow-up"></i>' +
            "</div>";
        } else {
          previewInner =
            '<div class="w-16 h-16 mx-auto">' +
              CharacterCustomizer.renderCharacterVisualHtml(item, "main", "w-full h-full") +
            "</div>";
        }

        return (
          '<button type="button" onclick="window.CharacterCustomizer.selectPreset(\'' + k + '\')" class="p-3 rounded-2xl border-2 text-center transition flex flex-col justify-between gap-2 ' +
          (active
            ? "border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/15 shadow-sm"
            : "border-slate-200/90 bg-white hover:border-indigo-300 hover:bg-slate-50/50") +
          '">' +
            '<div class="flex items-center justify-between w-full">' +
              '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold" style="background:' + esc(item.softBg || "#F1F5F9") + "; color:" + esc(item.accent || "#475569") + '">' +
                esc(k === "custom" ? "Tự tải ảnh ⭐" : item.badge) +
              "</span>" +
              (active ? '<i class="fa-solid fa-circle-check text-indigo-600 text-xs"></i>' : "") +
            "</div>" +
            previewInner +
            "<div>" +
              '<p class="text-xs font-display font-extrabold text-slate-900 truncate">' + esc(k === "custom" ? "Tự Thêm Nhân Vật" : item.name) + "</p>" +
              '<p class="text-[10px] text-slate-500 line-clamp-1 mt-0.5">' + esc(item.subtitle) + "</p>" +
            "</div>" +
          "</button>"
        );
      }).join("");

      var customBuilderHtml = "";
      if (cfg.characterId === "custom") {
        var themePills = CUSTOM_COLOR_THEMES.map(function (t) {
          var act = cfg.customThemeId === t.id;
          return (
            '<button type="button" onclick="window.CharacterCustomizer.setCustomTheme(\'' + t.id + '\')" class="px-2.5 py-1.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1.5 transition ' +
            (act ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50") +
            '">' +
              '<span class="w-2.5 h-2.5 rounded-full" style="background:' + t.accent + '"></span>' +
              "<span>" + t.particle + " " + esc(t.label) + "</span>" +
            "</button>"
          );
        }).join("");

        customBuilderHtml =
          '<div class="p-4 rounded-2xl bg-gradient-to-br from-indigo-50/70 via-white to-pink-50/50 border-2 border-indigo-200 space-y-3.5">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<h4 class="text-xs sm:text-sm font-display font-extrabold text-indigo-950 flex items-center gap-2">' +
                '<i class="fa-solid fa-wand-magic-sparkles text-indigo-600"></i>' +
                '<span>Tải Ảnh Anime / Game / Idol / Thú Cưng Yêu Thích</span>' +
              "</h4>" +
              (cfg.customMainImg
                ? '<button type="button" onclick="window.CharacterCustomizer.clearCustomImages()" class="text-[11px] font-bold text-rose-600 hover:underline">Xóa ảnh</button>'
                : "") +
            "</div>" +
            '<p class="text-[11px] text-slate-600 leading-relaxed">' +
              "Mẹo đẹp nhất: Chọn ảnh <strong>PNG tách nền trong suốt</strong> hoặc <strong>GIF động</strong> để nhân vật nổi tự nhiên trên các khoảng trống của trang web!" +
            "</p>" +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
              '<label class="p-3 rounded-xl bg-white border border-dashed border-indigo-300 hover:border-indigo-500 cursor-pointer flex items-center gap-3 transition">' +
                '<div class="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 overflow-hidden">' +
                  (cfg.customMainImg
                    ? '<img src="' + esc(cfg.customMainImg) + '" class="w-full h-full object-contain" />'
                    : '<i class="fa-solid fa-upload"></i>') +
                "</div>" +
                '<div class="min-w-0">' +
                  '<span class="text-xs font-extrabold text-slate-900 block">1. Ảnh nhân vật chính</span>' +
                  '<span class="text-[10px] text-slate-500 block truncate">PNG, GIF, WEBP, JPG từ máy</span>' +
                "</div>" +
                '<input type="file" accept="image/*" class="hidden" onchange="if(this.files[0]) window.CharacterCustomizer.handleImageUpload(this.files[0], \'main\')" />' +
              "</label>" +

              '<label class="p-3 rounded-xl bg-white border border-dashed border-pink-300 hover:border-pink-500 cursor-pointer flex items-center gap-3 transition">' +
                '<div class="w-11 h-11 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center shrink-0 overflow-hidden">' +
                  (cfg.customSideImg
                    ? '<img src="' + esc(cfg.customSideImg) + '" class="w-full h-full object-contain" />'
                    : '<i class="fa-solid fa-images"></i>') +
                "</div>" +
                '<div class="min-w-0">' +
                  '<span class="text-xs font-extrabold text-slate-900 block">2. Sticker lề phụ (Tùy chọn)</span>' +
                  '<span class="text-[10px] text-slate-500 block truncate">Biểu cảm thứ 2 ở lề trên</span>' +
                "</div>" +
                '<input type="file" accept="image/*" class="hidden" onchange="if(this.files[0]) window.CharacterCustomizer.handleImageUpload(this.files[0], \'side\')" />' +
              "</label>" +
            "</div>" +

            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
              '<div>' +
                '<label class="block text-[11px] font-bold text-slate-700 mb-1">Tên nhân vật hiển thị</label>' +
                '<input id="cust-char-name" type="text" value="' + esc(cfg.customName) + '" placeholder="VD: Doraemon, Gojo, Cinnamoroll..." class="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 focus:border-indigo-500 focus:outline-none text-xs font-semibold text-slate-900" />' +
              "</div>" +
              '<div>' +
                '<label class="block text-[11px] font-bold text-slate-700 mb-1">Hoặc dán link URL ảnh PNG/GIF</label>' +
                '<input id="cust-char-url" type="text" value="' + (cfg.customMainImg && cfg.customMainImg.indexOf("http") === 0 ? esc(cfg.customMainImg) : "") + '" placeholder="https://.../character.png" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 focus:border-indigo-500 focus:outline-none text-xs text-slate-900" />' +
              "</div>" +
            "</div>" +

            '<div>' +
              '<label class="block text-[11px] font-bold text-slate-700 mb-1">Câu thoại cổ vũ khi bạn nhấn vào nhân vật</label>' +
              '<div class="flex gap-2">' +
                '<input id="cust-char-quote" type="text" value="' + esc(cfg.customQuote) + '" placeholder="Nhập câu cổ vũ yêu thích..." class="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-200 focus:border-indigo-500 focus:outline-none text-xs text-slate-900" />' +
                '<button type="button" onclick="window.CharacterCustomizer.saveCustomTextAndUrl()" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shrink-0 transition">Áp dụng</button>' +
              "</div>" +
            "</div>" +

            '<div class="space-y-1.5">' +
              '<span class="block text-[11px] font-bold text-slate-700">Tông màu nền & hiệu ứng hạt bay đi kèm:</span>' +
              '<div class="flex flex-wrap gap-1.5">' + themePills + "</div>" +
            "</div>" +
          "</div>";
      }

      var toggleBtnHtml = function (key, icon, title, desc) {
        var on = Boolean(cfg[key]);
        return (
          '<button type="button" onclick="window.CharacterCustomizer.toggleSetting(\'' + key + '\')" class="p-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition ' +
          (on ? "bg-indigo-50/50 border-indigo-300" : "bg-white border-slate-200 opacity-75") +
          '">' +
            '<div class="flex items-center gap-2.5 min-w-0">' +
              '<span class="w-8 h-8 rounded-xl flex items-center justify-center text-xs shrink-0 ' + (on ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-500") + '">' +
                '<i class="fa-solid ' + icon + '"></i>' +
              "</span>" +
              '<div class="min-w-0">' +
                '<span class="text-xs font-extrabold text-slate-900 block truncate">' + title + "</span>" +
                '<span class="text-[10px] text-slate-500 block truncate">' + desc + "</span>" +
              "</div>" +
            "</div>" +
            '<span class="w-9 h-5 rounded-full p-0.5 transition shrink-0 flex items-center ' + (on ? "bg-indigo-600 justify-end" : "bg-slate-300 justify-start") + '">' +
              '<span class="w-4 h-4 rounded-full bg-white shadow"></span>' +
            "</span>" +
          "</button>"
        );
      };

      ov.innerHTML =
        '<div class="bg-white rounded-3xl max-w-2xl w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 view-animate my-auto">' +
          '<!-- Header -->' +
          '<div class="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 text-white p-5 sm:p-6 flex items-start justify-between gap-3 shrink-0">' +
            '<div class="space-y-1">' +
              '<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-white text-[10px] font-extrabold">' +
                '<i class="fa-solid fa-palette"></i>' +
                '<span>CÁ NHÂN HÓA KHÔNG GIAN HỌC TẬP</span>' +
              "</span>" +
              '<h3 class="text-lg sm:text-xl font-display font-extrabold text-white">Tùy Chỉnh Nhân Vật Yêu Thích Ở Các Phần Trống</h3>' +
              '<p class="text-xs text-indigo-100">Chọn linh vật Chibi có sẵn hoặc tự tải ảnh Anime / Game / Idol yêu thích để lấp đầy các khoảng trống và cổ vũ bạn học bài!</p>' +
            "</div>" +
            '<button type="button" onclick="window.CharacterCustomizer.closeModal()" class="w-8 h-8 rounded-full bg-black/20 hover:bg-black/35 text-white flex items-center justify-center text-xs shrink-0 transition">' +
              '<i class="fa-solid fa-xmark"></i>' +
            "</button>" +
          "</div>" +

          '<!-- Scrollable Body -->' +
          '<div class="p-4 sm:p-6 space-y-5 overflow-y-auto">' +
            '<div class="space-y-2.5">' +
              '<div class="flex items-center justify-between">' +
                '<h4 class="text-xs font-display font-extrabold uppercase tracking-wider text-slate-700">1. Chọn nhân vật đồng hành</h4>' +
                '<span class="text-[11px] text-slate-400">Nhấp vào nhân vật để xem ngay</span>' +
              "</div>" +
              '<div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">' +
                cardsHtml +
              "</div>" +
            "</div>" +

            customBuilderHtml +

            '<div class="space-y-2.5">' +
              '<h4 class="text-xs font-display font-extrabold uppercase tracking-wider text-slate-700">2. Vị trí xuất hiện ở các khoảng trống</h4>' +
              '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
                toggleBtnHtml("showCompanion", "fa-comment-dots", "Góc đồng hành cổ vũ", "Nhảy mừng khi +XP, có nút thu gọn") +
                toggleBtnHtml("showSidebarCard", "fa-table-columns", "Khoảng trống thanh Sidebar", "Thẻ nhân vật & lời chúc ở cột trái") +
                toggleBtnHtml("showMargins", "fa-panorama", "Sticker lề trống 2 bên trang", "Trang trí khoảng trống 2 mép màn hình") +
                toggleBtnHtml("enableParticles", "fa-sparkles", "Hiệu ứng hạt bay & Màu nền", "Hoa anh đào, sao, lá thu rơi nhẹ ở nền") +
              "</div>" +
            "</div>" +

            '<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">' +
              '<div class="space-y-1.5">' +
                '<span class="text-xs font-bold text-slate-700 block">Kích thước nhân vật:</span>' +
                '<div class="inline-flex rounded-xl bg-white p-1 border border-slate-200 gap-1">' +
                  ["sm", "md", "lg"].map(function (sc) {
                    var labels = { sm: "Nhỏ gọn", md: "Vừa vặn", lg: "Nổi bật" };
                    var act = cfg.sizeScale === sc;
                    return (
                      '<button type="button" onclick="window.CharacterCustomizer.setSizeScale(\'' + sc + '\')" class="px-3 py-1 rounded-lg text-xs font-bold transition ' +
                      (act ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900") +
                      '">' +
                        labels[sc] +
                      "</button>"
                    );
                  }).join("") +
                "</div>" +
              "</div>" +

              '<div class="space-y-1.5">' +
                '<div class="flex items-center justify-between text-xs">' +
                  '<span class="font-bold text-slate-700">Độ rõ Sticker ở lề trống:</span>' +
                  '<span id="custOpacityVal" class="font-mono font-extrabold text-indigo-600">' + cfg.marginOpacity + "%</span>" +
                "</div>" +
                '<input type="range" min="30" max="100" step="5" value="' + cfg.marginOpacity + '" oninput="window.CharacterCustomizer.setMarginOpacity(this.value)" class="w-full accent-indigo-600 cursor-pointer" />' +
              "</div>" +
            "</div>" +
          "</div>" +

          '<!-- Footer -->' +
          '<div class="px-5 py-3.5 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between gap-2 shrink-0">' +
            '<button type="button" onclick="window.CharacterCustomizer.selectPreset(\'none\')" class="text-xs font-bold text-slate-500 hover:text-rose-600 transition">' +
              "Về giao diện mặc định" +
            "</button>" +
            '<button type="button" onclick="window.CharacterCustomizer.closeModal()" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-display font-extrabold shadow-md transition">' +
              "Hoàn tất & Lưu giao diện" +
            "</button>" +
          "</div>" +
        "</div>";
    }
  };

  window.CharacterCustomizer = CharacterCustomizer;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      CharacterCustomizer.init();
    });
  } else {
    CharacterCustomizer.init();
  }
})();
