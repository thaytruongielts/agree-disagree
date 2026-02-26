export interface Question {
  id: string;
  topic: string;
  questionEn: string;
  questionVi: string;
}

export const TOPICS = [
  "GIÁO DỤC (EDUCATION)",
  "CÔNG NGHỆ (TECHNOLOGY)",
  "ĐỜI SỐNG & SỨC KHỎE (LIFESTYLE & HEALTH)",
  "GIA ĐÌNH & XÃ HỘI (FAMILY & SOCIETY)",
  "MÔI TRƯỜNG (ENVIRONMENT)",
  "CÔNG VIỆC (WORK)",
];

export const QUESTIONS: Question[] = [
  // EDUCATION
  {
    id: "edu-1",
    topic: "GIÁO DỤC (EDUCATION)",
    questionEn: "Students should wear uniforms to school.",
    questionVi: "Học sinh nên mặc đồng phục khi đến trường.",
  },
  {
    id: "edu-2",
    topic: "GIÁO DỤC (EDUCATION)",
    questionEn: "Children should be taught how to cook at school.",
    questionVi: "Nên dạy trẻ em cách nấu ăn tại trường học.",
  },
  {
    id: "edu-3",
    topic: "GIÁO DỤC (EDUCATION)",
    questionEn: "Homework is unnecessary for primary school students.",
    questionVi: "Bài tập về nhà là không cần thiết cho học sinh tiểu học.",
  },
  {
    id: "edu-4",
    topic: "GIÁO DỤC (EDUCATION)",
    questionEn: "Online learning is more effective than face-to-face learning.",
    questionVi: "Việc học online hiệu quả hơn học trực tiếp tại lớp.",
  },
  {
    id: "edu-5",
    topic: "GIÁO DỤC (EDUCATION)",
    questionEn: "All students should learn a musical instrument at school.",
    questionVi: "Mọi học sinh nên học một nhạc cụ tại trường.",
  },
  {
    id: "edu-6",
    topic: "GIÁO DỤC (EDUCATION)",
    questionEn: "Learning from practical experience is better than learning from books.",
    questionVi: "Học từ kinh nghiệm thực tế tốt hơn học từ sách vở.",
  },
  // TECHNOLOGY
  {
    id: "tech-1",
    topic: "CÔNG NGHỆ (TECHNOLOGY)",
    questionEn: "Children under 10 should not use smartphones.",
    questionVi: "Trẻ em dưới 10 tuổi không nên sử dụng điện thoại thông minh.",
  },
  {
    id: "tech-2",
    topic: "CÔNG NGHỆ (TECHNOLOGY)",
    questionEn: "Social media makes people feel lonelier.",
    questionVi: "Mạng xã hội làm cho con người cảm thấy cô đơn hơn.",
  },
  {
    id: "tech-3",
    topic: "CÔNG NGHỆ (TECHNOLOGY)",
    questionEn: "Robots will replace teachers in the near future.",
    questionVi: "Robot sẽ thay thế giáo viên trong tương lai gần.",
  },
  {
    id: "tech-4",
    topic: "CÔNG NGHỆ (TECHNOLOGY)",
    questionEn: "We are becoming too dependent on computers.",
    questionVi: "Chúng ta đang quá phụ thuộc vào máy tính.",
  },
  {
    id: "tech-5",
    topic: "CÔNG NGHỆ (TECHNOLOGY)",
    questionEn: "Video games are beneficial for children's development.",
    questionVi: "Trò chơi điện tử có lợi cho sự phát triển của trẻ em.",
  },
  // LIFESTYLE & HEALTH
  {
    id: "health-1",
    topic: "ĐỜI SỐNG & SỨC KHỎE (LIFESTYLE & HEALTH)",
    questionEn: "Being a vegetarian is the best way to stay healthy.",
    questionVi: "Ăn chay là cách tốt nhất để bảo vệ sức khỏe.",
  },
  {
    id: "health-2",
    topic: "ĐỜI SỐNG & SỨC KHỎE (LIFESTYLE & HEALTH)",
    questionEn: "The government should put high taxes on sugary drinks.",
    questionVi: "Chính phủ nên đánh thuế cao vào đồ uống có ga (soda).",
  },
  {
    id: "health-3",
    topic: "ĐỜI SỐNG & SỨC KHỎE (LIFESTYLE & HEALTH)",
    questionEn: "Daily exercise is more important than dieting.",
    questionVi: "Tập thể dục mỗi ngày quan trọng hơn việc ăn kiêng.",
  },
  {
    id: "health-4",
    topic: "ĐỜI SỐNG & SỨC KHỎE (LIFESTYLE & HEALTH)",
    questionEn: "People should spend at least one hour a day reading books.",
    questionVi: "Mọi người nên dành ít nhất một giờ mỗi ngày để đọc sách.",
  },
  {
    id: "health-5",
    topic: "ĐỜI SỐNG & SỨC KHỎE (LIFESTYLE & HEALTH)",
    questionEn: "Living in a city is better than living in the countryside.",
    questionVi: "Sống ở thành phố tốt hơn sống ở nông thôn.",
  },
  // FAMILY & SOCIETY
  {
    id: "society-1",
    topic: "GIA ĐÌNH & XÃ HỘI (FAMILY & SOCIETY)",
    questionEn: "Parents should control what their children watch on the Internet.",
    questionVi: "Bố mẹ nên kiểm soát những gì con cái xem trên Internet.",
  },
  {
    id: "society-2",
    topic: "GIA ĐÌNH & XÃ HỘI (FAMILY & SOCIETY)",
    questionEn: "Young people should live with their parents until they get married.",
    questionVi: "Người trẻ nên sống cùng bố mẹ cho đến khi kết hôn.",
  },
  {
    id: "society-3",
    topic: "GIA ĐÌNH & XÃ HỘI (FAMILY & SOCIETY)",
    questionEn: "Rich people have a responsibility to help poor people.",
    questionVi: "Người giàu có trách nhiệm giúp đỡ người nghèo.",
  },
  {
    id: "society-4",
    topic: "GIA ĐÌNH & XÃ HỘI (FAMILY & SOCIETY)",
    questionEn: "All museums should be free for the public.",
    questionVi: "Tất cả các bảo tàng nên mở cửa miễn phí cho công chúng.",
  },
  {
    id: "society-5",
    topic: "GIA ĐÌNH & XÃ HỘI (FAMILY & SOCIETY)",
    questionEn: "Advertising has a negative influence on shopping habits.",
    questionVi: "Quảng cáo gây ảnh hưởng tiêu cực đến thói quen mua sắm.",
  },
  // ENVIRONMENT
  {
    id: "env-1",
    topic: "MÔI TRƯỜNG (ENVIRONMENT)",
    questionEn: "Every individual is responsible for protecting the environment.",
    questionVi: "Mọi cá nhân đều có trách nhiệm bảo vệ môi trường.",
  },
  {
    id: "env-2",
    topic: "MÔI TRƯỜNG (ENVIRONMENT)",
    questionEn: "Plastic bags should be banned worldwide.",
    questionVi: "Nên cấm sử dụng túi nilon trên toàn thế giới.",
  },
  {
    id: "env-3",
    topic: "MÔI TRƯỜNG (ENVIRONMENT)",
    questionEn: "Riding a bicycle is better than riding a motorbike in the city.",
    questionVi: "Đi xe đạp tốt hơn đi xe máy trong thành phố.",
  },
  {
    id: "env-4",
    topic: "MÔI TRƯỜNG (ENVIRONMENT)",
    questionEn: "We should spend more money on solar energy.",
    questionVi: "Chúng ta nên chi nhiều tiền hơn cho năng lượng mặt trời.",
  },
  // WORK
  {
    id: "work-1",
    topic: "CÔNG VIỆC (WORK)",
    questionEn: "Salary is the most important factor when choosing a job.",
    questionVi: "Tiền lương là yếu tố quan trọng nhất khi chọn việc làm.",
  },
  {
    id: "work-2",
    topic: "CÔNG VIỆC (WORK)",
    questionEn: "Working from home is better than working in an office.",
    questionVi: "Làm việc tại nhà tốt hơn làm việc tại văn phòng.",
  },
  {
    id: "work-3",
    topic: "CÔNG VIỆC (WORK)",
    questionEn: "Everyone should retire at the age of 60.",
    questionVi: "Mọi người nên nghỉ hưu ở tuổi 60.",
  },
  {
    id: "work-4",
    topic: "CÔNG VIỆC (WORK)",
    questionEn: "Wearing casual clothes to work increases productivity.",
    questionVi: "Mặc quần áo thoải mái đi làm giúp tăng năng suất.",
  },
  {
    id: "work-5",
    topic: "CÔNG VIỆC (WORK)",
    questionEn: "People should work 4 days a week instead of 5.",
    questionVi: "Nên làm việc 4 ngày một tuần thay vì 5 ngày.",
  },
];
