import React from "react";
import "./App.css";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-100">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-xl">
        <h1 className="text-3xl font-bold text-pink-700 mb-4 text-center">
          My To-Do List
        </h1>
        <TaskInput />
        <TaskList />
      </div>
    </div>
  );
}

export default App;
