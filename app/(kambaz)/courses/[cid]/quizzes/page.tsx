"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FaPlus, FaRocket, FaCheckCircle, FaBan } from "react-icons/fa";
import { IoEllipsisVertical } from "react-icons/io5";
import * as client from "./client";
import { quizPoints, type Quiz } from "./types";
import { availability, shortDate } from "./dates";
import { useAccountContext } from "../../../account/AccountContext";

export default function Quizzes() {
  const { cid } = useParams<{ cid: string }>();
  const router = useRouter();
  const { currentUser } = useAccountContext();
  // matches the server, only faculty and admins get the editing side
  const isStudent = !["FACULTY", "ADMIN"].includes(currentUser?.role ?? "");
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"title" | "due" | "available" | "">("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const load = async () => {
      const list: Quiz[] = await client.findQuizzesForCourse(cid);
      setQuizzes(list);
      if (!isStudent) return;
      // students see the score from their last try on each quiz
      const lasts = await Promise.all(
        list.map((q) => client.findLastAttempt(q._id).catch(() => ({ attempt: null }))),
      );
      const found: Record<string, number> = {};
      list.forEach((q, i) => {
        if (lasts[i].attempt) found[q._id] = lasts[i].attempt.score;
      });
      setScores(found);
    };
    load();
  }, [cid, isStudent]);

  const addQuiz = async () => {
    const quiz = await client.createQuiz(cid, { title: "New Quiz" });
    router.push(`/courses/${cid}/quizzes/${quiz._id}`);
  };
  const togglePublish = async (quiz: Quiz) => {
    // an empty quiz would show students nothing to answer
    if (!quiz.published && quiz.questions.length === 0) {
      setNotice(`Add at least one question to "${quiz.title}" before publishing it.`);
      setMenuFor(null);
      return;
    }
    setNotice("");
    const saved = await client.updateQuiz({ ...quiz, published: !quiz.published });
    setQuizzes(quizzes.map((q) => (q._id === quiz._id ? saved : q)));
    setMenuFor(null);
  };
  const removeQuiz = async (quizId: string) => {
    await client.deleteQuiz(quizId);
    setQuizzes(quizzes.filter((q) => q._id !== quizId));
    setMenuFor(null);
  };

  const sorted = quizzes
    .filter((q) => q.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) =>
    sortBy ? (a[sortBy] ?? "").localeCompare(b[sortBy] ?? "") : 0,
  );

  return (
    <div id="wd-quizzes">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <input
          placeholder="Search for Quiz"
          id="wd-search-quiz"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded border px-3 py-1.5 text-sm"
        />
        {!isStudent && (
          <button
            id="wd-add-quiz"
            type="button"
            onClick={addQuiz}
            className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            <FaPlus /> Quiz
          </button>
        )}
      </div>
      {notice && <p id="wd-quizzes-notice" className="mb-3 rounded bg-red-50 p-3 text-sm text-red-700">{notice}</p>}
      <h3 className="mb-3 rounded bg-neutral-200 p-3 text-lg">Assignment Quizzes</h3>
      {sorted.length === 0 && (
        <p id="wd-quizzes-empty" className="text-neutral-600">
          {isStudent
            ? "No quizzes yet."
            : "No quizzes yet. Click + Quiz to add one."}
        </p>
      )}
      <ul id="wd-quiz-list" className="m-0 list-none p-0">
        {sorted.map((quiz) => (
          <li
            key={quiz._id}
            className="wd-quiz-list-item relative mb-3 flex gap-3 border border-neutral-300 border-l-[3px] border-l-green-600 bg-white p-3"
          >
            <FaRocket className="mt-1 shrink-0 text-xl text-green-700" />
            <div>
              <Link
                href={`/courses/${cid}/quizzes/${quiz._id}`}
                className="wd-quiz-link font-semibold text-neutral-900 no-underline"
              >
                {quiz.title}
              </Link>
              <div className="mt-1 text-sm text-neutral-600">
                <b>{availability(quiz)}</b>
                {quiz.due && <> | <b>Due</b> {shortDate(quiz.due)}</>}
                {" | "}{quizPoints(quiz)} pts | {quiz.questions.length} Questions
                {isStudent && scores[quiz._id] !== undefined && (
                  <> | <b>Score</b> {scores[quiz._id]}/{quizPoints(quiz)}</>
                )}
              </div>
            </div>
            {!isStudent && (
              <div className="ms-auto flex items-start gap-3">
                <button
                  type="button"
                  className="wd-publish-toggle"
                  onClick={() => togglePublish(quiz)}
                  title={quiz.published ? "Published" : "Unpublished"}
                >
                  {quiz.published ? (
                    <FaCheckCircle className="text-xl text-green-600" />
                  ) : (
                    <FaBan className="text-xl text-neutral-500" />
                  )}
                </button>
                <button
                  type="button"
                  className="wd-quiz-menu"
                  onClick={() => setMenuFor(menuFor === quiz._id ? null : quiz._id)}
                  title="Quiz menu"
                >
                  <IoEllipsisVertical className="text-xl" />
                </button>
              </div>
            )}
            {menuFor === quiz._id && (
              <div className="wd-quiz-context-menu absolute top-10 right-3 z-10 flex w-48 flex-col rounded border bg-white text-sm shadow">
                <Link href={`/courses/${cid}/quizzes/${quiz._id}`} className="px-3 py-2 text-left hover:bg-neutral-100">
                  Edit
                </Link>
                <button type="button" onClick={() => removeQuiz(quiz._id)} className="px-3 py-2 text-left hover:bg-neutral-100">
                  Delete
                </button>
                <button type="button" onClick={() => togglePublish(quiz)} className="px-3 py-2 text-left hover:bg-neutral-100">
                  {quiz.published ? "Unpublish" : "Publish"}
                </button>
                <div className="border-t px-3 py-2">
                  <label htmlFor="wd-quiz-sort" className="mb-1 block text-neutral-500">Sort</label>
                  <select
                    id="wd-quiz-sort"
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value as typeof sortBy);
                      setMenuFor(null);
                    }}
                    className="w-full rounded border px-2 py-1"
                  >
                    <option value="">None</option>
                    <option value="title">By name</option>
                    <option value="due">By due date</option>
                    <option value="available">By available date</option>
                  </select>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
