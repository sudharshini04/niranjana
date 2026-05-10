import { useEffect, useState } from "react";
import axios from "axios";

export default function Member() {
  const [tasks, setTasks] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("http://localhost:5000/tasks/my", {
      headers: { Authorization: token }
    }).then(res => setTasks(res.data));
  }, []);

  return (
    <div>
      <h2>My Tasks</h2>
      {tasks.map(t => (
        <div key={t._id}>{t.title}</div>
      ))}
    </div>
  );
}s