import React from "react";
import { useState, useContext } from "react";
import { TaskContext } from "../TaskContext";

function TaskInput() {
  const [taskName, setTaskName] = useState("");
  const { addTask } = useContext(TaskContext); /*pulls the addTask Function*/
  const handleAdd = () => {
    if (taskName.trim() !== "") {
      addTask(taskName);
      setTaskName("");
    }
  };

  return (
    <div>
      <input
        type="text"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        placeholder="Hii!🙋‍♀️Enter Your Tasks Here...."
        className="border border-pink-300 p-2 rounded w-full mb-4"
      />

      <button
        onClick={handleAdd}
        className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded w-full"
      >
        Add Your Task
      </button>
    </div>
  );
}

export default TaskInput;
