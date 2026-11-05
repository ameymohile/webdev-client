"use client";

import { useState } from "react";

export default function BooleanStateVariables() {
  const [done, setDone] = useState(true);
  const [climbingNight, setClimbingNight] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <div id="wd-boolean-state-variables">
      <h2>Boolean State Variables</h2>
      <p>{done ? "Done" : "Not done"}</p>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={done}
          onChange={() => setDone(!done)}
          id="wd-boolean-checkbox"
        />
        Done
      </label>
      {done && <div className="mt-2 rounded bg-yellow-100 p-2">Yay! Done</div>}
      <label className="mt-2 flex items-center gap-2">
        <input
          type="checkbox"
          checked={climbingNight}
          onChange={() => setClimbingNight(!climbingNight)}
          id="wd-boolean-climbing"
        />
        Climbing night
      </label>
      {climbingNight && (
        <div className="mt-2 rounded bg-green-100 p-2">Pack the chalk bag</div>
      )}
      <label className="mt-2 flex items-center gap-2">
        <input
          type="checkbox"
          checked={saved}
          onChange={() => setSaved(!saved)}
          id="wd-boolean-saved"
        />
        Saved
      </label>
      {saved && <div>Saved</div>}
      <hr />
    </div>
  );
}
