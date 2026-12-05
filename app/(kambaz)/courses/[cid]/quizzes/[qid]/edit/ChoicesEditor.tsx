import { FaTrash, FaPlus } from "react-icons/fa";
import type { Choice } from "../../types";

export default function ChoicesEditor({
  choices,
  onChange,
}: {
  choices: Choice[];
  onChange: (choices: Choice[]) => void;
}) {
  const update = (id: string, changes: Partial<Choice>) =>
    onChange(choices.map((c) => (c._id === id ? { ...c, ...changes } : c)));
  // radio buttons, so picking one un-picks the rest
  const markCorrect = (id: string) =>
    onChange(choices.map((c) => ({ ...c, correct: c._id === id })));
  const add = () =>
    onChange([...choices, { _id: crypto.randomUUID(), text: "", correct: false }]);
  const remove = (id: string) => onChange(choices.filter((c) => c._id !== id));
  const group = choices[0]?._id ?? "choices";

  return (
    <div className="wd-choices flex flex-col gap-2">
      {choices.map((c) => (
        <div key={c._id} className="flex items-start gap-2">
          <input
            type="radio"
            name={`correct-${group}`}
            className="wd-choice-correct mt-3"
            checked={!!c.correct}
            onChange={() => markCorrect(c._id)}
            title="Correct answer"
          />
          <textarea
            className="wd-choice-text flex-1 rounded border border-neutral-300 px-3 py-2"
            rows={2}
            value={c.text}
            placeholder={c.correct ? "Correct answer" : "Possible answer"}
            onChange={(e) => update(c._id, { text: e.target.value })}
          />
          <FaTrash className="wd-remove-choice mt-3 cursor-pointer text-red-600" onClick={() => remove(c._id)} title="Remove choice" />
        </div>
      ))}
      <button type="button" className="wd-add-choice inline-flex w-fit items-center gap-1 text-red-600" onClick={add}>
        <FaPlus /> Add Another Answer
      </button>
    </div>
  );
}
