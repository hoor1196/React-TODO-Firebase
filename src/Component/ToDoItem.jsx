import React from "react";

const ToDoItem = ({ task, toggleTaskCompletion, removeTask }) => {
  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <span onClick={toggleTaskCompletion}>{task.text}</span>
      <button onClick={removeTask}>Delete</button>
    </li>
  );
};

export default ToDoItem;
