"use client";

import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import * as client from "../../client";
import { quizPoints, type Question, type Quiz } from "../../types";
import QuestionEditor from "./QuestionEditor";

const newQuestion = (): Question => ({
  _id: crypto.randomUUID(),
  type: "MC",
  title: "New Question",
  points: 1,
  question: "",
  choices: [
    { _id: crypto.randomUUID(), text: "", correct: true },
    { _id: crypto.randomUUID(), text: "", correct: false },
  ],
  correct: true,
  answers: [""],
});

export default function Questions({
  quiz,
  setQuiz,
}: {
  quiz: Quiz;
  setQuiz: (quiz: Quiz) => void;
}) {
  // ids of saved questions open in edit mode
  const [editing, setEditing] = useState<string[]>([]);
  // new questions stay out of the quiz until they're saved, so points only count saved ones
  const [drafts, setDrafts] = useState<Question[]>([]);

  const addQuestion = () => setDrafts([...drafts, newQuestion()]);
  const save = async (question: Question) => {
    const isNew = drafts.some((d) => d._id === question._id);
    const questions = isNew
      ? [...quiz.questions, question]
      : quiz.questions.map((q) => (q._id === question._id ? question : q));
    await client.updateQuiz({ _id: quiz._id, questions });
    setQuiz({ ...quiz, questions });
    setDrafts(drafts.filter((d) => d._id !== question._id));
    setEditing(editing.filter((e) => e !== question._id));
  };
  const cancel = (id: string) => {
    // a brand new question that was never saved just goes away
    setDrafts(drafts.filter((d) => d._id !== id));
    setEditing(editing.filter((e) => e !== id));
  };
  const [notice, setNotice] = useState("");
  const remove = async (id: string) => {
    // students could open a published quiz with nothing in it
    if (quiz.published && quiz.questions.length === 1) {
      setNotice("A published quiz needs at least one question. Unpublish it first to remove the last one.");
      return;
    }
    setNotice("");
    const questions = quiz.questions.filter((q) => q._id !== id);
    await client.updateQuiz({ _id: quiz._id, questions });
    setQuiz({ ...quiz, questions });
    setEditing(editing.filter((e) => e !== id));
  };

  return (
    <div id="wd-quiz-questions">
      <div className="mb-3 text-right text-sm text-neutral-600">
        Points <span id="wd-questions-points">{quizPoints(quiz)}</span>
      </div>
      {notice && <p id="wd-questions-notice" className="mb-3 rounded bg-red-50 p-3 text-sm text-red-700">{notice}</p>}
      {quiz.questions.length + drafts.length === 0 && (
        <p className="mb-3 text-neutral-600">No questions yet.</p>
      )}
      <ul id="wd-question-list" className="m-0 list-none p-0">
        {quiz.questions.map((q, i) => (
          <QuestionEditor
            key={q._id}
            number={i + 1}
            question={q}
            editing={editing.includes(q._id)}
            onEdit={() => setEditing([...editing, q._id])}
            onSave={save}
            onCancel={() => cancel(q._id)}
            onDelete={() => remove(q._id)}
          />
        ))}
        {drafts.map((q, i) => (
          <QuestionEditor
            key={q._id}
            number={quiz.questions.length + i + 1}
            question={q}
            editing
            onEdit={() => {}}
            onSave={save}
            onCancel={() => cancel(q._id)}
            onDelete={() => cancel(q._id)}
          />
        ))}
      </ul>
      <div className="text-center">
        <button
          type="button"
          id="wd-new-question"
          onClick={addQuestion}
          className="inline-flex items-center gap-1 rounded border bg-neutral-100 px-3 py-1.5"
        >
          <FaPlus /> New Question
        </button>
      </div>
    </div>
  );
}
