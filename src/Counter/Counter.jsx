import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((prev) => prev + 1);
  };

  const decrement = () => {
    setCount((prev) => prev - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-100 p-4">
      <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg text-center w-full max-w-md">
        
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-blue-600">
          Counter App
        </h1>

        <p className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
          {count}
        </p>

        <div className="flex flex-col md:flex-row gap-4">
          <button
            onClick={increment}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition flex-1"
          >
            Increment (+1)
          </button>

          <button
            onClick={decrement}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition flex-1"
          >
            Decrement (-1)
          </button>

          <button
            onClick={reset}
            className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition flex-1"
          >
            Reset
          </button>
        </div>

      </div>
    </div>
  );
}

export default Counter;