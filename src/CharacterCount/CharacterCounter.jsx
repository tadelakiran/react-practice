import React, { useState } from "react";

function CharacterCounter() {
  const [text , setText] = useState("");
  let maxCount = 200;
  let remaining = maxCount - text.length;
  let isExceeded = text.length > maxCount;

  return(
    <div className="flex min-h-screen justify-center items-center bg-gray-100 border border-black">
      <div className="w-full max-w-lg bg-white p-6 rounded-lg shadow-lg">
         <h1 className="text-2xl font-bold text-center mb-4">
          Character Counter
        </h1>
        <textarea 
        value={text}
        onChange={(e)=>setText(e.target.value)}
        placeholder="Type Something....."
        className={`bg-white-100 w-full h-48 border p-5 rounded resize-none ${isExceeded ?
          "bg-red-400 border-red-400" : "bg-white-100"
        }`}

        />
        <div className="w-full flex justify-between items-center">
          <p className="text-green-400">Count : {text.length}</p>
  <p className={isExceeded ? "text-red-500" : "text-green-400 font-medium"}>
  Remaining : {remaining}
</p>
        </div>
        </div>
    </div>
  )
}

export default CharacterCounter;