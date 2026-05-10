import { useState, useEffect } from "react";
import axios from "axios";

export default function Manager() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    startDate: "",
    deadline: "",
    assignedTo: ""
  });

  const token = localStorage.getItem("token");

  const createTask = async () => {
    await axios.post("http://localhost:5000/tasks", form, {
      headers: { Authorization: token }
    });
    loadTasks();
  };

  const loadTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks", {
      headers: { Authorization: token }
    });
    setTasks(res.data);
  };

  useEffect(() => { loadTasks(); }, []);

  return (
    <div>
      <h2>Manager Dashboard</h2>

      <input placeholder="Title" onChange={e => setForm({...form, title: e.target.value})}/>
      <input placeholder="Description" onChange={e => setForm({...form, description: e.target.value})}/>
      <input type="date" onChange={e => setForm({...form, startDate: e.target.value})}/>
      <input type="date" onChange={e => setForm({...form, deadline: e.target.value})}/>
      <input placeholder="Member ID" onChange={e => setForm({...form, assignedTo: e.target.value})}/>
      <button onClick={createTask}>Create Task</button>

      <h3>All Tasks</h3>
      {tasks.map(t => (
        <div key={t._id}>
          {t.title} - {t.assignedTo?.name}
        </div>
      ))}
    </div>
  );
}