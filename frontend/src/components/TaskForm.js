import React, { useState } from "react";
import API from "../axios";

export default function TaskForm({onTaskAdded}) {
  const [task, setTask] = useState({title:"", description:""});

  const handleChange = e => setTask({...task,[e.target.name]: e.target.value});

  const handleSubmit = async e => {
    e.preventDefault();
    try{
      const token = localStorage.getItem("token");
      await API.post("/tasks", task, {headers:{Authorization:`Bearer ${token}`}});
      setTask({title:"", description:""});
      onTaskAdded();
    }catch(err){alert("Error adding task")}
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="Task Title" value={task.title} onChange={handleChange} required />
      <input name="description" placeholder="Description" value={task.description} onChange={handleChange} />
      <button type="submit">Add Task</button>
    </form>
  )
}
