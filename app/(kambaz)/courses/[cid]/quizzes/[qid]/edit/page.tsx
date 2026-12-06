"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import * as client from "../../client";
import { quizPoints, type Quiz } from "../../types";
import Editor from "../../Editor";
import Questions from "./Questions";
import ErrorList from "../../ErrorList";
import { detailsErrors } from "../../validation";

export default function QuizEditor() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [tab, setTab] = useState(searchParams.get("tab") === "questions" ? "questions" : "details");
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  // which button was clicked, so errors show up and then clear as they get fixed
  const [tried, setTried] = useState<"save" | "publish" | null>(null);

  useEffect(() => {
    const load = async () => {
      setQuiz(await client.findQuizById(qid));
    };
    load();
  }, [qid]);

  if (!quiz) return <p>Loading...</p>;

  const set = (changes: Partial<Quiz>) => setQuiz({ ...quiz, ...changes });
  // a quiz that ends up published, either way, needs questions
  const errors = tried ? detailsErrors(quiz, tried === "publish" || quiz.published) : [];
  const save = async (publish: boolean) => {
    if (detailsErrors(quiz, publish || quiz.published).length > 0) {
      setTried(publish ? "publish" : "save");
      return;
    }
    // questions save themselves on the Questions tab, so leave them out here
    const details: Partial<Quiz> = { ...quiz };
    delete details.questions;
    await client.updateQuiz({ ...details, _id: quiz._id, published: publish || quiz.published });
    router.push(publish ? `/courses/${cid}/quizzes` : `/courses/${cid}/quizzes/${qid}`);
  };

  const input = "w-full rounded border border-neutral-300 px-3 py-2";
  const label = "pt-2 sm:text-right";
  const tabClass = (name: string) =>
    "px-4 py-2 " + (tab === name ? "border border-b-0 rounded-t bg-white text-neutral-900" : "text-red-600");

  return (
    <div id="wd-quiz-editor" className="max-w-3xl">
      <div className="mb-4 flex justify-end gap-4 text-sm text-neutral-600">
        <span>Points {quizPoints(quiz)}</span>
        <span>{quiz.published ? "Published" : "Not Published"}</span>
      </div>
      <div className="mb-4 flex border-b">
        <button type="button" id="wd-tab-details" className={tabClass("details")} onClick={() => setTab("details")}>
          Details
        </button>
        <button type="button" id="wd-tab-questions" className={tabClass("questions")} onClick={() => setTab("questions")}>
          Questions
        </button>
      </div>

      {tab === "details" ? (
        <div>
          <label htmlFor="wd-quiz-title" className="mb-1 block">Title</label>
          <input
            id="wd-quiz-title"
            value={quiz.title}
            placeholder="Quiz title"
            onChange={(e) => set({ title: e.target.value })}
            className={`${input} mb-4`}
          />
          <label htmlFor="wd-quiz-description" className="mb-1 block">Quiz Instructions</label>
          <Editor
            id="wd-quiz-description"
            value={quiz.description}
            onChange={(html) => set({ description: html })}
            placeholder="Tell students what this quiz is about"
          />

          <div className="mt-6 grid grid-cols-1 items-start gap-x-4 gap-y-3 sm:grid-cols-[180px_1fr]">
            <label htmlFor="wd-quiz-type" className={label}>Quiz Type</label>
            <select id="wd-quiz-type" value={quiz.quizType} onChange={(e) => set({ quizType: e.target.value })} className={input}>
              <option>Graded Quiz</option>
              <option>Practice Quiz</option>
              <option>Graded Survey</option>
              <option>Ungraded Survey</option>
            </select>

            <label htmlFor="wd-quiz-group" className={label}>Assignment Group</label>
            <select id="wd-quiz-group" value={quiz.assignmentGroup} onChange={(e) => set({ assignmentGroup: e.target.value })} className={input}>
              <option>Quizzes</option>
              <option>Exams</option>
              <option>Assignments</option>
              <option>Project</option>
            </select>

            <span className={label}>Options</span>
            <div className="flex flex-col gap-2 pt-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" id="wd-quiz-shuffle" checked={quiz.shuffleAnswers} onChange={(e) => set({ shuffleAnswers: e.target.checked })} />
                Shuffle Answers
              </label>
              <label className="flex items-center gap-2">
                Time Limit
                <input
                  type="number"
                  id="wd-quiz-time-limit"
                  min={1}
                  value={quiz.timeLimit}
                  onChange={(e) => set({ timeLimit: parseInt(e.target.value) || 0 })}
                  className="w-20 rounded border border-neutral-300 px-2 py-1"
                />
                Minutes
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" id="wd-quiz-multiple" checked={quiz.multipleAttempts} onChange={(e) => set({ multipleAttempts: e.target.checked })} />
                Allow Multiple Attempts
              </label>
              {quiz.multipleAttempts && (
                <label className="ms-6 flex items-center gap-2">
                  How Many Attempts
                  <input
                    type="number"
                    id="wd-quiz-attempts"
                    min={1}
                    value={quiz.howManyAttempts}
                    onChange={(e) => set({ howManyAttempts: parseInt(e.target.value) || 1 })}
                    className="w-20 rounded border border-neutral-300 px-2 py-1"
                  />
                </label>
              )}
              <label className="flex items-center gap-2">
                <input type="checkbox" id="wd-quiz-one-at-a-time" checked={quiz.oneQuestionAtATime} onChange={(e) => set({ oneQuestionAtATime: e.target.checked })} />
                One Question at a Time
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" id="wd-quiz-webcam" checked={quiz.webcamRequired} onChange={(e) => set({ webcamRequired: e.target.checked })} />
                Webcam Required
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" id="wd-quiz-lock" checked={quiz.lockQuestionsAfterAnswering} onChange={(e) => set({ lockQuestionsAfterAnswering: e.target.checked })} />
                Lock Questions After Answering
              </label>
            </div>

            <label htmlFor="wd-quiz-show-answers" className={label}>Show Correct Answers</label>
            <select id="wd-quiz-show-answers" value={quiz.showCorrectAnswers} onChange={(e) => set({ showCorrectAnswers: e.target.value })} className={input}>
              <option>Immediately</option>
              <option>After Due Date</option>
              <option>Never</option>
            </select>

            <label htmlFor="wd-quiz-access-code" className={label}>Access Code</label>
            <input
              id="wd-quiz-access-code"
              value={quiz.accessCode}
              placeholder="Leave blank for none"
              onChange={(e) => set({ accessCode: e.target.value })}
              className={input}
            />

            <span className={label}>Assign</span>
            <div className="rounded border border-neutral-300 p-4">
              <label htmlFor="wd-quiz-due" className="mb-1 block font-semibold">Due</label>
              <input id="wd-quiz-due" type="date" value={quiz.due ?? ""} onChange={(e) => set({ due: e.target.value })} className={`${input} mb-3`} />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="wd-quiz-available" className="mb-1 block font-semibold">Available from</label>
                  <input id="wd-quiz-available" type="date" value={quiz.available ?? ""} onChange={(e) => set({ available: e.target.value })} className={input} />
                </div>
                <div>
                  <label htmlFor="wd-quiz-until" className="mb-1 block font-semibold">Until</label>
                  <input id="wd-quiz-until" type="date" value={quiz.until ?? ""} onChange={(e) => set({ until: e.target.value })} className={input} />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <Questions quiz={quiz} setQuiz={setQuiz} />
      )}

      <hr className="my-6" />
      <ErrorList id="wd-quiz-errors" errors={errors} />
      <div className="flex justify-end gap-2">
        <button type="button" id="wd-quiz-cancel" onClick={() => router.push(`/courses/${cid}/quizzes`)} className="rounded border bg-neutral-100 px-3 py-1.5">
          Cancel
        </button>
        <button type="button" id="wd-quiz-save-publish" onClick={() => save(true)} className="rounded border bg-neutral-100 px-3 py-1.5">
          Save &amp; Publish
        </button>
        <button type="button" id="wd-quiz-save" onClick={() => save(false)} className="rounded bg-red-600 px-3 py-1.5 text-white">
          Save
        </button>
      </div>
    </div>
  );
}
