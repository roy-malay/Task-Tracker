import { Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "./pages/AuthPage.jsx";
import Analytics from "./pages/Analytics.jsx";
import AddTask from "./pages/AddTask.jsx";
import Tasks from "./pages/Tasks.jsx";
import Layout from "./components/Layout.jsx";

function Protected({ children }) {
  return localStorage.getItem("token") ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage />} />
      <Route path="/register" element={<AuthPage isRegister />} />
      <Route element={<Protected><Layout /></Protected>}>
        <Route path="/" element={<Analytics />} />
        <Route path="/add" element={<AddTask />} />
        <Route path="/tasks" element={<Tasks />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}