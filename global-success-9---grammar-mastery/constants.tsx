
import { Unit } from './types';

export const UNITS: Unit[] = [
  {
    id: 1,
    title: "Unit 1: Local Community",
    subtitle: "Môi trường địa phương",
    grammarPoints: [
      {
        id: "u1-p1",
        title: "Complex Sentences with Adverb Clauses",
        description: "Mệnh đề trạng ngữ (thời gian, kết quả, lý do, nhượng bộ).",
        content: "Mệnh đề trạng ngữ chỉ thời gian thường bắt đầu bằng: when, while, before, after, as soon as... \nVí dụ: When I arrived, they were having dinner.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
      },
      {
        id: "u1-p2",
        title: "Phrasal Verbs",
        description: "Cụm động từ phổ biến (set up, take over, look through).",
        content: "Cụm động từ gồm: Động từ + Trạng từ/Giới từ. Nghĩa của cụm thường khác hoàn toàn với nghĩa gốc của động từ.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
      }
    ],
    quizzes: [
      {
        id: "u1-q1",
        type: "mcq",
        question: "______ I was walking down the street, I met an old friend.",
        options: ["When", "While", "After", "Before"],
        correctAnswer: "While",
        explanation: "'While' diễn tả một hành động đang xảy ra trong quá khứ thì một hành động khác xen vào."
      },
      {
        id: "u1-q2",
        type: "rewrite",
        question: "They started the project last week. (Set up)",
        correctAnswer: "They set up the project last week.",
        explanation: "'Set up' đồng nghĩa với 'start' hoặc 'establish' một tổ chức/dự án."
      }
    ]
  },
  {
    id: 2,
    title: "Unit 2: City Life",
    subtitle: "Cuộc sống thành thị",
    grammarPoints: [
      {
        id: "u2-p1",
        title: "Comparison of Adjectives",
        description: "So sánh hơn và so sánh nhất của tính từ.",
        content: "So sánh hơn: S1 + be + adj-er/more adj + than + S2. \nSo sánh nhất: S + be + the + adj-est/most adj.",
      }
    ],
    quizzes: [
      {
        id: "u2-q1",
        type: "mcq",
        question: "City life is ______ than life in the countryside.",
        options: ["busy", "busier", "more busy", "the busiest"],
        correctAnswer: "busier",
        explanation: "Với tính từ ngắn kết thúc bằng 'y', ta đổi 'y' thành 'i' rồi thêm 'er'."
      }
    ]
  },
  {
    id: 3,
    title: "Unit 3: Teen Stress and Pressure",
    subtitle: "Áp lực tuổi thiếu niên",
    grammarPoints: [
      {
        id: "u3-p1",
        title: "Reported Speech (1)",
        description: "Câu tường thuật với động từ khuyết thiếu.",
        content: "Khi chuyển sang câu tường thuật, ta cần lùi thì và thay đổi đại từ, trạng từ chỉ thời gian/nơi chốn.",
      }
    ],
    quizzes: [
      {
        id: "u3-q1",
        type: "mcq",
        question: "She said, 'I can help you.' -> She said that she ______ help me.",
        options: ["can", "could", "will", "would"],
        correctAnswer: "could",
        explanation: "Trong câu tường thuật, 'can' phải lùi thì thành 'could'."
      }
    ]
  }
];

export const LEADERBOARD_MOCK = [
  { name: "Nguyễn Văn A", score: 1250, rank: 1 },
  { name: "Lê Thị B", score: 1100, rank: 2 },
  { name: "Trần Văn C", score: 980, rank: 3 },
  { name: "Phạm Minh D", score: 850, rank: 4 },
  { name: "Hoàng Anh E", score: 720, rank: 5 },
];
