import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import api from "../api";

export default function AuthPage({ isRegister }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post(isRegister ? "/auth/register" : "/auth/login", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Cannot reach the server");
    } finally {
      setLoading(false);
    }
  };

  const input = "w-full rounded-lg border border-gray-300 p-2.5";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-xl bg-white p-6 shadow">
        <h1 className="text-2xl font-bold">{isRegister ? "Create account" : "Log in"}</h1>
        {error && <p className="rounded bg-red-50 p-2 text-sm text-red-600">{error}</p>}
        {isRegister && (
          <input name="name" placeholder="Name" value={form.name} onChange={change} className={input} required />
        )}
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} className={input} required />
        <div className="relative">
            <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={form.password}
                onChange={change}
                className={`${input} pr-10`}
                required
            />
            <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
        </div>
        {isRegister && (
          <p className="text-xs text-gray-500">At least 6 characters, with a number and a special character.</p>
        )}
        <button disabled={loading} className="w-full rounded-lg bg-indigo-600 p-2.5 text-white disabled:opacity-50">
          {loading ? "Please wait..." : isRegister ? "Register" : "Log in"}
        </button>
        <p className="text-sm">
          {isRegister ? "Already have an account? " : "New here? "}
          <Link to={isRegister ? "/login" : "/register"} className="text-indigo-600 underline">
            {isRegister ? "Log in" : "Register"}
          </Link>
        </p>
      </form>
    </div>
  );
}