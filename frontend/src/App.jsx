import "./App.css";
import { Routes, Route } from "react-router-dom";
import Register from "./pages/register";
import Login from "./pages/login";
import Ticket from "./pages/ticket";
import UserDashboard from "./dashboard/userDashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/ticket" element={<Ticket />} />
      <Route path="/userDashboard" element={<UserDashboard />} />
    </Routes>
  );
}

export default App;
