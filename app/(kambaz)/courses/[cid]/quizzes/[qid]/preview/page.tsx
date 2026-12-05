"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaPencilAlt } from "react-icons/fa";
import * as client from "../../client";
import type { Quiz } from "../../types";
import QuizRunner, { type Answers } from "../../QuizRunner";
import Results from "../../Results";

type Graded = { score: number; total: number; results: Record<string, boolean> };

export default function QuizPreview() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [graded, setGraded] = useState<Graded | null>(null);

  useEffect(() => {
    const load = async () => {
      setQuiz(await client.findQuizById(qid));
    };
    load();
  }, [qid]);

  if (!quiz) return <p>Loading...</p>;

  // graded on the server like a real attempt, but nothing gets saved
  const submit = async (picked: Answers) => {
    setAnswers(picked);
    setGraded(await client.previewQuiz(qid, picked));
  };

  return (
    <div id="wd-quiz-preview-screen" className="max-w-3xl">
      <h1 className="mb-2 text-2xl font-semibold">{quiz.title}</h1>
      <p className="mb-4 rounded bg-red-50 p-3 text-red-700">
        This is a preview of the quiz. Answers are not saved.
      </p>
      {graded ? (
        <>
          <Results quiz={quiz} answers={answers} results={graded.results} score={graded.score} total={graded.total} />
          <button type="button" onClick={() => setGraded(null)} className="me-2 rounded border bg-neutral-100 px-3 py-1.5">
            Preview again
          </button>
        </>
      ) : (
        <QuizRunner quiz={quiz} onSubmit={submit} />
      )}
      <Link
        id="wd-preview-edit-quiz"
        href={`/courses/${cid}/quizzes/${qid}/edit?tab=questions`}
        className="mt-6 inline-flex items-center gap-1 rounded border bg-neutral-100 px-3 py-1.5"
      >
        <FaPencilAlt /> Edit Quiz
      </Link>
    </div>
  );
}
