"use client";

import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

// quill touches window, so it can only load in the browser
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

export default function Editor({
  id,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}) {
  return (
    <div id={id} className="wd-editor bg-white">
      <ReactQuill theme="snow" value={value} onChange={onChange} placeholder={placeholder} />
    </div>
  );
}
