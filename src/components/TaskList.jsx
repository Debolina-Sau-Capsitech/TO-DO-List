import React, { useContext, useState } from "react";
import { TaskContext } from "../TaskContext";
import TaskItem from "./TaskItem";

function TaskList() {
  const { tasks, deleteTask } = useContext(TaskContext);

  const [showModal, setShowModal] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const handleDeleteClick = (task) => {
    setTaskToDelete(task);
    setShowModal(true);
  };

  const confirmDelete = () => {
    if (taskToDelete) {
      deleteTask(taskToDelete.id);
      closeModal();
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setTaskToDelete(null);
  };

  return (
    <div className="relative">
      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks added yet.😣</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskItem
                task={task}
                onDeleteClick={() => handleDeleteClick(task)}
              />
            </li>
          ))}
        </ul>
      )}

      {showModal ? (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white p-5 rounded shadow-lg w-72 text-center">
            <p className="mb-4 text-pink-800 font-medium">
              Delete{" "}
              <span className="text-red-600">"{taskToDelete?.name}"</span>?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={confirmDelete}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Confirm
              </button>
              <button
                onClick={closeModal}
                className="bg-gray-300 px-3 py-1 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default TaskList;
