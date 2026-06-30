export type UserRole = "director" | "teacher" | "student";

export interface BaseUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  school: string;
  region: string;
  joinedAt: string;
}

export interface StudentProfile extends BaseUser {
  role: "student";
  xp: number;
  level: number;
  streak: number;
  dailyGoal: number;
  todayXp: number;
  accuracy: number;
  rank: number;
}

export interface TeacherProfile extends BaseUser {
  role: "teacher";
  status: "approved" | "pending";
  subjectsCount: number;
  studentsCount: number;
  avgResult: number;
}

export interface DirectorProfile extends BaseUser {
  role: "director";
}

export type AnyUser = StudentProfile | TeacherProfile | DirectorProfile;

export interface Section {
  id: string;
  title: string;
  titleMn: string;
  description: string;
  icon: string;
  color: string;
  lessonsCount: number;
  progress: number;
  topics: Topic[];
}

export interface Topic {
  id: string;
  title: string;
  videoMinutes: number;
  hasNote: boolean;
  hasPdf: boolean;
  flashcardsCount: number;
  completed: boolean;
}

export interface Flashcard {
  id: string;
  sectionId: string;
  front: string;
  back: string;
  mastered: boolean;
}

export type Difficulty = "easy" | "medium" | "hard";

export interface Question {
  id: string;
  sectionId: string;
  sectionTitle: string;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  flagged?: boolean;
  answeredCorrectly?: boolean | null;
}

export interface TestResult {
  id: string;
  date: string;
  sectionTitle: string;
  totalQuestions: number;
  correct: number;
  wrong: number;
  percentage: number;
  weakTopics: string[];
}

export interface MockExamResult {
  id: string;
  date: string;
  score: number;
  maxScore: number;
  percentage: number;
  correct: number;
  wrong: number;
  durationMinutes: number;
  weakSections: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  total: number;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  xp: number;
  school: string;
  isCurrentUser?: boolean;
}

export interface AnalyticsPoint {
  label: string;
  value: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  date: string;
  type: "info" | "success" | "warning";
  read: boolean;
}

export interface CourseStats {
  totalStudents: number;
  totalTeachers: number;
  totalCourses: number;
  totalTests: number;
  activeUsers: number;
  avgCompletion: number;
}
