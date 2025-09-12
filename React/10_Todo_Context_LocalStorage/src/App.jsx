import { useEffect, useState } from "react";
import "./App.css";
import { TodoProvider } from "./context";

function App() {
  const [todos, setTodos] = useState([])

  addTodo = (todo) => {
    setTodos((prev) =>([{id:Date.now, todo}, ...prev]))
  }

  updateTodo = (id, todo)=> {
      setTodos((prev) => (prev.map((prevtodo)=>(prevtodo.id===id ? todo : prevtodo))))
  }

  deleteTodo = (id) => {
    setTodos((prev)=>prev.filter((prevTodo)=>(prevTodo.id !== id)))
  }

  toggleChange = (id) => {
    setTodos((prev)=>(prev.map((prevTodo)=>(prevTodo.id === id ? {...prevTodo, completed:!prevTodo.completed} : prevTodo))))
  }

  useEffect(()=>{
    const todos =  JSON.parse(localStorage.getItem("todos"))

    // todos is an array therefore to check that anything is present inside that array or not. If present we will set the values.
    if(todos && todos.length>0)
    {
      setTodos(todos)
    }
  },[])

  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos))
  },[todos])

  return (
    <TodoProvider value={{todos, addTodo, updateTodo, deleteTodo, toggleChange}}>
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">
            Manage Your Todos
          </h1>
          <div className="mb-4">
            {/* Todo form goes here */}
            <TodoForm/>
            </div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add TodoItem here */}
            <TodoItem/>
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
