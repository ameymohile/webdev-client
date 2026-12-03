"use client";

import { useState } from "react";
import { fetchLab6Status } from "./client";

export default function ConnectionStatus() {
  const [status, setStatus] = useState("Click to read the connection status.");
  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>
        Students set <code>DATABASE_CONNECTION_STRING</code> on Express. This demo checks the
        server&apos;s database connection status.
      </p>
      <button
        type="button"
        id="wd-lab6-status"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={async () => {
          try {
            setStatus(JSON.stringify(await fetchLab6Status(), null, 2));
          } catch (e) {
            setStatus(e instanceof Error ? e.message : "Request failed");
          }
        }}
      >
        Read connection status
      </button>
      <pre id="wd-lab6-status-output" className="mt-2 overflow-x-auto text-sm">
        {status}
      </pre>
      <hr />
    </div>
  );
}
