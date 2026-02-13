import React, { useEffect, useState } from "react";
import API from "../axios";
import TaskForm from "./TaskForm";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try{
      const token = localStorage.getItem("token");
      const res = await API.get("/tasks", {headers:{Authorization:`Bearer ${token}`}});
      setTasks(res.data);
    }catch(err){alert("Error fetching tasks")}
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  }

  useEffect(()=>{fetchTasks()},[]);

  return (
    <div>
      <h2>Dashboard</h2>
      <button onClick={handleLogout}>Logout</button>
      <TaskForm onTaskAdded={fetchTasks}/>
      <ul>
        {tasks.map(t=>
          <li key={t._id}>
            {t.title} - {t.description}
          </li>
        )}
      </ul>
    </div>
  )
}
