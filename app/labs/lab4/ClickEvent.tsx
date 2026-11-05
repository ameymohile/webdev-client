"use client";

const hello = () => {
  alert("Hello World!");
};

const heyAmey = () => {
  alert("Hey, it's Amey!");
};

const goodbye = () => {
  alert("Goodbye World!");
};

export default function ClickEvent() {
  return (
    <div id="wd-click-event">
      <h2>Click Event</h2>
      <button
        type="button"
        onClick={hello}
        id="wd-onclick-hello"
        className="rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
      >
        Click Hello
      </button>{" "}
      <button
        type="button"
        onClick={heyAmey}
        id="wd-onclick-amey"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
      >
        Click Amey
      </button>{" "}
      <button
        type="button"
        onClick={goodbye}
        id="wd-onclick-goodbye"
        className="rounded bg-neutral-600 px-3 py-1.5 text-sm font-medium text-white"
      >
        Click Goodbye
      </button>
      <hr />
    </div>
  );
}
