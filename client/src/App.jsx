import "./App.css";
import { Routes, Route } from "react-router-dom";
import Register from "./pages/register";
import Login from "./pages/login";
import axios from "axios";
import Secret from "./pages/secret";

function App() {
  axios.defaults.withCredentials = true;
  return (
    <>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/secret" element={<Secret />} />
      </Routes>
    </>
  );
}

export default App;
