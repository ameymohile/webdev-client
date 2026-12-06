import type { Question, Quiz } from "./types";

// quill leaves "<p><br></p>" behind when the box looks empty
export const isBlankHtml = (html: string) =>
  html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim() === "";

export function detailsErrors(quiz: Quiz, publishing: boolean) {
  const errors: string[] = [];
  if (!quiz.title.trim()) errors.push("Give the quiz a title.");
  if (!(quiz.timeLimit >= 1)) errors.push("Time limit must be at least 1 minute.");
  if (quiz.multipleAttempts && !(quiz.howManyAttempts >= 1)) {
    errors.push("How Many Attempts must be at least 1.");
  }
  // dates are YYYY-MM-DD strings, so plain string compare works
  const { due, available, until } = quiz;
  if (available && until && available > until) {
    errors.push("The Available from date must be on or before the Until date.");
  }
  if (due && available && due < available) {
    errors.push("The Due date can't be before the Available from date.");
  }
  if (due && until && due > until) {
    errors.push("The Due date can't be after the Until date.");
  }
  if (publishing && quiz.questions.length === 0) {
    errors.push("Add at least one question before publishing.");
  }
  return errors;
}

export function questionErrors(q: Question) {
  const errors: string[] = [];
  if (!q.title.trim()) errors.push("Give the question a title.");
  if (!(q.points > 0)) errors.push("Points must be more than 0.");
  if (isBlankHtml(q.question)) errors.push("Type the question.");
  if (q.type === "MC") {
    if (q.choices.length < 2) errors.push("Add at least two choices.");
    if (q.choices.some((c) => !c.text.trim())) {
      errors.push("Fill in every choice or remove the empty ones.");
    }
    if (q.choices.filter((c) => c.correct).length !== 1) {
      errors.push("Pick the correct choice.");
    }
  }
  if (q.type === "FILL") {
    if (!q.answers.some((a) => a.trim())) {
      errors.push("Add at least one correct answer.");
    } else if (q.answers.some((a) => !a.trim())) {
      errors.push("Fill in every answer or remove the empty ones.");
    }
  }
  return errors;
}
