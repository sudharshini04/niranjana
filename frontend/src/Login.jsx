import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });

  const login = async () => {
    const res = await axios.post("http://localhost:5000/auth/login", data);

    localStorage.setItem("token", res.data.token);

    if (res.data.role === "manager")
      window.location = "/manager";
    else
      window.location = "/member";
  };

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Email" onChange={e => setData({...data, email: e.target.value})}/>
      <input type="password" placeholder="Password" onChange={e => setData({...data, password: e.target.value})}/>
      <button onClick={login}>Login</button>
    </div>
  );
}