"use client";

import { useEffect, useRef, useState } from "react";
import type { Choice, Question, Quiz } from "./types";

export type Answers = Record<string, string | boolean>;

const shuffle = <T,>(list: T[]) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

// shows the questions with inputs, used by both preview and the real attempt
export default function QuizRunner({
  quiz,
  onSubmit,
}: {
  quiz: Quiz;
  onSubmit: (answers: Answers) => Promise<void>;
}) {
  const [answers, setAnswers] = useState<Answers>({});
  const [sending, setSending] = useState(false);
  const [current, setCurrent] = useState(0);
  // no timer when there is nothing to answer
  const limit = quiz.questions.length === 0 ? 0 : (quiz.timeLimit || 0) * 60;
  const [secondsLeft, setSecondsLeft] = useState(limit);
  // shuffle once when the quiz opens, not on every render
  const [choices] = useState<Record<string, Choice[]>>(() =>
    Object.fromEntries(
      quiz.questions.map((q) => [q._id, quiz.shuffleAnswers ? shuffle(q.choices) : q.choices]),
    ),
  );
  // the timer reads these, so it always sends the latest answers
  const answersRef = useRef<Answers>({});
  const onSubmitRef = useRef(onSubmit);
  const sentRef = useRef(false);
  useEffect(() => {
    onSubmitRef.current = onSubmit;
  });

  const answer = (id: string, value: string | boolean) => {
    answersRef.current = { ...answersRef.current, [id]: value };
    setAnswers(answersRef.current);
  };
  const submit = async () => {
    // one submit only, a double click would burn two attempts
    if (sentRef.current) return;
    sentRef.current = true;
    setSending(true);
    await onSubmitRef.current(answersRef.current).finally(() => {
      sentRef.current = false;
      setSending(false);
    });
  };

  // when time runs out the quiz is handed in with whatever was answered
  useEffect(() => {
    if (!limit) return;
    let left = limit;
    const timer = setInterval(() => {
      left -= 1;
      setSecondsLeft(left);
      if (left <= 0) {
        clearInterval(timer);
        submit();
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [limit]);

  if (quiz.questions.length === 0) {
    return <p id="wd-quiz-no-questions" className="text-neutral-700">This quiz has no questions yet.</p>;
  }

  const oneAtATime = quiz.oneQuestionAtATime && quiz.questions.length > 1;
  // locking only makes sense one question at a time: you can't go back to an earlier one
  const canGoBack = !quiz.lockQuestionsAfterAnswering;
  const shown = oneAtATime ? [quiz.questions[current]] : quiz.questions;
  const isLast = !oneAtATime || current === quiz.questions.length - 1;

  return (
    <div id="wd-quiz-runner">
      {limit > 0 && (
        <p id="wd-quiz-timer" className={`mb-3 text-right text-sm ${secondsLeft < 60 ? "text-red-600" : "text-neutral-600"}`}>
          Time left: {clock(secondsLeft)}
        </p>
      )}
      {quiz.webcamRequired && (
        <p className="mb-3 text-sm text-neutral-600">This quiz asks for your webcam to be on.</p>
      )}
      <ol className="m-0 list-none p-0">
        {shown.map((q) => (
          <QuestionInputs
            key={q._id}
            question={q}
            label={`Question ${quiz.questions.indexOf(q) + 1}${oneAtATime ? ` of ${quiz.questions.length}` : ""}`}
            choices={choices[q._id]}
            value={answers[q._id]}
            onAnswer={(value) => answer(q._id, value)}
          />
        ))}
      </ol>
      <div className="flex justify-end gap-2">
        {oneAtATime && canGoBack && current > 0 && (
          <button type="button" id="wd-prev-question" onClick={() => setCurrent(current - 1)} className="rounded border bg-neutral-100 px-4 py-2">
            Previous
          </button>
        )}
        {!isLast && (
          <button type="button" id="wd-next-question" onClick={() => setCurrent(current + 1)} className="rounded border bg-neutral-100 px-4 py-2">
            Next
          </button>
        )}
        {isLast && (
          <button
            type="button"
            id="wd-submit-quiz"
            disabled={sending}
            onClick={submit}
            className="rounded bg-red-600 px-4 py-2 text-white disabled:opacity-50"
          >
            Submit Quiz
          </button>
        )}
      </div>
    </div>
  );
}

function QuestionInputs({
  question: q,
  label,
  choices,
  value,
  onAnswer,
}: {
  question: Question;
  label: string;
  choices: Choice[];
  value: string | boolean | undefined;
  onAnswer: (value: string | boolean) => void;
}) {
  return (
    <li className="wd-take-question mb-6 rounded border border-neutral-300 bg-white">
      <div className="flex justify-between bg-neutral-100 px-3 py-2 font-semibold">
        <span>{label}</span>
        <span>{q.points} pts</span>
      </div>
      <div className="p-4">
        <div className="mb-3" dangerouslySetInnerHTML={{ __html: q.question }} />
        {q.type === "MC" &&
          choices.map((c) => (
            <label key={c._id} className="mb-2 flex items-center gap-2 border-t pt-2">
              <input type="radio" name={q._id} checked={value === c._id} onChange={() => onAnswer(c._id)} />
              {c.text}
            </label>
          ))}
        {q.type === "TF" &&
          [true, false].map((v) => (
            <label key={String(v)} className="mb-2 flex items-center gap-2 border-t pt-2">
              <input type="radio" name={q._id} checked={value === v} onChange={() => onAnswer(v)} />
              {v ? "True" : "False"}
            </label>
          ))}
        {q.type === "FILL" && (
          <input
            className="wd-take-blank rounded border border-neutral-300 px-3 py-2"
            placeholder="Your answer"
            value={String(value ?? "")}
            onChange={(e) => onAnswer(e.target.value)}
          />
        )}
      </div>
    </li>
  );
}
