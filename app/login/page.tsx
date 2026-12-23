
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("Login UI is working! Backend authentication will be connected later.");
  };

  return (
    <main className="flex min-h-screen bg-white">

      {/* LEFT SIDE */}
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-indigo-700 p-12 text-white lg:flex">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-purple-500 opacity-30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-400 opacity-20 blur-3xl" />

        <Link href="/" className="relative z-10 text-3xl font-extrabold">
          xen<span className="text-indigo-200">loop</span>.
        </Link>

        <div className="relative z-10 max-w-lg">
          <div className="mb-6 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            <ShieldCheck size={17} className="mr-2" />
            Welcome back to Xenloop
          </div>

          <h1 className="text-5xl font-bold leading-tight">
            Your journey to
            <br />
            something <span className="text-indigo-200">better.</span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-indigo-100">
            Sign in to access your account and continue
            exploring everything Xenloop has to offer.
          </p>
        </div>

        <p className="relative z-10 text-sm text-indigo-200">
          © 2026 Xenloop. All rights reserved.
        </p>

      </section>

      {/* RIGHT SIDE */}
      <section className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">

        <div className="w-full max-w-md">

          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-indigo-600"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <div className="mb-8 lg:hidden">
            <Link href="/" className="text-3xl font-extrabold text-gray-950">
              xen<span className="text-indigo-600">loop</span>.
            </Link>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-950">
              Welcome back!
            </h2>

            <p className="mt-3 text-gray-500">
              Enter your details to sign in to your account.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-9 space-y-6">

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-4 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-700">
                  Password
                </label>

                <button
                  type="button"
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-12 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="status"
                className="rounded-lg bg-indigo-50 p-3 text-sm text-indigo-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-4 font-semibold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700"
            >
              Sign In <ArrowRight size={18} />
            </button>

          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link href="/signup" className="font-semibold text-indigo-600 hover:text-indigo-700">
              Create Account
            </Link>
          </p>

        </div>

      </section>

    </main>
  );
}
