import {
  Section,
  Flashcard,
  Question,
  StudentProfile,
  TeacherProfile,
  DirectorProfile,
  LeaderboardEntry,
  Achievement,
  AnalyticsPoint,
  TestResult,
  MockExamResult,
  NotificationItem,
  CourseStats,
} from "@/types";

export const currentStudent: StudentProfile = {
  id: "stu-001",
  name: "Айдана Қасымова",
  email: "aidana.k@niigem800.mn",
  avatar: "https://i.pravatar.cc/150?img=47",
  role: "student",
  school: "Баян-Өлгий №1 мектебі",
  region: "Баян-Өлгий аймағы",
  joinedAt: "2025-09-02",
  xp: 4280,
  level: 12,
  streak: 18,
  dailyGoal: 50,
  todayXp: 30,
  accuracy: 84,
  rank: 7,
};

export const currentTeacher: TeacherProfile = {
  id: "tch-001",
  name: "Серік Мұратұлы",
  email: "serik.m@niigem800.mn",
  avatar: "https://i.pravatar.cc/150?img=12",
  role: "teacher",
  school: "Баян-Өлгий №1 мектебі",
  region: "Баян-Өлгий аймағы",
  joinedAt: "2025-08-15",
  status: "approved",
  subjectsCount: 5,
  studentsCount: 186,
  avgResult: 78,
};

export const currentDirector: DirectorProfile = {
  id: "dir-001",
  name: "Гүлнар Әбенқызы",
  email: "gulnar.a@niigem800.mn",
  avatar: "https://i.pravatar.cc/150?img=32",
  role: "director",
  school: "Баян-Өлгий №1 мектебі",
  region: "Баян-Өлгий аймағы",
  joinedAt: "2025-07-01",
};

export const sections: Section[] = [
  {
    id: "sec-1",
    title: "Нийгэм, Нийгмийн харилцаа",
    titleMn: "Қоғам және қоғамдық қатынастар",
    description: "Қоғамның құрылымы, әлеуметтік институттар мен қатынастар негіздері",
    icon: "Users",
    color: "primary",
    lessonsCount: 14,
    progress: 72,
    topics: [
      { id: "t-1-1", title: "Қоғам ұғымы және оның белгілері", videoMinutes: 12, hasNote: true, hasPdf: true, flashcardsCount: 18, completed: true },
      { id: "t-1-2", title: "Әлеуметтік институттар", videoMinutes: 15, hasNote: true, hasPdf: true, flashcardsCount: 22, completed: true },
      { id: "t-1-3", title: "Әлеуметтік топтар мен қауымдастықтар", videoMinutes: 10, hasNote: true, hasPdf: false, flashcardsCount: 16, completed: true },
      { id: "t-1-4", title: "Әлеуметтік мобильділік", videoMinutes: 9, hasNote: true, hasPdf: true, flashcardsCount: 14, completed: false },
      { id: "t-1-5", title: "Отбасы — қоғамның негізгі институты", videoMinutes: 11, hasNote: true, hasPdf: true, flashcardsCount: 20, completed: false },
    ],
  },
  {
    id: "sec-2",
    title: "Соёл",
    titleMn: "Мәдениет",
    description: "Мәдениет түрлері, дәстүр, өнер және рухани құндылықтар",
    icon: "Palette",
    color: "secondary",
    lessonsCount: 11,
    progress: 45,
    topics: [
      { id: "t-2-1", title: "Мәдениет ұғымы және түрлері", videoMinutes: 13, hasNote: true, hasPdf: true, flashcardsCount: 19, completed: true },
      { id: "t-2-2", title: "Дәстүр мен әдет-ғұрып", videoMinutes: 10, hasNote: true, hasPdf: false, flashcardsCount: 15, completed: true },
      { id: "t-2-3", title: "Дін және рухани мәдениет", videoMinutes: 14, hasNote: true, hasPdf: true, flashcardsCount: 21, completed: false },
      { id: "t-2-4", title: "Бұқаралық және элиталық мәдениет", videoMinutes: 8, hasNote: true, hasPdf: true, flashcardsCount: 12, completed: false },
    ],
  },
  {
    id: "sec-3",
    title: "Эрх зүй",
    titleMn: "Құқық",
    description: "Құқықтық жүйе, конституция, азаматтық және қылмыстық құқық негіздері",
    icon: "Scale",
    color: "primary",
    lessonsCount: 16,
    progress: 30,
    topics: [
      { id: "t-3-1", title: "Құқық ұғымы және қайнар көздері", videoMinutes: 16, hasNote: true, hasPdf: true, flashcardsCount: 24, completed: true },
      { id: "t-3-2", title: "Моңғолия Конституциясы", videoMinutes: 18, hasNote: true, hasPdf: true, flashcardsCount: 28, completed: false },
      { id: "t-3-3", title: "Адам құқықтары мен бостандықтары", videoMinutes: 12, hasNote: true, hasPdf: true, flashcardsCount: 20, completed: false },
      { id: "t-3-4", title: "Азаматтық-құқықтық қатынастар", videoMinutes: 14, hasNote: true, hasPdf: false, flashcardsCount: 17, completed: false },
      { id: "t-3-5", title: "Қылмыстық жауапкершілік негіздері", videoMinutes: 11, hasNote: true, hasPdf: true, flashcardsCount: 15, completed: false },
    ],
  },
  {
    id: "sec-4",
    title: "Эдийн засаг",
    titleMn: "Экономика",
    description: "Нарықтық экономика, сұраныс пен ұсыныс, мемлекеттік экономикалық саясат",
    icon: "TrendingUp",
    color: "secondary",
    lessonsCount: 13,
    progress: 58,
    topics: [
      { id: "t-4-1", title: "Экономика ұғымы және ресурстар", videoMinutes: 12, hasNote: true, hasPdf: true, flashcardsCount: 18, completed: true },
      { id: "t-4-2", title: "Сұраныс пен ұсыныс заңы", videoMinutes: 15, hasNote: true, hasPdf: true, flashcardsCount: 23, completed: true },
      { id: "t-4-3", title: "Нарық түрлері мен бәсеке", videoMinutes: 13, hasNote: true, hasPdf: false, flashcardsCount: 19, completed: false },
      { id: "t-4-4", title: "Мемлекеттің экономикадағы рөлі", videoMinutes: 10, hasNote: true, hasPdf: true, flashcardsCount: 16, completed: false },
    ],
  },
  {
    id: "sec-5",
    title: "Олон улсын харилцаа",
    titleMn: "Халықаралық қатынастар",
    description: "Халықаралық ұйымдар, дипломатия және жаһандану үдерістері",
    icon: "Globe",
    color: "primary",
    lessonsCount: 10,
    progress: 15,
    topics: [
      { id: "t-5-1", title: "Халықаралық қатынастар жүйесі", videoMinutes: 14, hasNote: true, hasPdf: true, flashcardsCount: 20, completed: true },
      { id: "t-5-2", title: "БҰҰ және халықаралық ұйымдар", videoMinutes: 16, hasNote: true, hasPdf: true, flashcardsCount: 25, completed: false },
      { id: "t-5-3", title: "Жаһандану және оның салдары", videoMinutes: 11, hasNote: true, hasPdf: false, flashcardsCount: 14, completed: false },
    ],
  },
];

export const flashcards: Flashcard[] = sections.flatMap((s) =>
  s.topics.slice(0, 2).map((t, i) => ({
    id: `fc-${t.id}`,
    sectionId: s.id,
    front: `${t.title} — негізгі анықтама қандай?`,
    back: `${t.title} тақырыбының негізгі түсінігі осы бөлімнің конспектісінде толық берілген.`,
    mastered: i === 0,
  }))
);

const difficulties: Array<"easy" | "medium" | "hard"> = ["easy", "medium", "hard"];

export const questions: Question[] = sections.flatMap((s, si) =>
  Array.from({ length: 10 }).map((_, i) => {
    const correctIndex = i % 4;
    return {
      id: `q-${s.id}-${i}`,
      sectionId: s.id,
      sectionTitle: s.title,
      difficulty: difficulties[i % 3],
      question: `${s.titleMn} бөлімі бойынша ${i + 1}-сұрақ: төмендегі тұжырымдардың қайсысы дұрыс?`,
      options: [
        `${s.titleMn} жөніндегі 1-нұсқа тұжырымы`,
        `${s.titleMn} жөніндегі 2-нұсқа тұжырымы`,
        `${s.titleMn} жөніндегі 3-нұсқа тұжырымы`,
        `${s.titleMn} жөніндегі 4-нұсқа тұжырымы`,
      ],
      correctIndex,
      explanation: `Дұрыс жауап — ${correctIndex + 1}-нұсқа, себебі ${s.titleMn} бөлімінің негізгі ұғымдарына сәйкес келеді.`,
      flagged: i === 3,
      answeredCorrectly: si === 0 ? i % 3 !== 0 : null,
    };
  })
);

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, name: "Нұрлан Бекетов", avatar: "https://i.pravatar.cc/150?img=51", xp: 8920, school: "Баян-Өлгий №2 мектебі" },
  { rank: 2, name: "Әсел Тоқтарова", avatar: "https://i.pravatar.cc/150?img=25", xp: 8410, school: "Баян-Өлгий №1 мектебі" },
  { rank: 3, name: "Дәурен Қайратұлы", avatar: "https://i.pravatar.cc/150?img=14", xp: 7990, school: "Сагсай мектебі" },
  { rank: 4, name: "Маржан Сейтқали", avatar: "https://i.pravatar.cc/150?img=29", xp: 6730, school: "Баян-Өлгий №1 мектебі" },
  { rank: 5, name: "Бақытжан Нұрлыбек", avatar: "https://i.pravatar.cc/150?img=8", xp: 5980, school: "Цэнгэл мектебі" },
  { rank: 6, name: "Айгерім Серікқызы", avatar: "https://i.pravatar.cc/150?img=33", xp: 5210, school: "Баян-Өлгий №3 мектебі" },
  { rank: 7, name: currentStudent.name, avatar: currentStudent.avatar, xp: currentStudent.xp, school: currentStudent.school, isCurrentUser: true },
  { rank: 8, name: "Ерлан Мұхамедов", avatar: "https://i.pravatar.cc/150?img=18", xp: 3920, school: "Сагсай мектебі" },
  { rank: 9, name: "Жанар Әміржанқызы", avatar: "https://i.pravatar.cc/150?img=44", xp: 3540, school: "Цэнгэл мектебі" },
  { rank: 10, name: "Тимур Оразбеков", avatar: "https://i.pravatar.cc/150?img=22", xp: 3110, school: "Баян-Өлгий №2 мектебі" },
];

export const achievements: Achievement[] = [
  { id: "ach-1", title: "Алғашқы қадам", description: "Алғашқы сабақты аяқта", icon: "Footprints", unlocked: true, progress: 1, total: 1 },
  { id: "ach-2", title: "7 күндік streak", description: "Қатарынан 7 күн оқы", icon: "Flame", unlocked: true, progress: 7, total: 7 },
  { id: "ach-3", title: "Тест шебері", description: "20 тестті 90%+ нәтижемен тапсыр", icon: "Trophy", unlocked: false, progress: 12, total: 20 },
  { id: "ach-4", title: "Mock Exam Pro", description: "5 mock examды толық тапсыр", icon: "Award", unlocked: false, progress: 2, total: 5 },
  { id: "ach-5", title: "Карта жинаушы", description: "100 flashcard меңгер", icon: "Layers", unlocked: false, progress: 64, total: 100 },
  { id: "ach-6", title: "30 күндік streak", description: "Қатарынан 30 күн оқы", icon: "Flame", unlocked: false, progress: 18, total: 30 },
];

export const weeklyActivity: AnalyticsPoint[] = [
  { label: "Дс", value: 45 },
  { label: "Сс", value: 62 },
  { label: "Ср", value: 38 },
  { label: "Бс", value: 70 },
  { label: "Жм", value: 55 },
  { label: "Сб", value: 80 },
  { label: "Жс", value: 30 },
];

export const monthlyProgress: AnalyticsPoint[] = [
  { label: "Қаң", value: 120 },
  { label: "Ақп", value: 210 },
  { label: "Нау", value: 340 },
  { label: "Сәу", value: 280 },
  { label: "Мам", value: 410 },
  { label: "Мау", value: 480 },
];

export const sectionAccuracy: AnalyticsPoint[] = sections.map((s) => ({
  label: s.title.split(",")[0],
  value: s.progress,
}));

export const testResults: TestResult[] = [
  { id: "tr-1", date: "2026-06-24", sectionTitle: "Эдийн засаг", totalQuestions: 20, correct: 17, wrong: 3, percentage: 85, weakTopics: ["Нарық түрлері мен бәсеке"] },
  { id: "tr-2", date: "2026-06-20", sectionTitle: "Эрх зүй", totalQuestions: 30, correct: 21, wrong: 9, percentage: 70, weakTopics: ["Моңғолия Конституциясы", "Қылмыстық жауапкершілік"] },
  { id: "tr-3", date: "2026-06-15", sectionTitle: "Соёл", totalQuestions: 10, correct: 9, wrong: 1, percentage: 90, weakTopics: [] },
  { id: "tr-4", date: "2026-06-10", sectionTitle: "Нийгэм, Нийгмийн харилцаа", totalQuestions: 20, correct: 16, wrong: 4, percentage: 80, weakTopics: ["Әлеуметтік мобильділік"] },
];

export const mockExamResults: MockExamResult[] = [
  { id: "me-1", date: "2026-06-22", score: 680, maxScore: 800, percentage: 85, correct: 51, wrong: 9, durationMinutes: 105, weakSections: ["Эрх зүй"] },
  { id: "me-2", date: "2026-06-05", score: 612, maxScore: 800, percentage: 76.5, correct: 46, wrong: 14, durationMinutes: 110, weakSections: ["Эрх зүй", "Олон улсын харилцаа"] },
];

export const notifications: NotificationItem[] = [
  { id: "n-1", title: "Жаңа Mock Exam қолжетімді", body: "ЭЕШ форматындағы жаңа сынақ емтиханы жарияланды.", date: "2026-06-29", type: "info", read: false },
  { id: "n-2", title: "Streak сақталды!", body: "Сіз 18 күн қатарынан оқып келесіз. Жалғастырыңыз!", date: "2026-06-29", type: "success", read: false },
  { id: "n-3", title: "Аптаның үздігі", body: "Бұл апта рейтингте 7-орынды иеленіп тұрсыз.", date: "2026-06-27", type: "success", read: true },
  { id: "n-4", title: "Жаңа сабақ қосылды", body: "«Эрх зүй» бөліміне жаңа видео сабақ қосылды.", date: "2026-06-25", type: "info", read: true },
];

export const courseStats: CourseStats = {
  totalStudents: 1842,
  totalTeachers: 34,
  totalCourses: 1,
  totalTests: 286,
  activeUsers: 612,
  avgCompletion: 64,
};

export const directorStudentGrowth: AnalyticsPoint[] = [
  { label: "Қаң", value: 420 },
  { label: "Ақп", value: 610 },
  { label: "Нау", value: 890 },
  { label: "Сәу", value: 1120 },
  { label: "Мам", value: 1510 },
  { label: "Мау", value: 1842 },
];

export const teacherList: TeacherProfile[] = [
  { ...currentTeacher },
  { id: "tch-002", name: "Айнұр Жұмабекова", email: "ainur.zh@niigem800.mn", avatar: "https://i.pravatar.cc/150?img=20", role: "teacher", school: "Баян-Өлгий №1 мектебі", region: "Баян-Өлгий аймағы", joinedAt: "2025-09-10", status: "approved", subjectsCount: 3, studentsCount: 142, avgResult: 81 },
  { id: "tch-003", name: "Болат Сәрсенбаев", email: "bolat.s@niigem800.mn", avatar: "https://i.pravatar.cc/150?img=15", role: "teacher", school: "Сагсай мектебі", region: "Баян-Өлгий аймағы", joinedAt: "2026-01-22", status: "pending", subjectsCount: 1, studentsCount: 0, avgResult: 0 },
  { id: "tch-004", name: "Гүлмира Әлібекова", email: "gulmira.a@niigem800.mn", avatar: "https://i.pravatar.cc/150?img=9", role: "teacher", school: "Цэнгэл мектебі", region: "Баян-Өлгий аймағы", joinedAt: "2025-10-05", status: "approved", subjectsCount: 4, studentsCount: 98, avgResult: 73 },
];

export const studentList: StudentProfile[] = [
  { ...currentStudent },
  { id: "stu-002", name: "Нұрлан Бекетов", email: "nurlan.b@niigem800.mn", avatar: "https://i.pravatar.cc/150?img=51", role: "student", school: "Баян-Өлгий №2 мектебі", region: "Баян-Өлгий аймағы", joinedAt: "2025-09-05", xp: 8920, level: 24, streak: 41, dailyGoal: 80, todayXp: 80, accuracy: 92, rank: 1 },
  { id: "stu-003", name: "Әсел Тоқтарова", email: "asel.t@niigem800.mn", avatar: "https://i.pravatar.cc/150?img=25", role: "student", school: "Баян-Өлгий №1 мектебі", region: "Баян-Өлгій аймағы", joinedAt: "2025-09-08", xp: 8410, level: 22, streak: 35, dailyGoal: 70, todayXp: 70, accuracy: 89, rank: 2 },
  { id: "stu-004", name: "Дәурен Қайратұлы", email: "dauren.k@niigem800.mn", avatar: "https://i.pravatar.cc/150?img=14", role: "student", school: "Сагсай мектебі", region: "Баян-Өлгий аймағы", joinedAt: "2025-09-12", xp: 7990, level: 21, streak: 12, dailyGoal: 60, todayXp: 20, accuracy: 81, rank: 3 },
];
