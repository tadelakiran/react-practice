import React, { useState } from 'react'

function TodoApp() {
    const [todos , setTodos] = useState([]);
    const [text , setText] = useState("");
    const [complete , setCompleted] = useState(false);
    const addTask = ()=>{
      if(text.trim()){
        setTodos([...todos , {id:Date.now() , task : text , completed : complete}]);
        alert("Task Successfully added");
      }
      setText("");
    }

    const deleteTask = (id)=>{
        setTodos(todos.filter((todo)=> todo.id !== id));
    }

  return (
  <div className="min-h-screen bg-gradient-to-r from-[#36D1DC] to-[#5B86E5] flex items-center justify-center p-4">
    <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-6">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
        Todo List
      </h2>

      {/* Input Section */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Add a task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          onClick={addTask}
          className="bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-xl transition"
        >
          Add
        </button>
      </div>

      {/* Todo List */}
      <ul className="space-y-3 max-h-80 overflow-y-auto">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between bg-gray-100 px-4 py-3 rounded-xl shadow-sm"
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => {
                  setTodos(
                    todos.map((item) =>
                      item.id === todo.id
                        ? {
                            ...item,
                            completed: !item.completed,
                          }
                        : item
                    )
                  );
                }}
                className="w-5 h-5 cursor-pointer"
              />

              <span
                className={
                  todo.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                }
              >
                {todo.task}
              </span>
            </div>

            <button
              onClick={()=>deleteTask(todo.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p className="text-center text-gray-500 mt-4">
          No tasks added yet.
        </p>
      )}
    </div>
  </div>
);
}

export default TodoApp
