"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import * as client from "../../client";
import type { Attempt, Quiz } from "../../types";
import QuizRunner, { type Answers } from "../../QuizRunner";
import Results from "../../Results";
import { availability } from "../../dates";

export default function TakeQuiz() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [used, setUsed] = useState(0);
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setQuiz(await client.findQuizById(qid));
      setUsed((await client.findLastAttempt(qid)).count);
    };
    load();
  }, [qid]);

  if (!quiz) return <p>Loading...</p>;

  const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
  const open = availability(quiz) === "Available";
  const submit = async (answers: Answers) => {
    try {
      setAttempt(await client.submitAttempt(qid, answers, code));
    } catch (e) {
      // keep the answers on screen and say what went wrong
      const response = (e as { response?: { status?: number; data?: { message?: string } } }).response;
      setError(response?.status === 401
        ? "Your session has expired. Sign in again in another tab, then submit."
        : response?.data?.message ?? "Could not submit, try again");
    }
  };
  const back = (
    <Link href={`/courses/${cid}/quizzes/${qid}`} className="mt-4 inline-block rounded border bg-neutral-100 px-3 py-1.5">
      Back to quiz
    </Link>
  );

  return (
    <div id="wd-take-quiz" className="max-w-3xl">
      <h1 className="mb-4 text-2xl font-semibold">{quiz.title}</h1>
      {attempt ? (
        <>
          <Results
            quiz={quiz}
            answers={attempt.answers}
            results={attempt.results}
            score={attempt.score}
            total={attempt.total}
            when={attempt.submittedAt}
          />
          {back}
        </>
      ) : !open ? (
        <>
          <p id="wd-quiz-closed" className="text-neutral-700">{availability(quiz)}.</p>
          {back}
        </>
      ) : used >= allowed ? (
        <>
          <p id="wd-no-attempts" className="text-neutral-700">You have used all {allowed} of your attempts on this quiz.</p>
          {back}
        </>
      ) : (
        <>
          <p className="mb-4 text-sm text-neutral-600">Attempt {used + 1} of {allowed}</p>
          {quiz.accessCode && (
            <div className="mb-4">
              <label htmlFor="wd-access-code" className="mb-1 block">Access Code</label>
              <input
                id="wd-access-code"
                value={code}
                placeholder="Ask your instructor for the code"
                onChange={(e) => setCode(e.target.value)}
                className="rounded border border-neutral-300 px-3 py-2"
              />
            </div>
          )}
          {error && <p id="wd-take-error" className="mb-4 rounded bg-red-50 p-3 text-red-700">{error}</p>}
          <QuizRunner quiz={quiz} onSubmit={submit} />
        </>
      )}
    </div>
  );
}
