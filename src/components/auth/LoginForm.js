
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, CheckCircle, AlertCircle,} from "lucide-react";

import { loginUser } from "@/lib/api";

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const getDashboardRoute = (role) => {
    switch (role) {
      case "admin":
        return "/admin";
      case "doctor":
        return "/doctor";
      case "patient":
        return "/patient";
      default:
        return "/login";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      setError("Please fill in all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      const data = await loginUser(normalizedEmail, password);

      if (!data.user) {
        throw new Error("Unable to retrieve your account information.");
      }

      setSuccess("Login successful! Redirecting...");

      // The JWT is stored in an httpOnly cookie by the backend.
      // data.user contains the authenticated user's information.
      const destination = getDashboardRoute(data.user.role);
      window.location.href = destination;

    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-semibold text-[#172B4D] mb-2"
        >
          Email Address
        </label>

        <div className="relative">
          <Mail
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            id="email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] text-[#172B4D] outline-none transition-all focus:border-[#087F8C] focus:ring-4 focus:ring-[#087F8C]/10"
          />
        </div>
      </div>

      {/* Password */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor="password"
            className="text-sm font-semibold text-[#172B4D]"
          >
            Password
          </label>
        </div>

        <div className="relative">
          <Lock
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            id="password"
            type={showPassword ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] text-[#172B4D] outline-none transition-all focus:border-[#087F8C] focus:ring-4 focus:ring-[#087F8C]/10"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#087F8C] transition-colors"
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </div>
      </div>

      {/* Remember / Forgot Password */}
      <div className="flex items-center justify-between gap-3">

        <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            className="w-4 h-4 accent-[#087F8C] rounded"
          />
          Remember me
        </label>

        <button
          type="button"
          className="text-sm font-semibold text-[#087F8C] hover:text-[#39A98A] transition-colors"
        >
          Forgot password?
        </button>

      </div>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 p-3 rounded-xl bg-red-50 text-red-600 text-sm"
        >
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Success */}
      {success && (
        <div
          role="status"
          className="flex items-center gap-2 p-3 rounded-xl bg-[#D9F3ED] text-[#087F8C] text-sm"
        >
          <CheckCircle size={18} />
          {success}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-[#087F8C] hover:bg-[#066873] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-[#087F8C]/20 hover:shadow-xl"
      >
        {loading ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            Signing in...
          </>
        ) : (
          <>
            Sign In
            <ArrowRight size={19} />
          </>
        )}
      </button>

      {/* Register Link */}
      <p className="text-center text-sm text-slate-500 pt-3">
        Don't have an account?{" "}
        <Link
          href="/register"
          className="font-bold text-[#087F8C] hover:text-[#39A98A] transition-colors"
        >
          Create one
        </Link>
      </p>

    </form>
  );
}
