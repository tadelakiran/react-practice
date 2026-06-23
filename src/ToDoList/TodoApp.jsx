import React, {  useState } from 'react'

function TodoApp() {

    const [task , setTask] = useState("");
    const [todos , setTodos]= useState([]);
    const [filter, setFilter] = useState("all");
    const addTask=()=>{
        if(task.trim() === "") return;
        const newTodo = {
            id : Date.now(),
            text:task,
            completed:false
        }

        setTodos([...todos , newTodo]);
    };

    const deleteTask=(id)=>{
        setTodos(todos.filter((todo)=>todo.id !== id));
    };
    const toggleComplete = (id) =>{
        setTodos(todos.map((todo)=>{
            todo.id == id ? {...todos , completed: !todo.completed} : todo
        }))
    };
     const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return ( 
    <div className='min-h-screen bg-gray-100 flex justify-center items-start p-8'>
      <div className='w-full max-w-md bg-white p-6 rounded-xl shadow-lg'>
        <h1 className='text-2xl font-bold text-center pb-6'>Todo App</h1>
        <div className='flex gap-5 mb-5'>
            <input type="text" name="" id="" placeholder='Enter Your Task...'
            className='flex-1 border-none p-2 rounded' />
             <button
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add
          </button>
        </div>
        <div className='flex justify-center gap-3'>
            <button 
            onClick={()=>setFilter("all")}
            className={`px-3 py-1 rounded hover:cursor-pointer${filter === "all" ? "bg-blue-500 text-white" : "bg-grey-200"}`}>
                All</button>
            <button onClick={()=>setFilter("active")}
                className={`px-3 py-1 rounded hover:cursor-pointer ${filter === "active" ? "bg-blue-500" : "bg-grey-200"}`}>Active</button>
            <button
            className={`px-3 py-1 rounded hover:cursor-pointer${filter === "completed" ? "bg-blue-500 text-white" : "bg-grey-200"}`}
            onClick={()=>setFilter("completed")}>Completed</button>
        </div>
      </div>
    </div>
  )
}

export default TodoApp;
