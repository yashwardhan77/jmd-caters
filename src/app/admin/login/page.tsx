"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Lock, Mail, ArrowRight, AlertCircle } from "lucide-react";
import { signIn } from "@/lib/actions/auth";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      // On success the server redirects to /admin and this never returns.
      const result = await signIn(email, password);
      setError(result.error);
    } catch {
      setError("Could not sign in. Please check your internet connection and try again.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#1E0505] flex items-center justify-center p-4 relative overflow-hidden text-white">
      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#C9A84C]/15 rounded-full blur-3xl" />

      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block group">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#C9A84C] p-0.5 mx-auto bg-[#2E0909] shadow-xl group-hover:scale-105 transition-transform">
              <Image
                src="/logo.png"
                alt="JMD Caters"
                width={64}
                height={64}
                className="object-cover rounded-full"
              />
            </div>
          </Link>
          <h1 className="font-royal text-2xl font-bold text-[#F5E6B3] mt-3">
            JMD Caters Admin Portal
          </h1>
          <p className="text-xs text-[#E7C970] mt-0.5">
            Event Director & Booking Management Console
          </p>
        </div>

        <div className="royal-card-dark rounded-2xl p-8 border border-[#C9A84C]/40 shadow-2xl backdrop-blur-md">
          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="p-3 rounded-lg bg-red-900/60 border border-red-500/50 text-red-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#C9A84C] mb-2 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </label>
              <input
                id="email"
                type="email"
                required
                autoFocus
                autoComplete="username"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#140303] border border-[#C9A84C]/40 focus:border-[#C9A84C] rounded-xl px-4 py-3 text-sm text-[#F5E6B3] focus:outline-none shadow-inner"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-[#C9A84C] mb-2 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" />
                <span>Password</span>
              </label>
              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#140303] border border-[#C9A84C]/40 focus:border-[#C9A84C] rounded-xl px-4 py-3 text-sm text-[#F5E6B3] focus:outline-none shadow-inner"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#C9A84C] to-[#E7C970] hover:from-[#E7C970] hover:to-[#C9A84C] text-[#240808] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg transition-all"
            >
              <span>{loading ? "Signing in..." : "Sign In"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            <Link
              href="/"
              className="inline-flex items-center min-h-11 px-3 text-xs text-white/70 hover:text-[#F5E6B3] transition-colors"
            >
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
