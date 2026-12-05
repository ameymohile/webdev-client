import { FaTrash, FaPlus } from "react-icons/fa";

export default function AnswersEditor({
  answers,
  onChange,
}: {
  answers: string[];
  onChange: (answers: string[]) => void;
}) {
  return (
    <div className="wd-blank-answers flex flex-col gap-2">
      {answers.map((a, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-36 text-sm text-neutral-600">Possible Answer</span>
          <input
            className="wd-blank-answer flex-1 rounded border border-neutral-300 px-3 py-2"
            value={a}
            placeholder="Correct answer"
            onChange={(e) => onChange(answers.map((x, j) => (j === i ? e.target.value : x)))}
          />
          <FaTrash className="wd-remove-answer cursor-pointer text-red-600" onClick={() => onChange(answers.filter((_, j) => j !== i))} title="Remove answer" />
        </div>
      ))}
      <button type="button" className="wd-add-answer inline-flex w-fit items-center gap-1 text-red-600" onClick={() => onChange([...answers, ""])}>
        <FaPlus /> Add Another Answer
      </button>
      <p className="text-xs text-neutral-500">Answers are not case sensitive.</p>
    </div>
  );
}
