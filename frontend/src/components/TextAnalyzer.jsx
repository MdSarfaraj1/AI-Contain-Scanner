import { useState } from "react";

export default function TextAnalyzer() {
  const [text, setText] = useState("");

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste text here..."
        className="w-full h-48 p-4 border rounded-md shadow"
      ></textarea>

      <button
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md"
      >
        Analyze
      </button>
    </div>
  );
}
