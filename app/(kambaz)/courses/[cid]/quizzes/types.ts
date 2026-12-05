export type Choice = { _id: string; text: string; correct?: boolean };

export type Question = {
  _id: string;
  type: "MC" | "TF" | "FILL";
  title: string;
  points: number;
  question: string;
  choices: Choice[];
  correct?: boolean;
  answers: string[];
};

export type Quiz = {
  _id: string;
  course: string;
  title: string;
  description: string;
  quizType: string;
  assignmentGroup: string;
  shuffleAnswers: boolean;
  timeLimit: number;
  multipleAttempts: boolean;
  howManyAttempts: number;
  showCorrectAnswers: string;
  accessCode: string;
  oneQuestionAtATime: boolean;
  webcamRequired: boolean;
  lockQuestionsAfterAnswering: boolean;
  due?: string;
  available?: string;
  until?: string;
  published: boolean;
  questions: Question[];
};

export type Attempt = {
  _id: string;
  answers: Record<string, string | boolean>;
  results: Record<string, boolean>;
  score: number;
  total: number;
  number: number;
  submittedAt: string;
};

// points always come from the questions, never typed in
export const quizPoints = (quiz: Quiz) =>
  quiz.questions.reduce((sum, q) => sum + (Number(q.points) || 0), 0);
