import { FaCheck, FaTimes } from "react-icons/fa";
import type { Quiz } from "./types";

// read only view of what was answered, green if right and red if wrong
export default function Results({
  quiz,
  answers,
  results,
  score,
  total,
  when,
}: {
  quiz: Quiz;
  answers: Record<string, string | boolean>;
  results: Record<string, boolean>;
  score: number;
  total: number;
  when?: string;
}) {
  const shown = (id: string) => {
    const q = quiz.questions.find((x) => x._id === id)!;
    const a = answers[id];
    if (a === undefined || a === "") return "No answer";
    if (q.type === "MC") return q.choices.find((c) => c._id === a)?.text ?? "No answer";
    if (q.type === "TF") return String(a) === "true" ? "True" : "False";
    return String(a);
  };

  return (
    <div id="wd-quiz-results">
      <h3 id="wd-quiz-score" className="mb-1 text-xl font-semibold">
        Score: {score} out of {total}
      </h3>
      {when && <p className="mb-4 text-sm text-neutral-600">Submitted {new Date(when).toLocaleString()}</p>}
      <ol className="m-0 list-none p-0">
        {quiz.questions.map((q, i) => {
          const right = results[q._id];
          return (
            <li
              key={q._id}
              className={`wd-result mb-4 rounded border-2 bg-white ${right ? "wd-result-right border-green-600" : "wd-result-wrong border-red-600"}`}
            >
              <div className={`flex justify-between px-3 py-2 font-semibold ${right ? "bg-green-50" : "bg-red-50"}`}>
                <span className="flex items-center gap-2">
                  {right ? <FaCheck className="text-green-600" /> : <FaTimes className="text-red-600" />}
                  Question {i + 1}
                </span>
                <span>{right ? q.points : 0} / {q.points} pts</span>
              </div>
              <div className="p-4">
                <div className="mb-2" dangerouslySetInnerHTML={{ __html: q.question }} />
                <div className="text-sm">
                  Your answer: <b>{shown(q._id)}</b>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
