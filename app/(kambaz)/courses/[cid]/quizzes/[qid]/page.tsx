"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaPencilAlt } from "react-icons/fa";
import * as client from "../client";
import { quizPoints, type Attempt, type Quiz } from "../types";
import Results from "../Results";
import { availability } from "../dates";
import { useAccountContext } from "../../../../account/AccountContext";

const yesNo = (b: boolean) => (b ? "Yes" : "No");

export default function QuizDetails() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const { currentUser } = useAccountContext();
  const isStudent = !["FACULTY", "ADMIN"].includes(currentUser?.role ?? "");
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [last, setLast] = useState<{ attempt: Attempt | null; count: number }>({ attempt: null, count: 0 });

  useEffect(() => {
    const load = async () => {
      setQuiz(await client.findQuizById(qid));
      setLast(await client.findLastAttempt(qid));
    };
    load();
  }, [qid]);

  if (!quiz) return <p>Loading...</p>;

  const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
  const rows: [string, string | number][] = [
    ["Quiz Type", quiz.quizType],
    ["Points", quizPoints(quiz)],
    ["Assignment Group", quiz.assignmentGroup],
    ["Shuffle Answers", yesNo(quiz.shuffleAnswers)],
    ["Time Limit", `${quiz.timeLimit} Minutes`],
    ["Multiple Attempts", yesNo(quiz.multipleAttempts)],
    ["How Many Attempts", quiz.multipleAttempts ? quiz.howManyAttempts : 1],
    ["Show Correct Answers", quiz.showCorrectAnswers],
    ["Access Code", quiz.accessCode || "None"],
    ["One Question at a Time", yesNo(quiz.oneQuestionAtATime)],
    ["Webcam Required", yesNo(quiz.webcamRequired)],
    ["Lock Questions After Answering", yesNo(quiz.lockQuestionsAfterAnswering)],
  ];

  return (
    <div id="wd-quiz-details" className="max-w-3xl">
      {!isStudent && (
        <div className="mb-4 flex justify-center gap-2">
          <Link
            id="wd-quiz-preview"
            href={`/courses/${cid}/quizzes/${qid}/preview`}
            className="rounded border bg-neutral-100 px-3 py-1.5 text-sm"
          >
            Preview
          </Link>
          <Link
            id="wd-quiz-edit"
            href={`/courses/${cid}/quizzes/${qid}/edit`}
            className="inline-flex items-center gap-1 rounded border bg-neutral-100 px-3 py-1.5 text-sm"
          >
            <FaPencilAlt /> Edit
          </Link>
        </div>
      )}
      <hr className="mb-4" />
      <h1 className="mb-4 text-2xl font-semibold">{quiz.title}</h1>
      {isStudent ? (
        <div className="mb-6">
          <p className="mb-3 text-neutral-700">
            {quiz.questions.length} questions, {quizPoints(quiz)} points, {quiz.timeLimit} minutes
          </p>
          <p className="mb-3 text-sm text-neutral-600">
            Attempts used: {last.count} of {allowed}
          </p>
          {availability(quiz) !== "Available" ? (
            <p id="wd-quiz-closed" className="text-neutral-700">{availability(quiz)}</p>
          ) : last.count < allowed ? (
            <Link
              id="wd-start-quiz"
              href={`/courses/${cid}/quizzes/${qid}/take`}
              className="rounded bg-red-600 px-4 py-2 text-white"
            >
              {last.count === 0 ? "Start Quiz" : "Take Again"}
            </Link>
          ) : (
            <p id="wd-no-attempts" className="text-neutral-700">No attempts left.</p>
          )}
          {/* students only ever see their latest try */}
          {last.attempt && (
            <div className="mt-6">
              <h2 className="mb-2 text-lg font-semibold">Last attempt</h2>
              <Results
                quiz={quiz}
                answers={last.attempt.answers}
                results={last.attempt.results}
                score={last.attempt.score}
                total={last.attempt.total}
                when={last.attempt.submittedAt}
              />
            </div>
          )}
        </div>
      ) : (
        <table className="mb-6">
          <tbody>
            {rows.map(([name, value]) => (
              <tr key={name}>
                <td className="py-1 pe-4 text-right font-semibold">{name}</td>
                <td className="py-1">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-left">
            <th className="py-2">Due</th>
            <th>Available from</th>
            <th>Until</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="py-2">{quiz.due || "-"}</td>
            <td>{quiz.available || "-"}</td>
            <td>{quiz.until || "-"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
