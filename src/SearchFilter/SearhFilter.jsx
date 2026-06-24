import React, { useState } from "react";

function SearchFilter() {
  const [input, setInput] = useState("");

  const languages = [
    "Java",
    "JavaScript",
    "C++",
    "C",
    "Python",
    "TypeScript",
      "Java",
    "JavaScript",
    "C++",
    "C",
    "Python",
    "TypeScript"
  ];

  const filteredItems = input === "" ? [] :languages.filter((item) =>
    item.toLowerCase().includes(input.toLowerCase())
  );

  return (
    <div className="w-full h-screen flex flex-col justify-center items-center bg-gray-200">
      <div className="p-6">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type here..."
          className="p-4 w-96 border border-gray-500 rounded-2xl"
        />
      </div>

      <div>
        <ul>
          {filteredItems.map((item, index) => (
            <li key={index} className="p-2">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default SearchFilter;