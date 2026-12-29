import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, Eye, EyeOff, Loader2, Lock, Mail, User } from "lucide-react";
import api from "../api";

const empty = { name: "", email: "", password: "" };

export default function AuthPage({ isRegister }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // clear the form when switching between login and register
  const reset = () => {
    setForm(empty);
    setError("");
    setShowPassword(false);
  };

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

  const input =
    "w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-3 outline-none transition hover:border-gray-500 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10";
  const icon = "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500";
  const slide =
    "transition-transform duration-1000 ease-[cubic-bezier(0.77,0,0.18,1)] motion-reduce:transition-none";

  return (
    <div className={`min-h-screen overflow-hidden bg-gray-100 lg:grid lg:grid-cols-2 ${loading ? "cursor-wait" : ""}`}>
      {/* dark panel, desktop only */}
      <div className={`relative z-10 hidden lg:block bg-gray-900 p-12 text-white ${slide} ${isRegister ? "lg:translate-x-full" : ""}`}>
        {/* the key restarts the fade each time the page switches */}
        <div
          key={isRegister ? "right" : "left"}
          className={`flex h-full flex-col justify-between animate-[fade_0.8s_ease-out_0.5s_both] ${isRegister ? "items-end text-right" : ""}`}
        >
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="" className="h-11 w-11 rounded-xl ring-1 ring-white/30" />
            <span className="text-xl font-bold">Task Tracker</span>
          </div>
          <div>
            <h2 className="text-4xl font-bold leading-tight">Plan your day.<br />Finish your work.</h2>
            <ul className="mt-8 space-y-4 text-gray-300">
              {["Organize tasks by priority", "Track progress on your dashboard", "Search and filter in seconds"].map((text) => (
                <li key={text} className={`flex items-center gap-3 ${isRegister ? "flex-row-reverse" : ""}`}>
                  <Check size={18} /> {text}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-sm text-gray-300">Daily work, made simple.</p>
        </div>
      </div>

      {/* form side */}
      <div className={`flex min-h-dvh flex-col items-center pb-8 lg:justify-center lg:p-4 ${slide} ${isRegister ? "lg:-translate-x-full" : ""}`}>
        {/* header, mobile only */}
        <div className="w-full rounded-b-[2rem] bg-gray-900 px-6 pt-10 pb-20 text-center text-white lg:hidden">
          <img src="/logo.svg" alt="" className="mx-auto h-16 w-16 rounded-2xl ring-1 ring-white/30" />
          <p className="mt-3 text-2xl font-bold">Task Tracker</p>
          <p key={isRegister ? "register" : "login"} className="mt-1 animate-fade text-sm text-gray-300">
            {isRegister ? "Plan your day. Finish your work." : "Good to see you again."}
          </p>
        </div>

        <form onSubmit={submit} className="-mt-12 w-[calc(100%-2rem)] max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-lg transition-shadow duration-300 hover:shadow-2xl sm:p-8 lg:mt-0">
          <div key={isRegister ? "register" : "login"} className="animate-fade">
            <h1 className="text-3xl font-bold">{isRegister ? "Create account" : "Welcome back"}</h1>
            <p className="mt-1 text-gray-500">
              {isRegister ? "Start tracking your tasks today." : "Log in to see your tasks."}
            </p>
          </div>

          {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{error}</p>}

          {isRegister && (
            <div className="relative animate-fade">
              <User size={18} className={icon} />
              <input name="name" placeholder="Name" value={form.name} onChange={change} className={input} required />
            </div>
          )}

          <div className="relative">
            <Mail size={18} className={icon} />
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} className={input} required />
          </div>

          <div className="relative">
            <Lock size={18} className={icon} />
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={form.password}
              onChange={change}
              className={`${input} pr-11`}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded p-1 text-gray-500 transition hover:text-indigo-600"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {isRegister && (
            <p className="animate-fade text-xs text-gray-500">At least 6 characters, with a number and a special character.</p>
          )}

          <button
            disabled={loading}
            className={`flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 font-semibold text-white transition ${
              loading ? "cursor-wait opacity-60" : "cursor-pointer hover:-translate-y-0.5 hover:bg-gray-700 hover:shadow-lg active:translate-y-0"
            }`}
          >
            {loading && <Loader2 size={18} className="animate-spin" />}
            {loading ? "Please wait..." : isRegister ? "Register" : "Log in"}
          </button>

          <p className="text-center text-sm text-gray-500">
            {isRegister ? "Already have an account? " : "New here? "}
            <Link to={isRegister ? "/login" : "/register"} onClick={reset} className="font-semibold text-indigo-600 hover:underline">
              {isRegister ? "Log in" : "Register"}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}