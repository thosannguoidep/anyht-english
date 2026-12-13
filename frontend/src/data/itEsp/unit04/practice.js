window.Unit4Practice = {
  // PART 1: MULTIPLE CHOICE (25 CÂU - REVIEW UNIT 4)
  mcqs: [
    {
      id: 1,
      q: "1. What term describes a single rectangular box in a spreadsheet?",
      options: ["A. row", "B. column", "C. cell", "D. value"],
      correct: 2,
      explanation: "Trong bảng tính (spreadsheet), một ô hình chữ nhật đơn lẻ (giao giữa hàng và cột) được gọi là 'cell' (ô)."
    },
    {
      id: 2,
      q: "2. What is the main function of a primary key in a database?",
      options: ["A. To query the database", "B. To store values", "C. To uniquely identify records", "D. To generate reports"],
      correct: 2,
      explanation: "Chức năng chính của khóa chính ('primary key') trong cơ sở dữ liệu là định danh duy nhất cho từng bản ghi ('to uniquely identify records')."
    },
    {
      id: 3,
      q: "3. Which component is used to input drawings directly into a computer?",
      options: ["A. Spreadsheets", "B. Stylus", "C. NAS device", "D. Microsoft Access"],
      correct: 1,
      explanation: "Bút cảm ứng ('Stylus') được dùng kết hợp với bảng vẽ hoặc màn hình cảm ứng để nhập nét vẽ trực tiếp vào máy tính."
    },
    {
      id: 4,
      q: "4. What is a vertical set of cells in a spreadsheet called?",
      options: ["A. row", "B. column", "C. cell", "D. formula"],
      correct: 1,
      explanation: "Tập hợp các ô theo chiều dọc ('vertical set of cells') trong bảng tính được gọi là cột ('column')."
    },
    {
      id: 5,
      q: "5. What term is used for a collection of formulas in a spreadsheet?",
      options: ["A. formulae", "B. value", "C. record", "D. primary key"],
      correct: 0,
      explanation: "'formulae' là dạng danh từ số nhiều học thuật của 'formula', chỉ tập hợp các công thức trong bảng tính."
    },
    {
      id: 6,
      q: "6. What describes a horizontal group of cells in a table?",
      options: ["A. column", "B. row", "C. formula", "D. cell"],
      correct: 1,
      explanation: "Một nhóm các ô nằm theo chiều ngang ('horizontal group of cells') trong bảng được gọi là hàng ('row')."
    },
    {
      id: 7,
      q: "7. Which of these is essential for ensuring unique entries in a database?",
      options: ["A. record", "B. primary key", "C. worksheet", "D. retrieve a record"],
      correct: 1,
      explanation: "Khóa chính ('primary key') bắt buộc không được trùng lặp, giúp đảm bảo tính duy nhất cho từng mục dữ liệu trong CSDL."
    },
    {
      id: 8,
      q: "8. Which action allows data to be requested from a database?",
      options: ["A. deploy software", "B. query the database", "C. record data", "D. set permissions"],
      correct: 1,
      explanation: "Truy vấn cơ sở dữ liệu ('query the database') là thao tác gửi yêu cầu để lấy hoặc lọc dữ liệu từ CSDL."
    },
    {
      id: 9,
      q: "9. What device provides centralized storage accessible over a network?",
      options: ["A. NAS device", "B. Graphics tablet", "C. Stylus", "D. Formula"],
      correct: 0,
      explanation: "Thiết bị lưu trữ gắn mạng ('NAS device' - Network Attached Storage) cung cấp bộ nhớ lưu trữ tập trung truy cập qua mạng."
    },
    {
      id: 10,
      q: "10. Which of the following best describes a function in a spreadsheet?",
      options: ["A. a calculation based on inputs", "B. a method for querying a database", "C. a device for storing data", "D. a record retrieval tool"],
      correct: 0,
      explanation: "Hàm ('function') trong bảng tính là phép tính toán được định nghĩa sẵn dựa trên các giá trị đầu vào ('a calculation based on inputs')."
    },
    {
      id: 11,
      q: "11. What term refers to the act of restricting or granting access to resources?",
      options: ["A. function", "B. primary key", "C. setting permissions", "D. formulae"],
      correct: 2,
      explanation: "Cài đặt quyền truy cập ('setting permissions') là việc giới hạn hoặc cấp quyền truy cập vào tài nguyên hệ thống."
    },
    {
      id: 12,
      q: "12. What is the purpose of deploying software?",
      options: ["A. To input data into a worksheet", "B. To enable a system or application to be used", "C. To store data in a cell", "D. To manage a database system"],
      correct: 1,
      explanation: "Triển khai phần mềm ('deploying software') nhằm cài đặt, cấu hình và đưa hệ thống hoặc ứng dụng vào trạng thái sẵn sàng sử dụng."
    },
    {
      id: 13,
      q: "13. What describes a single piece of data in a database table?",
      options: ["A. cell", "B. record", "C. formula", "D. function"],
      correct: 1,
      explanation: "Trong bảng cơ sở dữ liệu (database table), một đơn vị mục dữ liệu được lưu dưới dạng bản ghi ('record'), trong khi 'cell', 'formula', 'function' là thuật ngữ của bảng tính."
    },
    {
      id: 14,
      q: "14. Which term refers to a set of rules applied to calculate or manipulate data?",
      options: ["A. report", "B. formula", "C. column", "D. retrieve a record"],
      correct: 1,
      explanation: "Công thức ('formula') là biểu thức/quy tắc được áp dụng để tính toán hoặc xử lý dữ liệu."
    },
    {
      id: 15,
      q: "15. What is required to retrieve specific data from a database?",
      options: ["A. NAS device", "B. function", "C. query the database", "D. worksheet"],
      correct: 2,
      explanation: "Để trích xuất dữ liệu cụ thể theo điều kiện từ CSDL, ta cần thực hiện truy vấn ('query the database')."
    },
    {
      id: 16,
      q: "16. What is the primary purpose of a spreadsheet?",
      options: ["A. To store data in a structured format", "B. To retrieve records from a database", "C. To deploy software", "D. To set permissions"],
      correct: 0,
      explanation: "Mục đích chính của bảng tính ('spreadsheet') là lưu trữ và tổ chức dữ liệu theo định dạng có cấu trúc hàng và cột ('to store data in a structured format')."
    },
    {
      id: 17,
      q: "17. What describes a collection of rows and columns in a spreadsheet?",
      options: ["A. record", "B. worksheet", "C. value", "D. report"],
      correct: 1,
      explanation: "Một trang tính ('worksheet') là tập hợp lưới các hàng và cột trong phần mềm bảng tính."
    },
    {
      id: 18,
      q: "18. Which device is typically used to interact with a graphics tablet?",
      options: ["A. NAS device", "B. Stylus", "C. primary key", "D. Microsoft Access"],
      correct: 1,
      explanation: "Bút cảm ứng ('Stylus') là thiết bị chuyên dụng để vẽ và thao tác trên bảng vẽ đồ họa ('graphics tablet')."
    },
    {
      id: 19,
      q: "19. What is necessary to protect sensitive data in a system?",
      options: ["A. setting permissions", "B. unique records", "C. deploy software", "D. query the database"],
      correct: 0,
      explanation: "Để bảo vệ dữ liệu nhạy cảm ('sensitive data'), quản trị viên cần phân quyền truy cập chặt chẽ ('setting permissions')."
    },
    {
      id: 20,
      q: "20. Which of the following is a system for managing data in a relational format?",
      options: ["A. Database Management System (DBMS)", "B. Stylus", "C. Network attached storage", "D. Function"],
      correct: 0,
      explanation: "Hệ quản trị cơ sở dữ liệu ('Database Management System - DBMS') là phần mềm chuyên quản lý dữ liệu theo mô hình quan hệ."
    },
    {
      id: 21,
      q: "21. What is a common use for a NAS device in an office environment?",
      options: ["A. Storing and sharing large files across the network", "B. Querying the database", "C. Drawing and designing graphics", "D. Deploying software"],
      correct: 0,
      explanation: "Trong văn phòng, thiết bị NAS thường dùng để lưu trữ và chia sẻ các tệp dung lượng lớn qua mạng nội bộ."
    },
    {
      id: 22,
      q: "22. Which action would you perform to access a specific record from a database?",
      options: ["A. Retrieve a record", "B. Deploy software", "C. Input data into a cell", "D. Set permissions"],
      correct: 0,
      explanation: "Truy xuất một bản ghi ('Retrieve a record') là hành động lấy ra một bản ghi cụ thể từ cơ sở dữ liệu."
    },
    {
      id: 23,
      q: "23. What is used to perform complex calculations automatically in a spreadsheet?",
      options: ["A. function", "B. report", "C. primary key", "D. query the database"],
      correct: 0,
      explanation: "Hàm ('function' như SUM, AVERAGE, VLOOKUP...) được dùng để tự động thực hiện các phép tính phức tạp trong bảng tính."
    },
    {
      id: 24,
      q: "24. Which software tool would you use to create and manage a relational database?",
      options: ["A. Microsoft Access", "B. Graphics tablet", "C. Stylus", "D. Network attached storage"],
      correct: 0,
      explanation: "Microsoft Access là công cụ phần mềm hệ quản trị cơ sở dữ liệu quan hệ phổ biến."
    },
    {
      id: 25,
      q: "25. What describes the role of administration in a database system?",
      options: ["A. Managing user access and database structure", "B. Creating formulas in a spreadsheet", "C. Deploying software applications", "D. Drawing with a stylus on a tablet"],
      correct: 0,
      explanation: "Vai trò quản trị ('administration') trong hệ CSDL là quản lý quyền truy cập người dùng và cấu trúc cơ sở dữ liệu."
    }
  ],

  // PART 2: TEXT COMPLETION — DATABASE CONCEPTS & DOCUMENT STORES
  cloze: {
    title: "Database Concepts & Document Stores",
    wordBank: [
      "functions", "structure", "database", "unique", "ability",
      "primary key", "records", "document", "retrieve", "order"
    ],
    blanks: [
      { index: 1, answer: "database", context: "This article introduces key (1) _______ concepts, particularly within cloud computing." },
      { index: 2, answer: "primary key", context: "It explains that in the relational model, a database table includes a column known as a (2) _______, which uniquely identifies each row." },
      { index: 3, answer: "records", context: "For example, in a table of employee (3) _______, the employee_ID column can serve as the primary key..." },
      { index: 4, answer: "retrieve", context: "...allowing the database to efficiently manage and (4) _______ each record." },
      { index: 5, answer: "order", context: "The records can then be returned in any (5) _______ or filtered as needed through a query." },
      { index: 6, answer: "unique", context: "The article also discusses document stores, a type of key-value database where each document has a (6) _______ identifier (key)..." },
      { index: 7, answer: "structure", context: "...and contains metadata that provides (7) _______." },
      { index: 8, answer: "document", context: "Unlike key-value stores, where data is treated as opaque, (8) _______ stores enable complex data structures..." },
      { index: 9, answer: "ability", context: "The (9) _______ to nest documents within other documents adds flexibility." },
      { index: 10, answer: "functions", context: "Overall, the article offers foundational knowledge on database (10) _______ and their applications." }
    ]
  },

  // PART 3: MATCHING (10 CÂU - REVIEW UNIT 4)
  matching: [
    { id: 1, term: "1. System Administration", correctLetter: "B", definition: "B. Management and maintenance of computer systems." },
    { id: 2, term: "2. Database", correctLetter: "C", definition: "C. An organized collection of data for easy access." },
    { id: 3, term: "3. Spreadsheet", correctLetter: "I", definition: "I. A digital document to organize data in rows and columns." },
    { id: 4, term: "4. Primary Key", correctLetter: "D", definition: "D. A unique identifier for a record in a database." },
    { id: 5, term: "5. Touchpad", correctLetter: "E", definition: "E. A touch-sensitive surface for controlling a cursor." },
    { id: 6, term: "6. Multifunction Printer", correctLetter: "J", definition: "J. A device that prints, scans, copies, and faxes." },
    { id: 7, term: "7. Stylus", correctLetter: "H", definition: "H. A pen-like tool for input on touchscreens." },
    { id: 8, term: "8. NAS (Network Attached Storage)", correctLetter: "F", definition: "F. A storage device connected to a network for file sharing." },
    { id: 9, term: "9. Record", correctLetter: "G", definition: "G. A single entry or row in a database table." },
    { id: 10, term: "10. Retrieve", correctLetter: "A", definition: "A. The process of getting data from a database or storage." }
  ]
};
