import React, { useContext } from "react";
import { TaskContext } from "../TaskContext";

function TaskItem({ task, onDeleteClick }) {
  const { toggleComplete } = useContext(TaskContext);

  return (
    <div className="flex justify-between items-center p-3 border border-pink-200 rounded bg-pink-50 shadow-sm">
      <span
        className={
          task.completed
            ? "line-through text-gray-400"
            : "text-pink-800 font-medium"
        }
      >
        {task.name}
      </span>
      <div className="flex gap-2">
        <button
          onClick={() => toggleComplete(task.id)}
          className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded"
        >
          ✔
        </button>
        <button
          onClick={onDeleteClick}
          className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
        >
          🗑
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
