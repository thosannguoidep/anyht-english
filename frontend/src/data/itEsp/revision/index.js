window.RevisionData = {
  id: "revision",
  title: "END-OF-COURSE REVISION: ÔN TẬP CUỐI KHÓA",
  pages: "Trang 54 – Trang 66",
  description: "Đề cương ôn tập tổng hợp toàn học phần: 50 câu trắc nghiệm (Câu 26–75), 4 bài đọc điền từ, 3 bảng nối thuật ngữ (30 câu) & 20 câu dịch song ngữ.",
  vocabulary: window.RevisionVocab || [],
  mcqs: (window.RevisionPractice && window.RevisionPractice.mcqs) || [],
  cloze: (window.RevisionPractice && window.RevisionPractice.cloze) || { title: "", wordBank: [], blanks: [] },
  matchingSets: (window.RevisionPractice && window.RevisionPractice.matchingSets) || [],
  matching: (window.RevisionPractice && window.RevisionPractice.matching) || [],
  translations: window.RevisionTranslation || []
};
