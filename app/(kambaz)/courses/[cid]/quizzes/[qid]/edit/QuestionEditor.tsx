"use client";

import { useState } from "react";
import { FaPencilAlt, FaTrash } from "react-icons/fa";
import type { Question } from "../../types";
import Editor from "../../Editor";
import ChoicesEditor from "./ChoicesEditor";
import AnswersEditor from "./AnswersEditor";
import ErrorList from "../../ErrorList";
import { questionErrors } from "../../validation";

const TYPE_NAMES = { MC: "Multiple Choice", TF: "True/False", FILL: "Fill in the Blank" };

export default function QuestionEditor({
  number,
  question,
  editing,
  onEdit,
  onSave,
  onCancel,
  onDelete,
}: {
  number: number;
  question: Question;
  editing: boolean;
  onEdit: () => void;
  onSave: (question: Question) => void;
  onCancel: () => void;
  onDelete: () => void;
}) {
  // work on a copy so cancel can throw the changes away
  const [draft, setDraft] = useState<Question>(question);
  const set = (changes: Partial<Question>) => setDraft({ ...draft, ...changes });
  // only start showing errors once they try to save
  const [tried, setTried] = useState(false);
  const errors = tried ? questionErrors(draft) : [];
  const save = () => {
    if (questionErrors(draft).length > 0) {
      setTried(true);
      return;
    }
    setTried(false);
    onSave(draft);
  };

  if (!editing) {
    return (
      <li className="wd-question mb-4 rounded border border-neutral-300 bg-white">
        <div className="flex items-center justify-between bg-neutral-100 px-3 py-2">
          <span className="font-semibold">
            Question {number}: {question.title}
          </span>
          <span className="flex items-center gap-3 text-sm">
            {question.points} pts
            <FaPencilAlt className="wd-edit-question cursor-pointer text-blue-600" onClick={() => { setDraft(question); onEdit(); }} title="Edit question" />
            <FaTrash className="wd-delete-question cursor-pointer text-red-600" onClick={onDelete} title="Delete question" />
          </span>
        </div>
        <div className="p-3">
          <div className="mb-1 text-xs text-neutral-500">{TYPE_NAMES[question.type]}</div>
          <div dangerouslySetInnerHTML={{ __html: question.question }} />
        </div>
      </li>
    );
  }

  const input = "rounded border border-neutral-300 px-3 py-2";
  return (
    <li className="wd-question wd-question-editing mb-4 rounded border border-neutral-400 bg-white p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input
          className={`${input} wd-question-title flex-1`}
          value={draft.title}
          placeholder="Question title"
          aria-label="Question title"
          onChange={(e) => set({ title: e.target.value })}
        />
        <select
          className={`${input} wd-question-type`}
          value={draft.type}
          aria-label="Question type"
          onChange={(e) => set({ type: e.target.value as Question["type"] })}
        >
          <option value="MC">Multiple Choice</option>
          <option value="TF">True/False</option>
          <option value="FILL">Fill in the Blank</option>
        </select>
        <label className="flex items-center gap-2">
          pts:
          <input
            type="number"
            min={0}
            className={`${input} wd-question-points w-20`}
            value={draft.points}
            onChange={(e) => set({ points: parseInt(e.target.value) || 0 })}
          />
        </label>
      </div>
      <p className="mb-2 text-sm text-neutral-600">
        {draft.type === "MC" && "Enter your question and multiple answers, then select the one correct answer."}
        {draft.type === "TF" && "Enter your question text, then select if True or False is the correct answer."}
        {draft.type === "FILL" && "Enter your question text, then add all the possible correct answers for the blank."}
      </p>
      <label className="mb-1 block font-semibold">Question:</label>
      <Editor
        id={`wd-question-text-${question._id}`}
        value={draft.question}
        onChange={(html) => set({ question: html })}
        placeholder="Type the question here"
      />
      <label className="mt-4 mb-2 block font-semibold">Answers:</label>
      {draft.type === "MC" && (
        <ChoicesEditor choices={draft.choices} onChange={(choices) => set({ choices })} />
      )}
      {draft.type === "TF" && (
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2">
            <input type="radio" name={`tf-${question._id}`} checked={draft.correct === true} onChange={() => set({ correct: true })} />
            True
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name={`tf-${question._id}`} checked={draft.correct === false} onChange={() => set({ correct: false })} />
            False
          </label>
        </div>
      )}
      {draft.type === "FILL" && (
        <AnswersEditor answers={draft.answers} onChange={(answers) => set({ answers })} />
      )}
      <div className="mt-4">
        <ErrorList id={`wd-question-errors-${question._id}`} errors={errors} />
      </div>
      <div className="flex gap-2">
        <button type="button" className="wd-cancel-question rounded border bg-neutral-100 px-3 py-1.5" onClick={() => { setTried(false); onCancel(); }}>
          Cancel
        </button>
        <button type="button" className="wd-save-question rounded bg-red-600 px-3 py-1.5 text-white" onClick={save}>
          Update Question
        </button>
      </div>
    </li>
  );
}
