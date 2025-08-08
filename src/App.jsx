import React, { useEffect, useState } from "react";
import "./App.css";
import { collection, addDoc, getDocs, deleteDoc, updateDoc, doc } from "firebase/firestore";
import ToDoItem from "./Component/ToDoItem"; // ✅ matches your folder structure
import { db } from "./Firebase";


const App = () => {
  const [task, setTask] = useState("");
  const [toDoList, setToDoList] = useState([]);
  const tasksCollectionRef = collection(db, "tasks");

  const getTasks = async () => {
    const data = await getDocs(tasksCollectionRef);
    setToDoList(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  useEffect(() => {
    getTasks();
  }, []);

  const addTask = async () => {
    if (task.trim() === "") return;
    await addDoc(tasksCollectionRef, { text: task, completed: false });
    setTask("");
    getTasks();
  };

  const toggleTaskCompletion = async (id, completed) => {
    const taskRef = doc(db, "tasks", id);
    await updateDoc(taskRef, { completed: !completed });
    getTasks();
  };

  const removeTask = async (id) => {
    const taskRef = doc(db, "tasks", id);
    await deleteDoc(taskRef);
    getTasks();
  };

  return (
    <div className="app-container">
      <h1>React To Do List with Firebase</h1>
      <div className="input-container">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Add a new Task"
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <ul className="task-list">
        {toDoList.map((task) => (
          <ToDoItem
            key={task.id}
            task={task}
            toggleTaskCompletion={() =>
              toggleTaskCompletion(task.id, task.completed)
            }
            removeTask={() => removeTask(task.id)}
          />
        ))}
      </ul>
    </div>
  );
};

export default App;
