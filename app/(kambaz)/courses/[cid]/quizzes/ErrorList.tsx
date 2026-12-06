// red box listing what has to be fixed before saving
export default function ErrorList({ id, errors }: { id: string; errors: string[] }) {
  if (errors.length === 0) return null;
  return (
    <ul id={id} className="mb-4 list-disc rounded bg-red-50 py-3 ps-8 pe-3 text-sm text-red-700">
      {errors.map((e) => (
        <li key={e}>{e}</li>
      ))}
    </ul>
  );
}
