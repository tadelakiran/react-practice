import React, { useState } from "react";

function CharacterCounter() {
  const [text, setText] = useState("");

  const maxLength =400 ;
  const remaining = maxLength - text.length;
  const isExceeded = text.length > maxLength;

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="w-full max-w-lg bg-white p-6 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-4">
          Character Counter
        </h1>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type something..."
          rows="6"
          className={`w-full border p-3 rounded resize-none ${
            isExceeded
              ? "border-red-500 bg-red-50"
              : "border-gray-300"
          }`}
        />

        <div className="mt-3 flex justify-between">
          <p
            className={
              isExceeded
                ? "text-red-500 font-semibold"
                : "text-gray-600"
            }
          >
            Characters: {text.length}
          </p>

          <p
            className={
              remaining < 0
                ? "text-red-500 font-semibold"
                : "text-green-600"
            }
          >
            Remaining: {remaining}
          </p>
        </div>

        {isExceeded && (
          <p className="mt-2 text-red-500 font-medium">
            Character limit exceeded!
          </p>
        )}
      </div>
    </div>
  );
}

export default CharacterCounter;