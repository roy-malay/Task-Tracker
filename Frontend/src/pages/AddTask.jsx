import { useState } from "react";
import api from "../api";
import TaskForm from "../components/TaskForm.jsx";

export default function AddTask() {
  const [error, setError] = useState("");
  



  const save = async (form) => {
    setError("");
    try {
      await api.post("/tasks", form);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Cannot reach the server");
      return false;
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-red-600">{error}</p>}
      
      <TaskForm onSave={save} />
    </div>
  );
}