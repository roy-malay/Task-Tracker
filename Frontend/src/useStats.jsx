import { useEffect, useState } from "react";
import api from "./api";
import { priorityLabels, statusLabels } from "./labels.jsx";

export default function useStats() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/dashboard/stats")
      .then((res) => setStats(res.data))
      .catch((err) => setError(err.response?.data?.message || "Cannot reach the server"));
  }, []);

  return { stats, error };
}

export const statusRows = (s) => [
  [statusLabels.Pending, s.pending, "#eab308"],
  [statusLabels["In Progress"], s.inProgress, "#3b82f6"],
  [statusLabels.Completed, s.completed, "#22c55e"],
];

export const priorityRows = (s) => [
  [priorityLabels.High, s.high, "#ef4444"],
  [priorityLabels.Medium, s.medium, "#eab308"],
  [priorityLabels.Low, s.low, "#22c55e"],
];