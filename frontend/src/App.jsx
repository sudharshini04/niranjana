import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Manager from "./Manager";
import Member from "./Member";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/manager" element={<Manager />} />
        <Route path="/member" element={<Member />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;