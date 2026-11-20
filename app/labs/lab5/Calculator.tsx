"use client";

import { useState } from "react";

const SYMBOLS: Record<string, string> = {
  add: "+",
  subtract: "-",
  multiply: "×",
  divide: "÷",
};

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const calculate = async (op = operation) => {
    if (a === "" || b === "") return;
    const params = new URLSearchParams({ a, b, operation: op });
    const response = await fetch(`/api/lab5/calculator?${params}`);
    const data = await response.json();
    if (!response.ok) {
      setResult("");
      setError(data.error);
      return;
    }
    setError("");
    setResult(`${data.a} ${SYMBOLS[data.operation]} ${data.b} = ${data.result}`);
  };

  const input = "mb-2 rounded border border-neutral-300 px-2 py-1";
  return (
    <div id="wd-lab5-next-calculator" className="p-2">
      <h3>Calculator (Next.js Web API)</h3>
      <label htmlFor="a-input" className="mr-2">A:</label>
      <input id="a-input" type="number" placeholder="A" className={input}
        value={a} onChange={(e) => setA(e.target.value)} />
      <br />
      <label htmlFor="b-input" className="mr-2">B:</label>
      <input id="b-input" type="number" placeholder="B" className={input}
        value={b} onChange={(e) => setB(e.target.value)} />
      <br />
      <label htmlFor="operation-select" className="mr-2">Operation:</label>
      <select id="operation-select" className={input} value={operation}
        onChange={(e) => {
          setOperation(e.target.value);
          calculate(e.target.value);
        }}>
        <option value="add">+</option>
        <option value="subtract">-</option>
        <option value="multiply">×</option>
        <option value="divide">÷</option>
      </select>
      <br />
      <button type="button" onClick={() => calculate()} disabled={a === "" || b === ""}
        className="mt-2 rounded bg-blue-600 px-4 py-1.5 text-white disabled:opacity-50">
        Calculate
      </button>
      <br />
      {result && (
        <input id="wd-calculator-result" readOnly value={result}
          className="mt-2 rounded border border-neutral-300 bg-neutral-100 px-2 py-1" />
      )}
      {error && (
        <p id="wd-calculator-error" className="mt-2 rounded bg-red-100 px-3 py-2 text-red-800">
          {error}
        </p>
      )}
      <hr />
    </div>
  );
}
