import type { Quiz } from "./types";

export const shortDate = (d?: string) =>
  d ? new Date(d + "T00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "";

export function availability(quiz: Quiz) {
  // en-CA gives YYYY-MM-DD in local time, same shape as the date inputs
  const today = new Date().toLocaleDateString("en-CA");
  if (quiz.until && today > quiz.until) return "Closed";
  if (quiz.available && today < quiz.available) {
    return `Not available until ${shortDate(quiz.available)}`;
  }
  return "Available";
}
